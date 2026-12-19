'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error('IntLab runtime error:', error);
  }, [error]);

  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white/90 backdrop-blur-xl rounded-[3rem] border-4 border-white shadow-2xl p-8 sm:p-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-rose-50 border-2 border-rose-200 text-rose-600 mb-6">
          <AlertTriangle className="w-10 h-10" />
        </div>

        <h1 className="text-3xl font-black uppercase tracking-tighter text-slate-900 mb-3">
          Něco se pokazilo
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto mb-8">
          V této interaktivní komponentě nastala neočekávaná chyba. Zkuste ji znovu načíst nebo se vraťte na hlavní rozcestník portálu.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider shadow-lg transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Zkusit znovu
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-black text-xs uppercase tracking-wider transition-all"
          >
            <Home className="w-4 h-4" />
            Hlavní stránka
          </Link>
        </div>
      </div>
    </div>
  );
}
