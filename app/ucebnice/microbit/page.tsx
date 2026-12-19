'use client';

import { useEffect } from 'react';

/**
 * Čistá vstupní URL /ucebnice/microbit -> okamžité přesměrování na statickou HTML učebnici v public/.
 */
export default function MicrobitTextbookRedirectPage() {
  useEffect(() => {
    window.location.replace('/ucebnice/microbit/index.html');
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex items-center justify-center p-6 font-sans">
      <div className="text-center space-y-3">
        <p className="text-sm font-bold tracking-wide">Otevírám učebnici BBC micro:bit…</p>
        <a
          href="/ucebnice/microbit/index.html"
          className="inline-block px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-black uppercase tracking-wider"
        >
          Pokračovat ručně
        </a>
      </div>
    </div>
  );
}
