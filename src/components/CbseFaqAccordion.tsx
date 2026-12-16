import type { FaqItem } from '@/lib/schema/jsonld';

interface CbseFaqAccordionProps {
  title?: string;
  items: FaqItem[];
  compact?: boolean;
  defaultOpenFirst?: boolean;
}

export function CbseFaqAccordion({
  title = 'Commonly Asked Questions',
  items,
  compact = true,
  defaultOpenFirst = false,
}: CbseFaqAccordionProps) {
  if (items.length === 0) return null;

  return (
    <div
      className={
        compact
          ? 'rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 sm:p-5'
          : 'space-y-2.5'
      }
    >
      {compact && (
        <h3 className="mb-3 text-sm font-semibold tracking-[-0.1px] text-[#0f172a]">
          {title}
        </h3>
      )}
      <div className={compact ? 'space-y-2' : 'space-y-2.5'}>
        {items.map((item, idx) => (
          <details
            key={item.question}
            open={defaultOpenFirst && idx === 0}
            className="group rounded-lg border border-[#e2e8f0] bg-white open:border-[#ffcab8]"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-[#0f172a] hover:text-[#f35514] [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fff3ee] text-xs font-semibold text-[#f35514] transition-transform duration-150 group-open:rotate-180"
              >
                &#9662;
              </span>
            </summary>
            <div className="border-t border-[#f1f5f9] px-4 py-3 text-sm leading-relaxed text-[#475569]">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
