-- Run in Supabase SQL Editor. No public access to account administration.
begin;
create table if not exists public.airtel_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (length(name) between 1 and 120),
  email text not null unique,
  role text not null default 'employee' check (role in ('admin','employee')),
  enabled boolean not null default true,
  permissions text[] not null default '{}'::text[],
  check (permissions <@ array['create-client','list-clients','delete-client','activate','deactivate','reports']::text[])
);
alter table public.airtel_profiles enable row level security;
revoke all on public.airtel_profiles from anon, authenticated;
grant select, insert, update, delete on public.airtel_profiles to service_role;
commit;
-- AFTER creating the first administrator in Authentication > Users,
-- run the following separately with their real email (do not use an example email):
-- insert into public.airtel_profiles (id,name,email,role)
-- select id,'Airtel Administrator',email,'admin' from auth.users
-- where email='YOUR_ADMIN_EMAIL';
