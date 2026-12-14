# Data Sources & Collection Policy

## Prioritized Official Sources

1. **AISHE (`aishe.gov.in`)** — Canonical institution identity and AISHE codes (CSV/dataset import via `scripts/collect/adapters/aishe-adapter.mjs`).
2. **UGC (`ugc.gov.in`)** — Statutory university recognition status (`scripts/collect/adapters/ugc-adapter.mjs`).
3. **NIRF (`nirfindia.org`)** — Official annual India Rankings (`scripts/collect/adapters/nirf-adapter.mjs`).
4. **AICTE (`aicte-india.org`)** — Technical education approvals and intake via official CSV import (`scripts/collect/adapters/aicte-adapter.mjs`).
5. **State Admission Authorities**:
   - **OJEE (`ojee.nic.in`)** — Technical & professional counseling (`scripts/collect/adapters/ojee-adapter.mjs`).
   - **SAMS Odisha (`samsodisha.gov.in`)** — +3 Degree & CPET PG admissions via CSV import (`scripts/collect/adapters/sams-adapter.mjs`).
6. **Official Institution Websites** — Reachability and primary disclosure verification (`scripts/collect/adapters/official-college-adapter.mjs`).

## Compliance & Anti-Scraping Rules

- `scripts/collect/adapters/base-adapter.mjs` checks `robots.txt` before making any HTTP GET request and enforces per-host rate limiting (`minDelayMs`) and exponential backoff retries.
- Any HTTP `401`/`403`/`429` or CAPTCHA/Turnstile/bot-check response immediately halts collection for that host without bypass attempts.
- Competitor portals are never scraped or republished.
- Portals relying on interactive forms or downloadable spreadsheets use the CSV import adapter (`data/imports/`).

## Field-Specific Verification & Expiry

- Identity, accreditations, and rankings: 365-day verification window.
- Admissions & fees: 180-day verification window.
- Any field that cannot be verified from an official source remains `null` (`verificationStatus: "unverified"`).
