-- Run in Supabase SQL Editor once, after airtel-auth.sql.
begin;
create table if not exists public.airtel_clients (
 id uuid primary key default gen_random_uuid(),
 co text not null check (length(trim(co)) between 1 and 180),
 tf text not null check (length(tf) between 1 and 160),
 amount numeric(14,2) not null check (amount >= 0),
 cur text not null check (cur ~ '^[A-Z]{3}$'),
 validity text not null check (validity in ('Daily','Weekly','Monthly')),
 nature text not null check (nature in ('Auto renewal','Pay per use')),
 bz text not null default '' check (length(bz) <= 3000),
 d jsonb not null, pm jsonb not null, sp jsonb not null,
 cat bigint not null default (extract(epoch from clock_timestamp()) * 1000)::bigint,
 uat bigint not null default (extract(epoch from clock_timestamp()) * 1000)::bigint
);
create unique index if not exists airtel_clients_company_unique on public.airtel_clients (lower(trim(co)));
alter table public.airtel_clients enable row level security;
revoke all on public.airtel_clients from anon, authenticated;
grant select, insert, update, delete on public.airtel_clients to service_role;
commit;
-- Public carousel only receives company names from the server endpoint.
