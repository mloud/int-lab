"use client";

import React from 'react';

export const FlowchartLegend = () => {
  return (
    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
      <div className="text-[11px] font-black uppercase tracking-wider text-slate-500">
        Značky ve vývojovém diagramu (Tahák pro čtení i kreslení):
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
        <div className="flex items-center gap-2.5 p-2 bg-white rounded-xl border border-slate-200">
          <svg width="36" height="22" viewBox="0 0 36 22" className="shrink-0">
            <rect x="2" y="3" width="32" height="16" rx="8" fill="#1e293b" />
          </svg>
          <div>
            <div className="font-black text-slate-800 leading-tight">Ovál</div>
            <div className="text-[11px] text-slate-500">Start / Konec</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 p-2 bg-white rounded-xl border border-slate-200">
          <svg width="36" height="22" viewBox="0 0 36 22" className="shrink-0">
            <rect x="3" y="3" width="30" height="16" rx="2" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
          </svg>
          <div>
            <div className="font-black text-slate-800 leading-tight">Obdélník</div>
            <div className="text-[11px] text-slate-500">Příkaz / výpočet</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 p-2 bg-white rounded-xl border border-slate-200">
          <svg width="36" height="22" viewBox="0 0 36 22" className="shrink-0">
            <polygon points="8,3 34,3 28,19 2,19" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
          </svg>
          <div>
            <div className="font-black text-slate-800 leading-tight">Rovnoběžník</div>
            <div className="text-[11px] text-slate-500">Vstup / výstup</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 p-2 bg-white rounded-xl border border-slate-200">
          <svg width="36" height="22" viewBox="0 0 36 22" className="shrink-0">
            <polygon points="18,2 34,11 18,20 2,11" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" />
          </svg>
          <div>
            <div className="font-black text-slate-800 leading-tight">Kosočtverec</div>
            <div className="text-[11px] text-slate-500">Podmínka / cyklus</div>
          </div>
        </div>
      </div>
    </div>
  );
};
