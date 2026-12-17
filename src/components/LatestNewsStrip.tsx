import Link from 'next/link';
import { formatNewsDate, type NewsCategory, type NewsPost } from '@/lib/news';

export const NEWS_BADGE_CLASS: Record<NewsCategory, string> = {
  Boards: 'border-[#ffcab8] bg-[#fff3ee] text-[#f35514]',
  Exams: 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]',
  Colleges: 'border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]',
  Scholarships: 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]',
};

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
}

export function LatestNewsStrip({
  posts,
  heading = 'Latest News & Exam Alerts',
  subheading,
  viewAllHref = '/news/',
  compact = false,
}: LatestNewsStripProps) {
  if (posts.length === 0) return null;

  return (
    <section
      aria-label={heading}
      className={compact ? 'card-editorial bg-[#f8fafc] p-5' : 'space-y-3'}
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className={compact ? 'text-base font-semibold tracking-[-0.2px] text-[#0f172a] sm:text-lg' : 'text-lg font-semibold tracking-[-0.3px] text-[#0f172a] sm:text-xl'}>
            {heading}
          </h2>
          {subheading && <p className="mt-0.5 text-xs text-[#475569] sm:text-sm">{subheading}</p>}
        </div>
        <Link prefetch={false} href={viewAllHref} className="shrink-0 text-xs font-semibold text-[#f35514] hover:underline">
          All News &rarr;
        </Link>
      </div>

      <div
        className={`grid grid-cols-1 gap-3 ${
          compact
            ? 'mt-3 sm:grid-cols-2 lg:grid-cols-3'
            : 'sm:grid-cols-2 lg:grid-cols-4'
        }`}
      >
        {posts.map((post) => (
          <Link
            prefetch={false}
            key={post.slug}
            href={post.urlPath}
            className="card-editorial-hover flex h-full flex-col overflow-hidden"
          >
            {post.image && (
              <div
                className="aspect-[16/9] w-full overflow-hidden border-b border-[#f1f5f9]"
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
                    post.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover'
                  }`}
                />
              </div>
            )}
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                  <span className={`rounded-full border px-2 py-0.5 ${NEWS_BADGE_CLASS[post.category]}`}>
                    {post.category}
                  </span>
                  <time dateTime={post.updatedAt} className="num-mono font-normal text-[#475569]">
                    {formatNewsDate(post.updatedAt)}
                  </time>
                </div>
                <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[#0f172a]">
                  {post.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                  {post.summary}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs font-semibold">
                <span className="num-mono font-normal text-[#475569]">{post.readingMinutes} min read</span>
                <span className="text-[#f35514]">Read Alert &rarr;</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
