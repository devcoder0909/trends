import Link from 'next/link';
import type { Metadata } from 'next';
import { getCompactColleges } from '@/lib/data/colleges';
import { HUB_DEFINITIONS } from '@/lib/seo/hubs';
import { buildNextMetadata, SITE_NAME, SITE_URL } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { buildWebsiteSchema } from '@/lib/schema/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { DirectoryClient } from '@/components/DirectoryClient';

export function generateMetadata(): Metadata {
  const { currentYear, academicSession } = getSeoYear();
  return buildNextMetadata({
    titleCandidates: [
      `Odisha College Directory ${currentYear} - Top Colleges & Fees`,
      `Top Colleges in Odisha ${currentYear} - Fees & Cutoffs`,
    ],
    description: `Explore verified government and private colleges in Odisha for ${academicSession}. Compare NIRF rankings, total fees, placements, and entrance exams.`,
    pathname: '/',
  });
}

export default async function HomePage() {
  const colleges = await getCompactColleges();
  const { currentYear, academicSession, lastUpdatedDisplay } = getSeoYear();
  const streamHubs = HUB_DEFINITIONS.filter((h) => h.kind === 'stream' || h.kind === 'institution' || h.kind === 'ownership');
  const cityHubs = HUB_DEFINITIONS.filter((h) => h.kind === 'city');

  return (
    <div className="space-y-8">
      <JsonLd schemas={[buildWebsiteSchema(SITE_URL, SITE_NAME)]} />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-800 border border-emerald-200">
            {colleges.length} Verified Institutions
          </span>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-800 border border-blue-200">
            Session {academicSession}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 border border-slate-200">
            Last Updated: {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Top Colleges in Odisha {currentYear} - Govt, Private &amp; INI Directory
        </h1>
        <p className="mt-3 max-w-3xl text-base text-slate-600">
          Discover, filter, and compare Odisha&apos;s verified engineering, medical, MBA, MCA, BCA, BSc, and autonomous degree
          colleges across JoSAA, OJEE, NEET-UG, CAT, and SAMS Odisha admission portals.
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link
            href="/colleges-odisha/"
            className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Browse All {colleges.length} Colleges
          </Link>
          <Link
            href="/government-colleges-odisha/"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Government Colleges
          </Link>
          <Link
            href="/private-colleges-odisha/"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Private &amp; Deemed
          </Link>
        </div>
      </section>

      <section aria-label="Browse by stream and institution category">
        <h2 className="mb-3 text-xl font-bold text-slate-900">Browse Odisha Colleges by Stream &amp; Category</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {streamHubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/${hub.slug}/`}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-blue-400"
            >
              <div className="font-bold text-slate-900">{hub.label}</div>
              <div className="mt-1 text-xs text-slate-500">Exams: {hub.defaultExams.slice(0, 3).join(', ')}</div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Browse by Odisha city">
        <h2 className="mb-3 text-xl font-bold text-slate-900">Major Education Hubs in Odisha</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {cityHubs.map((hub) => (
            <Link
              key={hub.slug}
              href={`/${hub.slug}/`}
              className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-xs transition hover:border-blue-400"
            >
              <div className="font-bold text-slate-900">{hub.shortLabel}</div>
              <div className="mt-1 text-xs text-blue-700">Explore &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <DirectoryClient
        colleges={colleges}
        heading={`Search, Filter & Compare Odisha Colleges (${academicSession})`}
      />
    </div>
  );
}
