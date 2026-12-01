'use client';

import React from 'react';
import {
  Search,
  Layers,
  Folder,
  FileText,
  Terminal,
  Trash2,
  Monitor,
  Wifi,
  Volume2,
  BatteryCharging,
  ChevronUp,
  Globe,
  Minus,
  Square,
  X,
  ArrowUpRight,
} from 'lucide-react';

const LEGEND_ITEMS = [
  { num: 1, title: 'Plocha (Desktop)', desc: 'Hlavní pracovní prostor (fyzicky složka C:\\Users\\<Jméno>\\Desktop).' },
  { num: 2, title: 'Ikony, zástupci (.lnk) a Koš', desc: 'Rychlé odkazy na programy/soubory a dočasné úložiště smazaných dat.' },
  { num: 3, title: 'Otevřené okno aplikace', desc: 'Záhlaví okna, tlačítka _ / □ (Snap Layouts) / × a obsah běžícího programu.' },
  { num: 4, title: 'Nabídka Start (levý / pravý klik)', desc: 'Spouštění aplikací a vypnutí PC; pravý klik (Win + X) otevře menu správce.' },
  { num: 5, title: 'Vyhledávání (Search)', desc: 'Rychlé hledání programů, nastavení i souborů (Win + S).' },
  { num: 6, title: 'Zobrazení úloh (Task View)', desc: 'Přehled všech otevřených oken a přepínání virtuálních ploch (Win + Tab).' },
  { num: 7, title: 'Připnuté a běžící aplikace', desc: 'Spuštěné programy mají pod ikonou malou čárku (indikátor procesu v RAM).' },
  { num: 8, title: 'Oznamovací oblast (System Tray)', desc: 'Aplikace běžící tiše na pozadí pod šipkou ^ (antivir, OneDrive, ovladače).' },
  { num: 9, title: 'Rychlé nastavení (Win + A)', desc: 'Sdružené přepínače Wi-Fi, zvuku, Bluetooth, jasu a napájení.' },
  { num: 10, title: 'Hodiny, oznámení & Zobrazit plochu', desc: 'Čas, kalendář a oznámení (Win + N) + tenký proužek vpravo dole (Win + D).' },
];

function Pin({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] border-2 border-slate-900 shadow-md select-none ${className}`}
    >
      {n}
    </span>
  );
}

export default function GuiDesktopAnnotatedDiagram() {
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* MONITOR S OČÍSLOVANÝMI ČÁSTMI PLOCHY */}
      <div className="bg-slate-900 p-2.5 sm:p-3 rounded-[1.5rem] shadow-xl border-4 border-slate-800">
        <div className="relative w-full h-[300px] sm:h-[340px] rounded-xl overflow-hidden bg-gradient-to-br from-[#0f2b66] via-[#1b56b3] to-[#38bdf8] select-none">
          {/* Bloom dekorace */}
          <div className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-sky-300/30 blur-3xl" />
          <div className="pointer-events-none absolute top-1/3 left-1/3 w-56 h-56 rounded-full bg-indigo-500/40 blur-3xl" />

          {/* 1: PLOCHA */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-slate-950/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
            <Pin n={1} />
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">
              Plocha (Desktop)
            </span>
          </div>

          {/* 2: IKONY NA PLOŠE */}
          <div className="absolute top-3 left-3 p-2 rounded-xl bg-white/10 border border-white/25 backdrop-blur-xs">
            <Pin n={2} className="absolute -top-2 -right-2" />
            <div className="grid grid-cols-1 gap-2 text-white text-center">
              <div className="flex flex-col items-center gap-0.5 w-12">
                <div className="w-7 h-7 rounded-lg bg-sky-500/40 border border-white/30 flex items-center justify-center">
                  <Trash2 className="w-4 h-4" />
                </div>
                <span className="text-[9px] font-semibold">Koš</span>
              </div>
              <div className="flex flex-col items-center gap-0.5 w-12">
                <div className="w-7 h-7 rounded-lg bg-amber-400/40 border border-white/30 flex items-center justify-center">
                  <Monitor className="w-4 h-4" />
                </div>
                <span className="text-[9px] font-semibold">Tento PC</span>
              </div>
              <div className="flex flex-col items-center gap-0.5 w-12">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/40 border border-white/30 flex items-center justify-center relative">
                  <Globe className="w-4 h-4" />
                  <span className="absolute -bottom-0.5 -left-0.5 w-3 h-3 rounded-xs bg-white text-slate-900 flex items-center justify-center">
                    <ArrowUpRight className="w-2 h-2" />
                  </span>
                </div>
                <span className="text-[9px] font-semibold">Web.lnk</span>
              </div>
            </div>
          </div>

          {/* 3: OTEVŘENÉ OKNO APLIKACE */}
          <div className="absolute top-12 right-4 sm:right-8 w-56 sm:w-72 bg-white/95 rounded-xl shadow-2xl border border-slate-300 overflow-visible">
            <Pin n={3} className="absolute -top-2.5 -left-2.5 z-10" />
            <div className="bg-slate-100 border-b border-slate-200 px-2.5 py-1.5 rounded-t-xl flex items-center justify-between">
              <div className="flex items-center gap-1.5 min-w-0">
                <FileText className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                <span className="text-[10px] font-bold text-slate-700 truncate">
                  poznamky.txt — Poznámkový blok
                </span>
              </div>
              <div className="flex items-center gap-1 text-slate-500 shrink-0">
                <Minus className="w-2.5 h-2.5" />
                <Square className="w-2.5 h-2.5 text-indigo-600" />
                <X className="w-2.5 h-2.5" />
              </div>
            </div>
            <div className="p-3 font-mono text-[10px] text-slate-600 space-y-1 min-h-[85px]">
              <div className="font-bold text-slate-800">Okno běžící aplikace</div>
              <div>Záhlaví, tlačítka _ □ ×</div>
              <div className="text-slate-400">Obsah dokumentu...</div>
            </div>
          </div>

          {/* HLAVNÍ PANEL (TASKBAR) */}
          <div className="absolute bottom-0 inset-x-0 h-12 bg-slate-900/85 backdrop-blur-xl border-t border-white/15 px-2 flex items-center justify-between text-white">
            <div className="hidden md:block text-[10px] text-white/45 font-bold pl-2 w-24">
              Hlavní panel
            </div>

            {/* STŘED: 4, 5, 6, 7 */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* 4: START */}
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-white/10">
                <Pin n={4} className="absolute -top-3.5 left-1/2 -translate-x-1/2" />
                <div className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5">
                  <span className="bg-sky-400 rounded-[1px]" />
                  <span className="bg-sky-300 rounded-[1px]" />
                  <span className="bg-blue-400 rounded-[1px]" />
                  <span className="bg-sky-400 rounded-[1px]" />
                </div>
              </div>

              {/* 5: VYHLEDÁVÁNÍ */}
              <div className="relative h-7 px-2.5 rounded-full bg-white/10 border border-white/15 flex items-center gap-1 text-[10px] text-white/80">
                <Pin n={5} className="absolute -top-3.5 left-1/2 -translate-x-1/2" />
                <Search className="w-3 h-3 text-sky-300" />
                <span className="hidden sm:inline">Hledat</span>
              </div>

              {/* 6: ZOBRAZENÍ ÚLOH */}
              <div className="relative w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <Pin n={6} className="absolute -top-3.5 left-1/2 -translate-x-1/2" />
                <Layers className="w-3.5 h-3.5 text-indigo-200" />
              </div>

              {/* 7: PŘIPNUTÉ A BĚŽÍCÍ APLIKACE */}
              <div className="relative h-8 px-1.5 rounded-lg bg-white/10 flex items-center gap-1.5">
                <Pin n={7} className="absolute -top-3.5 left-1/2 -translate-x-1/2" />
                <Folder className="w-3.5 h-3.5 text-amber-300" />
                <div className="relative flex items-center justify-center">
                  <FileText className="w-3.5 h-3.5 text-sky-300" />
                  <span className="absolute -bottom-1.5 w-3 h-0.5 rounded-full bg-sky-400" />
                </div>
                <Terminal className="w-3.5 h-3.5 text-slate-200" />
              </div>
            </div>

            {/* PRAVO: 8, 9, 10 */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* 8: TRAY */}
              <div className="relative w-6 h-8 rounded-md bg-white/10 flex items-center justify-center">
                <Pin n={8} className="absolute -top-3.5 left-1/2 -translate-x-1/2" />
                <ChevronUp className="w-3.5 h-3.5" />
              </div>

              {/* 9: RYCHLÉ NASTAVENÍ */}
              <div className="relative h-8 px-1.5 rounded-md bg-white/10 flex items-center gap-1">
                <Pin n={9} className="absolute -top-3.5 left-1/2 -translate-x-1/2" />
                <Wifi className="w-3 h-3" />
                <Volume2 className="w-3 h-3" />
                <BatteryCharging className="w-3 h-3 text-emerald-300 hidden sm:block" />
              </div>

              {/* 10: HODINY + ZOBRAZIT PLOCHU */}
              <div className="relative h-8 px-1.5 rounded-md bg-white/10 flex items-center gap-1.5">
                <Pin n={10} className="absolute -top-3.5 right-1" />
                <div className="flex flex-col items-end leading-none">
                  <span className="text-[9px] font-bold">10:42</span>
                  <span className="text-[8px] text-white/70">12. 10.</span>
                </div>
                <span className="w-1.5 h-6 border-l border-white/30" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LEGENDA POD OBRÁZKEM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {LEGEND_ITEMS.map((item) => (
          <div
            key={item.num}
            className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-2.5"
          >
            <span className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-amber-500">
              {item.num}
            </span>
            <div className="min-w-0">
              <div className="text-xs font-black text-slate-800">{item.title}</div>
              <div className="text-xs text-slate-600 leading-relaxed">{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
