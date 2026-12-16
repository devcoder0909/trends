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
    <article className="card-editorial space-y-5 p-6 sm:p-8">
      <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">About India College &amp; Exam Hub</h1>
      <p className="text-[#475569]">
        India College &amp; Exam Hub is a lightweight, source-transparent education platform built to help students
        across India discover colleges, national and state entrance exams, CBSE and state board updates, scholarships,
        and planning tools without fabricated reviews or clutter.
      </p>
      <h2 className="text-lg font-medium text-[#0f172a]">Verification &amp; Source Attribution</h2>
      <p className="text-sm leading-relaxed text-[#475569]">
        Every profile and guide prioritizes official public records from NTA, CBSE, AISHE, UGC, NIRF, AICTE, NMC,
        NSP, OJEE, SAMS Odisha, and official university websites. When fee structures or placement figures have not been
        directly verified from an official notice, they are marked as unverified rather than estimated.
      </p>
      <p className="flex flex-wrap gap-3">
        <Link href="/colleges/" className="rounded-full bg-[#f1f5f9] px-4 py-2 text-sm font-medium text-[#ff5522] hover:bg-[#e2e8f0]">
          Explore All-India colleges &rarr;
        </Link>
        <Link href="/exams/" className="rounded-full bg-[#f1f5f9] px-4 py-2 text-sm font-medium text-[#0f172a] hover:bg-[#e2e8f0]">
          Browse All-India exams &rarr;
        </Link>
      </p>
    </article>
  );
}
