import { runCsvImportAdapter } from './csv-import-adapter.mjs';

export const sourceMeta = {
  sourceId: 'aishe',
  sourceName: 'All India Survey on Higher Education (AISHE)',
  sourceOrganization: 'Ministry of Education, Government of India',
  sourceType: 'aishe',
  sourceUrl: 'https://aishe.gov.in',
};

/**
 * AISHE distributes official institution directories via downloadable datasets/CSVs
 * on aishe.gov.in. This adapter ingests official AISHE CSV exports placed in
 * data/imports/aishe-odisha.csv without bypassing portal controls.
 */
export async function collectAishe() {
  return runCsvImportAdapter({
    ...sourceMeta,
    csvPath: 'data/imports/aishe-odisha.csv',
  });
}
