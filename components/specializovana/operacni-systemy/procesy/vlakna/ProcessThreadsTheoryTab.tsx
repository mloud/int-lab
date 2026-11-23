'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Cpu,
  GitBranch,
  Lightbulb,
  MemoryStick,
  ShieldAlert,
} from 'lucide-react';
import { TheoryCard, Callout } from '../../souborove-systemy/FsShared';

export const ProcessThreadsTheoryTab: React.FC = () => {
  const [showAnalogy, setShowAnalogy] = useState(false);

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      {/* ========================================================================= */}
      {/* BLOK A: MOST Z PR1–PR3 – LIMIT PROCESU S JEDNÍM REGISTREM PC A STAVEM      */}
      {/* ========================================================================= */}
      <TheoryCard
        icon={AlertTriangle}
        title="Proč by náš dosavadní proces ve 3D hře zamrzl?"
        letter="A"
        tone="indigo"
      >
        <p className="text-sm text-slate-600 leading-relaxed mb-4">
          Z minulých kapitol víme, že procesor čte instrukce procesu podle registru <code>PC</code>.{' '}
          <strong>A co se stane v tomto případě?</strong>
        </p>

        {/* VIZUÁLNÍ SCHÉMA VEDLE SEBE: INSTRUKCE S PC (VLEVO) + VELKÝ STAVOVÝ DIAGRAM PROCESU (VPRAVO) */}
        <div className="bg-slate-50 p-4 sm:p-6 rounded-3xl border-2 border-slate-200 mb-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* VLEVO: Instrukce procesu 3D hry v RAM + PC = 3 */}
            <div className="lg:col-span-4 bg-white rounded-2xl border-2 border-blue-200 p-4 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2.5">
                <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest">
                  Proces: 3D_Hra.exe
                </span>
                <span className="text-[10px] font-mono font-bold bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full">
                  PC = 3
                </span>
              </div>

              <div className="flex flex-col gap-2 font-mono text-xs">
                <div className="bg-emerald-600/40 text-emerald-950 font-bold py-2 px-3 rounded-xl border border-emerald-300 flex items-center justify-between">
                  <span>1: VYKRESLI SNÍMEK</span>
                  <span className="text-[10px] opacity-75">16 ms</span>
                </div>
                <div className="bg-emerald-600/40 text-emerald-950 font-bold py-2 px-3 rounded-xl border border-emerald-300 flex items-center justify-between">
                  <span>2: SPOČÍTEJ FYZIKU</span>
                  <span className="text-[10px] opacity-75">5 ms</span>
                </div>
                <div className="bg-rose-600 text-white font-bold py-2.5 px-3 rounded-xl shadow-sm ring-2 ring-rose-300 flex items-center justify-between gap-1">
                  <span>3: NAČTI TEXTURU</span>
                  <span className="text-[10px] bg-white text-rose-800 px-1.5 py-0.5 rounded font-black shrink-0">
                    ◀ PC (2 000 ms)
                  </span>
                </div>
              </div>
            </div>

            {/* VPRAVO: Velké 5stavové schéma z PR3 (NEW a EXIT šedě, zvýrazněný stav BLOCKED) */}
            <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs flex justify-center">
              <svg viewBox="0 0 640 245" className="w-full h-auto">
                {/* UZEL 1: NEW (šedě pro úplnost) */}
                <rect x="8" y="24" width="84" height="54" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2.5" />
                <text x="50" y="56" textAnchor="middle" fill="#94a3b8" fontSize="13.5" fontWeight="bold">NEW</text>

                {/* Šipka NEW -> READY (šedě) */}
                <path d="M 92 51 L 128 51" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
                <polygon points="123,46 133,51 123,56" fill="#cbd5e1" />

                {/* UZEL 2: READY */}
                <rect x="134" y="18" width="132" height="66" rx="16" fill="#eff6ff" stroke="#60a5fa" strokeWidth="2.5" />
                <text x="200" y="47" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="bold">PŘIPRAVEN</text>
                <text x="200" y="66" textAnchor="middle" fill="#2563eb" fontSize="11.5" fontWeight="bold">(READY)</text>

                {/* Šipka READY -> RUNNING */}
                <path d="M 266 51 L 368 51" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="5 3" />
                <polygon points="363,46 373,51 363,56" fill="#94a3b8" />

                {/* UZEL 3: RUNNING (neaktivní – proces opustil CPU!) */}
                <rect x="374" y="18" width="146" height="66" rx="16" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="5 3" />
                <text x="447" y="46" textAnchor="middle" fill="#64748b" fontSize="12.5" fontWeight="bold">BĚŽÍCÍ (RUNNING)</text>
                <text x="447" y="65" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="bold">CPU opuštěno</text>

                {/* Šipka RUNNING -> EXIT (šedě) */}
                <path d="M 520 51 L 552 51" fill="none" stroke="#cbd5e1" strokeWidth="2.5" />
                <polygon points="547,46 557,51 547,56" fill="#cbd5e1" />

                {/* UZEL 5: EXIT (šedě pro úplnost) */}
                <rect x="558" y="24" width="74" height="54" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2.5" />
                <text x="595" y="56" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="bold">EXIT</text>

                {/* Výrazná šipka RUNNING -> BLOCKED */}
                <path d="M 447 84 L 447 184 L 428 184" fill="none" stroke="#e11d48" strokeWidth="4" />
                <polygon points="434,177 422,184 434,191" fill="#e11d48" />
                <text x="458" y="130" textAnchor="start" fill="#be123c" fontSize="12" fontWeight="bold">Krok 3: Disk I/O</text>
                <text x="458" y="146" textAnchor="start" fill="#be123c" fontSize="11">(Načítání textury)</text>

                {/* UZEL 4: BLOCKED (AKTIVNÍ – CELÝ PROCES STOJÍ 2 SEKUNDY!) */}
                <rect x="218" y="142" width="204" height="84" rx="18" fill="#fff1f2" stroke="#e11d48" strokeWidth="4" />
                <text x="320" y="170" textAnchor="middle" fill="#9f1239" fontSize="13.5" fontWeight="bold">
                  BLOKOVANÝ (BLOCKED)
                </text>
                <text x="320" y="190" textAnchor="middle" fill="#e11d48" fontSize="12" fontWeight="bold">
                  Čeká 2 000 ms na texturu
                </text>
                <text x="320" y="210" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="bold">
                  ⚠ CELÁ HRA ZAMRZLA!
                </text>

                {/* Šipka BLOCKED -> READY */}
                <path d="M 218 184 L 200 184 L 200 90" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="5 3" />
                <polygon points="195,95 200,85 205,95" fill="#94a3b8" />
                <text x="190" y="142" textAnchor="end" fill="#64748b" fontSize="11" fontWeight="bold">Až za 2 s</text>
              </svg>
            </div>
          </div>

          <p className="text-xs text-slate-600 text-center mt-3">
            Protože má proces jen <strong>jeden registr <code>PC</code></strong> (zaseknutý na instrukci 3) a{' '}
            <strong>jeden stav</strong> (<code>BLOCKED</code>), nemůže se vrátit k vykreslování snímků.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-950">
          <strong className="text-emerald-800">✅ Řešení v jednom procesu:</strong> Dva nezávislé čítače <code>PC</code>{' '}
          a dva stavy (jeden kreslí v <em>RUNNING</em>, druhý čeká v <em>BLOCKED</em>).
        </div>
      </TheoryCard>

      {/* ========================================================================= */}
      {/* BLOK B: DEFINICE VLÁKNA + SCHÉMA PROCESU JAKO SCHRÁNKY                    */}
      {/* ========================================================================= */}
      <TheoryCard
        icon={GitBranch}
        title="Co je vlákno (Thread)? Proces jako společná schránka v RAM"
        letter="B"
        tone="emerald"
      >
        <div className="bg-emerald-50/70 border-2 border-emerald-200 rounded-2xl p-3.5 sm:p-4 mb-4 text-sm text-emerald-950 leading-relaxed">
          <strong>Vlákno (Thread)</strong> je samostatný výpočetní proud uvnitř procesu. Každý proces má alespoň jedno
          hlavní vlákno; využití více vláken najednou se nazývá <strong>multithreading (vícevláknovost)</strong>.{' '}
          <strong>Proces je jen společná schránka v RAM – na CPU ve skutečnosti běží jeho vlákna:</strong>
        </div>

        {/* VĚTŠÍ ROZKLIKÁVACÍ TLAČÍTKO NÁPOVĚDY: ANALOGIE KUCHYNĚ A KUCHAŘŮ */}
        <div className="mb-5">
          <button
            type="button"
            onClick={() => setShowAnalogy((v) => !v)}
            className="w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border-2 border-amber-300 bg-amber-50 hover:bg-amber-100/80 text-amber-950 font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer"
          >
            <span className="flex items-center gap-2 text-left">
              <Lightbulb className="w-5 h-5 text-amber-600 shrink-0" />
              <span>
                Chceš si to představit jednoduše? <strong>Ukázat analogii: Proces jako kuchyně, vlákna jako kuchaři</strong>
              </span>
            </span>
            {showAnalogy ? (
              <ChevronUp className="w-5 h-5 text-amber-700 shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-amber-700 shrink-0" />
            )}
          </button>

          {showAnalogy && (
            <div className="mt-2 p-4 sm:p-5 rounded-2xl border-2 border-amber-200 bg-white shadow-sm space-y-4 text-xs sm:text-sm text-slate-700 animate-in fade-in duration-200">
              <div className="space-y-1.5 leading-relaxed">
                <div>
                  🏠 <strong className="text-slate-900">PROCES = Kuchyně (místnost v RAM):</strong> Sama o sobě nic
                  neuvaří. Je to jen uzavřená místnost oddělená zdí od ostatních kuchyní (izolace z PR1), kde leží
                  otevřená kuchařka a suroviny.
                </div>
                <div>
                  👨‍🍳 <strong className="text-slate-900">VLÁKNA = Kuchaři uvnitř této kuchyně:</strong> Teprve kuchaři
                  skutečně pracují! Když jsou v kuchyni dva, jeden může čekat u pečící trouby (<em>BLOCKED</em>) a druhý
                  mezitím krájí zeleninu a vydává jídlo (<em>RUNNING</em>).
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs">
                <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-200">
                  <div className="font-black text-blue-950 mb-1.5">
                    Co mají kuchaři v kuchyni SPOLEČNÉ (sdílené zdroje):
                  </div>
                  <ul className="space-y-1 text-slate-700">
                    <li>• 📖 <strong>Stejná kniha receptů na pultu</strong> = <em>sdílený kód programu</em></li>
                    <li>• 🍲 <strong>Stejná lednice a hrnec</strong> = <em>sdílená data v RAM (co jeden osolí, má osolené i druhý)</em></li>
                    <li>• 📦 <strong>Stejná spíž se zásobami</strong> = <em>sdílené otevřené soubory</em></li>
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200">
                  <div className="font-black text-emerald-950 mb-1.5">
                    Co má každý kuchař SVÉ VLASTNÍ (soukromé):
                  </div>
                  <ul className="space-y-1 text-slate-700">
                    <li>• 🏷️ <strong>Vlastní jmenovka na zástěře</strong> = <em>TID (číslo vlákna)</em></li>
                    <li>• 👉 <strong>Prst na řádku, kde v receptu zrovna čte</strong> = <em>vlastní registr PC</em></li>
                    <li>• ⏱️ <strong>Co zrovna dělá (krájí vs. čeká)</strong> = <em>vlastní stav (RUNNING / BLOCKED)</em></li>
                    <li>• 📝 <strong>Poznámkový bloček v kapse</strong> = <em>vlastní pracovní prostor (zásobník)</em></li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ZJEDNODUŠENÉ SCHÉMA PROCESU JAKO SCHRÁNKY (PŘÍKLAD 3D HRY) */}
        <div className="w-full max-w-3xl mx-auto bg-blue-50 border-4 border-blue-200 rounded-3xl p-5 sm:p-6 shadow-md mb-6">
          {/* Hlavička schránky procesu */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4 pb-3 border-b-2 border-blue-200/80">
            <MemoryStick className="w-4 h-4 text-blue-600" />
            <span className="font-black text-blue-900 uppercase tracking-wider text-xs sm:text-sm">
              PROCES: 3D_Hra.exe (PID 2048) v RAM
            </span>
          </div>

          {/* HORNÍ ŘADA: 3 SDÍLENÉ ZDROJE VEDLE SEBE */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs">
            <div className="bg-white rounded-2xl border-2 border-emerald-200 p-3 shadow-xs">
              <div className="font-mono font-black text-emerald-700 text-[11px] mb-1">[ SDÍLENÝ KÓD ]</div>
              <div className="font-bold text-slate-800">Instrukce hry</div>
              <div className="text-[11px] text-slate-500 mt-0.5">(čtou obě vlákna)</div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-amber-300 p-3 shadow-xs">
              <div className="font-mono font-black text-amber-700 text-[11px] mb-1">[ SDÍLENÁ DATA ]</div>
              <div className="font-bold text-slate-800">Pozice hráče, textury</div>
              <div className="text-[11px] text-slate-500 mt-0.5">skore = 12 500</div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-blue-200 p-3 shadow-xs">
              <div className="font-mono font-black text-blue-700 text-[11px] mb-1">[ SDÍLENÉ SOUBORY ]</div>
              <div className="font-bold text-slate-800">mapa_level2.pak (disk)</div>
              <div className="text-[11px] text-slate-500 mt-0.5">připojení k síti</div>
            </div>
          </div>

          {/* PROPOJENÍ UPROSTŘED */}
          <div className="py-3 flex flex-col items-center justify-center text-blue-800">
            <div className="text-sm font-black tracking-widest leading-none">▲ &nbsp;&nbsp;&nbsp;&nbsp; ▲</div>
            <div className="text-xs font-black uppercase tracking-wider bg-blue-100 border border-blue-300 px-3 py-0.5 rounded-full my-1">
              sahají sem obě vlákna!
            </div>
            <div className="text-xs font-bold leading-none">│ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; │</div>
          </div>

          {/* SPODNÍ ŘADA: 2 VLÁKNA VEDLE SEBE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {/* Vlákno 1 */}
            <div className="bg-white rounded-2xl border-2 border-emerald-400 p-4 shadow-xs">
              <div className="flex items-center justify-between border-b border-emerald-100 pb-1.5 mb-2">
                <span className="font-black text-emerald-950 text-sm">VLÁKNO 1 (TID 101)</span>
                <span className="bg-emerald-600 text-white font-mono font-bold px-2 py-0.5 rounded-full text-[10px]">
                  RUNNING
                </span>
              </div>
              <div className="font-bold text-emerald-800 mb-2">Role: Vykreslování &amp; fyzika</div>
              <ul className="space-y-1 text-slate-700 font-medium">
                <li>• Vlastní registr <code>PC</code> (řádek 1)</li>
                <li>• Vlastní stav: <strong className="text-emerald-700">RUNNING</strong> (60 FPS)</li>
                <li>• Vlastní bloček*</li>
              </ul>
            </div>

            {/* Vlákno 2 */}
            <div className="bg-white rounded-2xl border-2 border-rose-300 p-4 shadow-xs">
              <div className="flex items-center justify-between border-b border-rose-100 pb-1.5 mb-2">
                <span className="font-black text-rose-950 text-sm">VLÁKNO 2 (TID 102)</span>
                <span className="bg-rose-600 text-white font-mono font-bold px-2 py-0.5 rounded-full text-[10px]">
                  BLOCKED
                </span>
              </div>
              <div className="font-bold text-rose-800 mb-2">Role: Načítání textury z disku</div>
              <ul className="space-y-1 text-slate-700 font-medium">
                <li>• Vlastní registr <code>PC</code> (řádek 3)</li>
                <li>• Vlastní stav: <strong className="text-rose-700">BLOCKED</strong> (čeká 2 s)</li>
                <li>• Vlastní bloček*</li>
              </ul>
            </div>
          </div>

          <div className="mt-3 text-[11px] text-slate-500 text-center">
            * Vlastnímu malému pracovnímu prostoru vlákna pro pomocné proměnné se odborně říká <strong>zásobník (Stack)</strong>.
          </div>
        </div>

        {/* Dvou-sloupcový tahák: Sdílené vs. Vlastní */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200">
            <h4 className="font-black text-blue-950 text-sm mb-2">
              Co všechna vlákna SDÍLEJÍ (drží PCB procesu)
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <li><strong>Kód programu</strong> (instrukce v RAM)</li>
              <li><strong>Společná data v RAM</strong> (text dokumentu, skóre hry, proměnné)</li>
              <li><strong>Otevřené soubory</strong> a síťová připojení</li>
              <li><strong>Uživatelská práva</strong> a hranice izolace v RAM</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
            <h4 className="font-black text-emerald-950 text-sm mb-2">
              Co má každé vlákno SVÉ VLASTNÍ
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <li><strong>TID (Thread ID)</strong> – unikátní identifikační číslo vlákna</li>
              <li><strong>Registry CPU a registr PC</strong> – kde v kódu zrovna čte (PR2)</li>
              <li><strong>Vlastní stav</strong> – <em>Ready / Running / Blocked</em> (PR3)</li>
              <li><strong>Malý vlastní pracovní prostor</strong> <em>(zásobník)</em> pro pomocné proměnné</li>
            </ul>
          </div>
        </div>

        <Callout kind="tip" title="Proč je přepnutí vláken (Context Switch) mnohem rychlejší než u procesů?">
          Když procesor přepíná z <strong>Vlákna 1</strong> na <strong>Vlákno 2</strong> téhož procesu,{' '}
          <strong>zůstává ve stejné ohrádce paměti RAM</strong>. Operační systém jen vymění registry (vč. <code>PC</code>)
          a pokračuje – nemusí pracně přepínat paměťovou mapu jiného procesu. Proto se vláknu někdy přezdívá{' '}
          <strong>„lehký proces“</strong>.
        </Callout>
      </TheoryCard>

      {/* ========================================================================= */}
      {/* BLOK C: SOFTWAROVÁ VS. HARDWAROVÁ VLÁKNA (SMT / HYPER-THREADING)          */}
      {/* ========================================================================= */}
      <TheoryCard
        icon={Cpu}
        title="Softwarové vs. Hardwarové vlákno (SMT / Hyper-Threading)"
        letter="C"
        tone="sky"
      >
        {/* Stručné porovnání ve 2 kompaktních řádcích */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm mb-5">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700">
            <strong className="text-indigo-800 block mb-0.5">Softwarová vlákna (tisíce ve Windows):</strong>
            Vytvářejí je programy (ve Správci úloh jich běžně vidíte 2 000–4 000). Plánovač OS je rychle střídá na CPU.
          </div>

          <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200 text-sky-950">
            <strong className="text-sky-800 block mb-0.5">Hardwarová vlákna = Logické procesory:</strong>
            Vlákna jednoho procesu mohou běžet skutečně současně na více <strong>fyzických jádrech</strong>. Díky{' '}
            <strong>SMT</strong> (AMD) / <strong>Hyper-Threadingu</strong> (Intel) navíc zvládne i <strong>1 fyzické jádro</strong>{' '}
            zpracovávat <strong>2 vlákna současně</strong> (+15–30 % výkonu).
          </div>
        </div>

        {/* VIZUÁLNÍ DIAGRAM PROCESORU (CPU) – BÍLÝ RÁMEČEK S PINY A DVĚMA VLÁKNY */}
        <div className="w-full max-w-xl mx-auto relative py-2">
          {/* Piny procesoru nahoře */}
          <div className="flex justify-around px-10">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={`t-${i}`} className="w-3 h-2 border-2 border-b-0 border-slate-400 bg-white rounded-t-xs" />
            ))}
          </div>

          {/* Tělo čipu CPU (nevybarvený bílý rámeček) */}
          <div className="bg-white border-4 border-slate-400 rounded-3xl p-4 sm:p-5 shadow-xs">
            <div className="flex items-center justify-center gap-2 pb-3 mb-4 border-b border-slate-200">
              <Cpu className="w-5 h-5 text-slate-700" />
              <span className="font-black uppercase tracking-wider text-xs sm:text-sm text-slate-800">
                1 JÁDRO CPU (SMT / Hyper-Threading = 2 vlákna současně)
              </span>
            </div>

            {/* Dva jednoduché rámečky vláken vedle sebe */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl border-2 border-emerald-400 p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-black text-slate-900">VLÁKNO 1 (TID 101)</span>
                  <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-300 px-2 py-0.5 rounded-full">
                    RUNNING
                  </span>
                </div>
                <div className="text-slate-600 font-semibold">Vykreslování grafiky</div>
              </div>

              <div className="rounded-2xl border-2 border-emerald-400 p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-black text-slate-900">VLÁKNO 2 (TID 102)</span>
                  <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-300 px-2 py-0.5 rounded-full">
                    RUNNING
                  </span>
                </div>
                <div className="text-slate-600 font-semibold">Výpočet fyziky</div>
              </div>
            </div>
          </div>

          {/* Piny procesoru dole */}
          <div className="flex justify-around px-10">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={`b-${i}`} className="w-3 h-2 border-2 border-t-0 border-slate-400 bg-white rounded-b-xs" />
            ))}
          </div>
        </div>
      </TheoryCard>

      {/* ========================================================================= */}
      {/* BLOK D: SHRNUTÍ V PRAXI – PROCES VS. VLÁKNO                               */}
      {/* ========================================================================= */}
      <TheoryCard
        icon={ShieldAlert}
        title="Shrnutí v praxi: Proces vs. Vlákno"
        letter="D"
        tone="purple"
      >
        {/* Kompaktní srovnávací tabulka (4 klíčové řádky) */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 mb-4">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-slate-800">
                <th className="py-2.5 px-4 font-black uppercase">Vlastnost</th>
                <th className="py-2.5 px-4 font-black uppercase text-blue-700 bg-blue-50/60">Proces (PID)</th>
                <th className="py-2.5 px-4 font-black uppercase text-emerald-700 bg-emerald-50/60">Vlákno (TID)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 bg-white">
              <tr>
                <td className="py-2 px-4 font-bold">Role v OS</td>
                <td className="py-2 px-4 bg-blue-50/20">Schránka (kontejner) zdrojů v RAM</td>
                <td className="py-2 px-4 bg-emerald-50/20 font-semibold">Výpočetní proud běžící na CPU</td>
              </tr>
              <tr>
                <td className="py-2 px-4 font-bold">Paměť v RAM</td>
                <td className="py-2 px-4 bg-blue-50/20">Vlastní izolovaná ohrádka</td>
                <td className="py-2 px-4 bg-emerald-50/20">Sdílená paměť procesu + vlastní bloček</td>
              </tr>
              <tr>
                <td className="py-2 px-4 font-bold">Přepínání (Context Switch)</td>
                <td className="py-2 px-4 bg-blue-50/20">Pomalé (mění se paměťový prostor)</td>
                <td className="py-2 px-4 bg-emerald-50/20">Rychlé (zůstává ve stejné RAM)</td>
              </tr>
              <tr>
                <td className="py-2 px-4 font-bold">Důsledek pádu</td>
                <td className="py-2 px-4 bg-blue-50/20 text-emerald-700 font-bold">Neohrozí ostatní procesy</td>
                <td className="py-2 px-4 bg-emerald-50/20 text-rose-700 font-bold">Pád vlákna shodí celý proces</td>
              </tr>
            </tbody>
          </table>
        </div>

        <Callout kind="warning" title="Příklad ze Správce úloh: Proč má Google Chrome nebo Edge každou záložku jako samostatný proces?">
          Protože vlákna sdílejí stejnou paměť, <strong>pád jediného vlákna shodí celý proces</strong>. Prohlížeče proto
          dávají každou otevřenou kartu do <strong>samostatného procesu</strong> – když zamrzne jeden web, spadne jen on
          a ostatní záložky běží dál.
        </Callout>
      </TheoryCard>
    </div>
  );
};
