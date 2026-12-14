# Data Update Guide (No Database Required)

## Adding a New College

1. Create a new file `data/colleges/<unique-slug>.json` following the schema in `src/lib/data/types.ts`.
2. Verify all facts against official sources (`aishe.gov.in`, `ugc.gov.in`, `nirfindia.org`, `ojee.nic.in`, `samsodisha.gov.in`, or the college's official `.ac.in`/`.edu.in` website).
3. For any unverified field (fees, intake, placements, application dates), set `"value": null` and `"verificationStatus": "unverified"`. Never set unknown numeric values to `0`.
4. Add entries to `sourceRecords` with exact `sourceUrl`, `sourceOrganization`, `verifiedAt` (`YYYY-MM-DD`), and `academicYear`.
5. Set `"dataStatus": "published"`, `"published": true`, `"indexable": true` only when all indexing gate criteria are satisfied (otherwise keep `"dataStatus": "needs_review"`, `"published": false`, `"indexable": false`).
6. Run validation and build tests:
   ```bash
   npm run data:validate
   npm run data:report
   npm run build
   npm test
   ```

## Adding a New City or State

1. Add `data/states/<state-slug>.json` with `"published": true`.
2. Add `data/cities/<city-slug>.json` referencing `"stateSlug"`.
3. Add verified colleges referencing those `state` and `city` slugs.
4. Rebuild (`npm run build`)—the new routes and sitemap entries are generated automatically.

## Weekly Automated Refresh

`.github/workflows/refresh-data.yml` runs every Monday at 03:00 UTC (and can be triggered manually via `workflow_dispatch`). It collects permitted public data, compares diffs, generates `reports/data-monitoring-report.md`, and opens a Pull Request for human review when changes are found.
