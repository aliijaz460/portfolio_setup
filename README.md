# Muhammad Ali — Portfolio

```
portfolio/
├── client/     React + Vite frontend (portfolio + admin panel)
└── supabase/   Database schema & RLS policies
```

## Setup

1. **Supabase** (free): Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in **SQL Editor** to create the table, storage bucket & RLS policies
3. Create an admin user: **Authentication → Users → Add user** (email + password)
4. Copy your project URL and `anon` key from **Project Settings → API**
5. Create `client/.env`:
   ```
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```
6. Install and run:
   ```bash
   cd client && npm install && npm run dev
   ```

- Portfolio: http://localhost:5173
- Admin panel: http://localhost:5173/admin

## Admin panel

Log in with the email and password you created in Supabase Auth.

Edit profile, photo, CV, about, highlight cards, focus areas, the tech strip, services,
projects (with screenshots), skills, experience, education and contact details. Press **Save** to publish.

Until the first save, the site shows the defaults in `client/src/data/portfolio.js`.
It also falls back to those defaults if Supabase cannot be reached.

## Contact form (emails you every message)

The form calls the Supabase Edge Function `supabase/functions/contact`, which saves the
message in `contact_messages` and emails it to you through Resend (free: 3,000 emails/month).

1. Run `supabase/contact.sql` in the SQL Editor.
2. Sign up at [resend.com](https://resend.com) **with the email that should receive messages**, then create an API key.
3. Supabase → **Edge Functions → Deploy a new function → Via Editor**, name it `contact`,
   paste `supabase/functions/contact/index.ts`, and deploy.
4. In the function's **Details**, turn **off** "Verify JWT" (the public form has no login).
5. **Edge Functions → Secrets**: add `RESEND_API_KEY` and `CONTACT_TO_EMAIL`.

Messages are also visible in **Table Editor → contact_messages**.

## Deploy on Vercel (free)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and import the repo
3. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy — Vercel reads `vercel.json` automatically

No backend server needed. Everything runs through Supabase (database, auth, storage).
