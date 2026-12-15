import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCompactColleges } from '@/lib/data/colleges';
import { buildCourseNavItems } from '@/lib/data/course-nav';
import { buildNextMetadata } from '@/lib/seo/meta';
import {
  getAllProgrammaticCoursePages,
  getProgrammaticCoursePage,
  getRankedSlugsByCourseMap,
} from '@/lib/seo/programmatic-taxonomy';
import { ProgrammaticCourseView } from '@/components/ProgrammaticCourseView';

export const dynamicParams = false;

export async function generateStaticParams() {
  const all = await getAllProgrammaticCoursePages();
  return all
    .filter((p) => p.citySlug !== null)
    .map((p) => ({ hub: p.def.key, city: p.citySlug as string }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ hub: string; city: string }>;
}): Promise<Metadata> {
  const { hub, city } = await params;
  const page = await getProgrammaticCoursePage(hub, city);
  if (!page) return {};

  return buildNextMetadata({
    titleCandidates: page.titleCandidates,
    description: page.description,
    pathname: page.pathname,
    type: 'website',
  });
}

export default async function ProgrammaticCourseCityPage({
  params,
}: {
  params: Promise<{ hub: string; city: string }>;
}) {
  const { hub, city } = await params;
  const [page, allColleges, rankedSlugsMap] = await Promise.all([
    getProgrammaticCoursePage(hub, city),
    getCompactColleges(),
    getRankedSlugsByCourseMap(),
  ]);
  if (!page) notFound();

  const navItems = buildCourseNavItems(allColleges, {
    activeKey: page.def.key,
    lockCity: page.cityName ?? undefined,
    rankedSlugsByCourse: rankedSlugsMap,
  });

  return <ProgrammaticCourseView data={page} navItems={navItems} />;
}
