# India College Discovery Directory (Odisha Launch)

A static-first, source-transparent, programmatic college discovery directory built with **Astro**, **TypeScript**, structured **JSON** data files, **Cloudflare Pages**, and **GitHub Actions**.

## Core Principles

- **Static-First Architecture**: Every college, course, city, and state page is pre-rendered into crawlable HTML with zero database or backend runtime dependency.
- **Strict Source Transparency**: Facts are attributed to official sources (AISHE, UGC, NIRF, AICTE, OJEE, SAMS Odisha, and official university/college websites) with verification dates.
- **No Fabricated Data**: Unknown fees, placements, rankings, or intake numbers are stored as `null` and explicitly marked as not yet verified—never displayed as `0` or estimated.
- **Indexing Quality Gates**: Draft, incomplete, or unverified records are excluded from public indexable routes and `sitemap.xml`.

## Quick Start

```bash
npm install
npm run dev
```

## Available Scripts

- `npm run dev` — Start local Astro dev server
- `npm run data:validate` — Validate schemas, duplicate guards, and indexing gates
- `npm run data:collect` — Run modular source adapters (`--offline` for local CSVs only)
- `npm run data:normalize` — Compare collected facts against `data/colleges/` and emit `reports/data-diff.json`
- `npm run data:report` — Generate `reports/data-monitoring-report.{md,json}`
- `npm run build` — Validate data, type-check Astro, build static HTML, and verify `dist/` SEO gates
- `npm test` — Run automated data, SEO, and route tests

## Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [DATA-SOURCES.md](./DATA-SOURCES.md)
- [SEO-STRATEGY.md](./SEO-STRATEGY.md)
- [DEPLOYMENT.md](./DEPLOYMENT.md)
- [DATA-UPDATE-GUIDE.md](./DATA-UPDATE-GUIDE.md)
