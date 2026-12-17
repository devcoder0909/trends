'use client';

import { useEffect } from 'react';

const RELOAD_KEY = 'app_chunk_reload_attempted_v1';

function isChunkLoadError(error: Error): boolean {
  const msg = `${error.name || ''} ${error.message || ''}`;
  return /ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
    msg,
  );
}

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (typeof window !== 'undefined' && isChunkLoadError(error)) {
      try {
        if (!sessionStorage.getItem(RELOAD_KEY)) {
          sessionStorage.setItem(RELOAD_KEY, '1');
          window.location.reload();
          return;
        }
        sessionStorage.removeItem(RELOAD_KEY);
      } catch {
        // ignore storage errors
      }
    }
  }, [error]);

  return (
    <div className="card-editorial mx-auto my-8 max-w-xl space-y-4 p-6 text-center sm:p-8">
      <h1 className="text-xl font-semibold tracking-[-0.3px] text-[#0f172a] sm:text-2xl">
        Something went wrong loading this page
      </h1>
      <p className="text-sm leading-relaxed text-[#475569]">
        This usually happens when a newer version of the site was just published. Reloading the page fetches the latest
        version.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex h-10 items-center justify-center rounded-lg bg-[#f35514] px-4 text-xs font-semibold text-white transition hover:bg-[#9a3412]"
        >
          Reload Page
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-10 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white px-4 text-xs font-semibold text-[#0f172a] transition hover:bg-[#f1f5f9]"
        >
          Try Again
        </button>
        <a
          href="/"
          className="inline-flex h-10 items-center justify-center rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-4 text-xs font-semibold text-[#0f172a] transition hover:bg-[#f1f5f9]"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}
