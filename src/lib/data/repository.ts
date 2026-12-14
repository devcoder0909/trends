import fs from 'node:fs/promises';
import path from 'node:path';
import type {
  CategoryRecord,
  CityRecord,
  CollegeRecord,
  CourseRecord,
  SourceRegistryEntry,
  StateRecord,
} from './types';
import { evaluateCollegeEligibility } from '../validation/indexing-gate';

const DATA_ROOT = path.resolve(process.cwd(), 'data');

async function readJsonFiles<T>(subDir: string): Promise<T[]> {
  const dir = path.join(DATA_ROOT, subDir);
  const entries = await fs.readdir(dir);
  const jsonFiles = entries.filter((f: string) => f.endsWith('.json')).sort();
  return Promise.all(
    jsonFiles.map(async (file: string) => {
      const content = await fs.readFile(path.join(dir, file), 'utf8');
      return JSON.parse(content) as T;
    }),
  );
}

export interface DirectoryData {
  states: StateRecord[];
  cities: CityRecord[];
  categories: CategoryRecord[];
  courses: CourseRecord[];
  sources: SourceRegistryEntry[];
  allColleges: CollegeRecord[];
  publishedColleges: CollegeRecord[];
}

let cachedData: DirectoryData | null = null;

export async function getDirectoryData(): Promise<DirectoryData> {
  if (cachedData) return cachedData;

  const [states, cities, categories, courses, allColleges, sourcesRaw] = await Promise.all([
    readJsonFiles<StateRecord>('states'),
    readJsonFiles<CityRecord>('cities'),
    readJsonFiles<CategoryRecord>('categories'),
    readJsonFiles<CourseRecord>('courses'),
    readJsonFiles<CollegeRecord>('colleges'),
    fs.readFile(path.join(DATA_ROOT, 'sources/registry.json'), 'utf8'),
  ]);

  const validStates = states.filter((s: StateRecord) => s.published);
  const validCities = cities.filter((c: CityRecord) => c.published);
  const validStateSet = new Set<string>(validStates.map((s: StateRecord) => s.slug));
  const validCitySet = new Set<string>(validCities.map((c: CityRecord) => c.slug));

  const publishedColleges = allColleges
    .filter((college: CollegeRecord) => {
      const evalResult = evaluateCollegeEligibility(college, {
        validStateSlugs: validStateSet,
        validCitySlugs: validCitySet,
      });
      return evalResult.indexable;
    })
    .sort((a: CollegeRecord, b: CollegeRecord) => a.name.localeCompare(b.name));

  cachedData = {
    states: validStates,
    cities: validCities,
    categories: categories.filter((c: CategoryRecord) => c.published),
    courses: courses.filter((c: CourseRecord) => c.published),
    sources: JSON.parse(sourcesRaw) as SourceRegistryEntry[],
    allColleges,
    publishedColleges,
  };

  return cachedData;
}

export function getLatestSubstantiveDate(dates: Array<string | null | undefined>): string {
  const valid = dates.filter((d): d is string => Boolean(d && /^\d{4}-\d{2}-\d{2}$/.test(d))).sort();
  return valid[valid.length - 1] ?? '2026-12-14';
}
