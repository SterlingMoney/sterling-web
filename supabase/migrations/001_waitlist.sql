-- Waitlist for the marketing site.
-- The website can only INSERT (no reads, updates or deletes), so a leaked anon key
-- can't be used to download the list.
create extension if not exists citext;

create table if not exists public.waitlist (
  id          uuid primary key default gen_random_uuid(),
  email       citext not null unique,
  is_student  boolean not null default false,
  source      text not null default 'website',
  created_at  timestamptz not null default now(),
  constraint waitlist_email_length check (char_length(email) <= 254)
);

alter table public.waitlist enable row level security;

drop policy if exists "Website can add to the waitlist" on public.waitlist;
create policy "Website can add to the waitlist"
  on public.waitlist
  for insert
  to anon
  with check (true);
