import type { Metadata } from 'next';
import Link from 'next/link';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { buildBreadcrumbSchema, buildFaqSchema } from '@/lib/schema/jsonld';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { BoardPercentageCalculator } from '@/components/BoardPercentageCalculator';

export const metadata: Metadata = buildNextMetadata({
  titleCandidates: [
    'Board Percentage Calculator 2027: CBSE, ICSE & State Boards',
    'All-India Board Percentage Calculator (Class 10 & 12)',
  ],
  description:
    'Free instant percentage calculator for CBSE Best-of-5, CISCE ICSE/ISC, CHSE/BSE Odisha 600-mark, UPMSP, MSBSHSE, BSEB, KSEAB & TN DGE with JoSAA check.',
  pathname: '/tools/board-percentage-calculator/',
  type: 'website',
});

const FAQS = [
  {
    question: 'How is CBSE Class 10 Best-of-5 percentage calculated?',
    answer:
      'Add marks of one compulsory language plus your highest four other subjects and divide by 500, then multiply by 100. Note that IIT/NIT admissions via JoSAA specifically check PCM, one language, and a 5th subject.',
  },
  {
    question: 'How is CHSE Odisha +2 or BSE HSC percentage calculated?',
    answer:
      'Total marks across all 6 subjects are divided by 600 and multiplied by 100. First Division starts at 60% (360/600) and Second Division starts at 45% (270/600).',
  },
  {
    question: 'Does the JoSAA 75% rule allow Best-of-5 with any subject?',
    answer:
      'No. JoSAA calculates 75% (65% for SC/ST) strictly using Physics, Chemistry, Mathematics, one language, and one fifth subject (or being in your board’s top 20 percentile).',
  },
];

export default function BoardPercentageCalculatorPage() {
  const canonical = buildCanonical('/tools/board-percentage-calculator/');
  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Boards Hub', url: buildCanonical('/boards/') },
    { name: 'Board Percentage Calculator', url: canonical },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'All-India Board Percentage Calculator',
      url: canonical,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    },
    buildFaqSchema(FAQS),
  ];

  return (
    <div className="space-y-6">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-5 sm:p-7">
        <span className="inline-flex rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-0.5 text-xs font-semibold text-[#f35514]">
          Free Instant Calculator · Zero Login
        </span>
        <h1 className="mt-2.5 text-2xl font-semibold tracking-[-0.5px] text-[#0f172a] sm:text-3xl">
          All-India Board Percentage Calculator (Class 10 &amp; 12)
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569]">
          Compute your official Class 10 or Class 12 board percentage instantly across CBSE Best-of-5, CISCE
          (ICSE/ISC), CHSE/BSE Odisha 600-mark, UPMSP, MSBSHSE, BSEB, KSEAB II PUC, and TN DGE rules — plus live
          reference checks for JoSAA 75% and NEET 50% eligibility.
        </p>
      </section>

      <BoardPercentageCalculator />

      <section className="card-editorial space-y-3 p-5">
        <h2 className="text-lg font-semibold text-[#0f172a]">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {FAQS.map((f) => (
            <div key={f.question} className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
              <h3 className="text-sm font-semibold text-[#0f172a]">{f.question}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{f.answer}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#64748b]">
          Explore official state board rules in the{' '}
          <Link prefetch={false} href="/boards/" className="font-semibold text-[#f35514] hover:underline">
            All-India School Education Boards Hub
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
