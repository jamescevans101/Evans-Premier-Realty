# Evans Premier Realty Group — Next.js Website

Custom Next.js 15 real estate website for [evanspremierrealty.com](https://evanspremierrealty.com)
James Evans · REALTOR® with lpt Realty · License #829730 · 210-500-7980

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS + shadcn/ui |
| MLS Data | SimplyRETS (SABOR IDX) |
| Database | Supabase PostgreSQL + PostGIS |
| Cache | Upstash Redis |
| Search state | nuqs (URL-based filters) |
| Maps | Mapbox GL JS via react-map-gl |
| CRM | Lofty (webhook) |
| Analytics | PostHog |
| Hosting | Vercel |

---

## First-Time Setup

### 1. Clone and install

```bash
git clone https://github.com/jamescevans101/Evans-Premier-Realty.git
cd Evans-Premier-Realty
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in every value:

```bash
cp .env.example .env.local
```

| Variable | Where to get it |
|---|---|
| `SIMPLYRETS_USER` / `SIMPLYRETS_PASSWORD` | SimplyRETS dashboard (use `simplyrets`/`simplyrets` for sandbox) |
| `SIMPLYRETS_BASE_URL` | `https://api.simplyrets.com` |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase project → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase project → Settings → API (keep secret!) |
| `NEXT_PUBLIC_MAPBOX_TOKEN` | mapbox.com → Access tokens |
| `UPSTASH_REDIS_REST_URL` | Upstash console → Redis database |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash console → Redis database |
| `LOFTY_WEBHOOK_URL` | Lofty CRM → Integrations → Webhook |
| `NEXT_PUBLIC_POSTHOG_KEY` | PostHog project settings |
| `NEXT_PUBLIC_SITE_URL` | `https://evanspremierrealty.com` |
| `CRON_SECRET` | Any random string — must match Vercel env var |

### 3. Run the Supabase migration

Open Supabase → SQL Editor → New query → paste and run:

```
supabase/migrations/001_initial_schema.sql
```

Or via CLI (if supabase CLI installed):
```bash
supabase db push
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Homepage
│   ├── search/page.tsx           # Property search (IDX)
│   ├── listings/[id]/page.tsx    # Listing detail (ISR 60s)
│   ├── neighborhoods/[slug]/     # 6 neighborhood pages (ISR 1hr)
│   ├── buyer-resources/          # Buyer tools + 3 calculators
│   ├── seller-resources/         # Seller guides + CMA form
│   ├── sell/page.tsx             # Home valuation / CMA request
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── privacy-policy/page.tsx
│   ├── terms/page.tsx
│   └── api/
│       ├── leads/route.ts        # Contact form → Lofty + Supabase
│       ├── properties/route.ts   # Property search API
│       └── cron/sync-listings/   # 15-min SimplyRETS sync (Vercel cron)
│
├── components/
│   ├── calculators/              # Affordability, Mortgage, RentVsBuy
│   ├── forms/ContactForm.tsx     # Reusable lead capture form
│   ├── home/HeroSearch.tsx       # Homepage hero search bar
│   ├── layout/                   # Navigation + Footer
│   ├── listing/                  # ListingCard, ListingAttribution, PhotoGallery
│   ├── providers/PostHogProvider.tsx
│   └── search/                   # FilterBar, SearchResults
│
├── lib/
│   ├── simplyrets.ts             # SimplyRETS API client
│   ├── supabase.ts               # Supabase browser/server clients
│   ├── redis.ts                  # Upstash Redis cache helpers
│   ├── neighborhoods.ts          # Neighborhood data + descriptions
│   ├── lofty.ts                  # Lofty CRM webhook
│   └── utils.ts                  # formatPrice, formatAddress, etc.
│
└── types/listings.ts             # All TypeScript types

supabase/
└── migrations/001_initial_schema.sql  # PostGIS schema + RLS policies
```

---

## Deployment to Vercel

Vercel is already connected to this repo. Every push to `main` auto-deploys.

### Add environment variables in Vercel

Vercel Dashboard → Your Project → Settings → Environment Variables
Add every variable from `.env.example` with production values.

### Cron job

`vercel.json` configures the listing sync cron:
```json
{ "path": "/api/cron/sync-listings", "schedule": "*/15 * * * *" }
```
Vercel will call this every 15 minutes automatically. Set `CRON_SECRET` in both Vercel env vars and your local `.env.local`.

---

## IDX Compliance (SABOR/LERA) — Non-Negotiable

Every listing display enforces:

1. **Font size** — `ListingAttribution` uses `style={{ fontSize: '14px' }}` inline (not class-based) to guarantee attribution text is never smaller than the description text. The `.idx-attribution` CSS class also enforces `font-size: max(14px, 0.875rem)`.

2. **Position** — `ListingAttribution variant="card"` renders in a `mt-auto` container below beds/baths/sqft on every `ListingCard`. `variant="inline"` and `variant="detail"` appear immediately after the price on the listing detail page — visible without scrolling.

3. **Guard** — `isListingDisplayable(listing)` returns `false` if `idx_participation !== true`. Any listing failing this check hits `notFound()` on the detail page and is filtered from search results.

4. **MLS disclaimer** — Full disclaimer block in the `detail` variant and below every `SearchResults` page.

**Do not remove or weaken any of these guards before going live with production SABOR credentials.**

---

## Neighborhood Pages

Six neighborhoods are configured in `src/lib/neighborhoods.ts`:

| Slug | Name |
|---|---|
| `alamo-ranch` | Alamo Ranch / Far West Side |
| `alamo-heights` | Alamo Heights |
| `helotes` | Helotes |
| `boerne` | Boerne |
| `stone-oak` | Stone Oak |
| `the-dominion` | The Dominion |

Each page at `/neighborhoods/[slug]` uses ISR (revalidate: 3600) and pulls live listings from Supabase + market stats from SimplyRETS.

### Adding neighborhood hero images

Place images at:
```
public/images/neighborhoods/alamo-ranch.jpg
public/images/neighborhoods/alamo-heights.jpg
public/images/neighborhoods/helotes.jpg
public/images/neighborhoods/boerne.jpg
public/images/neighborhoods/stone-oak.jpg
public/images/neighborhoods/the-dominion.jpg
```
Recommended: 1200×630px, landscape orientation.

---

## WordPress → Next.js Migration Redirects

The following redirects are configured in `next.config.ts` to preserve SEO equity from the existing WordPress site:

| Old URL | New URL |
|---|---|
| `/buy` | `/search` |
| `/buy-a-home` | `/search` |
| `/home-search` | `/search` |
| `/properties` | `/search` |
| `/home-valuation` | `/sell` |
| `/sell-your-home` | `/sell` |
| `/what-is-my-home-worth` | `/sell` |
| `/buyer-resources-2` | `/buyer-resources` |
| `/about-james` | `/about` |
| `/about-me` | `/about` |

Add additional redirects as needed before cutover.

---

## Switching from Sandbox to Production SimplyRETS

1. Update Vercel env vars:
   - `SIMPLYRETS_USER` → your SABOR IDX username
   - `SIMPLYRETS_PASSWORD` → your SABOR IDX password

2. Trigger a manual sync: `GET /api/cron/sync-listings` with `Authorization: Bearer YOUR_CRON_SECRET`

3. Verify listings are populating in Supabase

---

## Contact

**James Evans**
REALTOR® · lpt Realty · License #829730
📞 210-500-7980
✉️ james@evanspremierrealty.com
🌐 evanspremierrealty.com
