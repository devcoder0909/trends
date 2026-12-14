import { compliantFetch, sanitizeText } from './base-adapter.mjs';

export const sourceMeta = {
  sourceId: 'nirf',
  sourceName: 'National Institutional Ranking Framework (NIRF)',
  sourceOrganization: 'Ministry of Education, Government of India',
  sourceType: 'nirf',
  sourceUrl: 'https://www.nirfindia.org',
};

const NIRF_TABLES = [
  { category: 'Engineering', year: 2025, url: 'https://www.nirfindia.org/Rankings/2025/EngineeringRanking.html' },
  { category: 'Management', year: 2025, url: 'https://www.nirfindia.org/Rankings/2025/ManagementRanking.html' },
  { category: 'Overall', year: 2025, url: 'https://www.nirfindia.org/Rankings/2025/OverallRanking.html' },
];

export async function collectNirf() {
  const collectedAt = new Date().toISOString();
  const records = [];
  const notes = [];

  for (const table of NIRF_TABLES) {
    const res = await compliantFetch(table.url, { minDelayMs: 2000, maxRetries: 1, timeoutMs: 10000 });
    if (!res.ok) {
      notes.push(`${table.category} (${table.year}): ${res.reason}`);
      continue;
    }

    // Parse table rows for Odisha institutions
    const rowRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
    let rowMatch;
    while ((rowMatch = rowRegex.exec(res.text)) !== null) {
      const cells = [];
      const tdRegex = /<td[^>]*>([\s\S]*?)<\/td>/gi;
      let tdMatch;
      while ((tdMatch = tdRegex.exec(rowMatch[1])) !== null) {
        cells.push(sanitizeText(tdMatch[1]));
      }
      if (cells.length >= 4) {
        const joined = cells.join(' | ').toLowerCase();
        if (joined.includes('odisha') || joined.includes('rourkela') || joined.includes('bhubaneswar') || joined.includes('sambalpur')) {
          const rankVal = Number.parseInt(cells[cells.length - 1], 10);
          records.push({
            institutionName: cells[1] || cells[0],
            city: cells[cells.length - 3] || null,
            state: 'Odisha',
            framework: 'NIRF',
            category: table.category,
            year: table.year,
            rank: Number.isNaN(rankVal) ? null : rankVal,
            _provenance: {
              sourceId: sourceMeta.sourceId,
              sourceUrl: table.url,
              sourceOrganization: sourceMeta.sourceOrganization,
              sourceType: sourceMeta.sourceType,
              collectedAt,
            },
          });
        }
      }
    }
  }

  return {
    ...sourceMeta,
    collectedAt,
    status: notes.length === NIRF_TABLES.length ? 'unreachable' : 'ok',
    note: notes.join('; ') || null,
    records,
  };
}
