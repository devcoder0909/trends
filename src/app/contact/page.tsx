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
    <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Contact &amp; Data Corrections</h1>
      <p className="text-slate-600">
        Institutional administrators, students, and counselors can submit official correction requests backed by
        official `.ac.in`, `.edu.in`, or `.gov.in` circulars via our public GitHub repository issue tracker.
      </p>
      <p className="text-sm text-slate-600">
        All updates undergo schema, duplicate, and source-URL verification before publication.
      </p>
      <p>
        <Link href="/" className="text-sm font-semibold text-blue-700 hover:underline">
          Return to Odisha College Directory &rarr;
        </Link>
      </p>
    </article>
  );
}
