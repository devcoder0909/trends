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
    <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">About Odisha College Directory</h1>
      <p className="text-slate-600">
        Odisha College Directory is a lightweight, source-transparent higher education platform built to help students
        discover and compare verified institutions across Odisha without fabricated reviews, inflated claims, or clutter.
      </p>
      <h2 className="text-lg font-bold text-slate-900">Verification &amp; Source Attribution</h2>
      <p className="text-sm text-slate-600">
        Every institution profile prioritizes official public records from AISHE, UGC, NIRF, AICTE, NMC, OJEE,
        SAMS Odisha, and official university websites. When fee structures or placement figures have not been directly
        verified from an official notice, they are marked as unverified rather than estimated.
      </p>
      <p>
        <Link href="/colleges-odisha/" className="text-sm font-semibold text-blue-700 hover:underline">
          Explore verified Odisha colleges &rarr;
        </Link>
      </p>
    </article>
  );
}
