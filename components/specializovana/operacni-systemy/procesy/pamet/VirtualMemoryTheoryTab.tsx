'use client';

import React, { useState } from 'react';
import {
  HardDrive,
  Cpu,
  Layers,
  AlertTriangle,
  ArrowRight,
  ArrowLeftRight,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from 'lucide-react';
import { TheoryCard, Callout } from '../../souborove-systemy/FsShared';

export default function VirtualMemoryTheoryTab() {
  const [showDeskAnalogy, setShowDeskAnalogy] = useState(false);
  // Postupné odkrývání v Bloku B: 1 = jen proces, 2 = proces + tabulka, 3 = vše (včetně RAM a disku)
  const [architectureStep, setArchitectureStep] = useState<1 | 2 | 3>(1);

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      {/* =========================================================================
          BLOK A: Proč nestačí jen fyzická RAM a proč paměť řežeme na dílky?
      ========================================================================= */}
      <TheoryCard
        icon={Layers}
        title="Proč nestačí jen fyzická RAM a proč paměť řežeme na dílky?"
        letter="A"
        tone="amber"
      >
        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          Kdyby musel každý proces ležet ve fyzické paměti <strong>RAM</strong> vcelku jako jeden velký blok, systém by okamžitě narazil na dva zásadní problémy:
        </p>

        {/* -------------------------------------------------------------
            PROBLÉM 1: KAPACITA (Pevná lišta bloků paměti)
        ------------------------------------------------------------- */}
        <div className="p-6 rounded-3xl bg-slate-50 border-2 border-slate-200 space-y-4 mb-6">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-xs font-black uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>1. Problém: V RAM není dostatek místa (Celková kapacita)</span>
            </span>
            <span className="text-[11px] font-mono font-bold text-slate-500">
              Celkem 4 bloky RAM (3 obsazené, 1 volný)
            </span>
          </div>

          {/* Horizontální paměť RAM - 4 propojené bloky */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Fyzická paměť RAM:
            </div>
            
            <div className="w-full max-w-3xl mx-auto grid grid-cols-4 border-4 border-slate-900 bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="border-r-4 border-slate-900 p-3 bg-slate-200/90 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-slate-900">Windows</span>
                <span className="text-[10px] font-mono text-slate-600">4 GB</span>
              </div>
              
              <div className="border-r-4 border-slate-900 p-3 bg-blue-100 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-blue-950">Chrome</span>
                <span className="text-[10px] font-mono text-blue-700">4 GB</span>
              </div>
              
              <div className="border-r-4 border-slate-900 p-3 bg-blue-100 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-blue-950">Chrome (záložky)</span>
                <span className="text-[10px] font-mono text-blue-700">4 GB</span>
              </div>
              
              <div className="p-3 bg-emerald-50/60 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-emerald-700">VOLNO</span>
                <span className="text-[10px] font-mono text-emerald-600">4 GB</span>
              </div>
            </div>
          </div>

          {/* Pokus o spuštění hry */}
          <div className="w-full max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-2xl bg-rose-50 border-2 border-rose-300 text-xs font-bold text-rose-950">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 bg-white rounded-lg border border-rose-200 font-mono text-rose-800 text-xs">
                Chci spustit: 3D_Hra.exe (potřebuje 2 bloky = 8 GB)
              </span>
            </div>
            <div className="text-rose-700 flex items-center gap-1.5 font-black text-xs uppercase">
              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>❌ Chyba: Volný je jen 1 blok (4 GB), hra se nevejde!</span>
            </div>
          </div>
        </div>

        {/* -------------------------------------------------------------
            PROBLÉM 2: FRAGMENTACE (Pevná lišta bloků s mezerami)
        ------------------------------------------------------------- */}
        <div className="p-6 rounded-3xl bg-slate-50 border-2 border-slate-200 space-y-4 mb-6">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-xs font-black uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>2. Problém: V RAM sice místo je, ale není v jednom kuse (Fragmentace)</span>
            </span>
            <span className="text-[11px] font-mono font-bold text-slate-500">
              Celkem 4 bloky RAM (Volné jsou 2 bloky, ale oddělené!)
            </span>
          </div>

          {/* Horizontální paměť RAM - 4 bloky */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Fyzická paměť RAM:
            </div>
            
            <div className="w-full max-w-3xl mx-auto grid grid-cols-4 border-4 border-slate-900 bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="border-r-4 border-slate-900 p-3 bg-slate-200/90 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-slate-900">Windows</span>
                <span className="text-[10px] font-mono text-slate-600">4 GB</span>
              </div>
              
              <div className="border-r-4 border-slate-900 p-3 bg-emerald-50/60 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-emerald-700">VOLNO</span>
                <span className="text-[10px] font-mono text-emerald-600">4 GB</span>
              </div>
              
              <div className="border-r-4 border-slate-900 p-3 bg-indigo-100 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-indigo-950">Spotify</span>
                <span className="text-[10px] font-mono text-indigo-700">4 GB</span>
              </div>
              
              <div className="p-3 bg-emerald-50/60 flex flex-col items-center justify-center min-h-[72px]">
                <span className="text-xs font-black text-emerald-700">VOLNO</span>
                <span className="text-[10px] font-mono text-emerald-600">4 GB</span>
              </div>
            </div>
          </div>

          {/* Pokus o spuštění hry v celku */}
          <div className="w-full max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-2xl bg-amber-50 border-2 border-amber-300 text-xs font-bold text-amber-950">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 bg-white rounded-lg border border-amber-200 font-mono text-amber-800 text-xs">
                Chci spustit: 3D_Hra.exe (potřebuje 2 bloky vedle sebe)
              </span>
            </div>
            <div className="text-amber-800 flex items-center gap-1.5 font-black text-xs uppercase">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>❌ Chyba: Volné jsou sice 2 bloky (8 GB), ale nejsou v kuse!</span>
            </div>
          </div>
        </div>

        {/* -------------------------------------------------------------
            ŘEŠENÍ: ROZŘEZÁNÍ PROCESU NA STRÁNKY (STRÁNKOVÁNÍ)
        ------------------------------------------------------------- */}
        <div className="p-6 rounded-3xl bg-emerald-50/70 border-2 border-emerald-300 space-y-6">
          <div className="text-xs font-black uppercase tracking-wider text-emerald-950 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Řešení: Rozřezání procesu na stejné stránky (Stránkování / Paging)</span>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed">
            Operační systém nedrží proces jako jeden velký neforemný balvan. Celý adresní prostor procesu rozseká na malé stejné kousky – <strong>stránky</strong> o pevné velikosti (nejčastěji <strong>4 KB</strong>):
          </p>

          {/* -------------------------------------------------------------
              SCHÉMA: BAREVNÉ ROZLOŽENÍ V RAM A NA DISKU
          ------------------------------------------------------------- */}
          <div className="p-6 rounded-2xl bg-white border-2 border-slate-300 shadow-xs space-y-5">
            <div className="text-xs font-black uppercase tracking-wider text-slate-800 text-center pb-2 border-b border-slate-200">
              Skutečnost v praxi: Části procesů leží v RAM nespojitě a zbytek odpočívá na disku!
            </div>

            {/* Dvě komponenty vedle sebe: Horizontální RAM a Velký Disk */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* VLEVO: Horizontální paměť RAM (8 sloupců z 12) */}
              <div className="lg:col-span-8 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black uppercase text-slate-900 tracking-wider">
                    Fyzická paměť RAM
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-500">
                    (nespojité rámce)
                  </span>
                </div>

                {/* Horizontální lišta RAM */}
                <div className="grid grid-cols-12 border-4 border-slate-900 bg-white rounded-xl overflow-hidden h-20 shadow-md">
                  {/* WORD 2x */}
                  <div className="border-r-2 border-slate-900 bg-amber-200 flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black text-amber-950 uppercase leading-none">WORD</span>
                    <span className="text-[9px] font-mono text-amber-800">část 0</span>
                  </div>
                  <div className="border-r-2 border-slate-900 bg-amber-200 flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black text-amber-950 uppercase leading-none">WORD</span>
                    <span className="text-[9px] font-mono text-amber-800">část 1</span>
                  </div>
                  
                  {/* EXCEL 2x */}
                  <div className="border-r-2 border-slate-900 bg-rose-500 text-white flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black uppercase leading-none">EXCEL</span>
                    <span className="text-[9px] font-mono text-rose-100">část 0</span>
                  </div>
                  <div className="border-r-2 border-slate-900 bg-rose-500 text-white flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black uppercase leading-none">EXCEL</span>
                    <span className="text-[9px] font-mono text-rose-100">část 1</span>
                  </div>
                  
                  {/* VOLNO */}
                  <div className="border-r-2 border-slate-300 bg-slate-50 flex items-center justify-center">
                    <span className="text-[9px] font-bold text-slate-400">VOLNO</span>
                  </div>
                  
                  {/* 3D GAME */}
                  <div className="border-r-2 border-slate-900 bg-blue-500 text-white flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black uppercase leading-none">3D GAME</span>
                    <span className="text-[9px] font-mono text-blue-100">část 0</span>
                  </div>
                  
                  {/* WORD */}
                  <div className="border-r-2 border-slate-900 bg-amber-200 flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black text-amber-950 uppercase leading-none">WORD</span>
                    <span className="text-[9px] font-mono text-amber-800">část 2</span>
                  </div>
                  
                  {/* VOLNO */}
                  <div className="border-r-2 border-slate-300 bg-slate-50 flex items-center justify-center">
                    <span className="text-[9px] font-bold text-slate-400">VOLNO</span>
                  </div>
                  
                  {/* EXCEL */}
                  <div className="border-r-2 border-slate-900 bg-rose-500 text-white flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black uppercase leading-none">EXCEL</span>
                    <span className="text-[9px] font-mono text-rose-100">část 2</span>
                  </div>
                  
                  {/* WORD */}
                  <div className="border-r-2 border-slate-900 bg-amber-200 flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black text-amber-950 uppercase leading-none">WORD</span>
                    <span className="text-[9px] font-mono text-amber-800">část 3</span>
                  </div>
                  
                  {/* 3D GAME 2x */}
                  <div className="border-r-2 border-slate-900 bg-blue-500 text-white flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black uppercase leading-none">3D GAME</span>
                    <span className="text-[9px] font-mono text-blue-100">část 1</span>
                  </div>
                  <div className="bg-blue-500 text-white flex flex-col items-center justify-center p-1 text-center">
                    <span className="text-[11px] font-black uppercase leading-none">3D GAME</span>
                    <span className="text-[9px] font-mono text-blue-100">část 2</span>
                  </div>
                </div>
              </div>

              {/* VPRAVO: Velký magnetický DISK (4 sloupce z 12) */}
              <div className="lg:col-span-4 flex flex-col items-center space-y-2">
                <span className="text-sm font-black uppercase text-slate-900 tracking-wider">
                  DISK (pagefile.sys)
                </span>

                {/* Kruhový magnetický talíř disku */}
                <div className="relative w-44 h-44 rounded-full border-4 border-slate-900 bg-gradient-to-tr from-slate-100 via-slate-200 to-slate-300 shadow-md flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border-4 border-slate-700 bg-slate-400 flex items-center justify-center shadow-inner">
                    <div className="w-3.5 h-3.5 rounded-full bg-slate-900"></div>
                  </div>

                  {/* Odložené části po obvodu */}
                  <div className="absolute top-2 left-6 px-2 py-0.5 rounded-md bg-amber-200 border-2 border-slate-900 text-[10px] font-black text-amber-950 rotate-[-15deg] shadow-xs">
                    WORD
                  </div>
                  <div className="absolute top-12 left-1 px-2 py-0.5 rounded-md bg-amber-200 border-2 border-slate-900 text-[10px] font-black text-amber-950 rotate-[-70deg] shadow-xs">
                    WORD
                  </div>

                  <div className="absolute top-2 right-6 px-2 py-0.5 rounded-md bg-blue-500 text-white border-2 border-slate-900 text-[10px] font-black rotate-[15deg] shadow-xs">
                    3D GAME
                  </div>
                  <div className="absolute top-12 right-1 px-2 py-0.5 rounded-md bg-blue-500 text-white border-2 border-slate-900 text-[10px] font-black rotate-[70deg] shadow-xs">
                    3D GAME
                  </div>
                  <div className="absolute top-24 right-2 px-2 py-0.5 rounded-md bg-blue-500 text-white border-2 border-slate-900 text-[10px] font-black rotate-[110deg] shadow-xs">
                    3D GAME
                  </div>

                  <div className="absolute bottom-2 left-8 px-2 py-0.5 rounded-md bg-rose-500 text-white border-2 border-slate-900 text-[10px] font-black rotate-[20deg] shadow-xs">
                    EXCEL
                  </div>
                  <div className="absolute bottom-2 right-8 px-2 py-0.5 rounded-md bg-rose-500 text-white border-2 border-slate-900 text-[10px] font-black rotate-[-20deg] shadow-xs">
                    EXCEL
                  </div>
                </div>
              </div>

            </div>

            {/* LEGENDA S PLNÝMI NÁZVY */}
            <div className="flex flex-wrap items-center justify-center gap-8 pt-4 border-t border-slate-200 text-xs font-black uppercase tracking-wider">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-5 rounded-md bg-amber-200 border-2 border-slate-900 inline-block"></span>
                <span className="text-slate-900">WORD</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-5 rounded-md bg-rose-500 border-2 border-slate-900 inline-block"></span>
                <span className="text-slate-900">EXCEL</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-5 rounded-md bg-blue-500 border-2 border-slate-900 inline-block"></span>
                <span className="text-slate-900">3D GAME</span>
              </div>
            </div>

            <div className="text-center text-xs text-slate-600 font-medium">
              💡 <em>Vidíš to na vlastní oči: Jednotlivé části programu (např. <strong>3D GAME</strong>) jsou v RAM rozházené na přeskáčku v různých rámcích a zbytek čeká na disku!</em>
            </div>
          </div>
        </div>
      </TheoryCard>

      {/* =========================================================================
          BLOK B: Postupně odkrývaná architektura (Proces ➔ Překladová tabulka ➔ RAM & Disk)
      ========================================================================= */}
      <TheoryCard
        icon={Cpu}
        title="Virtuální paměť a Překladová tabulka: Jak funguje Present bit a adresa"
        letter="B"
        tone="indigo"
      >
        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          Zde vidíš konkrétní příklad procesu <strong>3D_Hra.exe</strong>. Prozkoumej postupně krok za krokem, jak proces vidí svou paměť, jak funguje překladová tabulka a kde data reálně leží:
        </p>

        {/* -------------------------------------------------------------
            OVLÁDACÍ LIŠTA KROKŮ (POSTUPNÉ ODKRÝVÁNÍ)
        ------------------------------------------------------------- */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-100 rounded-2xl border border-slate-200 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setArchitectureStep(1)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                architectureStep === 1
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200'
              }`}
            >
              1. Krok: Jen proces (3D Hra)
            </button>

            <button
              type="button"
              onClick={() => setArchitectureStep(2)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                architectureStep === 2
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200'
              }`}
            >
              2. Krok: Odkrýt Překladovou tabulku (MMU)
            </button>

            <button
              type="button"
              onClick={() => setArchitectureStep(3)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                architectureStep === 3
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200'
              }`}
            >
              3. Krok: Odkrýt celou realitu (RAM a Disk)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setArchitectureStep(1)}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            title="Resetovat na 1. krok"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* -------------------------------------------------------------
            POSTUPNĚ ODKRÝVANÉ SCHÉMA (VŠECHNO ZAROVNANÉ VLEVO)
        ------------------------------------------------------------- */}
        <div className="p-6 rounded-3xl bg-slate-50 border-2 border-slate-200 mb-6 space-y-6">
          <div className="text-xs font-black uppercase tracking-wider text-slate-700 text-left flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
            <span>
              {architectureStep === 1 && '1. Krok: Pohled procesu – 3D Hra vidí své stránky souvisle za sebou'}
              {architectureStep === 2 && '2. Krok: Překladová tabulka v MMU – Ví přesně, co je v RAM (Present=1) a co na disku (Present=0)'}
              {architectureStep === 3 && '3. Krok: Kompletní propojení – Od virtuální stránky přes tabulku až do fyzické RAM a na disk'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* 1. SLOUPEC: Virtuální paměť procesu 3D Hra (VŽDY ZAROVNÁNO VLEVO) */}
            <div className="lg:col-span-3 space-y-2">
              <div className="text-left">
                <span className="text-xs font-black uppercase text-blue-900 block">1. Virtuální paměť</span>
                <span className="text-[10px] font-mono text-blue-700 font-bold">Proces: 3D_Hra.exe</span>
              </div>
              
              <div className="border-4 border-slate-900 rounded-xl overflow-hidden bg-white text-xs font-mono font-bold text-left shadow-sm">
                <div className="p-2.5 border-b-2 border-slate-900 bg-blue-50 text-blue-950">
                  Stránka 0: Instrukce (Kód hry)
                </div>
                <div className="p-2.5 border-b-2 border-slate-900 bg-blue-50 text-blue-950">
                  Stránka 1: Základní data (Hráč, body)
                </div>
                <div className="p-2.5 border-b-2 border-slate-900 bg-blue-50 text-blue-950">
                  Stránka 2: Level 1 (city)
                </div>
                <div className="p-2.5 bg-blue-50 text-blue-950">
                  Stránka 3: Level 2 (forest)
                </div>
              </div>

              <p className="text-[11px] text-slate-500 text-left pt-1 leading-tight">
                Hra si myslí, že má všechny instrukce a oba levely přímo u sebe v jednom souvislém bloku.
              </p>
            </div>

            {/* 2. SLOUPEC: Překladová tabulka stránek (ODKRYJE SE V KROKU 2 A 3) */}
            {architectureStep >= 2 && (
              <div className="lg:col-span-4 space-y-2 animate-in fade-in zoom-in-95 duration-300">
                <div className="text-left">
                  <span className="text-xs font-black uppercase text-indigo-900 block">2. Překladová tabulka stránek</span>
                  <span className="text-[10px] font-mono text-indigo-700 font-bold">(v čipu MMU procesoru)</span>
                </div>
                
                <div className="border-4 border-indigo-900 rounded-xl overflow-hidden bg-white text-xs font-mono shadow-sm">
                  {/* Hlavička tabulky */}
                  <div className="grid grid-cols-12 bg-indigo-950 text-white font-black text-[10px] uppercase p-2 border-b-2 border-indigo-900 text-left">
                    <div className="col-span-4 pl-1">Stránka hry</div>
                    <div className="col-span-3 text-center">Present</div>
                    <div className="col-span-5 text-right pr-1">Cíl překladu</div>
                  </div>

                  {/* Řádky tabulky */}
                  <div className="divide-y divide-indigo-100 font-bold">
                    {/* Stránka 0: Instrukce */}
                    <div className="grid grid-cols-12 p-2 items-center text-left bg-emerald-50/60">
                      <div className="col-span-4 text-slate-900 text-[11px] pl-1">0 (Instrukce)</div>
                      <div className="col-span-3 text-center">
                        <span className="px-1.5 py-0.5 rounded bg-emerald-200 text-emerald-950 text-[10px]">1 (RAM)</span>
                      </div>
                      <div className="col-span-5 text-emerald-800 text-[11px] flex items-center justify-end gap-1 pr-1">
                        <span>Rámec #2</span>
                        <ArrowRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      </div>
                    </div>

                    {/* Stránka 1: Data */}
                    <div className="grid grid-cols-12 p-2 items-center text-left bg-emerald-50/60">
                      <div className="col-span-4 text-slate-900 text-[11px] pl-1">1 (Data)</div>
                      <div className="col-span-3 text-center">
                        <span className="px-1.5 py-0.5 rounded bg-emerald-200 text-emerald-950 text-[10px]">1 (RAM)</span>
                      </div>
                      <div className="col-span-5 text-emerald-800 text-[11px] flex items-center justify-end gap-1 pr-1">
                        <span>Rámec #5</span>
                        <ArrowRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      </div>
                    </div>

                    {/* Stránka 2: Level 1 (city) na disku */}
                    <div className="grid grid-cols-12 p-2 items-center text-left bg-amber-50">
                      <div className="col-span-4 text-slate-900 text-[11px] pl-1">2 (L1: city)</div>
                      <div className="col-span-3 text-center">
                        <span className="px-1.5 py-0.5 rounded bg-amber-200 text-amber-950 text-[10px]">0 (DISK)</span>
                      </div>
                      <div className="col-span-5 text-amber-900 text-[10px] flex items-center justify-end gap-1 pr-1">
                        <span>swap ofs. 120</span>
                        <ArrowRight className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      </div>
                    </div>

                    {/* Stránka 3: Level 2 (forest) na disku */}
                    <div className="grid grid-cols-12 p-2 items-center text-left bg-amber-50">
                      <div className="col-span-4 text-slate-900 text-[11px] pl-1">3 (L2: forest)</div>
                      <div className="col-span-3 text-center">
                        <span className="px-1.5 py-0.5 rounded bg-amber-200 text-amber-950 text-[10px]">0 (DISK)</span>
                      </div>
                      <div className="col-span-5 text-amber-900 text-[10px] flex items-center justify-end gap-1 pr-1">
                        <span>swap ofs. 480</span>
                        <ArrowRight className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 text-left pt-1 leading-tight">
                  Když je <strong>Present = 1</strong>, hardware ví číslo rámce v RAM. Když je <strong>0</strong>, ví pozici na disku.
                </p>
              </div>
            )}

            {/* 3. SLOUPEC: Skutečná RAM a Disk (ODKRYJE SE AŽ V KROKU 3) */}
            {architectureStep === 3 && (
              <>
                {/* Reálná RAM */}
                <div className="lg:col-span-3 space-y-2 animate-in fade-in zoom-in-95 duration-300">
                  <div className="text-left">
                    <span className="text-xs font-black uppercase text-emerald-900 block">3. Reálná RAM</span>
                    <span className="text-[10px] font-mono text-emerald-700 font-bold">(křemíkové rámce)</span>
                  </div>
                  <div className="border-4 border-emerald-900 rounded-xl overflow-hidden bg-white text-xs font-mono font-bold text-left shadow-sm">
                    <div className="p-2 border-b border-slate-200 bg-slate-100 text-slate-500 pl-3">Rámec 0 [Chrome]</div>
                    <div className="p-2 border-b border-slate-200 bg-slate-100 text-slate-500 pl-3">Rámec 1 [Windows]</div>
                    <div className="p-2 border-b border-slate-200 bg-emerald-100 text-emerald-950 pl-3 flex items-center justify-between pr-2">
                      <span>Rámec 2 [Hra: Kód]</span>
                      <span className="text-[10px] font-sans px-1.5 py-0.2 rounded bg-emerald-300 text-emerald-950 font-black">Stránka 0</span>
                    </div>
                    <div className="p-2 border-b border-slate-200 bg-slate-100 text-slate-500 pl-3">Rámec 3 [Spotify]</div>
                    <div className="p-2 border-b border-slate-200 bg-slate-100 text-slate-500 pl-3">Rámec 4 [Chrome]</div>
                    <div className="p-2 bg-emerald-100 text-emerald-950 pl-3 flex items-center justify-between pr-2">
                      <span>Rámec 5 [Hra: Data]</span>
                      <span className="text-[10px] font-sans px-1.5 py-0.2 rounded bg-emerald-300 text-emerald-950 font-black">Stránka 1</span>
                    </div>
                  </div>
                </div>

                {/* Disk (Swap soubor) */}
                <div className="lg:col-span-2 space-y-2 animate-in fade-in zoom-in-95 duration-300">
                  <div className="text-left">
                    <span className="text-xs font-black uppercase text-amber-900 block">4. Disk</span>
                    <span className="text-[10px] font-mono text-amber-700 font-bold">(pagefile.sys)</span>
                  </div>
                  
                  <div className="relative border-4 border-slate-800 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 rounded-3xl p-2.5 shadow-md space-y-2 text-left text-[10px] font-mono font-bold">
                    <div className="w-full h-3.5 bg-slate-400 border-2 border-slate-600 rounded-full mb-1"></div>
                    <div className="p-1.5 bg-amber-200 border-2 border-amber-500 rounded shadow-xs text-amber-950 leading-tight">
                      Ofs. 120:<br/><span className="text-[9px] text-amber-900">[Hra: city]</span>
                    </div>
                    <div className="p-1.5 bg-amber-200 border-2 border-amber-500 rounded shadow-xs text-amber-950 leading-tight">
                      Ofs. 480:<br/><span className="text-[9px] text-amber-900">[Hra: forest]</span>
                    </div>
                    <div className="w-full h-3.5 bg-slate-400 border-2 border-slate-600 rounded-full mt-1"></div>
                  </div>
                </div>
              </>
            )}

          </div>
        </div>

        {/* Velké tlačítko nápovědy: Analogie pracovního stolu a šuplíku */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => setShowDeskAnalogy((prev) => !prev)}
            className="w-full p-4 rounded-2xl bg-amber-50 hover:bg-amber-100/80 border-2 border-amber-300 transition-all flex items-center justify-between gap-4 text-left shadow-xs cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-black text-amber-950">
                  💡 Chceš si to představit jednoduše? Ukázat analogii: Malý stůl (RAM) a velký šuplík (Disk)
                </div>
                <div className="text-xs text-amber-800 font-medium">
                  Klikni pro jednoduché vysvětlení, jak spolupracuje RAM, disk a tabulka stránek
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-xs font-bold text-amber-900 shrink-0">
              <span>{showDeskAnalogy ? 'Skrýt nápovědu' : 'Zobrazit nápovědu'}</span>
              {showDeskAnalogy ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </div>
          </button>

          {showDeskAnalogy && (
            <div className="mt-3 p-5 rounded-2xl bg-amber-50/60 border-2 border-amber-200 space-y-3 animate-in fade-in duration-300">
              <p className="text-sm text-slate-700 leading-relaxed">
                Představ si, že se učíš z <strong>velkého šanonu (programu)</strong>, který má 100 listů papíru, ale máš před sebou jen <strong>maličký pracovní stůl</strong>, na který se vejdou jen <strong>2 listy najednou</strong>:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-white border border-amber-200 space-y-1">
                  <div className="font-black text-amber-950">1. Pracovní stůl = Fyzická RAM</div>
                  <p className="text-slate-600 leading-relaxed">
                    Na stole máš vyložené jen ty <strong>2 listy (stránky)</strong>, ze kterých právě teď čteš. Čtení ze stolu je okamžité.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-amber-200 space-y-1">
                  <div className="font-black text-amber-950">2. Šuplík pod stolem = Disk (SSD)</div>
                  <p className="text-slate-600 leading-relaxed">
                    Zbylých <strong>98 listů</strong>, které teď nepotřebuješ, odpočívá v šuplíku (<code className="font-mono">pagefile.sys</code>), aby nezabíraly místo na stole.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-amber-200 space-y-1">
                  <div className="font-black text-amber-950">3. Obsah šanonu = Tabulka stránek</div>
                  <p className="text-slate-600 leading-relaxed">
                    Seznam, ve kterém je u každého listu napsáno: <em>„List #1 je na stole vlevo, List #3 je v šuplíku.“</em>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>


      </TheoryCard>

      {/* =========================================================================
          BLOK C: Výpadek stránky (Page Fault)
      ========================================================================= */}
      <TheoryCard
        icon={HardDrive}
        title="Co se stane, když data chybí v RAM? (Page Fault)"
        letter="C"
        tone="emerald"
      >
        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          Hráč dohrál úvod a hra potřebuje <strong>Stránku 3: Level 2 (forest)</strong>. Ta má ale v tabulce <strong>Present = 0</strong> (leží na disku). Co operační systém udělá?
        </p>

        {/* 3 jednoduché kroky za sebou */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          <div className="p-4 rounded-2xl bg-rose-50/70 border-2 border-rose-200 text-left space-y-1.5">
            <div className="text-xs font-black text-rose-900 uppercase flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] shrink-0 font-bold">1</span>
              <span>Výpadek (Page Fault)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Procesor zjistí, že data nejsou v RAM. Okamžitě hru pozastaví a předá řízení operačnímu systému.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 border-2 border-amber-200 text-left space-y-1.5">
            <div className="text-xs font-black text-amber-900 uppercase flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center text-[10px] shrink-0 font-bold">2</span>
              <span>Načtení z disku do RAM</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              OS najde <em>Level 2</em> na disku (<code className="font-mono text-amber-900 font-bold">pagefile.sys</code>) a zkopíruje ho do volného rámce v RAM.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/70 border-2 border-emerald-200 text-left space-y-1.5">
            <div className="text-xs font-black text-emerald-900 uppercase flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] shrink-0 font-bold">3</span>
              <span>Přepsání tabulky a start</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              V tabulce se změní <strong>Present na 1</strong> s novým číslem rámce. Hra se odbrzdí a pokračuje v lese.
            </p>
          </div>
        </div>

        {/* Stručný praktický závěr */}
        <div className="p-3.5 rounded-2xl bg-slate-100 border border-slate-300 text-xs text-slate-700 leading-relaxed text-left flex items-start gap-2.5">
          <span className="text-base shrink-0">⚠️</span>
          <span>
            <strong>Proč se počítač s malou RAM seká?</strong> RAM je tisíckrát rychlejší než disk. Když RAM dojde, počítač tráví všechen čas neustálým kopírováním stránek mezi RAM a diskem (tzv. <em>Thrashing</em>).
          </span>
        </div>
      </TheoryCard>
    </div>
  );
}
