'use client';

import React, { useState } from 'react';
import { ArrowDown, RotateCcw } from 'lucide-react';

/* =========================================================================
   DATA: Proces 3D_Hra.exe — stejné barvy a styl jako v Bloku A
   (WORD = amber, EXCEL = rose, 3D GAME = blue, VOLNO = slate)
   ========================================================================= */

interface GamePage {
  id: number;
  name: string;
  present: boolean;
  frame?: number; // číslo rámce v RAM (pokud present = true)
  diskOffset?: number; // pozice v pagefile.sys (pokud present = false)
}

const GAME_PAGES: GamePage[] = [
  { id: 0, name: 'Kód hry', present: true, frame: 2 },
  { id: 1, name: 'Level 1', present: true, frame: 5 },
  { id: 2, name: 'Level 2', present: false, diskOffset: 120 },
  { id: 3, name: 'Level 3', present: false, diskOffset: 480 },
];

type AppName = 'WORD' | 'EXCEL' | '3D GAME' | 'VOLNO';

interface RamFrame {
  app: AppName;
  part?: string;
  gamePage?: number;
}

const RAM_FRAMES: RamFrame[] = [
  { app: 'WORD', part: 'část 0' },
  { app: 'EXCEL', part: 'část 0' },
  { app: '3D GAME', gamePage: 0 },
  { app: 'WORD', part: 'část 1' },
  { app: 'VOLNO' },
  { app: '3D GAME', gamePage: 1 },
  { app: 'EXCEL', part: 'část 1' },
  { app: 'VOLNO' },
];

const APP_STYLE: Record<AppName, string> = {
  WORD: 'bg-amber-200 text-amber-950',
  EXCEL: 'bg-rose-500 text-white',
  '3D GAME': 'bg-blue-500 text-white',
  VOLNO: 'bg-slate-50 text-slate-400',
};

type Step = 1 | 2 | 3;

const STEP_TITLES: Record<Step, string> = {
  1: '1. Krok: Pohled procesu – 3D Hra vidí své stránky souvisle za sebou',
  2: '2. Krok: Překladová tabulka v MMU – u každé stránky je zapsáno, kde opravdu leží',
  3: '3. Krok: Kompletní propojení – od stránky přes tabulku až do fyzické RAM a na disk',
};

/* Pomocná šipka mezi patry schématu */
function LevelConnector({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 py-1 animate-in fade-in duration-300">
      <ArrowDown className="w-6 h-6 text-slate-500" />
      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{label}</span>
    </div>
  );
}

export default function VirtualMemoryArchitectureDiagram() {
  const [step, setStep] = useState<Step>(1);
  const [activePage, setActivePage] = useState<number | null>(null);

  const isActive = (pageId?: number) => pageId !== undefined && activePage === pageId;
  const isDimmed = (pageId?: number) => activePage !== null && pageId !== activePage;

  const pageHandlers = (pageId: number) => ({
    onClick: () => setActivePage((prev) => (prev === pageId ? null : pageId)),
  });

  return (
    <div className="space-y-6">
      {/* OVLÁDACÍ LIŠTA KROKŮ */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-100 rounded-2xl border border-slate-200">
        <div className="flex flex-wrap items-center gap-2">
          {([
            { s: 1 as Step, label: '1. Krok: Jen proces (3D Hra)', active: 'bg-blue-600' },
            { s: 2 as Step, label: '2. Krok: Odkrýt Překladovou tabulku (MMU)', active: 'bg-indigo-600' },
            { s: 3 as Step, label: '3. Krok: Odkrýt celou realitu (RAM a Disk)', active: 'bg-emerald-600' },
          ]).map((btn) => (
            <button
              key={btn.s}
              type="button"
              onClick={() => setStep(btn.s)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                step === btn.s
                  ? `${btn.active} text-white shadow-sm`
                  : 'bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setStep(1);
            setActivePage(null);
          }}
          className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
          title="Resetovat na 1. krok"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* SCHÉMA (patra pod sebou, sloupce stránek zarovnané nad sebou) */}
      <div className="p-5 sm:p-6 rounded-3xl bg-slate-50 border-2 border-slate-200 space-y-3">
        <div className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2 pb-2 border-b border-slate-200">
          <span className="w-2 h-2 rounded-full bg-indigo-600 shrink-0" />
          <span>{STEP_TITLES[step]}</span>
        </div>

        {step >= 2 && (
          <p className="text-xs text-slate-500 text-center">
            👆 Klikni na libovolnou stránku pro zvýraznění celé její cesty (dalším kliknutím výběr zrušíš).
          </p>
        )}

        {/* ---------------------------------------------------------
            PATRO 1: VIRTUÁLNÍ PAMĚŤ PROCESU (souvislá lišta)
        --------------------------------------------------------- */}
        <div className="max-w-3xl mx-auto space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-black uppercase text-slate-900 tracking-wider">
              1. Virtuální paměť
            </span>
            <span className="text-xs font-mono font-bold text-blue-700">Proces: 3D_Hra.exe</span>
          </div>

          <div className="grid grid-cols-4 border-4 border-slate-900 bg-white rounded-xl overflow-hidden h-20 shadow-md">
            {GAME_PAGES.map((page, idx) => (
              <button
                key={page.id}
                type="button"
                {...pageHandlers(page.id)}
                className={`bg-blue-500 text-white flex flex-col items-center justify-center p-1 text-center transition-all cursor-pointer ${
                  idx < GAME_PAGES.length - 1 ? 'border-r-2 border-slate-900' : ''
                } ${isActive(page.id) ? 'ring-4 ring-inset ring-yellow-300' : ''} ${
                  isDimmed(page.id) ? 'opacity-40' : ''
                }`}
              >
                <span className="text-[11px] font-black uppercase leading-none">Stránka {page.id}</span>
                <span className="text-[9px] sm:text-[10px] font-mono text-blue-100 mt-1 leading-tight">
                  {page.name}
                </span>
              </button>
            ))}
          </div>

          {step === 1 && (
            <p className="text-xs text-slate-500 text-center pt-1">
              Hra si myslí, že má všechny své stránky (0, 1, 2, 3) přímo u sebe v jednom souvislém bloku.
            </p>
          )}
        </div>

        {/* ---------------------------------------------------------
            PATRO 2: PŘEKLADOVÁ TABULKA (sloupce přesně pod stránkami)
        --------------------------------------------------------- */}
        {step >= 2 && (
          <>
            <LevelConnector label="MMU se podívá do tabulky" />

            <div className="max-w-3xl mx-auto space-y-1.5 animate-in fade-in zoom-in-95 duration-300">
              <div className="flex items-center justify-between">
                <span className="text-sm font-black uppercase text-slate-900 tracking-wider">
                  2. Překladová tabulka stránek
                </span>
                <span className="text-xs font-mono font-bold text-indigo-700">(v čipu MMU procesoru)</span>
              </div>

              <div className="grid grid-cols-4 border-4 border-indigo-900 rounded-xl overflow-hidden bg-white shadow-md">
                {GAME_PAGES.map((page, idx) => (
                  <button
                    key={page.id}
                    type="button"
                    {...pageHandlers(page.id)}
                    className={`flex flex-col items-center justify-center gap-1.5 px-1.5 py-2.5 text-center transition-all cursor-pointer ${
                      idx < GAME_PAGES.length - 1 ? 'border-r-2 border-indigo-900' : ''
                    } ${page.present ? 'bg-emerald-50' : 'bg-amber-50'} ${
                      isActive(page.id) ? 'ring-4 ring-inset ring-yellow-300' : ''
                    } ${isDimmed(page.id) ? 'opacity-40' : ''}`}
                  >
                    <span
                      className={`font-mono font-black uppercase text-[10px] sm:text-xs tracking-tight leading-tight ${
                        page.present ? 'text-emerald-950' : 'text-amber-950'
                      }`}
                    >
                      {page.present
                        ? `STRÁNKA ${page.id} → RÁMEC ${page.frame}`
                        : `STRÁNKA ${page.id} → DISK ${page.diskOffset}`}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                        page.present
                          ? 'bg-emerald-600/90 text-white'
                          : 'bg-amber-500/90 text-white'
                      }`}
                    >
                      Present = {page.present ? '1' : '0'}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1.5 text-emerald-800">
                  <span className="w-3 h-3 rounded-sm bg-emerald-600" /> Present = 1 → data jsou v RAM
                </span>
                <span className="inline-flex items-center gap-1.5 text-amber-800">
                  <span className="w-3 h-3 rounded-sm bg-amber-500" /> Present = 0 → data jsou na disku
                </span>
              </div>
            </div>
          </>
        )}

        {/* ---------------------------------------------------------
            PATRO 3: SKUTEČNÁ RAM + DISK (stejný vizuál jako Blok A)
        --------------------------------------------------------- */}
        {step === 3 && (
          <>
            <LevelConnector label="Kde data opravdu leží" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-in fade-in zoom-in-95 duration-300">
              {/* Fyzická RAM (horizontální lišta jako v Bloku A) */}
              <div className="lg:col-span-8 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black uppercase text-slate-900 tracking-wider">
                    3. Fyzická paměť RAM
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-500">(nespojité rámce)</span>
                </div>

                <div className="grid grid-cols-8 border-4 border-slate-900 bg-white rounded-xl overflow-hidden h-20 shadow-md">
                  {RAM_FRAMES.map((frame, idx) => {
                    const isGame = frame.gamePage !== undefined;
                    return (
                      <div
                        key={idx}
                        {...(isGame ? pageHandlers(frame.gamePage as number) : {})}
                        className={`flex flex-col items-center justify-center p-1 text-center transition-all ${
                          idx < RAM_FRAMES.length - 1 ? 'border-r-2 border-slate-900' : ''
                        } ${APP_STYLE[frame.app]} ${
                          isGame ? 'cursor-pointer' : activePage !== null ? 'opacity-30' : 'opacity-60'
                        } ${isGame && isActive(frame.gamePage) ? 'ring-4 ring-inset ring-yellow-300' : ''} ${
                          isGame && isDimmed(frame.gamePage) ? 'opacity-40' : ''
                        }`}
                      >
                        <span className="text-[10px] sm:text-xs font-black uppercase leading-tight">
                          {frame.app === 'VOLNO' ? 'Volno' : frame.app}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Názvy rámců pod lištou – stejný font jako v překladové tabulce, bez # */}
                <div className="grid grid-cols-8 text-center pt-1">
                  {RAM_FRAMES.map((_, idx) => (
                    <span
                      key={idx}
                      className="font-mono font-black uppercase text-[9px] sm:text-[10px] tracking-tight text-slate-700"
                    >
                      RÁMEC {idx}
                    </span>
                  ))}
                </div>
              </div>

              {/* Disk – kruhový talíř jako v Bloku A */}
              <div className="lg:col-span-4 flex flex-col items-center space-y-2">
                <span className="text-sm font-black uppercase text-slate-900 tracking-wider">
                  4. Disk (pagefile.sys)
                </span>

                <div className="relative w-44 h-44 rounded-full border-4 border-slate-900 bg-gradient-to-tr from-slate-100 via-slate-200 to-slate-300 shadow-md flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border-4 border-slate-700 bg-slate-400 flex items-center justify-center shadow-inner">
                    <div className="w-3.5 h-3.5 rounded-full bg-slate-900" />
                  </div>

                  {/* Odložené části jiných programů (jen pro kontext) */}
                  <div
                    className={`absolute top-12 left-0 px-2 py-0.5 rounded-md bg-amber-200 border-2 border-slate-900 text-[10px] font-black text-amber-950 rotate-[-70deg] transition-opacity ${
                      activePage !== null ? 'opacity-20' : 'opacity-50'
                    }`}
                  >
                    WORD
                  </div>
                  <div
                    className={`absolute top-12 right-0 px-2 py-0.5 rounded-md bg-rose-500 text-white border-2 border-slate-900 text-[10px] font-black rotate-[70deg] transition-opacity ${
                      activePage !== null ? 'opacity-20' : 'opacity-50'
                    }`}
                  >
                    EXCEL
                  </div>

                  {/* Stránky hry odložené na disku */}
                  {GAME_PAGES.filter((p) => !p.present).map((page, idx) => (
                    <button
                      key={page.id}
                      type="button"
                      {...pageHandlers(page.id)}
                      className={`absolute left-1/2 -translate-x-1/2 z-10 ${
                        idx === 0 ? 'top-3' : 'bottom-3'
                      } px-2 py-1 rounded-md bg-blue-500 text-white border-2 border-slate-900 text-[10px] font-black shadow-xs leading-tight transition-all cursor-pointer whitespace-nowrap ${
                        isActive(page.id) ? 'ring-4 ring-yellow-300 scale-110' : ''
                      } ${isDimmed(page.id) ? 'opacity-40' : ''}`}
                    >
                      Str. {page.id} · Disk {page.diskOffset}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
