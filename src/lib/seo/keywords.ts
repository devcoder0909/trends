import fs from 'node:fs/promises';
import path from 'node:path';

export interface KeywordRecord {
  keyword: string;
  cluster: string;
  category: string;
  searchIntent: string;
  observedCompetition: 'Low-Medium' | 'Medium' | 'High';
  priorityRank: number | null;
  searchVolume: number | null;
  keywordDifficulty: number | null;
  cpcInr: number | null;
  serpCompetitors: string[];
  serpFeatures: string[];
  variations: string[];
  mappedUrl: string;
}

export interface KeywordRegistry {
  meta: {
    targetMarket: string;
    language: string;
    searchEngine: string;
    totalKeywords: number;
    topOpportunitiesCount: number;
    numericEnrichmentNote: string;
  };
  keywords: KeywordRecord[];
}

let cachedRegistry: KeywordRegistry | null = null;

export async function getKeywordRegistry(): Promise<KeywordRegistry> {
  if (cachedRegistry) return cachedRegistry;
  const raw = await fs.readFile(path.resolve(process.cwd(), 'data/seo/keywords.json'), 'utf8');
  cachedRegistry = JSON.parse(raw) as KeywordRegistry;
  return cachedRegistry;
}

export async function getKeywordsForUrl(pathname: string): Promise<KeywordRecord[]> {
  const reg = await getKeywordRegistry();
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return reg.keywords.filter((k) => k.mappedUrl === normalized);
}

export async function getTopOpportunities(limit = 12): Promise<KeywordRecord[]> {
  const reg = await getKeywordRegistry();
  return reg.keywords
    .filter((k) => k.priorityRank !== null)
    .sort((a, b) => (a.priorityRank ?? 999) - (b.priorityRank ?? 999))
    .slice(0, limit);
}
