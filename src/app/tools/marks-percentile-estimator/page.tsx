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
