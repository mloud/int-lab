'use client';

import React, { useState } from 'react';
import { Terminal, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { DeclarativeWorksheet } from '@/components/ui/WorksheetKit';
import { EVENTLOG_WORKSHEET_SCHEMA } from './eventLogWorksheetData';
import {
  SECURITY_EVENT_IDS,
  SYSTEM_EVENT_IDS,
  APPLICATION_EVENT_IDS,
  EventIdEntry,
} from './eventLogTheoryData';

function CheatSheetGroup({
  title,
  accentClass,
  items,
}: {
  title: string;
  accentClass: string;
  items: EventIdEntry[];
}) {
  return (
    <div className="space-y-1.5">
      <div className={`text-xs font-black uppercase tracking-wider px-2 py-1 rounded-lg inline-block ${accentClass}`}>
        {title}
      </div>
      <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 bg-white text-xs">
        {items.map((item) => (
          <div key={item.id} className="px-3 py-2 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <code className="font-mono font-black text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 sm:w-24 text-center shrink-0">
              {item.id}
            </code>
            <span className="font-bold text-slate-800 sm:w-56 shrink-0">{item.name}</span>
            <span className="text-slate-600">{item.meaning}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EventLogLabTab() {
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* 1. Jak spustit Prohlížeč událostí */}
      <div className="p-5 bg-blue-50/90 rounded-3xl border-2 border-blue-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-blue-900 font-black text-sm">
            <Terminal className="w-4 h-4 text-blue-600" />
            Jak spustit Prohlížeč událostí ve Windows 11
          </div>
          <p className="text-xs text-blue-900/80 leading-relaxed">
            K otevření protokolu <strong>Zabezpečení</strong> jsou potřeba administrátorská práva (v učebně je máte k dispozici).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs shrink-0">
          <code className="px-3 py-1.5 bg-white rounded-xl border border-blue-300 font-mono font-black text-slate-900 shadow-xs">
            Win + R ➔ eventvwr.msc
          </code>
          <span className="text-blue-700 font-bold">nebo</span>
          <code className="px-3 py-1.5 bg-white rounded-xl border border-blue-300 font-mono font-black text-slate-900 shadow-xs">
            Win + X ➔ Prohlížeč událostí
          </code>
        </div>
      </div>

      {/* 2. Rozbalitelný kompletní tahák všech Event ID */}
      <div className="bg-slate-50 rounded-3xl border-2 border-slate-200 overflow-hidden">
        <button
          type="button"
          onClick={() => setCheatSheetOpen((v) => !v)}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-100/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
            <span className="font-black text-sm text-slate-800">
              Referenční tabulka všech Event ID (tahák k úlohám)
            </span>
          </div>
          <span className="flex items-center gap-1 text-xs font-bold text-indigo-700">
            {cheatSheetOpen ? 'Skrýt tabulku' : 'Zobrazit tabulku'}
            {cheatSheetOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {cheatSheetOpen && (
          <div className="px-5 pb-5 pt-2 space-y-4 border-t border-slate-200">
            <CheatSheetGroup
              title="Protokol Zabezpečení (Security)"
              accentClass="bg-rose-100 text-rose-800"
              items={SECURITY_EVENT_IDS}
            />
            <CheatSheetGroup
              title="Protokol Systém (System)"
              accentClass="bg-blue-100 text-blue-800"
              items={SYSTEM_EVENT_IDS}
            />
            <CheatSheetGroup
              title="Protokol Aplikace (Application)"
              accentClass="bg-amber-100 text-amber-800"
              items={APPLICATION_EVENT_IDS}
            />
          </div>
        )}
      </div>

      {/* 3. Samotný praktický list s ukládáním do localStorage a exportem do Wordu */}
      <DeclarativeWorksheet schema={EVENTLOG_WORKSHEET_SCHEMA} />
    </div>
  );
}
