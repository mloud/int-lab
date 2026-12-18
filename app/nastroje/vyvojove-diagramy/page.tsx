'use client';

import React from 'react';
import Link from 'next/link';
import { Home, Workflow } from 'lucide-react';
import FlowchartEditor from '@/components/tools/flowchart/FlowchartEditor';

export default function FlowchartToolPage() {
  return (
    <div className="min-h-screen bg-slate-100/70 flex flex-col font-sans">
      {/* Čistá horní lišta nástroje */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-2xs">
        <div className="max-w-[1600px] mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 hover:text-slate-900 transition-colors shrink-0"
              title="Zpět na hlavní stránku IntLab"
            >
              <Home className="w-5 h-5" />
            </Link>
            <div className="h-5 w-px bg-slate-200" />
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-7 h-7 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Workflow className="w-4 h-4" />
              </span>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500 min-w-0">
                <span className="hidden sm:inline uppercase tracking-wider text-[10px]">Nástroje</span>
                <span className="hidden sm:inline text-slate-300">/</span>
                <span className="uppercase tracking-wider text-[11px] font-black text-slate-900 truncate">
                  Editor vývojových diagramů
                </span>
              </div>
            </div>
          </div>

          <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            Automatické ukládání v prohlížeči
          </span>
        </div>
      </header>

      {/* Široká pracovní plocha editoru */}
      <main className="flex-1 w-full max-w-[1600px] mx-auto px-3 sm:px-5 py-3 sm:py-4">
        <FlowchartEditor />
      </main>
    </div>
  );
}
