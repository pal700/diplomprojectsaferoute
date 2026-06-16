-- SafeRoute Kids Supabase setup
-- Run this in Supabase Dashboard -> SQL Editor -> New query

create table if not exists public.sync_store (
  path text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.sync_store enable row level security;

-- Demo policies for diploma/testing.
-- Anyone with your anon public key can read/write this table.
-- For production, replace these policies with authenticated/user-specific rules.
drop policy if exists "sync_store public select" on public.sync_store;
drop policy if exists "sync_store public insert" on public.sync_store;
drop policy if exists "sync_store public update" on public.sync_store;
drop policy if exists "sync_store public delete" on public.sync_store;

create policy "sync_store public select"
on public.sync_store
for select
using (true);

create policy "sync_store public insert"
on public.sync_store
for insert
with check (true);

create policy "sync_store public update"
on public.sync_store
for update
using (true)
with check (true);

create policy "sync_store public delete"
on public.sync_store
for delete
using (true);
