import type { APIRoute } from 'astro';
import { getDirectoryData } from '../lib/data/repository';
import { buildSearchIndex } from '../lib/search';

export const GET: APIRoute = async () => {
  const { publishedColleges } = await getDirectoryData();
  const index = buildSearchIndex(publishedColleges);

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
