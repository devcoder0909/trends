import Link from 'next/link';
import type { Metadata } from 'next';
import { buildNextMetadata } from '@/lib/seo/meta';

export const metadata: Metadata = buildNextMetadata({
  titleCandidates: ['Page Not Found - India College & Exam Hub'],
  description:
    'The requested page could not be found. Browse India colleges, entrance exams, CBSE and state boards, news, and scholarship guides.',
  pathname: '/404/',
  noindex: true,
});

export default function NotFound() {
  return (
    <div className="card-editorial p-8">
      <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a]">Page Not Found</h1>
      <p className="mt-2 text-[#475569]">
        The college, exam, or guide page you requested does not exist or has not met publication verification gates.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/" className="rounded-lg bg-[#ff5522] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#e04416]">
          Back to Homepage
        </Link>
        <Link
          href="/colleges/"
          className="rounded-full bg-[#f1f5f9] px-5 py-2.5 text-sm font-medium text-[#0f172a] transition hover:bg-[#e2e8f0]"
        >
          Browse All-India Colleges
        </Link>
      </div>
    </div>
  );
}
