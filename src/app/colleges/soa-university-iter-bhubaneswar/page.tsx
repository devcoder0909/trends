import Link from 'next/link';
import type { Metadata } from 'next';
import {
  getCollegeLogoUrl,
  getMasterCollegeBySlug,
} from '@/lib/data/colleges';
import { getRankingDirectoryPayload } from '@/lib/data/course-rankings';
import { buildCanonical, buildNextMetadata } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  type FaqItem,
} from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CollegeLogo } from '@/components/CollegeLogo';
import { QuickFactsTable, type QuickFactRow } from '@/components/QuickFactsTable';
import {
  ArrowRightIcon,
  AwardIcon,
  BriefcaseIcon,
  CheckCircleIcon,
  ExternalLinkIcon,
  GraduationCapIcon,
  MapPinIcon,
} from '@/components/Icons';

export async function generateMetadata(): Promise<Metadata> {
  const { academicSession } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `ITER Bhubaneswar (SOA) ${academicSession}: BTech Fees & NIRF`,
      'ITER Bhubaneswar (SOA): BTech Fees, Cutoff & Placements',
    ],
    description: `ITER Bhubaneswar (Engineering faculty of SOA University): compare ${academicSession} B.Tech tuition vs hostel fees, NIRF #22 Engineering median & SAAT admission.`,
    pathname: '/colleges/soa-university-iter-bhubaneswar/',
    type: 'website',
  });
}

export default async function IterBhubaneswarEngineeringPage() {
  const { currentYear, academicSession, lastUpdatedDisplay } = getSeoYear();
  const [logoUrl, soaMaster, rankingPayload, kiitMaster, siliconMaster, outrMaster, cguMaster] =
    await Promise.all([
      getCollegeLogoUrl('soa-university-bhubaneswar'),
      getMasterCollegeBySlug('soa-university-bhubaneswar'),
      getRankingDirectoryPayload(),
      getMasterCollegeBySlug('kiit-bhubaneswar'),
      getMasterCollegeBySlug('silicon-university-bhubaneswar'),
      getMasterCollegeBySlug('outr-bhubaneswar'),
      getMasterCollegeBySlug('cv-raman-global'),
    ]);

  const canonical = buildCanonical('/colleges/soa-university-iter-bhubaneswar/');
  const btechTab = rankingPayload.courseTabs.find((t) => t.slugKey === 'btech')?.entries ?? {};

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Odisha B.Tech Colleges', url: buildCanonical('/btech-colleges-odisha/') },
    { name: 'SOA University', url: buildCanonical('/colleges/soa-university-bhubaneswar/') },
    { name: 'ITER Bhubaneswar (Engineering)', url: canonical },
  ];

  const faqs: FaqItem[] = [
    {
      question: 'Is ITER Bhubaneswar separate from Siksha O Anusandhan (SOA) University?',
      answer:
        "No. Institute of Technical Education and Research (ITER), established in 1996, is the constituent Faculty of Engineering and Technology under Siksha 'O' Anusandhan (SOA) Deemed-to-be University (conferred university status under Section 3 of UGC Act in 2007). Degrees are awarded by SOA University.",
    },
    {
      question: `What is the B.Tech tuition fee at ITER Bhubaneswar for ${academicSession} vs hostel charges?`,
      answer:
        'Tuition varies by engineering branch tier from approximately Rs 2.35 Lakh to Rs 3.15 Lakh per year (total 4-year tuition ~Rs 9.40 Lakh to Rs 12.60 Lakh per master-colleges data). When optional residential AC/Non-AC hostel and separate mess charges plus admission deposits are added over 4 years, all-inclusive estimates approach Rs 14.00 Lakh to Rs 18.75 Lakh+.',
    },
    {
      question: 'What is ITER Bhubaneswar (SOA) NIRF 2025 rank and B.Tech median placement package?',
      answer:
        "In NIRF 2025, Siksha 'O' Anusandhan (ITER Engineering) ranks #22 in Engineering, #15 among Universities, and #25 Overall with NAAC Grade A++. Verified engineering placement summaries place B.Tech median salary at ~Rs 5.70 LPA (average Rs 5.75–6.75 LPA), with highest offers reported between Rs 43–46 LPA.",
    },
    {
      question: 'Does ITER Bhubaneswar separate B.Tech Engineering placements from SOA University-wide data?',
      answer:
        'Yes, prospective students should always read NIRF Engineering (#22) UG 4-Year data independently from SOA University Overall figures, because Overall totals bundle non-engineering schools such as IMS & SUM Hospital (Medical), SNIL (Law), Nursing, Pharmacy, and IBCS (MBA).',
    },
    {
      question: 'Which entrance exams are accepted for B.Tech admission at ITER Bhubaneswar?',
      answer:
        'B.Tech regular 4-year seats at ITER admit through the university entrance test SAAT (SOA Admission Test), JEE Main ranks, and CUET UG as per annual SOA admissions rules; 2nd-year B.Tech Lateral Entry seats admit Diploma/B.Sc graduates via SAAT/OJEE Lateral Entry.',
    },
    {
      question: 'How does ITER Bhubaneswar compare with KIIT, OUTR, Silicon, and CV Raman Global?',
      answer:
        'ITER (NIRF Engg #22) and KIIT (NIRF Engg #36) have higher deemed-university private tuition with large corporate campus drives. State university OUTR Bhubaneswar offers dramatic Govt ROI (~Rs 3.21L total fee), while Silicon University (~Rs 9.81L) and CV Raman Global (NIRF #95, ~Rs 12.29L) provide smaller batch sizes in Bhubaneswar.',
    },
    {
      question: 'What are the hostel and mess fee options at ITER SOA Bhubaneswar?',
      answer:
        'SOA residential hostels at Jagmohan Nagar / Khandagiri offer Non-AC multi-occupancy (~Rs 50,000–70,000/yr) and AC 2/3-seater rooms (~Rs 95,000–1,35,000+/yr), with mess charges billed separately (~Rs 36,000–48,000/yr) plus a refundable caution deposit (~Rs 5,000). Confirm updated cycle circulars on soa.ac.in before allotment.',
    },
  ];

  const collegeSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: 'Institute of Technical Education and Research (ITER) — SOA University',
    alternateName: ['ITER Bhubaneswar', 'SOA ITER Faculty of Engineering'],
    url: canonical,
    sameAs: ['https://www.soa.ac.in'],
    foundingDate: '1996',
    ...(logoUrl ? { logo: buildCanonical(logoUrl) } : {}),
    description:
      'Faculty of Engineering & Technology under Siksha O Anusandhan (Deemed-to-be University), Bhubaneswar, Odisha. NIRF 2025 Engineering #22; B.Tech, M.Tech, BCA, and MCA hub.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jagamohan Nagar, Jagamara, Khandagiri',
      addressLocality: 'Bhubaneswar',
      addressRegion: 'Odisha',
      postalCode: '751030',
      addressCountry: 'IN',
    },
    parentOrganization: {
      '@type': 'CollegeOrUniversity',
      name: "Siksha 'O' Anusandhan (SOA) University",
      url: buildCanonical('/colleges/soa-university-bhubaneswar/'),
    },
  };

  const schemas = [buildBreadcrumbSchema(breadcrumbs), collegeSchema, buildFaqSchema(faqs)];

  const quickFacts: QuickFactRow[] = [
    { label: 'Full Institute Name', value: 'Institute of Technical Education & Research (ITER)' },
    {
      label: 'Parent University',
      value: "Siksha 'O' Anusandhan (SOA Deemed-to-be University) — Est. 1996 / Univ 2007",
      href: '/colleges/soa-university-bhubaneswar/',
    },
    { label: 'NIRF 2025 Rankings & NAAC', value: 'Engineering #22 · University #15 · Overall #25 · NAAC A++' },
    { label: '4-Year B.Tech Tuition Range', value: '₹9.40 Lakh – ₹12.60 Lakh (Tuition Only · ₹2.35L–₹3.15L/yr by branch)' },
    { label: 'Total With Residential Hostel', value: '₹14.00 Lakh – ₹18.75 Lakh+ (incl. Non-AC/AC Hostel & Mess over 4 yrs)' },
    { label: 'Accepted B.Tech Exams', value: 'SAAT (SOA Admission Test) · JEE Main · CUET UG · OJEE/SAAT Lateral' },
    {
      label: 'B.Tech Median & Highest Salary',
      value: `${soaMaster?.placementsSummary?.median_package_lpa || '5.7 LPA'} Median · ${soaMaster?.placementsSummary?.highest_package_lpa || '43–46 LPA'} Highest`,
    },
    { label: 'Official SOA Portal', value: 'https://www.soa.ac.in', href: 'https://www.soa.ac.in', isExternal: true },
  ];

  const iterRankRow = btechTab['soa-university-bhubaneswar'];
  const peerRows = [
    {
      name: 'ITER Bhubaneswar (SOA)',
      href: '/colleges/soa-university-iter-bhubaneswar/',
      type: 'Deemed (Private)',
      nirf: 'Engg #22 (2025)',
      tuition: '₹9.40L – ₹12.60L (₹18.75L incl. hostel ref)',
      median: soaMaster?.placementsSummary?.median_package_lpa || '₹5.70 LPA',
      avg: soaMaster?.placementsSummary?.average_package_lpa || '₹5.75–6.75 LPA',
      exams: 'SAAT, JEE Main, CUET UG',
      intake: '3,240 B.Tech seats (incl. branches)',
    },
    {
      name: 'KIIT Bhubaneswar',
      href: '/colleges/kiit-bhubaneswar/',
      type: 'Deemed (Private)',
      nirf: 'Engg #36 (2025)',
      nirfNote: 'Univ #17',
      tuition: btechTab['kiit-bhubaneswar']?.feeLabel || '₹18.51L (total incl. charges)',
      median: kiitMaster?.placementsSummary?.median_package_lpa || '₹6.5–9.0 LPA',
      avg: kiitMaster?.placementsSummary?.average_package_lpa || '₹8.50 LPA',
      exams: 'KIITEE, JEE Main',
      intake: 'Large multi-school intake (see profile)',
    },
    {
      name: 'OUTR Bhubaneswar (CET)',
      href: '/colleges/outr-bhubaneswar/',
      type: 'State Govt University',
      nirf: 'Engg Band 201–300',
      tuition: btechTab['outr-bhubaneswar']?.feeLabel || '₹3.21L total',
      median: outrMaster?.placementsSummary?.median_package_lpa || 'Verify NIRF UG PDF (Avg 6.7–7.0 LPA)',
      avg: outrMaster?.placementsSummary?.average_package_lpa || '₹6.70–7.00 LPA',
      exams: 'JEE Main, OJEE',
      intake: '1,305 sanctioned UG seats',
    },
    {
      name: 'CV Raman Global University',
      href: '/colleges/cv-raman-global/',
      type: 'Private University',
      nirf: 'Engg #95 (2025)',
      tuition: btechTab['cv-raman-global']?.feeLabel || '₹12.29L',
      median: cguMaster?.placementsSummary?.median_package_lpa || 'Avg ₹4.5–6.5 LPA (Verify NIRF PDF)',
      avg: cguMaster?.placementsSummary?.average_package_lpa || '₹4.50–6.50 LPA',
      exams: 'CGET, JEE Main, OJEE',
      intake: '1,050 sanctioned UG seats',
    },
    {
      name: 'Silicon University BBSR',
      href: '/colleges/silicon-university-bhubaneswar/',
      type: 'Private University',
      nirf: 'Engg Band 201–300',
      tuition: btechTab['silicon-university-bhubaneswar']?.feeLabel || '₹9.81L',
      median: siliconMaster?.placementsSummary?.median_package_lpa || '₹4.00–4.50 LPA',
      avg: siliconMaster?.placementsSummary?.average_package_lpa || '₹5.00–7.00 LPA',
      exams: 'JEE Main, OJEE',
      intake: '720 B.Tech + 72 Lateral',
    },
  ];

  const jumpLinks = [
    { href: '#overview', label: 'ITER vs SOA Overview' },
    { href: '#branch-fees', label: 'B.Tech Fees by Branch' },
    { href: '#hostel-fees', label: 'Hostel & Mess Disclosure' },
    { href: '#placements-nirf', label: 'Placements & NIRF #22' },
    { href: '#admissions', label: 'SAAT, JEE & CUET' },
    { href: '#iter-vs-peers', label: 'ITER vs KIIT / OUTR / Silicon' },
    { href: '#faqs', label: 'FAQs' },
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      <JsonLd schemas={schemas} />
      <Breadcrumbs items={breadcrumbs} />

      <section className="card-editorial p-3.5 sm:p-5">
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-start lg:justify-between lg:gap-5">
          <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
            <CollegeLogo
              name="Siksha 'O' Anusandhan — ITER Bhubaneswar"
              shortName="ITER SOA"
              logoUrl={logoUrl}
              priority
              size="lg"
              className="mt-0.5"
            />
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap gap-1.5 text-[11px] font-semibold">
                <span className="rounded-full border border-[#ffcab8] bg-[#fff3ee] px-2.5 py-0.5 text-[#c2410c]">
                  Faculty of Engineering &amp; Technology · SOA
                </span>
                <span className="num-mono rounded-full bg-[#f0fdf4] px-2.5 py-0.5 text-[#15803d]">
                  NIRF 2025 Engg #22 · NAAC A++
                </span>
                <span className="num-mono rounded-full border border-[#efeae3] bg-[#fffefb] px-2.5 py-0.5 text-[#605d52]">
                  {academicSession} · Updated {lastUpdatedDisplay}
                </span>
              </div>

              <h1 className="text-lg font-semibold leading-snug tracking-[-0.35px] text-[#201515] sm:text-[26px] sm:leading-[1.2]">
                ITER Bhubaneswar (SOA University) <span className="num-mono">{academicSession}</span>: B.Tech Fees, Hostel, NIRF &amp; Placements
              </h1>

              <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#605d52]">
                <span className="inline-flex items-center gap-1">
                  <MapPinIcon className="h-3.5 w-3.5 text-[#c2410c]" />
                  <span>Jagamohan Nagar, Khandagiri, Bhubaneswar, Odisha 751030</span>
                </span>
                <span className="hidden sm:inline">·</span>
                <span>Deemed-to-be University (Parent: Siksha &apos;O&apos; Anusandhan)</span>
              </p>
            </div>
          </div>

          <a
            href="https://www.soa.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#ff4f00] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#d94300] sm:min-h-9"
          >
            <span>Official SOA Portal</span>
            <ExternalLinkIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        <div id="overview" className="mt-3.5 rounded-xl border border-[#ffcab8] bg-[#fff3ee]/70 p-3.5 scroll-mt-24">
          <div className="text-[11px] font-semibold uppercase tracking-[0.4px] text-[#9a3412]">
            Institutional Clarity · ITER vs Siksha &apos;O&apos; Anusandhan (SOA University)
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#201515] sm:text-sm">
            <strong>ITER (Institute of Technical Education and Research)</strong>, founded in 1996, is{' '}
            <strong>not a separate university</strong>—it is the constituent engineering faculty of{' '}
            <Link href="/colleges/soa-university-bhubaneswar/" className="font-semibold text-[#c2410c] hover:underline">
              Siksha &apos;O&apos; Anusandhan (SOA Deemed-to-be University)
            </Link>
            . Students enroll in ITER for <strong>B.Tech, M.Tech, MCA, and BCA</strong>, whereas MBBS (IMS &amp; SUM), Law (SNIL), MBA (IBCS), and Nursing run at sibling SOA campuses.
          </p>
        </div>

        <div className="chip-scroll mt-3.5 border-t border-[#efeae3] pt-3">
          <Link
            href="/compare/kiit-vs-soa-university/"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border border-[#ffcab8] bg-[#fff3ee] px-3.5 text-xs font-semibold text-[#c2410c] transition hover:bg-[#ffe8de]"
          >
            <span>Compare ITER (SOA) vs KIIT</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/exams/saat-2027/"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-[#f8f4f0] px-3.5 text-xs font-semibold text-[#201515] transition hover:bg-[#efeae3]"
          >
            <span>SAAT 2027 Exam &amp; Dates &rarr;</span>
          </Link>
          <Link
            href="/colleges/soa-university-bhubaneswar/"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border border-[#e5dfd5] bg-white px-3.5 text-xs font-semibold text-[#201515] transition hover:border-[#ff4f00]"
          >
            <span>Full SOA University Hub &rarr;</span>
          </Link>
        </div>

        <nav aria-label="ITER page jump links" data-hscroll="true" className="chip-scroll mt-2.5 pb-0.5">
          {jumpLinks.map((item) => (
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

      <QuickFactsTable title="ITER Bhubaneswar (SOA Engineering) Quick Facts" sessionLabel={academicSession} rows={quickFacts} />

      <section id="branch-fees" aria-label="ITER BTech fee breakdown by branch" className="card-editorial scroll-mt-24 space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              <GraduationCapIcon className="h-5 w-5 text-[#c2410c]" />
              <span>ITER Bhubaneswar B.Tech Fee Breakdown ({academicSession})</span>
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Why aggregators show different totals: we strictly separate <strong>B.Tech Tuition Only</strong> (₹9.40L–₹12.60L) from <strong>4-Year Tuition + Residential Hostel &amp; Mess</strong> (up to ₹18.75L+).
            </p>
          </div>
          <Link href="/btech-colleges-odisha/" className="text-xs font-semibold text-[#c2410c] hover:underline">
            Compare All Odisha B.Tech Fees &rarr;
          </Link>
        </div>

        <div className="table-shell" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Branch Group / Specialization</th>
                <th>Annual Tuition Benchmark</th>
                <th>4-Year Total Tuition</th>
                <th>One-Time &amp; Exam Extras</th>
                <th>With Optional Hostel + Mess (Est.)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#0f172a]">B.Tech CSE, CSIT &amp; AI/ML / Data Science Specializations</td>
                <td className="num-mono font-semibold text-[#0f172a]">~₹2.95L – ₹3.15L / yr</td>
                <td className="num-mono font-semibold text-[#0f172a]">~₹11.80L – ₹12.60L</td>
                <td className="num-mono text-[#475569]">~₹10K–₹15K admission/caution</td>
                <td className="num-mono text-[#475569]">₹16.00L – ₹18.75L+</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">B.Tech ECE, EEE &amp; Electronics Branches</td>
                <td className="num-mono font-semibold text-[#0f172a]">~₹2.55L – ₹2.75L / yr</td>
                <td className="num-mono font-semibold text-[#0f172a]">~₹10.20L – ₹11.00L</td>
                <td className="num-mono text-[#475569]">~₹10K–₹15K admission/caution</td>
                <td className="num-mono text-[#475569]">₹14.50L – ₹16.80L+</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">B.Tech Mechanical, Civil &amp; Core Engineering</td>
                <td className="num-mono font-semibold text-[#0f172a]">~₹2.35L / yr</td>
                <td className="num-mono font-semibold text-[#0f172a]">~₹9.40L (Master ref ₹9.16L–12.6L)</td>
                <td className="num-mono text-[#475569]">~₹10K–₹15K admission/caution</td>
                <td className="num-mono text-[#475569]">₹13.80L – ₹15.60L+</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">B.Tech Lateral Entry (3 Years — Diploma / B.Sc Holders)</td>
                <td className="num-mono text-[#475569]">Branch slab × 3 yrs</td>
                <td className="num-mono text-[#475569]">900 Lateral seats mapped</td>
                <td className="text-[#475569]">Admission via SAAT / OJEE</td>
                <td className="text-[#475569]">Pro-rata 3-yr residential cost</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-xs text-[#64748b]">
          Source Note: Branch tuition bands combine `master-colleges.json` (`INR 9.16–12.60 Lakh` tuition) and `course-rankings.json` (`₹18.75L` total ref). Semester tuition slabs are subject to annual SOA University Board revisions—verify your exact allotment letter on{' '}
          <a href="https://www.soa.ac.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#c2410c] hover:underline">
            soa.ac.in
          </a>
          .
        </p>
      </section>

      <section id="hostel-fees" aria-label="ITER hostel and accommodation details" className="card-editorial scroll-mt-24 space-y-4 bg-[#f8fafc] p-5 sm:p-6">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            ITER Bhubaneswar Hostel, Mess &amp; Transport Fee Disclosure (<span className="num-mono">{academicSession}</span>)
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Residential hostels (boys &amp; girls) near Jagamara/Khandagiri campus are optional and billed separately from academic tuition. Room availability and attached-bath AC tariffs depend on year-wise allotment circulars.
          </p>
        </div>

        <div className="table-shell bg-white" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Accommodation / Service Component</th>
                <th>Published Fee Band (Per Annum)</th>
                <th>Billing &amp; Verification Disclosure</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#0f172a]">Non-AC Multi-Occupancy Hostel (3/4-Seater)</td>
                <td className="num-mono font-semibold text-[#0f172a]">~₹50,000 – ₹70,000 / year</td>
                <td className="text-[#475569]">Optional lodging only; room allocation subject to merit/first-come allotment</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">AC Hostel (2-Seater / 3-Seater Options)</td>
                <td className="num-mono font-semibold text-[#0f172a]">~₹95,000 – ₹1,35,000+ / year</td>
                <td className="text-[#475569]">Exact tariff depends on 2-bed vs 3-bed &amp; attached washroom tier</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Mandatory Mess Charges (Resident Students)</td>
                <td className="num-mono font-semibold text-[#0f172a]">~₹36,000 – ₹48,000 / year</td>
                <td className="text-[#475569]">Billed separately from hostel room rent; refundable hostel caution ~₹5,000</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Day-Scholar Campus Bus (Bhubaneswar / Khordha)</td>
                <td className="num-mono text-[#475569]">~₹25,000 (BBSR) / ~₹35,000 (Khordha)</td>
                <td className="text-[#475569]">Annual transport pass for non-hostellers across city corridors</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="placements-nirf" aria-label="ITER BTech NIRF rank and placement separation" className="card-editorial scroll-mt-24 space-y-4 p-5 sm:p-6">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            <BriefcaseIcon className="h-5 w-5 text-[#c2410c]" />
            <span>ITER NIRF 2025 Engineering Rank (#22) &amp; B.Tech Placements</span>
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            We separate <strong>ITER B.Tech (Engineering NIRF dataset)</strong> strictly from SOA University&apos;s multidisciplinary Overall numbers (Medical, Dental, Law, Management).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748b]">NIRF 2025 Engineering</div>
            <div className="num-mono mt-1 text-xl font-semibold text-[#c2410c]">#22 All India</div>
            <div className="mt-0.5 text-xs text-[#475569]">Univ #15 · Overall #25</div>
          </div>
          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748b]">B.Tech Median Package</div>
            <div className="num-mono mt-1 text-xl font-semibold text-[#15803d]">₹5.70 – 6.75 LPA</div>
            <div className="mt-0.5 text-xs text-[#475569]">Master/NIRF Engineering range</div>
          </div>
          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748b]">Reported Highest Offer</div>
            <div className="num-mono mt-1 text-xl font-semibold text-[#0f172a]">₹43 – 46 LPA</div>
            <div className="mt-0.5 text-xs text-[#475569]">Peak domestic product offers</div>
          </div>
          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748b]">Sanctioned B.Tech Intake</div>
            <div className="num-mono mt-1 text-xl font-semibold text-[#0f172a]">3,240 Seats</div>
            <div className="mt-0.5 text-xs text-[#475569]">+900 Lateral Entry seats</div>
          </div>
        </div>

        <div className="table-shell" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Graduating Dataset</th>
                <th>Eligible / Sanctioned Scope</th>
                <th>Students Placed Disclosure</th>
                <th>Median Salary</th>
                <th>Average / High Range</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#0f172a]">ITER B.Tech (Engineering NIRF Scope)</td>
                <td className="num-mono text-[#475569]">UG 4-Yr Engineering (~3,240 seat intake base)</td>
                <td className="text-[#475569]">Exact year-wise headcount: verify active NIRF Engineering PDF</td>
                <td className="num-mono font-semibold text-[#15803d]">{iterRankRow?.avgPkgLabel ? '₹5.70 – 6.75 LPA' : '₹5.70 LPA'}</td>
                <td className="num-mono text-[#475569]">Avg 5.75–6.75 LPA · High 43–46 LPA</td>
                <td className="text-xs text-[#64748b]">NIRF Engineering / Master DB</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">SOA University-Wide PG / Other Faculties</td>
                <td className="text-[#475569]">IBCS (MBA), SNIL (Law), IMS &amp; SUM (Medical), Pharmacy</td>
                <td className="text-[#475569]">Reported separately per NIRF Discipline filing</td>
                <td className="num-mono text-[#475569]">MBA Avg ₹5.00–5.20 LPA</td>
                <td className="text-[#475569]">Never blend Medical/Law into B.Tech ROI</td>
                <td className="text-xs text-[#64748b]">SOA Univ Hub / NIRF Overall</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
          <span className="font-semibold text-[#0f172a]">Major Recruiter Presence:</span>
          {(soaMaster?.placementsSummary?.top_recruiters || ['TCS', 'Infosys', 'Wipro', 'Cognizant', 'Capgemini']).map((rec) => (
            <span key={rec} className="rounded-full bg-[#f1f5f9] px-3 py-1 font-medium text-[#0f172a]">
              {rec}
            </span>
          ))}
        </div>
      </section>

      <section id="admissions" aria-label="ITER Bhubaneswar SAAT JEE Main CUET admission process" className="card-editorial scroll-mt-24 space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
            <AwardIcon className="h-5 w-5 text-[#c2410c]" />
            <span>ITER Admission Process: SAAT, JEE Main, CUET &amp; Scholarships (<span className="num-mono">{currentYear}</span>)</span>
          </h2>
          <Link href="/exams/saat-2027/" className="text-xs font-semibold text-[#c2410c] hover:underline">
            Full SAAT {currentYear} Exam Guide &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ul className="space-y-2 text-sm leading-relaxed text-[#475569]">
            <li className="flex items-start gap-2">
              <CheckCircleIcon className="mt-1 h-4 w-4 shrink-0 text-[#15803d]" />
              <span>
                <strong className="text-[#0f172a]">Eligibility:</strong> 10+2 pass with Physics, Chemistry &amp; Mathematics (check active minimum percentage cutoff on{' '}
                <a href="https://www.soa.ac.in" target="_blank" rel="noopener noreferrer" className="text-[#c2410c] hover:underline">
                  admission.soa.ac.in
                </a>
                ).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircleIcon className="mt-1 h-4 w-4 shrink-0 text-[#15803d]" />
              <span>
                <strong className="text-[#0f172a]">Primary Entrance Tracks:</strong>{' '}
                <Link href="/exams/saat-2027/" className="font-semibold text-[#c2410c] hover:underline">
                  SAAT {currentYear}
                </Link>{' '}
                (zero application fee on official university cycles),{' '}
                <Link href="/exams/jee-main-2027/" className="font-semibold text-[#c2410c] hover:underline">
                  JEE Main
                </Link>{' '}
                score-based direct counselling, and{' '}
                <Link href="/exams/cuet-ug-2027/" className="font-semibold text-[#c2410c] hover:underline">
                  CUET UG
                </Link>{' '}
                where notified.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircleIcon className="mt-1 h-4 w-4 shrink-0 text-[#15803d]" />
              <span>
                <strong className="text-[#0f172a]">Lateral Entry B.Tech:</strong> 3-year Diploma / B.Sc graduates enter 2nd year via SAAT Lateral or{' '}
                <Link href="/ojee-counselling-odisha/" className="font-semibold text-[#c2410c] hover:underline">
                  OJEE Counselling
                </Link>
                .
              </span>
            </li>
          </ul>

          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
            <h3 className="text-sm font-semibold text-[#0f172a]">Scholarships &amp; Net Cost Reduction</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
              SOA awards institutional merit tuition scholarships for top JEE Main / 10th-12th / SAAT rank brackets. Eligible Odisha domicile students can also evaluate{' '}
              <Link href="/ossp-odisha-scholarship-portal/" className="font-semibold text-[#c2410c] hover:underline">
                OSSP e-Medhabruti (₹20,000/yr Tech) &amp; Post-Matric SC/ST
              </Link>{' '}
              or calculate net ROI using our{' '}
              <Link href="/tools/odisha-college-fee-scholarship-roi-calculator/" className="font-semibold text-[#c2410c] hover:underline">
                Odisha Fee &amp; ROI Calculator
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section id="iter-vs-peers" aria-label="ITER vs KIIT, Silicon, OUTR, CV Raman comparison" className="card-editorial scroll-mt-24 space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
              ITER Bhubaneswar vs KIIT, Silicon University, OUTR &amp; CV Raman Global (<span className="num-mono">{currentYear}</span>)
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Factual head-to-head benchmark across Bhubaneswar&apos;s most-compared private, deemed, and state government B.Tech colleges.
            </p>
          </div>
          <Link href="/compare/kiit-vs-soa-university/" className="text-xs font-semibold text-[#c2410c] hover:underline">
            Full KIIT vs ITER (SOA) Comparison &rarr;
          </Link>
        </div>

        <div className="table-shell" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Institution</th>
                <th>Type</th>
                <th>NIRF 2025 Engg</th>
                <th>Total B.Tech Fee Benchmark</th>
                <th>Median / Avg Salary</th>
                <th>Entrance Channel</th>
              </tr>
            </thead>
            <tbody>
              {peerRows.map((p) => (
                <tr key={p.name}>
                  <td className="font-semibold text-[#c2410c]">
                    <Link href={p.href} className="hover:underline">
                      {p.name}
                    </Link>
                    <div className="mt-0.5 text-[11px] font-normal text-[#64748b]">{p.intake}</div>
                  </td>
                  <td className="text-[#475569]">{p.type}</td>
                  <td className="num-mono font-semibold text-[#0f172a]">{p.nirf}</td>
                  <td className="num-mono text-[#0f172a]">{p.tuition}</td>
                  <td className="num-mono text-[#15803d]">
                    <div>{p.median}</div>
                    <div className="mt-0.5 text-[11px] font-normal text-[#64748b]">Avg: {p.avg}</div>
                  </td>
                  <td className="text-[#475569]">{p.exams}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="faqs" aria-label="ITER Bhubaneswar Frequently Asked Questions" className="space-y-3 scroll-mt-24">
        <h2 className="text-xl font-semibold tracking-[-0.4px] text-[#0f172a]">
          ITER Bhubaneswar (SOA Engineering) FAQs (<span className="num-mono">{currentYear}</span>)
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
    </div>
  );
}
