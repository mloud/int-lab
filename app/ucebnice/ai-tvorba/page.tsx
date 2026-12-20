'use client';

import { useEffect } from 'react';
import { resolveStaticAssetHref } from '@/registry/textbooks';

/**
 * Čistá vstupní URL /ucebnice/ai-tvorba -> přesměrování na statickou HTML učebnici v public/.
 * Respektuje Next.js basePath (např. /int-lab na GitHub Pages).
 */
export default function AiTvorbaTextbookRedirectPage() {
  const fallbackHref = resolveStaticAssetHref('/ucebnice/ai-tvorba/index.html');

  useEffect(() => {
    window.location.replace(resolveStaticAssetHref('/ucebnice/ai-tvorba/index.html'));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex items-center justify-center p-6 font-sans">
      <div className="text-center space-y-3">
        <p className="text-sm font-bold tracking-wide">Otevírám učebnici Tvorba aplikací s AI…</p>
        <a
          href={fallbackHref}
          className="inline-block px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black uppercase tracking-wider"
        >
          Pokračovat ručně
        </a>
      </div>
    </div>
  );
}
