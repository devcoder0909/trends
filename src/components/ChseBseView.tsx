import Link from 'next/link';
import type { UnifiedBoardPillarPage } from '@/lib/seo/expansion';
import type { UnifiedFlatPage } from '@/lib/seo/pillars';
import { buildCanonical, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  type FaqItem,
} from '@/lib/schema/jsonld';
import { JsonLd } from './JsonLd';
import { Breadcrumbs } from './Breadcrumbs';
import { OdishaBoardPercentageCalculator } from './OdishaBoardPercentageCalculator';

interface ChseBseViewProps {
  page: UnifiedBoardPillarPage;
  allBoardPillars: UnifiedBoardPillarPage[];
  unifiedDirectoryPages: UnifiedFlatPage[];
}

const FALLBACK_FUNNEL_TITLES: Record<string, { title: string; meta: string }> = {
  '/courses-after-10th/': { title: 'Courses After 10th', meta: 'Stream & Diploma Guide' },
  '/btech-colleges-odisha/': { title: 'BTech Colleges in Odisha', meta: 'Engineering Directory' },
  '/medical-colleges-odisha/': { title: 'Medical Colleges in Odisha', meta: 'MBBS & NEET Directory' },
  '/bsc-colleges-odisha/': { title: 'B.Sc Colleges in Odisha', meta: 'Degree Directory' },
  '/agriculture-colleges-in-odisha/': { title: 'Agriculture Colleges in Odisha', meta: 'OUAT & Allied Sciences' },
  '/polytechnic-colleges-in-odisha/': { title: 'Polytechnic Colleges in Odisha', meta: 'Diploma Directory' },
  '/ojee-counselling-odisha/': { title: 'OJEE Counselling Odisha', meta: 'Admission Guide' },
  '/sams-odisha-plus-3-admission/': { title: 'SAMS Odisha +3 Admission', meta: 'Degree Merit & Cutoffs' },
  '/sams-odisha-plus-2-admission/': { title: 'SAMS Odisha +2 Admission', meta: 'Higher Secondary Merit' },
};

function getPatternNotes(page: UnifiedBoardPillarPage): string[] {
  if (page.id === 'board-bse-odisha-10th') {
    return [
      'Total Marks Structure: BSE Odisha Class 10 (HSC) evaluates 6 subjects of 100 marks each (600 marks total) across First Language, Second Language, Third Language, Mathematics, Science, and Social Science.',
      'Division Thresholds: 1st Division >= 60% (360+/600), 2nd Division >= 45% (270-359/600), and 3rd Division >= 33% (198-269/600), subject to individual paper pass norms.',
      'SAMS +2 Linkage: HSC percentage and category reservations determine Higher Secondary (+2 Science, Commerce, Arts) seat allotment through samsodisha.gov.in.',
    ];
  }
  if (page.id === 'board-sams-plus2-admission') {
    return [
      'Centralized CAF Workflow: Candidates apply via Common Application Form (CAF) on samsodisha.gov.in after BSE Odisha 10th, CBSE, or ICSE Class 10 results.',
      'Slide / Freeze / Float Options: Allotted applicants must choose Freeze (lock seat), Slide (upgrade within same Higher Secondary School), or Float (upgrade to higher preference) within the round deadline.',
      'Reservation & Weightage: Merit lists follow Odisha state reservation rules and verified board marks from the respective examination board.',
    ];
  }
  if (page.id === 'board-chse-science-after-12th') {
    return [
      'Engineering & Technology: BTech admissions across NIT Rourkela, IIIT Bhubaneswar, OUTR, VSSUT, and private universities use JEE Main / OJEE ranks alongside +2 Science PCM eligibility.',
      'Medical & Allied Health: MBBS/BDS seats via NEET-UG (85% Odisha state quota + 15% AIQ/Deemed) require PCB + English with minimum qualifying percentage norms.',
      'SAMS +3 & Agriculture: B.Sc (Hons) admissions run through degree.samsodisha.gov.in, while B.Sc Agriculture / BVSc seats are filled via OUAT Entrance.',
    ];
  }
  if (page.id === 'board-chse-commerce-arts-after-12th') {
    return [
      'SAMS Odisha +3 Admissions: B.Com (Hons) and BA (Hons) admissions to Ravenshaw, BJB Autonomous, Rama Devi, and state degree colleges use CHSE/CBSE +2 aggregate marks on degree.samsodisha.gov.in.',
      'Professional Pathways: Management (BBA), Computer Applications (BCA), Integrated Law (BA/BBA LLB via CLAT or university tests), and Teacher Education pathways open immediately after +2.',
      'Division & Merit Alignment: 1st Division (>= 60%) strengthens admission chances in high-demand Honours streams at premier autonomous colleges.',
    ];
  }
  return [
    '600-Mark Evaluation Format: CHSE Odisha +2 examines 2 Compulsory Languages (English & MIL) + 3 Electives + 1 Fourth Optional Subject (100 marks each; 70 theory + 30 practical for lab subjects).',
    'Passing & 4th Optional Rule: Minimum 33% aggregate is required (1st Div >= 60%, 2nd Div >= 45%, 3rd Div >= 33%); a passed 4th Optional can substitute a failed elective per CHSE norms.',
    'Odisha Higher Education Linkage: CHSE +2 scores govern SAMS Odisha +3 Honours merit lists (degree.samsodisha.gov.in) as well as OJEE, JEE Main, NEET-UG, and OUAT eligibility.',
  ];
}

export function ChseBseView({ page, allBoardPillars, unifiedDirectoryPages }: ChseBseViewProps) {
  const { currentYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const canonical = buildCanonical(`/${page.slug}/`);

  const boardByPath = new Map(allBoardPillars.map((p) => [`/${p.slug}/`, p]));
  const dirByPath = new Map(unifiedDirectoryPages.map((p) => [`/${p.slug}/`, p]));

  const parentCrumb =
    page.slug === 'bse-odisha-10th' || page.slug === 'chse-odisha-plus-2'
      ? null
      : page.slug === 'sams-odisha-plus-2-admission'
        ? { name: 'BSE Odisha 10th', url: buildCanonical('/bse-odisha-10th/') }
        : { name: 'CHSE Odisha +2', url: buildCanonical('/chse-odisha-plus-2/') };

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    ...(parentCrumb ? [parentCrumb] : []),
    { name: page.label, url: canonical },
  ];

  const faqs: FaqItem[] = [
    {
      question: `Where can students verify official ${page.label} notifications for ${academicSession}?`,
      answer: `Official date sheets, syllabi, sample question papers, and merit schedules are published directly on ${page.officialPortal} and samsodisha.gov.in.`,
    },
    {
      question: `How are BSE Odisha 10th and CHSE +2 percentages calculated out of 600 marks?`,
      answer: `Both BSE Odisha Class 10 (HSC) and CHSE Odisha +2 follow a 600-mark structure across 6 subjects of 100 marks each. Division thresholds are 1st Division (>= 60%), 2nd Division (>= 45%), and 3rd Division (>= 33%).`,
    },
    {
      question: `How does ${page.label} connect to SAMS Odisha and entrance admissions (${currentYear})?`,
      answer: `Class 10 HSC marks determine SAMS Odisha +2 Higher Secondary allotment (samsodisha.gov.in), while Class 12 (+2) marks determine SAMS +3 Honours cutoffs (degree.samsodisha.gov.in) and eligibility for OJEE, JEE Main, NEET-UG, and OUAT.`,
    },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildFaqSchema(faqs),
    buildArticleSchema({
      headline: page.h1,
      description: page.description,
      canonicalUrl: canonical,
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
    }),
  ];

  const funnelCards = page.funnelLinks.map((urlPath) => {
    const boardTarget = boardByPath.get(urlPath);
    if (boardTarget) {
      return { href: urlPath, title: boardTarget.label, meta: boardTarget.badgeLabel };
    }
    const dirTarget = dirByPath.get(urlPath);
    if (dirTarget) {
      return { href: urlPath, title: dirTarget.label, meta: dirTarget.badgeLabel };
    }
    const fallback = FALLBACK_FUNNEL_TITLES[urlPath];
    if (fallback) {
      return { href: urlPath, title: fallback.title, meta: fallback.meta };
    }
    return {
      href: urlPath,
      title: urlPath.replace(/^\/|\/$/g, '').replace(/-/g, ' '),
      meta: 'Odisha Admission Guide',
    };
  });

  const siblingPages = allBoardPillars.filter((p) => p.slug !== page.slug);
  const patternNotes = getPatternNotes(page);

  return (
    <div className="space-y-7">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-800">
            {page.badgeLabel}
          </span>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">
            {page.boardLevel}
          </span>
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-800">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {page.h1}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">{page.description}</p>

        {page.secondaryKeywords.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-semibold text-slate-700">Focus Topics:</span>
            {page.secondaryKeywords.map((kw) => (
              <span
                key={kw}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-medium text-slate-700"
              >
                {kw}
              </span>
            ))}
          </div>
        )}
      </section>

      {page.isCalculator && <OdishaBoardPercentageCalculator />}

      <section aria-label="Official portal and exam pattern notes" className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">Official Board &amp; SAMS Portal</h2>
          <p className="mt-1.5 text-xs text-slate-500">
            Always verify final exam schedules, syllabi, result links, and admission notices directly on official portals.
          </p>
          <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50/50 p-3.5">
            <div className="text-xs font-semibold text-slate-600">Primary Official Portal</div>
            <a
              href={page.officialPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block break-all text-sm font-bold text-blue-700 underline hover:text-blue-900"
            >
              {page.officialPortal}
            </a>
          </div>
          <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
            <li className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1">
              <span>BSE Odisha (10th HSC)</span>
              <a href="https://www.bseodisha.ac.in" target="_blank" rel="noopener noreferrer" className="font-medium text-blue-700 underline">
                www.bseodisha.ac.in
              </a>
            </li>
            <li className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1">
              <span>CHSE Odisha (+2 Council)</span>
              <a href="https://chseodisha.nic.in" target="_blank" rel="noopener noreferrer" className="font-medium text-blue-700 underline">
                chseodisha.nic.in
              </a>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>SAMS Odisha (+2 &amp; +3)</span>
              <a href="https://samsodisha.gov.in" target="_blank" rel="noopener noreferrer" className="font-medium text-blue-700 underline">
                samsodisha.gov.in
              </a>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">CHSE / BSE Exam Pattern &amp; SAMS Linkage</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
            {patternNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      {funnelCards.length > 0 && (
        <section
          aria-label="Next step Odisha admission funnels"
          className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 shadow-xs"
        >
          <h2 className="mb-1 text-lg font-bold text-slate-900">
            Next Step: Odisha Admission Funnels ({currentYear})
          </h2>
          <p className="mb-4 text-sm text-slate-600">
            Continue from {page.label} to verified Odisha colleges, SAMS admission hubs, and entrance counselling guides.
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {funnelCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="flex items-center justify-between rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-2xs hover:border-emerald-400 hover:text-blue-700"
              >
                <div>
                  <div>{card.title}</div>
                  <div className="text-xs font-normal text-slate-500">{card.meta}</div>
                </div>
                <span className="text-blue-700">&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {siblingPages.length > 0 && (
        <section aria-label="Sibling CHSE and BSE board guides">
          <h2 className="mb-3 text-lg font-bold text-slate-900">
            Related BSE &amp; CHSE Odisha Board Resources
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
            {siblingPages.map((sibling) => (
              <Link
                key={sibling.slug}
                href={`/${sibling.slug}/`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-blue-700 shadow-2xs hover:border-blue-400"
              >
                <div>
                  <div>{sibling.label}</div>
                  <div className="text-xs font-normal text-slate-500">{sibling.boardLevel}</div>
                </div>
                <span>&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section aria-label="Frequently Asked Questions" className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions ({currentYear})</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900">{faq.question}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
