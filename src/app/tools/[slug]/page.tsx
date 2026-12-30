import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCompactColleges } from '@/lib/data/colleges';
import {
  getInteractiveToolBySlug,
  getInteractiveTools,
  type InteractiveToolEntry,
} from '@/lib/seo/expansion';
import { applySeoTokens, buildTitleCandidates } from '@/lib/seo/pillars';
import { buildCanonical, buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { shouldNoindexForRecovery } from '@/lib/seo/recovery-pruning';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  type FaqItem,
} from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { OdishaToolsClient } from '@/components/OdishaToolsClient';
import { NationalToolsClient } from '@/components/NationalToolsClient';

export const dynamicParams = false;

interface ToolMetaConfig {
  shortLabel: string;
  badge: string;
  officialPortalUrl: string;
  officialPortalLabel: string;
  relatedLinks: Array<{ href: string; title: string; subtitle: string }>;
  faqs: (year: number, session: string) => FaqItem[];
}

const TOOL_CONFIG: Record<string, ToolMetaConfig> = {
  'tool-jee-marks-percentile': {
    shortLabel: 'JEE Main Marks vs Percentile Predictor',
    badge: 'National JEE Main Tool',
    officialPortalUrl: 'https://jeemain.nta.nic.in',
    officialPortalLabel: 'jeemain.nta.nic.in (NTA JEE Main)',
    relatedLinks: [
      {
        href: '/exams/jee-main-odisha/',
        title: 'JEE Main Odisha Exam Hub',
        subtitle: 'NIT Rourkela, IIIT, OUTR & VSSUT cutoffs',
      },
      {
        href: '/odisha-btech-cutoff-jee-main/',
        title: 'BTech JEE Main Cutoffs',
        subtitle: 'Round-wise JoSAA & OJEE rank trends',
      },
      {
        href: '/tools/ojee-rank-college-predictor/',
        title: 'OJEE Rank & College Predictor',
        subtitle: 'Shortlist Odisha BTech & MCA colleges',
      },
      {
        href: '/btech-colleges-odisha/',
        title: 'Top B.Tech Colleges in Odisha',
        subtitle: 'Compare NIRF ranks, fees & ROI',
      },
    ],
    faqs: (year) => [
      {
        question: `How accurate is a JEE Main ${year} marks vs percentile predictor?`,
        answer: `Marks vs percentile varies slightly per shift difficulty under NTA normalization. This tool uses historical NTA JEE Main normalization bands across ~14 lakh candidates to estimate your expected percentile and CRL rank range.`,
      },
      {
        question: `What JEE Main percentile is safe for NITs and state engineering colleges in ${year}?`,
        answer: `97+ percentile typically opens strong NIT Home State and IIIT branches, while 88–95 percentile covers state government engineering colleges (OUTR, VSSUT, IGIT) and GFTIs via JoSAA, CSAB, and OJEE counselling.`,
      },
    ],
  },
  'tool-neet-score-rank': {
    shortLabel: 'NEET-UG Score vs Rank Predictor',
    badge: 'National NEET-UG Tool',
    officialPortalUrl: 'https://neet.nta.nic.in',
    officialPortalLabel: 'neet.nta.nic.in (NTA NEET-UG)',
    relatedLinks: [
      {
        href: '/odisha-mbbs-seat-matrix/',
        title: 'Odisha MBBS Seat Matrix',
        subtitle: 'AIIMS, Govt GMCs & Deemed MBBS seats',
      },
      {
        href: '/odisha-neet-ug-counselling/',
        title: 'NEET-UG Counselling Guide',
        subtitle: 'MCC 15% AIQ & 85% State Quota rules',
      },
      {
        href: '/medical-colleges-odisha/',
        title: 'Medical Colleges Directory',
        subtitle: 'AIIMS, SCB, MKCG, IMS & SUM, KIMS',
      },
      {
        href: '/tools/odisha-neet-85-quota-cutoff-checker/',
        title: 'NEET 85% Quota Checker',
        subtitle: 'Check category-wise state MBBS cutoffs',
      },
    ],
    faqs: (year) => [
      {
        question: `How is NEET-UG ${year} All India Rank (AIR) calculated from marks out of 720?`,
        answer: `NTA ranks all qualifying candidates based on raw score out of 720 (+4 for correct, -1 for incorrect), applying Biology, Chemistry, Physics, and accuracy tie-breakers. Use this predictor to estimate your AIR band before MCC and state counselling.`,
      },
      {
        question: `What score is generally needed for Government MBBS seats in ${year}?`,
        answer: `15% All India Quota (MCC) and AIIMS campuses generally require top AIRs (640–685+ depending on paper difficulty), while 85% State Quota cutoffs vary by state domicile and reservation category.`,
      },
    ],
  },
  'tool-cgpa-gpa-converter': {
    shortLabel: 'CGPA to Percentage & GPA Converter',
    badge: 'India & Global Converter',
    officialPortalUrl: 'https://www.ugc.gov.in',
    officialPortalLabel: 'ugc.gov.in (UGC Grading Norms)',
    relatedLinks: [
      {
        href: '/boards/',
        title: 'CBSE & CHSE Board Hub',
        subtitle: 'Class 10 & 12 calculators and SQPs',
      },
      {
        href: '/cbse-board/',
        title: 'CBSE Board Hub',
        subtitle: 'Best-of-5 calculator & sample papers',
      },
      {
        href: '/btech-colleges-odisha/',
        title: 'B.Tech Colleges Directory',
        subtitle: 'BPUT & autonomous university programs',
      },
      {
        href: '/mba-colleges-odisha/',
        title: 'MBA & PGDM Colleges',
        subtitle: 'Compare CAT, XAT & placement packages',
      },
    ],
    faqs: () => [
      {
        question: 'How do CBSE and BPUT/AICTE convert 10-point CGPA to percentage?',
        answer: 'CBSE uses CGPA × 9.5, whereas BPUT and many AICTE-affiliated universities apply (CGPA − 0.5) × 10. Always check your university transcript back-side conversion rule before submitting job or PG applications.',
      },
      {
        question: 'How is Indian 10-point CGPA converted to German grades and US 4.0 GPA?',
        answer: 'German universities commonly apply the Modified Bavarian Formula: 1 + 3 × ((Max − Score) / (Max − MinPass)) on a 1.0 (best) to 5.0 scale, while US admissions evaluate percentage/CGPA on a 4.0 scale or via WES.',
      },
    ],
  },
  'tool-ojee-predictor': {
    shortLabel: 'OJEE Rank & College Predictor',
    badge: 'OJEE / JEE Main Tool',
    officialPortalUrl: 'https://ojee.nic.in',
    officialPortalLabel: 'ojee.nic.in (Official OJEE Portal)',
    relatedLinks: [
      {
        href: '/ojee-counselling-odisha/',
        title: 'OJEE Counselling Odisha Guide',
        subtitle: 'Seat matrix, reservation & choice-filling order',
      },
      {
        href: '/odisha-btech-cutoff-jee-main/',
        title: 'Odisha BTech JEE Main Cutoffs',
        subtitle: 'Home State ranks for NIT, OUTR, VSSUT & IGIT',
      },
      {
        href: '/exams/ojee/',
        title: 'OJEE Exam Hub & Colleges',
        subtitle: 'Participating govt & private colleges in Odisha',
      },
      {
        href: '/exams/jee-main-odisha/',
        title: 'JEE Main Odisha Exam Hub',
        subtitle: 'JoSAA & OJEE BTech accepting institutions',
      },
    ],
    faqs: (year, session) => [
      {
        question: `Does this OJEE ${year} tool show official Opening and Closing Ranks (OR/CR)?`,
        answer: `No closing ranks are fabricated here. Use this tool to shortlist verified Odisha colleges by exam track (JEE Main / OJEE, Lateral Entry, MBA, MCA), category reservation, and city, then confirm live ${session} round-wise OR/CR directly on ojee.nic.in or josaa.admissions.nic.in.`,
      },
      {
        question: `What are the OJEE reservation and TFW norms in Odisha for ${year}?`,
        answer: `Odisha state counselling applies SC (16.25%), ST (22.5%), SEBC (11.25%), EWS (10%), and PwBD (5% horizontal) reservations, plus 5% supernumerary Tuition Fee Waiver (TFW) seats in participating private/self-financing colleges subject to official income criteria.`,
      },
    ],
  },
  'tool-neet-odisha-checker': {
    shortLabel: 'Odisha NEET 85% Quota Checker',
    badge: 'NEET-UG MBBS Tool',
    officialPortalUrl: 'https://ojee.nic.in',
    officialPortalLabel: 'ojee.nic.in (Odisha NEET-UG Counselling)',
    relatedLinks: [
      {
        href: '/odisha-neet-ug-counselling/',
        title: 'Odisha NEET UG Counselling Guide',
        subtitle: '85% State Quota, AIIMS BBSR & fee rules',
      },
      {
        href: '/odisha-mbbs-seat-matrix/',
        title: 'Odisha MBBS Seat Matrix',
        subtitle: 'College-wise Govt, AIIMS & Private MBBS intake',
      },
      {
        href: '/exams/neet-ug-odisha/',
        title: 'NEET UG Odisha Exam Hub',
        subtitle: 'All verified Odisha medical colleges accepting NEET',
      },
      {
        href: '/medical-colleges-odisha/',
        title: 'Medical Colleges in Odisha',
        subtitle: 'Compare SCB, MKCG, VIMSAR, KIMS & SUM',
      },
    ],
    faqs: (year, session) => [
      {
        question: `How are Odisha MBBS seats divided across State Quota, AIQ, and Private/Deemed in ${year}?`,
        answer: `Odisha offers 1,800 State Govt MBBS seats (with 85% allotted via OJEE Odisha domicile counselling and 15% via MCC AIQ), 125 seats at AIIMS Bhubaneswar (100% MCC AIQ), and 1,100 Private/Deemed MBBS seats across KIMS, IMS & SUM, Hi-Tech, and DRIEMS.`,
      },
      {
        question: `Where should candidates verify live Odisha NEET-UG ${session} cutoff ranks?`,
        answer: `Check Odisha 85% State Quota merit lists and round-wise seat allotment results on ojee.nic.in, and check 15% AIQ, AIIMS Bhubaneswar, and Deemed University (KIMS, IMS & SUM) allotments on mcc.nic.in.`,
      },
    ],
  },
  'tool-sams-plus3-checker': {
    shortLabel: 'SAMS Odisha +3 Cutoff Checker',
    badge: 'SAMS +3 Degree Tool',
    officialPortalUrl: 'https://degree.samsodisha.gov.in',
    officialPortalLabel: 'degree.samsodisha.gov.in (SAMS +3 Portal)',
    relatedLinks: [
      {
        href: '/sams-odisha-plus-3-admission/',
        title: 'SAMS Odisha +3 Admission Guide',
        subtitle: 'Slide/Freeze/Float rules & NEP major/minor guide',
      },
      {
        href: '/autonomous-colleges-odisha/',
        title: 'Autonomous Colleges in Odisha',
        subtitle: 'Ravenshaw, BJB, GM University & district hubs',
      },
      {
        href: '/bsc-colleges-odisha/',
        title: 'B.Sc Colleges in Odisha',
        subtitle: 'Verified Science degree colleges across Odisha',
      },
      {
        href: '/ossp-odisha-scholarship-portal/',
        title: 'Odisha College Scholarships',
        subtitle: 'e-Medhabruti UG (Rs 10,000/yr) & OSSP schemes',
      },
    ],
    faqs: (year, session) => [
      {
        question: `How does SAMS Odisha +3 Honours allotment work in ${year}?`,
        answer: `Admissions to +3 (B.Sc, B.Com, BA) across Odisha government, aided, and autonomous colleges run through the Common Application Form (CAF) at degree.samsodisha.gov.in using Slide, Freeze, and Float options across selection rounds.`,
      },
      {
        question: `Are NEP 2020 Major and Minor subjects applicable for ${session} +3 admissions?`,
        answer: `Yes. Under NEP 2020 implementation in Odisha higher education institutions, students confirm their Major and Minor subject combinations during college reporting and induction after SAMS seat allotment.`,
      },
    ],
  },
  'tool-fee-scholarship-roi': {
    shortLabel: 'Fee & e-Medhabruti ROI Calculator',
    badge: 'Fee & Scholarship Tool',
    officialPortalUrl: 'https://scholarship.odisha.gov.in',
    officialPortalLabel: 'scholarship.odisha.gov.in (Odisha OSSP)',
    relatedLinks: [
      {
        href: '/ossp-odisha-scholarship-portal/',
        title: 'Odisha College Scholarships Hub',
        subtitle: 'e-Medhabruti, Gopabandhu Yojana & TFW eligibility',
      },
      {
        href: '/ojee-counselling-odisha/',
        title: 'OJEE Counselling & TFW Rules',
        subtitle: '5% supernumerary TFW seats in Odisha colleges',
      },
      {
        href: '/btech-colleges-odisha-low-fees/',
        title: 'Low-Fee BTech Colleges in Odisha',
        subtitle: 'Compare affordable government & private BTech fees',
      },
      {
        href: '/sams-odisha-plus-3-admission/',
        title: 'SAMS Odisha +3 Admission Guide',
        subtitle: 'Govt & autonomous degree admission process',
      },
    ],
    faqs: (year, session) => [
      {
        question: `How much financial support does e-Medhabruti provide in Odisha (${session})?`,
        answer: `Under Odisha State Scholarship Portal (scholarship.odisha.gov.in), e-Medhabruti provides Rs 10,000/year for UG (+3), Rs 15,000/year for PG, and Rs 20,000/year for Technical & Professional courses (BTech, MBBS, MBA, MCA) for eligible students with family income up to Rs 8 lakh/year.`,
      },
      {
        question: `What does the 5% TFW seat cover in Odisha ${year} admissions?`,
        answer: `Tuition Fee Waiver (TFW) seats cover 100% of the tuition fee component in participating Odisha technical/professional institutions, while hostel, mess, examination, and registration charges remain payable by the student.`,
      },
    ],
  },
};

function getToolConfig(tool: InteractiveToolEntry): ToolMetaConfig {
  return (
    TOOL_CONFIG[tool.id] || {
      shortLabel: applySeoTokens(tool.titleTemplate),
      badge: 'Interactive Odisha Tool',
      officialPortalUrl: 'https://ojee.nic.in',
      officialPortalLabel: 'Official Portal',
      relatedLinks: [
        {
          href: '/ojee-counselling-odisha/',
          title: 'OJEE Counselling Odisha',
          subtitle: 'Seat matrix & reservation guide',
        },
        {
          href: '/odisha-neet-ug-counselling/',
          title: 'Odisha NEET UG Counselling',
          subtitle: 'MBBS state quota & seat matrix',
        },
        {
          href: '/sams-odisha-plus-3-admission/',
          title: 'SAMS Odisha +3 Admission',
          subtitle: 'Honours cutoffs & degree colleges',
        },
        {
          href: '/ossp-odisha-scholarship-portal/',
          title: 'Odisha College Scholarships',
          subtitle: 'e-Medhabruti & OSSP schemes',
        },
      ],
      faqs: () => [],
    }
  );
}

export async function generateStaticParams() {
  const tools = await getInteractiveTools();
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = await getInteractiveToolBySlug(slug);
  if (!tool) return {};

  const { currentYear } = getSeoYear();
  const cfg = getToolConfig(tool);

  const titleCandidates = Array.from(
    new Set([
      ...buildTitleCandidates(tool.titleTemplate),
      `${cfg.shortLabel} ${currentYear} - Odisha`,
    ]),
  );

  const pathname = `/tools/${tool.slug}/`;
  return buildNextMetadata({
    titleCandidates,
    description: applySeoTokens(tool.metaDescriptionTemplate),
    pathname,
    noindex: shouldNoindexForRecovery(pathname),
    type: 'article',
  });
}

export default async function InteractiveToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [tool, allTools, compactColleges] = await Promise.all([
    getInteractiveToolBySlug(slug),
    getInteractiveTools(),
    getCompactColleges(),
  ]);

  if (!tool) notFound();

  const cfg = getToolConfig(tool);
  const { currentYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const h1 = applySeoTokens(tool.titleTemplate);
  const description = applySeoTokens(tool.metaDescriptionTemplate);
  const canonical = buildCanonical(`/tools/${tool.slug}/`);

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Colleges in Odisha', url: buildCanonical('/colleges-odisha/') },
    { name: cfg.shortLabel, url: canonical },
  ];

  const faqs = cfg.faqs(currentYear, academicSession);

  const schemas: Array<Record<string, unknown>> = [
    buildBreadcrumbSchema(breadcrumbs),
    buildArticleSchema({
      headline: h1,
      description,
      canonicalUrl: canonical,
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
    }),
  ];

  if (faqs.length > 0) {
    schemas.push(buildFaqSchema(faqs));
  }

  const siblingTools = allTools.filter((t) => t.slug !== tool.slug);

  return (
    <div className="space-y-7">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-6 sm:p-8">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-medium">
          <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-[#c2410c]">
            {cfg.badge}
          </span>
          <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#475569]">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
          <a
            href={cfg.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#f0fdf4] px-2.5 py-1 text-[#15803d] transition hover:bg-[#e2e8f0]"
          >
            Official: {cfg.officialPortalLabel} &rarr;
          </a>
        </div>

        <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">{h1}</h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">{description}</p>

        {tool.toolInputs.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-medium text-[#475569]">Interactive Inputs:</span>
            {tool.toolInputs.map((inputLabel) => (
              <span
                key={inputLabel}
                className="rounded-full bg-[#f1f5f9] px-3 py-1 font-medium text-[#0f172a]"
              >
                {inputLabel}
              </span>
            ))}
          </div>
        )}
      </section>

      {['tool-jee-marks-percentile', 'tool-neet-score-rank', 'tool-cgpa-gpa-converter'].includes(tool.id) ? (
        <NationalToolsClient toolId={tool.id} />
      ) : (
        <OdishaToolsClient toolId={tool.id} colleges={compactColleges} />
      )}

      <section aria-label="Related Odisha Admission Pillars and Exam Hubs" className="space-y-3">
        <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a]">
          Related Odisha Counselling Pillars &amp; Exam Hubs
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cfg.relatedLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="card-editorial-hover p-4"
            >
              <p className="text-sm font-semibold text-[#0f172a]">{item.title}</p>
              <p className="mt-1 text-xs text-[#475569]">{item.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="More Odisha Interactive Admission Tools" className="space-y-3">
        <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a]">
          More Interactive Odisha Admission &amp; Fee Tools
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {siblingTools.map((other) => {
            const otherTitle = applySeoTokens(other.titleTemplate);
            const otherDesc = applySeoTokens(other.metaDescriptionTemplate);
            return (
              <Link
                key={other.slug}
                href={`/tools/${other.slug}/`}
                className="card-editorial-hover p-5"
              >
                <p className="text-sm font-semibold text-[#0f172a]">{otherTitle}</p>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#475569]">{otherDesc}</p>
                <span className="mt-3 inline-block text-xs font-medium text-[#c2410c]">
                  Open Tool &rarr;
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-label="Tool verification methodology" className="card-editorial p-4 sm:p-5">
        <p className="text-xs leading-relaxed text-[#475569]">
          Formulas, seat matrices, and fee figures are audited against official portals by our{' '}
          <Link href="/about/#editorial-board" className="font-semibold text-[#0f172a] hover:text-[#c2410c] hover:underline">
            Counselling &amp; Scholarships Verification Desk
          </Link>
          .{' '}
          <Link href="/editorial-policy-and-data-sources/" className="font-semibold text-[#c2410c] hover:underline">
            Review our editorial policy &amp; official sources &rarr;
          </Link>
        </p>
      </section>

      {faqs.length > 0 && (
        <section aria-label="Frequently Asked Questions" className="space-y-3">
          <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a]">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="card-editorial p-5"
              >
                <h3 className="text-sm font-semibold text-[#0f172a]">{faq.question}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
