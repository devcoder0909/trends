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
      <h1 className="text-2xl font-normal tracking-[-0.02em] text-[#0a0b0d]">Page Not Found</h1>
      <p className="mt-2 text-[#5b616e]">
        The college or directory page you requested does not exist or has not met publication verification gates.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/" className="rounded-full bg-[#0052ff] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#003ecc]">
          Back to Homepage
        </Link>
        <Link
          href="/colleges-odisha/"
          className="rounded-full bg-[#eef0f3] px-5 py-2.5 text-sm font-medium text-[#0a0b0d] transition hover:bg-[#dee1e6]"
        >
          Browse All Odisha Colleges
        </Link>
      </div>
    </div>
  );
}
