import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { DirectoryProvider } from '@/components/DirectoryProvider';
import { CompareBar } from '@/components/CompareBar';
import { SiteHeader } from '@/components/SiteHeader';
import { getCompactColleges } from '@/lib/data/colleges';
import { getSeoYear } from '@/lib/seo/year';
import { SITE_NAME, SITE_URL } from '@/lib/seo/meta';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} - Verified Colleges in Odisha`,
  description:
    'Discover verified government and private colleges in Odisha. Compare NIRF rankings, entrance exams, approved courses, and official institution websites.',
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const compactColleges = await getCompactColleges();
  const { academicSession, lastUpdatedDisplay } = getSeoYear();

  return (
    <html lang="en-IN">
      <body className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#0f766e] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <SiteHeader colleges={compactColleges} siteName={SITE_NAME} />

        <DirectoryProvider colleges={compactColleges}>
          <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8">
            {children}
          </main>
          <CompareBar />
        </DirectoryProvider>

        <footer className="border-t border-[#e2e8f0] bg-[#f8fafc] py-12 text-sm text-[#475569]">
          <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <strong className="font-semibold text-[#0f172a]">{SITE_NAME}</strong>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#64748b]">
                  Source-transparent directory for <span className="num-mono">{academicSession}</span> admissions across JoSAA, OJEE, NEET-UG, CAT, and SAMS Odisha.
                  Last Updated: <span className="num-mono">{lastUpdatedDisplay}</span>.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-medium text-[#475569]">
                <Link href="/about/" className="hover:text-[#0f766e]">About</Link>
                <Link href="/editorial-policy-and-data-sources/" className="hover:text-[#0f766e]">Editorial Policy</Link>
                <Link href="/contact/" className="hover:text-[#0f766e]">Contact</Link>
                <Link href="/privacy-policy/" className="hover:text-[#0f766e]">Privacy</Link>
                <Link href="/disclaimer/" className="hover:text-[#0f766e]">Disclaimer</Link>
                <Link href="/sitemap.xml" className="hover:text-[#0f766e]">Sitemap</Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[#e2e8f0] pt-5 text-xs text-[#475569] sm:grid-cols-3 md:grid-cols-6">
              <Link href="/colleges-bhubaneswar/" className="hover:text-[#0f766e]">Bhubaneswar Colleges</Link>
              <Link href="/colleges-cuttack/" className="hover:text-[#0f766e]">Cuttack Colleges</Link>
              <Link href="/colleges-rourkela/" className="hover:text-[#0f766e]">Rourkela Colleges</Link>
              <Link href="/colleges-sambalpur/" className="hover:text-[#0f766e]">Sambalpur Colleges</Link>
              <Link href="/colleges-berhampur/" className="hover:text-[#0f766e]">Berhampur Colleges</Link>
              <Link href="/autonomous-colleges-odisha/" className="hover:text-[#0f766e]">Autonomous Colleges</Link>
              <Link href="/btech-colleges-odisha/" className="hover:text-[#0f766e]">BTech Colleges</Link>
              <Link href="/bca-colleges-odisha/" className="hover:text-[#0f766e]">BCA Colleges</Link>
              <Link href="/bsc-colleges-odisha/" className="hover:text-[#0f766e]">BSc Colleges</Link>
              <Link href="/private-colleges-odisha/" className="hover:text-[#0f766e]">Private Colleges</Link>
              <Link href="/cbse-board/" className="hover:text-[#0f766e]">CBSE Board Hub</Link>
              <Link href="/chse-board/" className="hover:text-[#0f766e]">CHSE Board Hub</Link>
              <Link href="/ossp-odisha-scholarship-portal/" className="hover:text-[#0f766e]">OSSP Scholarship Portal</Link>
              <Link href="/national-scholarship-portal/" className="hover:text-[#0f766e]">National Scholarship Portal (NSP)</Link>
              <Link href="/chse-odisha-plus-2/" className="hover:text-[#0f766e]">CHSE Odisha +2</Link>
              <Link href="/bse-odisha-10th/" className="hover:text-[#0f766e]">BSE Odisha 10th</Link>
              <Link href="/cbse-class-10/" className="hover:text-[#0f766e]">CBSE Class 10</Link>
              <Link href="/cbse-class-12/" className="hover:text-[#0f766e]">CBSE Class 12</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
