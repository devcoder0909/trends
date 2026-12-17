import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import { buildCanonical } from '@/lib/seo/meta';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Indexing Queue & Audit Status: Admin Dashboard',
  description:
    'Internal noindex monitoring dashboard tracking discovered URLs, sitemap coverage, orphan checks, and Google Search Console inspection queue status.',
  robots: { index: false, follow: false },
  alternates: { canonical: buildCanonical('/admin/indexing/') },
};

interface SitemapStatusEntry {
  url: string;
  status: string;
  httpStatus?: number;
  at?: string;
  error?: string;
}

interface IndexingSummary {
  generatedAt?: string;
  siteUrl?: string;
  totals?: {
    discoveredHtml: number;
    eligible: number;
    inSitemap: number;
    missingFromSitemap: number;
    orphans: number;
    noindex: number;
    canonicalMismatch: number;
    h1Issues: number;
    pendingQueue: number;
    gscPass: number;
    gscNonPass: number;
    uninspected: number;
    failedRetries: number;
  };
  sitemaps?: string[];
  missingFromSitemapUrls?: string[];
  orphanUrls?: string[];
  gsc?: {
    status: string;
    property: string | null;
    lastSyncAt: string | null;
    lastAttemptAt?: string | null;
    inspectedThisRun?: number;
    inspectionErrorsThisRun?: number;
    sitemapsSubmitted?: SitemapStatusEntry[];
    note?: string;
  };
}

function loadSummary(): IndexingSummary | null {
  const summaryPath = path.resolve(process.cwd(), 'data/seo/indexing-summary.json');
  try {
    return JSON.parse(fs.readFileSync(summaryPath, 'utf8')) as IndexingSummary;
  } catch {
    return null;
  }
}

export default function AdminIndexingPage() {
  const summary = loadSummary();
  const t = summary?.totals;
  const gsc = summary?.gsc;

  const statusTone =
    gsc?.status === 'connected'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
      : gsc?.status === 'partial_error' || gsc?.status === 'error'
        ? 'border-red-200 bg-red-50 text-red-800'
        : 'border-amber-200 bg-amber-50 text-amber-800';

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-[#e2e8f0] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
              Internal Operations · Noindex
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#0f172a]">
              SEO Indexing Queue &amp; Audit Dashboard
            </h1>
          </div>
          <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusTone}`}>
            GSC: {gsc?.status || 'not_audited_yet'}
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#475569]">
          This read-only build snapshot tracks discovered static routes, sitemap coverage, internal orphan checks, and
          Google Search Console (GSC) URL Inspection backlog state. No API keys or live credentials are exposed in the
          frontend.
        </p>
        <div className="mt-4 rounded-lg border border-[#ffcab8] bg-[#fff3ee] p-3 text-xs leading-relaxed text-[#7c2d12]">
          <strong>Compliance policy:</strong> Google&apos;s Indexing API v3 (<code>indexing.googleapis.com</code>) is
          restricted to <code>JobPosting</code> and <code>BroadcastEvent</code> pages. This site submits URLs via the{' '}
          <strong>GSC Sitemaps API</strong>, monitors coverage via the rate-limited{' '}
          <strong>URL Inspection API</strong>, and pings IndexNow for Bing/Copilot discovery. Sitemap submission guides
          crawling and does not guarantee immediate indexing.
        </div>
      </div>

      {!summary || !t ? (
        <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 text-sm text-[#475569]">
          No audit snapshot found yet. Run <code className="rounded bg-[#f1f5f9] px-1.5 py-0.5">npm run seo:audit</code>{' '}
          after building to populate <code>data/seo/indexing-summary.json</code> and{' '}
          <code>reports/seo-indexing-backlog.csv</code>.
        </div>
      ) : (
        <>
          <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Total Discovered HTML', value: t.discoveredHtml },
              { label: 'Eligible (Indexable)', value: t.eligible },
              { label: 'In Sitemaps', value: t.inSitemap },
              { label: 'Missing From Sitemap', value: t.missingFromSitemap },
              { label: 'Orphan Pages (0 main inlinks)', value: t.orphans },
              { label: 'Noindex Pages', value: t.noindex },
              { label: 'Pending Inspection Queue', value: t.pendingQueue },
              { label: 'Failed Retries', value: t.failedRetries },
            ].map((card) => (
              <div key={card.label} className="rounded-xl border border-[#e2e8f0] bg-white p-4">
                <div className="text-xs font-medium text-[#64748b]">{card.label}</div>
                <div className="num-mono mt-1 text-2xl font-bold text-[#0f172a]">{card.value}</div>
              </div>
            ))}
          </section>

          <section className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-5">
              <h2 className="text-base font-bold text-[#0f172a]">GSC Inspection Breakdown</h2>
              <div className="data-table mt-3 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-[#f1f5f9]">
                    <tr>
                      <th className="py-2 font-medium text-[#475569]">Property</th>
                      <td className="py-2 text-[#0f172a]">{gsc?.property || 'Not connected'}</td>
                    </tr>
                    <tr>
                      <th className="py-2 font-medium text-[#475569]">Last Sync</th>
                      <td className="py-2 text-[#0f172a]">{gsc?.lastSyncAt || 'Never run'}</td>
                    </tr>
                    <tr>
                      <th className="py-2 font-medium text-[#475569]">Indexed (PASS)</th>
                      <td className="num-mono py-2 font-semibold text-emerald-700">{t.gscPass}</td>
                    </tr>
                    <tr>
                      <th className="py-2 font-medium text-[#475569]">Not Indexed / Non-PASS</th>
                      <td className="num-mono py-2 font-semibold text-amber-700">{t.gscNonPass}</td>
                    </tr>
                    <tr>
                      <th className="py-2 font-medium text-[#475569]">Uninspected Eligible</th>
                      <td className="num-mono py-2 font-semibold text-[#0f172a]">{t.uninspected}</td>
                    </tr>
                    <tr>
                      <th className="py-2 font-medium text-[#475569]">Canonical / H1 Issues</th>
                      <td className="num-mono py-2 text-[#0f172a]">
                        {t.canonicalMismatch} canonical · {t.h1Issues} H1
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {gsc?.note && <p className="mt-3 text-xs text-[#64748b]">{gsc.note}</p>}
            </div>

            <div className="rounded-xl border border-[#e2e8f0] bg-white p-5">
              <h2 className="text-base font-bold text-[#0f172a]">Sitemaps &amp; Snapshot</h2>
              <p className="mt-1 text-xs text-[#64748b]">
                Snapshot generated: <span className="num-mono">{summary.generatedAt || 'unknown'}</span>
              </p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {(summary.sitemaps || []).map((sm) => (
                  <li key={sm} className="flex items-center justify-between rounded-lg bg-[#f8fafc] px-3 py-1.5">
                    <a href={`/${sm}`} className="font-medium text-[#0f172a] hover:text-[#f35514]">
                      /{sm}
                    </a>
                    <span className="text-[11px] font-semibold text-emerald-700">Generated</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {((summary.missingFromSitemapUrls && summary.missingFromSitemapUrls.length > 0) ||
            (summary.orphanUrls && summary.orphanUrls.length > 0)) && (
            <section className="grid gap-4 lg:grid-cols-2">
              {summary.missingFromSitemapUrls && summary.missingFromSitemapUrls.length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-white p-5">
                  <h2 className="text-sm font-bold text-[#0f172a]">Missing From Sitemaps</h2>
                  <ul className="mt-2 space-y-1 text-xs text-[#475569]">
                    {summary.missingFromSitemapUrls.map((u) => (
                      <li key={u} className="truncate font-mono">
                        {u}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {summary.orphanUrls && summary.orphanUrls.length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-white p-5">
                  <h2 className="text-sm font-bold text-[#0f172a]">Orphan Pages (0 main inlinks)</h2>
                  <ul className="mt-2 space-y-1 text-xs text-[#475569]">
                    {summary.orphanUrls.map((u) => (
                      <li key={u} className="truncate font-mono">
                        {u}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}
        </>
      )}

      <section className="rounded-xl border border-[#e2e8f0] bg-white p-5">
        <h2 className="text-base font-bold text-[#0f172a]">CLI Commands &amp; Workflow</h2>
        <div className="mt-3 space-y-2 text-xs text-[#334155]">
          <div className="rounded-lg bg-[#f8fafc] p-3 font-mono">npm run seo:audit</div>
          <div className="rounded-lg bg-[#f8fafc] p-3 font-mono">npm run seo:gsc-sync:dry</div>
          <div className="rounded-lg bg-[#f8fafc] p-3 font-mono">npm run seo:gsc-sync</div>
        </div>
        <div className="mt-4">
          <Link prefetch={false} href="/" className="text-xs font-semibold text-[#f35514] hover:underline">
            Return to India College &amp; Exam Hub Home
          </Link>
        </div>
      </section>
    </div>
  );
}
