import Link from 'next/link';
import type { Metadata } from 'next';
import { getUnifiedCbsePages } from '@/lib/seo/cbse';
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
      `CBSE Board Exam ${academicSession}: Class 10 & 12 Syllabus`,
      `CBSE Class 10 & 12 Board Hub ${currentYear}: SQP & Rules`,
    ],
    description: `Dedicated CBSE Class 10 & Class 12 ${academicSession} hub: NCERT unit weightage, sample papers (SQP), 80+20 & 70+30 passing marks, Best-of-5 rule & career pathways.`,
    pathname: '/cbse-board/',
    type: 'article',
  });
}

export default async function CbseBoardHubPage() {
  const { currentYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const cbsePages = await getUnifiedCbsePages();

  const canonical = buildCanonical('/cbse-board/');
  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'CBSE Board (Class 10 & 12)', url: canonical },
  ];

  const mainPillars = cbsePages.filter((p) => p.kind === 'cbse-pillar');
  const funnelPages = cbsePages.filter((p) => p.kind === 'cbse-funnel');
  const class10Subjects = cbsePages.filter((p) => p.kind === 'cbse-subject' && p.classLevel === 'Class 10');
  const class12Subjects = cbsePages.filter((p) => p.kind === 'cbse-subject' && p.classLevel === 'Class 12');

  const h1 = `CBSE Class 10 & Class 12 Board Hub (${academicSession}): Syllabus, Passing Marks, SQP & Result Guide`;
  const description =
    `Complete CBSE Board authority hub (cbse.gov.in & cbseacademic.nic.in): NCERT unit-wise syllabus weightage, Sample Question Papers (SQP), Date Sheet timings, separate Theory & Practical passing rules, Best-of-5 calculator, and post-board college admissions.`;

  const faqs: FaqItem[] = [
    {
      question: `What are the official CBSE Board portals for ${academicSession} circulars, SQPs, and results?`,
      answer: 'CBSE publishes curriculum PDFs and Sample Question Papers (SQP) on cbseacademic.nic.in, date sheets and exam notices on cbse.gov.in, and annual results on results.cbse.nic.in and DigiLocker.',
    },
    {
      question: 'How do CBSE Class 10 and Class 12 passing marks rules differ?',
      answer: 'Class 10 candidates must score 33% combined (Theory + Internal Assessment out of 100), whereas Class 12 candidates must score 33% separately in Theory (e.g., 23/70 or 27/80) AND separately in Practical/Internal Assessment.',
    },
    {
      question: 'What is the Best-of-5 rule in CBSE Class 10 & 12 percentage calculation?',
      answer: 'CBSE does not declare an official overall percentage or division. Most schools and admissions calculate Best-of-5 using 1 compulsory language (English) + highest 4 subjects, while JEE/JoSAA counts PCM + Language + 1 additional subject.',
    },
    {
      question: 'What are CBSE Compartment / Supplementary exam eligibility rules?',
      answer: 'Students placed in Compartment (falling short of 33% in 1–2 subjects in Class 10 or 1 subject in Class 12) can appear in the CBSE Supplementary Examination window announced on cbse.gov.in.',
    },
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
        'cbse board',
        'cbse class 10',
        'cbse class 12',
        'cbse syllabus',
        'cbse sample paper',
        'cbse passing marks',
        'cbse date sheet',
        'cbse result',
        'cbse percentage best of 5',
      ],
      aboutName: 'Central Board of Secondary Education (CBSE) Class 10 & 12',
    }),
    buildSimpleItemListSchema(
      `CBSE Class 10 & 12 Pillar & Subject Guides (${academicSession})`,
      canonical,
      cbsePages.map((p) => ({ name: p.label, url: buildCanonical(`/${p.slug}/`) })),
    ),
    buildFaqSchema(faqs),
  ];

  return (
    <div className="space-y-8">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-800">
            Dedicated CBSE Hub
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-slate-700">
            {cbsePages.length} CBSE Guides &amp; Subject Hubs
          </span>
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-800">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{h1}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <a href="#cbse-comparison" className="rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-800 hover:border-indigo-400">
            Class 10 vs 12 Rules
          </a>
          <a href="#cbse-pillars" className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400">
            Main Pillars &amp; SQP
          </a>
          <a href="#cbse-10-subjects" className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400">
            Class 10 Subjects
          </a>
          <a href="#cbse-12-subjects" className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400">
            Class 12 Subjects
          </a>
          <a href="#cbse-funnels" className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400">
            Courses &amp; % Calculator
          </a>
        </div>
      </section>

      <section id="cbse-comparison" aria-label="CBSE Class 10 vs Class 12 Evaluation Rules" className="space-y-3 scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          CBSE Class 10 vs CBSE Class 12 Exam Pattern, Passing Marks &amp; Cutoff Rules ({currentYear})
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
              <tr className="border-b border-slate-200">
                <th className="p-3.5">Parameter</th>
                <th className="p-3.5">CBSE Class 10</th>
                <th className="p-3.5">CBSE Class 12</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="hover:bg-slate-50">
                <td className="p-3.5 font-semibold text-slate-900">Theory + Practical Split</td>
                <td className="p-3.5 text-slate-700">80 Theory + 20 Internal (50+50 for Skill/CA)</td>
                <td className="p-3.5 text-slate-700">70+30 (Physics/Chem/Bio/CS) · 80+20 (Maths/Commerce/Arts)</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3.5 font-semibold text-slate-900">Passing Rule</td>
                <td className="p-3.5 text-slate-700">33% combined (Theory + Internal Assessment)</td>
                <td className="p-3.5 text-slate-700">33% separately in Theory (23/70 or 27/80) AND Practical (10/30 or 7/20)</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3.5 font-semibold text-slate-900">Mathematics Options</td>
                <td className="p-3.5 text-slate-700">Standard (041) vs Basic (241)</td>
                <td className="p-3.5 text-slate-700">Mathematics (041) vs Applied Mathematics (241)</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3.5 font-semibold text-slate-900">Next Admission Thresholds</td>
                <td className="p-3.5 text-slate-700">Class 11 Science/Commerce/Arts &amp; SAMS +2</td>
                <td className="p-3.5 text-slate-700">JoSAA 75% (65% SC/ST), NEET 50% PCB (40% Reserved), SAMS +3</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="cbse-pillars" aria-label="CBSE Main Board Pillars" className="space-y-3 scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          CBSE Class 10 &amp; 12 Main Pillars, Syllabus, SQP &amp; Date Sheet ({academicSession})
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {mainPillars.map((cp) => (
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
              <div className="mt-3 text-xs font-semibold text-blue-700">Open CBSE Guide &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <section id="cbse-10-subjects" aria-label="CBSE Class 10 Subject Weightage Hubs" className="space-y-3 scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          CBSE Class 10 Subject-Wise Unit Weightage &amp; SQP Pages
        </h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {class10Subjects.map((sub) => (
            <Link
              key={sub.slug}
              href={`/${sub.slug}/`}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-semibold text-slate-900 shadow-2xs hover:border-indigo-400 hover:text-indigo-700"
            >
              <div>{sub.label}</div>
              <div className="mt-1 text-xs font-normal text-slate-500">Code: {sub.subjectCodes.join(', ')}</div>
            </Link>
          ))}
        </div>
      </section>

      <section id="cbse-12-subjects" aria-label="CBSE Class 12 Subject Weightage Hubs" className="space-y-3 scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          CBSE Class 12 Subject-Wise Unit Weightage &amp; SQP Pages
        </h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {class12Subjects.map((sub) => (
            <Link
              key={sub.slug}
              href={`/${sub.slug}/`}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-semibold text-slate-900 shadow-2xs hover:border-indigo-400 hover:text-indigo-700"
            >
              <div>{sub.label}</div>
              <div className="mt-1 text-xs font-normal text-slate-500">Code: {sub.subjectCodes.join(', ')}</div>
            </Link>
          ))}
        </div>
      </section>

      <section id="cbse-funnels" aria-label="CBSE Career Pathways and Calculator" className="space-y-3 scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          Courses After CBSE 10th &amp; 12th, Bhubaneswar Region &amp; Percentage Calculator
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {funnelPages.map((fp) => (
            <Link
              key={fp.slug}
              href={`/${fp.slug}/`}
              className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50/30 p-4 shadow-xs transition hover:border-emerald-400"
            >
              <div>
                <div className="text-xs font-semibold uppercase text-emerald-700">{fp.classLevel}</div>
                <div className="mt-1 text-sm font-bold text-slate-900">{fp.label}</div>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{fp.description}</p>
              </div>
              <div className="mt-3 text-xs font-semibold text-blue-700">Explore Guide &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Frequently Asked Questions" className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">CBSE Frequently Asked Questions ({currentYear})</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900">{faq.question}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
        <div className="pt-2 text-xs text-slate-600">
          Comparing CBSE against Odisha State Board norms?{' '}
          <Link href="/boards/" className="font-semibold text-blue-700 underline">
            View Side-by-Side Board Comparison Matrix &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
