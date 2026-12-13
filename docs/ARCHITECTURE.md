# TodayBharat Architecture (Phase 1)

## Overview

TodayBharat is a full digital news portal built with Next.js App Router, TypeScript and Tailwind CSS. Phase 1 delivers the public frontend foundation: design system, shared layout, homepage shell and routing scaffolding.

## Stack

| Layer | Choice |
|-------|--------|
| Frontend | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Hosting (target) | Vercel |
| Database (future) | Supabase PostgreSQL |
| Auth (future) | Supabase Auth |
| Images (future) | Supabase Storage |
| Video | External YouTube / Instagram embeds |

## Folder structure

```
src/
  app/                 # App Router pages and layouts
  components/
    layout/            # Header, Footer, BreakingTicker
    news/              # NewsCard, VideoCard, PhotoCard
    ui/                # SectionHeading and shared UI
    ads/               # AdSlot placeholders
  data/                # Placeholder content (Phase 1 only)
  lib/                 # Utilities
  types/               # Shared TypeScript types
docs/                  # Architecture and phase documentation
```

## Public routes (Phase 1)

| Path | Status |
|------|--------|
| `/` | Fully implemented homepage |
| `/latest-news`, `/videos`, `/photos`, `/search`, `/trending` | Routing + placeholder page |
| `/category/[slug]` | Routing + placeholder page |
| `/news/[slug]` | Routing + placeholder page |
| `/about`, `/contact`, policies | Routing + placeholder page |
| Custom 404 | Implemented |

## Admin routes (future)

All under `/admin/*` — not implemented in Phase 1. Server-side auth and RLS required before any admin UI is exposed.

## Design system

- Primary red: `#D71920`
- Black: `#111111`
- White: `#FFFFFF`
- Neutral greys + limited yellow accent
- Typography: Source Sans 3 (UI), Playfair Display (display)
- Mobile-first, semantic HTML, accessible focus states

## Advertisement architecture

`AdSlot` component with labelled placements. No real ad network wired in Phase 1. Placements: homepage mid-bands and sidebar. Rules: clearly labelled "Advertisement", never disguised as editorial.

## SEO foundation (Phase 1)

- Root metadata, Open Graph defaults, Twitter card defaults
- Semantic landmarks and heading hierarchy
- Search-friendly URLs

### Planned (later phases)

- Dynamic `sitemap.xml` and `robots.txt`
- NewsArticle JSON-LD
- Canonical URLs per article
- RSS feed
- Google News readiness checklist

## Security notes

- No secrets in the repository
- `.env.example` only lists variable names
- Admin access must be enforced server-side with Supabase Auth + RLS (not UI hiding)
