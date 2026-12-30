import Link from 'next/link';
import type { Metadata } from 'next';
import { getUnifiedBoardPillars } from '@/lib/seo/expansion';
import { getNewsMatchingTags } from '@/lib/news';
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
import { getCircularUpdatesForPath } from '@/lib/seo/circular-updates';
import { JsonLd } from '@/components/JsonLd';
import { LatestNewsStrip } from '@/components/LatestNewsStrip';
import { OfficialCircularLog } from '@/components/OfficialCircularLog';

export async function generateMetadata(): Promise<Metadata> {
  const { admissionYear } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `CHSE Odisha +2 Exam ${admissionYear}: Time Table, Admit Card & Rules`,
      `CHSE Odisha +2 Exam ${admissionYear}: Time Table & Syllabus`,
    ],
    description: `CHSE Odisha +2 Board Exam ${admissionYear}: complete subject-wise 12th time table (Feb 16–Mar 31), SAMS admit card, syllabus PDF, practical dates & result check.`,
    pathname: '/chse-board/',
    type: 'article',
    image: '/images/news/chse-odisha-admit-card-2027.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: `CHSE Odisha Plus Two (+2) Board Hub and Admit Card ${admissionYear} updates`,
  });
}

export default async function ChseBoardHubPage() {
  const { currentYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const [odishaPillars, chseNews] = await Promise.all([
    getUnifiedBoardPillars(),
    getNewsMatchingTags(['CHSE', 'BSE'], 3),
  ]);

  const canonical = buildCanonical('/chse-board/');
  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'CHSE Odisha Board', url: canonical },
  ];

  const h1 = `CHSE Odisha +2 Board Exam ${currentYear + 1}: Time Table, Admit Card & Syllabus`;
  const description =
    `Official Odisha State Board education hub for Class 10 & Class 12: CHSE Odisha +2 / Class 12 (chseodisha.nic.in) and BSE Odisha Class 10 / HSC Matric (often searched as CHSE 10th — bseodisha.ac.in). Covers Dec 16 admit card release, Feb 16–Mar 31 theory dates, 600-mark exam schemes, A1–F grades, 4th Optional substitution, Instant exam rules, SAMS +2/+3 cutoffs, and 600-mark percentage calculator.`;

  const faqs: FaqItem[] = [
    {
      question: `When are the CHSE Odisha +2 Board Exams ${currentYear + 1} held?`,
      answer: 'For the 2026–27 session, CHSE Odisha +2 internal assessments run Dec 22, 2026 – Jan 3, 2027, practical exams run Jan 4 – Jan 16, 2027, and theory papers run Feb 16 – Mar 31, 2027 (10:00 AM – 1:00 PM).',
    },
    {
      question: `How do students get the CHSE Odisha +2 Admit Card ${currentYear + 1}?`,
      answer: 'CHSE Odisha released 2027 admit cards on December 16, 2026 through the SAMS e-Space portal (samsodisha.gov.in). Schools download, verify, sign, and distribute the hall tickets; both Principal and candidate signatures are mandatory.',
    },
    {
      question: 'How do I report an error on my CHSE Odisha admit card?',
      answer: 'Notify your school or junior college Principal immediately. CHSE instructs institutions to send correction requests by email only to the Controller of Examinations at coechseodisha@gmail.com.',
    },
    {
      question: `Where are official CHSE +2 and BSE Odisha 10th notifications and results published (${academicSession})?`,
      answer: 'CHSE +2 syllabi and time tables appear on chseodisha.nic.in, BSE Odisha HSC Class 10 updates appear on www.bseodisha.ac.in, annual results are hosted on orissaresults.nic.in and DigiLocker, and +2/+3 college admissions run on samsodisha.gov.in.',
    },
    {
      question: 'How does the CHSE Odisha +2 4th Optional subject substitution rule work?',
      answer: 'Out of 600 total marks (2 Compulsory Languages + 3 Core Electives + 1 Fourth Optional), if a CHSE +2 student fails 1 Core Elective while passing the 4th Optional, the passed 4th Optional substitutes the failed elective per CHSE regulations.',
    },
    {
      question: 'What is the CHSE Odisha +2 Instant Exam and BSE 10th Supplementary Exam?',
      answer: 'After annual +2 results, CHSE Odisha conducts an Instant Exam for +2 final-year students who failed narrowly in a single subject to help save an academic year, while BSE Odisha conducts the HSC Supplementary Exam for Class 10 candidates.',
    },
    {
      question: 'What marks are needed for First Division in CHSE +2 and BSE Odisha 10th?',
      answer: 'In both CHSE Odisha +2 (600 marks) and BSE Odisha Class 10 (600 marks), scoring 360+ (60% and above) earns 1st Division, 270–359 (45%+) earns 2nd Division, and 198–269 (33%+) earns 3rd Division.',
    },
    {
      question: 'CHSE Odisha vs CBSE: Which board is better for JEE Main and NEET UG?',
      answer: 'CBSE uses NCERT directly with a 50% competency-based paper pattern closely aligned with JEE Main, NEET UG, and CUET. CHSE Odisha covers similar core science concepts with a 600-mark system, state syllabus, and strong alignment with SAMS +3 degree admissions and Odisha state scholarship programs.',
    },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildArticleSchema({
      headline: h1,
      description,
      canonicalUrl: canonical,
      imageUrl: `${SITE_URL}/images/news/chse-odisha-admit-card-2027.jpg`,
      imageWidth: 1200,
      imageHeight: 675,
      imageCaption: 'CHSE Odisha Plus Two (+2) Board Hub and Admit Card 2027 updates.',
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
      keywords: [
        'chse board',
        'chse odisha',
        'chse odisha plus 2',
        'chse odisha result',
        'bse odisha 10th',
        'bse odisha matric result',
        'chse +2 syllabus',
        'chse +2 4th optional rule',
        'sams odisha +2 +3',
        'orissaresults nic in',
      ],
      aboutName: 'CHSE Odisha +2 & BSE Odisha 10th HSC Board',
    }),
    buildSimpleItemListSchema(
      `CHSE +2 & BSE Odisha 10th Guides (${academicSession})`,
      canonical,
      odishaPillars.map((p) => ({ name: p.label, url: buildCanonical(`/${p.slug}/`) })),
    ),
    buildFaqSchema(faqs),
  ];

  return (
    <div className="space-y-8">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex flex-wrap gap-2 text-xs font-medium">
              <span className="rounded-full bg-[#f0fdf4] px-2.5 py-1 text-[#15803d]">
                Dedicated CHSE &amp; Odisha Board Hub
              </span>
              <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#0f172a]">
                {odishaPillars.length} CHSE &amp; BSE Guides
              </span>
              <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#475569]">
                Session {academicSession} · Updated {lastUpdatedDisplay}
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">{h1}</h1>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <BoardLogo id="odisha-chse" name="CHSE Odisha" size="lg" priority />
            <BoardLogo id="odisha-bse" name="BSE Odisha" size="lg" priority />
          </div>
        </div>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <a href="#chse-schedule-2027" className="rounded-full bg-[#fff3ee] px-3.5 py-1.5 text-xs font-semibold text-[#c2410c] hover:bg-[#ffe4d9]">
            2027 Exam Schedule
          </a>
          <a href="#bse-vs-chse" className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-medium text-[#15803d] hover:bg-[#e2e8f0]">
            CHSE +2 vs BSE 10th
          </a>
          <a href="#chse-vs-cbse" className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-medium text-[#0f172a] hover:bg-[#e2e8f0]">
            CHSE vs CBSE
          </a>
          <a href="#odisha-board-guides" className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-medium text-[#0f172a] hover:bg-[#e2e8f0]">
            All CHSE &amp; BSE Guides
          </a>
          <Link prefetch={false} href="/tools/board-percentage-calculator/" className="rounded-full border border-[#e2e8f0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0f172a] hover:border-[#ffcab8] hover:text-[#c2410c]">
            600-Mark % Calculator &rarr;
          </Link>
        </div>
      </section>

      <LatestNewsStrip
        posts={chseNews}
        heading="Latest CHSE & Odisha Board News"
        compact
      />

      <OfficialCircularLog
        heading="Official CHSE & SAMS Circular Updates Log"
        entries={getCircularUpdatesForPath('/chse-board/')}
        deskRoleLabel="CBSE & State School Boards Verification Desk"
      />

      <section id="chse-schedule-2027" aria-label="CHSE Odisha Plus Two 2027 Official Exam Schedule" className="space-y-3 scroll-mt-20 md:scroll-mt-28 lg:scroll-mt-32">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          CHSE Odisha +2 Exam Schedule (<span className="num-mono">{currentYear + 1}</span>) &amp; Stream-Wise Marks
        </h2>
        <div data-hscroll="true" className="card-editorial overflow-x-auto overflow-hidden">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#f8fafc] text-xs font-medium uppercase tracking-wide text-[#475569]">
              <tr className="border-b border-[#e2e8f0]">
                <th className="p-3.5">Event</th>
                <th className="p-3.5">Schedule</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Official Portal / Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Admit Card &amp; CNR Release</td>
                <td className="num-mono p-3.5 text-[#15803d] font-semibold">Dec 16, 2026</td>
                <td className="p-3.5"><span className="rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-xs font-semibold text-[#15803d]">Confirmed</span></td>
                <td className="p-3.5 text-[#475569]">SAMS e-Space (schools download &amp; sign); error emails only to <code>coechseodisha@gmail.com</code></td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Internal Assessments</td>
                <td className="num-mono p-3.5 text-[#0f172a]">Dec 22, 2026 – Jan 3, 2027</td>
                <td className="p-3.5"><span className="rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-xs font-semibold text-[#15803d]">Confirmed</span></td>
                <td className="p-3.5 text-[#475569]">Higher Secondary Schools / Junior Colleges (+2 Science, Arts, Comm, Vocational)</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Practical Examinations</td>
                <td className="num-mono p-3.5 text-[#0f172a]">Jan 4 – Jan 16, 2027</td>
                <td className="p-3.5"><span className="rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-xs font-semibold text-[#15803d]">Confirmed</span></td>
                <td className="p-3.5 text-[#475569]">30-mark practicals (Science lab papers &amp; Vocational trade practicals)</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Annual Theory Exams (+2 All Streams)</td>
                <td className="num-mono p-3.5 font-semibold text-[#c2410c]">Feb 16 – Mar 31, 2027</td>
                <td className="p-3.5"><span className="rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-xs font-semibold text-[#15803d]">Confirmed</span></td>
                <td className="p-3.5 text-[#475569]">10:00 AM – 1:00 PM · Science, Arts, Commerce &amp; Vocational</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">CHSE +2 Result &amp; Marks Release</td>
                <td className="num-mono p-3.5 text-[#475569]">May 2027 (Expected)</td>
                <td className="p-3.5"><span className="rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-xs font-semibold text-[#475569]">Expected</span></td>
                <td className="p-3.5 text-[#475569]">Published on chseodisha.nic.in &amp; orissaresults.nic.in (+ DigiLocker)</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Rechecking / Re-addition, Scrutiny &amp; Instant Exam</td>
                <td className="num-mono p-3.5 text-[#475569]">May – June 2027 (~15-Day Window)</td>
                <td className="p-3.5"><span className="rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-xs font-semibold text-[#475569]">Expected</span></td>
                <td className="p-3.5 text-[#475569]">Apply online on chseodisha.nic.in for photocopy/re-addition; Instant Exam for 1-paper compartment</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Marks Breakdown &amp; Vocational Stream</td>
                <td className="num-mono p-3.5 text-[#475569]">600 Total (6 × 100)</td>
                <td className="p-3.5"><span className="rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-xs font-semibold text-[#15803d]">Statutory</span></td>
                <td className="p-3.5 text-[#475569]">2 Compulsory Languages + 3 Electives/Vocational Trades + 1 Fourth Optional; official PDFs at <a href="https://chseodisha.nic.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#c2410c] hover:underline">chseodisha.nic.in</a></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 gap-3 text-xs leading-relaxed text-[#475569] md:grid-cols-2">
          <div className="card-editorial bg-[#f8fafc] p-4">
            <h3 className="text-sm font-semibold text-[#0f172a]">Vocational Stream &amp; Rechecking / Scrutiny Workflow</h3>
            <p className="mt-1">
              Regular Vocational candidates follow the same Feb 16–Mar 31 theory and Jan 4–16 trade practical calendar. After May 2027 results, students can apply within the CHSE 15-day portal window on{' '}
              <a href="https://chseodisha.nic.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#c2410c] hover:underline">
                chseodisha.nic.in
              </a>{' '}
              for re-addition of marks, scanned answer script download, or Instant Supplementary Exam registration before SAMS +3 rounds lock.
            </p>
          </div>
          <div className="card-editorial bg-[#f8fafc] p-4">
            <h3 className="text-sm font-semibold text-[#0f172a]">Official CHSE vs BSE Odisha Authority &amp; Downloads</h3>
            <p className="mt-1">
              Remember: <strong className="text-[#0f172a]">CHSE Odisha</strong> (<a href="https://chseodisha.nic.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#c2410c] hover:underline">chseodisha.nic.in</a>) conducts Class 12 (+2) only, while{' '}
              <Link href="/bse-odisha-10th/" className="font-semibold text-[#c2410c] hover:underline">
                BSE Odisha
              </Link>{' '}
              (<a href="https://www.bseodisha.ac.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#c2410c] hover:underline">bseodisha.ac.in</a>) conducts Class 10 HSC Matric. Check our{' '}
              <Link href="/chse-odisha-plus-2-syllabus-question-papers/" className="font-semibold text-[#c2410c] hover:underline">
                CHSE +2 Syllabus &amp; PYQ Hub
              </Link>{' '}
              for subject blueprints.
            </p>
          </div>
        </div>

        {/* Complete 2027 Subject-Wise CHSE +2 Theory Time Table */}
        <div className="pt-3 space-y-2">
          <h3 className="text-base font-semibold text-[#0f172a]">
            CHSE Odisha +2 Subject-Wise Theory Time Table (<span className="num-mono">Feb 16 – Mar 31, {currentYear + 1}</span>)
          </h3>
          <p className="text-xs text-[#475569]">
            Standard timing: <strong className="text-[#0f172a]">10:00 AM – 1:00 PM</strong> (Biology split: Botany 10:00–11:30 AM, Zoology 11:50 AM–1:20 PM). Verify final subject codes against the official PDF on{' '}
            <a href="https://chseodisha.nic.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#c2410c] hover:underline">
              chseodisha.nic.in
            </a>
            .
          </p>
          <div data-hscroll="true" className="card-editorial overflow-x-auto overflow-hidden">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-[#f8fafc] text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                <tr className="border-b border-[#e2e8f0]">
                  <th className="p-3">Exam Date</th>
                  <th className="p-3">Day</th>
                  <th className="p-3">Stream(s)</th>
                  <th className="p-3">Subject(s)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2e8f0]">
                {[
                  ['Feb 16, 2027', 'Tuesday', 'Science', 'MIL (Odia)'],
                  ['Feb 17, 2027', 'Wednesday', 'Vocational', 'BFC: History, Accountancy, Physics'],
                  ['Feb 18, 2027', 'Thursday', 'Arts & Commerce', 'MIL (Odia)'],
                  ['Feb 20, 2027', 'Saturday', 'Science / Vocational', 'English, Visual Art (H.I.)'],
                  ['Feb 23, 2027', 'Tuesday', 'Arts & Commerce', 'English'],
                  ['Feb 26, 2027', 'Friday', 'Science / Vocational', 'Physics, BFC Mathematics'],
                  ['Feb 27, 2027', 'Saturday', 'Arts & Commerce', 'History, Business Studies & Management'],
                  ['Mar 4, 2027', 'Thursday', 'Arts & Commerce', 'Political Science, Business Mathematics & Statistics'],
                  ['Mar 5, 2027', 'Friday', 'Science', 'Chemistry'],
                  ['Mar 8, 2027', 'Monday', 'All Streams', 'Other MILs (Hindi, Sanskrit, Urdu, Bengali, Telugu, Alt. English)'],
                  ['Mar 11, 2027', 'Wednesday', 'Science / Arts', 'Biology (Botany + Zoology), Psychology, Education, Indian Music'],
                  ['Mar 13, 2027', 'Saturday', 'Science / Arts / Comm', 'Economics, Cost Accounting, Business Economics, Comp. Application'],
                  ['Mar 17, 2027', 'Wednesday', 'Science', 'Computer Science, IT, Biotechnology, Electronics'],
                  ['Mar 20, 2027', 'Saturday', 'Science', 'Statistics'],
                  ['Mar 24, 2027', 'Wednesday', 'Science', 'Geography'],
                  ['Mar 27, 2027', 'Saturday', 'Science & Arts', 'Mathematics'],
                  ['Mar 29, 2027', 'Monday', 'Science', 'Elective Sanskrit'],
                  ['Mar 31, 2027', 'Wednesday', 'Science / Arts', 'Geology / Logic'],
                ].map(([date, day, stream, subject]) => (
                  <tr key={date + stream} className="hover:bg-[#f8fafc]">
                    <td className="num-mono p-3 font-semibold text-[#0f172a] whitespace-nowrap">{date}</td>
                    <td className="p-3 text-[#475569]">{day}</td>
                    <td className="p-3 text-[#15803d] font-medium">{stream}</td>
                    <td className="p-3 font-medium text-[#0f172a]">{subject}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="chse-vs-cbse" aria-label="CHSE Odisha Plus Two vs CBSE Class 12 Comparison" className="space-y-3 scroll-mt-20 md:scroll-mt-28 lg:scroll-mt-32">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            CHSE Odisha +2 vs CBSE Class 12: Quick Comparison
          </h2>
          <Link prefetch={false} href="/cbse-board/" className="text-xs font-semibold text-[#c2410c] hover:underline">
            Open Full CBSE 2027 Hub &rarr;
          </Link>
        </div>
        <div data-hscroll="true" className="card-editorial overflow-x-auto overflow-hidden">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#f8fafc] text-xs font-medium uppercase tracking-wide text-[#475569]">
              <tr className="border-b border-[#e2e8f0]">
                <th className="p-3.5">Comparison Factor</th>
                <th className="p-3.5">CHSE Odisha (+2)</th>
                <th className="p-3.5">CBSE (Class 12)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Jurisdiction</td>
                <td className="p-3.5 text-[#475569]">Odisha State Board (chseodisha.nic.in)</td>
                <td className="p-3.5 text-[#475569]">National Board across India (cbse.gov.in)</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">2027 Theory Window</td>
                <td className="num-mono p-3.5 text-[#475569]">Feb 16 – Mar 31, 2027 (10 AM – 1 PM)</td>
                <td className="num-mono p-3.5 text-[#475569]">Feb 16 – Apr 9, 2027 (10:30 AM – 1:30 PM)</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Total Marks &amp; Split</td>
                <td className="p-3.5 text-[#475569]">600 marks; 70+30 (lab) / 80+20 (non-lab)</td>
                <td className="p-3.5 text-[#475569]">500 Best-of-5; 70+30 (PCB/PCM) / 80+20</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Question Pattern</td>
                <td className="p-3.5 text-[#475569]">Objective + Short + Long Descriptive</td>
                <td className="p-3.5 text-[#475569]">50% Competency-Based, 20% MCQ, 30% Descriptive</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Best Aligned For</td>
                <td className="p-3.5 text-[#475569]">SAMS +3 Degree Merit, OJEE, OSSP Scholarships</td>
                <td className="p-3.5 text-[#475569]">JEE Main, NEET UG, CUET UG (direct NCERT)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="bse-vs-chse" aria-label="CHSE Odisha +2 vs BSE Odisha 10th Rules" className="space-y-3 scroll-mt-20 md:scroll-mt-28 lg:scroll-mt-32">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          CHSE Odisha +2 vs BSE Odisha 10th (HSC) Pattern, Division &amp; Passing Norms (<span className="num-mono">{currentYear}</span>)
        </h2>
        <div data-hscroll="true" className="card-editorial overflow-x-auto overflow-hidden">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#f8fafc] text-xs font-medium uppercase tracking-wide text-[#475569]">
              <tr className="border-b border-[#e2e8f0]">
                <th className="p-3.5">Parameter</th>
                <th className="p-3.5">CHSE Odisha +2 (Class 12)</th>
                <th className="p-3.5">BSE Odisha 10th (HSC Matric)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Official Board Portal</td>
                <td className="p-3.5 text-[#475569]">chseodisha.nic.in</td>
                <td className="p-3.5 text-[#475569]">www.bseodisha.ac.in</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Marks Structure</td>
                <td className="num-mono p-3.5 text-[#475569]">600 Marks (2 Languages + 3 Core + 4th Optional)</td>
                <td className="num-mono p-3.5 text-[#475569]">600 Marks (6 Compulsory Papers × 100)</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Passing &amp; Division Rules</td>
                <td className="p-3.5 text-[#475569]">33% aggregate + separate Theory/Practical pass; 4th Optional substitution</td>
                <td className="p-3.5 text-[#475569]">A1–F Grades; 1st (&gt;=360), 2nd (270–359), 3rd (198–269)</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Recovery Exam</td>
                <td className="p-3.5 text-[#475569]">CHSE +2 Instant Exam (1 subject) / Supplementary</td>
                <td className="p-3.5 text-[#475569]">BSE Odisha HSC Supplementary Exam</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Next Admission Portal</td>
                <td className="p-3.5 text-[#475569]">SAMS +3 (degree.samsodisha.gov.in), OJEE, JEE Main, NEET, OUAT</td>
                <td className="p-3.5 text-[#475569]">SAMS +2 (samsodisha.gov.in) / Polytechnic Diploma</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="odisha-board-guides" aria-label="CHSE +2 and BSE Odisha 10th Pillar Guides" className="space-y-3 scroll-mt-20 md:scroll-mt-28 lg:scroll-mt-32">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          All CHSE +2, BSE Odisha 10th, SAMS Admission &amp; Calculator Guides (<span className="num-mono">{academicSession}</span>)
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {odishaPillars.map((bp) => (
            <Link
              key={bp.slug}
              href={`/${bp.slug}/`}
              className="card-editorial-hover flex flex-col justify-between p-5"
            >
              <div>
                <div className="text-[11px] font-medium uppercase tracking-wide text-[#15803d]">{bp.boardLevel}</div>
                <div className="mt-1.5 text-sm font-semibold text-[#0f172a]">{bp.label}</div>
                <p className="mt-1.5 text-xs text-[#475569] line-clamp-2">{bp.description}</p>
              </div>
              <div className="mt-3 text-xs font-medium text-[#c2410c]">Open CHSE Guide &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <section id="sams-pathways" aria-label="Odisha SAMS, OJEE and OSSP Links" className="card-editorial scroll-mt-20 md:scroll-mt-28 lg:scroll-mt-32 bg-[#f8fafc] p-6">
        <h2 className="text-lg font-medium tracking-[-0.01em] text-[#0f172a]">
          Odisha College Admissions &amp; OSSP Scholarships After 10th / +2 (<span className="num-mono">{currentYear}</span>)
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link href="/sams-odisha-plus-2-admission/" className="card-editorial-hover p-4 text-sm font-semibold text-[#c2410c]">
            SAMS +2 Admission &rarr;
          </Link>
          <Link href="/sams-odisha-plus-3-admission/" className="card-editorial-hover p-4 text-sm font-semibold text-[#c2410c]">
            SAMS +3 Degree Merit &rarr;
          </Link>
          <Link href="/ojee-counselling-odisha/" className="card-editorial-hover p-4 text-sm font-semibold text-[#c2410c]">
            OJEE Counselling Guide &rarr;
          </Link>
          <Link href="/ossp-odisha-scholarship-portal/" className="card-editorial-hover p-4 text-sm font-semibold text-[#15803d]">
            OSSP Scholarships Portal &rarr;
          </Link>
        </div>
      </section>

      <section aria-label="Frequently Asked Questions" className="space-y-3">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">CHSE &amp; BSE Odisha Frequently Asked Questions (<span className="num-mono">{currentYear}</span>)</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="card-editorial p-5">
              <h3 className="text-sm font-semibold text-[#0f172a]">{faq.question}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
            </div>
          ))}
        </div>
        <div className="pt-2 text-xs text-[#475569]">
          Comparing CHSE +2 &amp; BSE 10th with national board norms?{' '}
          <Link href="/boards/" className="font-medium text-[#c2410c] hover:underline">
            View Side-by-Side Board Comparison Matrix &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
