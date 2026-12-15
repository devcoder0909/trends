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
      <h1 className="text-2xl font-normal tracking-[-0.02em] text-[#0a0b0d] sm:text-3xl">Contact &amp; Data Corrections</h1>
      <p className="text-[#5b616e]">
        Institutional administrators, students, and counselors can submit official correction requests backed by
        official `.ac.in`, `.edu.in`, or `.gov.in` circulars via our public GitHub repository issue tracker.
      </p>
      <p className="text-sm leading-relaxed text-[#5b616e]">
        All updates undergo schema, duplicate, and source-URL verification before publication.
      </p>
      <p>
        <Link href="/" className="rounded-full bg-[#eef0f3] px-4 py-2 text-sm font-medium text-[#0052ff] hover:bg-[#dee1e6]">
          Return to Odisha College Directory &rarr;
        </Link>
      </p>
    </article>
  );
}
