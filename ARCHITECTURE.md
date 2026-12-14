# System Architecture

## Stack Overview

- **Frontend / SSG**: Astro 5 + TypeScript (`output: 'static'`)
- **Styling**: Custom CSS (`src/styles/global.css`) using system font stack, zero external CSS frameworks
- **Client Interactivity**: Minimal vanilla JavaScript reading `/search-index.json` or filtering SSR-rendered college cards
- **Data Storage**: File-based structured JSON under `data/` (no database)
- **Hosting**: Cloudflare Pages Free (`dist/` static output + `public/_headers`)
- **Automation**: GitHub Actions (`.github/workflows/refresh-data.yml`)

## Directory Layout

- `data/colleges/` — One JSON file per institution (`<slug>.json`)
- `data/states/` — State metadata and statutory authorities (`odisha.json`)
- `data/cities/` — City taxonomy (`bhubaneswar.json`, `cuttack.json`, `rourkela.json`, `sambalpur.json`, `berhampur.json`)
- `data/categories/` — Programmatic directory categories and route-generation rules
- `data/courses/` — Canonical degree/course guides
- `data/sources/` — Registered official source catalog
- `src/lib/data/` — TypeScript types (`types.ts`) and build-time loader (`repository.ts`)
- `src/lib/validation/` — Publishing & indexing eligibility gate (`indexing-gate.ts`) and field-specific expiry rules
- `src/lib/seo/` — Canonical URL, title/description fitters (`metadata.ts`), and internal linking graph (`internal-links.ts`)
- `src/lib/schema/` — Schema.org JSON-LD builders (`CollegeOrUniversity`, `BreadcrumbList`, `ItemList`, `Course`, `WebSite`)
- `src/lib/search/` — Static search index builder (`/search-index.json`)
- `scripts/` — Modular data collection (`collect/`), normalization (`normalize/`), validation (`validate/`), monitoring (`report/`), and post-build checks (`build/`)

## Scaling Nationally

Adding a new state (e.g., West Bengal or Karnataka) requires only:
1. Adding `data/states/<state>.json`
2. Adding city JSONs in `data/cities/`
3. Adding verified institution JSONs in `data/colleges/`

All routes, internal links, search indexes, and sitemaps automatically expand at build time without changing application code.
