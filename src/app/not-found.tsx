import Link from 'next/link';
import type { Metadata } from 'next';
import { buildNextMetadata } from '@/lib/seo/meta';

export const metadata: Metadata = buildNextMetadata({
  titleCandidates: ['Page Not Found - Odisha College Directory'],
  description:
    'The requested college or directory page could not be found. Browse verified Odisha colleges, universities, streams, and cities from our directory.',
  pathname: '/404/',
  noindex: true,
});

export default function NotFound() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
      <h1 className="text-2xl font-extrabold text-slate-900">Page Not Found</h1>
      <p className="mt-2 text-slate-600">
        The college or directory page you requested does not exist or has not met publication verification gates.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/" className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">
          Back to Homepage
        </Link>
        <Link
          href="/colleges-odisha/"
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          Browse All Odisha Colleges
        </Link>
      </div>
    </div>
  );
}
