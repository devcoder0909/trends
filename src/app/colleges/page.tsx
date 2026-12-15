import Link from 'next/link';
import type { Metadata } from 'next';
import { getRankingDirectoryPayload } from '@/lib/data/course-rankings';
import { getPresetForSlug, STREAM_LIST } from '@/lib/data/stream-taxonomy';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildSimpleItemListSchema } from '@/lib/schema/jsonld';
import { CollegeDirectory } from '@/components/CollegeDirectory';
import { JsonLd } from '@/components/JsonLd';
import { ArrowRightIcon, MapPinIcon } from '@/components/Icons';

export async function generateMetadata(): Promise<Metadata> {
  const { colleges } = await getRankingDirectoryPayload();
  const { academicSession } = getSeoYear();

  return buildNextMetadata({
    titleCandidates: [
      `Colleges Directory India (${academicSession}) - Fees & Rankings`,
      `Verified Colleges Directory ${academicSession} - All Streams`,
    ],
    description: `Browse ${colleges.length} verified government and private colleges across India (starting with Odisha) for ${academicSession} with fees, NIRF ranks, and exams.`,
    pathname: '/colleges/',
    type: 'website',
  });
}

export default async function CollegesIndexPage() {
  const { colleges, courseTabs } = await getRankingDirectoryPayload();
  const { currentYear, academicSession, lastUpdatedDisplay } = getSeoYear();
  const canonical = buildCanonical('/colleges/');
  const courseRankingsMap = Object.fromEntries(courseTabs.map((t) => [t.slugKey, t]));

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Colleges', url: canonical },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      `College Directory (${academicSession})`,
      canonical,
      colleges.slice(0, 30).map((c) => ({
        name: c.name,
        url: buildCanonical(`/colleges/${c.slug}/`),
      })),
    ),
  ];

  return (
    <div className="space-y-5">
      <JsonLd schemas={schemas} />

      <CollegeDirectory
        colleges={colleges}
        courseRankings={courseRankingsMap}
        initialFilters={getPresetForSlug('colleges')}
        initialH1={`Top Colleges in India (${academicSession}) - Starting with Odisha`}
        initialSubtitle={`Filter ${colleges.length} verified government and private colleges by Stream, Degree, Specialization, State, City, and Entrance Exam.`}
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Colleges', href: '/colleges/' },
        ]}
        currentYear={currentYear}
        academicSession={academicSession}
        lastUpdatedDisplay={lastUpdatedDisplay}
      />

      <section aria-label="Browse by state and stream" className="card-editorial flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link
            href="/colleges/odisha/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#ffcab8] bg-[#fff3ee] px-3 py-1.5 font-semibold text-[#ff5522] hover:bg-[#ffe4d9]"
          >
            <MapPinIcon className="h-3.5 w-3.5" />
            <span>Odisha Colleges ({colleges.length})</span>
            <ArrowRightIcon className="h-3 w-3" />
          </Link>
          {STREAM_LIST.slice(0, 5).map((st) => {
            const slug =
              st.key === 'Computer Applications'
                ? 'bca'
                : st.key === 'Medical'
                  ? 'medical-colleges-odisha'
                  : st.key.toLowerCase();
            return (
              <Link
                key={st.key}
                href={`/${slug}/`}
                className="rounded-full border border-[#e2e8f0] bg-white px-3 py-1.5 font-semibold text-[#1e293b] hover:border-[#ffcab8] hover:text-[#ff5522]"
              >
                {st.label}
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
