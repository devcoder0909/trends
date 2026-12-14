import fs from 'node:fs/promises';
import path from 'node:path';
import { collectAishe } from './adapters/aishe-adapter.mjs';
import { collectUgc } from './adapters/ugc-adapter.mjs';
import { collectNirf } from './adapters/nirf-adapter.mjs';
import { collectAicte } from './adapters/aicte-adapter.mjs';
import { collectOjee } from './adapters/ojee-adapter.mjs';
import { collectSamsOdisha } from './adapters/sams-adapter.mjs';
import { collectOfficialCollegeHealth } from './adapters/official-college-adapter.mjs';

const args = new Set(process.argv.slice(2));
const skipNetwork = args.has('--offline');

async function main() {
  const startedAt = new Date().toISOString();
  const results = [];

  // Always run local CSV import adapters (AISHE, AICTE, SAMS Odisha)
  results.push(await collectAishe());
  results.push(await collectAicte());
  results.push(await collectSamsOdisha());

  if (!skipNetwork) {
    results.push(await collectUgc());
    results.push(await collectNirf());
    results.push(await collectOjee());
    results.push(await collectOfficialCollegeHealth());
  }

  const outDir = path.resolve('scripts/collect/.tmp');
  await fs.mkdir(outDir, { recursive: true });
  const payload = {
    startedAt,
    finishedAt: new Date().toISOString(),
    offlineMode: skipNetwork,
    adapters: results,
  };

  const outPath = path.join(outDir, 'collected.json');
  await fs.writeFile(outPath, JSON.stringify(payload, null, 2), 'utf8');

  console.log(`Collection complete (${results.length} adapters). Saved to ${outPath}`);
  for (const r of results) {
    console.log(` - ${r.sourceId}: ${r.status} (${r.records.length} records)${r.note ? ` [${r.note}]` : ''}`);
  }
}

main().catch((err) => {
  console.error('Data collection failed:', err);
  process.exit(1);
});
