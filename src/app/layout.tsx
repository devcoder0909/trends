import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});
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
    <html lang="en-IN" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-[#fffefb] text-[#201515]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-[12px] focus:bg-[#ff4f00] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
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

        <footer className="border-t border-[#36342e] bg-[#201515] pt-10 pb-24 text-sm text-[#f8f4f0] md:py-12">
          <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <strong className="font-semibold text-[#fffefb]">{SITE_NAME}</strong>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#c5c0b1]">
                  Independent, source-transparent education hub for <span className="num-mono">{academicSession}</span> — All-India exams &amp; boards plus Odisha&rsquo;s verified college directory. Reviewed by the{' '}
                  <Link prefetch={false} href="/editorial-policy-and-data-sources/" className="font-semibold text-[#fffefb] underline decoration-[#ff4f00] underline-offset-2 hover:text-[#ff4f00]">
                    Editorial Research Desk
                  </Link>{' '}
                  against NIRF, JoSAA, OJEE, SAMS, CBSE, CHSE &amp; official portals. Last Updated: <span className="num-mono">{lastUpdatedDisplay}</span>.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-medium text-[#f8f4f0]">
                <Link prefetch={false} href="/about/" className="transition hover:text-[#ff4f00]">About</Link>
                <Link prefetch={false} href="/editorial-policy-and-data-sources/" className="transition hover:text-[#ff4f00]">Editorial Policy</Link>
                <Link prefetch={false} href="/contact/" className="transition hover:text-[#ff4f00]">Contact</Link>
                <Link prefetch={false} href="/privacy-policy/" className="transition hover:text-[#ff4f00]">Privacy</Link>
                <Link prefetch={false} href="/disclaimer/" className="transition hover:text-[#ff4f00]">Disclaimer</Link>
                <Link prefetch={false} href="/news/" className="transition hover:text-[#ff4f00]">News</Link>
                <a href="/rss.xml" className="transition hover:text-[#ff4f00]">RSS Feed</a>
                <a href="/sitemap.xml" className="transition hover:text-[#ff4f00]">Sitemap</a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[#36342e] pt-5 text-xs text-[#c5c0b1] sm:grid-cols-3 md:grid-cols-6">
              <Link prefetch={false} href="/colleges/" className="transition hover:text-[#fffefb]">All Colleges</Link>
              <Link prefetch={false} href="/colleges/odisha/" className="transition hover:text-[#fffefb]">Odisha Colleges</Link>
              <Link prefetch={false} href="/engineering-colleges-odisha/" className="transition hover:text-[#fffefb]">Engineering</Link>
              <Link prefetch={false} href="/mba-colleges-odisha/" className="transition hover:text-[#fffefb]">Management</Link>
              <Link prefetch={false} href="/bsc-colleges-odisha/" className="transition hover:text-[#fffefb]">Science</Link>
              <Link prefetch={false} href="/colleges-bhubaneswar/" className="transition hover:text-[#fffefb]">Bhubaneswar Colleges</Link>
              <Link prefetch={false} href="/colleges-cuttack/" className="transition hover:text-[#fffefb]">Cuttack Colleges</Link>
              <Link prefetch={false} href="/colleges-rourkela/" className="transition hover:text-[#fffefb]">Rourkela Colleges</Link>
              <Link prefetch={false} href="/colleges-sambalpur/" className="transition hover:text-[#fffefb]">Sambalpur Colleges</Link>
              <Link prefetch={false} href="/colleges-berhampur/" className="transition hover:text-[#fffefb]">Berhampur Colleges</Link>
              <Link prefetch={false} href="/autonomous-colleges-odisha/" className="transition hover:text-[#fffefb]">Autonomous Colleges</Link>
              <Link prefetch={false} href="/btech-colleges-odisha/" className="transition hover:text-[#fffefb]">B.Tech Directory</Link>
              <Link prefetch={false} href="/btech/bhubaneswar/" className="transition hover:text-[#fffefb]">B.Tech Bhubaneswar</Link>
              <Link prefetch={false} href="/top-diploma-colleges-in-bhubaneswar/" className="transition hover:text-[#fffefb]">Diploma Bhubaneswar</Link>
              <Link prefetch={false} href="/bca-colleges-odisha/" className="transition hover:text-[#fffefb]">BCA Directory</Link>
              <Link prefetch={false} href="/mba-colleges-odisha/" className="transition hover:text-[#fffefb]">MBA Directory</Link>
              <Link prefetch={false} href="/cbse-board/" className="transition hover:text-[#fffefb]">CBSE Board Hub</Link>
              <Link prefetch={false} href="/chse-board/" className="transition hover:text-[#fffefb]">CHSE Board Hub</Link>
              <Link prefetch={false} href="/boards/" className="transition hover:text-[#fffefb]">All Boards Hub</Link>
              <Link prefetch={false} href="/compare/" className="transition hover:text-[#fffefb]">Compare Colleges</Link>
              <Link prefetch={false} href="/top-diploma-colleges-in-odisha/" className="transition hover:text-[#fffefb]">Diploma Colleges</Link>
              <Link prefetch={false} href="/ossp-odisha-scholarship-portal/" className="transition hover:text-[#fffefb]">OSSP Scholarship Portal</Link>
              <Link prefetch={false} href="/national-scholarship-portal/" className="transition hover:text-[#fffefb]">National Scholarship Portal (NSP)</Link>
              <Link prefetch={false} href="/schemes/" className="transition hover:text-[#fffefb]">Govt Schemes Hub</Link>{' '}
              <Link prefetch={false} href="/subhadra-yojana-odisha/" className="transition hover:text-[#fffefb]">Subhadra Yojana Odisha</Link>{' '}
              <Link prefetch={false} href="/cm-kisan-odisha/" className="transition hover:text-[#fffefb]">CM-KISAN Odisha</Link>{' '}
              <Link prefetch={false} href="/chse-odisha-plus-2/" className="transition hover:text-[#fffefb]">CHSE Odisha +2</Link>
              <Link prefetch={false} href="/bse-odisha-10th/" className="transition hover:text-[#fffefb]">BSE Odisha 10th</Link>
              <Link prefetch={false} href="/cbse-class-10/" className="transition hover:text-[#fffefb]">CBSE Class 10</Link>
              <Link prefetch={false} href="/cbse-class-12/" className="transition hover:text-[#fffefb]">CBSE Class 12</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
