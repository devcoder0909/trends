import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo/meta';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          'Googlebot',
          'Bingbot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-SearchBot',
          'Claude-User',
          'PerplexityBot',
          'Perplexity-User',
          'GPTBot',
          'Google-Extended',
          'Applebot-Extended',
          'CCBot',
          '*',
        ],
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/*?stream=*',
          '/*?degree=*',
          '/*?spec=*',
          '/*?state=*',
          '/*?city=*',
          '/*?type=*',
          '/*?exam=*',
          '/*?sort=*',
          '/*?q=*',
          '/*?filter=*',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
