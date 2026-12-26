-- Run once in the Supabase SQL Editor as the project owner.
-- Public visitors may insert enquiries but cannot read or modify them.
begin;

create table public.enquiries (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(trim(name)) between 1 and 100),
  phone text not null check (char_length(trim(phone)) between 1 and 30),
  email text not null check (char_length(trim(email)) between 3 and 254),
  service text check (char_length(service) <= 150),
  category text check (char_length(category) <= 150),
  concern text check (char_length(concern) <= 1000),
  preferred_date date,
  preferred_time text check (char_length(preferred_time) <= 100),
  notes text check (char_length(notes) <= 1000),
  privacy_agreed boolean not null check (privacy_agreed)
);

alter table public.enquiries enable row level security;
revoke all on public.enquiries from public, anon, authenticated;
grant insert (name, phone, email, service, category, concern, preferred_date, preferred_time, notes, privacy_agreed)
  on public.enquiries to anon, authenticated;
create policy "Visitors can submit enquiries" on public.enquiries
  for insert to anon, authenticated with check (privacy_agreed = true);

create extension if not exists pg_cron;
select cron.schedule(
  'delete-expired-enquiries',
  '0 2 * * *',
  $$delete from public.enquiries where created_at < now() - interval '1 year'$$
);

commit;
