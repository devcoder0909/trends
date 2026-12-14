import fs from 'node:fs/promises';
import path from 'node:path';

export function normalizeName(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/\b(the|of|and|for|in|at)\b/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function normalizeDomain(url) {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, '').toLowerCase();
  } catch {
    return null;
  }
}

async function loadExistingColleges() {
  const dir = path.resolve('data/colleges');
  const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.json'));
  const colleges = [];
  for (const file of files) {
    const data = JSON.parse(await fs.readFile(path.join(dir, file), 'utf8'));
    colleges.push({ file, data });
  }
  return colleges;
}

export async function runNormalization() {
  const collectedPath = path.resolve('scripts/collect/.tmp/collected.json');
  let collected = null;
  try {
    collected = JSON.parse(await fs.readFile(collectedPath, 'utf8'));
  } catch {
    console.log('No collected.json found. Run `npm run data:collect` first to normalize fresh source data.');
    return { status: 'no_collected_input', proposals: [] };
  }

  const existing = await loadExistingColleges();
  const byNameCity = new Map();
  const byDomain = new Map();
  const byAishe = new Map();

  for (const item of existing) {
    const key = `${normalizeName(item.data.name)}::${slugify(item.data.cityName || item.data.city)}`;
    byNameCity.set(key, item);
    const domain = normalizeDomain(item.data.officialWebsite);
    if (domain) byDomain.set(domain, item);
    if (item.data.aisheCode) byAishe.set(item.data.aisheCode.toUpperCase(), item);
  }

  const additions = [];
  const changes = [];
  const brokenLinks = [];

  for (const adapter of collected.adapters || []) {
    if (adapter.sourceId === 'official-college') {
      for (const rec of adapter.records || []) {
        if (!rec.reachable && !rec.blocked) {
          brokenLinks.push({
            slug: rec.slug,
            officialWebsite: rec.officialWebsite,
            reason: rec.reason,
            checkedAt: rec.checkedAt,
          });
        }
      }
      continue;
    }

    if (adapter.sourceId === 'nirf') {
      for (const rec of adapter.records || []) {
        const key = `${normalizeName(rec.institutionName)}::${slugify(rec.city || '')}`;
        const matched = byNameCity.get(key);
        if (!matched) {
          additions.push({
            sourceId: adapter.sourceId,
            institutionName: rec.institutionName,
            city: rec.city,
            state: rec.state,
            provenance: rec._provenance,
            reviewStatus: 'needs_review',
          });
          continue;
        }

        const existingRank = (matched.data.rankings || []).find(
          (r) => r.framework === 'NIRF' && r.category === rec.category && r.year === rec.year,
        );
        if (!existingRank && rec.rank !== null) {
          changes.push({
            slug: matched.data.slug,
            field: `rankings[NIRF:${rec.category}:${rec.year}]`,
            previousValue: null,
            proposedValue: rec.rank,
            provenance: rec._provenance,
            autoPublish: false,
          });
        } else if (existingRank && existingRank.rank !== rec.rank && rec.rank !== null) {
          changes.push({
            slug: matched.data.slug,
            field: `rankings[NIRF:${rec.category}:${rec.year}]`,
            previousValue: existingRank.rank,
            proposedValue: rec.rank,
            provenance: rec._provenance,
            autoPublish: false,
          });
        }
      }
    }

    if (adapter.sourceId === 'aishe') {
      for (const rec of adapter.records || []) {
        const aisheKey = (rec.aishe_code || '').toUpperCase();
        const domain = normalizeDomain(rec.official_website);
        const nameCityKey = `${normalizeName(rec.name)}::${slugify(rec.city || '')}`;
        const matched =
          (aisheKey && byAishe.get(aisheKey)) ||
          (domain && byDomain.get(domain)) ||
          byNameCity.get(nameCityKey);

        if (!matched && rec.name) {
          additions.push({
            sourceId: 'aishe',
            aisheCode: aisheKey || null,
            institutionName: rec.name,
            city: rec.city || null,
            state: rec.state || null,
            officialWebsite: rec.official_website || null,
            provenance: rec._provenance,
            reviewStatus: 'needs_review',
          });
        }
      }
    }
  }

  const reportDir = path.resolve('reports');
  await fs.mkdir(reportDir, { recursive: true });
  const diffReport = {
    generatedAt: new Date().toISOString(),
    summary: {
      additionsCount: additions.length,
      changesCount: changes.length,
      brokenLinksCount: brokenLinks.length,
    },
    additions,
    changes,
    brokenLinks,
  };

  await fs.writeFile(
    path.join(reportDir, 'data-diff.json'),
    JSON.stringify(diffReport, null, 2),
    'utf8',
  );

  console.log(
    `Normalization complete: ${additions.length} candidate additions, ${changes.length} field change proposals, ${brokenLinks.length} unreachable links.`,
  );
  return diffReport;
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('normalize-all.mjs')) {
  runNormalization().catch((err) => {
    console.error('Normalization failed:', err);
    process.exit(1);
  });
}
