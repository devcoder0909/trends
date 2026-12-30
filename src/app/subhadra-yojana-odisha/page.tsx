import Link from 'next/link';
import type { Metadata } from 'next';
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
import { SubhadraEligibilityChecker } from '@/components/SubhadraEligibilityChecker';
import {
  ArrowRightIcon,
  AwardIcon,
  CheckCircleIcon,
  ExternalLinkIcon,
  FileCheckIcon,
  ShieldCheckIcon,
  WalletIcon,
} from '@/components/Icons';

export function generateMetadata(): Metadata {
  return buildNextMetadata({
    titleCandidates: [
      'Subhadra Yojana Odisha 2027: Apply Online & Status Check',
      'Subhadra Yojana Odisha 2027: Eligibility & Status',
    ],
    description:
      'Subhadra Yojana Odisha 2027 (subhadra.odisha.gov.in): check apply online steps, eligibility rules, status check, list check & ₹5,000 installment dates.',
    pathname: '/subhadra-yojana-odisha/',
    noindex: true,
    type: 'article',
    image: '/images/schemes/subhadra-yojana-banner.webp',
    imageWidth: 1280,
    imageHeight: 549,
    imageAlt:
      'Subhadra Yojana Odisha 2027 status check, beneficiary list, ₹50,000 DBT installments and e-KYC guide',
  });
}

const INSTALLMENT_SCHEDULE = [
  {
    no: '1st Installment',
    date: 'September 2024',
    occasion: 'Scheme Launch (Initial Phase DBT)',
    amount: '₹5,000',
    status: 'Released',
  },
  {
    no: '2nd Installment',
    date: 'March 2025',
    occasion: "International Women's Day",
    amount: '₹5,000',
    status: 'Released',
  },
  {
    no: '3rd Installment',
    date: '9 August 2025',
    occasion: 'Raksha Bandhan (Rakhi Purnima)',
    amount: '₹5,000',
    status: 'Released',
  },
  {
    no: '4th Installment',
    date: '8 March 2026',
    occasion: "International Women's Day",
    amount: '₹5,000',
    status: 'Released',
  },
  {
    no: '5th Installment',
    date: '28 August 2026',
    occasion: 'Raksha Bandhan (Rakhi Purnima)',
    amount: '₹5,000',
    status: 'Released',
  },
  {
    no: '6th Installment',
    date: 'Expected 8 March 2027',
    occasion: "International Women's Day (confirm on portal)",
    amount: '₹5,000',
    status: 'Upcoming',
  },
];

const QUICK_NAV = [
  { label: 'Overview', href: '#overview' },
  { label: 'Installment Dates', href: '#installment-dates' },
  { label: 'Eligibility Checker', href: '#eligibility-checker' },
  { label: 'Status Check', href: '#status-check' },
  { label: 'Beneficiary List', href: '#beneficiary-list' },
  { label: 'Rejection Reasons', href: '#rejection-reasons' },
  { label: 'e-KYC & NPCI Fix', href: '#ekyc-npci-fix' },
  { label: 'Grievance & Opt-Out', href: '#grievance-optout' },
  { label: 'Age 60 & Schemes', href: '#scheme-rules' },
  { label: 'Documents & Apply', href: '#documents-apply' },
  { label: 'Subhadra Card', href: '#subhadra-card' },
  { label: 'Odia Guide', href: '#odia-guide' },
  { label: 'Official & Safety', href: '#official-safety' },
  { label: 'Compare Schemes', href: '#state-comparison' },
  { label: 'FAQs', href: '#faqs' },
];

const REJECTION_REASONS = [
  {
    code: 'Age Outside 21 to <60 Years',
    cause: 'Applicant’s Date of Birth on Aadhaar is below 21 years or 60 years and above on the cutoff date.',
    fix: 'Verify Aadhaar DOB. Beneficiaries crossing 60 transition to MBPY/NSAP old-age pensions instead.',
  },
  {
    code: 'NPCI / DBT Disabled or Failed',
    cause: 'Bank account is dormant, unseeded with Aadhaar, or NPCI mapper points to an inactive/old bank. A ₹1 test transaction may fail.',
    fix: 'Visit your bank branch with Aadhaar & passbook, submit the Aadhaar Seeding / DBT Consent Form, and activate NPCI mapping.',
  },
  {
    code: 'Joint Bank Account Listed',
    cause: 'DBT transfers under Subhadra Yojana are strictly permitted only into single-holder bank accounts.',
    fix: 'Open or switch to an active single-holder savings account in the applicant’s own name and enable DBT.',
  },
  {
    code: 'e-KYC / FaceAuth Pending',
    cause: 'Aadhaar e-KYC was never completed, or Face Authentication failed due to lighting/mismatch issues.',
    fix: 'Retry via the official SUBHADRA app (with AadhaarFaceRD) or complete biometric e-KYC at a Mo Seba Kendra / CSC.',
  },
  {
    code: 'Four-Wheeler Ownership Flag',
    cause: 'Cross-verification with the Transport Department (VAHAN) database shows a registered four-wheeler in the household.',
    fix: 'If flagged erroneously (e.g., vehicle already sold or unrelated person), file an online/offline grievance with RC/transfer proof.',
  },
  {
    code: 'Govt / PSU Job or Tax Payer',
    cause: 'Records indicate regular government/PSU employment, pensioner status, or active income-tax filing.',
    fix: 'Ineligible applicants should use the Opt-Out option. Genuine errors can be appealed at the Block/CDPO office.',
  },
  {
    code: 'Other Cash Scheme ≥ ₹1,500/mo',
    cause: 'Applicant draws ₹1,500/month or more (₹18,000+/year) from another State or Central pension/scholarship.',
    fix: 'Cross-check active benefit amounts. If total recurring aid is below ₹1,500/mo, raise a grievance with passbook proof.',
  },
];

const ODISHA_DISTRICTS_SAMPLE = [
  'Angul', 'Balangir', 'Balasore', 'Bargarh', 'Bhadrak', 'Boudh',
  'Cuttack', 'Deogarh', 'Dhenkanal', 'Gajapati', 'Ganjam', 'Jagatsinghpur',
  'Jajpur', 'Jharsuguda', 'Kalahandi', 'Kandhamal', 'Kendrapara', 'Kendujhar',
  'Khordha (Bhubaneswar)', 'Koraput', 'Malkangiri', 'Mayurbhanj', 'Nabarangpur', 'Nayagarh',
  'Nuapada', 'Puri', 'Rayagada', 'Sambalpur', 'Subarnapur', 'Sundargarh (Rourkela)',
];

const FAQS: FaqItem[] = [
  {
    question: 'What is the official website and helpline number for Subhadra Yojana Odisha?',
    answer:
      'The official Subhadra Yojana portal is https://subhadra.odisha.gov.in, run by the Women and Child Development Department, Government of Odisha. For status queries, grievances, or payment issues, call the toll-free Subhadra helpline 14678.',
  },
  {
    question: 'How much money do beneficiaries receive under Subhadra Yojana over 5 years?',
    answer:
      'Eligible women receive a total of ₹50,000 over five years (2024–25 to 2028–29). The government disburses ₹10,000 every year in two equal ₹5,000 installments through Direct Benefit Transfer (DBT) into a single-holder, Aadhaar-seeded bank account.',
  },
  {
    question: 'When will the Subhadra Yojana 6th installment be released in 2027?',
    answer:
      'Following the established biannual payout cycle—after the 4th installment (8 March 2026) and 5th installment (28 August 2026)—the 6th installment of ₹5,000 is expected around International Women’s Day (8 March 2027). Confirm exact release notices on subhadra.odisha.gov.in.',
  },
  {
    question: 'How do I check my Subhadra Yojana application status and payment history online?',
    answer:
      'Open subhadra.odisha.gov.in, click "Application Status" (ଆବେଦନ ସ୍ଥିତି), enter your Aadhaar number or Application Reference Number with captcha, verify via Aadhaar-linked mobile OTP, and review approval status, e-KYC completion, and installment credit remarks.',
  },
  {
    question: 'How can I download the Subhadra Yojana Beneficiary List or Rejected List PDF?',
    answer:
      'Visit subhadra.odisha.gov.in and open "Beneficiary List" (ଲାଭାର୍ଥୀ ତାଲିକା) or the Bank Activation / NPCI Rejected List section. Select your District, Block or ULB, and Gram Panchayat or Ward to download the area-wise PDF list.',
  },
  {
    question: 'What is the age limit and income limit for Subhadra Yojana eligibility?',
    answer:
      'Women permanent residents of Odisha aged 21 years or older and strictly below 60 years (per Aadhaar DOB) qualify. The family should hold an NFSA or SFSS ration card; otherwise, total annual family income must not exceed ₹2,50,000.',
  },
  {
    question: 'Why is my Subhadra Yojana ₹5,000 payment pending or showing NPCI/DBT rejected?',
    answer:
      'Payments fail most often when the bank account is joint, dormant, or not mapped with NPCI for Direct Benefit Transfer (DBT). Visit your bank branch with Aadhaar and passbook, submit the Aadhaar Seeding / DBT Consent Form, and request active NPCI DBT mapping.',
  },
  {
    question: 'How do I complete Subhadra Yojana e-KYC if my dashboard shows Pending?',
    answer:
      'You can complete Face Authentication e-KYC through the official Subhadra mobile app or visit your nearest Mo Seba Kendra (CSC), Jan Seva Kendra, or Anganwadi Centre with your original Aadhaar card for biometric or face verification.',
  },
  {
    question: 'What is the Subhadra Card and the ₹500 digital transaction incentive?',
    answer:
      'The Subhadra Card is an ATM-cum-debit card linked to the beneficiary’s DBT-enabled account. To reward cashless usage, the top 100 women in each Gram Panchayat or Urban Local Body recording the highest digital transactions in a financial year receive an extra ₹500 incentive.',
  },
  {
    question: 'What is the ₹1 test transaction in Subhadra Yojana?',
    answer:
      'Before releasing ₹5,000 installments, banks or the portal may send a ₹1 micro-transaction over NPCI rails to verify that your single-holder bank account is active, Aadhaar-seeded, and DBT-enabled. If it fails, update NPCI mapping at your bank branch.',
  },
  {
    question: 'What happens when a Subhadra Yojana beneficiary turns 60 years old?',
    answer:
      'Because the eligibility cap is strictly below 60 years, women crossing age 60 during the 5-year scheme cycle are phased out of further Subhadra installments and can apply to transition into old-age pension schemes such as Madhu Babu Pension Yojana (MBPY) or NSAP.',
  },
  {
    question: 'How do I complete Subhadra Yojana e-KYC using the mobile app?',
    answer:
      'Install the official SUBHADRA app and the UIDAI AadhaarFaceRD app from the Google Play Store. Log in with your registered mobile number, choose Aadhaar Face Authentication, stand in bright light against a plain background, and complete the blink scan. Alternatively, visit a Mo Seba Kendra (CSC) for biometric e-KYC.',
  },
  {
    question: 'How do I file a grievance if my Subhadra Yojana application was wrongly rejected?',
    answer:
      'Open the Grievance section on subhadra.odisha.gov.in, enter your Application ID and issue details, attach supporting documents (Aadhaar, passbook, or vehicle/income proof), and save the Grievance Reference Number. You can also submit a written complaint at your local Block Office, CDPO Office, or Anganwadi Centre.',
  },
  {
    question: 'Can ineligible applicants voluntarily opt out of Subhadra Yojana?',
    answer:
      'Yes. Women who realize they fall under excluded categories (such as income-tax payers or regular government employees) can use the Opt-Out / Voluntary Surrender option on subhadra.odisha.gov.in to withdraw their name and avoid future recovery notices.',
  },
  {
    question: 'Can Mamata Yojana beneficiaries also receive Subhadra Yojana benefits?',
    answer:
      'Mamata Yojana is a conditional maternity benefit scheme for pregnant and lactating mothers. Receiving Mamata does not automatically disqualify a woman from Subhadra Yojana unless she crosses the ₹2,50,000 income cap, works in a regular govt/PSU job, or draws ₹1,500+/month in recurring govt pension/aid.',
  },
  {
    question: 'Is there any fee or agent charge to apply for Subhadra Yojana?',
    answer:
      'No. Physical Subhadra Yojana application forms are completely free of cost at Anganwadi Centres, Block Offices, Mo Seba Kendras, and Jan Seva Kendras. Do not pay middlemen or share OTPs with unofficial websites.',
  },
  {
    question: 'Can college students receiving OSSP or NSP scholarships also apply for Subhadra Yojana?',
    answer:
      'If a woman receives ₹1,500 per month or more (₹18,000+ per year) from any State or Central Government scheme, pension, or scholarship, she is excluded under Subhadra guidelines. Students drawing smaller grants should verify eligibility on subhadra.odisha.gov.in or helpline 14678.',
  },
];

export default function SubhadraYojanaOdishaPage() {
  const { academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const canonical = buildCanonical('/subhadra-yojana-odisha/');

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Government Schemes', url: buildCanonical('/schemes/') },
    { name: 'Subhadra Yojana Odisha', url: canonical },
  ];

  const h1 = `Subhadra Yojana Odisha 2027: Eligibility, Apply Online & Status Check`;
  const description =
    'Subhadra Yojana Odisha 2027 (subhadra.odisha.gov.in): complete guide to apply online, eligibility rules, status check, beneficiary & NPCI rejected list PDF, ₹50,000 installment calendar, e-KYC fixes & helpline 14678.';

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      `Subhadra Yojana Odisha Installment Schedule (${academicSession})`,
      `${canonical}#installment-dates`,
      INSTALLMENT_SCHEDULE.map((row) => ({
        name: `${row.no} — ${row.amount} (${row.date})`,
        url: `${canonical}#installment-dates`,
      })),
    ),
    buildArticleSchema({
      headline: h1,
      description,
      canonicalUrl: canonical,
      dateModified: lastUpdatedIso,
      publisherName: SITE_NAME,
      siteUrl: SITE_URL,
      keywords: [
        'subhadra yojana',
        'subhadra yojana odisha',
        'subhadra odisha gov in',
        'subhadra yojana status check',
        'subhadra yojana beneficiary list',
        'subhadra yojana rejected list',
        'subhadra yojana ekyc',
        'subhadra yojana npci dbt',
        'subhadra yojana 6th installment date 2027',
        'subhadra yojana 5th kist',
        'subhadra yojana 6th kist',
        'subhadra yojana 1 rupee test transaction',
        'subhadra yojana grievance online',
        'subhadra yojana opt out',
        'subhadra yojana app face authentication',
        'subhadra yojana helpline 14678',
        'ସୁଭଦ୍ରା ଯୋଜନା',
        'ସୁଭଦ୍ରା ଯୋଜନା ତାଲିକା',
        'ସୁଭଦ୍ରା ଯୋଜନା ଷ୍ଟାଟସ୍',
      ],
      aboutName: 'Subhadra Yojana Odisha',
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'GovernmentService',
      name: 'Subhadra Yojana Odisha',
      alternateName: 'ସୁଭଦ୍ରା ଯୋଜନା',
      serviceType: 'Women Financial Assistance Direct Benefit Transfer (DBT) Scheme',
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Odisha, India',
      },
      provider: {
        '@type': 'GovernmentOrganization',
        name: 'Women and Child Development Department, Government of Odisha',
        url: 'https://subhadra.odisha.gov.in',
      },
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: 'https://subhadra.odisha.gov.in',
        servicePhone: {
          '@type': 'ContactPoint',
          telephone: '14678',
          contactType: 'customer support',
          areaServed: 'IN-OR',
          availableLanguage: ['Odia', 'English', 'Hindi'],
        },
      },
      termsOfService: 'https://subhadra.odisha.gov.in',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to Check Subhadra Yojana Odisha Application Status Online',
      description:
        'Step-by-step guide to check Subhadra Yojana application approval, e-KYC completion, and ₹5,000 DBT installment status on subhadra.odisha.gov.in.',
      totalTime: 'PT2M',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Open the official portal',
          text: 'Visit https://subhadra.odisha.gov.in in your mobile or desktop browser.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Select Application Status',
          text: 'Click "Application Status" (ଆବେଦନ ସ୍ଥିତି) on the homepage menu.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Enter Aadhaar or Application ID',
          text: 'Enter your 12-digit Aadhaar Number or Application Reference Number and solve the captcha code.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Verify via OTP',
          text: 'Click "Send OTP" and enter the one-time password sent to your Aadhaar-linked mobile number.',
        },
        {
          '@type': 'HowToStep',
          position: 5,
          name: 'Review approval and DBT remarks',
          text: 'Check whether your application is Approved, Pending, or Rejected along with e-KYC status and ₹5,000 installment transfer remarks.',
        },
      ],
    },
    buildFaqSchema(FAQS),
  ];

  return (
    <div className="space-y-6 rounded-3xl bg-[#fffbf5] p-2 sm:p-4">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      {/* Subhadra Theme Decorative Temple-Weave Accent Ribbon */}
      <div
        aria-hidden="true"
        className="h-2 w-full rounded-full bg-gradient-to-r from-[#7c2d12] via-[#f59e0b] to-[#9a3412]"
      />

      {/* Hero Section — Warm Saffron, Cream & Deep Odisha Maroon */}
      <section
        id="overview"
        className="relative scroll-mt-24 overflow-hidden rounded-2xl border-2 border-[#fdba74] bg-gradient-to-br from-[#fff7ed] via-[#ffedd5] to-[#fef3c7] p-5 shadow-[0_8px_28px_rgba(124,45,18,0.10)] sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#f59e0b]/20 blur-2xl"
        />
        <div className="relative space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-[#7c2d12] px-3 py-1 text-[#fef3c7]">
              ସୁଭଦ୍ରା ଯୋଜନା · Government of Odisha
            </span>
            <span className="rounded-full border border-[#f59e0b] bg-white/90 px-3 py-1 text-[#9a3412]">
              ₹50,000 / 5 Years · ₹5,000 × 2 Yearly
            </span>
            <span className="num-mono rounded-full border border-[#fed7aa] bg-white/90 px-3 py-1 text-[#78350f]">
              Updated {lastUpdatedDisplay}
            </span>
          </div>

          <div className="flex items-start gap-3.5 sm:gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/schemes/subhadra-yojana-logo.png"
              alt="Subhadra Yojana Odisha emblem"
              width={64}
              height={64}
              fetchPriority="high"
              decoding="async"
              className="h-14 w-14 shrink-0 rounded-full border-2 border-[#f59e0b] bg-white object-cover p-0.5 shadow-xs sm:h-16 sm:w-16"
            />
            <h1 className="max-w-4xl text-2xl font-bold leading-tight tracking-[-0.5px] text-[#431407] sm:text-4xl">
              {h1}
            </h1>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-[#fdba74] bg-white shadow-sm">
            <img
              src="/images/schemes/subhadra-yojana-banner.webp"
              alt="Subhadra Yojana Odisha 2027 status check, beneficiary list, ₹50,000 DBT installments and e-KYC guide"
              width={1280}
              height={549}
              fetchPriority="high"
              decoding="async"
              className="h-auto w-full object-cover"
            />
          </figure>

          <p className="max-w-3xl text-sm leading-relaxed text-[#7c2d12] sm:text-base">
            <strong>Subhadra Yojana Odisha</strong> is the state’s flagship women’s welfare scheme run by the{' '}
            <strong>Women and Child Development Department</strong>. Eligible women aged{' '}
            <strong>21 to under 60 years</strong> receive <strong>₹50,000 over five years</strong> in two{' '}
            <strong>₹5,000 DBT installments</strong> every year via{' '}
            <a
              href="https://subhadra.odisha.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline decoration-[#f59e0b] underline-offset-2 hover:text-[#431407]"
            >
              subhadra.odisha.gov.in
            </a>
            .
          </p>
          <p className="max-w-3xl text-xs leading-relaxed text-[#78350f] sm:text-sm">
            Explore more verified welfare guides on our{' '}
            <Link href="/schemes/" className="font-semibold text-[#9a3412] underline hover:text-[#431407]">
              Government Schemes Hub
            </Link>
            , including{' '}
            <Link href="/cm-kisan-odisha/" className="font-semibold text-[#9a3412] underline hover:text-[#431407]">
              CM-KISAN Odisha
            </Link>
            , or compare student grants on{' '}
            <Link href="/ossp-odisha-scholarship-portal/" className="font-semibold text-[#9a3412] underline hover:text-[#431407]">
              OSSP Odisha
            </Link>
            .
          </p>

          {/* Primary Action Strip */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href="https://subhadra.odisha.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#7c2d12] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#9a3412] sm:text-sm"
            >
              <span>Open subhadra.odisha.gov.in</span>
              <ExternalLinkIcon className="h-4 w-4" />
            </a>
            <a
              href="#eligibility-checker"
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#b45309] bg-white px-4 py-2.5 text-xs font-bold text-[#7c2d12] transition hover:bg-[#ffedd5] sm:text-sm"
            >
              <ShieldCheckIcon className="h-4 w-4 text-[#b45309]" />
              <span>Check Eligibility</span>
            </a>
            <a
              href="#status-check"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#fdba74] bg-white/90 px-4 py-2.5 text-xs font-semibold text-[#7c2d12] transition hover:bg-white sm:text-sm"
            >
              <span>Status Check (ଆବେଦନ ସ୍ଥିତି)</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href="#ekyc-npci-fix"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#fdba74] bg-white/90 px-4 py-2.5 text-xs font-semibold text-[#7c2d12] transition hover:bg-white sm:text-sm"
            >
              <span>Fix e-KYC / NPCI DBT</span>
            </a>
          </div>

          {/* 4 Metric Highlights */}
          <div className="grid grid-cols-2 gap-3 pt-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#fdba74] bg-white/95 p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#9a3412]">Total Benefit</div>
              <div className="num-mono mt-1 text-xl font-bold text-[#431407]">₹50,000</div>
              <div className="text-[11px] text-[#78350f]">₹10,000/yr × 5 years</div>
            </div>
            <div className="rounded-xl border border-[#fdba74] bg-white/95 p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#9a3412]">Age Eligibility</div>
              <div className="num-mono mt-1 text-xl font-bold text-[#431407]">21–&lt;60 Yrs</div>
              <div className="text-[11px] text-[#78350f]">Per Aadhaar Card DOB</div>
            </div>
            <div className="rounded-xl border border-[#fdba74] bg-white/95 p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#9a3412]">Next Payout</div>
              <div className="num-mono mt-1 text-xl font-bold text-[#15803d]">Mar 2027*</div>
              <div className="text-[11px] text-[#78350f]">6th Installment (₹5,000)</div>
            </div>
            <div className="rounded-xl border border-[#fdba74] bg-white/95 p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#9a3412]">Toll-Free Helpline</div>
              <div className="num-mono mt-1 text-xl font-bold text-[#7c2d12]">14678</div>
              <div className="text-[11px] text-[#78350f]">Official Grievance Desk</div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Sub-Nav */}
      <nav
        aria-label="Subhadra Yojana page sections"
        className="sticky top-14 z-20 rounded-xl border border-[#fed7aa] bg-[#fffaf3]/95 p-2 shadow-xs backdrop-blur"
      >
        <div data-hscroll="true" className="chip-scroll flex items-center gap-1.5">
          {QUICK_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex shrink-0 items-center rounded-lg px-3 py-1.5 text-xs font-semibold text-[#7c2d12] transition hover:bg-[#ffedd5] hover:text-[#431407]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Answer-First Featured Snippet / AI Overview Callout */}
      <section
        aria-label="Direct answer summary"
        className="rounded-2xl border-l-4 border-[#9a3412] bg-[#fff7ed] p-4 shadow-xs sm:p-5"
      >
        <div className="text-xs font-bold uppercase tracking-wide text-[#9a3412]">
          Direct Answer · Key Update ({academicSession})
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[#431407]">
          Under <strong>Subhadra Yojana Odisha</strong>, eligible women aged <strong>21 to under 60 years</strong> receive{' '}
          <strong>₹50,000 over five years</strong> (₹5,000 twice annually via DBT). After the 5th installment released on{' '}
          <strong>28 August 2026</strong>, the <strong>6th installment (₹5,000)</strong> is expected around{' '}
          <strong>8 March 2027</strong>. Check status, beneficiary PDFs, grievances, or opt-out solely on{' '}
          <strong>subhadra.odisha.gov.in</strong> or call toll-free <strong>14678</strong>.
        </p>
      </section>

      {/* Quick Facts SSR HTML Table */}
      <section className="overflow-hidden rounded-2xl border border-[#fed7aa] bg-white shadow-xs">
        <div className="border-b border-[#ffedd5] bg-[#fff7ed] px-5 py-3.5">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#431407]">
            <AwardIcon className="h-5 w-5 text-[#b45309]" />
            <span>Subhadra Yojana Odisha: Quick Facts at a Glance</span>
          </h2>
        </div>
        <div className="table-shell border-0 rounded-none" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Particulars</th>
                <th>Official Verified Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#431407]">Scheme Name</td>
                <td>Subhadra Yojana (ସୁଭଦ୍ରା ଯୋଜନା), Government of Odisha</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Administering Department</td>
                <td>Women and Child Development Department, Odisha</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Official Website</td>
                <td>
                  <a
                    href="https://subhadra.odisha.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#9a3412] hover:underline"
                  >
                    subhadra.odisha.gov.in
                  </a>
                </td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Toll-Free Helpline</td>
                <td className="num-mono font-bold text-[#7c2d12]">14678</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Financial Assistance</td>
                <td>₹50,000 total over 5 years (2024–25 to 2028–29) — ₹5,000 twice annually via DBT</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Target Beneficiaries</td>
                <td>Women permanent residents of Odisha aged 21 to below 60 years</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Economic Criterion</td>
                <td>NFSA / SFSS ration card holder, OR annual family income ≤ ₹2,50,000</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Digital Incentive</td>
                <td>₹500 extra/yr for top 100 women per GP/ULB using Subhadra Card digital transactions</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Application Fee</td>
                <td>₹0 — forms are free at Anganwadi Centres, Block Offices, Mo Seba Kendras &amp; Jan Seva Kendras</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Mobile App &amp; e-KYC</td>
                <td>Official SUBHADRA app + UIDAI AadhaarFaceRD (Face Authentication) or CSC biometric e-KYC</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Common Rejection Reasons Table */}
      <section
        id="rejection-reasons"
        className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#fed7aa] bg-white shadow-xs"
      >
        <div className="border-b border-[#ffedd5] bg-[#fff7ed] px-5 py-4">
          <h2 className="text-lg font-bold text-[#431407] sm:text-xl">
            Subhadra Yojana Rejected List: Common Reasons &amp; Exact Fixes
          </h2>
          <p className="mt-1 text-xs text-[#78350f] sm:text-sm">
            If your application status displays <em>Pending</em>, <em>Rejected</em>, or <em>NPCI Failed</em>, match the reason below to clear the block before the next ₹5,000 installment.
          </p>
        </div>
        <div className="table-shell border-0 rounded-none" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Flag / Rejection Reason</th>
                <th>Why It Happens</th>
                <th>Recommended Fix</th>
              </tr>
            </thead>
            <tbody>
              {REJECTION_REASONS.map((item) => (
                <tr key={item.code}>
                  <td className="font-semibold text-[#9a3412]">{item.code}</td>
                  <td className="text-[#475569]">{item.cause}</td>
                  <td className="text-[#14532d]">{item.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Installment Timeline Table */}
      <section
        id="installment-dates"
        className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#fed7aa] bg-white shadow-xs"
      >
        <div className="border-b border-[#ffedd5] bg-[#fff7ed] px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#431407] sm:text-xl">
            <WalletIcon className="h-5 w-5 text-[#b45309]" />
            <span>Subhadra Yojana Installment Schedule (1st to 6th Payout)</span>
          </h2>
          <p className="mt-1 text-xs text-[#78350f] sm:text-sm">
            Payouts follow Odisha’s biannual cultural calendar around Raksha Bandhan (Rakhi Purnima) and International Women’s Day.
          </p>
        </div>
        <div className="table-shell border-0 rounded-none" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Installment</th>
                <th>Release Date</th>
                <th>Occasion / Phase</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {INSTALLMENT_SCHEDULE.map((row) => (
                <tr key={row.no}>
                  <td className="font-semibold text-[#431407]">{row.no}</td>
                  <td className="num-mono text-[#475569]">{row.date}</td>
                  <td className="text-[#475569]">{row.occasion}</td>
                  <td className="num-mono font-bold text-[#15803d]">{row.amount}</td>
                  <td>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        row.status === 'Released'
                          ? 'bg-[#dcfce7] text-[#166534]'
                          : 'bg-[#fef3c7] text-[#92400e]'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Eligibility Checker */}
      <SubhadraEligibilityChecker />

      {/* Eligibility vs Exclusion Matrix */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#86efac] bg-[#f0fdf4]/70 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#14532d]">
            <CheckCircleIcon className="h-5 w-5 text-[#15803d]" />
            <span>Who Is Eligible for Subhadra Yojana?</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#14532d]">
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803d]" />
              <span><strong>Odisha Residency:</strong> Woman must be a permanent resident of Odisha.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803d]" />
              <span><strong>Age Window:</strong> 21 years or above and strictly below 60 years (verified via Aadhaar card DOB).</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803d]" />
              <span><strong>Ration Card / Income:</strong> Family covered under NFSA or SFSS ration card; non-card families must have annual income ≤ <strong>₹2,50,000</strong>.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803d]" />
              <span><strong>Bank Readiness:</strong> Single-holder, Aadhaar-seeded, and NPCI DBT-enabled bank account in the applicant’s name.</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-[#fca5a5] bg-[#fef2f2]/70 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#7f1d1d]">
            <ShieldCheckIcon className="h-5 w-5 text-[#b91c1c]" />
            <span>Who Is Excluded (Not Eligible)?</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#7f1d1d]">
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b91c1c]" />
              <span><strong>Govt / PSU Employment:</strong> Regular government employees, workers, PSU staff, or government pensioners.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b91c1c]" />
              <span><strong>Income-Tax Payers:</strong> Women whose family/self falls under active income-tax payer records.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b91c1c]" />
              <span><strong>Other Cash Schemes:</strong> Receiving ₹1,500/month or more (<strong>₹18,000+/year</strong>) under any other State or Central scholarship, pension, or welfare scheme.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b91c1c]" />
              <span><strong>Elected Representatives:</strong> Current or former MPs, MLAs, Sarpanches, or elected urban/rural local body members.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Step-by-Step Status Check & Beneficiary List */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div
          id="status-check"
          className="scroll-mt-24 rounded-2xl border border-[#fed7aa] bg-white p-5 shadow-xs sm:p-6"
        >
          <h2 className="text-lg font-bold text-[#431407] sm:text-xl">
            How to Check Subhadra Yojana Status Online (ଆବେଦନ ସ୍ଥିତି)
          </h2>
          <p className="mt-1.5 text-xs text-[#78350f] sm:text-sm">
            Verify approval, e-KYC completion, and individual ₹5,000 installment transfer history in two minutes:
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#334155]">
            <li>Open the official website: <strong>subhadra.odisha.gov.in</strong>.</li>
            <li>Click <strong>&ldquo;Application Status&rdquo; (ଆବେଦନ ସ୍ଥିତି)</strong> on the homepage.</li>
            <li>Enter your <strong>12-digit Aadhaar Number</strong> or <strong>Application Reference Number</strong> and solve the captcha.</li>
            <li>Click <strong>&ldquo;Send OTP&rdquo;</strong> and submit the OTP received on your Aadhaar-linked mobile number.</li>
            <li>Inspect your dashboard for <strong>Application Status</strong> (Approved / Pending / Rejected), <strong>e-KYC Status</strong>, and <strong>DBT Payment Remarks</strong>.</li>
          </ol>
        </div>

        <div
          id="beneficiary-list"
          className="scroll-mt-24 rounded-2xl border border-[#fed7aa] bg-white p-5 shadow-xs sm:p-6"
        >
          <h2 className="text-lg font-bold text-[#431407] sm:text-xl">
            Subhadra Beneficiary &amp; Rejected List PDF (ଲାଭାର୍ଥୀ ତାଲିକା)
          </h2>
          <p className="mt-1.5 text-xs text-[#78350f] sm:text-sm">
            Download Gram Panchayat or Ward-wise approved beneficiary PDFs and NPCI bank rejection lists:
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#334155]">
            <li>Visit <strong>subhadra.odisha.gov.in</strong> and navigate to <strong>&ldquo;Beneficiary List&rdquo; (ଲାଭାର୍ଥୀ ତାଲିକା)</strong> or the <strong>Bank A/c Activation / NPCI Rejected List</strong> tab.</li>
            <li>Select your <strong>District</strong>, <strong>Block / ULB</strong>, and <strong>Gram Panchayat / Ward</strong>.</li>
            <li>Click <strong>View / Download PDF</strong> to inspect approved names alongside error codes such as <em>Aadhaar not seeded</em> or <em>DBT disabled</em>.</li>
            <li>If your name appears on the rejected/pending bank list, complete the NPCI fix steps immediately below before the next payout cycle.</li>
          </ol>
        </div>
      </section>

      {/* e-KYC & NPCI DBT Rejection Fix Guide */}
      <section
        id="ekyc-npci-fix"
        className="scroll-mt-24 rounded-2xl border-2 border-[#f59e0b]/40 bg-gradient-to-br from-[#fffbeb] via-white to-[#fff7ed] p-5 sm:p-6"
      >
        <h2 className="text-lg font-bold text-[#431407] sm:text-xl">
          How to Fix Pending e-KYC, ₹1 Test Transaction &amp; NPCI / DBT Failures
        </h2>
        <p className="mt-1.5 text-sm text-[#78350f]">
          Nearly all delayed ₹5,000 Subhadra installments stem from incomplete Aadhaar e-KYC or unmapped NPCI DBT bank accounts.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-[#fed7aa] bg-white p-4">
            <h3 className="text-sm font-bold text-[#9a3412]">1. FaceAuth e-KYC (SUBHADRA App)</h3>
            <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#334155] sm:text-sm">
              <li>Install the official <strong>SUBHADRA</strong> app and <strong>AadhaarFaceRD (UIDAI)</strong> app from Google Play Store.</li>
              <li>Log in with your Aadhaar-registered mobile number and select <strong>Aadhaar Face Authentication</strong>.</li>
              <li>Stand in bright light against a plain wall, hold steady, and blink when prompted.</li>
              <li>If FaceAuth fails repeatedly, visit a <strong>Mo Seba Kendra (CSC)</strong> or <strong>Anganwadi Centre</strong> for biometric e-KYC.</li>
            </ol>
          </div>

          <div className="rounded-xl border border-[#fed7aa] bg-white p-4">
            <h3 className="text-sm font-bold text-[#9a3412]">2. NPCI / DBT Bank Mapping</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#334155] sm:text-sm">
              <li><strong>Single-holder account only:</strong> Replace any joint bank account with an active single-holder account in your name.</li>
              <li><strong>Bank branch visit:</strong> Submit the <strong>Aadhaar Seeding / DBT Consent Form</strong> and explicitly request active <strong>NPCI Aadhaar Mapper (DBT)</strong>.</li>
              <li><strong>Check active bank:</strong> Confirm which bank is mapped to your Aadhaar on UIDAI or with your branch manager.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#fed7aa] bg-white p-4">
            <h3 className="text-sm font-bold text-[#9a3412]">3. ₹1 Test Transaction Explained</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#334155] sm:text-sm">
              Banks and government DBT rails often run a <strong>₹1 micro-transaction</strong> to confirm your account accepts Aadhaar-based credits before releasing ₹5,000.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#334155] sm:text-sm">
              If you receive ₹1, your DBT line is ready. If it bounces or stays pending, your account is likely dormant, frozen, or mapped to an old bank—update NPCI mapping immediately.
            </p>
          </div>
        </div>
      </section>

      {/* Grievance Redressal, Field Verification & Opt-Out */}
      <section
        id="grievance-optout"
        className="scroll-mt-24 grid grid-cols-1 gap-4 lg:grid-cols-3"
      >
        <div className="rounded-2xl border border-[#fed7aa] bg-white p-5 shadow-xs">
          <h2 className="text-base font-bold text-[#431407] sm:text-lg">
            Online &amp; Offline Grievance Filing
          </h2>
          <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#334155] sm:text-sm">
            <li>Open <strong>subhadra.odisha.gov.in</strong> and go to the <strong>Grievance</strong> tab.</li>
            <li>Enter your Application ID, describe the wrong rejection or missed installment, and attach supporting proof (Aadhaar, passbook, or RC copy).</li>
            <li>Save the generated <strong>Grievance Reference Number</strong> to track status online.</li>
            <li>Offline option: submit a written complaint at your local <strong>Block Office</strong>, <strong>CDPO Office</strong>, or <strong>Anganwadi Centre</strong>.</li>
          </ol>
        </div>

        <div className="rounded-2xl border border-[#fed7aa] bg-white p-5 shadow-xs">
          <h2 className="text-base font-bold text-[#431407] sm:text-lg">
            Field Verification &amp; Re-Checks
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#334155] sm:text-sm">
            District authorities conduct structured <strong>field verification drives</strong> through Anganwadi workers and Block/CDPO teams to clear genuine applicants flagged during automated database cross-checks.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#334155] sm:text-sm">
            Departments cross-verify <strong>Food Supplies (NFSA/SFSS ration cards)</strong>, <strong>Transport (VAHAN four-wheeler records)</strong>, and tax/payroll registries. Keep original documents ready if your ward is scheduled for door-to-door verification.
          </p>
        </div>

        <div className="rounded-2xl border border-[#fed7aa] bg-white p-5 shadow-xs">
          <h2 className="text-base font-bold text-[#431407] sm:text-lg">
            Voluntary Opt-Out / Surrender
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#334155] sm:text-sm">
            If you or your household realize you are <strong>not eligible</strong> (for instance, regular government/PSU employment, income-tax payer status, or receiving ₹1,500+/mo under another recurring scheme), use the portal’s <strong>Opt-Out / Voluntary Surrender</strong> option.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#334155] sm:text-sm">
            Voluntarily opting out on <strong>subhadra.odisha.gov.in</strong> prevents future recovery notices or legal compliance issues.
          </p>
        </div>
      </section>

      {/* Age 60 Cutoff, Pension Transition, Mamata Yojana & Student Rules */}
      <section
        id="scheme-rules"
        className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#fed7aa] bg-white shadow-xs"
      >
        <div className="border-b border-[#ffedd5] bg-[#fff7ed] px-5 py-4">
          <h2 className="text-lg font-bold text-[#431407] sm:text-xl">
            Subhadra Yojana Rules: Age 60 Cutoff, Pensions, Mamata Yojana &amp; Scholarships
          </h2>
          <p className="mt-1 text-xs text-[#78350f] sm:text-sm">
            Clear breakdown of how Subhadra Yojana interacts with other Odisha and Central welfare schemes.
          </p>
        </div>
        <div className="table-shell border-0 rounded-none" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Scenario / Scheme</th>
                <th>Subhadra Eligibility Rule</th>
                <th>What Beneficiaries Should Do</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#431407]">Turning 60 Years Old</td>
                <td>Eligibility is strictly below 60 years; beneficiaries crossing 60 during 2024–29 are phased out of future installments.</td>
                <td>Apply to transition to old-age social security pensions like <strong>Madhu Babu Pension Yojana (MBPY)</strong> or <strong>NSAP</strong>.</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Widow / Old-Age Pension</td>
                <td>Excluded if already receiving <strong>₹1,500/month or more</strong> (₹18,000+/year) from any recurring govt pension or aid.</td>
                <td>Check total annual recurring payout before applying or opting out.</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Mamata Yojana (Maternity)</td>
                <td>Separate conditional maternity scheme for pregnant/lactating mothers; does not inherently block Subhadra unless other exclusions apply.</td>
                <td>Ensure income ≤ ₹2,50,000 (or NFSA/SFSS card) and no govt/taxpayer exclusion applies.</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">OSSP / NSP Student Grants</td>
                <td>Excluded if total recurring State/Central scholarship aid meets or exceeds <strong>₹18,000/year</strong> (₹1,500/mo equivalent).</td>
                <td>Compare schemes on our <Link href="/ossp-odisha-scholarship-portal/" className="font-semibold text-[#9a3412] hover:underline">OSSP Guide</Link> &amp; <Link href="/national-scholarship-portal/" className="font-semibold text-[#9a3412] hover:underline">NSP Guide</Link>.</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Local Body Representatives</td>
                <td>Current or former MPs, MLAs, and higher elected PRI/ULB representatives are excluded (check portal note on Ward Members/Councillors).</td>
                <td>Confirm latest circular rules on <strong>subhadra.odisha.gov.in</strong> or helpline <strong>14678</strong>.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* All 30 Odisha Districts Covered */}
      <section className="rounded-2xl border border-[#fed7aa] bg-[#fffaf3] p-5 sm:p-6">
        <h2 className="text-base font-bold text-[#431407] sm:text-lg">
          District-Wise Beneficiary List &amp; Mo Seba Kendra Coverage (All 30 Odisha Districts)
        </h2>
        <p className="mt-1 text-xs text-[#78350f] sm:text-sm">
          Subhadra Yojana covers every Gram Panchayat and Urban Local Body across Odisha’s 30 districts. Select your district on <strong>subhadra.odisha.gov.in</strong> to download GP/Ward PDFs or visit your local Anganwadi / Mo Seba Kendra:
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {ODISHA_DISTRICTS_SAMPLE.map((district) => (
            <span
              key={district}
              className="rounded-full border border-[#fed7aa] bg-white px-2.5 py-1 text-xs font-medium text-[#7c2d12]"
            >
              {district}
            </span>
          ))}
        </div>
      </section>

      {/* Documents & How to Apply + Subhadra Card */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div
          id="documents-apply"
          className="scroll-mt-24 rounded-2xl border border-[#fed7aa] bg-white p-5 shadow-xs sm:p-6 lg:col-span-7"
        >
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#431407] sm:text-xl">
            <FileCheckIcon className="h-5 w-5 text-[#b45309]" />
            <span>Documents Required &amp; How to Apply (Free of Cost)</span>
          </h2>
          <p className="mt-1.5 text-sm text-[#475569]">
            Subhadra Yojana physical application forms are completely <strong>free of cost</strong> at{' '}
            <strong>Anganwadi Centres, Block Offices, Mo Seba Kendras, and Jan Seva Kendras</strong>. Never pay middlemen or unofficial websites.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {[
              { title: 'Aadhaar Card', desc: 'Applicant’s own Aadhaar with accurate Date of Birth.' },
              { title: 'Aadhaar-Linked Mobile', desc: 'Active phone number for OTP & e-KYC verification.' },
              { title: 'Single-Holder Bank A/c', desc: 'Aadhaar-seeded & NPCI DBT-enabled account passbook.' },
              { title: 'Ration Card / Income Proof', desc: 'NFSA/SFSS card details, or Income Certificate ≤ ₹2.5L.' },
            ].map((doc) => (
              <div key={doc.title} className="rounded-xl border border-[#ffedd5] bg-[#fffaf3] p-3">
                <div className="text-sm font-bold text-[#431407]">{doc.title}</div>
                <div className="mt-0.5 text-xs text-[#78350f]">{doc.desc}</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-[#475569]">
            Prefer assisted filing? Carry the documents above to your nearest Mo Seba Kendra (CSC) or submit online directly at{' '}
            <a
              href="https://subhadra.odisha.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#9a3412] hover:underline"
            >
              subhadra.odisha.gov.in
            </a>
            .
          </p>
        </div>

        <div
          id="subhadra-card"
          className="scroll-mt-24 rounded-2xl border-2 border-[#f59e0b] bg-gradient-to-br from-[#7c2d12] via-[#9a3412] to-[#b45309] p-5 text-white shadow-[0_8px_24px_rgba(124,45,18,0.2)] sm:p-6 lg:col-span-5"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#fde68a]">
            Digital Financial Empowerment
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight">Subhadra Card &amp; ₹500 Incentive</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#ffedd5]">
            Beneficiaries receive the <strong>Subhadra Card</strong> (ATM-cum-debit card) linked directly to their Aadhaar-seeded DBT bank account.
          </p>
          <div className="mt-4 rounded-xl bg-white/15 p-4 ring-1 ring-white/25">
            <div className="text-xs font-semibold uppercase tracking-wide text-[#fde68a]">Annual Digital Bonus</div>
            <div className="num-mono mt-1 text-2xl font-bold text-white">₹500 Extra / Year</div>
            <p className="mt-1 text-xs leading-relaxed text-[#fef3c7]">
              Awarded to the <strong>top 100 women</strong> in every Gram Panchayat (GP) or Urban Local Body (ULB) with the highest number of digital transactions using the Subhadra Card in a financial year.
            </p>
          </div>
          <p className="mt-3 text-xs text-[#fde68a]">
            Grievance or card query? Call toll-free <strong>14678</strong> (Women &amp; Child Development Dept, Odisha).
          </p>
        </div>
      </section>

      {/* Odia Bilingual Quick Guide */}
      <section
        id="odia-guide"
        className="scroll-mt-24 overflow-hidden rounded-2xl border-2 border-[#fdba74] bg-[#fffaf3] shadow-xs"
      >
        <div className="border-b border-[#fed7aa] bg-gradient-to-r from-[#fff7ed] to-[#fef3c7] px-5 py-4">
          <h2 className="text-lg font-bold text-[#431407] sm:text-xl">
            ସୁଭଦ୍ରା ଯୋଜନା ଓଡ଼ିଶା — ଓଡ଼ିଆ ସଂକ୍ଷିପ୍ତ ସୂଚନା (Odia Quick Guide)
          </h2>
          <p className="mt-1 text-xs text-[#78350f] sm:text-sm">
            ଓଡ଼ିଶାର ଯୋଗ୍ୟ ମହିଳାମାନଙ୍କ ପାଇଁ ୫ ବର୍ଷରେ ମୋଟ ₹୫୦,୦୦୦ ଆର୍ଥିକ ସହାୟତା — ମୁଖ୍ୟ ତଥ୍ୟ ଓ ଆବେଦନ ସ୍ଥିତି ଜାଣିବା ଉପାୟ:
          </p>
        </div>
        <div className="table-shell border-0 rounded-none" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>ବିଷୟ</th>
                <th>ସରକାରୀ ବିବରଣୀ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#431407]">ସହାୟତା ରାଶି</td>
                <td>୫ ବର୍ଷରେ ମୋଟ ₹୫୦,୦୦୦ (ପ୍ରତିବର୍ଷ ଦୁଇଟି କିସ୍ତିରେ ₹୫,୦୦୦ × ୨ = ₹୧୦,୦୦୦)</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">ବୟସ ସୀମା</td>
                <td>୨୧ ବର୍ଷରୁ ୬୦ ବର୍ଷରୁ କମ୍ (ଆଧାର କାର୍ଡ ଜନ୍ମ ତାରିଖ ଅନୁସାରେ)</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">ସରକାରୀ ୱେବସାଇଟ୍</td>
                <td><strong>subhadra.odisha.gov.in</strong> (ଅନ୍ୟ କୌଣସି ନକଲି ୱେବସାଇଟରେ OTP ଦିଅନ୍ତୁ ନାହିଁ)</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">ଷ୍ଟାଟସ୍ ଓ ତାଲିକା</td>
                <td>ପୋର୍ଟାଲରେ <strong>ଆବେଦନ ସ୍ଥିତି</strong> ଓ <strong>ଲାଭାର୍ଥୀ ତାଲିକା</strong> (ଜିଲ୍ଲା/ବ୍ଲକ/ପଞ୍ଚାୟତ PDF) ଦେଖନ୍ତୁ</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">ଟୋଲ୍-ଫ୍ରି ହେଲ୍ପଲାଇନ୍</td>
                <td className="num-mono font-bold text-[#7c2d12]">14678 (ସୁଭଦ୍ରା ସହାୟତା କେନ୍ଦ୍ର)</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">e-KYC ଓ NPCI</td>
                <td>SUBHADRA ଆପ୍ (FaceAuth) କିମ୍ବା ମୋ ସେବା କେନ୍ଦ୍ର (CSC) ରେ e-KYC କରନ୍ତୁ ଓ ବ୍ୟାଙ୍କରେ DBT/NPCI ଚାଲୁ କରନ୍ତୁ</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Verified Official Links & Scam Safety Checklist (E-E-A-T) */}
      <section
        id="official-safety"
        className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#86efac] bg-white shadow-xs"
      >
        <div className="border-b border-[#bbf7d0] bg-[#f0fdf4] px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#14532d] sm:text-xl">
            <ShieldCheckIcon className="h-5 w-5 text-[#15803d]" />
            <span>Verified Official Links &amp; Fraud Safety Checklist</span>
          </h2>
          <p className="mt-1 text-xs text-[#166534] sm:text-sm">
            Never download unknown APK files, share Aadhaar OTPs on WhatsApp, or pay agents. Use only these verified official channels:
          </p>
        </div>
        <div className="table-shell border-0 rounded-none" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Official Service</th>
                <th>Verified Portal / Channel</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#14532d]">Subhadra Portal</td>
                <td>
                  <a href="https://subhadra.odisha.gov.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#15803d] hover:underline">
                    subhadra.odisha.gov.in
                  </a>
                </td>
                <td>Application status, Beneficiary/Rejected PDFs, Grievance &amp; Opt-Out</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#14532d]">Official Helpline</td>
                <td className="num-mono font-bold text-[#14532d]">14678 (Toll-Free)</td>
                <td>Status help, rejection queries &amp; official complaint Desk</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#14532d]">UIDAI myAadhaar</td>
                <td>
                  <a href="https://myaadhaar.uidai.gov.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#15803d] hover:underline">
                    myaadhaar.uidai.gov.in
                  </a>
                </td>
                <td>Check Aadhaar bank seeding / active DBT mapping status</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#14532d]">Mobile e-KYC Apps</td>
                <td>Google Play: <strong>SUBHADRA</strong> + <strong>AadhaarFaceRD</strong></td>
                <td>Official Face Authentication e-KYC (avoid third-party APKs)</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#14532d]">Offline Help Centres</td>
                <td>Anganwadi Centre, Mo Seba Kendra (CSC), Block/CDPO</td>
                <td>Free physical form submission, biometric e-KYC &amp; written grievances</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Comparison Matrix: Subhadra Yojana vs Major Indian Women DBT Schemes */}
      <section
        id="state-comparison"
        className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#fed7aa] bg-white shadow-xs"
      >
        <div className="border-b border-[#ffedd5] bg-[#fff7ed] px-5 py-4">
          <h2 className="text-lg font-bold text-[#431407] sm:text-xl">
            Subhadra Yojana vs. Other State Women’s DBT Schemes in India
          </h2>
          <p className="mt-1 text-xs text-[#78350f] sm:text-sm">
            How Odisha’s flagship ₹50,000 biannual DBT scheme compares with major state-level women’s direct benefit programs across India:
          </p>
        </div>
        <div className="table-shell border-0 rounded-none" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Scheme Name</th>
                <th>State</th>
                <th>Benefit Structure</th>
                <th>Target Age</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-[#fff7ed]/60">
                <td className="font-bold text-[#9a3412]">Subhadra Yojana</td>
                <td className="font-semibold">Odisha</td>
                <td>₹10,000/yr (₹5,000 × 2 DBT) + ₹500 digital incentive</td>
                <td className="num-mono">21 to &lt;60 yrs</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Mukhyamantri Ladli Behna Yojana</td>
                <td>Madhya Pradesh</td>
                <td>Monthly DBT transfer (₹1,250/mo base)</td>
                <td className="num-mono">21 to 60 yrs</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Lakshmir Bhandar</td>
                <td>West Bengal</td>
                <td>Monthly DBT (₹1,000 Gen / ₹1,200 SC-ST)</td>
                <td className="num-mono">25 to 60 yrs</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Maiya Samman Yojana</td>
                <td>Jharkhand</td>
                <td>Monthly direct benefit transfer to eligible women</td>
                <td className="num-mono">18 to 50 yrs</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#431407]">Gruha Lakshmi Scheme</td>
                <td>Karnataka</td>
                <td>₹2,000/month to women heads of households</td>
                <td>Household head</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQs */}
      <section
        id="faqs"
        aria-label="Subhadra Yojana Frequently Asked Questions"
        className="scroll-mt-24 rounded-2xl border border-[#fed7aa] bg-white p-5 shadow-xs sm:p-6"
      >
        <h2 className="text-lg font-bold text-[#431407] sm:text-xl">
          Frequently Asked Questions — Subhadra Yojana Odisha ({academicSession})
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {FAQS.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-[#ffedd5] bg-[#fffaf3] p-4 open:bg-white open:shadow-xs"
            >
              <summary className="cursor-pointer list-none text-sm font-semibold text-[#431407] group-open:text-[#9a3412]">
                {faq.question}
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Related Odisha Welfare & Student Portals */}
      <section aria-label="Related Odisha welfare and scholarship portals" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Link
          href="/ossp-odisha-scholarship-portal/"
          className="rounded-xl border border-[#fed7aa] bg-white p-4 transition hover:border-[#b45309] hover:shadow-xs"
        >
          <div className="text-xs font-semibold uppercase tracking-wide text-[#9a3412]">Odisha State Portal</div>
          <div className="mt-1 text-sm font-bold text-[#431407]">OSSP Odisha Scholarship Portal &rarr;</div>
          <div className="mt-0.5 text-xs text-[#78350f]">e-Medhabruti, Post-Matric &amp; Nirman Shramik</div>
        </Link>
        <Link
          href="/national-scholarship-portal/"
          className="rounded-xl border border-[#fed7aa] bg-white p-4 transition hover:border-[#b45309] hover:shadow-xs"
        >
          <div className="text-xs font-semibold uppercase tracking-wide text-[#0369a1]">Central Portal</div>
          <div className="mt-1 text-sm font-bold text-[#431407]">National Scholarship Portal (NSP) &rarr;</div>
          <div className="mt-0.5 text-xs text-[#78350f]">OTR, FaceAuth, PFMS &amp; AICTE Pragati</div>
        </Link>
        <Link
          href="/chse-board/"
          className="rounded-xl border border-[#fed7aa] bg-white p-4 transition hover:border-[#b45309] hover:shadow-xs"
        >
          <div className="text-xs font-semibold uppercase tracking-wide text-[#15803d]">Odisha Education</div>
          <div className="mt-1 text-sm font-bold text-[#431407]">CHSE +2 &amp; BSE 10th Hub &rarr;</div>
          <div className="mt-0.5 text-xs text-[#78350f]">Board dates, syllabus &amp; SAMS portals</div>
        </Link>
      </section>

      <div className="rounded-xl border border-[#fed7aa] bg-[#fff7ed] p-4 text-xs leading-relaxed text-[#78350f]">
        <strong>Editorial Transparency &amp; Disclaimer:</strong> {SITE_NAME} is an independent informational portal and is{' '}
        <strong>not</strong> an official government website. Always verify final notices, application forms, and payout dates
        on{' '}
        <a
          href="https://subhadra.odisha.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#9a3412] hover:underline"
        >
          subhadra.odisha.gov.in
        </a>{' '}
        or call the official toll-free helpline <strong>14678</strong>. Read our{' '}
        <Link href="/editorial-policy-and-data-sources/" className="font-semibold text-[#9a3412] hover:underline">
          Editorial Policy &amp; Data Sources
        </Link>
        .
      </div>
    </div>
  );
}
