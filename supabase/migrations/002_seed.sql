-- Seed: verified CFLE Africa materials shown on the Resources page.
-- Country and programme rows are created from the admin area (or left to the built-in defaults).
insert into public.resources (title, category, summary, url, source, kind, published, published_at) values
 ('CFLE Africa Annual Report 2023–2024', 'Reports', 'The parent institution''s annual report.', 'https://cfleafrica.org/wp-content/uploads/2024/09/CFLE-AFRICA-ANNUAL-REPORT-2023-2024.080824.vpd_.pdf', 'CFLE Africa', 'resource', true, '2024-09-01'),
 ('Valentine''s Day Is Here! What''s Your Money Language?', 'Articles', 'A short reflection on how we talk about and handle money.', 'https://cfleafrica.org/valentines-day-is-here-whats-your-money-language-2/', 'CFLE Africa blog', 'resource', true, '2025-02-14'),
 ('National Estate & Gift Planning Awareness Conference 2024', 'Articles', 'Report on the 2024 conference: Giving Back means Giving Forward.', 'https://cfleafrica.org/national-estate-gift-planning-awareness-conference-2024-giving-back-means-giving-forward/', 'CFLE Africa blog', 'resource', true, '2024-10-21'),
 ('Financial Literacy Month: Things To Do', 'Articles', 'Simple actions for financial literacy month.', 'https://cfleafrica.org/financial-literacy-month-things-to-do/', 'CFLE Africa blog', 'resource', true, '2024-04-01'),
 ('Estate and Gift Planning Awareness: No Estate and Gift Plan Means No Control', 'Articles', 'Why planning your estate and gifts matters.', 'https://cfleafrica.org/estate-and-gift-planning-awareness-no-estate-and-gift-plan-means-no-control/', 'CFLE Africa blog', 'resource', true, '2023-10-09'),
 ('Personal Finance Knowledge: Questions to Ponder', 'Learning materials', 'A self-check on paperwork, budgeting, insurance, planning and more.', 'https://cfleafrica.org/personal-finance-knowledge/#questions-to-ponder', 'CFLE Africa', 'resource', true, null);

-- Create the FIRST super admin (replace the email). Then invite them from the Supabase dashboard
-- (Authentication > Users > Invite user) so they can set a password. Further admins are invited from the Admin > Users page.
-- insert into public.admin_users (email, role) values ('you@example.org', 'super_admin');
