import Link from 'next/link';
import type { Metadata } from 'next';
import { buildNextMetadata } from '@/lib/seo/meta';

export const metadata: Metadata = buildNextMetadata({
  titleCandidates: ['Contact & Data Corrections - India College Hub'],
  description:
    'Report official fee updates, exam notices, affiliation changes, or listing corrections to the India College & Exam Hub verification team.',
  pathname: '/contact/',
  noindex: true,
});

export default function ContactPage() {
  return (
    <article className="card-editorial space-y-6 p-6 sm:p-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#f35514]">
          Corrections &amp; Editorial Desk
        </p>
        <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">
          Contact &amp; Data Corrections
        </h1>
        <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
          Institutional administrators, faculty, students, and counsellors can report outdated tuition fees, exam dates,
          counselling circulars, affiliation changes, or official website URLs for review by the India College &amp;
          Exam Hub verification desk.
        </p>
      </div>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-[#0f172a]">What to Include in a Correction Request</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-[#475569]">
          <li>The exact page URL on <code>trendingrightnow.online</code> that needs an update.</li>
          <li>The specific field to review (course fee, seat intake, NIRF rank, placement report, exam schedule, or board portal link).</li>
          <li>A direct link to an official public source hosted on a verified <code>.gov.in</code>, <code>.nic.in</code>, <code>.ac.in</code>, or <code>.edu.in</code> domain, or a published statutory PDF circular.</li>
          <li>Effective academic session (for example 2026–27) and publication date of the notice.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-[#0f172a]">Review Workflow &amp; Official Notice Disclaimer</h2>
        <p className="text-sm leading-relaxed text-[#475569]">
          Submitted corrections undergo schema validation, duplicate slug checks, and primary-source verification
          before publishing. Unverified claims, promotional rankings, or third-party aggregator screenshots are not
          accepted. TrendingRightNow is an independent informational hub and does not process college applications,
          admission fees, or board exam registrations. Always complete official forms on the relevant authority portal.
        </p>
      </section>

      <div className="flex flex-wrap gap-2.5 text-sm font-medium">
        <Link href="/editorial-policy-and-data-sources/" className="rounded-lg bg-[#f35514] px-4 py-2 text-white hover:bg-[#9a3412]">
          View Data Verification Policy &rarr;
        </Link>
        <Link href="/about/" className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2 text-[#0f172a] hover:border-[#ffcab8] hover:text-[#f35514]">
          About Our Platform
        </Link>
        <Link href="/disclaimer/" className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2 text-[#0f172a] hover:border-[#ffcab8] hover:text-[#f35514]">
          Read Disclaimer
        </Link>
        <Link href="/" className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2 text-[#0f172a] hover:border-[#ffcab8] hover:text-[#f35514]">
          Return Home
        </Link>
      </div>
    </article>
  );
}
