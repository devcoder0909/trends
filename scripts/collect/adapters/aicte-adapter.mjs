import { runCsvImportAdapter } from './csv-import-adapter.mjs';

export const sourceMeta = {
  sourceId: 'aicte',
  sourceName: 'AICTE Approved Institutions Directory',
  sourceOrganization: 'All India Council for Technical Education',
  sourceType: 'aicte',
  sourceUrl: 'https://www.aicte-india.org',
};

/**
 * AICTE's public statistics portal uses dynamic form queries; official exports
 * can be imported cleanly via data/imports/aicte-odisha.csv.
 */
export async function collectAicte() {
  return runCsvImportAdapter({
    ...sourceMeta,
    csvPath: 'data/imports/aicte-odisha.csv',
  });
}
