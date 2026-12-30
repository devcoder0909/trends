import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { DirectoryProvider } from '@/components/DirectoryProvider';
import { WebMcpProvider } from '@/components/WebMcpProvider';
import { CompareBar } from '@/components/CompareBar';
import { GlobalHorizontalScroll } from '@/components/GlobalHorizontalScroll';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { SiteHeader } from '@/components/SiteHeader';
import { getSeoYear } from '@/lib/seo/year';
import { SITE_NAME, SITE_URL } from '@/lib/seo/meta';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} - Colleges, Exams, Boards & News in India`,
  description:
    'Explore colleges, All-India entrance exams, CBSE & state boards, scholarships, calculators, and verified education news across India.',
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { academicSession, lastUpdatedDisplay } = getSeoYear();

  return (
    <html lang="en-IN">
      <body className="flex min-h-screen flex-col bg-[#f8fafc] text-[#0f172a]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#c2410c] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <DirectoryProvider>
          <GlobalHorizontalScroll />
          <SiteHeader siteName={SITE_NAME} />
          <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-3 py-4 pb-16 sm:px-6 sm:py-5 md:pb-12 lg:px-8">
            {children}
          </main>
          <CompareBar />
          <MobileBottomNav />
          <WebMcpProvider />
        </DirectoryProvider>

        <footer className="border-t border-[#e2e8f0] bg-[#f8fafc] pt-10 pb-24 text-sm text-[#475569] md:py-12">
          <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <strong className="font-semibold text-[#0f172a]">{SITE_NAME}</strong>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#475569]">
                  Source-transparent India education hub for <span className="num-mono">{academicSession}</span> admissions across JEE Main, NEET UG, CUET, GATE, CLAT, CBSE, CHSE, JoSAA, OJEE, and SAMS Odisha.
                  Last Updated: <span className="num-mono">{lastUpdatedDisplay}</span>.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-medium text-[#475569]">
                <Link prefetch={false} href="/about/" className="hover:text-[#c2410c]">About</Link>
                <Link prefetch={false} href="/editorial-policy-and-data-sources/" className="hover:text-[#c2410c]">Editorial Policy</Link>
                <Link prefetch={false} href="/contact/" className="hover:text-[#c2410c]">Contact</Link>
                <Link prefetch={false} href="/privacy-policy/" className="hover:text-[#c2410c]">Privacy</Link>
                <Link prefetch={false} href="/disclaimer/" className="hover:text-[#c2410c]">Disclaimer</Link>
                <Link prefetch={false} href="/news/" className="hover:text-[#c2410c]">News</Link>
                <a href="/rss.xml" className="hover:text-[#c2410c]">RSS Feed</a>
                <a href="/sitemap.xml" className="hover:text-[#c2410c]">Sitemap</a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[#e2e8f0] pt-5 text-xs text-[#475569] sm:grid-cols-3 md:grid-cols-6">
              <Link prefetch={false} href="/colleges/" className="hover:text-[#c2410c]">All Colleges</Link>
              <Link prefetch={false} href="/colleges/odisha/" className="hover:text-[#c2410c]">Odisha Colleges</Link>
              <Link prefetch={false} href="/engineering-colleges-odisha/" className="hover:text-[#c2410c]">Engineering</Link>
              <Link prefetch={false} href="/mba-colleges-odisha/" className="hover:text-[#c2410c]">Management</Link>
              <Link prefetch={false} href="/bsc-colleges-odisha/" className="hover:text-[#c2410c]">Science</Link>
              <Link prefetch={false} href="/colleges-bhubaneswar/" className="hover:text-[#c2410c]">Bhubaneswar Colleges</Link>
              <Link prefetch={false} href="/colleges-cuttack/" className="hover:text-[#c2410c]">Cuttack Colleges</Link>
              <Link prefetch={false} href="/colleges-rourkela/" className="hover:text-[#c2410c]">Rourkela Colleges</Link>
              <Link prefetch={false} href="/colleges-sambalpur/" className="hover:text-[#c2410c]">Sambalpur Colleges</Link>
              <Link prefetch={false} href="/colleges-berhampur/" className="hover:text-[#c2410c]">Berhampur Colleges</Link>
              <Link prefetch={false} href="/autonomous-colleges-odisha/" className="hover:text-[#c2410c]">Autonomous Colleges</Link>
              <Link prefetch={false} href="/btech-colleges-odisha/" className="hover:text-[#c2410c]">B.Tech Directory</Link>
              <Link prefetch={false} href="/bca-colleges-odisha/" className="hover:text-[#c2410c]">BCA Directory</Link>
              <Link prefetch={false} href="/mba-colleges-odisha/" className="hover:text-[#c2410c]">MBA Directory</Link>
              <Link prefetch={false} href="/cbse-board/" className="hover:text-[#c2410c]">CBSE Board Hub</Link>
              <Link prefetch={false} href="/chse-board/" className="hover:text-[#c2410c]">CHSE Board Hub</Link>
              <Link prefetch={false} href="/boards/" className="hover:text-[#c2410c]">All Boards Hub</Link>
              <Link prefetch={false} href="/compare/" className="hover:text-[#c2410c]">Compare Colleges</Link>
              <Link prefetch={false} href="/top-diploma-colleges-in-odisha/" className="hover:text-[#c2410c]">Diploma Colleges</Link>
              <Link prefetch={false} href="/ossp-odisha-scholarship-portal/" className="hover:text-[#c2410c]">OSSP Scholarship Portal</Link>
              <Link prefetch={false} href="/national-scholarship-portal/" className="hover:text-[#c2410c]">National Scholarship Portal (NSP)</Link>
              <Link prefetch={false} href="/schemes/" className="hover:text-[#c2410c]">Govt Schemes Hub</Link>{' '}
              <Link prefetch={false} href="/subhadra-yojana-odisha/" className="hover:text-[#c2410c]">Subhadra Yojana Odisha</Link>{' '}
              <Link prefetch={false} href="/cm-kisan-odisha/" className="hover:text-[#c2410c]">CM-KISAN Odisha</Link>{' '}
              <Link prefetch={false} href="/chse-odisha-plus-2/" className="hover:text-[#c2410c]">CHSE Odisha +2</Link>
              <Link prefetch={false} href="/bse-odisha-10th/" className="hover:text-[#c2410c]">BSE Odisha 10th</Link>
              <Link prefetch={false} href="/cbse-class-10/" className="hover:text-[#c2410c]">CBSE Class 10</Link>
              <Link prefetch={false} href="/cbse-class-12/" className="hover:text-[#c2410c]">CBSE Class 12</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
