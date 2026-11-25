'use client';

import React, { useState, useEffect } from 'react';
import {
  Download,
  Trash2,
  CheckCircle2,
  Monitor,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';
import { VirtualMemoryWorksheetAnswers } from './VirtualMemoryTypes';
import { exportVirtualMemoryWord } from './VirtualMemoryWordExport';

const STORAGE_KEY = 'intlab_worksheet_virtual_memory_v2';

export default function VirtualMemoryLabTab() {
  const [studentName, setStudentName] = useState('');
  const [answers, setAnswers] = useState<VirtualMemoryWorksheetAnswers>({});
  const [saveStatus, setSaveStatus] = useState<string>('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        if (data.studentName) setStudentName(data.studentName);
        if (data.answers) setAnswers(data.answers);
      }
    } catch (e) {
      console.error('Chyba při načítání protokolu virtuální paměti:', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ studentName, answers }));
      setSaveStatus('Uloženo');
      const timer = setTimeout(() => setSaveStatus(''), 2000);
      return () => clearTimeout(timer);
    } catch (e) {
      console.error('Chyba při ukládání protokolu virtuální paměti:', e);
    }
  }, [studentName, answers]);

  const handleAnswerChange = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearAll = () => {
    if (confirm('Opravdu chcete smazat všechny zadané odpovědi v tomto protokolu?')) {
      setStudentName('');
      setAnswers({});
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* HORNÍ HLAVIČKA: JMÉNO STUDENTA A AKČNÍ LIŠTA */}
      <div className="p-5 bg-slate-50/90 rounded-3xl border-2 border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
        <div className="w-full md:w-auto flex-1">
          <label className="block text-xs font-black uppercase tracking-wider text-slate-500 mb-1.5">
            Jméno a příjmení studenta
          </label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Zadejte své jméno a příjmení..."
            className="w-full max-w-md px-4 py-2 rounded-xl border-2 border-slate-300 text-slate-900 font-bold focus:border-indigo-600 focus:outline-none transition-colors shadow-xs text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          {saveStatus && (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {saveStatus}
            </span>
          )}

          <button
            onClick={() => exportVirtualMemoryWord(studentName, answers)}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all text-xs cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Exportovat do Wordu (.doc)</span>
          </button>

          <button
            onClick={handleClearAll}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-xl border border-rose-200 transition-colors text-xs cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Vymazat</span>
          </button>
        </div>
      </div>

      {/* PŘÍPRAVA PLOCHY: 3 STRUČNÉ KROKY VEDLE SEBE */}
      <div className="p-5 rounded-3xl bg-sky-50/80 border-2 border-sky-200 space-y-3">
        <div className="flex items-center gap-2 text-sky-950 font-black text-sm">
          <Monitor className="w-4 h-4 text-sky-600 shrink-0" />
          <span>Příprava plochy před měřením (3 kroky)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-700">
          <div className="bg-white rounded-2xl border border-sky-200/80 p-3 space-y-1">
            <div className="font-black text-sky-900">1. Levá půlka (Win + ←)</div>
            <p className="leading-relaxed">
              Spusť testovací aplikaci (<strong>Alokace RAM a virtuální paměť</strong>). Zatím nic
              nealokuj – přečti si <em>Počáteční stav</em> a zapiš Úlohu 1.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-sky-200/80 p-3 space-y-1">
            <div className="font-black text-sky-900">2. Pravá půlka (Win + →)</div>
            <p className="leading-relaxed">
              Otevři <strong>Správce úloh</strong> (
              <kbd className="bg-slate-100 px-1 border rounded font-mono font-bold">Ctrl+Shift+Esc</kbd>)
              ➔ <strong>Výkon ➔ Paměť</strong> (a případně <strong>Podrobnosti</strong> podle PID).
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-sky-200/80 p-3 space-y-1">
            <div className="font-black text-sky-900">3. Dvě klíčové hodnoty</div>
            <p className="leading-relaxed">
              Porovnávej <strong>fyzickou RAM</strong> (<em>Používá se</em>) a{' '}
              <strong>celkový závazek RAM + swap</strong> (<em>Potvrzeno</em>).
            </p>
          </div>
        </div>
      </div>

      {/* =========================================================================
          ÚLOHA 1: MAPA PAMĚTI MÉHO POČÍTAČE (KONZOLE VS. SPRÁVCE ÚLOH)
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-xs shrink-0">
            1
          </span>
          <div>
            <h3 className="text-base font-black text-slate-900 tracking-tight">
              Úloha 1: Mapa paměti počítače (Konzole vs. Správce úloh)
            </h3>
            <p className="text-xs text-slate-500">
              Porovnej <em>Počáteční stav (před alokací)</em> v konzoli s hodnotami ve Správci úloh (Výkon ➔ Paměť).
            </p>
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-blue-50/70 border border-blue-200 text-xs text-blue-950 leading-relaxed">
          💡 <strong>Co znamená „celkový závazek (RAM + swap)“ / „Potvrzeno“?</strong> První číslo je paměť
          aktuálně slíbená běžícím programům, <strong>druhé číslo</strong> je celkový strop{' '}
          <code className="font-mono font-bold">Fyzická RAM + pagefile.sys</code>.
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <label className="text-xs font-bold text-slate-800 block">
              a) Celková fyzická RAM:
            </label>
            <input
              type="text"
              value={answers['t1_physical_ram'] || ''}
              onChange={(e) => handleAnswerChange('t1_physical_ram', e.target.value)}
              placeholder="např. 32 252 MB (32 GB)"
              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 font-mono font-bold text-slate-900 text-xs focus:border-blue-600 focus:outline-none bg-white"
            />
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <label className="text-xs font-bold text-slate-800 block">
              b) Celkový závazek (RAM+swap):
            </label>
            <input
              type="text"
              value={answers['t1_virtual_memory'] || ''}
              onChange={(e) => handleAnswerChange('t1_virtual_memory', e.target.value)}
              placeholder="např. 35 488 MB (35,5 GB)"
              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 font-mono font-bold text-slate-900 text-xs focus:border-blue-600 focus:outline-none bg-white"
            />
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <label className="text-xs font-bold text-slate-800 block">
              c) Velikost swapu (b − a):
            </label>
            <input
              type="text"
              value={answers['t1_swap_diff'] || ''}
              onChange={(e) => handleAnswerChange('t1_swap_diff', e.target.value)}
              placeholder="např. cca 3 236 MB (3,2 GB)"
              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 font-mono font-bold text-slate-900 text-xs focus:border-blue-600 focus:outline-none bg-white"
            />
          </div>

          <div className="p-3 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-1.5">
            <label className="text-xs font-bold text-blue-950 block">
              d) Aktuálně volná fyzická RAM:
            </label>
            <input
              type="text"
              value={answers['t1_free_ram'] || ''}
              onChange={(e) => handleAnswerChange('t1_free_ram', e.target.value)}
              placeholder="např. cca 21 000 MB (21 GB)"
              className="w-full px-3 py-1.5 rounded-lg border border-blue-300 font-mono font-bold text-slate-900 text-xs focus:border-blue-600 focus:outline-none bg-white"
            />
          </div>
        </div>
      </div>

      {/* =========================================================================
          ÚLOHA 2: KONTROLOVANÁ ALOKACE 3 GB (3072 MB ZA 10 S)
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center font-black text-xs shrink-0">
            2
          </span>
          <div>
            <h3 className="text-base font-black text-slate-900 tracking-tight">
              Úloha 2: Kontrolovaná alokace 3 GB (3072 MB za 10 s)
            </h3>
            <p className="text-xs text-slate-500">
              V aplikaci zadej <strong>3072</strong> MB a dobu <strong>10</strong> s. Sleduj konzoli i graf Správce úloh a vyplň srovnávací tabulku.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-black uppercase tracking-wider text-[11px]">
                <th className="text-left py-2.5 px-3 rounded-tl-xl border border-slate-200 w-48">
                  Okamžik měření
                </th>
                <th className="text-left py-2.5 px-3 border border-slate-200">
                  Proces v RAM (MB)
                </th>
                <th className="text-left py-2.5 px-3 rounded-tr-xl border border-slate-200">
                  PC fyzická RAM (obsazeno / %)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="bg-white">
                <td className="p-2.5 border border-slate-200 font-black text-slate-800">
                  Před alokací
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t2_before_proc'] || ''}
                    onChange={(e) => handleAnswerChange('t2_before_proc', e.target.value)}
                    placeholder="např. 25 MB"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 font-medium focus:border-indigo-600 focus:outline-none"
                  />
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t2_before_ram'] || ''}
                    onChange={(e) => handleAnswerChange('t2_before_ram', e.target.value)}
                    placeholder="např. 11 064 MB (34 %)"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 font-medium focus:border-indigo-600 focus:outline-none"
                  />
                </td>
              </tr>

              <tr className="bg-indigo-50/35">
                <td className="p-2.5 border border-slate-200 font-black text-indigo-900">
                  Po alokaci (3 072 MB)
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t2_after_proc'] || ''}
                    onChange={(e) => handleAnswerChange('t2_after_proc', e.target.value)}
                    placeholder="např. 3 098 MB"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 font-medium focus:border-indigo-600 focus:outline-none"
                  />
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t2_after_ram'] || ''}
                    onChange={(e) => handleAnswerChange('t2_after_ram', e.target.value)}
                    placeholder="např. 14 140 MB (44 %)"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 font-medium focus:border-indigo-600 focus:outline-none"
                  />
                </td>
              </tr>

              <tr className="bg-emerald-50/35">
                <td className="p-2.5 border border-slate-200 font-black text-emerald-900">
                  Po uvolnění (Enter)
                </td>
                <td className="p-2 border border-slate-200 text-slate-500 italic px-3">
                  Proces skončil (0 MB)
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t2_free_ram'] || ''}
                    onChange={(e) => handleAnswerChange('t2_free_ram', e.target.value)}
                    placeholder="spadla zpět o ~3 GB"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 font-medium focus:border-emerald-600 focus:outline-none"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* =========================================================================
          ÚLOHA 3: PŘEKROČENÍ VOLNÉ FYZICKÉ RAM (VOLNÁ RAM + 2 GB)
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-amber-600 text-white flex items-center justify-center font-black text-xs shrink-0">
            3
          </span>
          <div>
            <h3 className="text-base font-black text-slate-900 tracking-tight">
              Úloha 3: Překročení volné fyzické RAM (Volná RAM + 2 GB)
            </h3>
            <p className="text-xs text-slate-500">
              Spusť aplikaci znovu a zadej přibližně o <strong>2 GB (2 048 MB) více</strong>, než je tvá aktuálně volná fyzická RAM z Úlohy 1d (doba náběhu <strong>12 s</strong>).
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">
              a) Kolik MB jsi zadal(a) a co udělala fyzická RAM oproti RAM + swap?
            </label>
            <input
              type="text"
              value={answers['t3_target_and_ram'] || ''}
              onChange={(e) => handleAnswerChange('t3_target_and_ram', e.target.value)}
              placeholder="např. zadáno 23 000 MB – fyzická RAM narazila k 96 %, ale RAM+swap dál rostlo"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-amber-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">
              b) Spadl program, nebo ho Windows zachránil? Jak? (1 věta)
            </label>
            <input
              type="text"
              value={answers['t3_how_os_saved'] || ''}
              onChange={(e) => handleAnswerChange('t3_how_os_saved', e.target.value)}
              placeholder="např. Nespadl – Windows odložil část nepoužívaných dat z RAM na disk (swap)."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-amber-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* =========================================================================
          ÚLOHA 4: EXTRÉMNÍ TEST – ALOKACE CELÉ FYZICKÉ RAM POČÍTAČE
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-rose-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-rose-600 text-white flex items-center justify-center font-black text-xs shrink-0">
              4
            </span>
            <div>
              <h3 className="text-base font-black text-slate-900 tracking-tight">
                Úloha 4: Extrémní test – alokace celé fyzické RAM počítače
              </h3>
              <p className="text-xs text-slate-500">
                Zkus procesu přidělit velikost <strong>celé fyzické RAM tvého PC</strong> (např. <strong>16384</strong> MB u 16 GB PC nebo <strong>32768</strong> MB u 32 GB PC, doba <strong>12 s</strong>).
              </p>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200 text-[11px] font-bold flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
            Nejprve si ulož rozdělanou práci
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">
              a) Podařilo se alokovat celou RAM, nebo došlo k chybě? Kolik MB se stihlo alokovat?
            </label>
            <input
              type="text"
              value={answers['t4_allocated_result'] || ''}
              onChange={(e) => handleAnswerChange('t4_allocated_result', e.target.value)}
              placeholder="např. Zastavilo se na 24 000 MB / nebo doběhlo do konce za cenu swapu"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-rose-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">
              b) Jak reagoval program a systém (OutOfMemoryException, zpomalení, aktivita disku)?
            </label>
            <input
              type="text"
              value={answers['t4_system_reaction'] || ''}
              onChange={(e) => handleAnswerChange('t4_system_reaction', e.target.value)}
              placeholder="Popiš chování konzole, oken a grafů ve Správci úloh..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-rose-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-bold text-slate-700">
              c) Vysvětlení: Proč jeden proces nemůže obsadit 100 % fyzické RAM (anebo jen za jakou cenu)?
            </label>
            <textarea
              rows={2}
              value={answers['t4_why_limit'] || ''}
              onChange={(e) => handleAnswerChange('t4_why_limit', e.target.value)}
              placeholder="Vysvětli roli jádra Windows, ostatních běžících programů a limitu virtuální paměti (RAM + swap)..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-rose-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* ZÁVĚREČNÝ TIP */}
      <div className="p-4 rounded-3xl bg-amber-50 border-2 border-amber-200 text-xs text-amber-950 flex items-start gap-3 shadow-xs">
        <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-black text-amber-900">
            Proč má prázdný proces na startu větší „fyzickou RAM“ (~25 MB) než „vlastní závazek“ (~7 MB)?{' '}
          </span>
          <span className="text-amber-900/90 leading-relaxed">
            Rozdíl tvoří <strong>sdílené systémové knihovny</strong> (DLL), které proces používá společně s ostatními
            programy v RAM – nepočítají se proto do jeho soukromého závazku.
          </span>
        </div>
      </div>
    </div>
  );
}
