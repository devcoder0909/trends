import Link from 'next/link';
import type { BreadcrumbItem } from '@/lib/schema/jsonld';
import { ChevronRightIcon } from './Icons';

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-2 sm:mb-2.5">
      <ol data-hscroll="true" className="chip-scroll text-xs text-[#605d52]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const hrefPath = new URL(item.url).pathname;
          return (
            <li key={item.url} className="inline-flex shrink-0 items-center gap-1.5">
              {idx > 0 && <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-[#939084]" />}
              {isLast ? (
                <span aria-current="page" className="font-semibold text-[#201515]">
                  {item.name}
                </span>
              ) : (
                <Link prefetch={false} href={hrefPath} className="hover:text-[#c2410c] hover:underline">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
