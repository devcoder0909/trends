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
import { ScholarshipLogo } from '@/components/ScholarshipLogo';
import { OfficialCircularLog } from '@/components/OfficialCircularLog';
import { getCircularUpdatesForPath } from '@/lib/seo/circular-updates';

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

      <section className="card-editorial p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex flex-wrap gap-2 text-xs font-medium">
              <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-[#c2410c]">
                Central Government Pillar
              </span>
              <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#0f172a]">
                {dataset.schemes.length} National Schemes · OTR + FaceAuth
              </span>
              <span className="num-mono rounded-full bg-[#f0fdf4] px-2.5 py-1 text-[#15803d]">
                Session {academicSession} · Updated {lastUpdatedDisplay}
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">{h1}</h1>
          </div>

          <ScholarshipLogo id="nsp" name="National Scholarship Portal" size="lg" priority />
        </div>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">{description}</p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a
            href={dataset.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#c2410c] px-5 py-2 text-xs font-medium text-white transition hover:bg-[#9a3412]"
          >
            Official NSP Portal: scholarships.gov.in &rarr;
          </a>
          <Link
            href="/ossp-odisha-scholarship-portal/"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#f1f5f9] px-5 py-2 text-xs font-medium text-[#15803d] transition hover:bg-[#e2e8f0]"
          >
            Odisha Students: Open OSSP State Portal Guide &rarr;
          </Link>
        </div>

        <nav aria-label="NSP section links" className="mt-4 flex flex-wrap gap-2">
          {tocLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full bg-[#f1f5f9] px-3.5 py-1.5 text-xs font-medium text-[#0f172a] transition hover:bg-[#e2e8f0]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </section>

      <section aria-label="National Scholarship Portal highlights" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card-editorial p-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Official Gateway</div>
          <div className="mt-1.5 text-sm font-semibold text-[#0f172a]">scholarships.gov.in (NSP)</div>
        </div>
        <div className="card-editorial p-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Mandatory Student ID</div>
          <div className="num-mono mt-1.5 text-sm font-medium text-[#0f172a]">14-Digit OTR + Aadhaar FaceAuth</div>
        </div>
        <div className="card-editorial p-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">AICTE / CSSS Awards</div>
          <div className="num-mono mt-1.5 text-sm font-medium text-[#15803d]">Rs 12K–Rs 50K/yr (up to Rs 1.25L+ School/College)</div>
        </div>
        <div className="card-editorial p-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Disbursement Track</div>
          <div className="mt-1.5 text-sm font-semibold text-[#0f172a]">PFMS Aadhaar-Seeded DBT</div>
        </div>
      </section>

      <OfficialCircularLog
        heading="Official NSP Portal & OTR Verification Log"
        entries={getCircularUpdatesForPath('/national-scholarship-portal/')}
        deskRoleLabel="Scholarships & Student Aid Review Desk"
      />

      <NspFinderClient schemes={dataset.schemes} />

      <section id="nsp-schemes" aria-label="All National Scholarship Portal Central Schemes" className="space-y-3 scroll-mt-24">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            All Major National Scholarship Portal (NSP) Schemes: Eligibility, Income Limit &amp; Amount (<span className="num-mono">{currentYear}</span>)
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Clean, ad-free comparison of Central Sector, AICTE, UGC, Minority, SC/ST &amp; OBC scholarships hosted on scholarships.gov.in.
          </p>
        </div>

        <div data-hscroll="true" className="card-editorial overflow-x-auto overflow-hidden">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#f8fafc] text-xs font-medium uppercase tracking-wide text-[#475569]">
              <tr className="border-b border-[#e2e8f0]">
                <th className="p-3.5">Scheme Name</th>
                <th className="p-3.5">Ministry / Agency</th>
                <th className="p-3.5">Income Limit</th>
                <th className="p-3.5">Scholarship Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {dataset.schemes.map((s) => (
                <tr key={s.id} className="hover:bg-[#f8fafc]">
                  <td className="p-3.5 font-semibold text-[#c2410c]">
                    <a href={`#${s.id}`} className="hover:underline">
                      {s.name}
                    </a>
                  </td>
                  <td className="p-3.5 text-[#475569]">{s.agency}</td>
                  <td className="num-mono p-3.5 text-[#475569]">{s.incomeLimitLabel}</td>
                  <td className="num-mono p-3.5 font-medium text-[#15803d]">{s.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-label="Detailed NSP Scheme Rules and Required Documents" className="space-y-4">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          NSP Scheme-Wise Eligibility &amp; Mandatory Document Checklists (<span className="num-mono">{academicSession}</span>)
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {dataset.schemes.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="card-editorial flex flex-col justify-between p-5 scroll-mt-24"
            >
              <div>
                <div className="flex items-start gap-3">
                  <ScholarshipLogo id={s.id} name={s.name} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#0f172a]">{s.name}</h3>
                      <span className="num-mono rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-xs font-semibold text-[#15803d]">
                        {s.amount}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#c2410c]">{s.agency}</div>
                  </div>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#475569]">
                  <strong className="text-[#0f172a]">Eligibility:</strong> {s.eligibility}
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  <strong className="text-[#0f172a]">Income Ceiling:</strong> <span className="num-mono">{s.incomeLimitLabel}</span>
                </p>
              </div>
              <div className="mt-3 border-t border-[#e2e8f0] pt-3">
                <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Required Documents</div>
                <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-xs text-[#475569]">
                  {s.documents.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="nsp-otr" aria-label="NSP 14-Digit OTR Registration, FaceAuth and Login Steps" className="card-editorial scroll-mt-24 p-6">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          How to Complete NSP 14-Digit OTR Registration, Aadhaar FaceAuth &amp; Login (<span className="num-mono">{currentYear}</span>)
        </h2>
        <p className="mt-1 text-sm text-[#475569]">
          All fresh and renewal NSP applicants require a lifelong 14-digit One Time Registration (OTR) number activated via FaceAuth.
        </p>
        <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {dataset.otrSteps.map((step) => (
            <li key={step.step} className="rounded-xl border border-[#f1f5f9] bg-[#f8fafc] p-4">
              <div className="num-mono text-xs font-semibold uppercase text-[#c2410c]">Step {step.step}</div>
              <div className="mt-0.5 text-sm font-semibold text-[#0f172a]">{step.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="nsp-pfms" aria-label="NSP PFMS Payment Tracking and Aadhaar Seeding" className="card-editorial scroll-mt-24 bg-[#f8fafc] p-6">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          NSP Application Tracking &amp; PFMS DBT Payment Status Troubleshooting
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="card-editorial p-5">
            <h3 className="text-sm font-semibold text-[#0f172a]">PFMS &ldquo;Track Your Payment&rdquo; Steps</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#475569]">
              <li>Visit <strong className="text-[#0f172a]">scholarships.gov.in</strong> and click <strong className="text-[#0f172a]">Track Your Payment</strong> (redirects to PFMS NSP tracking).</li>
              <li>Enter your <strong className="text-[#0f172a]">NSP Application ID</strong> or Aadhaar-linked <strong className="text-[#0f172a]">Bank Account Number</strong> + word verification.</li>
              <li>Inspect current stage: <em>Institute Verified &rarr; District/State Verified &rarr; Merit Selected &rarr; Sent to PFMS &rarr; Credited</em>.</li>
            </ul>
          </div>
          <div className="card-editorial p-5">
            <h3 className="text-sm font-semibold text-[#0f172a]">Prevent DBT Rejection (Aadhaar + NPCI Seeding)</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#475569]">
              <li>Use the <strong className="text-[#0f172a]">Check Aadhaar Seeding Status</strong> option on NSP before locking your application.</li>
              <li>Your bank account must be <strong className="text-[#0f172a]">NPCI DBT-mapped</strong> (not just Aadhaar e-KYC linked) because NSP pays solely via Aadhaar Payment Bridge.</li>
              <li>Ensure student Name &amp; DOB match identically across Aadhaar, Board Marksheet &amp; OTR profile.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="nsp-vs-ossp" aria-label="NSP Central vs State Portals and Competitive Clarity" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          National Scholarship Portal (NSP) vs Odisha OSSP &amp; Top College Financing
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="card-editorial p-5">
            <h3 className="text-base font-semibold text-[#0f172a]">When to Use NSP vs OSSP Odisha?</h3>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-[#475569]">
              <li>
                <strong className="text-[#0f172a]">Use NSP (scholarships.gov.in)</strong> for <strong className="text-[#0f172a]">PM-USP CSSS (&gt;80th %ile)</strong>,{' '}
                <strong className="text-[#0f172a]">AICTE Pragati / Saksham / Swanath (Rs 50K/yr)</strong>, <strong className="text-[#0f172a]">UGC Ishan Uday</strong>, <strong className="text-[#0f172a]">NMMS</strong>, and{' '}
                <strong className="text-[#0f172a]">PM-YASASVI / Top Class SC-ST</strong>.
              </li>
              <li>
                <strong className="text-[#0f172a]">Use OSSP (scholarship.odisha.gov.in)</strong> for Odisha state schemes:{' '}
                <Link href="/ossp-odisha-scholarship-portal/" className="font-medium text-[#c2410c] hover:underline">
                  e-Medhabruti, Post-Matric Odisha, Gopabandhu GSSY, Nirman Shramik &amp; Krishi Vidya Nidhi
                </Link>
                .
              </li>
            </ul>
          </div>

          <div className="card-editorial p-5">
            <h3 className="text-base font-semibold text-[#0f172a]">Check Net College Tuition ROI</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Combine central/state scholarships with 5% supernumerary OJEE Tuition Fee Waiver (TFW) seats across premier engineering, medical, and university campuses.
            </p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              <Link
                href="/tools/odisha-college-fee-scholarship-roi-calculator/"
                className="rounded-lg bg-[#c2410c] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#9a3412]"
              >
                Fee &amp; Scholarship ROI Calculator &rarr;
              </Link>
              <Link
                href="/cbse-board/"
                className="rounded-full bg-[#f1f5f9] px-4 py-2 text-xs font-medium text-[#0f172a] transition hover:bg-[#e2e8f0]"
              >
                CBSE 80th %ile &amp; Class 12 Hub &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="faqs" aria-label="Frequently Asked Questions" className="space-y-3 scroll-mt-24">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">NSP Frequently Asked Questions (<span className="num-mono">{currentYear}</span>)</h2>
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
