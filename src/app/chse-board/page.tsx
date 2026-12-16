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
import { JsonLd } from '@/components/JsonLd';
import { LatestNewsStrip } from '@/components/LatestNewsStrip';

export async function generateMetadata(): Promise<Metadata> {
  const { currentYear, academicSession } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `CHSE Odisha +2 & BSE 10th Board ${academicSession}: Guide`,
      `CHSE +2 & BSE Odisha 10th Hub ${currentYear}: Syllabus`,
    ],
    description: `Dedicated CHSE Odisha +2 & BSE 10th HSC ${academicSession} hub: 600-mark pattern, 4th optional rule, passing marks, admit card alerts & SAMS +2/+3 links.`,
    pathname: '/chse-board/',
    type: 'article',
    image: '/images/news/chse-odisha-admit-card-2027.jpg',
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: 'CHSE Odisha Plus Two (+2) Board Hub and Admit Card 2027 updates',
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

  const h1 = `CHSE Odisha +2 & BSE Odisha 10th Board Hub (${academicSession}): Result, Syllabus & SAMS Guide`;
  const description =
    `Official Odisha State Board education hub covering CHSE Odisha +2 (chseodisha.nic.in) and BSE Odisha Class 10 (HSC Matric — bseodisha.ac.in): 600-mark exam schemes, A1–F grades, 4th Optional substitution, Instant exam rules, SAMS +2/+3 cutoffs, and 600-mark percentage calculator.`;

  const faqs: FaqItem[] = [
    {
      question: `Where are official CHSE +2 and BSE Odisha 10th notifications and results published (${academicSession})?`,
      answer: 'CHSE +2 syllabi and time tables appear on chseodisha.nic.in, BSE Odisha HSC Class 10 updates appear on www.bseodisha.ac.in, annual results are hosted on orissaresults.nic.in, and +2/+3 college admissions run on samsodisha.gov.in.',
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
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <a href="#bse-vs-chse" className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-medium text-[#15803d] hover:bg-[#e2e8f0]">
            CHSE +2 vs BSE 10th
          </a>
          <a href="#odisha-board-guides" className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-medium text-[#0f172a] hover:bg-[#e2e8f0]">
            All CHSE &amp; BSE Guides
          </a>
          <a href="#sams-pathways" className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-medium text-[#0f172a] hover:bg-[#e2e8f0]">
            SAMS +2 / +3 &amp; OSSP Links
          </a>
        </div>
      </section>

      <LatestNewsStrip
        posts={chseNews}
        heading="Latest CHSE & Odisha Board News"
        compact
      />

      <section id="bse-vs-chse" aria-label="CHSE Odisha +2 vs BSE Odisha 10th Rules" className="space-y-3 scroll-mt-24">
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

      <section id="odisha-board-guides" aria-label="CHSE +2 and BSE Odisha 10th Pillar Guides" className="space-y-3 scroll-mt-24">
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
              <div className="mt-3 text-xs font-medium text-[#ff5522]">Open CHSE Guide &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <section id="sams-pathways" aria-label="Odisha SAMS, OJEE and OSSP Links" className="card-editorial scroll-mt-24 bg-[#f8fafc] p-6">
        <h2 className="text-lg font-medium tracking-[-0.01em] text-[#0f172a]">
          Odisha College Admissions &amp; OSSP Scholarships After 10th / +2 (<span className="num-mono">{currentYear}</span>)
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link href="/sams-odisha-plus-2-admission/" className="card-editorial-hover p-4 text-sm font-semibold text-[#ff5522]">
            SAMS +2 Admission &rarr;
          </Link>
          <Link href="/sams-odisha-plus-3-admission/" className="card-editorial-hover p-4 text-sm font-semibold text-[#ff5522]">
            SAMS +3 Degree Merit &rarr;
          </Link>
          <Link href="/ojee-counselling-odisha/" className="card-editorial-hover p-4 text-sm font-semibold text-[#ff5522]">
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
          <Link href="/boards/" className="font-medium text-[#ff5522] hover:underline">
            View Side-by-Side Board Comparison Matrix &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
