import { runCsvImportAdapter } from './csv-import-adapter.mjs';

export const sourceMeta = {
  sourceId: 'sams-odisha',
  sourceName: 'SAMS Odisha Higher Education Portal',
  sourceOrganization: 'Department of Higher Education, Government of Odisha',
  sourceType: 'state_authority',
  sourceUrl: 'https://www.samsodisha.gov.in',
};

export async function collectSamsOdisha() {
  return runCsvImportAdapter({
    ...sourceMeta,
    csvPath: 'data/imports/sams-odisha.csv',
  });
}
