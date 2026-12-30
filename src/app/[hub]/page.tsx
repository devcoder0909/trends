import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCompactColleges, getPublishedColleges } from '@/lib/data/colleges';
import { buildCourseNavItems } from '@/lib/data/course-nav';
import { getRankingDirectoryPayload, slimRankingPayloadForPage } from '@/lib/data/course-rankings';
import { formatCompactNaac, formatCompactNirf } from '@/lib/data/formatters';
import { getPresetForSlug } from '@/lib/data/stream-taxonomy';
import {
  getAllProgrammaticCoursePages,
  getProgrammaticCoursePage,
  getRankedSlugsByCourseMap,
} from '@/lib/seo/programmatic-taxonomy';
import { getCbsePageBySlug, getUnifiedCbsePages } from '@/lib/seo/cbse';
import { getBoardPillarBySlug, getUnifiedBoardPillars } from '@/lib/seo/expansion';
import {
  getComparisonPages,
  getFlatPageBySlug,
  getUnifiedFlatPages,
} from '@/lib/seo/pillars';
import { buildCanonical, buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { shouldNoindexForRecovery } from '@/lib/seo/recovery-pruning';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildDirectoryItemListSchema,
  buildFaqSchema,
} from '@/lib/schema/jsonld';
import { buildHubSiloProfile } from '@/lib/seo/silos';
import { resolveCategorySeoArticle } from '@/lib/seo/category-articles';
import { buildCategoryQuickFactsRows } from '@/lib/data/quick-facts';
import { smartTitle } from '@/lib/seo/seo-core';
import { getCircularUpdatesForPath } from '@/lib/seo/circular-updates';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CategorySeoArticle } from '@/components/CategorySeoArticle';
import { CollegeDirectory } from '@/components/CollegeDirectory';
import { OfficialCircularLog } from '@/components/OfficialCircularLog';
import { QuickFactsTable } from '@/components/QuickFactsTable';
import {
  OdishaBtechComparisonMatrix,
  OdishaDiplomaComparisonMatrix,
} from '@/components/EngineeringDiplomaMatrices';
import { CollapsibleSeoIntro } from '@/components/CollapsibleSeoIntro';
import { CbsePageView } from '@/components/CbsePageView';
import { ChseBseView } from '@/components/ChseBseView';
import { ScholarshipPortalView } from '@/components/ScholarshipPortalView';
import { ProgrammaticCourseView } from '@/components/ProgrammaticCourseView';
import { ArrowRightIcon } from '@/components/Icons';
import { getOdishaScholarshipDataset } from '@/lib/seo/scholarships';

interface RankingHubConfig {
  initialCourseKey: string;
  lockCity?: string;
  geographyLabel: string;
  initialOwnership?: 'All' | 'Government' | 'Private';
  initialSortBy?: 'merit' | 'lowest_fee' | 'highest_avg' | 'highest_pkg';
}

const RANKING_HUB_CONFIG: Record<string, RankingHubConfig> = {
  'colleges-bhubaneswar': { initialCourseKey: 'all', lockCity: 'Bhubaneswar', geographyLabel: 'Bhubaneswar' },
  'btech-colleges-bhubaneswar': { initialCourseKey: 'btech', lockCity: 'Bhubaneswar', geographyLabel: 'Bhubaneswar' },
  'mba-colleges-bhubaneswar': { initialCourseKey: 'mba', lockCity: 'Bhubaneswar', geographyLabel: 'Bhubaneswar' },
  'mca-colleges-bhubaneswar': { initialCourseKey: 'mca', lockCity: 'Bhubaneswar', geographyLabel: 'Bhubaneswar' },
  'bca-colleges-bhubaneswar': { initialCourseKey: 'bca', lockCity: 'Bhubaneswar', geographyLabel: 'Bhubaneswar' },
  'colleges-cuttack': { initialCourseKey: 'all', lockCity: 'Cuttack', geographyLabel: 'Cuttack' },
  'colleges-rourkela': { initialCourseKey: 'all', lockCity: 'Rourkela', geographyLabel: 'Rourkela' },
  'colleges-sambalpur': { initialCourseKey: 'all', lockCity: 'Sambalpur', geographyLabel: 'Sambalpur' },
  'colleges-berhampur': { initialCourseKey: 'all', lockCity: 'Berhampur', geographyLabel: 'Berhampur' },
  'colleges-balasore': { initialCourseKey: 'all', lockCity: 'Balasore', geographyLabel: 'Balasore' },
  'colleges-puri': { initialCourseKey: 'all', lockCity: 'Puri', geographyLabel: 'Puri' },
  'engineering-colleges-cuttack': { initialCourseKey: 'engineering', lockCity: 'Cuttack', geographyLabel: 'Cuttack' },
  'engineering-colleges-rourkela': { initialCourseKey: 'engineering', lockCity: 'Rourkela', geographyLabel: 'Rourkela' },
  'engineering-colleges-sambalpur': { initialCourseKey: 'engineering', lockCity: 'Sambalpur', geographyLabel: 'Sambalpur' },
  'engineering-colleges-berhampur': { initialCourseKey: 'engineering', lockCity: 'Berhampur', geographyLabel: 'Berhampur' },
  'colleges-odisha': { initialCourseKey: 'all', geographyLabel: 'Odisha' },
  'private-colleges-odisha': { initialCourseKey: 'all', geographyLabel: 'Odisha', initialOwnership: 'Private' },
  'government-colleges-odisha': { initialCourseKey: 'all', geographyLabel: 'Odisha', initialOwnership: 'Government' },
  'engineering-colleges-odisha': { initialCourseKey: 'engineering', geographyLabel: 'Odisha' },
  'btech-colleges-odisha': { initialCourseKey: 'btech', geographyLabel: 'Odisha' },
  'top-cse-colleges-in-bhubaneswar': { initialCourseKey: 'btech', lockCity: 'Bhubaneswar', geographyLabel: 'Bhubaneswar' },
  'private-engineering-colleges-odisha': { initialCourseKey: 'engineering', geographyLabel: 'Odisha', initialOwnership: 'Private' },
  'government-engineering-colleges-odisha': { initialCourseKey: 'engineering', geographyLabel: 'Odisha', initialOwnership: 'Government' },
  'btech-colleges-odisha-low-fees': { initialCourseKey: 'btech', geographyLabel: 'Odisha', initialSortBy: 'lowest_fee' },
  'ojee-engineering-colleges-odisha': { initialCourseKey: 'engineering', geographyLabel: 'Odisha' },
  'top-mtech-colleges-in-odisha': { initialCourseKey: 'mtech', geographyLabel: 'Odisha' },
  'polytechnic-colleges-in-odisha': { initialCourseKey: 'polytechnic', geographyLabel: 'Odisha' },
  'top-diploma-colleges-in-odisha': { initialCourseKey: 'polytechnic', geographyLabel: 'Odisha' },
  'top-diploma-colleges-in-bhubaneswar': { initialCourseKey: 'polytechnic', lockCity: 'Bhubaneswar', geographyLabel: 'Bhubaneswar' },
  'bca-colleges-odisha': { initialCourseKey: 'bca', geographyLabel: 'Odisha' },
  'mca-colleges-odisha': { initialCourseKey: 'mca', geographyLabel: 'Odisha' },
  'mba-colleges-odisha': { initialCourseKey: 'mba', geographyLabel: 'Odisha' },
  'mba-colleges-odisha-low-fees': { initialCourseKey: 'mba', geographyLabel: 'Odisha', initialSortBy: 'lowest_fee' },
  'ojee-mba-colleges-odisha': { initialCourseKey: 'mba', geographyLabel: 'Odisha' },
  'top-bba-colleges-in-odisha': { initialCourseKey: 'bba', geographyLabel: 'Odisha' },
  'bsc-colleges-odisha': { initialCourseKey: 'bsc', geographyLabel: 'Odisha' },
};

export const dynamicParams = false;

function renderDiplomaSection(slug: string, academicSession: string) {
  if (slug === 'top-diploma-colleges-in-bhubaneswar') {
    return (
      <section
        aria-label="Bhubaneswar diploma corridors, fees and SAMS admission snapshot"
        className="card-editorial bg-[#f8fafc] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg">
              Bhubaneswar Polytechnic Corridors, Fees &amp; SAMS Admission Snapshot ({academicSession})
            </h2>
            <p className="mt-1 text-xs text-[#475569]">
              Answer-first breakdown of Bhubaneswar government vs private diploma zones under SCTE&amp;VT Odisha and DTE&amp;T SAMS counselling.
            </p>
          </div>
          <Link
            href="/top-diploma-colleges-in-odisha/"
            className="text-xs font-semibold text-[#c2410c] hover:underline"
          >
            Compare Statewide Odisha Polytechnics &rarr;
          </Link>
        </div>

        <div className="table-shell mt-3" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Bhubaneswar Zone / Type</th>
                <th>Featured Institutes</th>
                <th>3-Year Fee Benchmark</th>
                <th>Admission &amp; Eligibility Channel</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#0f172a]">Chandrasekharpur (Govt)</td>
                <td className="text-[#475569]">
                  <Link href="/colleges/government-polytechnic-bhubaneswar/" className="font-semibold text-[#c2410c] hover:underline">
                    Government Polytechnic, Bhubaneswar
                  </Link>
                </td>
                <td className="num-mono font-semibold text-[#15803d]">~₹17.70K Total</td>
                <td className="text-[#475569]">SAMS Odisha Diploma (Class 10 &ge;35% / Lateral ITI/+2)</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Patia · Phulnakhara · North BBSR (Private)</td>
                <td className="text-[#475569]">
                  <Link href="/colleges/trident-academy/" className="font-medium text-[#0f172a] hover:text-[#c2410c] hover:underline">
                    Trident Academy
                  </Link>
                  ,{' '}
                  <Link href="/colleges/east-bhubaneswar/" className="font-medium text-[#0f172a] hover:text-[#c2410c] hover:underline">
                    EAST Bhubaneswar
                  </Link>
                  ,{' '}
                  <Link href="/colleges/ce-bhubaneswar/" className="font-medium text-[#0f172a] hover:text-[#c2410c] hover:underline">
                    CEB / COEB
                  </Link>
                </td>
                <td className="num-mono text-[#0f172a]">₹79.50K+ (EAST verified)</td>
                <td className="text-[#475569]">SAMS Odisha Diploma · B.Tech Lateral via OJEE</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Gangapada · Baniatangi · Janla / Khordha Belt</td>
                <td className="text-[#475569]">
                  <Link href="/colleges/gitam-bhubaneswar/" className="font-medium text-[#0f172a] hover:text-[#c2410c] hover:underline">
                    GITAM
                  </Link>
                  ,{' '}
                  <Link href="/colleges/giet-bhubaneswar/" className="font-medium text-[#0f172a] hover:text-[#c2410c] hover:underline">
                    GIET
                  </Link>
                  ,{' '}
                  <Link href="/colleges/gift-autonomous/" className="font-medium text-[#0f172a] hover:text-[#c2410c] hover:underline">
                    GIFT
                  </Link>
                  ,{' '}
                  <Link href="/colleges/gec-autonomous/" className="font-medium text-[#0f172a] hover:text-[#c2410c] hover:underline">
                    GEC
                  </Link>
                  ,{' '}
                  <Link href="/colleges/cv-raman-global/" className="font-medium text-[#0f172a] hover:text-[#c2410c] hover:underline">
                    CGU
                  </Link>
                  ,{' '}
                  <Link href="/colleges/bhubaneswar-polytechnic/" className="font-medium text-[#0f172a] hover:text-[#c2410c] hover:underline">
                    Bhubaneswar Polytechnic
                  </Link>
                </td>
                <td className="num-mono text-[#0f172a]">₹79.50K – ₹1.20L (verified)</td>
                <td className="text-[#475569]">skill.samsodisha.gov.in + OSSP Post-Matric / Nirman Shramik</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Jump Links + 26 Verified Bhubaneswar & Khordha SCTE&VT Polytechnics Directory */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <a href="#bbsr-polytechnics-26" className="rounded-full bg-[#fff3ee] px-3 py-1 font-semibold text-[#c2410c] hover:bg-[#ffe4d9]">
            All 26 Bhubaneswar Polytechnics &darr;
          </a>
          <a
            href="https://skill.samsodisha.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#e2e8f0] bg-white px-3 py-1 font-semibold text-[#0f172a] hover:border-[#ffcab8]"
          >
            Official SAMS Diploma Portal &nearr;
          </a>
          <a
            href="https://sctevtodisha.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#e2e8f0] bg-white px-3 py-1 font-semibold text-[#0f172a] hover:border-[#ffcab8]"
          >
            SCTE&amp;VT Odisha &nearr;
          </a>
        </div>

        <div id="bbsr-polytechnics-26" className="mt-5 scroll-mt-24">
          <h3 className="text-sm font-semibold text-[#0f172a] sm:text-base">
            26 Bhubaneswar &amp; Khordha SCTE&amp;VT / AICTE Polytechnic Colleges ({academicSession})
          </h3>
          <p className="mt-1 text-xs text-[#475569]">
            Comprehensive directory of Govt, Aided &amp; Private diploma institutes in the Bhubaneswar–Khordha cluster. Where institute-specific fee or seat data is not yet audited locally, inspect live SAMS DTE&amp;T matrices directly—we never fabricate numbers.
          </p>
          <div className="table-shell mt-3" data-hscroll="true">
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Institute Name</th>
                  <th>Type</th>
                  <th>Location Belt</th>
                  <th>3-Yr Fee / Intake Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Government Polytechnic, Bhubaneswar', slug: 'government-polytechnic-bhubaneswar', type: 'Government', area: 'Chandrasekharpur, BBSR', status: '~₹17.70K Total · Profiled' },
                  { name: 'Trident Academy of Technology (Diploma Wing)', slug: 'trident-academy', type: 'Private', area: 'Infocity, Patia, BBSR', status: 'Verified Profile (BPUT/SCTE&VT)' },
                  { name: 'EAST Bhubaneswar (Diploma)', slug: 'east-bhubaneswar', type: 'Private', area: 'Phulnakhara, BBSR–Cuttack', status: '~₹79.50K Verified · Profiled' },
                  { name: 'GITAM Bhubaneswar (Diploma)', slug: 'gitam-bhubaneswar', type: 'Private', area: 'Gangapada, BBSR', status: 'Verified Profile · SAMS Seat Matrix' },
                  { name: 'GIET Bhubaneswar (Diploma)', slug: 'giet-bhubaneswar', type: 'Private', area: 'Baniatangi, BBSR', status: 'Verified Profile · SAMS Seat Matrix' },
                  { name: 'GIFT Autonomous (Diploma)', slug: 'gift-autonomous', type: 'Private', area: 'Gramadiha, Gangapada, BBSR', status: 'Verified Profile · SAMS Seat Matrix' },
                  { name: 'Gandhi Engineering College (GEC)', slug: 'gec-autonomous', type: 'Private', area: 'Badaraghunathpur, Madanpur', status: 'Verified Profile · SAMS Seat Matrix' },
                  { name: 'C.V. Raman Polytechnic (CGU)', slug: 'cv-raman-global', type: 'Private', area: 'Mahura, Janla, BBSR', status: 'Verified Profile · SAMS Seat Matrix' },
                  { name: 'Bhubaneswar Polytechnic', slug: 'bhubaneswar-polytechnic', type: 'Private', area: 'Chandaka, BBSR', status: 'Verified Profile · SAMS Seat Matrix' },
                  { name: 'KIIT Polytechnic', slug: null, type: 'Private (KIIT Group)', area: 'Patia, Bhubaneswar', status: 'Check SAMS DTE&T · Official Portal' },
                  { name: 'Nilachal Polytechnic', slug: null, type: 'Private', area: 'Patharagadia / Patia, BBSR', status: 'Check SAMS DTE&T' },
                  { name: 'Krupajal Engineering School', slug: null, type: 'Private', area: 'Prashanti Vihar, Kausalya Ganga', status: 'Check SAMS DTE&T' },
                  { name: 'Koustuv School of Engineering', slug: null, type: 'Private', area: 'Patia, Bhubaneswar', status: 'Check SAMS DTE&T' },
                  { name: 'Nalanda Institute of Technology (Diploma)', slug: null, type: 'Private', area: 'Buddhist Villa, Chandaka, BBSR', status: 'Check SAMS DTE&T' },
                  { name: 'Ganesh Institute of Engineering & Technology (GIET Polytechnic)', slug: null, type: 'Private', area: 'Andharua, Bhubaneswar', status: 'Check SAMS DTE&T' },
                  { name: 'Central Institute of Petrochemicals Engg & Tech (CIPET: IPT)', slug: null, type: 'Central Govt', area: 'Bhubaneswar (Patia)', status: 'Central Govt Portal · CIPET Admission' },
                  { name: 'Central Tool Room & Training Centre (CTTC)', slug: null, type: 'Central Govt', area: 'Chandaka Industrial Estate, BBSR', status: 'Central Govt MSME · CTTC BBSR' },
                  { name: 'Einstein School of Engineering', slug: null, type: 'Private / Aided', area: 'Baniatangi, Khordha', status: 'Check SAMS DTE&T' },
                  { name: 'Maharaja Institute of Advanced Computing & Research', slug: null, type: 'Private / Aided', area: 'Khordha Belt', status: 'Check SAMS DTE&T' },
                  { name: 'MITS School of Engineering', slug: null, type: 'Private', area: 'Jatni, Bhubaneswar Belt', status: 'Check SAMS DTE&T' },
                  { name: 'Indotech College of Engineering (Polytechnic)', slug: null, type: 'Private', area: 'Malipada, Bhubaneswar', status: 'Check SAMS DTE&T' },
                  { name: 'Shibani Institute of Technical Education (SITE)', slug: null, type: 'Private', area: 'Chatabar, Janla, BBSR', status: 'Check SAMS DTE&T' },
                  { name: 'Mahavir Engineering College (Diploma)', slug: null, type: 'Private', area: 'Mahavir Nagar, Bhubaneswar', status: 'Check SAMS DTE&T' },
                  { name: 'Asian School of Technology', slug: null, type: 'Private', area: 'Muktapur, Khordha', status: 'Check SAMS DTE&T' },
                  { name: 'Barunei Institute of Engineering & Technology', slug: null, type: 'Private', area: 'Kadalibadi, Khordha', status: 'Check SAMS DTE&T' },
                  { name: 'Aryan School of Engineering & Technology', slug: null, type: 'Private', area: 'Jatni / Barakuda, Khordha', status: 'Check SAMS DTE&T' },
                ].map((inst, idx) => (
                  <tr key={inst.name}>
                    <td className="num-mono font-semibold text-[#605d52]">#{idx + 1}</td>
                    <td className="font-semibold text-[#0f172a]">
                      {inst.slug ? (
                        <Link href={`/colleges/${inst.slug}/`} className="text-[#c2410c] hover:underline">
                          {inst.name}
                        </Link>
                      ) : (
                        <span>{inst.name}</span>
                      )}
                    </td>
                    <td className="text-xs text-[#475569]">{inst.type}</td>
                    <td className="text-xs text-[#475569]">{inst.area}</td>
                    <td className="num-mono text-xs text-[#15803d]">{inst.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="SAMS Odisha Diploma Admission and Branches Guide" className="card-editorial bg-[#f8fafc] p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg">
          Odisha Statewide Diploma &amp; Polytechnic Admissions ({academicSession}) - SCTE&amp;VT &amp; SAMS Rules
        </h2>
        <Link
          href="/top-diploma-colleges-in-bhubaneswar/"
          className="text-xs font-semibold text-[#c2410c] hover:underline"
        >
          Bhubaneswar City Diploma List &rarr;
        </Link>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 text-xs text-[#475569] sm:grid-cols-3">
        <div className="rounded-lg border border-[#e2e8f0] bg-white p-3.5">
          <div className="font-semibold text-[#0f172a]">Merit Portal (No Entrance Test)</div>
          <p className="mt-1 leading-relaxed">
            Class 10 (HSC/CBSE/ICSE) pass with 35% aggregate enters 1st-year Diploma on{' '}
            <strong className="text-[#0f172a]">skill.samsodisha.gov.in</strong>; ITI / +2 Science students join 2nd-year Lateral Entry.
          </p>
        </div>
        <div className="rounded-lg border border-[#e2e8f0] bg-white p-3.5">
          <div className="font-semibold text-[#0f172a]">Core Industrial &amp; Tech Branches</div>
          <p className="mt-1 leading-relaxed">
            Civil, Mechanical, Electrical, Electronics &amp; Telecomm., CSE, Mining &amp; Metallurgy aligned to Rourkela, Angul–Sarang, Cuttack &amp; Bhubaneswar belts.
          </p>
        </div>
        <div className="rounded-lg border border-[#e2e8f0] bg-white p-3.5">
          <div className="font-semibold text-[#0f172a]">Public Flagships &amp; Scholarships</div>
          <p className="mt-1 leading-relaxed">
            IGIT Sarang and Government Polytechnic Bhubaneswar lead public ROI (~₹17.70K Govt tuition); OSSP Post-Matric &amp; Nirman Shramik aid covers eligible private seats.
          </p>
        </div>
      </div>
    </section>
  );
}

export async function generateStaticParams() {
  const [pages, cbsePages, boardPages, progPages] = await Promise.all([
    getUnifiedFlatPages(),
    getUnifiedCbsePages(),
    getUnifiedBoardPillars(),
    getAllProgrammaticCoursePages(),
  ]);
  const seen = new Set<string>();
  const all = [
    ...pages.map((page) => page.slug),
    ...cbsePages.map((cbse) => cbse.slug),
    ...boardPages.map((bp) => bp.slug),
    ...progPages.filter((p) => p.citySlug === null).map((p) => p.def.key),
  ];
  return all
    .filter((slug) => {
      if (seen.has(slug)) return false;
      seen.add(slug);
      return true;
    })
    .map((hub) => ({ hub }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ hub: string }>;
}): Promise<Metadata> {
  const { hub: slug } = await params;
  const page = await getFlatPageBySlug(slug);
  if (page) {
    const pathname = `/${page.slug}/`;
    return buildNextMetadata({
      titleCandidates: page.titleCandidates,
      description: page.description,
      pathname,
      noindex: shouldNoindexForRecovery(pathname),
      type: page.includeArticleSchema ? 'article' : 'website',
    });
  }

  const cbsePage = await getCbsePageBySlug(slug);
  if (cbsePage) {
    const pathname = `/${cbsePage.slug}/`;
    return buildNextMetadata({
      titleCandidates: cbsePage.titleCandidates,
      description: cbsePage.description,
      descriptionExtension: 'Official CBSE syllabus, SQP papers & Odisha admission routes.',
      pathname,
      noindex: shouldNoindexForRecovery(pathname),
      type: 'article',
    });
  }

  const boardPage = await getBoardPillarBySlug(slug);
  if (boardPage) {
    const pathname = `/${boardPage.slug}/`;
    return buildNextMetadata({
      titleCandidates: boardPage.titleCandidates,
      description: boardPage.description,
      descriptionExtension: 'Official Odisha board routine, passing norms & SAMS portals.',
      pathname,
      noindex: shouldNoindexForRecovery(pathname),
      type: 'article',
    });
  }

  const progPage = await getProgrammaticCoursePage(slug, null);
  if (progPage) {
    return buildNextMetadata({
      titleCandidates: progPage.titleCandidates,
      description: progPage.description,
      pathname: progPage.pathname,
      noindex: shouldNoindexForRecovery(progPage.pathname),
      type: 'website',
    });
  }

  return {};
}

function formatFactLabel(key: string): string {
  return key
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export default async function HubDirectoryPage({
  params,
}: {
  params: Promise<{ hub: string }>;
}) {
  const { hub: slug } = await params;
  const page = await getFlatPageBySlug(slug);
  if (!page) {
    const [cbsePage, allCbse, boardPage, allBoard, allUnified] = await Promise.all([
      getCbsePageBySlug(slug),
      getUnifiedCbsePages(),
      getBoardPillarBySlug(slug),
      getUnifiedBoardPillars(),
      getUnifiedFlatPages(),
    ]);
    if (cbsePage) {
      return (
        <CbsePageView
          page={cbsePage}
          allCbsePages={allCbse}
          unifiedDirectoryPages={allUnified}
        />
      );
    }
    if (boardPage) {
      return (
        <ChseBseView
          page={boardPage}
          allBoardPillars={allBoard}
          unifiedDirectoryPages={allUnified}
        />
      );
    }
    const progPage = await getProgrammaticCoursePage(slug, null);
    if (progPage) {
      const [compactColleges, rankedSlugsMap, rankingPayload] = await Promise.all([
        getCompactColleges(),
        getRankedSlugsByCourseMap(),
        getRankingDirectoryPayload(),
      ]);
      const navItems = buildCourseNavItems(compactColleges, {
        activeKey: progPage.def.key,
        rankedSlugsByCourse: rankedSlugsMap,
      });
      const courseRankingsMap = Object.fromEntries(rankingPayload.courseTabs.map((t) => [t.slugKey, t]));
      return (
        <ProgrammaticCourseView
          data={progPage}
          navItems={navItems}
          allColleges={rankingPayload.colleges}
          courseRankings={courseRankingsMap}
        />
      );
    }
    notFound();
  }

  const [allRecords, allCompact, allUnified, allComparisons] = await Promise.all([
    getPublishedColleges(),
    getCompactColleges(),
    getUnifiedFlatPages(),
    getComparisonPages(),
  ]);

  const recordMap = new Map(allRecords.map((r) => [r.slug, r]));
  const compactMap = new Map(allCompact.map((c) => [c.slug, c]));
  const unifiedByPath = new Map(allUnified.map((p) => [`/${p.slug}/`, p]));

  const rankBySlug = new Map<string, number>();
  const orderedRecords = [];

  for (const ref of page.rankedRefs) {
    const rec = recordMap.get(ref.slug);
    if (rec && !rankBySlug.has(rec.slug)) {
      rankBySlug.set(rec.slug, ref.rank);
      orderedRecords.push(rec);
    }
  }

  if (page.hubDefinition) {
    for (const rec of allRecords) {
      if (!rankBySlug.has(rec.slug) && page.hubDefinition.filterFn(rec)) {
        orderedRecords.push(rec);
      }
    }
  }

  const orderedCompact = orderedRecords
    .map((r) => compactMap.get(r.slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const govtCount = orderedCompact.filter(
    (c) => c.ownership === 'Government' || c.ownership === 'Government-Aided',
  ).length;
  const pvtCount = orderedCompact.filter((c) => c.ownership === 'Private').length;

  const { currentYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const canonical = buildCanonical(`/${page.slug}/`);

  const silo = buildHubSiloProfile(page, {
    collegeCount: orderedCompact.length,
    govtCount,
    pvtCount,
    topCollegeNames: orderedCompact.slice(0, 5).map((c) => c.shortName),
    currentYear,
    academicSession,
  });

  const breadcrumbs = silo.breadcrumbs;
  const hasRankedOrder = page.rankedRefs.length > 0;
  const faqs = silo.faqs;

  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema(breadcrumbs),
    buildDirectoryItemListSchema(page.h1, canonical, orderedRecords, SITE_URL),
    buildFaqSchema(faqs),
    buildArticleSchema({
      headline: page.h1,
      description: page.description,
      canonicalUrl: canonical,
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
      keywords: silo.topicKeywords,
      aboutName: page.label,
    }),
  ];

  const pageCollegeSlugs = new Set(orderedCompact.map((c) => c.slug));
  const relatedComparisons = allComparisons
    .filter((cmp) => cmp.parentPillar === `/${page.slug}/` || cmp.collegeSlugs.some((s) => pageCollegeSlugs.has(s)))
    .slice(0, 4);

  const relatedPages = silo.siloSpokeSlugs
    .map((s) => unifiedByPath.get(`/${s}/`))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .filter((p) => p.slug !== page.slug);

  const factEntries = page.keyGroundedFacts ? Object.entries(page.keyGroundedFacts) : [];
  if (page.slug === 'ossp-odisha-scholarship-portal') {
    const scholarshipDataset = await getOdishaScholarshipDataset();
    return (
      <ScholarshipPortalView
        page={page}
        dataset={scholarshipDataset}
        colleges={orderedCompact}
        relatedPages={relatedPages}
      />
    );
  }

  const isTopRankedList =
    page.kind === 'top-list' &&
    ['top-10-colleges-in-odisha', 'top-10-engineering-colleges-in-odisha', 'top-10-private-colleges-in-odisha', 'nirf-ranked-colleges-in-odisha'].includes(page.slug);
  const isDiplomaPage =
    page.slug === 'top-diploma-colleges-in-odisha' ||
    page.slug === 'top-diploma-colleges-in-bhubaneswar' ||
    page.slug === 'polytechnic-colleges-in-odisha';
  const isBtechMatrixPage =
    page.slug === 'btech-colleges-odisha' ||
    page.slug === 'btech-colleges-odisha-low-fees' ||
    page.slug === 'btech-colleges-bhubaneswar' ||
    page.slug === 'government-engineering-colleges-odisha' ||
    page.slug === 'private-engineering-colleges-odisha' ||
    page.slug === 'ojee-engineering-colleges-odisha' ||
    page.slug === 'engineering-colleges-odisha' ||
    page.slug === 'top-10-engineering-colleges-in-odisha' ||
    page.slug === 'top-cse-colleges-in-bhubaneswar';

  const rankingConfig = RANKING_HUB_CONFIG[page.slug];
  const [rankingPayload, rankedSlugsMap] = await Promise.all([
    getRankingDirectoryPayload(),
    rankingConfig ? getRankedSlugsByCourseMap() : Promise.resolve(null),
  ]);
  const courseRankingsMap = Object.fromEntries(rankingPayload.courseTabs.map((t) => [t.slugKey, t]));
  const courseNavItems = rankingConfig
    ? buildCourseNavItems(allCompact, {
        activeKey: rankingConfig.initialCourseKey,
        lockCity: rankingConfig.lockCity,
        rankedSlugsByCourse: rankedSlugsMap ?? undefined,
      })
    : [];

  const quickFactColleges = orderedCompact.length > 0 ? orderedCompact : rankingPayload.colleges;
  const categoryQuickFacts = buildCategoryQuickFactsRows(quickFactColleges, courseRankingsMap, {
    slugOrKey: page.slug,
    defaultExams: page.defaultExams,
  });

  const scopedDirectoryPayload = rankingConfig
    ? slimRankingPayloadForPage(
        rankingPayload.colleges,
        courseRankingsMap,
        getPresetForSlug(page.slug, rankingConfig.lockCity),
      )
    : slimRankingPayloadForPage(
        rankingPayload.colleges,
        courseRankingsMap,
        page.kind === 'pillar-guide' ? { state: 'Odisha' } : getPresetForSlug(page.slug, page.lockedCity),
        orderedCompact.length > 0 && orderedCompact.length < rankingPayload.colleges.length
          ? orderedCompact.map((oc) => oc.slug)
          : undefined,
      );

  return (
    <div className="space-y-6">
      <JsonLd schemas={schemas} />

      {rankingConfig ? (
        <>
          <CollegeDirectory
            colleges={scopedDirectoryPayload.colleges}
            courseRankings={scopedDirectoryPayload.courseRankings}
            totalDirectoryCount={scopedDirectoryPayload.totalDirectoryCount}
            initialFilters={getPresetForSlug(page.slug, rankingConfig.lockCity)}
            initialH1={page.h1}
            initialSubtitle={page.description}
            initialExtendedSeoText={silo.overviewSummary}
            articleSlot={
              <CategorySeoArticle
                article={resolveCategorySeoArticle(page.slug, rankingConfig.lockCity)}
              />
            }
            quickFactsSlot={<QuickFactsTable sessionLabel={academicSession} rows={categoryQuickFacts} />}
            breadcrumbs={breadcrumbs.map((b) => ({ name: b.name, href: new URL(b.url).pathname }))}
            lockCity={rankingConfig.lockCity}
            currentYear={currentYear}
            academicSession={academicSession}
            lastUpdatedDisplay={lastUpdatedDisplay}
          />
          {isBtechMatrixPage && (
            <OdishaBtechComparisonMatrix
              academicSession={academicSession}
              cityFocus={rankingConfig.lockCity}
            />
          )}
          {courseNavItems.length > 0 && (
            <nav aria-label={`Explore ${rankingConfig.geographyLabel} courses`} className="card-editorial p-4">
              <div className="mb-2 text-xs font-semibold text-[#64748b]">
                Explore {rankingConfig.geographyLabel} Colleges by Stream &amp; Degree
              </div>
              <ul className="flex flex-wrap gap-2 text-xs">
                {courseNavItems.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className="inline-flex h-7 items-center gap-1 rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3 font-semibold text-[#1e293b] transition hover:border-[#ffcab8] hover:text-[#c2410c]"
                    >
                      <span>{item.label}</span>
                      <span className="num-mono text-[10px] text-[#64748b]">({item.count})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {isDiplomaPage && (
            <>
              <OdishaDiplomaComparisonMatrix academicSession={academicSession} slug={page.slug} />
              {renderDiplomaSection(page.slug, academicSession)}
            </>
          )}
          <OfficialCircularLog
            heading="Official Counseling & Institutional Circular Log"
            entries={getCircularUpdatesForPath(`/${page.slug}/`)}
          />
        </>
      ) : (
        <>
          <Breadcrumbs items={breadcrumbs} />

          <section className="card-editorial p-4 sm:p-6">
            <div className="mb-2.5 flex flex-wrap gap-2 text-xs font-medium">
              <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-[#c2410c]">
                {page.badgeLabel}
              </span>
              <span className="num-mono rounded-full bg-[#f0fdf4] px-2.5 py-1 text-[#15803d]">
                {orderedCompact.length} Verified Colleges
              </span>
              <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#0f172a]">
                Govt: {govtCount} · Private/Deemed: {pvtCount}
              </span>
              <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#475569]">
                Session {academicSession} · Updated {lastUpdatedDisplay}
              </span>
            </div>

            <h1 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a] sm:text-[28px] sm:leading-[1.2]">
              {page.h1}
            </h1>
            <CollapsibleSeoIntro leadText={page.description} extendedText={silo.overviewSummary}>
              <CategorySeoArticle
                article={resolveCategorySeoArticle(page.slug, page.lockedCity)}
              />
            </CollapsibleSeoIntro>

            {page.defaultExams.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-medium text-[#475569]">Accepted Exams / Portals:</span>
                {page.defaultExams.map((exam) => (
                  <span
                    key={exam}
                    className="rounded-full bg-[#f1f5f9] px-3 py-1 font-medium text-[#0f172a]"
                  >
                    {exam}
                  </span>
                ))}
              </div>
            )}
          </section>

          <QuickFactsTable sessionLabel={academicSession} rows={categoryQuickFacts} />

          <OfficialCircularLog
            heading={`${page.label} Circular & Counselling Log`}
            entries={getCircularUpdatesForPath(`/${page.slug}/`)}
          />

          {factEntries.length > 0 && (
            <section
              aria-label="Verified counselling and policy facts"
              className="card-editorial bg-[#f8fafc] p-6"
            >
              <h2 className="mb-3 text-lg font-medium tracking-[-0.01em] text-[#0f172a]">
                Official Norms, Seat Matrix &amp; Key Verified Facts (<span className="num-mono">{currentYear}</span>)
              </h2>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {factEntries.map(([key, value]) => {
                  const isUrl = typeof value === 'string' && /^https?:\/\//i.test(value.trim());
                  return (
                    <div key={key} className="card-editorial p-4">
                      <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                        {formatFactLabel(key)}
                      </div>
                      <div className="mt-1.5 text-sm font-medium text-[#0f172a]">
                        {isUrl ? (
                          <a
                            href={value.trim()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="break-all text-[#c2410c] hover:underline"
                          >
                            {value.trim()}
                          </a>
                        ) : (
                          value
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {isTopRankedList && (
            <section aria-label="Ranking methodology" className="card-editorial border-[#ffcab8] bg-[#fff9f7] p-4 sm:p-5">
              <h2 className="text-sm font-semibold text-[#0f172a]">Ranking Methodology ({currentYear})</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                Institutions are ordered strictly by published NIRF 2025 category rank (Engineering #13 before #39, Medical #14, University #15 before #17, Management #34/#45), statutory National Importance / DAE status, and verified NAAC grades—never by paid placement sponsorship.
              </p>
            </section>
          )}

          {!isTopRankedList && (
            <CollegeDirectory
              colleges={scopedDirectoryPayload.colleges}
              courseRankings={scopedDirectoryPayload.courseRankings}
              totalDirectoryCount={scopedDirectoryPayload.totalDirectoryCount}
              initialFilters={
                page.kind === 'pillar-guide'
                  ? { state: 'Odisha' }
                  : getPresetForSlug(page.slug, page.lockedCity)
              }
              lockCity={page.lockedCity}
              currentYear={currentYear}
              academicSession={academicSession}
              lastUpdatedDisplay={lastUpdatedDisplay}
              hideHero={true}
            />
          )}

          {isTopRankedList && (
            <section
              aria-label="Structured comparison table"
              className="table-shell"
            >
              <table className="data-table">
                <thead>
                  <tr>
                    {hasRankedOrder && <th className="w-14 text-center">Rank</th>}
                    <th>College</th>
                    <th>City</th>
                    <th>Ownership</th>
                    <th>NIRF / NAAC</th>
                    <th>Entrance Exams</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orderedCompact.map((c) => {
                    const rank = rankBySlug.get(c.slug);
                    return (
                      <tr key={c.slug}>
                        {hasRankedOrder && (
                          <td className="num-mono text-center font-semibold text-[#c2410c]">
                            {rank ? `#${rank}` : '—'}
                          </td>
                        )}
                        <td className="font-semibold text-[#0f172a]">
                          <Link href={`/colleges/${c.slug}/`} className="text-[#c2410c] hover:underline">
                            {c.shortName}
                          </Link>
                        </td>
                        <td className="text-[#475569]">{c.cityName}</td>
                        <td className="text-[#475569]">{c.ownership}</td>
                        <td className="num-mono text-[#475569]">
                          {formatCompactNirf(c.nirfSummary) || formatCompactNaac(c.naacGrade) || '—'}
                        </td>
                        <td className="text-[#475569]">{c.exams.slice(0, 2).join(', ') || '—'}</td>
                        <td className="text-right">
                          <Link
                            href={`/colleges/${c.slug}/`}
                            className="inline-flex items-center gap-1 rounded-md bg-[#c2410c] px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-[#9a3412]"
                          >
                            <span>View College</span>
                            <ArrowRightIcon className="h-3 w-3" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          )}
        </>
      )}

      {!rankingConfig && isBtechMatrixPage && (
        <OdishaBtechComparisonMatrix academicSession={academicSession} cityFocus={page.lockedCity} />
      )}
      {!rankingConfig && isDiplomaPage && (
        <>
          <OdishaDiplomaComparisonMatrix academicSession={academicSession} slug={page.slug} />
          {renderDiplomaSection(page.slug, academicSession)}
        </>
      )}

      <section aria-label="Silo overview" className="card-editorial p-5 sm:p-6">
        <h2 className="text-lg font-medium tracking-[-0.01em] text-[#0f172a]">
          {silo.siloName} Overview (<span className="num-mono">{academicSession}</span>)
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">{silo.overviewSummary}</p>
        <p className="mt-2.5 text-xs text-[#64748b]">
          Reviewed by{' '}
          <Link href="/about/#editorial-board" className="font-semibold text-[#0f172a] hover:text-[#c2410c] hover:underline">
            {SITE_NAME} Editorial Desk
          </Link>{' '}
          &middot;{' '}
          <Link href="/editorial-policy-and-data-sources/" className="font-semibold text-[#c2410c] hover:underline">
            Verification &amp; Official Sources
          </Link>
        </p>
      </section>

      {relatedComparisons.length > 0 && (
        <section aria-label="Head-to-head college comparisons">
          <h2 className="mb-3 text-lg font-medium tracking-[-0.01em] text-[#0f172a]">
            Head-to-Head College Comparisons (<span className="num-mono">{currentYear}</span>)
          </h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {relatedComparisons.map((cmp) => (
              <li key={cmp.slug}>
                <Link
                  href={cmp.fullSlug}
                  className="card-editorial-hover flex items-center justify-between px-5 py-3.5 text-sm font-medium text-[#c2410c]"
                >
                  <span>{smartTitle(cmp.primaryKeyword)}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="faqs" aria-label="Frequently Asked Questions" className="space-y-3 scroll-mt-24">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">Frequently Asked Questions (<span className="num-mono">{currentYear}</span>)</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="card-editorial p-5">
              <h3 className="text-sm font-semibold text-[#0f172a]">{faq.question}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {relatedPages.length > 0 && (
        <section aria-label="Related silo directories">
          <h2 className="mb-3 text-lg font-medium tracking-[-0.01em] text-[#0f172a]">
            Explore Within {silo.siloName} &amp; Related Guides
          </h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {relatedPages.map((rp) => (
              <li key={rp.slug}>
                <Link
                  href={`/${rp.slug}/`}
                  className="card-editorial-hover flex items-center justify-between px-4 py-3.5 text-sm font-medium text-[#c2410c]"
                >
                  <span>{rp.label}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
