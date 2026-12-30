import Link from 'next/link';
import type { Metadata } from 'next';
import { getUnifiedCbsePages } from '@/lib/seo/cbse';
import { getNewsMatchingTags } from '@/lib/news';
import {
  CBSE_2027_PRACTICAL_ADMIT_SUMMARY,
  CBSE_2027_RESULTS_SUMMARY,
  CBSE_MICRO_FAQS,
} from '@/lib/seo/cbse-2027-data';
import { CBSE_EXTENDED_MASTER_FAQS } from '@/lib/seo/cbse-deep-guide';
import { CbseDeepGuideSections } from '@/components/CbseDeepGuideSections';
import { buildCanonical, buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildSimpleItemListSchema,
} from '@/lib/schema/jsonld';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BoardLogo } from '@/components/BoardLogo';
import { JsonLd } from '@/components/JsonLd';
import { CbseFaqAccordion } from '@/components/CbseFaqAccordion';
import { LatestNewsStrip } from '@/components/LatestNewsStrip';
import { OfficialCircularLog } from '@/components/OfficialCircularLog';
import { getCircularUpdatesForPath } from '@/lib/seo/circular-updates';
import {
  CbseAfter12thStrip,
  CbseDateSheetTables,
  CbseExamPatternTables,
  CbseHighlightsTable,
  CbseSqpTables,
  CbseSummaryTable,
  CbseTimelineTable,
} from '@/components/CbseTables';

export async function generateMetadata(): Promise<Metadata> {
  const { admissionYear } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `CBSE Board Exam ${admissionYear}: Class 10 & 12 Date Sheet & SQP`,
      `CBSE Class 10 & 12 ${admissionYear}: Date Sheet & SQP`,
    ],
    description: `CBSE Board Exam ${admissionYear} complete guide: Class 10 & 12 date sheet PDF, 2026-27 syllabus, Sample Papers (SQP), passing criteria & cbseresults.nic.in guide.`,
    pathname: '/cbse-board/',
    type: 'article',
    image: '/images/news/cbse-board-exam-2027.jpg',
    imageWidth: 780,
    imageHeight: 468,
    imageAlt: `Official CBSE emblem for CBSE Board Exams ${admissionYear} hub`,
  });
}

export default async function CbseBoardHubPage() {
  const { admissionYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const [cbsePages, cbseNews] = await Promise.all([
    getUnifiedCbsePages(),
    getNewsMatchingTags(['CBSE'], 3),
  ]);

  const canonical = buildCanonical('/cbse-board/');
  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'CBSE Board', url: canonical },
  ];

  const mainPillars = cbsePages.filter((p) => p.kind === 'cbse-pillar');
  const funnelPages = cbsePages.filter((p) => p.kind === 'cbse-funnel');
  const class10Subjects = cbsePages.filter((p) => p.kind === 'cbse-subject' && p.classLevel === 'Class 10');
  const class12Subjects = cbsePages.filter((p) => p.kind === 'cbse-subject' && p.classLevel === 'Class 12');

  const h1 = `CBSE Board Exam ${admissionYear}: Class 10 & 12 Date Sheet, Syllabus & SQP`;
  const leadSummary =
    `The Central Board of Secondary Education (CBSE) released the official ${admissionYear} Class 10 and Class 12 Date Sheet on November 6, 2026 on cbse.gov.in. Regular school practicals run from January 1 to February 13, ${admissionYear}, Class 10 Phase 1 main exams run from February 16 to March 9, ${admissionYear} (with optional Phase 2 improvement exams in May ${admissionYear}), and Class 12 exams run from February 16 to April 9, ${admissionYear}. Official ${academicSession} Sample Question Papers (SQP) and stepwise Marking Schemes are live on cbseacademic.nic.in.`;

  const jumpLinks = [
    { href: '#overview', label: 'Overview' },
    { href: '#important-dates', label: 'Important Dates' },
    { href: '#date-sheet-2027', label: `Date Sheet ${admissionYear}` },
    { href: '#sample-papers', label: 'Sample Papers' },
    { href: '#exam-pattern', label: 'Exam Pattern' },
    { href: '#admit-card', label: 'Admit Card' },
    { href: '#results', label: 'Results' },
    { href: '#faqs', label: 'FAQs' },
  ];

  const tocItems = [
    { href: '#overview', label: `CBSE Board Exams ${admissionYear} Highlights` },
    { href: '#important-dates', label: `Important Dates Timeline (${admissionYear})` },
    { href: '#date-sheet-2027', label: `Subject-Wise Date Sheet ${admissionYear} (Class 10 & 12)` },
    { href: '#sample-papers', label: `CBSE ${academicSession} Sample Papers (SQP) & Marking Scheme` },
    { href: '#exam-pattern', label: `${admissionYear} Exam Pattern: 50/20/30 Split & Passing Marks` },
    { href: '#admit-card', label: `Practical Exam SOP, 75% Attendance & Admit Card ${admissionYear}` },
    { href: '#results', label: `Results, Two-Phase Rules & Best-of-5 Percentage` },
    { href: '#official-cbse-websites', label: 'Official CBSE Websites Guide (cbse.gov.in & Academic)' },
    { href: '#syllabus-ncert-books', label: `Syllabus, NCERT & Reference Books (Classes 9–12)` },
    { href: '#sample-papers-pyqs', label: 'Sample Papers (SQP) & 5-Year PYQ Strategy' },
    { href: '#result-digilocker-guide', label: `Result Checking & DigiLocker CBSE Guide (${admissionYear})` },
    { href: '#cbse-schools-guide', label: 'Find Verified CBSE Schools Near Me (SARAS)' },
    { href: '#cbse-guides', label: 'Dedicated CBSE Guides & Subject Hubs' },
    { href: '#faqs', label: `CBSE Board Exams ${admissionYear} Master FAQs (10 Q&As)` },
  ];

  const featuredChildGuides = [
    {
      href: '/cbse-board-date-sheet-class-10-12/',
      tag: 'Date Sheet',
      title: `CBSE Date Sheet & Timings ${admissionYear}`,
      desc: 'Subject-wise Class 10 & 12 exam schedule, codes & reading-time norms.',
    },
    {
      href: '/cbse-class-10-two-phase-exam/',
      tag: 'Class 10 Policy',
      title: `CBSE Class 10 Two-Phase Exam ${admissionYear} Guide`,
      desc: 'Phase 1 vs May Phase 2 rules, Best-of-Two & Essential Repeat alert.',
    },
    {
      href: '/cbse-practical-exam-admit-card/',
      tag: 'SOP & Hall Ticket',
      title: `CBSE Practical Exam & Admit Card ${admissionYear} Guide`,
      desc: 'Jan 1 – Feb 13 SOP, 75% attendance cutoff, condonation & documents.',
    },
    {
      href: '/cbse-sample-papers-class-10-12/',
      tag: 'SQP & Blueprint',
      title: `CBSE Sample Papers & Marking Scheme ${academicSession}`,
      desc: 'Official cbseacademic.nic.in SQPs for Class 10 & 12 core subjects.',
    },
    {
      href: '/cbse-10th-12th-percentage-calculator/',
      tag: 'Interactive Tool',
      title: 'CBSE Rules & Best-of-5 Percentage Calculator',
      desc: 'Compute Best-of-5, JoSAA 75% aggregate & NEET 50% PCB eligibility.',
    },
    {
      href: '/cbse-bhubaneswar-region-odisha/',
      tag: 'Odisha Region',
      title: 'CBSE Bhubaneswar Region & Courses After 12th in Odisha',
      desc: 'RO address, Odia (013), SAMS +2/+3 normalization & Odisha pathways.',
    },
    {
      href: '/chse-board/',
      tag: 'State Comparison',
      title: 'CHSE Odisha +2 Board Hub & CBSE Comparison',
      desc: 'Compare CBSE vs CHSE +2 exam dates, 600-mark system, SAMS & OSSP.',
    },
    {
      href: '/tools/board-percentage-calculator/',
      tag: 'Multi-Board Tool',
      title: 'All-India Board Percentage Calculator (CBSE / ICSE / CHSE)',
      desc: 'Compare CBSE Best-of-5, ICSE, CHSE 600-mark & state board percentages.',
    },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildArticleSchema({
      headline: h1,
      description: leadSummary,
      canonicalUrl: canonical,
      imageUrl: `${SITE_URL}/images/news/cbse-board-exam-2027.jpg`,
      imageWidth: 780,
      imageHeight: 468,
      imageCaption: `Official CBSE emblem for CBSE Board Exams ${admissionYear} hub.`,
      datePublished: '2026-12-14',
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
      keywords: [
        'cbse board exams 2027',
        'cbse 10 12',
        'cbse class 10',
        'cbse class 12',
        'cbse date sheet 2027',
        'cbse class 10 date sheet 2027',
        'cbse class 12 date sheet 2027',
        'cbse class 10 phase 1 phase 2',
        'cbse practical exam 2027',
        'cbse sample paper 2026-27',
        'cbse exam pattern 50 20 30',
        'cbse admit card 75 attendance',
        'cbseresults nic in',
        'digilocker cbse result',
        'cbse bhubaneswar region',
      ],
      aboutName: `Central Board of Secondary Education (CBSE) Board Exams ${admissionYear}`,
    }),
    buildSimpleItemListSchema(
      `CBSE Board Exams ${admissionYear} Guides & Subject Hubs`,
      canonical,
      cbsePages.map((p) => ({ name: p.label, url: buildCanonical(`/${p.slug}/`) })),
    ),
    buildFaqSchema(CBSE_EXTENDED_MASTER_FAQS),
  ];

  return (
    <div className="space-y-7">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      {/* Hero Header + Editorial Trust Bar */}
      <section className="card-editorial p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 font-semibold text-[#c2410c]">
                CBSE Class 10 &amp; 12 Hub {admissionYear}
              </span>
              <span className="rounded-full border border-[#bbf7d0] bg-[#f0fdf4] px-2.5 py-1 font-semibold text-[#15803d]">
                Date Sheet Released (Nov 6, 2026)
              </span>
              <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#475569]">
                Session {academicSession}
              </span>
            </div>

            <h1 className="text-2xl font-semibold leading-tight tracking-[-0.5px] text-[#0f172a] sm:text-3xl">
              {h1}
            </h1>
          </div>

          <BoardLogo id="cbse" name="CBSE" size="lg" priority />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#f1f5f9] pt-3 text-xs text-[#475569]">
          <span>
            By{' '}
            <Link
              href="/about/#editorial-board"
              className="font-semibold text-[#0f172a] hover:text-[#c2410c] hover:underline"
            >
              Editorial Desk (Boards Verification)
            </Link>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Updated{' '}
            <time dateTime={lastUpdatedIso} className="num-mono font-semibold text-[#0f172a]">
              {lastUpdatedDisplay}
            </time>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Verified from{' '}
            <a
              href="https://www.cbse.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#c2410c] hover:underline"
            >
              cbse.gov.in ↗
            </a>{' '}
            &amp;{' '}
            <a
              href="https://cbseacademic.nic.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#c2410c] hover:underline"
            >
              cbseacademic.nic.in ↗
            </a>
          </span>
        </div>

        {/* Answer-First News Lead */}
        <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#1e293b] sm:text-[15px]">
          {leadSummary}
        </p>

        {/* Quick Action Strip */}
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/cbse-class-10/"
            className="pill-cta-primary min-h-[40px] px-4 text-xs sm:text-[13px]"
          >
            CBSE Class 10 Hub
          </Link>
          <Link
            href="/cbse-class-12/"
            className="pill-cta-primary min-h-[40px] px-4 text-xs sm:text-[13px]"
          >
            CBSE Class 12 Hub
          </Link>
          <a href="#date-sheet-2027" className="pill-cta-secondary min-h-[40px] px-4 text-xs sm:text-[13px]">
            Class 10 Date Sheet
          </a>
          <a href="#class-12-date-sheet" className="pill-cta-secondary min-h-[40px] px-4 text-xs sm:text-[13px]">
            Class 12 Date Sheet
          </a>
          <Link
            href="/cbse-sample-papers-class-10-12/"
            className="pill-cta-secondary min-h-[40px] px-4 text-xs sm:text-[13px]"
          >
            {academicSession} Sample Papers
          </Link>
          <Link
            href="/cbse-10th-12th-percentage-calculator/"
            className="pill-cta-secondary min-h-[40px] px-4 text-xs sm:text-[13px]"
          >
            Best-of-5 Calculator
          </Link>
        </div>
      </section>

      <OfficialCircularLog
        heading="Official CBSE Circular & Date Sheet Log"
        entries={getCircularUpdatesForPath('/cbse-board/')}
        deskRoleLabel="CBSE & State School Boards Verification Desk"
      />

      {/* Sticky Section Jump-Nav */}
      <nav
        aria-label="CBSE hub section jump navigation"
        data-hscroll="true"
        className="chip-scroll sticky top-14 z-30 rounded-xl border border-[#e2e8f0] bg-white/95 px-2.5 py-2 shadow-[0_2px_8px_rgba(15,23,42,0.06)] backdrop-blur-sm md:top-[97px] lg:top-[105px]"
      >
        {jumpLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="inline-flex min-h-[36px] shrink-0 items-center rounded-full border border-transparent bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Collapsible Table of Contents (100% SSR HTML via <details>) */}
      <details className="card-editorial group p-4 sm:px-5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-[#0f172a] hover:text-[#c2410c] [&::-webkit-details-marker]:hidden">
          <span>Table of Contents ({tocItems.length} Sections)</span>
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#f1f5f9] text-xs font-semibold text-[#475569] transition-transform duration-150 group-open:rotate-180"
          >
            &#9662;
          </span>
        </summary>
        <ol className="mt-3 grid grid-cols-1 gap-1.5 border-t border-[#f1f5f9] pt-3 text-sm sm:grid-cols-2">
          {tocItems.map((item, idx) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[#475569] hover:bg-[#fff3ee] hover:text-[#c2410c]"
              >
                <span className="num-mono text-xs font-semibold text-[#c2410c]">{idx + 1}.</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </details>

      {/* Section 1: Overview & Highlights Table */}
      <section id="overview" aria-label={`CBSE ${admissionYear} Highlights`} className="space-y-3 scroll-mt-32 md:scroll-mt-[168px] lg:scroll-mt-[176px]">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          CBSE Board Exams <span className="num-mono">{admissionYear}</span> Highlights
        </h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Quick-reference overview of conducting authority, exam timings, Class 10 vs Class 12 passing norms, Bhubaneswar Regional Office, and verified official CBSE portals.
        </p>
        <CbseHighlightsTable year={admissionYear} />
      </section>

      {/* Section 2: Important Dates Timeline */}
      <section id="important-dates" aria-label={`CBSE ${admissionYear} Important Dates`} className="space-y-3 scroll-mt-32 md:scroll-mt-[168px] lg:scroll-mt-[176px]">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          CBSE Board Exams <span className="num-mono">{admissionYear}</span> Important Dates &amp; Timeline
        </h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Track every verified milestone from the November 6, 2026 date sheet release through practicals, Class 10 Phase 1 &amp; Phase 2, Class 12 exams, and DigiLocker results.
        </p>
        <CbseTimelineTable year={admissionYear} />
      </section>

      {/* Section 3: Subject-Wise Date Sheet 2027 */}
      <section id="date-sheet-2027" aria-label={`CBSE Date Sheet ${admissionYear}`} className="space-y-4 scroll-mt-32 md:scroll-mt-[168px] lg:scroll-mt-[176px]">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              CBSE Date Sheet <span className="num-mono">{admissionYear}</span>: Class 10 &amp; Class 12 Subject-Wise Schedule
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Core subject exam dates, official CBSE subject codes, and 10:30 AM – 1:30 PM IST timings released on Nov 6, 2026.
            </p>
          </div>
          <Link
            href="/cbse-board-date-sheet-class-10-12/"
            className="text-xs font-semibold text-[#c2410c] hover:underline"
          >
            View Full Date Sheet &rarr;
          </Link>
        </div>
        <div id="class-12-date-sheet" className="scroll-mt-32 md:scroll-mt-[168px] lg:scroll-mt-[176px]">
          <CbseDateSheetTables year={admissionYear} showFullLink />
        </div>
        <CbseFaqAccordion title="Date Sheet — Commonly Asked Questions" items={CBSE_MICRO_FAQS.dateSheet} />
      </section>

      {/* Section 4: Sample Papers (SQP) & Marking Scheme */}
      <section id="sample-papers" aria-label={`CBSE ${academicSession} Sample Papers`} className="space-y-4 scroll-mt-32 md:scroll-mt-[168px] lg:scroll-mt-[176px]">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              CBSE <span className="num-mono">{academicSession}</span> Sample Papers (SQP) &amp; Marking Schemes
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Access official Class 10 (incl. Odia 013 &amp; Hindi) and Class 12 SQPs &amp; stepwise Marking Schemes directly on cbseacademic.nic.in.
            </p>
          </div>
          <Link
            href="/cbse-sample-papers-class-10-12/"
            className="text-xs font-semibold text-[#c2410c] hover:underline"
          >
            Open Full SQP Guide &rarr;
          </Link>
        </div>
        <CbseSqpTables session={academicSession} />
        <CbseFaqAccordion title="Sample Papers (SQP) — Commonly Asked Questions" items={CBSE_MICRO_FAQS.samplePapers} />
      </section>

      {/* Section 5: 2027 Exam Pattern */}
      <section id="exam-pattern" aria-label={`CBSE ${admissionYear} Exam Pattern`} className="space-y-4 scroll-mt-32 md:scroll-mt-[168px] lg:scroll-mt-[176px]">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            CBSE <span className="num-mono">{admissionYear}</span> Exam Pattern: 50/20/30 Weightage &amp; Theory vs Practical Split
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            NEP-aligned theory blueprint balancing competency-based case/assertion questions with objective MCQs and descriptive answers.
          </p>
        </div>
        <CbseExamPatternTables year={admissionYear} />
        <CbseFaqAccordion title="Exam Pattern & Passing Rules — Commonly Asked Questions" items={CBSE_MICRO_FAQS.examPattern} />
      </section>

      {/* Section 6: Practical Exam SOP & Admit Card 2027 */}
      <section id="admit-card" aria-label={`CBSE Practical Exam and Admit Card ${admissionYear}`} className="space-y-4 scroll-mt-32 md:scroll-mt-[168px] lg:scroll-mt-[176px]">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              CBSE Practical Exam SOP, 75% Attendance &amp; Admit Card <span className="num-mono">{admissionYear}</span>
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Essential eligibility norms, Jan 1 attendance cut-off, regular vs private hall-ticket channels, and exam-day checklist.
            </p>
          </div>
          <Link
            href="/cbse-practical-exam-admit-card/"
            className="text-xs font-semibold text-[#c2410c] hover:underline"
          >
            Read Full SOP &amp; Admit Card Guide &rarr;
          </Link>
        </div>
        <CbseSummaryTable
          caption={`CBSE Practical Exam and Admit Card ${admissionYear} Summary`}
          columns={['Requirement', 'Schedule / Norm', 'Key Rule & Action']}
          rows={CBSE_2027_PRACTICAL_ADMIT_SUMMARY}
        />
        <CbseFaqAccordion title="Practicals & Admit Card — Commonly Asked Questions" items={CBSE_MICRO_FAQS.admitCard} />
      </section>

      {/* Section 7: Results, Two-Phase & Best-of-5 */}
      <section id="results" aria-label={`CBSE Results and Percentage Rules ${admissionYear}`} className="space-y-4 scroll-mt-32 md:scroll-mt-[168px] lg:scroll-mt-[176px]">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              CBSE Results <span className="num-mono">{admissionYear}</span>, Two-Phase Class 10 &amp; Best-of-5 Rules
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Expected result windows on results.cbse.nic.in and DigiLocker, plus how schools and entrance portals compute percentage.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <Link href="/cbse-class-10-two-phase-exam/" className="text-[#c2410c] hover:underline">
              Two-Phase Guide &rarr;
            </Link>
            <Link href="/cbse-10th-12th-percentage-calculator/" className="text-[#c2410c] hover:underline">
              Best-of-5 Calculator &rarr;
            </Link>
          </div>
        </div>
        <CbseSummaryTable
          caption={`CBSE Results and Two-Phase Summary ${admissionYear}`}
          columns={['Milestone / Rule', 'Timeline / Standard', 'Portal & Admission Impact']}
          rows={CBSE_2027_RESULTS_SUMMARY}
        />

        <div className="card-editorial border-[#e2e8f0] bg-[#f8fafc] p-5">
          <h3 className="text-base font-semibold text-[#0f172a]">
            Post-Result Verification, Re-evaluation, Two-Phase Improvement &amp; Compartment Rules ({admissionYear})
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 text-xs leading-relaxed text-[#475569] sm:grid-cols-3">
            <div className="rounded-lg border border-[#e2e8f0] bg-white p-3.5">
              <div className="font-semibold text-[#0f172a]">1. Marks Verification &amp; Photocopy</div>
              <p className="mt-1">
                Opened online via <strong className="text-[#0f172a]">cbse.gov.in</strong> shortly after May results: apply sequentially for totaling verification, scanned answer-book photocopy, and per-question re-evaluation challenge.
              </p>
            </div>
            <div className="rounded-lg border border-[#e2e8f0] bg-white p-3.5">
              <div className="font-semibold text-[#0f172a]">2. Class 10 Phase 2 vs Compartment</div>
              <p className="mt-1">
                Eligible Class 10 students can utilize the{' '}
                <Link href="/cbse-class-10-two-phase-exam/" className="font-semibold text-[#c2410c] hover:underline">
                  May 2027 Phase 2 window
                </Link>{' '}
                to improve core scores or clear Essential Repeat subjects without waiting a full academic year.
              </p>
            </div>
            <div className="rounded-lg border border-[#e2e8f0] bg-white p-3.5">
              <div className="font-semibold text-[#0f172a]">3. Class 12 Compartment &amp; Improvement</div>
              <p className="mt-1">
                Class 12 candidates placing in Compartment in 1 subject sit the July {admissionYear} Supplementary Exam; remember separate 33% passing applies in Theory and Practicals.
              </p>
            </div>
          </div>
        </div>

        <CbseFaqAccordion title="Results & Percentage — Commonly Asked Questions" items={CBSE_MICRO_FAQS.results} />
      </section>

      {/* High-Depth CBSE Portals, Syllabus, NCERT/Reference Books, PYQs, DigiLocker & Schools Guide */}
      <CbseDeepGuideSections
        slug="cbse-board"
        label={`CBSE Board Exams ${admissionYear}`}
        classLevel="Class 10 & 12"
        examYear={admissionYear}
        academicSession={academicSession}
        isMainHub
      />

      {/* Dedicated Child Guides (6 Core Pages) */}
      <section id="cbse-guides" aria-label="Dedicated CBSE 2027 Guides" className="space-y-4 scroll-mt-32 md:scroll-mt-[168px] lg:scroll-mt-[176px]">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            Dedicated CBSE <span className="num-mono">{admissionYear}</span> Child Guides &amp; Interactive Tools
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Deep-dive standalone guides for date sheets, Class 10 two-phase rules, practical SOPs, SQPs, Best-of-5 rules, and Odisha region pathways.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featuredChildGuides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="card-editorial-hover flex flex-col justify-between p-5"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-[#c2410c]">
                  {guide.tag}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#0f172a]">{guide.title}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{guide.desc}</p>
              </div>
              <div className="mt-3 text-xs font-semibold text-[#c2410c]">Open Guide &rarr;</div>
            </Link>
          ))}
        </div>

        {/* All Class 10/12 Pillars, Syllabi & Funnels (ensures zero orphan routes) */}
        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-4">
          {[...mainPillars, ...funnelPages]
            .filter((p) => !featuredChildGuides.some((fg) => fg.href === `/${p.slug}/`))
            .map((cp) => (
              <Link
                key={cp.slug}
                href={`/${cp.slug}/`}
                className="card-editorial-hover p-4"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wide text-[#15803d]">
                  {cp.classLevel}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#0f172a]">{cp.label}</div>
                <div className="mt-1 text-xs font-medium text-[#c2410c]">Explore &rarr;</div>
              </Link>
            ))}
        </div>
      </section>

      {/* Class 10 & Class 12 Subject Weightage Hubs */}
      <section aria-label="CBSE Subject-Wise Syllabus and SQP Hubs" className="space-y-4">
        <div className="space-y-2.5">
          <h2 className="text-lg font-semibold tracking-[-0.3px] text-[#0f172a]">
            CBSE Class 10 Subject-Wise Unit Weightage &amp; SQP Pages
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {class10Subjects.map((sub) => (
              <Link
                key={sub.slug}
                href={`/${sub.slug}/`}
                className="card-editorial-hover p-4 text-sm font-semibold text-[#0f172a] hover:text-[#c2410c]"
              >
                <div>{sub.label}</div>
                <div className="num-mono mt-1 text-xs font-normal text-[#475569]">
                  Code: {sub.subjectCodes.join(', ')}
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <h2 className="text-lg font-semibold tracking-[-0.3px] text-[#0f172a]">
            CBSE Class 12 Subject-Wise Unit Weightage &amp; SQP Pages
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {class12Subjects.map((sub) => (
              <Link
                key={sub.slug}
                href={`/${sub.slug}/`}
                className="card-editorial-hover p-4 text-sm font-semibold text-[#0f172a] hover:text-[#c2410c]"
              >
                <div>{sub.label}</div>
                <div className="num-mono mt-1 text-xs font-normal text-[#475569]">
                  Code: {sub.subjectCodes.join(', ')}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Master FAQ Section */}
      <section id="faqs" aria-label="CBSE Board Exams Master FAQs" className="space-y-3 scroll-mt-32 md:scroll-mt-[168px] lg:scroll-mt-[176px]">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          Frequently Asked Questions — CBSE Board Exams <span className="num-mono">{admissionYear}</span>
        </h2>
        <CbseFaqAccordion items={CBSE_EXTENDED_MASTER_FAQS} compact={false} defaultOpenFirst />
        <div className="pt-1 text-xs text-[#475569]">
          Comparing CBSE against Odisha State Board norms?{' '}
          <Link href="/boards/" className="font-semibold text-[#c2410c] hover:underline">
            View Side-by-Side Board Comparison Matrix &rarr;
          </Link>
        </div>
      </section>

      {/* Bottom Entrance Exams & Top Colleges After 12th in Odisha Strip */}
      <LatestNewsStrip
        posts={cbseNews}
        heading="Latest CBSE Board News & Circulars"
        compact
      />

      <CbseAfter12thStrip year={admissionYear} />
    </div>
  );
}
