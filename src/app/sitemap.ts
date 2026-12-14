import type { MetadataRoute } from 'next';
import { getPublishedColleges, isFlagshipCollege } from '@/lib/data/colleges';
import { HUB_DEFINITIONS } from '@/lib/seo/hubs';
import { buildCanonical } from '@/lib/seo/meta';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const colleges = await getPublishedColleges();
  const latestCollegeDate = colleges
    .map((c) => c.lastSubstantiveUpdate)
    .sort()
    .pop() ?? '2026-12-14';

  const entries: MetadataRoute.Sitemap = [
    {
      url: buildCanonical('/'),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: buildCanonical('/about/'),
      lastModified: '2026-12-14',
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: buildCanonical('/contact/'),
      lastModified: '2026-12-14',
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  for (const hub of HUB_DEFINITIONS) {
    entries.push({
      url: buildCanonical(`/${hub.slug}/`),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: hub.slug === 'colleges-odisha' ? 0.9 : 0.85,
    });
  }

  for (const col of colleges) {
    entries.push({
      url: buildCanonical(`/colleges/${col.slug}/`),
      lastModified: col.lastSubstantiveUpdate,
      changeFrequency: 'monthly',
      priority: 0.8,
    });

    if (isFlagshipCollege(col.slug)) {
      for (const tab of ['fees', 'cutoff', 'placements', 'courses'] as const) {
        entries.push({
          url: buildCanonical(`/colleges/${col.slug}/${tab}/`),
          lastModified: col.lastSubstantiveUpdate,
          changeFrequency: 'monthly',
          priority: 0.7,
        });
      }
    }
  }

  return entries;
}
