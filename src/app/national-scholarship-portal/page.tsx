import Link from 'next/link';
import type { Metadata } from 'next';
import { getNspDataset } from '@/lib/seo/nsp';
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
import { NspFinderClient } from '@/components/NspFinderClient';

export async function generateMetadata(): Promise<Metadata> {
  const { currentYear } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `National Scholarship Portal ${currentYear}: NSP OTR, Login & Status`,
      `NSP Scholarship Portal ${currentYear}: OTR, Login & Schemes`,
    ],
    description: `National Scholarship Portal ${currentYear} (scholarships.gov.in): NSP 14-digit OTR FaceAuth, Login, PFMS Payment Status, PM-USP CSSS, AICTE Pragati & NMMS.`,
    pathname: '/national-scholarship-portal/',
    type: 'article',
  });
}

export default async function NationalScholarshipPortalPage() {
  const { currentYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const dataset = await getNspDataset();
  const canonical = buildCanonical('/national-scholarship-portal/');

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'National Scholarship Portal (NSP)', url: canonical },
  ];

  const h1 = `National Scholarship Portal ${currentYear} (scholarships.gov.in): NSP OTR, Login, PFMS Status & Schemes`;
  const description =
    `Complete National Scholarship Portal (NSP) ${academicSession} guide for Indian students: 14-digit One Time Registration (OTR) with Aadhaar FaceAuth, NSP Fresh & Renewal Login, PFMS DBT payment tracking, PM-USP CSSS, AICTE Pragati/Saksham/Swanath, UGC Ishan Uday, NMMS & PM-YASASVI.`;

  const faqs: FaqItem[] = [
    {
      question: `What is One Time Registration (OTR) on the National Scholarship Portal (${academicSession})?`,
      answer: 'OTR is a mandatory, lifelong 14-digit ID generated via scholarships.gov.in and mapped to your Aadhaar or EID using the NSP OTR App and UIDAI AadhaarFaceRD Face Authentication app. It replaces re-registering every academic year.',
    },
    {
      question: 'How do I complete NSP Login and apply for Fresh vs Renewal scholarships?',
      answer: 'Sign in at scholarships.gov.in using your 14-digit OTR ID and password. Previous scholarship recipients must apply strictly under Renewal; submitting a duplicate Fresh application leads to rejection.',
    },
    {
      question: 'How much scholarship is awarded under PM-USP CSSS and AICTE Pragati / Saksham?',
      answer: 'PM-USP Central Sector Scheme (CSSS) provides Rs 12,000/yr (UG first 3 yrs) and Rs 20,000/yr (PG & 4th/5th yr Prof., family income <= Rs 4.5L, >80th percentile in Class 12). AICTE Pragati (girls), Saksham (>=40% PwD), and Swanath grant Rs 50,000/yr (income <= Rs 8L).',
    },
    {
      question: 'How do I check NSP application and PFMS DBT payment status?',
      answer: 'Log into NSP with your OTR credentials to view Institute and State Nodal verification status, or click "Track Your Payment" on scholarships.gov.in (PFMS) using your NSP Application ID or Aadhaar-seeded Bank Account Number.',
    },
    {
      question: 'Can a student receive both NSP Central Sector (CSSS) and Odisha OSSP e-Medhabruti together?',
      answer: 'No. Under both NSP and OSSP guidelines, students cannot draw two parallel government maintenance/merit scholarships simultaneously for the same academic course.',
    },
    {
      question: 'Why does NSP DBT payment fail on PFMS even after State Nodal approval?',
      answer: 'NSP disbursements route exclusively via Aadhaar-based PFMS DBT. Ensure your bank account is actively Aadhaar-seeded / NPCI-mapped for DBT via the "Check Aadhaar Seeding Status" link on NSP.',
    },
    {
      question: 'Who is eligible for NMMS (Rs 12,000/yr) and PM-YASASVI on scholarships.gov.in?',
      answer: 'NMMS grants Rs 12,000/yr (Class 9–12) to Government/Govt-aided school students clearing the Class 8 NMMS exam (income <= Rs 3.5L). PM-YASASVI covers OBC/EBC/DNT students (income <= Rs 2.5L) in Top Class Schools (up to Rs 75K–Rs 1.25L/yr) and notified Top Class Colleges.',
    },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      `National Scholarship Portal (NSP) Schemes (${academicSession})`,
      canonical,
      dataset.schemes.map((s) => ({ name: s.name, url: `${canonical}#${s.id}` })),
    ),
    buildArticleSchema({
      headline: h1,
      description,
      canonicalUrl: canonical,
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
      keywords: [
        'national scholarship portal',
        'nsp',
        'nsp scholarship',
        'scholarships gov in',
        'nsp login',
        'nsp otr registration',
        'nsp one time registration',
        'nsp faceauth app',
        'pfms nsp payment status',
        'central sector scheme scholarship csss',
        'aicte pragati scholarship',
        'aicte saksham scholarship',
        'nmms scholarship nsp',
        'pm yasasvi nsp',
      ],
      aboutName: 'National Scholarship Portal (scholarships.gov.in)',
    }),
    buildFaqSchema(faqs),
  ];

  const tocLinks = [
    { href: '#nsp-finder', label: 'Eligibility Matcher' },
    { href: '#nsp-schemes', label: 'All 9 NSP Schemes' },
    { href: '#nsp-otr', label: '14-Digit OTR & FaceAuth' },
    { href: '#nsp-pfms', label: 'Track PFMS Status' },
    { href: '#nsp-vs-ossp', label: 'NSP vs State Portals' },
    { href: '#faqs', label: 'FAQs' },
  ];

  return (
    <div className="space-y-8">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-800">
            Central Government Pillar
          </span>
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-800">
            {dataset.schemes.length} National Schemes · OTR + FaceAuth
          </span>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{h1}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">{description}</p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a
            href={dataset.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-800"
          >
            Official NSP Portal: scholarships.gov.in &rarr;
          </a>
          <Link
            href="/ossp-odisha-scholarship-portal/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800 hover:border-emerald-500"
          >
            Odisha Students: Open OSSP State Portal Guide &rarr;
          </Link>
        </div>

        <nav aria-label="NSP section links" className="mt-4 flex flex-wrap gap-2">
          {tocLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </section>

      <section aria-label="National Scholarship Portal highlights" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Official Gateway</div>
          <div className="mt-1 text-sm font-bold text-slate-900">scholarships.gov.in (NSP)</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Mandatory Student ID</div>
          <div className="mt-1 text-sm font-bold text-slate-900">14-Digit OTR + Aadhaar FaceAuth</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">AICTE / CSSS Awards</div>
          <div className="mt-1 text-sm font-bold text-slate-900">Rs 12K–Rs 50K/yr (up to Rs 1.25L+ School/College)</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Disbursement Track</div>
          <div className="mt-1 text-sm font-bold text-slate-900">PFMS Aadhaar-Seeded DBT</div>
        </div>
      </section>

      <NspFinderClient schemes={dataset.schemes} />

      <section id="nsp-schemes" aria-label="All National Scholarship Portal Central Schemes" className="space-y-3 scroll-mt-20">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            All Major National Scholarship Portal (NSP) Schemes: Eligibility, Income Limit &amp; Amount ({currentYear})
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Clean, ad-free comparison of Central Sector, AICTE, UGC, Minority, SC/ST &amp; OBC scholarships hosted on scholarships.gov.in.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
              <tr className="border-b border-slate-200">
                <th className="p-3.5">Scheme Name</th>
                <th className="p-3.5">Ministry / Agency</th>
                <th className="p-3.5">Income Limit</th>
                <th className="p-3.5">Scholarship Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {dataset.schemes.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="p-3.5 font-semibold text-blue-700">
                    <a href={`#${s.id}`} className="hover:underline">
                      {s.name}
                    </a>
                  </td>
                  <td className="p-3.5 text-slate-700">{s.agency}</td>
                  <td className="p-3.5 text-slate-700">{s.incomeLimitLabel}</td>
                  <td className="p-3.5 font-semibold text-emerald-800">{s.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-label="Detailed NSP Scheme Rules and Required Documents" className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          NSP Scheme-Wise Eligibility &amp; Mandatory Document Checklists ({academicSession})
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {dataset.schemes.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs scroll-mt-20"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900">{s.name}</h3>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                    {s.amount}
                  </span>
                </div>
                <div className="mt-1 text-xs font-semibold text-blue-700">{s.agency}</div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                  <strong>Eligibility:</strong> {s.eligibility}
                </p>
                <p className="mt-1 text-xs text-slate-700">
                  <strong>Income Ceiling:</strong> {s.incomeLimitLabel}
                </p>
              </div>
              <div className="mt-3 border-t border-slate-100 pt-2.5">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Required Documents</div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-slate-600">
                  {s.documents.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="nsp-otr" aria-label="NSP 14-Digit OTR Registration, FaceAuth and Login Steps" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          How to Complete NSP 14-Digit OTR Registration, Aadhaar FaceAuth &amp; Login ({currentYear})
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          All fresh and renewal NSP applicants require a lifelong 14-digit One Time Registration (OTR) number activated via FaceAuth.
        </p>
        <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {dataset.otrSteps.map((step) => (
            <li key={step.step} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold uppercase text-blue-700">Step {step.step}</div>
              <div className="mt-0.5 text-sm font-bold text-slate-900">{step.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="nsp-pfms" aria-label="NSP PFMS Payment Tracking and Aadhaar Seeding" className="rounded-2xl border border-amber-200 bg-amber-50/40 p-6 shadow-xs scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          NSP Application Tracking &amp; PFMS DBT Payment Status Troubleshooting
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-amber-200 bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900">PFMS &ldquo;Track Your Payment&rdquo; Steps</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-slate-700">
              <li>Visit <strong>scholarships.gov.in</strong> and click <strong>Track Your Payment</strong> (redirects to PFMS NSP tracking).</li>
              <li>Enter your <strong>NSP Application ID</strong> or Aadhaar-linked <strong>Bank Account Number</strong> + word verification.</li>
              <li>Inspect current stage: <em>Institute Verified &rarr; District/State Verified &rarr; Merit Selected &rarr; Sent to PFMS &rarr; Credited</em>.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-amber-200 bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900">Prevent DBT Rejection (Aadhaar + NPCI Seeding)</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-slate-700">
              <li>Use the <strong>Check Aadhaar Seeding Status</strong> option on NSP before locking your application.</li>
              <li>Your bank account must be <strong>NPCI DBT-mapped</strong> (not just Aadhaar e-KYC linked) because NSP pays solely via Aadhaar Payment Bridge.</li>
              <li>Ensure student Name &amp; DOB match identically across Aadhaar, Board Marksheet &amp; OTR profile.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="nsp-vs-ossp" aria-label="NSP Central vs State Portals and Competitive Clarity" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          National Scholarship Portal (NSP) vs Odisha OSSP &amp; Top College Financing
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-base font-bold text-slate-900">When to Use NSP vs OSSP Odisha?</h3>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>
                <strong>Use NSP (scholarships.gov.in)</strong> for <strong>PM-USP CSSS (&gt;80th %ile)</strong>,{' '}
                <strong>AICTE Pragati / Saksham / Swanath (Rs 50K/yr)</strong>, <strong>UGC Ishan Uday</strong>, <strong>NMMS</strong>, and{' '}
                <strong>PM-YASASVI / Top Class SC-ST</strong>.
              </li>
              <li>
                <strong>Use OSSP (scholarship.odisha.gov.in)</strong> for Odisha state schemes:{' '}
                <Link href="/ossp-odisha-scholarship-portal/" className="font-semibold text-blue-700 underline">
                  e-Medhabruti, Post-Matric Odisha, Gopabandhu GSSY, Nirman Shramik &amp; Krishi Vidya Nidhi
                </Link>
                .
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-base font-bold text-slate-900">Check Net College Tuition ROI</h3>
            <p className="mt-2 text-sm text-slate-600">
              Combine central/state scholarships with 5% supernumerary OJEE Tuition Fee Waiver (TFW) seats across premier engineering, medical, and university campuses.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href="/tools/odisha-college-fee-scholarship-roi-calculator/"
                className="rounded-lg bg-indigo-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-800"
              >
                Fee &amp; Scholarship ROI Calculator &rarr;
              </Link>
              <Link
                href="/cbse-board/"
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:border-blue-400"
              >
                CBSE 80th %ile &amp; Class 12 Hub &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="faqs" aria-label="Frequently Asked Questions" className="space-y-3 scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">NSP Frequently Asked Questions ({currentYear})</h2>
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
