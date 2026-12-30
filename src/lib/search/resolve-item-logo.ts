import { getBoardLogoUrl } from '@/lib/seo/board-logos';
import { getExamLogoUrl } from '@/lib/seo/exam-logos';
import { getScholarshipLogoUrl } from '@/lib/seo/scholarship-logos';
import type { SearchIndexItem } from './smart-search';

export interface ResolvedSearchLogo {
  src: string;
  external: boolean;
}

/**
 * Resolves the official logo for any college, exam, board, or scholarship search result
 * without inflating /search-index.json with duplicate external URLs.
 */
export function resolveSearchItemLogo(item: Pick<SearchIndexItem, 'k' | 'u' | 'lg'>): ResolvedSearchLogo | null {
  if (item.k === 'college') {
    return item.lg ? { src: item.lg, external: /^https?:\/\//i.test(item.lg) } : null;
  }

  const cleanPath = item.u.split('?')[0].split('#')[0].replace(/\/+$/, '');

  if (item.k === 'exam') {
    const match = cleanPath.match(/^\/exams\/([^/]+)/);
    const slug = match?.[1];
    if (!slug) return null;
    const url = getExamLogoUrl(slug);
    return url ? { src: url, external: true } : null;
  }

  if (item.k === 'board') {
    const boardMatch = cleanPath.match(/^\/boards\/([^/]+)$/);
    if (boardMatch?.[1]) {
      const url = getBoardLogoUrl(boardMatch[1]);
      return url ? { src: url, external: true } : null;
    }
    if (cleanPath.startsWith('/cbse')) {
      const url = getBoardLogoUrl('cbse');
      return url ? { src: url, external: true } : null;
    }
    if (cleanPath.includes('bse-odisha') || cleanPath.includes('sams-odisha-plus-2')) {
      const url = getBoardLogoUrl('odisha-bse');
      return url ? { src: url, external: true } : null;
    }
    if (cleanPath.startsWith('/chse')) {
      const url = getBoardLogoUrl('odisha-chse');
      return url ? { src: url, external: true } : null;
    }
    return null;
  }

  if (item.k === 'scholarship') {
    if (cleanPath.includes('subhadra-yojana')) {
      return { src: '/images/schemes/subhadra-yojana-logo.png', external: false };
    }
    if (cleanPath.includes('cm-kisan')) {
      return { src: '/images/schemes/cm-kisan-logo.png', external: false };
    }
    if (cleanPath.includes('national-scholarship-portal')) {
      const url = getScholarshipLogoUrl('nsp');
      return url ? { src: url, external: true } : null;
    }
    if (cleanPath.includes('ossp')) {
      const url = getScholarshipLogoUrl('ossp');
      return url ? { src: url, external: true } : null;
    }
  }

  return null;
}
