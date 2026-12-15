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
    <div className="card-editorial p-8">
      <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a]">Page Not Found</h1>
      <p className="mt-2 text-[#475569]">
        The college or directory page you requested does not exist or has not met publication verification gates.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/" className="rounded-lg bg-[#0f766e] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#115e59]">
          Back to Homepage
        </Link>
        <Link
          href="/colleges-odisha/"
          className="rounded-full bg-[#f1f5f9] px-5 py-2.5 text-sm font-medium text-[#0f172a] transition hover:bg-[#e2e8f0]"
        >
          Browse All Odisha Colleges
        </Link>
      </div>
    </div>
  );
}
