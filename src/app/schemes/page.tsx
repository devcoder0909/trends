import Link from 'next/link';
import type { Metadata } from 'next';
import { buildCanonical, buildNextMetadata, SITE_NAME } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildBreadcrumbSchema, buildSimpleItemListSchema } from '@/lib/schema/jsonld';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { ArrowRightIcon, ShieldCheckIcon } from '@/components/Icons';

export function generateMetadata(): Metadata {
  return buildNextMetadata({
    titleCandidates: [
      'Govt Schemes India 2026-27: DBT Status, List & Guides',
      'Government Welfare Schemes India: Status, Lists & Apply',
    ],
    description:
      'Explore verified Indian & Odisha government welfare schemes for 2026-27: Subhadra Yojana, CM-KISAN (KALIA), DBT status check, beneficiary lists & e-KYC.',
    pathname: '/schemes/',
    noindex: true,
    type: 'website',
  });
}

const LIVE_SCHEMES = [
  {
    title: 'Subhadra Yojana Odisha',
    badge: 'Odisha · Women Welfare DBT',
    logo: '/images/schemes/subhadra-yojana-logo.png',
    logoAlt: 'Subhadra Yojana Odisha official logo',
    href: '/subhadra-yojana-odisha/',
    amount: '₹50,000 / 5 Yrs',
    portal: 'subhadra.odisha.gov.in',
    helpline: '14678',
    summary:
      'Biannual ₹5,000 DBT payouts for women aged 21 to under 60 years. Includes eligibility checker, 6th installment date, e-KYC/NPCI fix, grievance, opt-out & Odia guide.',
    accent: 'border-[#fdba74] bg-gradient-to-br from-[#fffbf5] to-[#fff7ed]',
    logoRing: 'border-[#f59e0b]/50',
    ctaClass: 'text-[#9a3412]',
  },
  {
    title: 'CM-KISAN Odisha (formerly KALIA)',
    badge: 'Odisha · Farmer & Landless DBT',
    logo: '/images/schemes/cm-kisan-logo.png',
    logoAlt: 'CM-KISAN Odisha official logo',
    href: '/cm-kisan-odisha/',
    amount: '₹4,000/yr · ₹12,500 LAH',
    portal: 'cmkisan.odisha.gov.in',
    helpline: '155333',
    summary:
      'Akshaya Tritiya & Nuakhai ₹2,000 installments (+ ₹6,000 PM-KISAN = ₹10,000/yr), ₹12,500 landless livelihood grant, Bhulekh mismatch fix & Krushi Vidya Nidhi link.',
    accent: 'border-[#86efac] bg-gradient-to-br from-[#f7fcf5] to-[#f0fdf4]',
    logoRing: 'border-[#16a34a]/40',
    ctaClass: 'text-[#15803d]',
  },
];

const UPCOMING_ALL_INDIA = [
  { name: 'PM-KISAN Samman Nidhi', state: 'All India', type: 'Farmer DBT · ₹6,000/yr' },
  { name: 'Ladli Behna Yojana', state: 'Madhya Pradesh', type: 'Women Welfare DBT' },
  { name: 'Lakshmir Bhandar', state: 'West Bengal', type: 'Women Welfare DBT' },
  { name: 'Maiya Samman Yojana', state: 'Jharkhand', type: 'Women Welfare DBT' },
  { name: 'Gruha Lakshmi Scheme', state: 'Karnataka', type: 'Household Head DBT' },
  { name: 'Madhu Babu Pension Yojana', state: 'Odisha', type: 'Senior & Widow Pension' },
  { name: 'Mamata Yojana Odisha', state: 'Odisha', type: 'Maternity Benefit DBT' },
  { name: 'Odisha Ration Card (NFSA/SFSS)', state: 'Odisha', type: 'Food Security & e-KYC' },
];

export default function SchemesHubPage() {
  const { academicSession, lastUpdatedDisplay } = getSeoYear();
  const canonical = buildCanonical('/schemes/');

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Government Schemes', url: canonical },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildSimpleItemListSchema(
      `Government Welfare & DBT Schemes Directory (${academicSession})`,
      canonical,
      LIVE_SCHEMES.map((s) => ({
        name: s.title,
        url: buildCanonical(s.href),
      })),
    ),
  ];

  return (
    <div className="space-y-6">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1 rounded bg-[#f0fdf4] px-2.5 py-0.5 text-[#15803d]">
            <ShieldCheckIcon className="h-3.5 w-3.5" />
            <span>Independent Scheme Guides · Updated {lastUpdatedDisplay}</span>
          </span>
          <span className="num-mono rounded border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-0.5 text-[#c2410c]">
            Session {academicSession}
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-[-0.4px] text-[#0f172a] sm:text-3xl">
          Government Welfare &amp; DBT Schemes Hub ({academicSession})
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
          Dedicated, verified pillar guides for major Central and State Direct Benefit Transfer (DBT) welfare schemes across India — kept separate from{' '}
          <Link href="/ossp-odisha-scholarship-portal/" className="font-semibold text-[#c2410c] hover:underline">
            student scholarships (OSSP &amp; NSP)
          </Link>
          . Check status, beneficiary PDFs, e-KYC / NPCI fixes, eligibility checkers, and official helplines.
        </p>
      </section>

      <section aria-labelledby="live-schemes-heading" className="space-y-3">
        <div className="flex items-end justify-between gap-2">
          <h2 id="live-schemes-heading" className="text-lg font-bold text-[#0f172a] sm:text-xl">
            Live Dedicated Scheme Guides ({LIVE_SCHEMES.length})
          </h2>
          <Link href="/ossp-odisha-scholarship-portal/" className="text-xs font-semibold text-[#c2410c] hover:underline">
            Looking for Student Scholarships? &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {LIVE_SCHEMES.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className={`card-editorial-hover flex h-full flex-col justify-between gap-4 border-2 p-5 ${s.accent}`}
            >
              <div className="flex items-start gap-3.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.logo}
                  alt={s.logoAlt}
                  width={56}
                  height={56}
                  loading="eager"
                  decoding="async"
                  className={`h-12 w-12 shrink-0 rounded-full border bg-white object-cover p-0.5 shadow-xs sm:h-14 sm:w-14 ${s.logoRing}`}
                />
                <div className="min-w-0 flex-1">
                  <div className={`text-[11px] font-semibold uppercase tracking-[0.4px] ${s.ctaClass}`}>
                    {s.badge}
                  </div>
                  <h3 className="mt-0.5 text-base font-bold text-[#0f172a] sm:text-lg">{s.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">{s.summary}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/5 pt-3 text-xs">
                <span className="num-mono font-semibold text-[#0f172a]">
                  {s.amount} · Helpline {s.helpline}
                </span>
                <span className={`inline-flex items-center gap-1 font-bold ${s.ctaClass}`}>
                  <span>Open Guide</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="upcoming-schemes-heading" className="card-editorial p-5 sm:p-6">
        <h2 id="upcoming-schemes-heading" className="text-base font-bold text-[#0f172a] sm:text-lg">
          Upcoming All-India &amp; State Welfare Scheme Guides
        </h2>
        <p className="mt-1 text-xs text-[#475569] sm:text-sm">
          We are expanding this dedicated Schemes hub nationwide with source-verified DBT guides, status checklists, and official helpline directories:
        </p>
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {UPCOMING_ALL_INDIA.map((u) => (
            <div key={u.name} className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-[#64748b]">{u.state}</div>
              <div className="mt-0.5 text-sm font-semibold text-[#0f172a]">{u.name}</div>
              <div className="mt-1 text-xs text-[#475569]">{u.type}</div>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Student scholarships section" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Link href="/national-scholarship-portal/" className="card-editorial-hover p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#0369a1]">Student Scholarships</div>
          <div className="mt-1 text-sm font-bold text-[#0f172a]">National Scholarship Portal (NSP) &rarr;</div>
          <div className="mt-0.5 text-xs text-[#475569]">Central scholarships, 14-digit OTR, FaceAuth &amp; PFMS</div>
        </Link>
        <Link href="/ossp-odisha-scholarship-portal/" className="card-editorial-hover p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#15803d]">Student Scholarships</div>
          <div className="mt-1 text-sm font-bold text-[#0f172a]">OSSP Odisha Scholarship Portal &rarr;</div>
          <div className="mt-0.5 text-xs text-[#475569]">e-Medhabruti, Post-Matric &amp; Krishi Vidya Nidhi</div>
        </Link>
      </section>

      <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 text-xs leading-relaxed text-[#475569]">
        <strong>Disclaimer:</strong> {SITE_NAME} is an independent informational portal and is <strong>not</strong> an official government website. Always verify forms, status, and payouts on the official government portals listed inside each scheme guide.
      </div>
    </div>
  );
}
