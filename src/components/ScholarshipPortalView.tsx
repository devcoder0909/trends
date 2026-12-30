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
import { ScholarshipLogo } from './ScholarshipLogo';
import { OfficialCircularLog } from './OfficialCircularLog';
import { getCircularUpdatesForPath } from '@/lib/seo/circular-updates';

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
      question: `What is OSSP Odisha Scholarship Portal and what is its official website (${academicSession})?`,
      answer: `OSSP stands for the Odisha State Scholarship Portal (https://scholarship.odisha.gov.in), the single-window Government of Odisha website hosting 18+ schemes across Higher Education, ST & SC Welfare, School & Mass Education, Labour & ESI, and Agriculture departments—including e-Medhabruti, Post-Matric, Pre-Matric, Junior Merit, Pathani Samanta Math Talent, Shahid Madho Singh Haath Kharcha, Nirman Shramik, Green Passage, Krishi Vidya Nidhi, and Godabarisha Laptop DBT.`,
    },
    {
      question: 'How do I complete OSSP Registration (OTR) and OSSP Student Login?',
      answer: 'Open scholarship.odisha.gov.in, click Registration to generate a One Time Registration (OTR) User ID using your 12-digit Aadhaar Number and mobile OTP, then sign in via Student Login (not Institute or Officer Login) to fill Fresh or Renewal forms.',
    },
    {
      question: 'How do I check my OSSP Odisha scholarship application and payment status online?',
      answer: 'Visit scholarship.odisha.gov.in, click "Know Your Status", enter your Aadhaar Number or Application ID, verify with OTP, and track Institute Verification, DWO/Department Approval, Bank Sanction, and DBT Payment stages.',
    },
    {
      question: 'What are the OSSP Odisha scholarship last dates for the 2026–27 session?',
      answer: 'Per Odisha government notifications, Junior Merit (+2), Pathani Samanta Mathematics Talent Scholarship, and Pre-Matric (Class 9–10 ST/SC/MBC) windows were extended up to January 15, 2027, while Bidesh Sikhyabruti runs up to January 20, 2027. Always confirm department-wise cutoffs under News & Announcements on scholarship.odisha.gov.in.',
    },
    {
      question: 'What is the OSSP Post-Matric Freeship Card and who needs it?',
      answer: 'SC, ST, OBC, SEBC, and EBC applicants pursuing Post-Matric courses generate a Freeship Card on scholarship.odisha.gov.in during fresh admission/registration so recognized institutes can process fee waivers or tuition reimbursements cleanly.',
    },
    {
      question: 'What is the family income limit and scholarship amount for e-Medhabruti in Odisha?',
      answer: 'Under Higher Education Department guidelines, Odisha domicile students meeting >=60% marks and active income rules receive Rs 10,000/yr (UG Merit), Rs 15,000/yr (PG Merit), or Rs 20,000/yr (Technical/Professional courses like BTech, MBBS, MBA, MCA, BPharm, and Nursing).',
    },
    {
      question: 'What is Shahid Madho Singh Haath Kharcha Yojana on OSSP?',
      answer: 'Administered by the ST & SC Development Welfare Department, Shahid Madho Singh Haath Kharcha Yojana gives a Rs 5,000 one-time retention grant upon fresh admission to Class 9 and Class 11 for eligible ST students (family income <= Rs 2.5 Lakh/yr) and generally runs independently alongside standard Pre/Post-Matric scholarships.',
    },
    {
      question: 'Why does Odisha scholarship DBT payment fail even after approval?',
      answer: 'Most DBT credit failures occur because the bank account only has Aadhaar KYC instead of active NPCI Direct Benefit Transfer (DBT) mapping. Submit the NPCI Aadhaar Seeding consent form at your bank branch and ensure your name and DOB match Aadhaar identically.',
    },
    {
      question: 'Can a student apply for both e-Medhabruti and Post-Matric Scholarship together?',
      answer: 'No. Students cannot draw two full state or central maintenance/merit scholarships simultaneously for the same academic program (exception: OJEE TFW is an admission seat category, and Shahid Madho Singh Haath Kharcha functions independently for eligible Class 9/11 ST entrants—confirm active portal rules before applying).',
    },
    {
      question: 'What benefits do construction workers’ children get under Nirman Shramik Kalyan Yojana?',
      answer: 'Children of active registered OB&OCWW construction workers with >=50% attendance receive educational assistance up to Rs 40,000/year in Government technical and professional degrees (BTech, MBBS, MBA, MCA, BCA), plus an extra 20% incentive for girl students.',
    },
    {
      question: 'Who is eligible for Krishi Vidya Nidhi Yojana and Green Passage Scheme in Odisha?',
      answer: 'Krishi Vidya Nidhi supports children of CM-KISAN / KALIA farmer households with >=55% marks in technical/professional/diploma/ITI degrees (up to Rs 1L/yr premier + hostel aid), while Green Passage gives 100% Govt fee waiver or up to Rs 5L non-govt reimbursement to orphan students (guardian income <= Rs 8L).',
    },
    {
      question: 'Who is eligible for Banishree Scholarship on OSSP and what are the monthly rates?',
      answer: 'Under the SSEPD Department, Odisha domicile students with >=40% benchmark disability (valid UDID card, non-income-taxpayer parents) receive Rs 400–Rs 700/month across primary through PG/technical courses plus Reader Allowance (up to Rs 400/mo) and Transport Allowance (Rs 200/mo for >=75% locomotor disability).',
    },
    {
      question: 'How do I fix a reverted or rejected OSSP Odisha scholarship form and who do I contact?',
      answer: 'Do NOT register a duplicate Aadhaar account. Log in under Student Login on scholarship.odisha.gov.in, read the Institute/DWO revert remark under Application History, re-upload corrected Income/Caste/Bank details before the department window closes, or call the toll-free Sanjog Helpline 155335 / 1800-345-6770 (9 AM–5 PM working days) or email scholarshiphed@gmail.com / scholarshipstsc@gmail.com.',
    },
    {
      question: 'What is the difference between OSSP (scholarship.odisha.gov.in) and NSP (scholarships.gov.in)?',
      answer: 'OSSP is Odisha’s State Scholarship Portal for Odisha domicile schemes (e-Medhabruti, Post-Matric SC/ST/OBC, Nirman Shramik, Krishi Vidya Nidhi, Junior Merit), whereas NSP is the Central Government portal for Ministry of Education, AICTE Pragati/Saksham, UGC Ishan Uday, and NMMS schemes.',
    },
  ];

  const topicClusterKeywords = [
    page.primaryKeyword,
    ...page.secondaryKeywords,
    'scholarship odisha gov in',
    'ossp login',
    'know your status ossp',
    'odisha scholarship status check',
    'post matric scholarship freeship card odisha',
    'ossp scholarship last date 2026-27',
    'junior merit scholarship odisha',
    'pathani samanta math talent scholarship',
    'shahid madho singh haath kharcha yojana',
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
    { href: '#deadlines-2027', label: '2026–27 Last Dates' },
    { href: '#login-status', label: 'Login & Status Check' },
    { href: '#eligibility-finder', label: 'Eligibility Checker' },
    { href: '#all-schemes', label: `All ${dataset.schemes.length} OSSP Schemes` },
    { href: '#departments', label: 'Documents & Rules' },
    { href: '#ossp-vs-nsp', label: 'OSSP vs NSP' },
    { href: '#documents-npci', label: 'NPCI DBT Checklist' },
    { href: '#correction-grievance', label: 'Fix Rejected Form & Helpline' },
    { href: '#tfw-colleges', label: 'Colleges & TFW' },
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
              <span className="rounded-full bg-[#f0fdf4] px-2.5 py-1 font-semibold text-[#15803d]">
                Official Odisha State Portal Hub
              </span>
              <span className="num-mono rounded-full bg-[#f1f5f9] px-3 py-1 text-[#0f172a]">
                {dataset.schemes.length} Verified Schemes Mapped
              </span>
              <span className="num-mono rounded-full bg-[#fff3ee] px-3 py-1 font-semibold text-[#c2410c]">
                Session {academicSession} · Updated{' '}
                <time dateTime={lastUpdatedIso}>{lastUpdatedDisplay}</time>
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">{page.h1}</h1>
          </div>

          <ScholarshipLogo id="ossp" name="OSSP Odisha Scholarship Portal" size="lg" priority />
        </div>

        <div className="mt-4 rounded-xl border border-[#ffcab8] bg-[#fff3ee]/70 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.4px] text-[#9a3412]">
            Quick Answer · scholarship.odisha.gov.in ({academicSession})
          </div>
          <p className="mt-1 text-sm leading-relaxed text-[#0f172a]">
            The <strong>Odisha State Scholarship Portal (OSSP)</strong> at{' '}
            <strong>scholarship.odisha.gov.in</strong> processes all Odisha domicile Fresh &amp; Renewal applications—from Class 9–10 Pre-Matric and +2 Junior Merit/Pathani Samanta (active up to <strong>Jan 15, 2027</strong>) to Post-Matric Freeship Card, e-Medhabruti (Rs 10K–20K/yr), Nirman Shramik, Krishi Vidya Nidhi, and Green Passage via Aadhaar OTR &amp; NPCI DBT.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a
            href={dataset.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#c2410c] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#9a3412]"
          >
            Official Portal: scholarship.odisha.gov.in &rarr;
          </a>
          <Link
            href="/tools/odisha-college-fee-scholarship-roi-calculator/"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#f1f5f9] px-4 py-2 text-xs font-semibold text-[#0f172a] transition hover:bg-[#e2e8f0]"
          >
            Calculate Net College Fee &amp; TFW ROI &rarr;
          </Link>
          <Link
            href="/national-scholarship-portal/"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#fff3ee] px-4 py-2 text-xs font-semibold text-[#c2410c] transition hover:bg-[#ffe8de]"
          >
            Central Schemes: National Scholarship Portal (NSP) &rarr;
          </Link>
        </div>

        <nav aria-label="Scholarship page sections" data-hscroll="true" className="chip-scroll mt-4 pb-0.5">
          {tocLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-1.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#ffcab8] hover:bg-[#fff3ee] hover:text-[#c2410c]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </section>

      <section aria-label="Odisha Scholarship Portal highlights" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card-editorial p-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Official Portal &amp; Login</div>
          <div className="mt-1.5 text-sm font-semibold text-[#0f172a]">scholarship.odisha.gov.in (OSSP)</div>
        </div>
        <div className="card-editorial p-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">e-Medhabruti Awards</div>
          <div className="num-mono mt-1.5 text-sm font-semibold text-[#15803d]">Rs 10K–Rs 20K/yr (UG / PG / Tech)</div>
        </div>
        <div className="card-editorial p-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Top Labour / Farmer / ST Aid</div>
          <div className="num-mono mt-1.5 text-sm font-semibold text-[#0f172a]">Up to Rs 40K–Rs 1L/yr · Rs 5K ST Grant</div>
        </div>
        <div className="card-editorial p-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">Mandatory DBT Check</div>
          <div className="mt-1.5 text-sm font-semibold text-[#0f172a]">Aadhaar OTR + NPCI Bank Seeding</div>
        </div>
      </section>

      <OfficialCircularLog
        heading="Official OSSP Circular & Deadline Log"
        entries={getCircularUpdatesForPath('/ossp-odisha-scholarship-portal/')}
        deskRoleLabel="Scholarships & Student Aid Review Desk"
      />

      <section id="deadlines-2027" aria-label="OSSP 2026-27 active deadlines and important dates" className="card-editorial scroll-mt-24 p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              OSSP Odisha Scholarship Last Dates &amp; Active Windows (<span className="num-mono">{academicSession}</span>)
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Department-wise application deadlines on scholarship.odisha.gov.in. Always confirm extended dates under &ldquo;News &amp; Announcements&rdquo; on the official portal.
            </p>
          </div>
          <span className="rounded-full border border-[#bbf7d0] bg-[#f0fdf4] px-2.5 py-0.5 text-xs font-semibold text-[#15803d]">
            Fresh &amp; Renewal Active
          </span>
        </div>

        <div className="table-shell mt-4" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Scholarship Scheme</th>
                <th>Administering Department</th>
                <th>Eligible Classes / Courses</th>
                <th>2026–27 Window / Deadline</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#0f172a]">e-Medhabruti (UG / PG / Technical Merit)</td>
                <td className="text-[#475569]">Higher Education Dept.</td>
                <td className="text-[#475569]">+3 UG, PG, B.Tech, MBBS, MBA, MCA, Nursing (&ge;60%)</td>
                <td className="num-mono font-semibold text-[#c2410c]">Fresh Dec 28, 2026 · Inst. Verify Jan 11, 2027</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Post-Matric (SC/ST/OBC/SEBC/EBC) + Freeship Card</td>
                <td className="text-[#475569]">ST &amp; SC Dev. Welfare Dept.</td>
                <td className="text-[#475569]">+2, +3, Diploma, Technical, PG, PhD</td>
                <td className="num-mono font-semibold text-[#c2410c]">Up to Dec 31, 2026 (Verify Extensions)</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Green Passage &amp; Kalinga Sikhya Sathi (Loan)</td>
                <td className="text-[#475569]">Higher Education Dept.</td>
                <td className="text-[#475569]">Orphan Post-12th Students · Loan Interest Subvention</td>
                <td className="num-mono font-semibold text-[#c2410c]">Up to Dec 31, 2026</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Junior Merit (+2) &amp; Pathani Samanta Math Talent</td>
                <td className="text-[#475569]">School &amp; Mass Education Dept.</td>
                <td className="text-[#475569]">Class 11–12 (+2 Arts/Sc/Com)</td>
                <td className="num-mono font-semibold text-[#15803d]">Extended up to Jan 15, 2027</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Pre-Matric Scholarship (SC / ST / OBC / MBC)</td>
                <td className="text-[#475569]">ST &amp; SC Dev. Welfare Dept.</td>
                <td className="text-[#475569]">Classes 9 &amp; 10</td>
                <td className="num-mono font-semibold text-[#15803d]">Active up to Jan 15, 2027</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Bidesh Sikhyabruti (Foreign Study)</td>
                <td className="text-[#475569]">Higher Education Dept.</td>
                <td className="text-[#475569]">QS-Ranked Foreign PG/PhD</td>
                <td className="num-mono font-semibold text-[#15803d]">Open up to Jan 20, 2027</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Banishree, Nirman Shramik, Krishi Vidya Nidhi &amp; Shahid Madho Singh</td>
                <td className="text-[#475569]">SSEPD / Labour / Agri / ST&amp;SC</td>
                <td className="text-[#475569]">UDID &ge;40%, Labour/Farmer Wards, Class 9/11 ST</td>
                <td className="text-[#475569]">Per Dept Circular on OSSP Home</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="login-status" aria-label="OSSP Odisha Login, Freeship Card and Know Your Status Guide" className="card-editorial scroll-mt-24 p-6">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          OSSP Login, Freeship Card &amp; Know Your Status Guide (<span className="num-mono">{academicSession}</span>)
        </h2>
        <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[#475569]">
          <p>
            <strong className="text-[#0f172a]">OSSP Odisha</strong> (<strong className="text-[#0f172a]">Odisha State Scholarship Portal</strong> at{' '}
            <strong className="text-[#0f172a]">scholarship.odisha.gov.in</strong>) connects students, schools, degree/+2 colleges, and District Welfare Officers on one unified portal. Whether searching for <strong className="text-[#0f172a]">OSSP login</strong>,{' '}
            <strong className="text-[#0f172a]">OSSP Student Login</strong>, <strong className="text-[#0f172a]">Know Your Status</strong>, or{' '}
            <strong className="text-[#0f172a]">Post-Matric Freeship Card</strong>, use the verified portal action table below:
          </p>
        </div>

        <div className="mt-4 table-shell" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>OSSP Portal Feature</th>
                <th>Purpose on scholarship.odisha.gov.in</th>
                <th>Required Input / Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#0f172a]">New Registration / Aadhaar OTR</td>
                <td className="text-[#475569]">Mandatory One Time Registration e-KYC for first-time OSSP applicants</td>
                <td className="text-[#475569]">12-digit Aadhaar Number + Aadhaar Mobile OTP</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">OSSP Student Login (Fresh &amp; Renewal)</td>
                <td className="text-[#475569]">Fill Fresh application or click Renewal; edit saved drafts &amp; upload PDFs</td>
                <td className="text-[#475569]">OSSP User ID / Aadhaar + Password (do not use Institute Login)</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Post-Matric Freeship Card</td>
                <td className="text-[#475569]">Generated by eligible SC/ST/OBC/SEBC Post-Matric students during fresh admission</td>
                <td className="text-[#475569]">Student Login &rarr; Apply Scheme &rarr; Download Freeship Card for College</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Know Your Status (Track Application)</td>
                <td className="text-[#475569]">Live tracking across Institute Verification, DWO Scrutiny &amp; DBT Credit</td>
                <td className="text-[#475569]">Click &ldquo;Know Your Status&rdquo; &rarr; Aadhaar or Application No. + OTP</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Institute &amp; Nodal Officer Verification</td>
                <td className="text-[#475569]">College Nodal Officer confirms SAMS admission &amp; attendance before DWO sanction</td>
                <td className="text-[#475569]">SAMS Barcode / Roll No. + Submitted Application Printout</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <ScholarshipFinderClient schemes={dataset.schemes} />

      <section id="all-schemes" aria-label="All Odisha State Scholarship Portal schemes table" className="space-y-3 scroll-mt-24">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            All <span className="num-mono">{dataset.schemes.length}</span> Odisha State Scholarship Portal Schemes: Eligibility &amp; Amount (<span className="num-mono">{currentYear}</span>)
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Compare school Pre-Matric, +2 Junior Merit &amp; Shahid Madho Singh grants alongside higher-education, labour, farmer, and laptop DBT schemes on OSSP.
          </p>
        </div>

        <div className="table-shell" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Scholarship</th>
                <th>Eligible Students</th>
                <th>Eligibility &amp; Income Cap</th>
                <th>Benefit / Amount</th>
                <th>Application Period</th>
                <th className="text-right">Official Application Link</th>
              </tr>
            </thead>
            <tbody>
              {dataset.schemes.map((s) => (
                <tr key={s.id}>
                  <td className="font-semibold text-[#c2410c]">
                    <a href={`#${s.id}`} className="hover:underline">
                      {s.name}
                    </a>
                    <div className="mt-0.5 text-[11px] font-normal text-[#475569]">{s.department}</div>
                  </td>
                  <td className="text-[#0f172a]">{s.eligibleStudentsSummary || s.levels.join(', ')}</td>
                  <td className="num-mono text-[#475569]">
                    <div>{s.minMarksLabel}</div>
                    <div className="mt-0.5 text-[11px] text-[#64748b]">{s.incomeLimitLabel}</div>
                  </td>
                  <td className="num-mono font-semibold text-[#15803d]">{s.benefitAmount}</td>
                  <td className="num-mono text-xs text-[#475569]">
                    {s.applicationPeriod || 'Per Dept Circular on OSSP'}
                  </td>
                  <td className="whitespace-nowrap text-right">
                    <a
                      href={s.applicationUrl || dataset.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-1 text-xs font-semibold text-[#c2410c] transition hover:bg-[#ffe8de]"
                    >
                      Apply on OSSP &rarr;
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="departments" aria-label="Scheme-by-scheme detailed eligibility and documents" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          Scheme-Wise Eligibility, Exclusions &amp; Document Checklist (<span className="num-mono">{academicSession}</span>)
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
                        {s.benefitAmount}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#c2410c]">{s.department}</div>
                  </div>
                </div>
                <dl className="mt-3 space-y-1.5 text-xs text-[#475569]">
                  <div>
                    <dt className="inline font-semibold text-[#0f172a]">Domicile / Group: </dt>
                    <dd className="inline">{s.domicileRequired}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#0f172a]">Academic / Marks: </dt>
                    <dd className="inline">{s.minMarksLabel}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#0f172a]">Income Rule: </dt>
                    <dd className="num-mono inline">{s.incomeLimitLabel}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#0f172a]">Exclusions: </dt>
                    <dd className="inline">{s.exclusions}</dd>
                  </div>
                </dl>
              </div>
              <div className="mt-3 border-t border-[#e2e8f0] pt-3">
                <div className="text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                  Required Documents
                </div>
                <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-xs text-[#475569]">
                  {s.requiredDocuments.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="ossp-vs-nsp" aria-label="OSSP Odisha vs National Scholarship Portal and KSSY Loan Support" className="card-editorial scroll-mt-24 p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              OSSP Odisha vs NSP &amp; Kalinga Sikhya Sathi Loan Interest Subvention
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Know when to apply on scholarship.odisha.gov.in vs Central scholarships.gov.in, and how TFW / KSSY education loans interact.
            </p>
          </div>
          <Link href="/national-scholarship-portal/" className="text-xs font-semibold text-[#c2410c] hover:underline">
            Open Full NSP India Guide &rarr;
          </Link>
        </div>

        <div className="table-shell mt-4" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Factor</th>
                <th>OSSP (scholarship.odisha.gov.in)</th>
                <th>NSP (scholarships.gov.in)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#0f172a]">Authority</td>
                <td className="text-[#475569]">Government of Odisha (State Departments)</td>
                <td className="text-[#475569]">Government of India (Central Ministries, AICTE, UGC)</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Flagship Schemes</td>
                <td className="text-[#475569]">e-Medhabruti, Post-Matric SC/ST/OBC, Junior Merit, Nirman Shramik, Krishi Vidya Nidhi, Shahid Madho Singh</td>
                <td className="text-[#475569]">PM-USP Central Sector (CSSS), AICTE Pragati/Saksham/Swanath, NMMS, PM-YASASVI</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Registration Key</td>
                <td className="text-[#475569]">Aadhaar Number + Mobile OTP OTR on OSSP</td>
                <td className="text-[#475569]">14-Digit OTR + UIDAI AadhaarFaceRD FaceAuth</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Concurrent Rules &amp; Loans</td>
                <td className="text-[#475569]">Cannot draw 2 full merit/post-matric stipends simultaneously; OJEE 5% TFW seat &amp; Kalinga Sikhya Sathi (1% interest subvention) cover admission/loan relief separately.</td>
                <td className="text-[#475569]">Tracked centrally via PFMS; choose the higher-value eligible scheme before locking.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="apply-status" aria-label="How to register, apply and track application status" className="card-editorial scroll-mt-24 p-6">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          How to Register, Apply &amp; Check Application Status on scholarship.odisha.gov.in (<span className="num-mono">{currentYear}</span>)
        </h2>
        <p className="mt-1 text-sm text-[#475569]">
          Follow this verified 6-step workflow for fresh applications, annual renewals, and Know Your Status verification.
        </p>
        <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {dataset.applicationSteps.map((step) => (
            <li key={step.step} className="rounded-xl border border-[#f1f5f9] bg-[#f8fafc] p-4">
              <div className="num-mono text-xs font-semibold uppercase text-[#c2410c]">Step {step.step}</div>
              <div className="mt-0.5 text-sm font-semibold text-[#0f172a]">{step.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="documents-npci" aria-label="Mandatory documents and NPCI Aadhaar seeding" className="card-editorial scroll-mt-24 bg-[#f8fafc] p-6">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          Mandatory Aadhaar + NPCI DBT Bank Seeding Checklist
        </h2>
        <p className="mt-1 text-sm text-[#475569]">
          Verify these 4 compliance points before submitting your application to prevent DBT payment failure.
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#475569]">
          {dataset.npciChecklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section id="correction-grievance" aria-label="Rejected Application Correction and Official Helplines" className="card-editorial scroll-mt-24 space-y-4 p-6">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            How to Fix Rejected / Reverted OSSP Applications &amp; Official Helplines (<span className="num-mono">{academicSession}</span>)
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Never create a second Aadhaar registration if a form is reverted or rejected—use Student Login edit-and-resubmit or contact the department helpdesk below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
            <h3 className="text-sm font-semibold text-[#0f172a]">Common Rejection Reasons &amp; Correction Workflow</h3>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#475569]">
              <li>
                <strong className="text-[#0f172a]">Reverted by Institute / DWO:</strong> Open Student Login &rarr; Track Status &rarr; inspect rejection remark (blurry e-District Income/Residence scan or wrong fee receipt) &rarr; upload clear PDF &amp; re-submit before validation closes.
              </li>
              <li>
                <strong className="text-[#0f172a]">Institute Verification Pending:</strong> Submit signed hardcopy printout + SAMS/OJEE allotment proof to your college Nodal Officer prior to the institutional cutoff date (e.g., Jan 11 for e-Medhabruti Fresh).
              </li>
              <li>
                <strong className="text-[#0f172a]">DBT / PFMS Bank Failure:</strong> Aadhaar KYC alone fails PFMS disbursement—submit NPCI Aadhaar Seeding Form at your bank branch so your account appears active in the NPCI mapper.
              </li>
              <li>
                <strong className="text-[#0f172a]">Aadhaar Already Registered:</strong> Use &ldquo;Forgot Password / Recover OTR&rdquo; or request institute/officer reset instead of attempting duplicate registration.
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#ffcab8] bg-[#fff3ee]/50 p-4">
            <h3 className="text-sm font-semibold text-[#0f172a]">Official OSSP Toll-Free Helpline &amp; Department Desks</h3>
            <dl className="mt-2.5 space-y-2 text-xs text-[#475569]">
              <div>
                <dt className="font-semibold text-[#0f172a]">Sanjog Unified Toll-Free Helpline (OSSP)</dt>
                <dd className="num-mono mt-0.5 font-semibold text-[#c2410c]">155335 / 1800-345-6770 (Govt Working Days, 9:00 AM – 5:00 PM)</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0f172a]">Higher Education Dept. (e-Medhabruti / Green Passage / Laptop DBT)</dt>
                <dd className="num-mono mt-0.5">0674-2396500, 0674-2391126 / 27 / 28 · <span className="font-medium text-[#0f172a]">scholarshiphed@gmail.com</span></dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0f172a]">ST &amp; SC Dev., Minorities &amp; OBC Welfare Dept. (Post/Pre-Matric)</dt>
                <dd className="num-mono mt-0.5 font-medium text-[#0f172a]">scholarshipstsc@gmail.com</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0f172a]">Official Portal Grievance &amp; Circulars</dt>
                <dd className="mt-0.5">
                  <a href={dataset.officialPortalUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#c2410c] hover:underline">
                    scholarship.odisha.gov.in
                  </a>{' '}
                  (Check News &amp; Announcements + Know Your Officer contact list)
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section id="tfw-colleges" aria-label="Odisha colleges and TFW ROI filter" className="space-y-4 scroll-mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              Top Odisha Colleges Eligible for OSSP Scholarships &amp; 5% OJEE TFW Seats
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Explore government universities, engineering, medical, diploma, and SAMS +3 autonomous institutions participating in OSSP &amp; TFW.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <Link href="/ojee-counselling-odisha/" className="text-[#c2410c] hover:underline">
              OJEE TFW Guide &rarr;
            </Link>
            <Link href="/btech-colleges-odisha/" className="text-[#c2410c] hover:underline">
              Odisha B.Tech Colleges &rarr;
            </Link>
            <Link href="/polytechnic-colleges-in-odisha/" className="text-[#c2410c] hover:underline">
              Polytechnic Colleges &rarr;
            </Link>
            <Link href="/sams-odisha-plus-3-admission/" className="text-[#c2410c] hover:underline">
              SAMS +3 Colleges &rarr;
            </Link>
          </div>
        </div>

        <DirectoryClient colleges={colleges} heading="Filter Odisha Colleges for Scholarship & Net Fee Planning" />
      </section>

      <section id="faqs" aria-label="Frequently Asked Questions" className="space-y-3 scroll-mt-24">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          OSSP Odisha Scholarship Frequently Asked Questions (<span className="num-mono">{currentYear}</span>)
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="card-editorial p-5">
              <h3 className="text-sm font-semibold text-[#0f172a]">{faq.question}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {relatedPages.length > 0 && (
        <section aria-label="Related Odisha directories">
          <h2 className="mb-3 text-lg font-semibold tracking-[-0.2px] text-[#0f172a]">Explore Related Low-Fee &amp; Counselling Directories</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {relatedPages.map((rp) => (
              <Link
                key={rp.slug}
                href={`/${rp.slug}/`}
                className="card-editorial-hover flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-[#c2410c]"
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
