# Financial Awareness Associates (FAA) website

React + Vite + TypeScript + Tailwind CSS, Supabase (PostgreSQL, Auth, Row Level Security), Leaflet map. Deploys to Vercel.

FAA is presented as the implementation and mobilisation arm of the Improving Financial Awareness and Financial Literacy Movement, jointly powered and supervised by TFAF and CFLE Africa. No leaders, partners, events or statistics are invented. Kenya is the only country marked **Chapter Development**; the other nine are **Network Country**.

## What is built

| Area | Routes |
| --- | --- |
| Public site | `/`, `/about`, `/network`, `/network/kenya`, `/programmes`, `/resources`, `/contact`, `/privacy`, `/terms` |
| Registration | `/join` (entry point), `/join/member` (6-section wizard with the 30 questions), `/join/ambassador`, `/join/volunteer`, `/partners` |
| Admin (separate lazy bundle, `noindex`) | `/admin` registrations, `/admin/messages`, `/admin/countries`, `/admin/programmes`, `/admin/resources`, `/admin/users` |

Member registration: age and guardian check first, then six sections one at a time, a progress bar, Back/Continue, required markers, a review step with Edit links, separate consent fields, and a success message. The 30 questions and answer options live in `src/data/assessment.ts` and were checked against the supplied questionnaire. Q4 (country) drives Q5 (administrative area): 47 counties for Kenya, and regions, provinces, districts or states for the other nine countries (`src/data/countries.ts`).

**Under-18s:** the age question comes first. If "Below 18" is chosen, a parent or guardian must give consent (name, relationship, contact, tick box) before any personal field is shown. The record is saved with `requires_guardian_verification = true`. The database refuses to mark such a record `approved` until an administrator ticks "guardian verified". Under-18s are not offered marketing updates. Please have a lawyer confirm this meets the law in each country.

## Run locally

```bash
npm install
cp .env.example .env     # fill in the two Supabase values
npm run dev
```

Without Supabase values the site runs in **demo mode**: forms work and show a visible "not saved" notice. Public pages use built-in verified content.

## Connect Supabase

1. Create a Supabase project.
2. In the SQL editor run `supabase/migrations/001_schema.sql`, then `002_seed.sql`.
3. Create the first administrator: uncomment and edit the `insert into public.admin_users ...` line in `002_seed.sql` (role `super_admin`), then in Authentication invite that same email. They set a password at `/admin`.
4. Deploy the invite function so super admins can add people from the interface:
   `supabase functions deploy invite-admin` (it uses the service-role key as a server-side secret; set `SITE_URL` as well).
5. Copy the project URL and **anon** key into `.env` (and into Vercel). **Never put the service-role key in any `VITE_` variable or in frontend code.**

Roles: `super_admin` (everything, including users), `admin` (registrations, export, content), `reviewer` (registrations and messages), `editor` (countries, programmes, resources). The database enforces these with RLS; the interface only mirrors them. Public visitors can insert registrations and messages but cannot read any rows.

## Deploy (GitHub, then Cloudflare Pages)

1. Push this folder to a new private GitHub repository (branch `main`).
2. In Cloudflare: Workers & Pages > Create > Pages > Connect to Git, and pick the repository.
3. Build settings: framework preset **React (Vite)**, build command `npm run build`, output directory `dist`. `.node-version` already pins Node 22.
4. Add these as environment variables (Production, and Preview if you use it): `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (public anon key only), `VITE_CONTACT_EMAIL`. Never add the service-role key.
5. Save and deploy. Because there is no `404.html`, Cloudflare serves `index.html` for every path, so routes like `/join/member` work on refresh. `public/_headers` adds the security headers and long caching for built assets.
6. In Supabase > Authentication > URL Configuration, set the Site URL to the live address and add it (with `/**`) to the redirect URLs.
7. Submit one test message on `/contact`, then check it in `/admin` (after inviting your admin email under Authentication > Users).

Vercel also works: `vercel.json` is kept and does the same routing and headers.

## Existing Base44 app (`kenya-finance-link.base44.app`)

Its backend and database are not reachable from the frontend and are not migrated by this code. If it holds registrations, export them from the Base44 dashboard (CSV) and import them into the `registrations` table; send me the export and I will write the mapping script. Do not switch the old site off until that is done.

## Before launch

- **Photography:** add an authentic photo at `public/images/hero.jpg`. Until then the hero shows a branded panel. Use photos you have the right to use (for example from CFLE Africa's own events).
- **Contact details:** email `shanicesingira01@gmail.com` and phone `+254115265874` (set in `src/data/site.ts`; the email can be overridden with `VITE_CONTACT_EMAIL`). The social links are still CFLE Africa's channels; replace them when FAA has its own.
- **Wording to confirm:** vision, mission and objectives on `/about`, programme descriptions (`src/data/programmes.ts`), and the Privacy Policy and Terms (drafts; need legal review per country).
- **Resources:** the starter library links only to real CFLE Africa publications. Publish your own from the admin area.
- Add a `sitemap.xml` once the domain is known.
