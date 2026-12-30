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
import { CmKisanEligibilityChecker } from '@/components/CmKisanEligibilityChecker';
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
      'CM-KISAN Odisha 2026-27: Status, List & KALIA Guide',
      'CM-KISAN Odisha: Status Check, Beneficiary List & Dates',
    ],
    description:
      'CM-KISAN Odisha (cmkisan.odisha.gov.in): check status, beneficiary list, ₹4,000 farmer & ₹12,500 landless payouts, e-KYC, PM-KISAN combo & 155333.',
    pathname: '/cm-kisan-odisha/',
    noindex: true,
    type: 'article',
  });
}

const PAYOUT_SCHEDULE = [
  {
    category: 'Small & Marginal Farmers (SMF)',
    tranche: 'Akshaya Tritiya Installment (Rabi / Pre-Kharif)',
    timing: 'April – May (Yearly)',
    amount: '₹2,000',
    note: 'Direct Benefit Transfer (DBT) via NPCI',
  },
  {
    category: 'Small & Marginal Farmers (SMF)',
    tranche: 'Nuakhai Installment (Kharif / Rabi Transition)',
    timing: 'August – September (Yearly)',
    amount: '₹2,000',
    note: 'Total ₹4,000/yr from Odisha Govt',
  },
  {
    category: 'Central PM-KISAN Combo (SMF)',
    tranche: '3 Equal Installments (₹2,000 × 3)',
    timing: 'Every 4 Months',
    amount: '₹6,000/yr',
    note: 'Combined total: ₹10,000/yr',
  },
  {
    category: 'Landless Agricultural Households (LAH)',
    tranche: '1st / 2nd / 3rd Livelihood Tranches',
    timing: 'Phased Approval',
    amount: '₹12,500 Total',
    note: 'One-time grant (₹5,000 + ₹5,000 + ₹2,500)',
  },
];

const QUICK_NAV = [
  { label: 'Overview', href: '#overview' },
  { label: 'Payout Schedule', href: '#payout-schedule' },
  { label: 'Eligibility Checker', href: '#eligibility-checker' },
  { label: 'Status Check', href: '#status-check' },
  { label: 'Beneficiary List', href: '#beneficiary-list' },
  { label: 'e-KYC & Bhulekh', href: '#ekyc-land-fix' },
  { label: 'CM-KISAN vs KALIA', href: '#kalia-pmkisan' },
  { label: 'Krushi Vidya Nidhi', href: '#krushi-vidya-nidhi' },
  { label: 'Odia Guide', href: '#odia-guide' },
  { label: 'Grievance & Helpline', href: '#grievance-safety' },
  { label: 'FAQs', href: '#faqs' },
];

const REJECTION_REASONS = [
  {
    issue: 'e-KYC Pending / Failed',
    reason: 'Aadhaar-based biometric or OTP e-KYC is incomplete on cmkisan.odisha.gov.in.',
    fix: 'Complete OTP e-KYC online or biometric verification at your nearest Mo Seba Kendra / CSC.',
  },
  {
    issue: 'NPCI / DBT Mapping Inactive',
    reason: 'Bank account is dormant, joint, or not mapped with NPCI for Aadhaar-based Direct Benefit Transfer.',
    fix: 'Submit the Aadhaar Seeding / DBT Consent Form at your bank branch and confirm active NPCI mapping.',
  },
  {
    issue: 'Land Record / Bhulekh Mismatch',
    reason: 'Owner name, Khata/Plot number, or area in Krushak Odisha does not match Bhulekh Odisha records.',
    fix: 'Visit your local Revenue Inspector (RI) to update mutation/land records, then re-verify with your AAO.',
  },
  {
    issue: 'Missing AgriStack / Krushak ID',
    reason: 'Beneficiary lacks a verified Farmer ID / Krushak Token ID linked with an active ration card.',
    fix: 'Register via your local Krushak Sathi, Block Agriculture Office, or Mo Seba Kendra (CSC).',
  },
  {
    issue: 'Exclusion Flag (Tax / Govt / >2 ha)',
    reason: 'Cross-checks show landholding above 2 hectares, govt/PSU employment, pensioner, tax payer, or elected post.',
    fix: 'If flagged erroneously, file a grievance via Jana Sunani / CM-KISAN portal with valid proof.',
  },
];

const ODISHA_DISTRICTS = [
  'Angul', 'Balangir', 'Balasore', 'Bargarh', 'Bhadrak', 'Boudh',
  'Cuttack', 'Deogarh', 'Dhenkanal', 'Gajapati', 'Ganjam', 'Jagatsinghpur',
  'Jajpur', 'Jharsuguda', 'Kalahandi', 'Kandhamal', 'Kendrapara', 'Kendujhar',
  'Khordha (Bhubaneswar)', 'Koraput', 'Malkangiri', 'Mayurbhanj', 'Nabarangpur', 'Nayagarh',
  'Nuapada', 'Puri', 'Rayagada', 'Sambalpur', 'Subarnapur', 'Sundargarh (Rourkela)',
];

const FAQS: FaqItem[] = [
  {
    question: 'What is the official website and helpline for CM-KISAN Odisha?',
    answer:
      'The official CM-KISAN Odisha portal is https://cmkisan.odisha.gov.in, managed by the Department of Agriculture and Farmers’ Empowerment, Government of Odisha. For support, call the Krushi Samrudhi Helpline at 155333.',
  },
  {
    question: 'How is CM-KISAN Odisha related to KALIA Yojana?',
    answer:
      'In 2024, the Government of Odisha restructured and rebranded the earlier KALIA Yojana into CM-KISAN Yojana (Chief Minister’s Kisan Yojana). Existing eligible small/marginal farmers and landless agricultural households continue receiving DBT benefits under the updated framework.',
  },
  {
    question: 'How much money do farmers get per year under CM-KISAN + PM-KISAN?',
    answer:
      'Eligible small and marginal farmers (up to 2 hectares) receive ₹4,000 per year from Odisha’s CM-KISAN (₹2,000 around Akshaya Tritiya and ₹2,000 around Nuakhai). Combined with Central PM-KISAN’s ₹6,000/year, total annual support reaches ₹10,000.',
  },
  {
    question: 'How much assistance do Landless Agricultural Households receive under CM-KISAN?',
    answer:
      'Landless Agricultural Households (LAH) in rural Odisha receive a one-time livelihood grant of ₹12,500 paid across three installments (₹5,000 + ₹5,000 + ₹2,500) to start allied activities like goat rearing, poultry, mushroom cultivation, beekeeping, or fisheries.',
  },
  {
    question: 'How do I check my CM-KISAN Odisha beneficiary status online?',
    answer:
      'Visit cmkisan.odisha.gov.in, click "Check Status" or "Know Your Status", enter your 12-digit Aadhaar Number or Krushak Token ID / Farmer ID with the captcha code, and review land validation, e-KYC status, and installment credit logs.',
  },
  {
    question: 'How can I download the CM-KISAN Gram Panchayat beneficiary list?',
    answer:
      'Open cmkisan.odisha.gov.in, select "Beneficiary List", choose your District, Block, and Gram Panchayat, and view or download the area-wise list of approved Small/Marginal Farmers and Landless Agricultural Households.',
  },
  {
    question: 'When are CM-KISAN Odisha ₹2,000 installments released each year?',
    answer:
      'Installments are timed around two major Odisha agrarian festivals: Akshaya Tritiya (April–May) for Rabi/pre-Kharif cultivation and Nuakhai (August–September) for Kharif/Rabi transition support.',
  },
  {
    question: 'Who is NOT eligible for CM-KISAN Odisha?',
    answer:
      'Medium/large farmers owning more than 2 hectares, institutional landholders, regular govt/PSU employees or pensioners, income-tax payers, registered professionals (doctors, engineers, lawyers, CAs, architects), constitutional post holders, current/former MPs/MLAs, and individuals under age 18 are excluded.',
  },
  {
    question: 'How do I complete CM-KISAN e-KYC and NPCI bank seeding?',
    answer:
      'Complete OTP-based e-KYC on cmkisan.odisha.gov.in or biometric e-KYC at your nearest Mo Seba Kendra (CSC). For NPCI/DBT activation, visit your bank branch with Aadhaar and passbook to submit the Aadhaar Seeding / DBT Consent Form.',
  },
  {
    question: 'What is the Krushi Vidya Nidhi scholarship linked to CM-KISAN?',
    answer:
      'Krushi Vidya Nidhi provides scholarships via the Odisha State Scholarship Portal (OSSP) for children of eligible CM-KISAN / KALIA beneficiary farmers and landless households pursuing professional and technical degrees such as B.Tech, MBBS, Agriculture, and allied courses.',
  },
  {
    question: 'How do I fix a Bhulekh Odisha land mismatch error on CM-KISAN?',
    answer:
      'Approach your local Revenue Inspector (RI) to correct Khata/Plot or ownership discrepancies in Bhulekh Odisha records. Once updated, contact your Assistant Agriculture Officer (AAO) or Krushak Sathi at the Block Agriculture Office for re-verification.',
  },
  {
    question: 'Can a family receive both Subhadra Yojana and CM-KISAN Odisha benefits?',
    answer:
      'Each scheme has its own independent eligibility criteria (CM-KISAN covers farming households via Krushak ID; Subhadra covers eligible women aged 21 to below 60). Verify individual eligibility, income limits, and exclusion rules on cmkisan.odisha.gov.in and subhadra.odisha.gov.in.',
  },
];

export default function CmKisanOdishaPage() {
  const { academicSession, lastUpdatedDisplay, lastUpdatedIso } = getSeoYear();
  const canonical = buildCanonical('/cm-kisan-odisha/');

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Government Schemes', url: buildCanonical('/schemes/') },
    { name: 'CM-KISAN Odisha', url: canonical },
  ];

  const h1 = `CM-KISAN Odisha (${academicSession}): Status Check, Beneficiary List, ₹4,000 / ₹12,500 Payout & KALIA Guide`;
  const description =
    'CM-KISAN Odisha (cmkisan.odisha.gov.in) complete guide: check status by Aadhaar/Token ID, GP beneficiary list, Akshaya Tritiya & Nuakhai ₹2,000 installments, ₹12,500 landless grant, e-KYC, PM-KISAN ₹10,000 combo & Krushi Vidya Nidhi.';

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      `CM-KISAN Odisha Payout Structure (${academicSession})`,
      `${canonical}#payout-schedule`,
      PAYOUT_SCHEDULE.map((row) => ({
        name: `${row.category} — ${row.tranche} (${row.amount})`,
        url: `${canonical}#payout-schedule`,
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
        'cm kisan odisha',
        'cmkisan odisha gov in',
        'cm kisan status check',
        'cm kisan beneficiary list',
        'kalia yojana odisha',
        'cm kisan ekyc',
        'cm kisan 4000 12500',
        'cm kisan pm kisan 10000',
        'krushi vidya nidhi scholarship',
        'krushi samrudhi helpline 155333',
        'ସିଏମ କିଷାନ ଓଡ଼ିଶା',
        'କାଳିଆ ଯୋଜନା',
      ],
      aboutName: 'CM-KISAN Odisha',
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'GovernmentService',
      name: 'CM-KISAN Odisha',
      alternateName: ['KALIA Yojana Odisha', 'ସିଏମ-କିଷାନ ଓଡ଼ିଶା'],
      serviceType: 'Farmer Direct Benefit Transfer (DBT) & Livelihood Support Scheme',
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Odisha, India',
      },
      provider: {
        '@type': 'GovernmentOrganization',
        name: "Department of Agriculture and Farmers' Empowerment, Government of Odisha",
        url: 'https://cmkisan.odisha.gov.in',
      },
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: 'https://cmkisan.odisha.gov.in',
        servicePhone: {
          '@type': 'ContactPoint',
          telephone: '155333',
          contactType: 'customer support',
          areaServed: 'IN-OR',
          availableLanguage: ['Odia', 'English', 'Hindi'],
        },
      },
      termsOfService: 'https://cmkisan.odisha.gov.in',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to Check CM-KISAN Odisha Beneficiary Status Online',
      description:
        'Check CM-KISAN Odisha farmer payment status, e-KYC, and Bhulekh land verification on cmkisan.odisha.gov.in.',
      totalTime: 'PT2M',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Open the official portal', text: 'Visit https://cmkisan.odisha.gov.in.' },
        { '@type': 'HowToStep', position: 2, name: 'Select Check Status', text: 'Click "Check Status" / "Know Your Status" on the homepage.' },
        { '@type': 'HowToStep', position: 3, name: 'Enter Aadhaar or Token ID', text: 'Type your 12-digit Aadhaar Number or Krushak Token / Farmer ID and solve the captcha.' },
        { '@type': 'HowToStep', position: 4, name: 'Review approval & DBT logs', text: 'Verify e-KYC status, Bhulekh land validation, NPCI bank status, and released installment credits.' },
      ],
    },
    buildFaqSchema(FAQS),
  ];

  return (
    <div className="space-y-6 rounded-3xl bg-[#f7fcf5] p-2 sm:p-4">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      {/* Decorative Harvest Ribbon */}
      <div
        aria-hidden="true"
        className="h-2 w-full rounded-full bg-gradient-to-r from-[#14532d] via-[#d97706] to-[#15803d]"
      />

      {/* Hero — Agrarian Paddy Green & Harvest Gold */}
      <section
        id="overview"
        className="relative scroll-mt-24 overflow-hidden rounded-2xl border-2 border-[#86efac] bg-gradient-to-br from-[#f0fdf4] via-[#dcfce7]/60 to-[#fefce8] p-5 shadow-[0_8px_28px_rgba(20,83,45,0.10)] sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#d97706]/15 blur-2xl"
        />
        <div className="relative space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-[#14532d] px-3 py-1 text-[#fef3c7]">
              ସିଏମ-କିଷାନ ଓଡ଼ିଶା · Formerly KALIA Yojana
            </span>
            <span className="rounded-full border border-[#d97706] bg-white/95 px-3 py-1 text-[#92400e]">
              ₹4,000/yr SMF · ₹12,500 Landless
            </span>
            <span className="num-mono rounded-full border border-[#86efac] bg-white/95 px-3 py-1 text-[#166534]">
              Updated {lastUpdatedDisplay}
            </span>
          </div>

          <div className="flex items-start gap-3.5 sm:gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/schemes/cm-kisan-logo.png"
              alt="CM-KISAN Odisha emblem"
              width={64}
              height={64}
              fetchPriority="high"
              decoding="async"
              className="h-14 w-14 shrink-0 rounded-full border-2 border-[#16a34a] bg-white object-cover p-0.5 shadow-xs sm:h-16 sm:w-16"
            />
            <h1 className="max-w-4xl text-2xl font-bold leading-tight tracking-[-0.5px] text-[#052e16] sm:text-4xl">
              {h1}
            </h1>
          </div>

          <p className="max-w-3xl text-sm leading-relaxed text-[#14532d] sm:text-base">
            <strong>CM-KISAN Odisha</strong> (restructured from <strong>KALIA Yojana</strong>) is implemented by the{' '}
            <strong>Department of Agriculture and Farmers&rsquo; Empowerment</strong>. Eligible small &amp; marginal farmers
            receive <strong>₹4,000/year</strong> (rising to <strong>₹10,000/year</strong> with PM-KISAN), while landless
            agricultural households receive a <strong>₹12,500</strong> livelihood grant via{' '}
            <a
              href="https://cmkisan.odisha.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline decoration-[#d97706] underline-offset-2 hover:text-[#052e16]"
            >
              cmkisan.odisha.gov.in
            </a>
            .
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href="https://cmkisan.odisha.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#14532d] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#166534] sm:text-sm"
            >
              <span>Open cmkisan.odisha.gov.in</span>
              <ExternalLinkIcon className="h-4 w-4" />
            </a>
            <a
              href="#eligibility-checker"
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#15803d] bg-white px-4 py-2.5 text-xs font-bold text-[#14532d] transition hover:bg-[#dcfce7] sm:text-sm"
            >
              <ShieldCheckIcon className="h-4 w-4 text-[#15803d]" />
              <span>Check Eligibility</span>
            </a>
            <a
              href="#status-check"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#86efac] bg-white/95 px-4 py-2.5 text-xs font-semibold text-[#14532d] transition hover:bg-white sm:text-sm"
            >
              <span>Know Your Status</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href="#krushi-vidya-nidhi"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#86efac] bg-white/95 px-4 py-2.5 text-xs font-semibold text-[#14532d] transition hover:bg-white sm:text-sm"
            >
              <span>Krushi Vidya Nidhi Scholarship</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#86efac] bg-white/95 p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#15803d]">Small &amp; Marginal</div>
              <div className="num-mono mt-1 text-xl font-bold text-[#052e16]">₹4,000/yr</div>
              <div className="text-[11px] text-[#166534]">₹2,000 × 2 installments</div>
            </div>
            <div className="rounded-xl border border-[#86efac] bg-white/95 p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#92400e]">With PM-KISAN</div>
              <div className="num-mono mt-1 text-xl font-bold text-[#92400e]">₹10,000/yr</div>
              <div className="text-[11px] text-[#78350f]">₹4,000 State + ₹6,000 Central</div>
            </div>
            <div className="rounded-xl border border-[#86efac] bg-white/95 p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#15803d]">Landless (LAH)</div>
              <div className="num-mono mt-1 text-xl font-bold text-[#052e16]">₹12,500</div>
              <div className="text-[11px] text-[#166534]">One-time in 3 tranches</div>
            </div>
            <div className="rounded-xl border border-[#86efac] bg-white/95 p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#15803d]">Krushi Helpline</div>
              <div className="num-mono mt-1 text-xl font-bold text-[#14532d]">155333</div>
              <div className="text-[11px] text-[#166534]">Krushi Samrudhi Desk</div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Sub-Nav */}
      <nav
        aria-label="CM-KISAN Odisha page sections"
        className="sticky top-14 z-20 rounded-xl border border-[#bbf7d0] bg-[#f7fcf5]/95 p-2 shadow-xs backdrop-blur"
      >
        <div data-hscroll="true" className="chip-scroll flex items-center gap-1.5">
          {QUICK_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex shrink-0 items-center rounded-lg px-3 py-1.5 text-xs font-semibold text-[#14532d] transition hover:bg-[#dcfce7] hover:text-[#052e16]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Direct Answer Callout */}
      <section
        aria-label="Direct answer summary"
        className="rounded-2xl border-l-4 border-[#15803d] bg-[#f0fdf4] p-4 shadow-xs sm:p-5"
      >
        <div className="text-xs font-bold uppercase tracking-wide text-[#15803d]">
          Direct Answer · Key Update ({academicSession})
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[#052e16]">
          <strong>CM-KISAN Odisha</strong> (formerly <strong>KALIA Yojana</strong>) transfers <strong>₹4,000/year</strong>{' '}
          (₹2,000 around <strong>Akshaya Tritiya</strong> and ₹2,000 around <strong>Nuakhai</strong>) to small &amp; marginal
          farmers, totaling <strong>₹10,000/year</strong> with PM-KISAN. Landless agricultural households get a{' '}
          <strong>one-time ₹12,500 grant</strong>. Check status, GP lists, and e-KYC solely at{' '}
          <strong>cmkisan.odisha.gov.in</strong> or call <strong>155333</strong>.
        </p>
      </section>

      {/* Payout Schedule Table */}
      <section
        id="payout-schedule"
        className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#bbf7d0] bg-white shadow-xs"
      >
        <div className="border-b border-[#dcfce7] bg-[#f0fdf4] px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#052e16] sm:text-xl">
            <WalletIcon className="h-5 w-5 text-[#15803d]" />
            <span>CM-KISAN Odisha Payout Schedule &amp; Amounts ({academicSession})</span>
          </h2>
          <p className="mt-1 text-xs text-[#166534] sm:text-sm">
            Direct Benefit Transfers (DBT) are synchronized with Odisha&rsquo;s two major farming festivals — Akshaya Tritiya and Nuakhai.
          </p>
        </div>
        <div className="table-shell border-0 rounded-none" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Beneficiary Category</th>
                <th>Installment / Festival</th>
                <th>Expected Timing</th>
                <th>Amount</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {PAYOUT_SCHEDULE.map((row) => (
                <tr key={row.tranche}>
                  <td className="font-semibold text-[#052e16]">{row.category}</td>
                  <td className="text-[#334155]">{row.tranche}</td>
                  <td className="num-mono text-[#475569]">{row.timing}</td>
                  <td className="num-mono font-bold text-[#15803d]">{row.amount}</td>
                  <td className="text-[#475569]">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Eligibility & Payout Estimator */}
      <CmKisanEligibilityChecker />

      {/* Eligibility vs Exclusion Matrix */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#86efac] bg-[#f0fdf4]/70 p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#14532d]">
            <CheckCircleIcon className="h-5 w-5 text-[#15803d]" />
            <span>Who Is Eligible for CM-KISAN Odisha?</span>
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#14532d]">
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803d]" />
              <span><strong>Small &amp; Marginal Farmers (SMF):</strong> Rural Odisha residents owning cultivable land up to <strong>2 hectares</strong>.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803d]" />
              <span><strong>Landless Agricultural Households (LAH):</strong> Families dependent on farm labor, goat rearing, poultry, fisheries, mushroom cultivation, or beekeeping.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803d]" />
              <span><strong>Registration &amp; ID:</strong> Valid <strong>AgriStack Farmer ID / Krushak Token ID</strong>, active Ration Card, and age 18+.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803d]" />
              <span><strong>Bank Readiness:</strong> Active Aadhaar-seeded, NPCI DBT-enabled bank account linked with Bhulekh/Krushak records.</span>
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
              <span><strong>Medium / Large Landholders:</strong> Farmers owning more than <strong>2 hectares</strong> of land or institutional landholders.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b91c1c]" />
              <span><strong>Govt / PSU Staff &amp; Pensioners:</strong> Families with regular government/PSU employees or pensioners.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b91c1c]" />
              <span><strong>Income-Tax &amp; Professionals:</strong> Active tax payers and registered doctors, engineers, lawyers, CAs, or architects.</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b91c1c]" />
              <span><strong>Public Representatives:</strong> Constitutional post holders, current/former MPs, MLAs, Ministers, Mayors &amp; Zilla Parishad Chairpersons.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Status Check & Beneficiary List */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div id="status-check" className="scroll-mt-24 rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-xs sm:p-6">
          <h2 className="text-lg font-bold text-[#052e16] sm:text-xl">
            How to Check CM-KISAN Status Online (Know Your Status)
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#334155]">
            <li>Open the official portal: <strong>cmkisan.odisha.gov.in</strong>.</li>
            <li>Click <strong>&ldquo;Check Status&rdquo;</strong> / <strong>&ldquo;Know Your Status&rdquo;</strong> on the homepage.</li>
            <li>Enter your <strong>12-digit Aadhaar Number</strong> or <strong>Krushak Token / Farmer ID</strong> and solve the captcha.</li>
            <li>Submit to inspect <strong>e-KYC status</strong>, <strong>Bhulekh land verification</strong>, <strong>NPCI bank mapping</strong>, and ₹2,000 / ₹12,500 installment logs.</li>
          </ol>
        </div>

        <div id="beneficiary-list" className="scroll-mt-24 rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-xs sm:p-6">
          <h2 className="text-lg font-bold text-[#052e16] sm:text-xl">
            How to View CM-KISAN Gram Panchayat Beneficiary List
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#334155]">
            <li>Visit <strong>cmkisan.odisha.gov.in</strong> and open the <strong>&ldquo;Beneficiary List&rdquo;</strong> section.</li>
            <li>Select your <strong>District</strong>, <strong>Block</strong>, and <strong>Gram Panchayat</strong>.</li>
            <li>Choose <strong>Small &amp; Marginal Farmers (SMF)</strong> or <strong>Landless Agricultural Households (LAH)</strong>.</li>
            <li>View or download the verified beneficiary roster to confirm your family&rsquo;s inclusion.</li>
          </ol>
        </div>
      </section>

      {/* Common Payment Delays / e-KYC / Bhulekh Table */}
      <section
        id="ekyc-land-fix"
        className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#bbf7d0] bg-white shadow-xs"
      >
        <div className="border-b border-[#dcfce7] bg-[#f0fdf4] px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#052e16] sm:text-xl">
            <FileCheckIcon className="h-5 w-5 text-[#15803d]" />
            <span>Fix Pending e-KYC, NPCI DBT &amp; Bhulekh Land Record Mismatches</span>
          </h2>
        </div>
        <div className="table-shell border-0 rounded-none" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Status / Error</th>
                <th>Why Payment Is Delayed</th>
                <th>Exact Fix</th>
              </tr>
            </thead>
            <tbody>
              {REJECTION_REASONS.map((r) => (
                <tr key={r.issue}>
                  <td className="font-semibold text-[#92400e]">{r.issue}</td>
                  <td className="text-[#475569]">{r.reason}</td>
                  <td className="text-[#14532d]">{r.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CM-KISAN vs KALIA vs PM-KISAN */}
      <section
        id="kalia-pmkisan"
        className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#bbf7d0] bg-white shadow-xs"
      >
        <div className="border-b border-[#dcfce7] bg-[#f0fdf4] px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#052e16] sm:text-xl">
            <AwardIcon className="h-5 w-5 text-[#d97706]" />
            <span>CM-KISAN vs. KALIA Yojana vs. PM-KISAN (Comparison)</span>
          </h2>
        </div>
        <div className="table-shell border-0 rounded-none" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Scheme</th>
                <th>Government</th>
                <th>Annual Benefit</th>
                <th>Who Qualifies</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-[#f0fdf4]/70">
                <td className="font-bold text-[#14532d]">CM-KISAN (Current)</td>
                <td>Odisha State</td>
                <td className="num-mono font-bold text-[#15803d]">₹4,000/yr SMF · ₹12,500 LAH</td>
                <td>Small/marginal farmers (≤2 ha) &amp; landless rural households</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#475569]">KALIA Yojana (Previous)</td>
                <td>Odisha State (2018–2024)</td>
                <td>Restructured into CM-KISAN</td>
                <td>Merged seamlessly into CM-KISAN in 2024</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#052e16]">PM-KISAN Samman Nidhi</td>
                <td>Central Government</td>
                <td className="num-mono font-bold text-[#92400e]">₹6,000/yr (₹2,000 × 3)</td>
                <td>All eligible land-holding farmers nationwide</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Krushi Vidya Nidhi Scholarship Tie-In */}
      <section
        id="krushi-vidya-nidhi"
        className="scroll-mt-24 rounded-2xl border-2 border-[#d97706]/40 bg-gradient-to-br from-[#14532d] via-[#166534] to-[#15803d] p-5 text-white shadow-[0_8px_24px_rgba(20,83,45,0.2)] sm:p-6"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#fde68a]">
          Education Benefit for Farmers&rsquo; Children
        </p>
        <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
          Krushi Vidya Nidhi Scholarship (via OSSP Odisha)
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#dcfce7]">
          Children of eligible <strong>CM-KISAN / KALIA beneficiary farmers and landless agricultural households</strong> can apply for the <strong>Krushi Vidya Nidhi</strong> scholarship on the Odisha State Scholarship Portal (OSSP) to cover higher technical &amp; professional education (B.Tech, MBBS, Agriculture, B.Pharm, Nursing &amp; allied courses).
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/ossp-odisha-scholarship-portal/"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#fef3c7] px-4 py-2 text-xs font-bold text-[#14532d] transition hover:bg-white sm:text-sm"
          >
            <span>Open OSSP Scholarship Guide</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href="/agriculture-colleges-in-odisha/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/40 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20 sm:text-sm"
          >
            <span>Explore Odisha Agriculture Colleges</span>
          </Link>
        </div>
      </section>

      {/* Odia Bilingual Quick Guide */}
      <section
        id="odia-guide"
        className="scroll-mt-24 overflow-hidden rounded-2xl border-2 border-[#86efac] bg-[#f7fcf5] shadow-xs"
      >
        <div className="border-b border-[#bbf7d0] bg-gradient-to-r from-[#f0fdf4] to-[#fefce8] px-5 py-4">
          <h2 className="text-lg font-bold text-[#052e16] sm:text-xl">
            ସିଏମ-କିଷାନ ଓଡ଼ିଶା — ଓଡ଼ିଆ ସଂକ୍ଷିପ୍ତ ସୂଚନା (Odia Quick Guide)
          </h2>
          <p className="mt-1 text-xs text-[#166534] sm:text-sm">
            ପୂର୍ବରୁ କାଳିଆ ଯୋଜନା ନାମରେ ପରିଚିତ ଏହି ଯୋଜନାରେ ଯୋଗ୍ୟ କ୍ଷୁଦ୍ର/ନାମମାତ୍ର ଚାଷୀ ଓ ଭୂମିହୀନ କୃଷି ପରିବାରକୁ ସିଧାସଳଖ DBT ସହାୟତା ମିଳେ:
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
                <td className="font-semibold text-[#052e16]">କ୍ଷୁଦ୍ର ଓ ନାମମାତ୍ର ଚାଷୀ</td>
                <td>ବାର୍ଷିକ ₹୪,୦୦୦ (ଅକ୍ଷୟ ତୃତୀୟା ₹୨,୦୦୦ + ନୂଆଖାଇ ₹୨,୦୦୦) — PM-KISAN ସହ ମୋଟ ₹୧୦,୦୦୦</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#052e16]">ଭୂମିହୀନ କୃଷି ପରିବାର</td>
                <td>ଏକକାଳୀନ ₹୧୨,୫୦୦ (୩ଟି କିସ୍ତିରେ: ₹୫,୦୦୦ + ₹୫,୦୦୦ + ₹୨,୫୦୦)</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#052e16]">ସରକାରୀ ପୋର୍ଟାଲ୍</td>
                <td><strong>cmkisan.odisha.gov.in</strong> (ଷ୍ଟାଟସ୍, ତାଲିକା ଓ e-KYC)</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#052e16]">କୃଷି ସମୃଦ୍ଧି ହେଲ୍ପଲାଇନ୍</td>
                <td className="num-mono font-bold text-[#14532d]">155333</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Grievance & District Coverage */}
      <section id="grievance-safety" className="scroll-mt-24 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-xs sm:p-6">
          <h2 className="text-lg font-bold text-[#052e16]">Grievance Filing &amp; Official Contacts</h2>
          <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#334155]">
            <li><strong>Online Grievance:</strong> Raise issues on <strong>cmkisan.odisha.gov.in</strong>, <strong>Krushak Odisha</strong>, or Odisha&rsquo;s <strong>Jana Sunani</strong> portal.</li>
            <li><strong>Land Record Fix:</strong> Visit your local <strong>Revenue Inspector (RI)</strong> for Bhulekh updates.</li>
            <li><strong>Block Support:</strong> Contact your <strong>Assistant Agriculture Officer (AAO)</strong> or <strong>Krushak Sathi</strong>.</li>
            <li><strong>Helpline:</strong> Call Krushi Samrudhi Helpline <strong>155333</strong>. Never share OTPs or pay unofficial agents.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-xs sm:p-6">
          <h2 className="text-lg font-bold text-[#052e16]">All 30 Odisha Districts Covered</h2>
          <p className="mt-1.5 text-xs text-[#475569] sm:text-sm">
            Download Gram Panchayat-wise approved farmer &amp; landless household lists across all 30 districts:
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {ODISHA_DISTRICTS.map((d) => (
              <span key={d} className="rounded-full border border-[#bbf7d0] bg-[#f7fcf5] px-2.5 py-0.5 text-xs font-medium text-[#14532d]">
                {d}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section
        id="faqs"
        aria-label="CM-KISAN Odisha Frequently Asked Questions"
        className="scroll-mt-24 rounded-2xl border border-[#bbf7d0] bg-white p-5 shadow-xs sm:p-6"
      >
        <h2 className="text-lg font-bold text-[#052e16] sm:text-xl">
          Frequently Asked Questions — CM-KISAN Odisha ({academicSession})
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {FAQS.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-[#dcfce7] bg-[#f7fcf5] p-4 open:bg-white open:shadow-xs"
            >
              <summary className="cursor-pointer list-none text-sm font-semibold text-[#052e16] group-open:text-[#15803d]">
                {faq.question}
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Related Portals */}
      <section aria-label="Related Odisha welfare and scholarship portals" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Link
          href="/subhadra-yojana-odisha/"
          className="rounded-xl border border-[#fed7aa] bg-[#fffaf3] p-4 transition hover:border-[#9a3412] hover:shadow-xs"
        >
          <div className="text-xs font-semibold uppercase tracking-wide text-[#9a3412]">Women Welfare DBT</div>
          <div className="mt-1 text-sm font-bold text-[#431407]">Subhadra Yojana Odisha &rarr;</div>
          <div className="mt-0.5 text-xs text-[#78350f]">₹50,000 guide, status, list &amp; 14678</div>
        </Link>
        <Link
          href="/ossp-odisha-scholarship-portal/"
          className="rounded-xl border border-[#bbf7d0] bg-white p-4 transition hover:border-[#15803d] hover:shadow-xs"
        >
          <div className="text-xs font-semibold uppercase tracking-wide text-[#15803d]">Student Portal</div>
          <div className="mt-1 text-sm font-bold text-[#052e16]">OSSP Odisha Scholarship Portal &rarr;</div>
          <div className="mt-0.5 text-xs text-[#166534]">Krushi Vidya Nidhi &amp; e-Medhabruti</div>
        </Link>
        <Link
          href="/national-scholarship-portal/"
          className="rounded-xl border border-[#bbf7d0] bg-white p-4 transition hover:border-[#15803d] hover:shadow-xs"
        >
          <div className="text-xs font-semibold uppercase tracking-wide text-[#0369a1]">Central Portal</div>
          <div className="mt-1 text-sm font-bold text-[#052e16]">National Scholarship Portal (NSP) &rarr;</div>
          <div className="mt-0.5 text-xs text-[#166534]">OTR, FaceAuth, PFMS &amp; CSSS</div>
        </Link>
      </section>

      <div className="rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] p-4 text-xs leading-relaxed text-[#166534]">
        <strong>Editorial Transparency &amp; Disclaimer:</strong> {SITE_NAME} is an independent informational portal and is{' '}
        <strong>not</strong> an official government website. Always verify official circulars, beneficiary lists, and
        installment dates on{' '}
        <a
          href="https://cmkisan.odisha.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#14532d] hover:underline"
        >
          cmkisan.odisha.gov.in
        </a>{' '}
        or call the Krushi Samrudhi Helpline <strong>155333</strong>. Read our{' '}
        <Link href="/editorial-policy-and-data-sources/" className="font-semibold text-[#14532d] hover:underline">
          Editorial Policy &amp; Data Sources
        </Link>
        .
      </div>
    </div>
  );
}
