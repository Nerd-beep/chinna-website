-- Run this in the Supabase SQL editor, then optionally seed from data/cms.json via admin.

create extension if not exists "pgcrypto";

create table if not exists public.site_settings (
  id int primary key default 1,
  data jsonb not null default '{}'::jsonb
);

create table if not exists public.categories (
  id text primary key,
  name text not null,
  slug text unique not null,
  color text not null default 'blue'
);

create table if not exists public.thoughts (
  id text primary key,
  title text not null,
  slug text unique not null,
  content text not null default '',
  excerpt text not null default '',
  cover_image text,
  category_id text references public.categories(id) on delete set null,
  tags text[] default '{}',
  published_at timestamptz,
  seo_title text,
  seo_description text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ventures (
  id text primary key,
  name text not null,
  slug text unique not null,
  role text,
  description text,
  category text,
  website_url text,
  start_year int,
  status text not null default 'active',
  logo_url text,
  hero_image text,
  gallery jsonb default '[]'::jsonb,
  featured boolean default false,
  sort_order int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.timeline_events (
  id text primary key,
  year text not null,
  title text not null,
  description text,
  venture_id text references public.ventures(id) on delete set null,
  sort_order int default 0
);

create table if not exists public.newsletters (
  id text primary key,
  subject text not null,
  preview_text text,
  content text,
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'sent')),
  scheduled_at timestamptz,
  sent_at timestamptz,
  recipient_count int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  status text not null default 'active' check (status in ('active', 'unsubscribed')),
  created_at timestamptz not null default now(),
  unsubscribed_at timestamptz
);

-- RLS and subscribe_email() are in supabase/migrations/20260815112901_subscribers.sql

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  subject text,
  message text not null,
  read boolean default false,
  created_at timestamptz not null default now()
);

create table if not exists public.speaking_events (
  id text primary key,
  event_name text not null,
  date date,
  location text,
  topic text,
  image_url text,
  video_url text,
  recording_link text,
  presentation_link text,
  created_at timestamptz not null default now()
);

create table if not exists public.media (
  id text primary key,
  filename text not null,
  url text not null,
  alt_text text,
  mime_type text,
  size int default 0,
  usage text,
  created_at timestamptz not null default now()
);

create table if not exists public.activity (
  id text primary key,
  label text not null,
  created_at timestamptz not null default now()
);

alter table public.thoughts enable row level security;
alter table public.ventures enable row level security;
alter table public.timeline_events enable row level security;
alter table public.categories enable row level security;
alter table public.speaking_events enable row level security;
alter table public.site_settings enable row level security;
alter table public.media enable row level security;

drop policy if exists "public read published thoughts" on public.thoughts;
drop policy if exists "public read ventures" on public.ventures;
drop policy if exists "public read timeline" on public.timeline_events;
drop policy if exists "public read categories" on public.categories;
drop policy if exists "public read speaking" on public.speaking_events;
drop policy if exists "public read settings" on public.site_settings;
drop policy if exists "public read media" on public.media;

create policy "public read published thoughts" on public.thoughts
  for select using (status = 'published');
create policy "public read ventures" on public.ventures for select using (true);
create policy "public read timeline" on public.timeline_events for select using (true);
create policy "public read categories" on public.categories for select using (true);
create policy "public read speaking" on public.speaking_events for select using (true);
create policy "public read settings" on public.site_settings for select using (true);
create policy "public read media" on public.media for select using (true);

insert into public.site_settings (id, data)
values (1, '{}'::jsonb)
on conflict (id) do nothing;

notify pgrst, 'reload schema';

-- Writes go through the service role key from Next.js server routes.
