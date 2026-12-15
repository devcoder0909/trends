import Link from 'next/link';
import type { Metadata } from 'next';
import { getUnifiedCbsePages } from '@/lib/seo/cbse';
import { getUnifiedBoardPillars } from '@/lib/seo/expansion';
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
import { JsonLd } from '@/components/JsonLd';

export async function generateMetadata(): Promise<Metadata> {
  const { currentYear, academicSession } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `CBSE, CHSE +2 & BSE Odisha 10th Guides ${academicSession}`,
      `CBSE & Odisha Board (CHSE, BSE) Hub ${currentYear}`,
    ],
    description: `Complete CBSE Class 10 & 12, CHSE Odisha +2, and BSE Odisha 10th HSC ${academicSession} hub: syllabi, passing marks, SQP, calculators & SAMS +2/+3 links.`,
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
    { name: 'CBSE & Odisha Boards', url: canonical },
  ];

  const cbseMainAndFunnels = cbsePages.filter((p) => p.kind !== 'cbse-subject');
  const cbseClass10Subjects = cbsePages.filter((p) => p.kind === 'cbse-subject' && p.classLevel === 'Class 10');
  const cbseClass12Subjects = cbsePages.filter((p) => p.kind === 'cbse-subject' && p.classLevel === 'Class 12');

  const h1 = `CBSE Class 10 & 12, CHSE +2 & BSE Odisha 10th Board Hub (${academicSession})`;
  const description =
    `Unified board exam authority covering CBSE Class 10 & 12, BSE Odisha 10th (HSC), and CHSE Odisha +2: official syllabi, passing norms, grading rules, calculators, and SAMS / OJEE college admission pathways.`;

  const faqs: FaqItem[] = [
    {
      question: `What is the key difference between CBSE and CHSE Odisha +2 for ${currentYear} admissions?`,
      answer: 'CBSE Class 12 evaluates 5 main subjects (500 marks) with 33% separate Theory and Practical passing rules, whereas CHSE Odisha +2 uses a 600-mark system including a 4th Optional subject whose passing grade can substitute a failed elective.',
    },
    {
      question: 'Are CBSE and BSE Odisha 10th students treated equally in SAMS Odisha +2?',
      answer: 'Yes. SAMS Odisha +2 (samsodisha.gov.in) admits BSE Odisha HSC, CBSE, and ICSE Class 10 students through a single normalized Common Application Form (CAF).',
    },
    {
      question: 'How do CBSE and CHSE Class 12 marks convert for SAMS Odisha +3 admissions?',
      answer: 'SAMS Odisha +3 (degree.samsodisha.gov.in) accepts subject-wise marks from both CBSE (500 marks) and CHSE +2 (600 marks) to compute percentage merit plus Honours subject weightage.',
    },
    {
      question: 'Where should students verify official board exam schedules and results?',
      answer: 'Verify official notices directly at cbse.gov.in / cbseacademic.nic.in (CBSE), www.bseodisha.ac.in (BSE Odisha 10th), chseodisha.nic.in (CHSE +2), and samsodisha.gov.in (Odisha admissions).',
    },
  ];

  const allBoardUrls = [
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
        'cbse class 10',
        'cbse class 12',
        'chse odisha plus 2',
        'bse odisha 10th',
        'cbse vs chse odisha',
        'sams odisha +2 +3',
      ],
      aboutName: 'CBSE & Odisha Board Examinations',
    }),
    buildSimpleItemListSchema('CBSE & Odisha Board Pillar Guides', canonical, allBoardUrls),
    buildFaqSchema(faqs),
  ];

  return (
    <div className="space-y-8">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-6 sm:p-8">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-medium">
          <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-[#ff5522]">
            Master Board Hub
          </span>
          <span className="rounded-full bg-[#f0fdf4] px-2.5 py-1 text-[#15803d]">
            CBSE · CHSE +2 · BSE 10th
          </span>
          <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#475569]">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">{h1}</h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <a href="#odisha-board" className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-medium text-[#15803d] hover:bg-[#e2e8f0]">
            BSE 10th &amp; CHSE +2
          </a>
          <a href="#cbse-board" className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-medium text-[#ff5522] hover:bg-[#e2e8f0]">
            CBSE Class 10 &amp; 12
          </a>
          <a href="#cbse-subjects" className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-medium text-[#0f172a] hover:bg-[#e2e8f0]">
            CBSE Subject Guides
          </a>
          <a href="#board-comparison" className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-medium text-[#0f172a] hover:bg-[#e2e8f0]">
            CBSE vs CHSE Comparison
          </a>
        </div>
      </section>

      <section id="board-comparison" aria-label="CBSE vs CHSE Odisha vs BSE Odisha Comparison" className="space-y-3 scroll-mt-24">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            CBSE vs CHSE Odisha (+2) vs BSE Odisha (10th HSC) Comparison (<span className="num-mono">{currentYear}</span>)
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Compare marks schemes, passing criteria, official portals, and Odisha college admission rules side-by-side.
          </p>
        </div>

        <div data-hscroll="true" className="card-editorial overflow-x-auto overflow-hidden">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#f8fafc] text-xs font-medium uppercase tracking-wide text-[#475569]">
              <tr className="border-b border-[#e2e8f0]">
                <th className="p-3.5">Parameter</th>
                <th className="p-3.5">BSE Odisha 10th (HSC)</th>
                <th className="p-3.5">CHSE Odisha +2 (12th)</th>
                <th className="p-3.5">CBSE Class 10 &amp; 12</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Official Portal</td>
                <td className="p-3.5 text-[#475569]">bseodisha.ac.in</td>
                <td className="p-3.5 text-[#475569]">chseodisha.nic.in</td>
                <td className="p-3.5 text-[#475569]">cbse.gov.in / cbseacademic.nic.in</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Total Marks</td>
                <td className="num-mono p-3.5 text-[#475569]">600 Marks (6 × 100)</td>
                <td className="num-mono p-3.5 text-[#475569]">600 Marks (incl. 4th Optional)</td>
                <td className="num-mono p-3.5 text-[#475569]">500 Main Marks (5 × 100 + optional)</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Passing Rule</td>
                <td className="p-3.5 text-[#475569]">33% overall (198/600) + paper norms</td>
                <td className="p-3.5 text-[#475569]">33% + separate Theory/Practical; 4th Optional substitution</td>
                <td className="p-3.5 text-[#475569]">10th: 33% combined; 12th: 33% separate Theory &amp; Practical</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Grading / Division</td>
                <td className="p-3.5 text-[#475569]">A1–F Grades &amp; 1st/2nd/3rd Division</td>
                <td className="p-3.5 text-[#475569]">1st (&gt;=60%), 2nd (&gt;=45%), 3rd (&gt;=33%)</td>
                <td className="p-3.5 text-[#475569]">9-point positional grading (no official overall %)</td>
              </tr>
              <tr className="hover:bg-[#f8fafc]">
                <td className="p-3.5 font-semibold text-[#0f172a]">Odisha Admission Route</td>
                <td className="p-3.5 text-[#475569]">SAMS Odisha +2 / Polytechnic Diploma</td>
                <td className="p-3.5 text-[#475569]">SAMS +3, OJEE, JEE Main, NEET, OUAT</td>
                <td className="p-3.5 text-[#475569]">SAMS +2/+3, JoSAA, OJEE, NEET, CLAT</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="odisha-board" aria-label="BSE Odisha 10th and CHSE +2 Pillars" className="space-y-3 scroll-mt-24">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          Odisha State Board: BSE 10th (HSC), CHSE +2 &amp; SAMS Admission Guides (<span className="num-mono">{academicSession}</span>)
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {odishaBoardPillars.map((bp) => (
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
              <div className="mt-3 text-xs font-medium text-[#ff5522]">Open Guide &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <section id="cbse-board" aria-label="CBSE Class 10 and Class 12 Pillars" className="space-y-3 scroll-mt-24">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          CBSE Class 10 &amp; Class 12 Main Pillars, SQP, Date Sheet &amp; Career Funnels (<span className="num-mono">{academicSession}</span>)
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cbseMainAndFunnels.map((cp) => (
            <Link
              key={cp.slug}
              href={`/${cp.slug}/`}
              className="card-editorial-hover flex flex-col justify-between p-5"
            >
              <div>
                <div className="text-[11px] font-medium uppercase tracking-wide text-[#ff5522]">{cp.classLevel}</div>
                <div className="mt-1.5 text-sm font-semibold text-[#0f172a]">{cp.label}</div>
                <p className="mt-1.5 text-xs text-[#475569] line-clamp-2">{cp.description}</p>
              </div>
              <div className="mt-3 text-xs font-medium text-[#ff5522]">Open Guide &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <section id="cbse-subjects" aria-label="CBSE Subject Syllabus and SQP Pages" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          CBSE Class 10 &amp; 12 Subject-Wise Syllabus &amp; Sample Paper Hubs
        </h2>

        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[#475569]">Class 10 Subjects</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {cbseClass10Subjects.map((sub) => (
              <Link
                key={sub.slug}
                href={`/${sub.slug}/`}
                className="card-editorial-hover p-4 text-sm font-semibold text-[#0f172a] hover:text-[#ff5522]"
              >
                <div>{sub.label}</div>
                <div className="num-mono mt-1 text-xs font-normal text-[#475569]">Code: {sub.subjectCodes.join(', ')}</div>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[#475569]">Class 12 Subjects</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cbseClass12Subjects.map((sub) => (
              <Link
                key={sub.slug}
                href={`/${sub.slug}/`}
                className="card-editorial-hover p-4 text-sm font-semibold text-[#0f172a] hover:text-[#ff5522]"
              >
                <div>{sub.label}</div>
                <div className="num-mono mt-1 text-xs font-normal text-[#475569]">Code: {sub.subjectCodes.join(', ')}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Frequently Asked Questions" className="space-y-3">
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
