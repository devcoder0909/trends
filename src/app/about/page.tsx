import Link from 'next/link';
import type { Metadata } from 'next';
import { buildCanonical, buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { buildBreadcrumbSchema } from '@/lib/schema/jsonld';
import { buildEditorialDeskSchemas, EDITORIAL_REVIEW_DESKS } from '@/lib/seo/authors';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildNextMetadata({
  titleCandidates: ['About India College & Exam Hub - Data Standards'],
  description:
    'Learn how India College & Exam Hub verifies colleges, entrance exams, CBSE & state boards, and scholarship guides from official Indian portals.',
  pathname: '/about/',
});

export default function AboutPage() {
  const canonical = buildCanonical('/about/');
  const schemas = [
    buildBreadcrumbSchema([
      { name: 'Home', url: buildCanonical('/') },
      { name: 'About', url: canonical },
    ]),
    ...buildEditorialDeskSchemas(SITE_URL, SITE_NAME),
  ];

  return (
    <article className="card-editorial space-y-6 p-6 sm:p-8">
      <JsonLd schemas={schemas} />
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#c2410c]">
          Editorial Standards &amp; Trust
        </p>
        <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">
          About India College &amp; Exam Hub
        </h1>
        <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
          India College &amp; Exam Hub (TrendingRightNow) is a lightweight, source-transparent education platform built
          to help students, parents, and counsellors across India discover verified colleges, national and state
          entrance examinations, CBSE and state school boards, scholarships, and exam updates without fabricated reviews
          or sponsored ranking distortion.
        </p>
      </div>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-[#0f172a]">Official Data Sources &amp; Verification</h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Every institutional profile, exam guide, board directory entry, and scholarship walkthrough prioritizes
          primary public disclosures published by statutory authorities and official institutional portals:
        </p>
        <ul className="list-disc space-y-1 pl-5 text-sm text-[#475569]">
          <li>Higher education &amp; rankings: NIRF, AISHE, UGC, AICTE, NMC, PCI, BCI, and official university websites.</li>
          <li>Entrance examinations &amp; counselling: NTA (JEE Main, NEET-UG, CUET), IIT GATE portals, Consortium of NLUs (CLAT), JoSAA, MCC, OJEE, and SAMS Odisha.</li>
          <li>School boards: CBSE (cbse.gov.in / cbseacademic.nic.in), CISCE (ICSE &amp; ISC), NIOS, and verified state/UT education boards across India.</li>
          <li>Scholarships: National Scholarship Portal (scholarships.gov.in) and Odisha State Scholarship Portal (scholarship.odisha.gov.in).</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-[#0f172a]">Zero-Fabrication &amp; Update Policy</h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          When tuition fees, seat intake counts, cutoff ranks, or placement packages have not been directly confirmed
          from an official notice or NIRF submission, they are kept blank or withheld from indexing rather than
          estimated. We never publish synthetic star ratings, fake student reviews, or misleading placement claims.
          Automated schema, link, and metadata validation runs on every production build before deployment.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-[#0f172a]">Corrections, Academic Cycle &amp; Editorial Governance</h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Academic schedules, exam calendars (JEE Main, NEET-UG, CUET-UG, GATE, CLAT, OJEE), and board examination
          guidelines (CBSE Date Sheets, CHSE Odisha +2 routines, BSE Odisha HSC grading, CISCE, NIOS, and state
          boards) are audited regularly against government press releases and official PDF circulars. Institutional
          officers and students can report fee revisions or affiliation updates through our correction workflow, and
          only verifiable primary public documentation on statutory domains triggers content revisions.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#0f172a]">What This Platform Covers Without Paywalls</h2>
        <div className="table-shell" data-hscroll="true">
          <table className="data-table">
            <thead>
              <tr>
                <th>Directory / Hub</th>
                <th>Verified Coverage Scope</th>
                <th>Primary Authority Sources</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-[#0f172a]">Verified Colleges &amp; Cutoffs</td>
                <td className="text-[#475569]">Degree fees, intake, NAAC/NIRF ranks &amp; placements across Engineering, Medical, MBA, MCA, BCA, Law &amp; Diploma</td>
                <td className="text-[#475569]">NIRF, AICTE, UGC, NMC &amp; official campus portals</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">All-India &amp; State Exams</td>
                <td className="text-[#475569]">Dates, pattern, syllabus &amp; predictors for JEE Main, NEET UG, CUET, GATE, CLAT, OJEE, KIITEE &amp; SAAT</td>
                <td className="text-[#475569]">NTA, IITs, Consortium of NLUs &amp; OJEE Board</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">School Boards (All 28 States + 8 UTs)</td>
                <td className="text-[#475569]">CBSE Class 10 &amp; 12, CHSE +2, BSE Odisha 10th, CISCE, NIOS &amp; state board exam hubs</td>
                <td className="text-[#475569]">cbse.gov.in, chseodisha.nic.in, cisce.org &amp; state boards</td>
              </tr>
              <tr>
                <td className="font-semibold text-[#0f172a]">Scholarships &amp; Calculators</td>
                <td className="text-[#475569]">OSSP Odisha schemes, NSP schemes, Best-of-5 / 600-mark calculators &amp; rank predictors</td>
                <td className="text-[#475569]">scholarship.odisha.gov.in &amp; scholarships.gov.in</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="editorial-board" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg font-semibold text-[#0f172a]">Specialized Editorial &amp; Verification Desks</h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Each core section is maintained by a dedicated subject verification desk that cross-checks updates strictly
          against primary government PDFs, statutory counseling portals, and university websites:
        </p>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {EDITORIAL_REVIEW_DESKS.map((desk) => (
            <div key={desk.id} id={desk.id} className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
              <h3 className="text-sm font-semibold text-[#0f172a]">{desk.roleTitle}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{desk.focusArea}</p>
              <div className="mt-2.5 text-[11px] font-medium text-[#15803d]">{desk.reviewCadence}</div>
              <div className="mt-1 text-[11px] text-[#64748b]">
                Sources: {desk.primarySources.join(', ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-2.5 pt-1 text-sm font-medium">
        <Link href="/editorial-policy-and-data-sources/" className="rounded-lg bg-[#c2410c] px-4 py-2 text-white hover:bg-[#9a3412]">
          Read Editorial Policy &rarr;
        </Link>
        <Link href="/colleges/" className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2 text-[#0f172a] hover:border-[#ffcab8] hover:text-[#c2410c]">
          Explore All-India Colleges
        </Link>
        <Link href="/exams/" className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2 text-[#0f172a] hover:border-[#ffcab8] hover:text-[#c2410c]">
          Browse Entrance Exams
        </Link>
        <Link href="/boards/" className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2 text-[#0f172a] hover:border-[#ffcab8] hover:text-[#c2410c]">
          All-India Boards Hub
        </Link>
      </div>
    </article>
  );
}
