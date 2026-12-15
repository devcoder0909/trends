import Link from 'next/link';
import type { BreadcrumbItem } from '@/lib/schema/jsonld';
import { ChevronRightIcon } from './Icons';

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#475569]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const hrefPath = new URL(item.url).pathname;
          return (
            <li key={item.url} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRightIcon className="h-3.5 w-3.5 text-[#94a3b8]" />}
              {isLast ? (
                <span aria-current="page" className="font-medium text-[#0f172a]">
                  {item.name}
                </span>
              ) : (
                <Link href={hrefPath} className="hover:text-[#ff5522] hover:underline">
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
