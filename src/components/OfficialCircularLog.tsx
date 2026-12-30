import Link from 'next/link';
import type { CircularUpdateEntry } from '@/lib/seo/circular-updates';
import { ExternalLinkIcon, ShieldCheckIcon } from './Icons';

interface OfficialCircularLogProps {
  heading: string;
  entries: CircularUpdateEntry[];
  deskRoleLabel?: string;
}

const STATUS_BADGE: Record<CircularUpdateEntry['status'], string> = {
  Confirmed: 'border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]',
  Active: 'border-[#ffcab8] bg-[#fff3ee] text-[#c2410c]',
  'Cycle Synced': 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]',
};

export function OfficialCircularLog({
  heading,
  entries,
  deskRoleLabel = 'Higher Education & Boards Verification Desk',
}: OfficialCircularLogProps) {
  if (!entries.length) return null;

  return (
    <section
      aria-label={heading}
      className="card-editorial space-y-3 border-[#e5dfd5] bg-[#fffefb] p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#efeae3] pb-2.5">
        <div className="flex items-center gap-2">
          <ShieldCheckIcon className="h-4 w-4 shrink-0 text-[#15803d]" />
          <h2 className="text-sm font-semibold tracking-[-0.1px] text-[#201515] sm:text-base">
            {heading}
          </h2>
        </div>
        <Link
          prefetch={false}
          href="/about/#editorial-board"
          className="text-[11px] font-medium text-[#605d52] hover:text-[#c2410c] hover:underline"
        >
          Verified by {deskRoleLabel}
        </Link>
      </div>

      <ul className="divide-y divide-[#efeae3]">
        {entries.map((entry) => (
          <li key={entry.title} className="py-2.5 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span
                className={`rounded-full border px-2 py-0.5 font-semibold leading-none ${STATUS_BADGE[entry.status]}`}
              >
                {entry.status}
              </span>
              {entry.isoDate ? (
                <time dateTime={entry.isoDate} className="num-mono font-semibold text-[#605d52]">
                  {entry.dateLabel}
                </time>
              ) : (
                <span className="num-mono font-semibold text-[#605d52]">{entry.dateLabel}</span>
              )}
              <a
                href={entry.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#c2410c] hover:underline"
              >
                <span>{entry.sourceLabel}</span>
                <ExternalLinkIcon className="h-3 w-3" />
              </a>
            </div>
            <h3 className="mt-1 text-[13px] font-semibold text-[#201515] sm:text-sm">
              {entry.title}
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-[#605d52]">{entry.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
