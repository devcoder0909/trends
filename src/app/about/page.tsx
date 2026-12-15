import Link from 'next/link';
import type { Metadata } from 'next';
import { buildNextMetadata } from '@/lib/seo/meta';

export const metadata: Metadata = buildNextMetadata({
  titleCandidates: ['About Odisha College Directory - Data Standards'],
  description:
    'Learn how Odisha College Directory verifies university, engineering, medical, and degree college records from AISHE, UGC, NIRF, OJEE, and SAMS Odisha.',
  pathname: '/about/',
});

export default function AboutPage() {
  return (
    <article className="card-editorial space-y-5 p-6 sm:p-8">
      <h1 className="text-2xl font-semibold tracking-[-0.6px] text-[#0f172a] sm:text-3xl">About Odisha College Directory</h1>
      <p className="text-[#475569]">
        Odisha College Directory is a lightweight, source-transparent higher education platform built to help students
        discover and compare verified institutions across Odisha without fabricated reviews, inflated claims, or clutter.
      </p>
      <h2 className="text-lg font-medium text-[#0f172a]">Verification &amp; Source Attribution</h2>
      <p className="text-sm leading-relaxed text-[#475569]">
        Every institution profile prioritizes official public records from AISHE, UGC, NIRF, AICTE, NMC, OJEE,
        SAMS Odisha, and official university websites. When fee structures or placement figures have not been directly
        verified from an official notice, they are marked as unverified rather than estimated.
      </p>
      <p>
        <Link href="/colleges-odisha/" className="rounded-full bg-[#f1f5f9] px-4 py-2 text-sm font-medium text-[#ff5522] hover:bg-[#e2e8f0]">
          Explore verified Odisha colleges &rarr;
        </Link>
      </p>
    </article>
  );
}
