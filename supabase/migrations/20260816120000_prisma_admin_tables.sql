-- Align Postgres with Prisma models used by /admin (messages, newsletters, deliveries).

alter table public.newsletters
  add column if not exists delivered_count int default 0,
  add column if not exists failed_count int default 0;

create table if not exists public.newsletter_deliveries (
  id uuid primary key default gen_random_uuid(),
  newsletter_id text not null references public.newsletters(id) on delete cascade,
  email text not null,
  status text not null,
  error text,
  sent_at timestamptz not null default now()
);

create index if not exists newsletter_deliveries_newsletter_id_idx
  on public.newsletter_deliveries (newsletter_id);
create index if not exists newsletter_deliveries_email_idx
  on public.newsletter_deliveries (email);
