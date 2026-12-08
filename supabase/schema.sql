-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run

-- ========== CONTENT TABLE ==========
create table if not exists public.portfolio_content (
  id int primary key default 1,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  constraint single_row check (id = 1)
);

alter table public.portfolio_content enable row level security;

-- Anyone can read portfolio content (your site visitors)
create policy "Public read" on public.portfolio_content
  for select using (true);

-- Only logged-in users can insert/update content (you, the admin)
create policy "Auth insert" on public.portfolio_content
  for insert with check (auth.uid() is not null);

create policy "Auth update" on public.portfolio_content
  for update using (auth.uid() is not null);

-- ========== STORAGE ==========
-- Public bucket for uploaded images and CV files.
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true)
on conflict (id) do nothing;

-- Anyone can view uploaded files
create policy "Public read storage" on storage.objects
  for select using (bucket_id = 'portfolio');

-- Only logged-in users can upload files
create policy "Auth upload" on storage.objects
  for insert with check (bucket_id = 'portfolio' and auth.uid() is not null);
