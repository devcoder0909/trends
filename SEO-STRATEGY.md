# Programmatic SEO & Search Strategy

## URL Architecture

Only routes with distinct search intent and verified supporting data are generated:

- `/` — Discovery hub & instant search
- `/colleges/` — All verified institutions
- `/colleges/odisha/` — State directory
- `/colleges/odisha/{city}/` — City directories (Bhubaneswar, Cuttack, Rourkela, Sambalpur, Berhampur)
- `/engineering-colleges/odisha/` and `/engineering-colleges/bhubaneswar/`
- `/btech-colleges/odisha/`
- `/mba-colleges/odisha/` and `/mba-colleges/bhubaneswar/`
- `/mca-colleges/odisha/`
- `/college/{slug}/` — Individual verified institution profiles
- `/courses/` and `/courses/{course-slug}/` — Course guides and verified offering lists

## Preventing Crawl Traps & Thin Pages

- Client-side filters (`DirectorySearchFilter.astro`) operate purely in DOM/memory without generating query-parameter URLs or crawlable filter links.
- Colleges in `draft` or `needs_review` status (e.g., `christ-college-cuttack.json`) are excluded from static route generation and `sitemap.xml`.
- Only `published` + `indexable` pages with valid canonical URLs appear in `/sitemap.xml`.
- `lastmod` values use substantive content update dates (`lastSubstantiveUpdate`), not build timestamps.

## Technical SEO Gates

- Unique `<title>` (`<= 60` chars) and meta description (`120–158` chars) enforced by `src/lib/seo/metadata.ts` and verified in `scripts/build/post-build.mjs`.
- Exactly one `<h1>` per page.
- Valid JSON-LD (`CollegeOrUniversity`, `BreadcrumbList`, `ItemList`, `Course`, `WebSite`) generated strictly from visible facts with zero fabricated ratings or reviews.
