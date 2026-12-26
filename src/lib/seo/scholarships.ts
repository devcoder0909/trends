import fs from 'node:fs/promises';
import path from 'node:path';

const SCHOLARSHIPS_PATH = path.resolve(process.cwd(), 'data/seo/scholarships.json');

export interface OdishaScholarshipScheme {
  id: string;
  name: string;
  department: string;
  levels: string[];
  eligibleCategories: string[];
  eligibleStudentsSummary?: string;
  incomeLimitRupees: number;
  incomeLimitLabel: string;
  minMarksPercent: number;
  minMarksLabel: string;
  benefitAmount: string;
  applicationPeriod?: string;
  applicationUrl?: string;
  courseDurationRule: string;
  domicileRequired: string;
  exclusions: string;
  requiredDocuments: string[];
}

export interface ScholarshipApplicationStep {
  step: number;
  title: string;
  detail: string;
}

export interface OdishaScholarshipDataset {
  generatedAt: string;
  officialPortalUrl: string;
  portalName: string;
  departments: string[];
  schemes: OdishaScholarshipScheme[];
  applicationSteps: ScholarshipApplicationStep[];
  npciChecklist: string[];
}

let cachedScholarships: OdishaScholarshipDataset | null = null;

export async function getOdishaScholarshipDataset(): Promise<OdishaScholarshipDataset> {
  if (cachedScholarships) return cachedScholarships;
  const raw = await fs.readFile(SCHOLARSHIPS_PATH, 'utf8');
  cachedScholarships = JSON.parse(raw) as OdishaScholarshipDataset;
  return cachedScholarships;
}
