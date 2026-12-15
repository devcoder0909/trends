import Link from 'next/link';
import type { Metadata } from 'next';
import { buildNextMetadata } from '@/lib/seo/meta';

export const metadata: Metadata = buildNextMetadata({
  titleCandidates: ['Contact & Data Corrections - Odisha Directory'],
  description:
    'Report official fee updates, affiliation changes, or college listing corrections to the Odisha College Directory data verification team.',
  pathname: '/contact/',
});

export default function ContactPage() {
  return (
    <article className="card-editorial space-y-5 p-6 sm:p-8">
      <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">Contact &amp; Data Corrections</h1>
      <p className="text-[#475569]">
        Institutional administrators, students, and counselors can submit official correction requests backed by
        official `.ac.in`, `.edu.in`, or `.gov.in` circulars via our public GitHub repository issue tracker.
      </p>
      <p className="text-sm leading-relaxed text-[#475569]">
        All updates undergo schema, duplicate, and source-URL verification before publication.
      </p>
      <p>
        <Link href="/" className="rounded-full bg-[#f1f5f9] px-4 py-2 text-sm font-medium text-[#0f766e] hover:bg-[#e2e8f0]">
          Return to Odisha College Directory &rarr;
        </Link>
      </p>
    </article>
  );
}
