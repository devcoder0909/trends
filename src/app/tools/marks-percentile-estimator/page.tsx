import Link from 'next/link';
import type { Metadata } from 'next';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildFaqSchema, type FaqItem } from '@/lib/schema/jsonld';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { CbseFaqAccordion } from '@/components/CbseFaqAccordion';
import { MarksPercentileEstimator } from '@/components/MarksPercentileEstimator';

export async function generateMetadata(): Promise<Metadata> {
  const { admissionYear } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `JEE & NEET Marks to Percentile Estimator ${admissionYear}`,
      `Marks vs Percentile & Rank Estimator ${admissionYear}`,
    ],
    description: `Interactive JEE Main (0-300) & NEET UG (0-720) marks-to-percentile & rank estimator for ${admissionYear} with direct links to eligible colleges.`,
    pathname: '/tools/marks-percentile-estimator/',
    type: 'website',
  });
}

export default function MarksPercentileEstimatorPage() {
  const { admissionYear } = getSeoYear();
  const canonical = buildCanonical('/tools/marks-percentile-estimator/');
  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Exams', url: buildCanonical('/exams/') },
    { name: 'Marks-to-Percentile Estimator', url: canonical },
  ];

  const faqs: FaqItem[] = [
    {
      question: `How does this JEE Main & NEET ${admissionYear} marks-to-percentile estimator work?`,
      answer: 'Use the slider or numeric input to enter your expected score out of 300 (JEE Main) or 720 (NEET UG). The tool maps your score to historical normalization percentile bands and approximate All India Rank (AIR) ranges.',
    },
    {
      question: 'Are estimated percentiles official NTA results?',
      answer: 'No. Actual percentiles depend on shift difficulty, total test-takers, and NTA normalization. Use these figures strictly for shortlisting colleges and planning counselling preferences.',
    },
    {
      question: 'Where can I check verified colleges accepting my estimated rank?',
      answer: 'Use the View Eligible Colleges CTA below the estimator to browse verified JEE Main 2027 and NEET UG 2027 participating colleges with fees, placements, and rankings.',
    },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildFaqSchema(faqs),
  ];

  return (
    <div className="space-y-7">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-5 sm:p-7">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-[#c2410c]">
            Interactive Tool
          </span>
          <span className="rounded-full bg-[#f1f5f9] px-2.5 py-1 text-[#475569]">
            JEE Main &amp; NEET UG {admissionYear}
          </span>
        </div>

        <h1 className="text-2xl font-semibold leading-tight tracking-[-0.5px] text-[#0f172a] sm:text-3xl">
          JEE Main &amp; NEET UG <span className="num-mono">{admissionYear}</span> Marks-to-Percentile &amp; Rank Estimator
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
          Slide or type your expected raw score to instantly estimate NTA percentile bands, All India Rank (AIR) ranges, qualifying outlook, and eligible colleges.
        </p>
      </section>

      <MarksPercentileEstimator />

      <section aria-label="JEE Main and NEET UG reference tables" className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="space-y-2.5">
          <h2 className="text-lg font-semibold text-[#0f172a]">
            JEE Main <span className="num-mono">{admissionYear}</span> Score vs Expected Percentile Table
          </h2>
          <div className="table-shell" data-hscroll="true">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Raw Marks (300)</th>
                  <th>Percentile Band</th>
                  <th>Approx. CRL AIR</th>
                  <th>Target Admission Tier</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="num-mono font-semibold text-[#0f172a]">250+ Marks</td>
                  <td className="num-mono font-semibold text-[#c2410c]">99.90 – 99.99+</td>
                  <td className="num-mono text-[#475569]">1 – 1,500</td>
                  <td className="text-[#475569]">NIT Rourkela CSE / Top NITs</td>
                </tr>
                <tr>
                  <td className="num-mono font-semibold text-[#0f172a]">175 – 249 Marks</td>
                  <td className="num-mono font-semibold text-[#c2410c]">98.80 – 99.89</td>
                  <td className="num-mono text-[#475569]">1,500 – 17,000</td>
                  <td className="text-[#475569]">NIT Core / IIIT Bhubaneswar CSE</td>
                </tr>
                <tr>
                  <td className="num-mono font-semibold text-[#0f172a]">105 – 174 Marks</td>
                  <td className="num-mono font-semibold text-[#c2410c]">93.50 – 98.79</td>
                  <td className="num-mono text-[#475569]">17,000 – 95,000</td>
                  <td className="text-[#475569]">OUTR Bhubaneswar / VSSUT Burla</td>
                </tr>
                <tr>
                  <td className="num-mono font-semibold text-[#0f172a]">75 – 104 Marks</td>
                  <td className="num-mono font-semibold text-[#c2410c]">86.00 – 93.49</td>
                  <td className="num-mono text-[#475569]">95,000 – 2,00,000</td>
                  <td className="text-[#475569]">State Govt Engineering (OJEE)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-2.5">
          <h2 className="text-lg font-semibold text-[#0f172a]">
            NEET UG <span className="num-mono">{admissionYear}</span> Score vs Expected Rank Range
          </h2>
          <div className="table-shell" data-hscroll="true">
            <table className="data-table">
              <thead>
                <tr>
                  <th>NEET Score (720)</th>
                  <th>Percentile Band</th>
                  <th>Approx. AIR</th>
                  <th>Target MBBS / Allied Tier</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="num-mono font-semibold text-[#0f172a]">685+ Marks</td>
                  <td className="num-mono font-semibold text-[#c2410c]">99.80 – 99.99+</td>
                  <td className="num-mono text-[#475569]">1 – 5,000</td>
                  <td className="text-[#475569]">AIIMS Bhubaneswar / 15% AIQ GMCs</td>
                </tr>
                <tr>
                  <td className="num-mono font-semibold text-[#0f172a]">600 – 684 Marks</td>
                  <td className="num-mono font-semibold text-[#c2410c]">96.50 – 99.79</td>
                  <td className="num-mono text-[#475569]">5,000 – 80,000</td>
                  <td className="text-[#475569]">SCB / MKCG / VIMSAR State Quota</td>
                </tr>
                <tr>
                  <td className="num-mono font-semibold text-[#0f172a]">520 – 599 Marks</td>
                  <td className="num-mono font-semibold text-[#c2410c]">92.00 – 96.49</td>
                  <td className="num-mono text-[#475569]">80,000 – 1,80,000</td>
                  <td className="text-[#475569]">Reserved GMCs &amp; Deemed MBBS</td>
                </tr>
                <tr>
                  <td className="num-mono font-semibold text-[#0f172a]">400 – 519 Marks</td>
                  <td className="num-mono font-semibold text-[#c2410c]">82.00 – 91.99</td>
                  <td className="num-mono text-[#475569]">1,80,000 – 4,00,000</td>
                  <td className="text-[#475569]">Private MBBS, Govt BDS &amp; Nursing</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-label="More exam tools and hubs" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Link href="/exams/jee-main-2027/" className="card-editorial-hover p-4">
          <div className="text-xs font-semibold text-[#c2410c]">Exam Hub</div>
          <div className="mt-1 text-sm font-semibold text-[#0f172a]">JEE Main 2027 Hub &rarr;</div>
        </Link>
        <Link href="/exams/neet-ug-2027/" className="card-editorial-hover p-4">
          <div className="text-xs font-semibold text-[#c2410c]">Exam Hub</div>
          <div className="mt-1 text-sm font-semibold text-[#0f172a]">NEET UG 2027 Hub &rarr;</div>
        </Link>
        <Link href="/exams/" className="card-editorial-hover p-4">
          <div className="text-xs font-semibold text-[#c2410c]">Directory</div>
          <div className="mt-1 text-sm font-semibold text-[#0f172a]">All-India Exam Directory &rarr;</div>
        </Link>
      </section>

      <section aria-label="Frequently Asked Questions" className="space-y-3">
        <h2 className="text-xl font-semibold text-[#0f172a]">Frequently Asked Questions</h2>
        <CbseFaqAccordion items={faqs} compact={false} defaultOpenFirst />
      </section>
    </div>
  );
}
