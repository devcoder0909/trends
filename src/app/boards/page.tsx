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

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-800">
            Master Board Hub
          </span>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">
            CBSE · CHSE +2 · BSE 10th
          </span>
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-800">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{h1}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <a href="#odisha-board" className="rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 hover:border-emerald-400">
            BSE 10th &amp; CHSE +2
          </a>
          <a href="#cbse-board" className="rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-800 hover:border-indigo-400">
            CBSE Class 10 &amp; 12
          </a>
          <a href="#cbse-subjects" className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400">
            CBSE Subject Guides
          </a>
          <a href="#board-comparison" className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400">
            CBSE vs CHSE Comparison
          </a>
        </div>
      </section>

      <section id="board-comparison" aria-label="CBSE vs CHSE Odisha vs BSE Odisha Comparison" className="space-y-3 scroll-mt-20">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            CBSE vs CHSE Odisha (+2) vs BSE Odisha (10th HSC) Comparison ({currentYear})
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Compare marks schemes, passing criteria, official portals, and Odisha college admission rules side-by-side.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
              <tr className="border-b border-slate-200">
                <th className="p-3.5">Parameter</th>
                <th className="p-3.5">BSE Odisha 10th (HSC)</th>
                <th className="p-3.5">CHSE Odisha +2 (12th)</th>
                <th className="p-3.5">CBSE Class 10 &amp; 12</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="hover:bg-slate-50">
                <td className="p-3.5 font-semibold text-slate-900">Official Portal</td>
                <td className="p-3.5 text-slate-700">bseodisha.ac.in</td>
                <td className="p-3.5 text-slate-700">chseodisha.nic.in</td>
                <td className="p-3.5 text-slate-700">cbse.gov.in / cbseacademic.nic.in</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3.5 font-semibold text-slate-900">Total Marks</td>
                <td className="p-3.5 text-slate-700">600 Marks (6 × 100)</td>
                <td className="p-3.5 text-slate-700">600 Marks (incl. 4th Optional)</td>
                <td className="p-3.5 text-slate-700">500 Main Marks (5 × 100 + optional)</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3.5 font-semibold text-slate-900">Passing Rule</td>
                <td className="p-3.5 text-slate-700">33% overall (198/600) + paper norms</td>
                <td className="p-3.5 text-slate-700">33% + separate Theory/Practical; 4th Optional substitution</td>
                <td className="p-3.5 text-slate-700">10th: 33% combined; 12th: 33% separate Theory &amp; Practical</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3.5 font-semibold text-slate-900">Grading / Division</td>
                <td className="p-3.5 text-slate-700">A1–F Grades &amp; 1st/2nd/3rd Division</td>
                <td className="p-3.5 text-slate-700">1st (&gt;=60%), 2nd (&gt;=45%), 3rd (&gt;=33%)</td>
                <td className="p-3.5 text-slate-700">9-point positional grading (no official overall %)</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3.5 font-semibold text-slate-900">Odisha Admission Route</td>
                <td className="p-3.5 text-slate-700">SAMS Odisha +2 / Polytechnic Diploma</td>
                <td className="p-3.5 text-slate-700">SAMS +3, OJEE, JEE Main, NEET, OUAT</td>
                <td className="p-3.5 text-slate-700">SAMS +2/+3, JoSAA, OJEE, NEET, CLAT</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="odisha-board" aria-label="BSE Odisha 10th and CHSE +2 Pillars" className="space-y-3 scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          Odisha State Board: BSE 10th (HSC), CHSE +2 &amp; SAMS Admission Guides ({academicSession})
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {odishaBoardPillars.map((bp) => (
            <Link
              key={bp.slug}
              href={`/${bp.slug}/`}
              className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-white p-4 shadow-xs transition hover:border-emerald-400"
            >
              <div>
                <div className="text-xs font-semibold uppercase text-emerald-700">{bp.boardLevel}</div>
                <div className="mt-1 text-sm font-bold text-slate-900">{bp.label}</div>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{bp.description}</p>
              </div>
              <div className="mt-3 text-xs font-semibold text-blue-700">Open Guide &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <section id="cbse-board" aria-label="CBSE Class 10 and Class 12 Pillars" className="space-y-3 scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          CBSE Class 10 &amp; Class 12 Main Pillars, SQP, Date Sheet &amp; Career Funnels ({academicSession})
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cbseMainAndFunnels.map((cp) => (
            <Link
              key={cp.slug}
              href={`/${cp.slug}/`}
              className="flex flex-col justify-between rounded-xl border border-indigo-200 bg-white p-4 shadow-xs transition hover:border-indigo-400"
            >
              <div>
                <div className="text-xs font-semibold uppercase text-indigo-700">{cp.classLevel}</div>
                <div className="mt-1 text-sm font-bold text-slate-900">{cp.label}</div>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{cp.description}</p>
              </div>
              <div className="mt-3 text-xs font-semibold text-blue-700">Open Guide &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <section id="cbse-subjects" aria-label="CBSE Subject Syllabus and SQP Pages" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          CBSE Class 10 &amp; 12 Subject-Wise Syllabus &amp; Sample Paper Hubs
        </h2>

        <div className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-700">Class 10 Subjects</h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {cbseClass10Subjects.map((sub) => (
              <Link
                key={sub.slug}
                href={`/${sub.slug}/`}
                className="rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-semibold text-slate-900 shadow-2xs hover:border-blue-400 hover:text-blue-700"
              >
                <div>{sub.label}</div>
                <div className="mt-1 text-xs font-normal text-slate-500">Code: {sub.subjectCodes.join(', ')}</div>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-700">Class 12 Subjects</h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {cbseClass12Subjects.map((sub) => (
              <Link
                key={sub.slug}
                href={`/${sub.slug}/`}
                className="rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-semibold text-slate-900 shadow-2xs hover:border-blue-400 hover:text-blue-700"
              >
                <div>{sub.label}</div>
                <div className="mt-1 text-xs font-normal text-slate-500">Code: {sub.subjectCodes.join(', ')}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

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
