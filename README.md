# TodayBharat

Professional digital news portal for India and international readers.

**Phase 1** delivers the frontend foundation: design system, shared chrome, homepage shell and public route scaffolding. Live CMS, authentication and advertisements provider integration are planned for later phases.

## Brand

- **Name:** TodayBharat  
- **Primary colour:** `#D71920`  
- **Audience:** India + international  
- **Language:** English  

## Tech stack

- **Next.js** 16 (App Router) + **React** 19 + **TypeScript**
- **Tailwind CSS** v4
- **Lucide React** icons
- Target hosting: **Vercel**
- Planned backend: **Supabase** (Auth, PostgreSQL, Storage)

## Getting started

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

## Phase 1 scope

### Implemented

- Global design system and root layout
- Responsive header with search and mobile menu
- Breaking news ticker
- Homepage: hero, top stories, latest, India, World, Politics, Business & Technology, videos, photos, trending
- Reusable components: NewsCard, VideoCard, PhotoCard, SectionHeading, AdSlot, Footer
- Custom 404
- Route stubs for all planned public pages
- SEO metadata foundation
- Architecture and database documentation

### Explicitly deferred

- Supabase integration and migrations
- Admin dashboard and authentication
- Real article publishing workflow
- Live advertisement network
- Comments (disabled by product decision)

All homepage stories are clearly labelled **[PLACEHOLDER]** and are not real news.

## Project structure

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Environment variables

See `.env.example`. Do not commit secrets.

## License

MIT — see [LICENSE](LICENSE).


## Phase 2 (feature branch)

Supabase Auth, CMS admin, and public content queries live on `feature/phase-2-supabase-cms`.

```bash
cp .env.example .env.local
# fill NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
npm install
npm run dev
```

See [docs/PHASE2.md](docs/PHASE2.md) for ops checklist and limitations.
