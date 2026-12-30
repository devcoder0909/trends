import Link from 'next/link';
import type { Metadata } from 'next';
import { getRankingDirectoryPayload, slimRankingPayloadForPage } from '@/lib/data/course-rankings';
import { getPresetForSlug, STREAM_LIST } from '@/lib/data/stream-taxonomy';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { resolveCategorySeoArticle } from '@/lib/seo/category-articles';
import { buildCategoryQuickFactsRows } from '@/lib/data/quick-facts';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildFaqSchema, buildSimpleItemListSchema, type FaqItem } from '@/lib/schema/jsonld';
import { CategorySeoArticle } from '@/components/CategorySeoArticle';
import { CollegeDirectory } from '@/components/CollegeDirectory';
import { QuickFactsTable } from '@/components/QuickFactsTable';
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
    description: `Browse ${colleges.length} verified government and private colleges across India for ${academicSession} with fees, NIRF ranks, cutoffs, and entrance exams.`,
    pathname: '/colleges/',
    type: 'website',
  });
}

export default async function CollegesIndexPage() {
  const { colleges, courseTabs } = await getRankingDirectoryPayload();
  const { currentYear, academicSession, lastUpdatedDisplay } = getSeoYear();
  const canonical = buildCanonical('/colleges/');
  const courseRankingsMap = Object.fromEntries(courseTabs.map((t) => [t.slugKey, t]));
  const preset = getPresetForSlug('colleges');
  const scopedPayload = slimRankingPayloadForPage(colleges, courseRankingsMap, preset);

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Colleges', url: canonical },
  ];

  const govtCount = colleges.filter((c) => c.ownership === 'Government' || c.ownership === 'Government-Aided').length;
  const faqs: FaqItem[] = [
    {
      question: `How many verified colleges are listed for ${academicSession}?`,
      answer: `This directory currently lists ${colleges.length} verified institutions across India (starting with Odisha: ${govtCount} Government/Public and ${colleges.length - govtCount} Private/Deemed campuses).`,
    },
    {
      question: 'Which filters are available in the unified college directory?',
      answer: 'Filter colleges by Stream (Engineering, Management, Medical, Computer Applications, Science, Law, Pharmacy), Degree, Specialization, State, City, Ownership, and Entrance Exam, or compare fees, placements, and NIRF rank side by side.',
    },
    {
      question: 'How is tuition, cutoff, and placement data verified?',
      answer: 'Every institution page cites NIRF, AISHE, UGC, AICTE, NMC, or official college portals directly without fabricated estimates.',
    },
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
    buildFaqSchema(faqs),
  ];

  return (
    <div className="space-y-5">
      <JsonLd schemas={schemas} />

      <CollegeDirectory
        colleges={scopedPayload.colleges}
        courseRankings={scopedPayload.courseRankings}
        totalDirectoryCount={scopedPayload.totalDirectoryCount}
        initialFilters={preset}
        initialH1={`Top Colleges in India (${academicSession})`}
        initialSubtitle={`Filter ${colleges.length} verified government and private colleges by Stream, Degree, Specialization, State, City, and Entrance Exam.`}
        articleSlot={<CategorySeoArticle article={resolveCategorySeoArticle('india-hub')} />}
        quickFactsSlot={
          <QuickFactsTable
            sessionLabel={academicSession}
            rows={buildCategoryQuickFactsRows(colleges, courseRankingsMap, { slugOrKey: 'all' })}
          />
        }
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Colleges', href: '/colleges/' },
        ]}
        currentYear={currentYear}
        academicSession={academicSession}
        lastUpdatedDisplay={lastUpdatedDisplay}
        pageSize={10}
      />

      <section aria-label="Browse by state and stream" className="card-editorial flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link
            href="/colleges/odisha/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#ffcab8] bg-[#fff3ee] px-3 py-1.5 font-semibold text-[#c2410c] hover:bg-[#ffe4d9]"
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
                className="rounded-full border border-[#e2e8f0] bg-white px-3 py-1.5 font-semibold text-[#1e293b] hover:border-[#ffcab8] hover:text-[#c2410c]"
              >
                {st.label}
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-label="Directory FAQs" className="space-y-3">
        <h2 className="text-lg font-semibold text-[#0f172a] sm:text-xl">Directory FAQs ({currentYear})</h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {faqs.map((faq) => (
            <div key={faq.question} className="card-editorial p-4 sm:p-5">
              <h3 className="text-sm font-semibold text-[#0f172a]">{faq.question}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
