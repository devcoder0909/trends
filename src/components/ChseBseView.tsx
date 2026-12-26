import Link from 'next/link';
import type { UnifiedBoardPillarPage } from '@/lib/seo/expansion';
import type { UnifiedFlatPage } from '@/lib/seo/pillars';
import { buildCanonical, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildSimpleItemListSchema,
} from '@/lib/schema/jsonld';
import { getBoardPillarRichContent } from '@/lib/seo/board-content';
import { JsonLd } from './JsonLd';
import { Breadcrumbs } from './Breadcrumbs';
import { BoardLogo } from './BoardLogo';
import { BoardSeoSections } from './BoardSeoSections';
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
  const { currentYear, academicSession, admissionYear, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const canonical = buildCanonical(`/${page.slug}/`);
  const rich = getBoardPillarRichContent(page.slug, { currentYear, academicSession, admissionYear });

  const boardByPath = new Map(allBoardPillars.map((p) => [`/${p.slug}/`, p]));
  const dirByPath = new Map(unifiedDirectoryPages.map((p) => [`/${p.slug}/`, p]));

  const parentCrumb =
    page.slug === 'bse-odisha-10th' || page.slug === 'chse-odisha-plus-2'
      ? null
      : page.slug === 'sams-odisha-plus-2-admission' || page.slug === 'bse-odisha-10th-syllabus-question-papers'
        ? { name: 'BSE Odisha 10th', url: buildCanonical('/bse-odisha-10th/') }
        : { name: 'CHSE Odisha +2', url: buildCanonical('/chse-odisha-plus-2/') };

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'CHSE Board', url: buildCanonical('/chse-board/') },
    ...(parentCrumb ? [parentCrumb] : []),
    { name: page.label, url: canonical },
  ];

  const faqs = rich.faqs;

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

  const listItems = [
    ...funnelCards.map((fc) => ({ name: fc.title, url: buildCanonical(fc.href) })),
    ...siblingPages.map((sb) => ({ name: sb.label, url: buildCanonical(`/${sb.slug}/`) })),
  ];

  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema(breadcrumbs),
    buildFaqSchema(faqs),
    buildArticleSchema({
      headline: page.h1,
      description: page.description,
      canonicalUrl: canonical,
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
      keywords: [page.primaryKeyword, ...page.secondaryKeywords],
      aboutName: page.label,
    }),
  ];

  if (listItems.length > 0) {
    schemas.push(buildSimpleItemListSchema(`${page.label} Guides & Admission Pathways`, canonical, listItems));
  }

  return (
    <div className="space-y-7">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex flex-wrap gap-2 text-xs font-medium">
              <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-[#c2410c]">
                {page.badgeLabel}
              </span>
              <span className="rounded-full bg-[#f0fdf4] px-2.5 py-1 text-[#15803d]">
                {page.boardLevel}
              </span>
              <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#475569]">
                Session {academicSession} · Updated {lastUpdatedDisplay}
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">
              {page.h1}
            </h1>
          </div>

          <BoardLogo
            id={page.slug.includes('bse-odisha') ? 'odisha-bse' : 'odisha-chse'}
            name={page.slug.includes('bse-odisha') ? 'BSE Odisha' : 'CHSE Odisha'}
            size="md"
            priority
          />
        </div>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">{page.description}</p>
      </section>

      <BoardSeoSections
        rich={rich}
        topicKeywords={[page.primaryKeyword, ...page.secondaryKeywords]}
        childrenAfterOverview={page.isCalculator ? <OdishaBoardPercentageCalculator /> : undefined}
      />

      <section aria-label="Official portal and exam pattern notes" className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="card-editorial p-6">
          <h2 className="text-base font-medium tracking-[-0.01em] text-[#0f172a]">Official Board &amp; SAMS Portal</h2>
          <p className="mt-1.5 text-xs text-[#475569]">
            Always verify final exam schedules, syllabi, result links, and admission notices directly on official portals.
          </p>
          <div className="mt-3 rounded-xl border border-[#f1f5f9] bg-[#f8fafc] p-4">
            <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Primary Official Portal</div>
            <a
              href={page.officialPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block break-all text-sm font-semibold text-[#c2410c] hover:underline"
            >
              {page.officialPortal}
            </a>
          </div>
          <ul className="mt-3 space-y-1.5 text-xs text-[#475569]">
            <li className="flex items-center justify-between gap-2 border-b border-[#e2e8f0] pb-1.5">
              <span>BSE Odisha (10th HSC)</span>
              <a href="https://www.bseodisha.ac.in" target="_blank" rel="noopener noreferrer" className="font-medium text-[#c2410c] hover:underline">
                www.bseodisha.ac.in
              </a>
            </li>
            <li className="flex items-center justify-between gap-2 border-b border-[#e2e8f0] pb-1.5">
              <span>CHSE Odisha (+2 Council)</span>
              <a href="https://chseodisha.nic.in" target="_blank" rel="noopener noreferrer" className="font-medium text-[#c2410c] hover:underline">
                chseodisha.nic.in
              </a>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>SAMS Odisha (+2 &amp; +3)</span>
              <a href="https://samsodisha.gov.in" target="_blank" rel="noopener noreferrer" className="font-medium text-[#c2410c] hover:underline">
                samsodisha.gov.in
              </a>
            </li>
          </ul>
        </div>

        <div className="card-editorial p-6">
          <h2 className="text-base font-medium tracking-[-0.01em] text-[#0f172a]">CHSE / BSE Exam Pattern &amp; SAMS Linkage</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475569]">
            {patternNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      {page.slug.includes('chse-odisha-plus-2') && (
        <section
          id="rechecking-scrutiny"
          aria-label="CHSE Odisha Plus Two Confirmed Timeline, Vocational Stream and Rechecking Rules"
          className="card-editorial scroll-mt-24 space-y-4 p-6"
        >
          <div>
            <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a]">
              CHSE +2 Schedule (<span className="num-mono">{admissionYear}</span>), Vocational Stream, Rechecking &amp; Instant Exam
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Verified <strong className="text-[#15803d]">Confirmed</strong> CHSE milestones vs <strong className="text-[#475569]">Expected</strong> post-exam windows for Science, Commerce, Arts &amp; Vocational students.
            </p>
          </div>
          <div className="table-shell" data-hscroll="true">
            <table className="data-table">
              <thead>
                <tr>
                  <th>CHSE +2 Milestone</th>
                  <th>Schedule / Window</th>
                  <th>Status</th>
                  <th>Official Rule &amp; Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold text-[#0f172a]">+2 Admit Card &amp; CNR Release</td>
                  <td className="num-mono text-[#0f172a]">Dec 16, 2026 (SAMS e-Space)</td>
                  <td><span className="rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-xs font-semibold text-[#15803d]">Confirmed</span></td>
                  <td className="text-[#475569]">Schools download &amp; sign; report discrepancies only to coechseodisha@gmail.com</td>
                </tr>
                <tr>
                  <td className="font-semibold text-[#0f172a]">Internal Assessments &amp; Practicals</td>
                  <td className="num-mono text-[#0f172a]">Internal: Dec 22–Jan 3 · Practical: Jan 4–16, 2027</td>
                  <td><span className="rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-xs font-semibold text-[#15803d]">Confirmed</span></td>
                  <td className="text-[#475569]">Mandatory for Science, Vocational trade practicals &amp; Arts/Comm projects</td>
                </tr>
                <tr>
                  <td className="font-semibold text-[#0f172a]">Annual Theory Exams (Science, Arts, Comm, Vocational)</td>
                  <td className="num-mono text-[#0f172a]">Feb 16 – Mar 31, 2027 (10:00 AM – 1:00 PM)</td>
                  <td><span className="rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-xs font-semibold text-[#15803d]">Confirmed</span></td>
                  <td className="text-[#475569]">Separate 33% pass in Theory and Practical; Vocational follows notified trade split</td>
                </tr>
                <tr>
                  <td className="font-semibold text-[#0f172a]">CHSE +2 Result, Rechecking / Scrutiny &amp; Instant Exam</td>
                  <td className="num-mono text-[#475569]">May {admissionYear} (Result) · ~15 Days (Rechecking)</td>
                  <td><span className="rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-xs font-semibold text-[#475569]">Expected</span></td>
                  <td className="text-[#475569]">Online re-addition &amp; photocopy via chseodisha.nic.in; 1-subject failure eligible for Instant Exam</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {funnelCards.length > 0 && (
        <section
          id="admission-pathways"
          aria-label="Next step Odisha admission funnels"
          className="card-editorial scroll-mt-24 bg-[#f8fafc] p-6"
        >
          <h2 className="mb-1 text-lg font-medium tracking-[-0.01em] text-[#0f172a]">
            Next Step: Odisha Admission Funnels (<span className="num-mono">{currentYear}</span>)
          </h2>
          <p className="mb-4 text-sm text-[#475569]">
            Continue from {page.label} to verified Odisha colleges, SAMS admission hubs, and entrance counselling guides.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {funnelCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="card-editorial-hover flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-[#0f172a] hover:text-[#c2410c]"
              >
                <div>
                  <div>{card.title}</div>
                  <div className="text-xs font-normal text-[#475569]">{card.meta}</div>
                </div>
                <span className="text-[#c2410c]">&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {siblingPages.length > 0 && (
        <section aria-label="Sibling CHSE and BSE board guides">
          <h2 className="mb-3 text-lg font-medium tracking-[-0.01em] text-[#0f172a]">
            Related BSE &amp; CHSE Odisha Board Resources
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {siblingPages.map((sibling) => (
              <Link
                key={sibling.slug}
                href={`/${sibling.slug}/`}
                className="card-editorial-hover flex items-center justify-between px-4 py-3.5 text-sm font-medium text-[#c2410c]"
              >
                <div>
                  <div>{sibling.label}</div>
                  <div className="text-xs font-normal text-[#475569]">{sibling.boardLevel}</div>
                </div>
                <span>&rarr;</span>
              </Link>
            ))}
          </div>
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
    </div>
  );
}
