import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { DirectoryProvider } from '@/components/DirectoryProvider';
import { CompareBar } from '@/components/CompareBar';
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
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-blue-700 focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-slate-900">
              <span className="inline-grid h-8 w-8 place-items-center rounded-lg bg-blue-700 text-xs font-extrabold text-white">
                OC
              </span>
              <span>{SITE_NAME}</span>
            </Link>

            <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600">
              <Link href="/colleges-odisha/" className="hover:text-blue-700">
                All Colleges
              </Link>
              <Link href="/engineering-colleges-odisha/" className="hover:text-blue-700">
                Engineering
              </Link>
              <Link href="/medical-colleges-odisha/" className="hover:text-blue-700">
                Medical
              </Link>
              <Link href="/mba-colleges-odisha/" className="hover:text-blue-700">
                MBA
              </Link>
              <Link href="/mca-colleges-odisha/" className="hover:text-blue-700">
                MCA
              </Link>
              <Link href="/universities-odisha/" className="hover:text-blue-700">
                Universities
              </Link>
              <Link href="/government-colleges-odisha/" className="hover:text-blue-700">
                Govt Colleges
              </Link>
              <Link href="/cbse-board/" className="font-semibold text-indigo-700 hover:text-indigo-900">
                CBSE 10th/12th
              </Link>
              <Link href="/chse-odisha-board/" className="font-semibold text-teal-700 hover:text-teal-900">
                CHSE +2 / 10th
              </Link>
              <Link href="/ossp-odisha-scholarship-portal/" className="font-semibold text-emerald-700 hover:text-emerald-900">
                OSSP Scholarships
              </Link>
              <Link href="/national-scholarship-portal/" className="font-semibold text-blue-700 hover:text-blue-900">
                NSP Portal
              </Link>
            </nav>
          </div>
        </header>

        <DirectoryProvider colleges={compactColleges}>
          <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24">
            {children}
          </main>
          <CompareBar />
        </DirectoryProvider>

        <footer className="border-t border-slate-200 bg-white py-8 text-sm text-slate-600">
          <div className="mx-auto max-w-6xl space-y-5 px-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <strong className="text-slate-900">{SITE_NAME}</strong>
                <p className="mt-1 max-w-xl text-xs text-slate-500">
                  Source-transparent directory for {academicSession} admissions across JoSAA, OJEE, NEET-UG, CAT, and SAMS Odisha.
                  Last Updated: {lastUpdatedDisplay}.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-medium">
                <Link href="/about/" className="hover:text-blue-700">About</Link>
                <Link href="/editorial-policy-and-data-sources/" className="hover:text-blue-700">Editorial Policy</Link>
                <Link href="/contact/" className="hover:text-blue-700">Contact</Link>
                <Link href="/privacy-policy/" className="hover:text-blue-700">Privacy</Link>
                <Link href="/disclaimer/" className="hover:text-blue-700">Disclaimer</Link>
                <Link href="/sitemap.xml" className="hover:text-blue-700">Sitemap</Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-xs sm:grid-cols-3 md:grid-cols-6">
              <Link href="/colleges-bhubaneswar/" className="hover:text-blue-700">Bhubaneswar Colleges</Link>
              <Link href="/colleges-cuttack/" className="hover:text-blue-700">Cuttack Colleges</Link>
              <Link href="/colleges-rourkela/" className="hover:text-blue-700">Rourkela Colleges</Link>
              <Link href="/colleges-sambalpur/" className="hover:text-blue-700">Sambalpur Colleges</Link>
              <Link href="/colleges-berhampur/" className="hover:text-blue-700">Berhampur Colleges</Link>
              <Link href="/autonomous-colleges-odisha/" className="hover:text-blue-700">Autonomous Colleges</Link>
              <Link href="/btech-colleges-odisha/" className="hover:text-blue-700">BTech Colleges</Link>
              <Link href="/bca-colleges-odisha/" className="hover:text-blue-700">BCA Colleges</Link>
              <Link href="/bsc-colleges-odisha/" className="hover:text-blue-700">BSc Colleges</Link>
              <Link href="/private-colleges-odisha/" className="hover:text-blue-700">Private Colleges</Link>
              <Link href="/cbse-board/" className="hover:text-blue-700">CBSE 10th &amp; 12th Hub</Link>
              <Link href="/chse-odisha-board/" className="hover:text-blue-700">CHSE +2 &amp; BSE 10th</Link>
              <Link href="/ossp-odisha-scholarship-portal/" className="hover:text-blue-700">OSSP Scholarship Portal</Link>
              <Link href="/national-scholarship-portal/" className="hover:text-blue-700">National Scholarship Portal (NSP)</Link>
              <Link href="/chse-odisha-plus-2/" className="hover:text-blue-700">CHSE Odisha +2</Link>
              <Link href="/bse-odisha-10th/" className="hover:text-blue-700">BSE Odisha 10th</Link>
              <Link href="/cbse-class-10/" className="hover:text-blue-700">CBSE Class 10</Link>
              <Link href="/cbse-class-12/" className="hover:text-blue-700">CBSE Class 12</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
