# Chinna Gudapati — Personal Brand Website

Production Next.js site for Chinna Gudapati: public brand pages plus a private `/admin` studio for thoughts, ventures, timeline, newsletter, speaking, media, and site copy.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Framer Motion
- Supabase (Postgres, Auth, Storage) in production
- Local JSON CMS for development (`data/cms.json`)
- Resend for contact + newsletter email

## Quick start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Admin studio: [http://localhost:3000/admin](http://localhost:3000/admin)

Default local credentials (change immediately):

- `ADMIN_EMAIL=admin@localhost`
- `ADMIN_PASSWORD=change-this-password`

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin (canonical URLs, OG images, newsletter unsubscribe links) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Local admin login when Supabase Auth is not set |
| `SESSION_SECRET` | Signs the local admin cookie |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side subscriber list and newsletter send |
| `CONTACT_EMAIL` | Inbox for contact form notifications |
| `RESEND_API_KEY` | Resend API key (required to actually send email) |
| `RESEND_FROM` | From address. Use `Chinna Gudapati <onboarding@resend.dev>` until a domain is verified |

Never put the recipient email in frontend code. Set `CONTACT_EMAIL` (or the contact email field in Site Settings).

## Production CMS (Supabase)

1. Create a project and run `supabase/schema.sql` in the SQL editor.
2. Create a public `media` storage bucket.
3. Create an Auth user for Chinna.
4. Fill the env vars and deploy.

Until Supabase is configured, the app stores content in `data/cms.json` so every public and admin flow works locally.

Newsletter subscribers are stored in the Supabase `subscribers` table. Creating a newsletter with **Send to subscribers** emails every active row via Resend.

## Content rule

Do not invent awards, revenue, headcount, or testimonials. Replace starter copy from `/admin` with first-person writing and real photography.

Portrait and environment images in `/public/images` are replaceable stand-ins, not archival press photos.
