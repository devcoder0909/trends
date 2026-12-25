import Link from 'next/link';
import type { Metadata } from 'next';
import { getRankingDirectoryPayload, slimRankingPayloadForPage } from '@/lib/data/course-rankings';
import { slugifyCityName } from '@/lib/data/course-nav';
import { getPresetForSlug } from '@/lib/data/stream-taxonomy';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { resolveCategorySeoArticle } from '@/lib/seo/category-articles';
import { buildCategoryQuickFactsRows } from '@/lib/data/quick-facts';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildFaqSchema, buildSimpleItemListSchema, type FaqItem } from '@/lib/schema/jsonld';
import { CategorySeoArticle } from '@/components/CategorySeoArticle';
import { CollegeDirectory } from '@/components/CollegeDirectory';
import { QuickFactsTable } from '@/components/QuickFactsTable';
import { JsonLd } from '@/components/JsonLd';
import { MapPinIcon } from '@/components/Icons';

export async function generateMetadata(): Promise<Metadata> {
  const { colleges } = await getRankingDirectoryPayload();
  const { currentYear, academicSession } = getSeoYear();

  return buildNextMetadata({
    titleCandidates: [
      `Colleges in Odisha ${currentYear}: ${colleges.length} Verified Institutes`,
      `Odisha Colleges Directory ${academicSession}: Fees & Exams`,
    ],
    description: `Explore ${colleges.length} verified government and private colleges in Odisha for ${academicSession}. Filter by stream, degree, branch, city, and entrance exam.`,
    pathname: '/colleges/odisha/',
    type: 'website',
  });
}

export default async function OdishaCollegesStateHubPage() {
  const { colleges, courseTabs } = await getRankingDirectoryPayload();
  const { currentYear, academicSession, lastUpdatedDisplay } = getSeoYear();
  const canonical = buildCanonical('/colleges/odisha/');
  const courseRankingsMap = Object.fromEntries(courseTabs.map((t) => [t.slugKey, t]));
  const preset = getPresetForSlug('colleges-odisha');
  const scopedPayload = slimRankingPayloadForPage(colleges, courseRankingsMap, preset);

  const cityHubSlugs = new Set(['bhubaneswar', 'cuttack', 'rourkela', 'sambalpur', 'berhampur', 'balasore', 'puri']);
  const cityCounts = new Map<string, { name: string; count: number; href: string }>();
  for (const c of colleges) {
    const slug = slugifyCityName(c.cityName);
    if (!cityHubSlugs.has(slug)) continue;
    const prev = cityCounts.get(slug);
    cityCounts.set(slug, {
      name: c.cityName,
      count: (prev?.count || 0) + 1,
      href: `/colleges-${slug}/`,
    });
  }
  const topCities = Array.from(cityCounts.values()).sort((a, b) => b.count - a.count);

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Colleges', url: buildCanonical('/colleges/') },
    { name: 'Odisha', url: canonical },
  ];

  const govtCount = colleges.filter((c) => c.ownership === 'Government' || c.ownership === 'Government-Aided').length;
  const faqs: FaqItem[] = [
    {
      question: `How many verified Odisha colleges are covered for ${academicSession}?`,
      answer: `The Odisha state directory covers ${colleges.length} verified institutions (${govtCount} Government/Govt-Aided and ${colleges.length - govtCount} Private/Deemed) across Bhubaneswar, Cuttack, Rourkela, Sambalpur, Berhampur, Balasore, and Puri.`,
    },
    {
      question: 'Which entrance exams are accepted by Odisha colleges?',
      answer: 'Admissions run through JEE Main, JEE Advanced (JoSAA), OJEE, NEET-UG, CAT, XAT, XGMT, CLAT, GATE, CPET, and SAMS Odisha (+3) merit portals.',
    },
    {
      question: 'Are Odisha scholarship waivers applicable to these colleges?',
      answer: 'Yes. Eligible Odisha students can avail OSSP e-Medhabruti, Post-Matric, OJEE TFW tuition waivers, and National Scholarship Portal (NSP) schemes.',
    },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      `Colleges in Odisha ${currentYear}`,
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
        initialH1={`Top Colleges in Odisha (${academicSession}): Fees, Courses & Admissions`}
        initialSubtitle={`Compare all ${colleges.length} verified colleges across Odisha using cascading Stream, Degree, Branch, City, Ownership, and Exam filters.`}
        articleSlot={<CategorySeoArticle article={resolveCategorySeoArticle('odisha-state-overview')} />}
        quickFactsSlot={
          <QuickFactsTable
            sessionLabel={academicSession}
            rows={buildCategoryQuickFactsRows(colleges, courseRankingsMap, { slugOrKey: 'colleges-odisha' })}
          />
        }
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Colleges', href: '/colleges/' },
          { name: 'Odisha', href: '/colleges/odisha/' },
        ]}
        currentYear={currentYear}
        academicSession={academicSession}
        lastUpdatedDisplay={lastUpdatedDisplay}
      />

      <section aria-label="Major Odisha education cities" className="card-editorial p-4">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#64748b]">
          <MapPinIcon className="h-3.5 w-3.5 text-[#ff5522]" />
          <span>Major Odisha Education Cities</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {topCities.map((city) => (
            <Link
              key={city.href}
              href={city.href}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white px-3 text-xs font-semibold text-[#1e293b] transition hover:border-[#ffcab8] hover:text-[#ff5522]"
            >
              <span>{city.name}</span>
              <span className="num-mono text-[10px] text-[#64748b]">{city.count}</span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Odisha Directory FAQs" className="space-y-3">
        <h2 className="text-lg font-semibold text-[#0f172a] sm:text-xl">Odisha Directory FAQs ({currentYear})</h2>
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
