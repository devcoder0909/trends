import fs from 'node:fs/promises';
import path from 'node:path';

const NSP_DATA_PATH = path.resolve(process.cwd(), 'data/seo/nsp.json');

export interface NspScheme {
  id: string;
  name: string;
  agency: string;
  levels: string[];
  profiles: string[];
  incomeLimitRupees: number;
  incomeLimitLabel: string;
  amount: string;
  eligibility: string;
  documents: string[];
}

export interface NspOtrStep {
  step: number;
  title: string;
  detail: string;
}

export interface NspCompetitorGap {
  competitor: string;
  gap: string;
}

export interface NspDataset {
  generatedAt: string;
  officialPortalUrl: string;
  portalName: string;
  ministries: string[];
  schemes: NspScheme[];
  otrSteps: NspOtrStep[];
  competitorGaps: NspCompetitorGap[];
}

let cachedNsp: NspDataset | null = null;

export async function getNspDataset(): Promise<NspDataset> {
  if (cachedNsp) return cachedNsp;
  const raw = await fs.readFile(NSP_DATA_PATH, 'utf8');
  cachedNsp = JSON.parse(raw) as NspDataset;
  return cachedNsp;
}
