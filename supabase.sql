-- Run this inside Supabase SQL editor

-- Table: milestones
create table if not exists public.milestones (
  id uuid primary key default gen_random_uuid(),
  title text,
  date timestamptz not null,
  is_over boolean not null default false,
  updated_by text,
  created_at timestamptz not null default now()
);

-- Table: memory_meta (captions for storage objects)
create table if not exists public.memory_meta (
  id bigserial primary key,
  path text unique not null, -- storage object path
  caption text,
  created_at timestamptz not null default now()
);

-- Table: notes (daily notes)
create table if not exists public.notes (
  id bigserial primary key,
  author text not null,
  content text not null,
  created_at timestamptz not null default now()
);

-- Enable Realtime for these tables:
-- In Supabase dashboard > Realtime > add "public" schema, or use:
-- (UI recommended)

-- Storage buckets
-- Create two buckets in Storage:
-- 1) memories
-- 2) love_notes (create two folders inside: me_to_her, her_to_me)

-- Row Level Security (RLS) with relaxed policies for simplicity
alter table public.milestones enable row level security;
alter table public.memory_meta enable row level security;
alter table public.notes enable row level security;

-- WARNING: The following policies allow read/write for anyone with the anon key.
-- For a private couple site, combine with the in-app passcode gate or add Supabase Auth later.
create policy "read all" on public.milestones for select using (true);
create policy "insert all" on public.milestones for insert with check (true);
create policy "update all" on public.milestones for update using (true);

create policy "read all" on public.memory_meta for select using (true);
create policy "insert all" on public.memory_meta for insert with check (true);

create policy "read all" on public.notes for select using (true);
create policy "insert all" on public.notes for insert with check (true);

-- Storage policies
-- In Storage > policies, add for each bucket (memories, love_notes):
-- SELECT: true
-- INSERT: true
-- UPDATE/DELETE: (optional) true if you want web edits; or limit later with auth.
