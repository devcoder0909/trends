import Link from 'next/link';
import { formatNewsDate, type NewsCategory, type NewsPost } from '@/lib/news';
import { ExamLogo } from './ExamLogo';
import { ArrowRightIcon, AwardIcon, BookOpenIcon, BuildingIcon, FileCheckIcon } from './Icons';

export const NEWS_BADGE_CLASS: Record<NewsCategory, string> = {
  Boards: 'border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]',
  Exams: 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]',
  Colleges: 'border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]',
  Scholarships: 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]',
};

const NEWS_ICON_BG: Record<NewsCategory, string> = {
  Boards: 'border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]',
  Exams: 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]',
  Colleges: 'border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]',
  Scholarships: 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]',
};

function renderCategoryIcon(category: NewsCategory) {
  switch (category) {
    case 'Boards':
      return <BookOpenIcon className="h-4 w-4" />;
    case 'Exams':
      return <FileCheckIcon className="h-4 w-4" />;
    case 'Colleges':
      return <BuildingIcon className="h-4 w-4" />;
    case 'Scholarships':
      return <AwardIcon className="h-4 w-4" />;
  }
}

interface LatestNewsStripProps {
  posts: Array<
    Pick<
      NewsPost,
      | 'slug'
      | 'title'
      | 'category'
      | 'updatedAt'
      | 'summary'
      | 'readingMinutes'
      | 'urlPath'
      | 'examSlug'
      | 'image'
      | 'imageAlt'
      | 'imageWidth'
      | 'imageHeight'
      | 'imageFit'
      | 'imageBg'
    >
  >;
  heading?: string;
  subheading?: string;
  viewAllHref?: string;
  compact?: boolean;
  maxItems?: number;
}

export function LatestNewsStrip({
  posts,
  heading = 'Latest News & Exam Alerts',
  subheading,
  viewAllHref = '/news/',
  compact = false,
  maxItems = 5,
}: LatestNewsStripProps) {
  const visiblePosts = posts.slice(0, maxItems);
  if (visiblePosts.length === 0) return null;

  return (
    <section
      aria-label={heading}
      className={compact ? 'card-editorial overflow-hidden bg-white' : 'space-y-3'}
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-2 ${
          compact ? 'border-b border-[#f1f5f9] bg-[#f8fafc] px-4 py-3' : ''
        }`}
      >
        <div>
          <h2
            className={
              compact
                ? 'text-base font-semibold tracking-[-0.2px] text-[#0f172a]'
                : 'text-lg font-semibold tracking-[-0.3px] text-[#0f172a] sm:text-xl'
            }
          >
            {heading}
          </h2>
          {subheading && <p className="mt-0.5 text-xs text-[#475569] sm:text-sm">{subheading}</p>}
        </div>
        <Link
          prefetch={false}
          href={viewAllHref}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#ffcab8] bg-[#fff3ee] px-3 py-1.5 text-xs font-semibold text-[#c2410c] transition hover:bg-[#ffe8de]"
        >
          <span>View All</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>

      <ul
        className={
          compact
            ? 'divide-y divide-[#f1f5f9]'
            : 'card-editorial divide-y divide-[#f1f5f9] overflow-hidden'
        }
      >
        {visiblePosts.map((post) => (
          <li key={post.slug}>
            <Link
              prefetch={false}
              href={post.urlPath}
              className="group flex items-center gap-3 px-4 py-3 transition hover:bg-[#f8fafc]"
            >
              {post.image ? (
                <div
                  className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-[#e2e8f0] sm:w-20"
                  style={post.imageBg ? { backgroundColor: post.imageBg } : undefined}
                >
                  <img
                    src={post.image}
                    alt={post.imageAlt || post.title}
                    width={post.imageWidth || 1200}
                    height={post.imageHeight || 675}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full ${
                      post.imageFit === 'contain' ? 'object-contain p-1' : 'object-cover'
                    }`}
                  />
                </div>
              ) : post.examSlug ? (
                <ExamLogo
                  slug={post.examSlug}
                  name={post.title}
                  size="md"
                  className="!h-12 !w-16 rounded-lg sm:!w-20"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className={`flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border sm:w-20 ${NEWS_ICON_BG[post.category]}`}
                >
                  {renderCategoryIcon(post.category)}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
                  <span
                    className={`rounded-full border px-2 py-0.5 font-semibold leading-none ${NEWS_BADGE_CLASS[post.category]}`}
                  >
                    {post.category}
                  </span>
                  <time dateTime={post.updatedAt} className="num-mono text-[#475569]">
                    {formatNewsDate(post.updatedAt)}
                  </time>
                  <span aria-hidden="true" className="hidden text-[#cbd5e1] sm:inline">
                    ·
                  </span>
                  <span className="num-mono hidden text-[#64748b] sm:inline">
                    {post.readingMinutes} min read
                  </span>
                </div>
                <h3 className="line-clamp-1 text-[13px] font-semibold leading-snug text-[#0f172a] transition group-hover:text-[#c2410c] sm:text-sm">
                  {post.title}
                </h3>
              </div>

              <ArrowRightIcon className="h-4 w-4 shrink-0 text-[#c2410c] transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
