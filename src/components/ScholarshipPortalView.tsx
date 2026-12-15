import Link from 'next/link';
import type { CompactCollegeInfo } from './DirectoryProvider';
import type { UnifiedFlatPage } from '@/lib/seo/pillars';
import type { OdishaScholarshipDataset } from '@/lib/seo/scholarships';
import { buildCanonical, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildSimpleItemListSchema,
  type FaqItem,
} from '@/lib/schema/jsonld';
import { JsonLd } from './JsonLd';
import { Breadcrumbs } from './Breadcrumbs';
import { DirectoryClient } from './DirectoryClient';
import { ScholarshipFinderClient } from './ScholarshipFinderClient';

interface ScholarshipPortalViewProps {
  page: UnifiedFlatPage;
  dataset: OdishaScholarshipDataset;
  colleges: CompactCollegeInfo[];
  relatedPages: UnifiedFlatPage[];
}

export function ScholarshipPortalView({
  page,
  dataset,
  colleges,
  relatedPages,
}: ScholarshipPortalViewProps) {
  const { currentYear, academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const canonical = buildCanonical(`/${page.slug}/`);

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'OSSP Odisha Scholarship Portal', url: canonical },
  ];

  const faqs: FaqItem[] = [
    {
      question: `What is OSSP (Odisha State Scholarship Portal) and what is the official OSSP portal URL (${academicSession})?`,
      answer: `OSSP stands for the Odisha State Scholarship Portal (https://scholarship.odisha.gov.in), the single-window Government of Odisha platform where students apply for e-Medhabruti, Post-Matric (SC/ST/OBC/SEBC), Gopabandhu Sikhya Sahayata, Nirman Shramik, Green Passage, Krishi Vidya Nidhi, and Godabarisha Vidyarthi Protsahana scholarships.`,
    },
    {
      question: 'How do I complete OSSP registration, OSSP login, and OSSP scholarship status check?',
      answer: 'Visit scholarship.odisha.gov.in, click Registration to create an Aadhaar-authenticated OSSP User ID, sign in via Student Login to submit your scheme form, and use Check Status / Track Application with your Aadhaar or Application Number + OTP to track Institute Verification and DBT payment.',
    },
    {
      question: 'What is the family income limit and scholarship amount for e-Medhabruti in Odisha?',
      answer: 'Under updated Higher Education Department guidelines, Odisha domicile students with annual family income up to Rs 8,00,000 and >=60% marks (UG/PG/Technical per active notification) receive Rs 10,000/yr (UG), Rs 15,000/yr (PG), or Rs 20,000/yr (Technical/Professional courses like BTech, MBBS, MBA, MCA).',
    },
    {
      question: 'How do I check my Odisha Scholarship application status online?',
      answer: 'Go to scholarship.odisha.gov.in, click Check Status / Track Application, enter your Aadhaar Number or Application ID, verify via OTP, and inspect Institute Verification, Department Scrutiny, and DBT Payment stages.',
    },
    {
      question: 'Why does Odisha scholarship DBT payment fail even after approval?',
      answer: 'Most DBT failures occur because the student bank account is only Aadhaar-KYC linked instead of NPCI-mapped. Ask your bank branch to seed your account on the NPCI DBT mapper and ensure name/DOB match your Aadhaar.',
    },
    {
      question: 'Can a student apply for both e-Medhabruti and Post-Matric Scholarship together?',
      answer: 'No. Students cannot draw two full state/central maintenance scholarships simultaneously for the same academic program (OJEE TFW tuition waiver is an admission seat category, so check current portal notifications for concurrent rules).',
    },
    {
      question: 'What benefits do construction workers’ children get under Nirman Shramik Kalyan Yojana?',
      answer: 'Wards of registered OB&OCWW construction workers with >=50% attendance receive educational assistance up to Rs 40,000/year in Government technical/professional degrees (BTech, MBBS, MBA, MCA, BCA), plus an extra 20% incentive for girl students.',
    },
    {
      question: 'Who is eligible for Krishi Vidya Nidhi Yojana and Green Passage in Odisha?',
      answer: 'Krishi Vidya Nidhi supports children of CM-KISAN / KALIA farmer beneficiaries with >=55% marks pursuing technical/professional/diploma/ITI degrees, while Green Passage provides full fee waiver or up to Rs 5L non-govt reimbursement for orphans and vulnerable students (guardian income <= Rs 8L).',
    },
  ];

  const topicClusterKeywords = [
    page.primaryKeyword,
    ...page.secondaryKeywords,
    'scholarship odisha gov in',
    'odisha scholarship status check',
    'post matric scholarship odisha',
    'nirman shramik scholarship odisha',
    'green passage scheme odisha',
    'krishi vidya nidhi yojana',
    'godabarisha vidyarthi protsahana yojana',
    'npci aadhaar seeding scholarship odisha',
  ];

  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      `Odisha State Scholarship Portal Schemes (${academicSession})`,
      canonical,
      dataset.schemes.map((s) => ({
        name: s.name,
        url: `${canonical}#${s.id}`,
      })),
    ),
    buildArticleSchema({
      headline: page.h1,
      description: page.description,
      canonicalUrl: canonical,
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
      keywords: topicClusterKeywords,
      aboutName: 'Odisha State Scholarship Portal (scholarship.odisha.gov.in)',
    }),
    buildFaqSchema(faqs),
  ];

  const tocLinks = [
    { href: '#eligibility-finder', label: 'Eligibility Checker' },
    { href: '#all-schemes', label: 'All 9 OSSP Schemes' },
    { href: '#departments', label: 'Scheme Deep Dives' },
    { href: '#apply-status', label: 'Apply & Track Status' },
    { href: '#documents-npci', label: 'Documents & NPCI DBT' },
    { href: '#tfw-colleges', label: 'Colleges & TFW ROI' },
    { href: '#faqs', label: 'FAQs' },
  ];

  return (
    <div className="space-y-8">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-800">
            Official Portal Hub
          </span>
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-800">
            {dataset.schemes.length} State Schemes Mapped
          </span>
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-800">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{page.h1}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">{page.description}</p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a
            href={dataset.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-800"
          >
            Official Portal: scholarship.odisha.gov.in &rarr;
          </a>
          <Link
            href="/tools/odisha-college-fee-scholarship-roi-calculator/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:border-blue-400 hover:text-blue-700"
          >
            Calculate Net College Fee &amp; TFW ROI &rarr;
          </Link>
          <Link
            href="/national-scholarship-portal/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-800 hover:border-indigo-400"
          >
            Central Schemes: National Scholarship Portal (NSP) &rarr;
          </Link>
        </div>

        <nav aria-label="Scholarship page sections" className="mt-4 flex flex-wrap gap-2">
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

      <section aria-label="Odisha Scholarship Portal highlights" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Official Gateway</div>
          <div className="mt-1 text-sm font-bold text-slate-900">scholarship.odisha.gov.in (OSSP)</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">e-Medhabruti Ceiling</div>
          <div className="mt-1 text-sm font-bold text-slate-900">Rs 10K–Rs 20K/yr · Income &lt;= Rs 8L</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Top Technical / Farmer Aid</div>
          <div className="mt-1 text-sm font-bold text-slate-900">Up to Rs 40K–Rs 1L/yr (NSKY / KVN)</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">DBT Requirement</div>
          <div className="mt-1 text-sm font-bold text-slate-900">Aadhaar + NPCI Bank Seeding</div>
        </div>
      </section>

      <section aria-label="What is OSSP Odisha Scholarship Portal" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">
          What is OSSP Odisha (Odisha State Scholarship Portal)? OSSP Portal Guide ({academicSession})
        </h2>
        <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-slate-700">
          <p>
            <strong>OSSP</strong> (Odisha State Scholarship Portal) is the centralized Government of Odisha online portal hosted at{' '}
            <strong>scholarship.odisha.gov.in</strong>. Whether students search for <strong>OSSP portal</strong>,{' '}
            <strong>OSSP Odisha</strong>, <strong>OSSP scholarship portal</strong>, or <strong>OSSP scholarship login &amp; status</strong>, all fresh applications, renewals, institute verifications, and Direct Benefit Transfer (DBT) disbursements across 5+ Odisha departments run through this single portal.
          </p>
          <p>
            Through one Aadhaar-verified OSSP Student ID, eligible Odisha students in Class 11–12 (+2), +3 UG (BA, B.Sc, B.Com, BBA, BCA), Postgraduate (MA, M.Sc, M.Com), and Technical/Professional courses (B.Tech, MBBS, MBA, MCA, B.Pharm, Nursing, Diploma, ITI) can apply for the right state scholarship without visiting multiple department websites.
          </p>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 font-semibold uppercase text-slate-600">
              <tr className="border-b border-slate-200">
                <th className="p-3">OSSP Portal Feature</th>
                <th className="p-3">Purpose on scholarship.odisha.gov.in</th>
                <th className="p-3">Required Input / Credential</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="hover:bg-slate-50">
                <td className="p-3 font-semibold text-slate-900">OSSP New Registration</td>
                <td className="p-3 text-slate-700">One-time Aadhaar e-KYC onboarding for fresh OSSP applicants</td>
                <td className="p-3 text-slate-700">12-digit Aadhaar Number + Aadhaar-linked Mobile OTP</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 font-semibold text-slate-900">OSSP Student Login</td>
                <td className="p-3 text-slate-700">Apply fresh / renew scheme, edit draft &amp; upload documents</td>
                <td className="p-3 text-slate-700">OSSP User ID / Aadhaar + Password</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 font-semibold text-slate-900">OSSP Status Check (Track Application)</td>
                <td className="p-3 text-slate-700">Track Institute Verification, Dept Scrutiny &amp; DBT Sanction</td>
                <td className="p-3 text-slate-700">Application ID or Aadhaar Number + OTP</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 font-semibold text-slate-900">OSSP Institute / Nodal Verification</td>
                <td className="p-3 text-slate-700">Mandatory college verification before district/state disbursement</td>
                <td className="p-3 text-slate-700">Verified Admission Roll / SAMS Barcode + Physical Check</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <ScholarshipFinderClient schemes={dataset.schemes} />

      <section id="all-schemes" aria-label="All Odisha State Scholarship Portal schemes table" className="space-y-3 scroll-mt-20">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            All Odisha State Scholarship Portal Schemes: Eligibility, Income &amp; Amount ({currentYear})
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Compare state higher-education, ST/SC/OBC welfare, construction worker, farmer, and laptop DBT grants hosted on OSSP.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
              <tr className="border-b border-slate-200">
                <th className="p-3.5">Scheme Name</th>
                <th className="p-3.5">Department</th>
                <th className="p-3.5">Minimum Marks / Criteria</th>
                <th className="p-3.5">Income Limit</th>
                <th className="p-3.5">Financial Benefit</th>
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
                  <td className="p-3.5 text-slate-700">{s.department}</td>
                  <td className="p-3.5 text-slate-700">{s.minMarksLabel}</td>
                  <td className="p-3.5 text-slate-700">{s.incomeLimitLabel}</td>
                  <td className="p-3.5 font-semibold text-emerald-800">{s.benefitAmount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="departments" aria-label="Scheme-by-scheme detailed eligibility and documents" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          Scheme-Wise Eligibility, Exclusions &amp; Document Checklist ({academicSession})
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
                    {s.benefitAmount}
                  </span>
                </div>
                <div className="mt-1 text-xs font-semibold text-blue-700">{s.department}</div>
                <dl className="mt-3 space-y-1.5 text-xs text-slate-700">
                  <div>
                    <dt className="inline font-semibold text-slate-900">Domicile / Group: </dt>
                    <dd className="inline">{s.domicileRequired}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-slate-900">Academic / Marks: </dt>
                    <dd className="inline">{s.minMarksLabel}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-slate-900">Income Rule: </dt>
                    <dd className="inline">{s.incomeLimitLabel}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-slate-900">Exclusions: </dt>
                    <dd className="inline">{s.exclusions}</dd>
                  </div>
                </dl>
              </div>
              <div className="mt-3 border-t border-slate-100 pt-2.5">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Required Documents
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-slate-600">
                  {s.requiredDocuments.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="apply-status" aria-label="How to register, apply and track application status" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          How to Register, Apply &amp; Check Application Status on scholarship.odisha.gov.in ({currentYear})
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Follow this verified 6-step workflow for both fresh applications and annual renewals.
        </p>
        <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {dataset.applicationSteps.map((step) => (
            <li key={step.step} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold uppercase text-blue-700">Step {step.step}</div>
              <div className="mt-0.5 text-sm font-bold text-slate-900">{step.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="documents-npci" aria-label="Mandatory documents and NPCI Aadhaar seeding" className="rounded-2xl border border-amber-200 bg-amber-50/40 p-6 shadow-xs scroll-mt-20">
        <h2 className="text-xl font-bold text-slate-900">
          Mandatory Aadhaar + NPCI DBT Bank Seeding Checklist
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Verify these 4 compliance points before submitting your application to prevent DBT rejection.
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
          {dataset.npciChecklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section id="tfw-colleges" aria-label="Odisha colleges and TFW ROI filter" className="space-y-4 scroll-mt-20">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Top Odisha Colleges Eligible for OSSP Scholarships &amp; 5% OJEE TFW Seats
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Explore government universities, engineering, medical, and SAMS +3 autonomous institutions participating in OSSP &amp; TFW.
            </p>
          </div>
          <Link href="/ojee-counselling-odisha/" className="text-sm font-semibold text-blue-700 hover:underline">
            OJEE TFW &amp; Counselling Guide &rarr;
          </Link>
        </div>

        <DirectoryClient colleges={colleges} heading="Filter Odisha Colleges for Scholarship & Net Fee Planning" />
      </section>

      <section id="faqs" aria-label="Frequently Asked Questions" className="space-y-3 scroll-mt-20">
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

      {relatedPages.length > 0 && (
        <section aria-label="Related Odisha directories">
          <h2 className="mb-3 text-lg font-bold text-slate-900">Explore Related Low-Fee &amp; Counselling Directories</h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
            {relatedPages.map((rp) => (
              <Link
                key={rp.slug}
                href={`/${rp.slug}/`}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-blue-700 hover:border-blue-400"
              >
                <span>{rp.label}</span>
                <span>&rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
