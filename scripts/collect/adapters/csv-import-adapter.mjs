import fs from 'node:fs/promises';
import path from 'node:path';

/**
 * Simple RFC-4180-compatible CSV parser for official government/CSV imports.
 */
export function parseCsv(content) {
  const lines = content.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length < 2) return [];

  const splitRow = (row) => {
    const cells = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < row.length; i++) {
      const ch = row[i];
      if (ch === '"') {
        if (inQuotes && row[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        cells.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    cells.push(current.trim());
    return cells;
  };

  const headers = splitRow(lines[0]);
  return lines.slice(1).map((line) => {
    const values = splitRow(line);
    const obj = {};
    headers.forEach((header, idx) => {
      obj[header] = values[idx] ?? '';
    });
    return obj;
  });
}

export async function runCsvImportAdapter({
  sourceId,
  sourceName,
  sourceOrganization,
  sourceType,
  sourceUrl,
  csvPath,
}) {
  const collectedAt = new Date().toISOString();
  const absPath = path.resolve(csvPath);

  try {
    const raw = await fs.readFile(absPath, 'utf8');
    const rows = parseCsv(raw);
    return {
      sourceId,
      sourceName,
      sourceOrganization,
      sourceType,
      sourceUrl,
      collectedAt,
      status: 'ok',
      records: rows.map((row) => ({
        ...row,
        _provenance: {
          sourceId,
          sourceUrl: row.source_url || sourceUrl,
          sourceOrganization,
          sourceType,
          collectedAt,
        },
      })),
    };
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      return {
        sourceId,
        sourceName,
        sourceOrganization,
        sourceType,
        sourceUrl,
        collectedAt,
        status: 'skipped_no_import_file',
        note: `Manual CSV import file not found at ${csvPath}. Place official downloaded CSV here to ingest.`,
        records: [],
      };
    }
    return {
      sourceId,
      sourceName,
      sourceOrganization,
      sourceType,
      sourceUrl,
      collectedAt,
      status: 'error',
      note: err instanceof Error ? err.message : String(err),
      records: [],
    };
  }
}
