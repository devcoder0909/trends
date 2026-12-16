import fs from 'node:fs/promises';
import path from 'node:path';
import { getAllNews } from '@/lib/news';
import { buildCanonical, SITE_NAME, SITE_URL } from '@/lib/seo/meta';

export const dynamic = 'force-static';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const posts = await getAllNews();
  const lastBuildDate =
    posts[0]?.updatedAt
      ? new Date(`${posts[0].updatedAt}T00:00:00Z`).toUTCString()
      : new Date().toUTCString();

  const itemsXml: string[] = [];
  for (const post of posts) {
    const link = buildCanonical(post.urlPath);
    const pubDate = new Date(`${post.publishedAt}T00:00:00Z`).toUTCString();
    let mediaLines: string[] = [];

    if (post.image) {
      const imageUrl = post.image.startsWith('http') ? post.image : `${SITE_URL}${post.image}`;
      const mimeType = post.image.endsWith('.png')
        ? 'image/png'
        : post.image.endsWith('.webp')
          ? 'image/webp'
          : 'image/jpeg';
      let byteLength = 0;
      if (!post.image.startsWith('http')) {
        try {
          const stat = await fs.stat(path.resolve('public', post.image.replace(/^\/+/, '')));
          byteLength = stat.size;
        } catch {
          byteLength = 0;
        }
      }
      mediaLines = [
        `      <enclosure url="${escapeXml(imageUrl)}" length="${byteLength}" type="${mimeType}" />`,
        `      <media:content url="${escapeXml(imageUrl)}" medium="image" width="${post.imageWidth || 1200}" height="${post.imageHeight || 675}" />`,
      ];
    }

    itemsXml.push(
      [
        '    <item>',
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <category>${escapeXml(post.category)}</category>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <description>${escapeXml(post.summary)}</description>`,
        ...mediaLines,
        '    </item>',
      ].join('\n'),
    );
  }

  const rssXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">',
    '  <channel>',
    `    <title>${escapeXml(`${SITE_NAME} — Education News & Exam Alerts`)}</title>`,
    `    <link>${escapeXml(`${SITE_URL}/news/`)}</link>`,
    `    <atom:link href="${escapeXml(`${SITE_URL}/rss.xml`)}" rel="self" type="application/rss+xml" />`,
    '    <description>Verified India board exam updates, admit cards, date sheets, JEE/NEET/CUET/OJEE alerts, and scholarship news.</description>',
    '    <language>en-IN</language>',
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    itemsXml.join('\n'),
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  return new Response(rssXml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
}
