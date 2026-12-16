import fs from 'node:fs/promises';
import path from 'node:path';
import { getCompactColleges, type CompactCollegeInfo } from './data/colleges';

export type ExamCategory =
  | 'Engineering'
  | 'Medical'
  | 'Law'
  | 'Management'
  | 'Boards'
  | 'CUET & UG'
  | 'Govt';

export const EXAM_CATEGORIES: ExamCategory[] = [
  'Engineering',
  'Medical',
  'Law',
  'Management',
  'Boards',
  'CUET & UG',
  'Govt',
];

export type ExamStatus =
  | 'Registration Open'
  | 'Admit Card Out'
  | 'Exam Ongoing'
  | 'Result Awaited'
  | 'Upcoming';

export const EXAM_STATUSES: ExamStatus[] = [
  'Registration Open',
  'Admit Card Out',
  'Exam Ongoing',
  'Result Awaited',
  'Upcoming',
];

export type ExamTimelineStatus = 'completed' | 'active' | 'upcoming';

export type ExamSpokeSection = 'dates' | 'syllabus' | 'cutoff' | 'accepting-colleges';

export const EXAM_SPOKE_SECTIONS: ExamSpokeSection[] = [
  'dates',
  'syllabus',
  'cutoff',
  'accepting-colleges',
];

export interface ExamData {
  slug: string;
  name: string;
  shortName: string;
  category: ExamCategory;
  conductingBody: string;
  officialUrl: string;
  level: 'National' | 'State';
  status: ExamStatus;
  nextKeyDate: string;
  lastUpdated: string;
  seoTitle?: string;
  seoDescription?: string;
  quickAnswer: string;
  highlights: Array<{ label: string; value: string }>;
  timeline: Array<{
    event: string;
    date: string;
    startDate?: string;
    status: ExamTimelineStatus;
  }>;
  pattern: Array<{
    section: string;
    questions: string;
    marks: string;
    notes: string;
  }>;
  syllabusOverview?: Array<{
    subject: string;
    topics: string;
    weightage: string;
  }>;
  cutoffNotes?: Array<{
    category: string;
    benchmark: string;
    notes: string;
  }>;
  faqs: Array<{ question: string; answer: string }>;
  collegeFilterKey: string;
  newsTags?: string[];
  relatedDirectoryHref?: string;
  relatedDirectoryLabel?: string;
  estimatorTab?: 'jee' | 'neet';
}

const EXAMS_DIR = path.resolve(process.cwd(), 'data/exams');

export async function getAllExams(): Promise<ExamData[]> {
  let entries: string[];
  try {
    entries = await fs.readdir(EXAMS_DIR);
  } catch {
    return [];
  }

  const jsonFiles = entries.filter((name) => name.endsWith('.json') && !name.startsWith('_'));
  const exams: ExamData[] = [];

  for (const file of jsonFiles) {
    const raw = await fs.readFile(path.join(EXAMS_DIR, file), 'utf8');
    const parsed = JSON.parse(raw) as ExamData;
    exams.push(parsed);
  }

  return exams.sort((a, b) => a.name.localeCompare(b.name));
}

export async function getExamBySlug(slug: string): Promise<ExamData | undefined> {
  const all = await getAllExams();
  return all.find((e) => e.slug === slug);
}

export async function getCollegesForExam(exam: ExamData): Promise<CompactCollegeInfo[]> {
  const key = exam.collegeFilterKey.trim().toLowerCase();
  if (!key) return [];
  const colleges = await getCompactColleges();
  return colleges.filter((col) =>
    col.exams.some((ex) => ex.toLowerCase().includes(key)),
  );
}
