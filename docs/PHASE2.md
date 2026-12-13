# Phase 2 — Supabase CMS & Auth

## Implemented in code (this branch)

- Official `@supabase/ssr` + `@supabase/supabase-js` clients (browser + server)
- Schema reference migration under `supabase/migrations/`
- Typed database models in `src/types/database.ts`
- Auth: login, signup, forgot/reset password, email callback, middleware session refresh
- RBAC helpers for `super_admin` | `editor` | `reporter` with server checks on admin routes and article mutations
- Admin shell: overview, news list/create/edit, media upload to `news-media`, section pages for categories, tags, videos, photos, breaking, homepage, messages, users, SEO, settings
- Public site reads published content from Supabase with empty states (no fictional production news)
- Vitest unit tests for RBAC and utils

## Intended Super Admin

Email: `todaybharat1@hotmail.com`

The application does **not** auto-promote this email. After the user registers and verifies email, a trusted operator must set `profiles.role = 'super_admin'` in Supabase (SQL editor or service role script).

## Required dashboard / ops actions (not done by this repo)

1. Confirm Auth email provider templates and site URL
2. Add redirect URLs:
   - `http://localhost:3000/auth/callback`
   - `http://localhost:3000/reset-password`
   - Production equivalents on the Vercel domain
3. Ensure `news-media` bucket policies allow authenticated staff uploads and public read for published assets
4. Set Vercel env vars from `.env.example`
5. Promote Super Admin role after first verified signup
6. Do not re-run the reference migration against production without diff review

## Environment variables

See `.env.example`. CI builds without secrets (public pages return empty states).

## Known limitations

- Admin section pages beyond news/media are structural shells wired for data, not full CRUD UIs for every entity
- Article body editor is a large textarea (Markdown/plain text), not a WYSIWYG
- Contact form does not yet write to `contact_messages` (page remains informational)
- Role changes UI is documented for Super Admin only; implement careful confirmation before enabling destructive role updates in production
