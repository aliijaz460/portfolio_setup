-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run
-- Stores every message sent from the portfolio contact form.

create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  subject text,
  message text not null,
  ip_hash text,
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_ip_time on public.contact_messages (ip_hash, created_at);

-- RLS on with no public policies: only the Edge Function (service role) can write.
alter table public.contact_messages enable row level security;

-- You (logged in as admin) can read messages, e.g. from the Table Editor or a future admin page.
create policy "Admin read messages" on public.contact_messages
  for select using (auth.uid() is not null);
