import Link from 'next/link';
import type { CollegeRecord } from '@/lib/data/types';
import { isFlagshipCollege } from '@/lib/data/colleges';
import { buildCanonical } from '@/lib/seo/meta';
import { getSeoYear } from '@/lib/seo/year';
import { Breadcrumbs } from './Breadcrumbs';
import { CollegeActions } from './CollegeActions';

interface Props {
  college: CollegeRecord;
  activeTab: 'overview' | 'fees' | 'cutoff' | 'placements' | 'courses';
  h1: string;
  subtitle: string;
  children: React.ReactNode;
}

export function CollegeShell({ college, activeTab, h1, subtitle, children }: Props) {
  const { academicSession, lastUpdatedDisplay } = getSeoYear();
  const focusName = college.shortName || college.name;
  const isFlagship = isFlagshipCollege(college.slug);
  const naac = college.accreditations.find((a) => a.body === 'NAAC');
  const nirf = college.rankings.find((r) => r.framework === 'NIRF');

  const breadcrumbs = [
    { name: 'Home', url: buildCanonical('/') },
    { name: 'Colleges in Odisha', url: buildCanonical('/colleges-odisha/') },
    { name: focusName, url: buildCanonical(`/colleges/${college.slug}/`) },
    ...(activeTab !== 'overview'
      ? [
          {
            name: activeTab.charAt(0).toUpperCase() + activeTab.slice(1),
            url: buildCanonical(`/colleges/${college.slug}/${activeTab}/`),
          },
        ]
      : []),
  ];

  const tabs: Array<{ key: Props['activeTab']; label: string; href: string }> = [
    { key: 'overview', label: 'Overview', href: `/colleges/${college.slug}/` },
    ...(isFlagship
      ? [
          { key: 'courses' as const, label: 'Courses', href: `/colleges/${college.slug}/courses/` },
          { key: 'fees' as const, label: 'Fees', href: `/colleges/${college.slug}/fees/` },
          { key: 'cutoff' as const, label: 'Cutoff', href: `/colleges/${college.slug}/cutoff/` },
          { key: 'placements' as const, label: 'Placements', href: `/colleges/${college.slug}/placements/` },
        ]
      : []),
  ];

  return (
    <div className="space-y-6">
      <Breadcrumbs items={breadcrumbs} />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span
            className={`rounded-full border px-2.5 py-0.5 ${
              college.ownership === 'Government'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-blue-200 bg-blue-50 text-blue-800'
            }`}
          >
            {college.ownership}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-slate-700">
            {college.institutionType}
          </span>
          {naac && (
            <span className="rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-green-800">
              NAAC {naac.gradeOrStatus}
            </span>
          )}
          {nirf && (
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-indigo-800">
              NIRF {nirf.year} {nirf.category} {nirf.rank ? `#${nirf.rank}` : `(${nirf.rankBand})`}
            </span>
          )}
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-slate-600">
            Session {academicSession} · Updated {lastUpdatedDisplay}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{h1}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">{subtitle}</p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <CollegeActions slug={college.slug} name={focusName} />

          {college.officialWebsite && (
            <a
              href={college.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
            >
              Visit Official Website ({new URL(college.officialWebsite).hostname}) &rarr;
            </a>
          )}
        </div>

        {tabs.length > 1 && (
          <nav aria-label="College sections" className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
            {tabs.map((t) => (
              <Link
                key={t.key}
                href={t.href}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeTab === t.key
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {t.label}
              </Link>
            ))}
          </nav>
        )}
      </section>

      {children}
    </div>
  );
}
