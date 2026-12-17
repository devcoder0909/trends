import type { MetadataRoute } from 'next';
import { getPublishedColleges, isFlagshipCollege } from '@/lib/data/colleges';
import { getAllProgrammaticCoursePages } from '@/lib/seo/programmatic-taxonomy';
import { getUnifiedCbsePages } from '@/lib/seo/cbse';
import {
  getEntranceExamHubs,
  getInteractiveTools,
  getUnifiedBoardPillars,
} from '@/lib/seo/expansion';
import { getComparisonPages, getUnifiedFlatPages } from '@/lib/seo/pillars';
import { getAllNews } from '@/lib/news';
import { EXAM_SPOKE_SECTIONS, getAllExams } from '@/lib/exams';
import { DEDICATED_BOARD_PROFILES } from '@/lib/seo/india-boards';
import { buildCanonical } from '@/lib/seo/meta';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [colleges, unifiedPages, programmaticCourses, cbsePages, boardPillars, examHubs, interactiveTools, comparisonPages, newsPosts, nationalExams] =
    await Promise.all([
      getPublishedColleges(),
      getUnifiedFlatPages(),
      getAllProgrammaticCoursePages(),
      getUnifiedCbsePages(),
      getUnifiedBoardPillars(),
      getEntranceExamHubs(),
      getInteractiveTools(),
      getComparisonPages(),
      getAllNews(),
      getAllExams(),
    ]);

  const latestCollegeDate =
    colleges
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
      url: buildCanonical('/colleges/'),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: buildCanonical('/colleges/odisha/'),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: buildCanonical('/compare/'),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: buildCanonical('/boards/'),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: buildCanonical('/cbse-board/'),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: buildCanonical('/chse-board/'),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: buildCanonical('/national-scholarship-portal/'),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: buildCanonical('/news/'),
      lastModified: newsPosts[0]?.updatedAt ?? latestCollegeDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: buildCanonical('/exams/'),
      lastModified: latestCollegeDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: buildCanonical('/tools/marks-percentile-estimator/'),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: buildCanonical('/tools/board-percentage-calculator/'),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: 0.85,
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
    {
      url: buildCanonical('/editorial-policy-and-data-sources/'),
      lastModified: '2026-12-14',
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: buildCanonical('/privacy-policy/'),
      lastModified: '2026-12-14',
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: buildCanonical('/disclaimer/'),
      lastModified: '2026-12-14',
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  for (const page of unifiedPages) {
    entries.push({
      url: buildCanonical(`/${page.slug}/`),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority:
        page.slug === 'colleges-odisha' || page.kind === 'pillar-guide'
          ? 0.9
          : 0.85,
    });
  }

  for (const cbse of cbsePages) {
    entries.push({
      url: buildCanonical(`/${cbse.slug}/`),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: cbse.kind === 'cbse-pillar' ? 0.85 : 0.8,
    });
  }

  for (const bp of boardPillars) {
    entries.push({
      url: buildCanonical(`/${bp.slug}/`),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    });
  }

  for (const board of DEDICATED_BOARD_PROFILES) {
    entries.push({
      url: buildCanonical(`/boards/${board.slug}/`),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    });
  }

  for (const exam of nationalExams) {
    entries.push({
      url: buildCanonical(`/exams/${exam.slug}/`),
      lastModified: exam.lastUpdated,
      changeFrequency: 'daily',
      priority: 0.9,
    });
    for (const section of EXAM_SPOKE_SECTIONS) {
      entries.push({
        url: buildCanonical(`/exams/${exam.slug}/${section}/`),
        lastModified: exam.lastUpdated,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }
  }

  for (const exam of examHubs) {
    entries.push({
      url: buildCanonical(exam.fullSlug),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    });
  }

  for (const tool of interactiveTools) {
    entries.push({
      url: buildCanonical(tool.fullSlug),
      lastModified: latestCollegeDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  for (const cmp of comparisonPages) {
    entries.push({
      url: buildCanonical(cmp.fullSlug),
      lastModified: latestCollegeDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  for (const page of programmaticCourses) {
    entries.push({
      url: buildCanonical(page.pathname),
      lastModified: latestCollegeDate,
      changeFrequency: 'weekly',
      priority: page.citySlug ? 0.8 : 0.85,
    });
  }

  for (const post of newsPosts) {
    entries.push({
      url: buildCanonical(post.urlPath),
      lastModified: post.updatedAt,
      changeFrequency: 'daily',
      priority: 0.85,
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

  const seenUrls = new Set<string>();
  return entries.filter((entry) => {
    if (seenUrls.has(entry.url)) return false;
    seenUrls.add(entry.url);
    return true;
  });
}
