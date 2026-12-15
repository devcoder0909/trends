import Link from 'next/link';
import type { BreadcrumbItem } from '@/lib/schema/jsonld';

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#475569]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const hrefPath = new URL(item.url).pathname;
          return (
            <li key={item.url} className="inline-flex items-center gap-1.5">
              {idx > 0 && <span aria-hidden="true" className="text-[#e2e8f0]">/</span>}
              {isLast ? (
                <span aria-current="page" className="font-medium text-[#0f172a]">
                  {item.name}
                </span>
              ) : (
                <Link href={hrefPath} className="hover:text-[#0f766e] hover:underline">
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
