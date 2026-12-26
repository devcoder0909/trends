import Link from 'next/link';
import { getMasterCollegeBySlug } from '@/lib/data/colleges';
import { getRankingDirectoryPayload } from '@/lib/data/course-rankings';

interface EngineeringMatrixProps {
  academicSession: string;
  cityFocus?: string;
}

export async function OdishaBtechComparisonMatrix({
  academicSession,
  cityFocus,
}: EngineeringMatrixProps) {
  const [rankingPayload, nitM, iitM, iiitM, outrM, vssutM, igitM, soaM, kiitM, cguM, siliconM] =
    await Promise.all([
      getRankingDirectoryPayload(),
      getMasterCollegeBySlug('nit-rourkela'),
      getMasterCollegeBySlug('iit-bhubaneswar'),
      getMasterCollegeBySlug('iiit-bhubaneswar'),
      getMasterCollegeBySlug('outr-bhubaneswar'),
      getMasterCollegeBySlug('vssut-burla-sambalpur'),
      getMasterCollegeBySlug('igit-sarang'),
      getMasterCollegeBySlug('soa-university-bhubaneswar'),
      getMasterCollegeBySlug('kiit-bhubaneswar'),
      getMasterCollegeBySlug('cv-raman-global'),
      getMasterCollegeBySlug('silicon-university-bhubaneswar'),
    ]);

  const btechEntries = rankingPayload.courseTabs.find((t) => t.slugKey === 'btech')?.entries ?? {};

  const rows = [
    {
      name: 'NIT Rourkela',
      href: '/colleges/nit-rourkela/',
      city: 'Rourkela',
      type: 'Govt (INI)',
      fees: `${btechEntries['nit-rourkela']?.feeLabel || '₹5.00L'} tuition (~₹9.2L w/ hostel)`,
      branches: 'CSE, AI, ECE, EE, ME, CE, Chemical',
      exam: 'JEE Main (JoSAA / CSAB)',
      nirf: 'Engg #13 · Overall #34',
      median: `${nitM?.placementsSummary?.median_package_lpa || '12.50 LPA'} (Avg ${btechEntries['nit-rourkela']?.avgPkgLabel || '₹15.3L–18.4L'})`,
      source: 'NITR / JoSAA / NIRF 2025',
    },
    {
      name: 'IIT Bhubaneswar',
      href: '/colleges/iit-bhubaneswar/',
      city: 'Bhubaneswar',
      type: 'Govt (INI)',
      fees: btechEntries['iit-bhubaneswar']?.feeLabel || '₹8.00L–11.30L',
      branches: 'CSE, ECE, EE, ME, CE, Metallurgy',
      exam: 'JEE Advanced (JoSAA)',
      nirf: 'Engg #39 · Overall #80',
      median: `${iitM?.placementsSummary?.median_package_lpa || '14.0 LPA'} (Avg ${btechEntries['iit-bhubaneswar']?.avgPkgLabel || '₹18.9L–19.4L'})`,
      source: 'IITBbs / JoSAA / NIRF 2025',
    },
    {
      name: 'ITER Bhubaneswar (SOA Univ)',
      href: '/colleges/soa-university-iter-bhubaneswar/',
      city: 'Bhubaneswar',
      type: 'Deemed (Private)',
      fees: '₹9.40L–12.60L tuition (₹18.75L w/ hostel ref)',
      branches: 'CSE, CSIT, AI/ML, ECE, EEE, ME, CE',
      exam: 'SAAT, JEE Main, CUET UG',
      nirf: 'Engg #22 · Univ #15',
      median: `${soaM?.placementsSummary?.median_package_lpa || '5.7 LPA'} (Avg ${btechEntries['soa-university-bhubaneswar']?.avgPkgLabel || '₹6.0L–6.75L'})`,
      source: 'SOA / NIRF Engg #22',
    },
    {
      name: 'KIIT Bhubaneswar',
      href: '/colleges/kiit-bhubaneswar/',
      city: 'Bhubaneswar',
      type: 'Deemed (Private)',
      fees: `${btechEntries['kiit-bhubaneswar']?.feeLabel || '₹18.51L'} (₹14.0L–17.6L tuition)`,
      branches: 'CSE, IT, CSSE, ECE, EE, ME, CE',
      exam: 'KIITEE, JEE Main',
      nirf: 'Engg #36 · Univ #17',
      median: `${kiitM?.placementsSummary?.median_package_lpa || '6.5–9.0 LPA'} (Avg ${btechEntries['kiit-bhubaneswar']?.avgPkgLabel || '₹8.50L'})`,
      source: 'KIIT / NIRF Engg #36',
    },
    {
      name: 'IIIT Bhubaneswar',
      href: '/colleges/iiit-bhubaneswar/',
      city: 'Bhubaneswar',
      type: 'State Govt PPP Univ',
      fees: btechEntries['iiit-bhubaneswar']?.feeLabel || '₹13.04L',
      branches: 'CSE, CE, IT, ECE, EEE',
      exam: 'JEE Main (JoSAA + Odisha 50%)',
      nirf: 'Engg 201–300',
      median: `${iiitM?.placementsSummary?.median_package_lpa || '7.8 LPA'} (Avg ${btechEntries['iiit-bhubaneswar']?.avgPkgLabel || '₹8.50L'})`,
      source: 'IIIT-Bh / NIRF 2025',
    },
    {
      name: 'OUTR Bhubaneswar (formerly CET)',
      href: '/colleges/outr-bhubaneswar/',
      city: 'Bhubaneswar',
      type: 'State Govt Univ',
      fees: `${btechEntries['outr-bhubaneswar']?.feeLabel || '₹3.21L'} (~₹2.05L–3.75L)`,
      branches: 'CSE, IT, ECE, EE, ME, CE, Biotech',
      exam: 'JEE Main / OJEE B.Tech',
      nirf: 'Engg 201–300',
      median: `Verify NIRF PDF (Avg ${outrM?.placementsSummary?.average_package_lpa || '6.7–7.0 LPA'})`,
      source: 'OUTR / OJEE / Master DB',
    },
    {
      name: 'VSSUT Burla',
      href: '/colleges/vssut-burla-sambalpur/',
      city: 'Sambalpur (Burla)',
      type: 'State Govt Univ',
      fees: '₹1.32L–3.10L tuition',
      branches: 'CSE, IT, ECE, EE, ME, CE, Metallurgy',
      exam: 'JEE Main / OJEE B.Tech',
      nirf: 'Engg 151–200',
      median: `Verify NIRF PDF (Avg ${vssutM?.placementsSummary?.average_package_lpa || '6.0–6.4 LPA'})`,
      source: 'VSSUT / OJEE / NIRF 2025',
    },
    {
      name: 'CV Raman Global University',
      href: '/colleges/cv-raman-global/',
      city: 'Bhubaneswar',
      type: 'Private Univ',
      fees: `${btechEntries['cv-raman-global']?.feeLabel || '₹12.29L'} (₹7.0L–11.6L ref)`,
      branches: 'CSE, AI/ML, ECE, EE, ME, Marine',
      exam: 'CGET, JEE Main, OJEE',
      nirf: 'Engg #95',
      median: `Verify NIRF PDF (Avg ${cguM?.placementsSummary?.average_package_lpa || '4.5–6.5 LPA'})`,
      source: 'CGU / NIRF Engg #95',
    },
    {
      name: 'Silicon University Bhubaneswar',
      href: '/colleges/silicon-university-bhubaneswar/',
      city: 'Bhubaneswar',
      type: 'Private Univ',
      fees: btechEntries['silicon-university-bhubaneswar']?.feeLabel || '₹9.81L',
      branches: 'CSE, ECE, EEE (720 + 72 LE seats)',
      exam: 'JEE Main / OJEE',
      nirf: 'Engg 201–300',
      median: `${siliconM?.placementsSummary?.median_package_lpa || '4.0–4.5 LPA'} (Avg ₹5.0–7.0 LPA)`,
      source: 'Silicon / NIRF / OJEE',
    },
    {
      name: 'IGIT Sarang',
      href: '/colleges/igit-sarang/',
      city: 'Sarang (Dhenkanal)',
      type: 'Govt Autonomous',
      fees: '₹1.18L–2.94L',
      branches: 'CSE, ME, EE, CE, Chemical, Metallurgy',
      exam: 'JEE Main / OJEE B.Tech',
      nirf: 'Unranked',
      median: `Verify NIRF PDF (Avg ${igitM?.placementsSummary?.average_package_lpa || '3.0 LPA'})`,
      source: 'IGIT / OJEE / Master DB',
    },
  ];

  const sortedRows = cityFocus
    ? [
        ...rows.filter((r) => r.city.toLowerCase().includes(cityFocus.toLowerCase())),
        ...rows.filter((r) => !r.city.toLowerCase().includes(cityFocus.toLowerCase())),
      ]
    : rows;

  return (
    <section
      aria-label={`Verified Odisha B.Tech Colleges Comparison Matrix ${academicSession}`}
      className="card-editorial space-y-4 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
            Verified Odisha B.Tech Comparison Matrix (<span className="num-mono">{academicSession}</span>)
          </h2>
          <p className="mt-1 text-xs text-[#475569]">
            Side-by-side Govt (INI &amp; State) vs Deemed/Private B.Tech tuition, branches, entrance channels, NIRF 2025 ranks, and median salary benchmarks.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-xs font-semibold">
          <Link href="/ojee-counselling-odisha/" className="text-[#c2410c] hover:underline">
            OJEE &amp; TFW Rules &rarr;
          </Link>
          <Link href="/odisha-btech-cutoff-jee-main/" className="text-[#c2410c] hover:underline">
            JEE Main Cutoffs &rarr;
          </Link>
        </div>
      </div>

      <div className="table-shell" data-hscroll="true">
        <table className="data-table">
          <thead>
            <tr>
              <th>College</th>
              <th>City</th>
              <th>Govt / Pvt</th>
              <th>Total Fees</th>
              <th>Popular Branches</th>
              <th>Entrance Exam</th>
              <th>NIRF Rank</th>
              <th>Median Salary (vs Avg)</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row) => (
              <tr key={row.href}>
                <td className="font-semibold text-[#c2410c]">
                  <Link href={row.href} className="hover:underline">
                    {row.name}
                  </Link>
                </td>
                <td className="text-[#475569]">{row.city}</td>
                <td className="text-[#0f172a]">{row.type}</td>
                <td className="num-mono font-semibold text-[#0f172a]">{row.fees}</td>
                <td className="text-[#475569]">{row.branches}</td>
                <td className="text-[#475569]">{row.exam}</td>
                <td className="num-mono font-semibold text-[#0f172a]">{row.nirf}</td>
                <td className="num-mono font-semibold text-[#15803d]">{row.median}</td>
                <td className="text-xs text-[#64748b]">{row.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 gap-3 text-xs leading-relaxed text-[#475569] md:grid-cols-2">
        <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
          <strong className="text-[#0f172a]">Median Salary vs Average Package Rule:</strong>{' '}
          <span>
            <strong>Median salary</strong> (filed in NIRF UG 4-Yr returns) marks the middle graduate&apos;s CTC and cannot be skewed by 1–2 high international/product outliers—unlike campus-reported <strong>average</strong> packages. Where institutional NIRF UG median PDF figures are not stored locally, we explicitly flag them for NIRF PDF verification.
          </span>
        </div>
        <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
          <strong className="text-[#0f172a]">Government vs Private B.Tech Fees in Odisha:</strong>{' '}
          <span>
            State Government colleges (VSSUT Burla, OUTR Bhubaneswar, IGIT Sarang, PMEC Berhampur) range from <strong>₹1.18L to ₹3.75L</strong> total tuition (with 5% OJEE TFW tuition waivers and{' '}
            <Link href="/ossp-odisha-scholarship-portal/" className="font-semibold text-[#c2410c] hover:underline">
              OSSP ₹20K/yr e-Medhabruti
            </Link>
            ), whereas deemed/private universities range from <strong>₹7.0L to ₹18.75L</strong> including optional residential charges.
          </span>
        </div>
      </div>
    </section>
  );
}

export async function OdishaDiplomaComparisonMatrix({
  academicSession,
  slug,
}: {
  academicSession: string;
  slug: string;
}) {
  const rankingPayload = await getRankingDirectoryPayload();
  const polyEntries = rankingPayload.courseTabs.find((t) => t.slugKey === 'polytechnic')?.entries ?? {};

  const rows = [
    {
      name: 'Government Polytechnic, Bhubaneswar',
      href: '/colleges/government-polytechnic-bhubaneswar/',
      city: 'Bhubaneswar (Chandrasekharpur)',
      type: 'Government',
      branches: 'Civil, Electrical, Mechanical, ECE, CSE, IT',
      fees: polyEntries['government-polytechnic-bhubaneswar']?.feeLabel || '~₹17.70K Total',
      intake: 'Verify SAMS DTE&T Matrix',
      approval: 'SCTE&VT Odisha · DTE&T · AICTE',
      hostel: 'Boys/Girls Govt Hostel (Confirm seat allotment in SAMS)',
      source: 'gpbhubaneswar.in / SAMS',
    },
    {
      name: 'IGIT Sarang (Diploma Wing)',
      href: '/colleges/igit-sarang/',
      city: 'Sarang (Dhenkanal)',
      type: 'Govt Autonomous',
      branches: 'Civil, Mechanical, Electrical, Chemical, Metallurgy',
      fees: polyEntries['igit-sarang']?.feeLabel || 'State Govt Norms (~₹5K–18K/yr)',
      intake: 'Verify SAMS DTE&T Matrix',
      approval: 'SCTE&VT Odisha · DTE&T · AICTE',
      hostel: 'On-campus Residential Hostels (Verify current fees)',
      source: 'igitsarang.ac.in / SAMS',
    },
    {
      name: 'Trident Academy of Technology',
      href: '/colleges/trident-academy/',
      city: 'Bhubaneswar (Patia)',
      type: 'Private',
      branches: 'Mechanical, Electrical, Civil, CSE',
      fees: polyEntries['trident-academy']?.feeLabel || '₹90.00K Total',
      intake: 'Verify SAMS / AICTE Matrix',
      approval: 'SCTE&VT Odisha · AICTE',
      hostel: 'Hostel Available (Verify non-AC/AC tariff directly)',
      source: 'Course Rankings / SAMS',
    },
    {
      name: 'EAST Bhubaneswar',
      href: '/colleges/east-bhubaneswar/',
      city: 'Bhubaneswar (Phulnakhara)',
      type: 'Private',
      branches: 'Civil, Mechanical, Electrical, Electronics, Mining',
      fees: polyEntries['east-bhubaneswar']?.feeLabel || '₹79.50K Total',
      intake: 'Verify SAMS / AICTE Matrix',
      approval: 'SCTE&VT Odisha · AICTE',
      hostel: 'Campus Hostel Available (Verify tariff directly)',
      source: 'Course Rankings / SAMS',
    },
    {
      name: 'GITAM Bhubaneswar',
      href: '/colleges/gitam-bhubaneswar/',
      city: 'Bhubaneswar (Gangapada)',
      type: 'Private',
      branches: 'Civil, Mechanical, Electrical, CSE',
      fees: polyEntries['gitam-bhubaneswar']?.feeLabel || '₹79.50K Total',
      intake: 'Verify SAMS / AICTE Matrix',
      approval: 'SCTE&VT Odisha · AICTE',
      hostel: 'Hostel Facility (Verify tariff on official site)',
      source: 'Course Rankings / SAMS',
    },
    {
      name: 'GIET Bhubaneswar',
      href: '/colleges/giet-bhubaneswar/',
      city: 'Bhubaneswar (Baniatangi)',
      type: 'Private',
      branches: 'Civil, Mechanical, Electrical, Mining, CSE',
      fees: polyEntries['giet-bhubaneswar']?.feeLabel || '₹1.20L Total',
      intake: 'Verify SAMS / AICTE Matrix',
      approval: 'SCTE&VT Odisha · AICTE',
      hostel: 'Hostel Available (Verify tariff directly)',
      source: 'Course Rankings / SAMS',
    },
    {
      name: 'GIFT Autonomous',
      href: '/colleges/gift-autonomous/',
      city: 'Bhubaneswar (Gangapada)',
      type: 'Private Autonomous',
      branches: 'Mechanical, Electrical, Civil, ECE',
      fees: polyEntries['gift-autonomous']?.feeLabel || '₹1.20L Total',
      intake: 'Verify SAMS / AICTE Matrix',
      approval: 'SCTE&VT Odisha · AICTE',
      hostel: 'Residential Hostel (Verify charges directly)',
      source: 'Course Rankings / SAMS',
    },
    {
      name: 'GEC Autonomous (Raajdhani Belt)',
      href: '/colleges/gec-autonomous/',
      city: 'Bhubaneswar',
      type: 'Private Autonomous',
      branches: 'Civil, Mechanical, Electrical, CSE',
      fees: polyEntries['gec-autonomous']?.feeLabel || '₹2.02L Total',
      intake: 'Verify SAMS / AICTE Matrix',
      approval: 'SCTE&VT Odisha · NAAC A+ · AICTE',
      hostel: 'Campus Hostel Available (Verify tariff directly)',
      source: 'Course Rankings / SAMS',
    },
    {
      name: 'CV Raman Global University (Polytechnic)',
      href: '/colleges/cv-raman-global/',
      city: 'Bhubaneswar (Janla)',
      type: 'Private Univ',
      branches: 'Civil, Mechanical, Electrical, CSE',
      fees: polyEntries['cv-raman-global']?.feeLabel || '₹2.03L Total',
      intake: 'Verify Univ / SAMS Matrix',
      approval: 'UGC University · AICTE Approved',
      hostel: 'Campus Hostel Available (Verify tariff)',
      source: 'cgu-odisha.ac.in',
    },
    {
      name: 'Centurion University (CUTM)',
      href: '/colleges/centurion-university/',
      city: 'Paralakhemundi & Bhubaneswar',
      type: 'Private Univ',
      branches: 'Civil, Mechanical, Electrical, CSE, Agri Engg',
      fees: polyEntries['centurion-university']?.feeLabel || '₹2.13L Total',
      intake: 'Verify CUTM Matrix',
      approval: 'UGC University · AICTE Approved',
      hostel: 'Residential Hostel Available (Verify tariff)',
      source: 'cutm.ac.in',
    },
    {
      name: 'Bhubaneswar Polytechnic',
      href: '/colleges/bhubaneswar-polytechnic/',
      city: 'Bhubaneswar (Janla)',
      type: 'Private',
      branches: 'Civil, Electrical, Mechanical, CSE',
      fees: 'Odisha SDTE Fee Structure Committee Norms',
      intake: 'Verify SAMS DTE&T Matrix',
      approval: 'SCTE&VT Odisha · AICTE',
      hostel: 'Verify Campus / Local Hostel Options',
      source: 'SAMS / DTE&T Odisha',
    },
  ];

  const isFeeFocus = slug === 'top-diploma-colleges-in-odisha';

  return (
    <section
      aria-label={`Odisha Polytechnic and Diploma Comparison Matrix ${academicSession}`}
      className="card-editorial space-y-4 bg-[#f8fafc] p-5 sm:p-6"
    >
      <div className="rounded-xl border border-[#ffcab8] bg-[#fff3ee]/70 p-4">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-[#9a3412]">
          Important Rule Change · Odisha Diploma Entrance Test (DET) Discontinued
        </div>
        <p className="mt-1 text-xs leading-relaxed text-[#0f172a]">
          Odisha no longer conducts an entrance exam (DET) for Diploma Engineering admissions.{' '}
          <strong>1st-Year Polytechnic admission is 100% merit-based on Class 10 (BSE HSC / CBSE / ICSE) percentage</strong> through{' '}
          <strong>SAMS Odisha (skill.samsodisha.gov.in)</strong> administered by <strong>DTE&amp;T Odisha</strong>, under <strong>SCTE&amp;VT</strong> academic affiliation and <strong>AICTE</strong> program approval.
        </p>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-xl">
            {isFeeFocus
              ? `Odisha Govt vs Private Diploma Fees, Intake & Hostel Matrix (${academicSession})`
              : `Polytechnic & Diploma Engineering Comparison Matrix (${academicSession})`}
          </h2>
          <p className="mt-1 text-xs text-[#475569]">
            {isFeeFocus
              ? 'Compare public polytechnic tuition (~₹5K–₹18K/yr) against SDTE-regulated private polytechnic fees, OSSP Post-Matric waivers, and Nirman Shramik aid.'
              : 'Verified Government and Private SCTE&VT/AICTE polytechnics across Odisha with fee bands, branches, intake verification notes, and hostel disclosures.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-xs font-semibold">
          <Link href="/ossp-odisha-scholarship-portal/" className="text-[#c2410c] hover:underline">
            OSSP &amp; Nirman Shramik Aid &rarr;
          </Link>
          <Link href="/ojee-counselling-odisha/" className="text-[#c2410c] hover:underline">
            Diploma-to-BTech OJEE LE &rarr;
          </Link>
        </div>
      </div>

      <div className="table-shell bg-white" data-hscroll="true">
        <table className="data-table">
          <thead>
            <tr>
              <th>College</th>
              <th>City</th>
              <th>Govt / Pvt</th>
              <th>Diploma Branches</th>
              <th>3-Year Fee Benchmark</th>
              <th>Intake</th>
              <th>Approval / Affiliation</th>
              <th>Hostel</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.href}>
                <td className="font-semibold text-[#c2410c]">
                  <Link href={row.href} className="hover:underline">
                    {row.name}
                  </Link>
                </td>
                <td className="text-[#475569]">{row.city}</td>
                <td className="text-[#0f172a]">{row.type}</td>
                <td className="text-[#475569]">{row.branches}</td>
                <td className="num-mono font-semibold text-[#0f172a]">{row.fees}</td>
                <td className="text-xs text-[#475569]">{row.intake}</td>
                <td className="text-[#475569]">{row.approval}</td>
                <td className="text-xs text-[#475569]">{row.hostel}</td>
                <td className="text-xs text-[#64748b]">{row.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
