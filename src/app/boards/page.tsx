import Link from 'next/link';
import type { Metadata } from 'next';
import { getUnifiedCbsePages } from '@/lib/seo/cbse';
import { getUnifiedBoardPillars } from '@/lib/seo/expansion';
import {
  ALL_INDIA_BOARDS,
  DEDICATED_BOARD_PROFILES,
} from '@/lib/seo/india-boards';
import { buildCanonical, buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildSimpleItemListSchema,
  type FaqItem,
} from '@/lib/schema/jsonld';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BoardLogo } from '@/components/BoardLogo';
import { JsonLd } from '@/components/JsonLd';
import { IndiaBoardsDirectory } from '@/components/IndiaBoardsDirectory';

export async function generateMetadata(): Promise<Metadata> {
  const { academicSession } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `India Education Boards Hub ${academicSession}: CBSE, ICSE & States`,
      `India Boards Hub ${academicSession}: CBSE, ICSE, NIOS & States`,
    ],
    description:
      `Explore India's national and state education boards for ${academicSession}: CBSE, CISCE ICSE/ISC, NIOS, and all 28 state and 8 UT boards for Class 10 & 12.`,
    pathname: '/boards/',
    type: 'article',
  });
}

export default async function BoardsHubPage() {
  const { currentYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const [cbsePages, odishaBoardPillars] = await Promise.all([
    getUnifiedCbsePages(),
    getUnifiedBoardPillars(),
  ]);

  const canonical = buildCanonical('/boards/');
  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Boards Hub', url: canonical },
  ];

  const cbseMainAndFunnels = cbsePages.filter((p) => p.kind !== 'cbse-subject');
  const cbseClass10Subjects = cbsePages.filter((p) => p.kind === 'cbse-subject' && p.classLevel === 'Class 10');
  const cbseClass12Subjects = cbsePages.filter((p) => p.kind === 'cbse-subject' && p.classLevel === 'Class 12');

  const h1 = `India School Education Boards Hub ${academicSession}: Class 10 & 12`;
  const description =
    'Find your board, explore Class 10 and Class 12 syllabus, exam patterns, sample papers, results, and official examination updates across India — covering CBSE, CISCE (ICSE/ISC), NIOS, all 28 states, and all 8 Union Territories.';

  const faqs: FaqItem[] = [
    {
      question: 'Which education boards operate in India?',
      answer:
        'India has three major national boards — CBSE, CISCE (conducting ICSE Class 10 and ISC Class 12), and NIOS (open schooling) — alongside state boards across Indian states and UTs such as UPMSP, MSBSHSE, BSEB, KSEAB, TN DGE, WBBSE/WBCHSE, BSE/CHSE Odisha, and JKBOSE. International curricula (IB and Cambridge) also operate independently.',
    },
    {
      question: 'What is the difference between CBSE and State Boards?',
      answer:
        'CBSE follows a uniform NCERT-based curriculum nationwide and aligns closely with JEE Main, NEET UG, and CUET UG. State Boards are governed by individual state governments, often offer regional language media, and tailor curricula and admission weightage to state-level universities and counselling portals.',
    },
    {
      question: 'What is the difference between ICSE and ISC?',
      answer:
        'Both examinations are conducted by the Council for the Indian School Certificate Examinations (CISCE, cisce.org). ICSE is the Class 10 secondary examination, while ISC is the Class 12 senior secondary examination.',
    },
    {
      question: 'Which boards conduct Class 10 examinations?',
      answer:
        'Class 10 board exams are conducted nationally by CBSE, CISCE (ICSE), and NIOS (Secondary), and regionally by state authorities including UPMSP, MSBSHSE, BSEB, KSEAB (SSLC), Kerala Pareeksha Bhavan (SSLC), WBBSE (Madhyamik), TN DGE (SSLC), BSE Odisha (HSC), and ASSEB Div-I (Assam HSLC).',
    },
    {
      question: 'Which boards conduct Class 12 examinations?',
      answer:
        'Class 12 senior secondary exams are conducted nationally by CBSE, CISCE (ISC), and NIOS (Senior Secondary), and by state councils/boards such as UPMSP, MSBSHSE, BSEB, KSEAB (II PUC), DHSE Kerala (+2), WBCHSE (HS), TN DGE (HSC), CHSE Odisha (+2), TGBIE (Telangana Inter), and ASSEB Div-II (Assam HS).',
    },
    {
      question: 'Is NIOS equivalent to regular schooling?',
      answer:
        'Yes. Established by the Ministry of Education, Government of India, NIOS Secondary (Class 10) and Senior Secondary (Class 12) certificates are recognized as equivalent for higher education admissions (including JEE Main, NEET UG, and CUET UG) and government employment.',
    },
    {
      question: 'How can students find their state board syllabus?',
      answer:
        'Use the board directory and search bar on this page to jump straight to your state board’s official .gov.in/.nic.in/.org portal (for example cbseacademic.nic.in for CBSE, upmsp.edu.in for UPMSP, or mahahsscboard.in for MSBSHSE) to download verified syllabus PDFs.',
    },
    {
      question: 'Where can students check official board results?',
      answer:
        'Always verify results on official portals only — such as cbseresults.nic.in (CBSE), cisce.org (ICSE/ISC), results.nios.ac.in (NIOS), karresults.nic.in (Karnataka), tnresults.nic.in (Tamil Nadu), wbresults.nic.in (West Bengal), and DigiLocker for verified digital marksheets.',
    },
  ];

  const allBoardUrls = [
    ...DEDICATED_BOARD_PROFILES.map((bp) => ({ name: bp.fullName, url: buildCanonical(`/boards/${bp.slug}/`) })),
    ...odishaBoardPillars.map((bp) => ({ name: bp.label, url: buildCanonical(`/${bp.slug}/`) })),
    ...cbsePages.map((cp) => ({ name: cp.label, url: buildCanonical(`/${cp.slug}/`) })),
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildArticleSchema({
      headline: h1,
      description,
      canonicalUrl: canonical,
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
      keywords: [
        'india education boards',
        'cbse board 2026-27',
        'cisce icse isc',
        'nios secondary senior secondary',
        'all state boards india',
        'union territory boards india',
      ],
      aboutName: 'Indian School Education Boards (National, State & UT)',
    }),
    buildSimpleItemListSchema(
      'India National, State & UT Education Boards and Guides',
      canonical,
      [
        ...ALL_INDIA_BOARDS.filter((b) => b.detailHref).map((b) => ({
          name: b.name,
          url: buildCanonical(b.detailHref!),
        })),
        ...allBoardUrls.filter((u) => !ALL_INDIA_BOARDS.some((b) => b.detailHref && buildCanonical(b.detailHref) === u.url)),
      ].slice(0, 40),
    ),
    buildFaqSchema(faqs),
  ];

  const examResources = [
    { label: 'CBSE Date Sheet 2027', href: '/cbse-board-date-sheet-class-10-12/', sub: 'Class 10 & 12 timetable' },
    { label: 'CBSE Sample Papers (SQP)', href: '/cbse-sample-papers-class-10-12/', sub: 'Official 2026-27 PDFs' },
    { label: 'CBSE Practicals & Admit Card', href: '/cbse-practical-exam-admit-card/', sub: 'SOP & 75% attendance' },
    { label: 'CBSE Two-Phase Class 10 Guide', href: '/cbse-class-10-two-phase-exam/', sub: 'Phase 1 vs Phase 2 rules' },
    { label: 'CBSE Best-of-5 Calculator', href: '/cbse-10th-12th-percentage-calculator/', sub: 'Instant % & CGPA tool' },
    { label: 'All-India Board % Calculator', href: '/tools/board-percentage-calculator/', sub: 'CBSE, ICSE, Odisha & State Boards' },
    { label: 'CHSE +2 Admit Card 2027', href: '/news/chse-odisha-admit-card-2027-released/', sub: 'Latest board update' },
    { label: 'BSE & CHSE 600-Mark Calculator', href: '/bse-chse-odisha-percentage-calculator/', sub: 'Odisha % & division tool' },
    { label: 'All-India Entrance Exams Hub', href: '/exams/', sub: 'JEE, NEET, CUET, GATE, CLAT' },
  ];

  return (
    <div className="space-y-8">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      {/* Section 1: Hero */}
      <section className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white via-orange-50/40 to-slate-50 p-5 sm:p-7">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-0.5 text-[#f35514]">
            All-India Boards Directory
          </span>
          <span className="rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-[#15803d]">
            5 National/Intl · 28 States · 8 UTs
          </span>
          <span className="num-mono rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[#475569]">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">{h1}</h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="#national-boards"
            className="rounded-lg bg-[#f35514] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#9a3412]"
          >
            Browse All Boards
          </a>
          <a
            href="#states-directory"
            className="rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#f35514]"
          >
            28 State Boards
          </a>
          <a
            href="#ut-directory"
            className="rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#f35514]"
          >
            8 Union Territories
          </a>
          <a
            href="#cbse-board"
            className="rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#f35514]"
          >
            CBSE Class 10 &amp; 12
          </a>
          <a
            href="#odisha-board"
            className="rounded-lg border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#f35514]"
          >
            Odisha Board Hub
          </a>
        </div>
      </section>

      {/* Sections 2–4: Smart Board Search + Filters + National Boards + Regional Filter + All 28 States & 8 UTs */}
      <IndiaBoardsDirectory />

      {/* Section 5: Dedicated Odisha Board Hub (Retained completely) */}
      <section id="odisha-board" aria-label="Odisha State Board Hub" className="space-y-3 scroll-mt-24 border-t border-[#e2e8f0] pt-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              Odisha Board Hub: BSE 10th (HSC) &amp; CHSE +2 (<span className="num-mono">{academicSession}</span>)
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Syllabus, previous-year papers, admit card updates, 600-mark percentage calculators, and SAMS +2/+3 admission guides.
            </p>
          </div>
          <Link prefetch={false} href="/boards/odisha/" className="text-xs font-semibold text-[#c2410c] hover:underline">
            Odisha Board Overview &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {odishaBoardPillars.map((bp) => {
            const isBse = bp.slug.includes('bse-odisha') || bp.slug.includes('plus-2-admission');
            return (
              <Link
                prefetch={false}
                key={bp.slug}
                href={`/${bp.slug}/`}
                className="card-editorial-hover flex flex-col justify-between p-4"
              >
                <div>
                  <div className="flex items-start gap-2.5">
                    <BoardLogo
                      id={isBse ? 'odisha-bse' : 'odisha-chse'}
                      name={isBse ? 'BSE Odisha' : 'CHSE Odisha'}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium uppercase tracking-wide text-[#15803d]">{bp.boardLevel}</div>
                      <div className="mt-0.5 text-sm font-semibold text-[#0f172a]">{bp.label}</div>
                    </div>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs text-[#475569]">{bp.description}</p>
                </div>
                <div className="mt-2.5 text-xs font-semibold text-[#c2410c]">Open Guide &rarr;</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Section 6: Dedicated CBSE Hub (Retained completely) */}
      <section id="cbse-board" aria-label="CBSE Class 10 and Class 12 Hub" className="space-y-4 scroll-mt-24 border-t border-[#e2e8f0] pt-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              CBSE Hub: Class 10 &amp; 12 Pillars, SQPs &amp; Subject Guides (<span className="num-mono">{academicSession}</span>)
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Official date sheet, practical SOP, two-phase Class 10 rules, sample papers, and career pathways after 10th/12th.
            </p>
          </div>
          <Link prefetch={false} href="/cbse-board/" className="text-xs font-semibold text-[#f35514] hover:underline">
            Full CBSE 2027 Hub &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cbseMainAndFunnels.map((cp) => (
            <Link
              prefetch={false}
              key={cp.slug}
              href={`/${cp.slug}/`}
              className="card-editorial-hover flex flex-col justify-between p-4"
            >
              <div>
                <div className="text-[11px] font-medium uppercase tracking-wide text-[#f35514]">{cp.classLevel}</div>
                <div className="mt-1 text-sm font-semibold text-[#0f172a]">{cp.label}</div>
                <p className="mt-1 line-clamp-2 text-xs text-[#475569]">{cp.description}</p>
              </div>
              <div className="mt-2.5 text-xs font-semibold text-[#f35514]">Open Guide &rarr;</div>
            </Link>
          ))}
        </div>

        <div id="cbse-subjects" className="space-y-3 scroll-mt-24">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[#475569]">CBSE Class 10 Subjects</h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {cbseClass10Subjects.map((sub) => (
              <Link
                prefetch={false}
                key={sub.slug}
                href={`/${sub.slug}/`}
                className="card-editorial-hover p-3.5 text-sm font-semibold text-[#0f172a] hover:text-[#f35514]"
              >
                <div>{sub.label}</div>
                <div className="num-mono mt-0.5 text-xs font-normal text-[#475569]">Code: {sub.subjectCodes.join(', ')}</div>
              </Link>
            ))}
          </div>

          <h3 className="pt-1 text-xs font-semibold uppercase tracking-wide text-[#475569]">CBSE Class 12 Subjects</h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {cbseClass12Subjects.map((sub) => (
              <Link
                prefetch={false}
                key={sub.slug}
                href={`/${sub.slug}/`}
                className="card-editorial-hover p-3.5 text-sm font-semibold text-[#0f172a] hover:text-[#f35514]"
              >
                <div>{sub.label}</div>
                <div className="num-mono mt-0.5 text-xs font-normal text-[#475569]">Code: {sub.subjectCodes.join(', ')}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Important Verified Exam Resources */}
      <section aria-label="Important Verified Board Exam Resources" className="space-y-3 border-t border-[#e2e8f0] pt-6">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          Important Exam Resources &amp; Tools
        </h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {examResources.map((res) => (
            <Link
              prefetch={false}
              key={res.href}
              href={res.href}
              className="card-editorial-hover p-3.5"
            >
              <div className="text-sm font-semibold text-[#0f172a]">{res.label}</div>
              <div className="mt-0.5 text-xs text-[#64748b]">{res.sub}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 8: Nationwide FAQs */}
      <section aria-label="Frequently Asked Questions" className="space-y-3 border-t border-[#e2e8f0] pt-6">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          Frequently Asked Questions (<span className="num-mono">{currentYear}</span>)
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="card-editorial p-4 sm:p-5">
              <h3 className="text-sm font-semibold text-[#0f172a]">{faq.question}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
