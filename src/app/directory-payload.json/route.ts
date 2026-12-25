import { NextResponse } from 'next/server';
import { getRankingDirectoryPayload } from '@/lib/data/course-rankings';

export const dynamic = 'force-static';

export async function GET() {
  const { colleges, courseTabs } = await getRankingDirectoryPayload();
  const courseRankings = Object.fromEntries(courseTabs.map((t) => [t.slugKey, t]));

  return NextResponse.json(
    { colleges, courseRankings },
    {
      headers: {
        'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      },
    },
  );
}
