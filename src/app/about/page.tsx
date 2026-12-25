import Link from 'next/link';
import type { Metadata } from 'next';
import { buildNextMetadata } from '@/lib/seo/meta';

export const metadata: Metadata = buildNextMetadata({
  titleCandidates: ['About India College & Exam Hub - Data Standards'],
  description:
    'Learn how India College & Exam Hub verifies colleges, entrance exams, CBSE & state boards, and scholarship guides from official Indian portals.',
  pathname: '/about/',
});

export default function AboutPage() {
  return (
    <article className="card-editorial space-y-6 p-6 sm:p-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#f35514]">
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

      <div className="flex flex-wrap gap-2.5 pt-1 text-sm font-medium">
        <Link href="/editorial-policy-and-data-sources/" className="rounded-lg bg-[#f35514] px-4 py-2 text-white hover:bg-[#9a3412]">
          Read Editorial Policy &rarr;
        </Link>
        <Link href="/colleges/" className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2 text-[#0f172a] hover:border-[#ffcab8] hover:text-[#f35514]">
          Explore All-India Colleges
        </Link>
        <Link href="/exams/" className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2 text-[#0f172a] hover:border-[#ffcab8] hover:text-[#f35514]">
          Browse Entrance Exams
        </Link>
        <Link href="/boards/" className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2 text-[#0f172a] hover:border-[#ffcab8] hover:text-[#f35514]">
          All-India Boards Hub
        </Link>
      </div>
    </article>
  );
}
