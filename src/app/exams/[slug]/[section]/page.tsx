import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  EXAM_SPOKE_SECTIONS,
  getAllExams,
  getCollegesForExam,
  getExamBySlug,
  type ExamSpokeSection,
} from '@/lib/exams';
import { buildNextMetadata } from '@/lib/seo/meta';
import { NationalExamSpokeView } from '@/components/NationalExamViews';

export const dynamicParams = false;

const SECTION_META: Record<
  ExamSpokeSection,
  {
    titleSuffix: string;
    desc: (shortName: string, body: string, nextDate: string) => string;
  }
> = {
  dates: {
    titleSuffix: 'Important Dates & Schedule',
    desc: (shortName, body, nextDate) =>
      `${shortName} complete schedule by ${body}: ${nextDate}. Check registration, admit card, exam shift & result timelines.`,
  },
  syllabus: {
    titleSuffix: 'Syllabus & Exam Pattern',
    desc: (shortName, body) =>
      `${shortName} syllabus & exam pattern by ${body}: subject-wise core topics, question counts, total marks, duration & marking scheme.`,
  },
  cutoff: {
    titleSuffix: 'Cutoffs, Ranks & PYQ Guide',
    desc: (shortName, body) =>
      `${shortName} cutoff benchmarks & past-year paper guide (${body}): category percentiles, qualifying norms & official portal links.`,
  },
  'accepting-colleges': {
    titleSuffix: 'Accepting Colleges List',
    desc: (shortName, body) =>
      `Verified colleges accepting ${shortName} (${body}): compare ownership, NAAC/NIRF ranks, course fees, placements & admission routes.`,
  },
};

export async function generateStaticParams() {
  const exams = await getAllExams();
  return exams.flatMap((exam) =>
    EXAM_SPOKE_SECTIONS.map((section) => ({ slug: exam.slug, section })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; section: string }>;
}): Promise<Metadata> {
  const { slug, section } = await params;
  if (!EXAM_SPOKE_SECTIONS.includes(section as ExamSpokeSection)) return {};
  const exam = await getExamBySlug(slug);
  if (!exam) return {};

  const spoke = section as ExamSpokeSection;
  const cfg = SECTION_META[spoke];
  const shortSectionMap: Record<ExamSpokeSection, string> = {
    dates: 'Dates & Timeline',
    syllabus: 'Syllabus & Pattern',
    cutoff: 'Cutoffs & PYQs',
    'accepting-colleges': 'Accepting Colleges',
  };

  return buildNextMetadata({
    titleCandidates: [
      `${exam.shortName} ${cfg.titleSuffix}`,
      `${exam.shortName} ${shortSectionMap[spoke]}`,
      `${exam.shortName} - ${shortSectionMap[spoke]}`,
    ],
    description: cfg.desc(exam.shortName, exam.conductingBody, exam.nextKeyDate),
    pathname: `/exams/${exam.slug}/${spoke}/`,
    noindex: true,
    type: 'article',
  });
}

export default async function ExamSpokePage({
  params,
}: {
  params: Promise<{ slug: string; section: string }>;
}) {
  const { slug, section } = await params;
  if (!EXAM_SPOKE_SECTIONS.includes(section as ExamSpokeSection)) notFound();

  const exam = await getExamBySlug(slug);
  if (!exam) notFound();

  const spoke = section as ExamSpokeSection;
  const colleges = spoke === 'accepting-colleges' ? await getCollegesForExam(exam) : [];

  return <NationalExamSpokeView exam={exam} section={spoke} colleges={colleges} />;
}
