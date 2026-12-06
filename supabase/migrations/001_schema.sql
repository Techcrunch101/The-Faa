-- FAA website schema, roles and Row Level Security.
-- Run in the Supabase SQL editor, or with `supabase db push`.

create extension if not exists pgcrypto;

-- =====================================================================
-- Admin users and roles
-- =====================================================================
create table if not exists public.admin_users (
  email      text primary key check (email = lower(email)),
  role       text not null check (role in ('super_admin', 'admin', 'reviewer', 'editor')),
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

-- The signed-in user's role. Matches on a CONFIRMED auth email, so nobody can claim a role
-- by merely signing up with an admin's address.
create or replace function public.current_admin_role()
returns text language sql stable security definer set search_path = public, auth as $$
  select a.role
  from public.admin_users a
  join auth.users u on lower(u.email) = a.email
  where u.id = auth.uid() and u.email_confirmed_at is not null
  limit 1
$$;

create or replace function public.has_role(roles text[])
returns boolean language sql stable security definer set search_path = public, auth as $$
  select coalesce(public.current_admin_role() = any (roles), false)
$$;

revoke all on function public.current_admin_role() from public, anon;
revoke all on function public.has_role(text[]) from public, anon;
grant execute on function public.current_admin_role() to authenticated;
grant execute on function public.has_role(text[]) to authenticated;

-- Roles:
--   super_admin : everything, including managing admin users
--   admin       : registrations, export, countries, content
--   reviewer    : view and review registrations and messages
--   editor      : countries, programmes, resources and announcements

create policy "admins read admin list" on public.admin_users for select to authenticated
  using (public.has_role(array['super_admin', 'admin']) or email = lower(auth.jwt() ->> 'email'));
create policy "super admins manage admin users" on public.admin_users for all to authenticated
  using (public.has_role(array['super_admin'])) with check (public.has_role(array['super_admin']));

-- Never allow the last super_admin to be removed or demoted.
create or replace function public.protect_last_super_admin()
returns trigger language plpgsql as $$
begin
  if (tg_op = 'DELETE' and old.role = 'super_admin')
     or (tg_op = 'UPDATE' and old.role = 'super_admin' and new.role <> 'super_admin') then
    if (select count(*) from public.admin_users where role = 'super_admin') <= 1 then
      raise exception 'At least one super_admin must remain';
    end if;
  end if;
  return case when tg_op = 'DELETE' then old else new end;
end $$;
drop trigger if exists protect_last_super_admin on public.admin_users;
create trigger protect_last_super_admin before update or delete on public.admin_users
  for each row execute function public.protect_last_super_admin();

-- =====================================================================
-- Registrations (member, ambassador, volunteer, partner)
-- =====================================================================
create table if not exists public.registrations (
  id          uuid primary key,
  type        text not null check (type in ('member', 'ambassador', 'volunteer', 'partner')),
  status      text not null default 'new' check (status in ('new', 'in_review', 'approved', 'declined')),
  full_name   text not null check (char_length(full_name) between 1 and 200),
  email       text check (email is null or char_length(email) <= 254),
  phone       text check (phone is null or char_length(phone) <= 40),
  country     text check (country is null or char_length(country) <= 80),
  admin_area  text check (admin_area is null or char_length(admin_area) <= 120),
  age_range   text check (age_range is null or char_length(age_range) <= 60),
  answers     jsonb not null default '{}'::jsonb check (pg_column_size(answers) < 60000),
  -- Guardian consent for people under 18
  requires_guardian_verification boolean not null default false,
  guardian             jsonb,
  guardian_verified    boolean not null default false,
  consent     jsonb not null default '{}'::jsonb,
  admin_notes text,
  reviewed_by uuid references auth.users (id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),

  constraint privacy_agreed check ((consent ->> 'privacy') = 'true'),
  -- Under-18 submissions must carry guardian details and guardian consent
  constraint minors_need_guardian check (
    age_range is distinct from 'Below 18'
    or (requires_guardian_verification
        and guardian is not null
        and coalesce(guardian ->> 'name', '') <> ''
        and (consent ->> 'guardian_consent') = 'true')
  ),
  -- A minor's registration cannot be approved until the guardian is verified
  constraint no_approval_without_guardian check (
    not (status = 'approved' and requires_guardian_verification and not guardian_verified)
  )
);
create index if not exists registrations_type_status_idx on public.registrations (type, status, created_at desc);
create index if not exists registrations_country_idx on public.registrations (country);
alter table public.registrations enable row level security;

-- The public can INSERT a fresh record and nothing else. There is deliberately no public SELECT policy.
create policy "public can submit registrations" on public.registrations for insert to anon, authenticated
  with check (status = 'new' and guardian_verified = false and admin_notes is null and reviewed_by is null);

create policy "reviewers read registrations" on public.registrations for select to authenticated
  using (public.has_role(array['super_admin', 'admin', 'reviewer']));
create policy "reviewers update registrations" on public.registrations for update to authenticated
  using (public.has_role(array['super_admin', 'admin', 'reviewer']))
  with check (public.has_role(array['super_admin', 'admin', 'reviewer']));
create policy "super admins delete registrations" on public.registrations for delete to authenticated
  using (public.has_role(array['super_admin']));

-- Reviewers may only change review fields, never the applicant's answers.
create or replace function public.guard_registration_update()
returns trigger language plpgsql as $$
begin
  if new.id <> old.id or new.type <> old.type or new.full_name <> old.full_name
     or new.email is distinct from old.email or new.phone is distinct from old.phone
     or new.country is distinct from old.country or new.admin_area is distinct from old.admin_area
     or new.age_range is distinct from old.age_range or new.answers <> old.answers
     or new.guardian is distinct from old.guardian or new.consent <> old.consent
     or new.requires_guardian_verification <> old.requires_guardian_verification
     or new.created_at <> old.created_at then
    raise exception 'Only status, guardian_verified and admin_notes can be changed';
  end if;
  new.updated_at := now();
  new.reviewed_by := auth.uid();
  return new;
end $$;
drop trigger if exists guard_registration_update on public.registrations;
create trigger guard_registration_update before update on public.registrations
  for each row execute function public.guard_registration_update();

-- =====================================================================
-- Contact messages
-- =====================================================================
create table if not exists public.contact_messages (
  id         uuid primary key,
  topic      text not null check (topic in ('general', 'partnership', 'country')),
  name       text not null check (char_length(name) between 1 and 200),
  email      text not null check (char_length(email) between 3 and 254),
  country    text check (country is null or char_length(country) <= 80),
  message    text not null check (char_length(message) between 5 and 5000),
  status     text not null default 'new' check (status in ('new', 'handled')),
  created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;
create policy "public can send messages" on public.contact_messages for insert to anon, authenticated
  with check (status = 'new');
create policy "reviewers read messages" on public.contact_messages for select to authenticated
  using (public.has_role(array['super_admin', 'admin', 'reviewer']));
create policy "reviewers update messages" on public.contact_messages for update to authenticated
  using (public.has_role(array['super_admin', 'admin', 'reviewer']))
  with check (public.has_role(array['super_admin', 'admin', 'reviewer']));

-- =====================================================================
-- Public content: countries, programmes, resources and announcements
-- =====================================================================
create table if not exists public.countries (
  slug            text primary key,
  status          text not null default 'network_country'
                  check (status in ('network_country', 'network_development', 'chapter_development', 'pilot_chapter', 'active_chapter')),
  intro           text,
  activities      jsonb not null default '[]'::jsonb,
  -- [{ "name": "...", "role": "...", "verified": true }]. Only verified entries are shown publicly.
  representatives jsonb not null default '[]'::jsonb,
  published       boolean not null default true,
  updated_at      timestamptz not null default now()
);

create table if not exists public.programmes (
  slug         text primary key,
  title        text not null,
  short        text not null,
  serves       text not null,
  activities   jsonb not null default '[]'::jsonb,
  participate  text not null,
  published    boolean not null default true,
  updated_at   timestamptz not null default now()
);

create table if not exists public.resources (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  category     text not null default 'Articles',
  summary      text,
  url          text not null check (url ~* '^https?://'),
  source       text,
  kind         text not null default 'resource' check (kind in ('resource', 'announcement')),
  published    boolean not null default false,
  published_at timestamptz default now(),
  created_at   timestamptz not null default now()
);

alter table public.countries enable row level security;
alter table public.programmes enable row level security;
alter table public.resources enable row level security;

create policy "public reads published countries" on public.countries for select to anon, authenticated using (published);
-- Programme text is public content; the site hides rows where published = false.
create policy "public reads programmes" on public.programmes for select to anon, authenticated using (true);
create policy "public reads published resources" on public.resources for select to anon, authenticated using (published);

create policy "editors manage countries" on public.countries for all to authenticated
  using (public.has_role(array['super_admin', 'admin', 'editor'])) with check (public.has_role(array['super_admin', 'admin', 'editor']));
create policy "editors manage programmes" on public.programmes for all to authenticated
  using (public.has_role(array['super_admin', 'admin', 'editor'])) with check (public.has_role(array['super_admin', 'admin', 'editor']));
create policy "editors manage resources" on public.resources for all to authenticated
  using (public.has_role(array['super_admin', 'admin', 'editor'])) with check (public.has_role(array['super_admin', 'admin', 'editor']));

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
create trigger touch_countries before update on public.countries for each row execute function public.touch_updated_at();
create trigger touch_programmes before update on public.programmes for each row execute function public.touch_updated_at();
