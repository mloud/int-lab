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
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';

const STORAGE_KEY = 'intlab_worksheet_virtual_memory_v2';

export default function VirtualMemoryLabTab() {
  const [studentName, setStudentName] = useState('');
  const [answers, setAnswers] = useState<VirtualMemoryWorksheetAnswers>({});
  const [saveStatus, setSaveStatus] = useState<string>('');
  const [clearConfirmOpen, setClearConfirmOpen] = useState(false);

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
    setClearConfirmOpen(true);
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

      {/* =========================================================================
          ÚLOHA 1: ZJIŠTĚNÍ PAMĚTI POČÍTAČE (3 ZÁKLADNÍ ÚDAJE)
      ========================================================================= */}
      <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-xs shrink-0">
            1
          </span>
          <div>
            <h3 className="text-base font-black text-slate-900 tracking-tight">
              Úloha 1: Zjištění paměti počítače
            </h3>
            <p className="text-xs text-slate-500">
              Otevři <strong>Správce úloh</strong> (
              <kbd className="bg-slate-100 px-1 border rounded font-mono font-bold">Ctrl+Shift+Esc</kbd> ➔{' '}
              <strong>Výkon ➔ Paměť</strong>) a zapiš tyto 3 údaje:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <label className="text-xs font-bold text-slate-800 block">
              a) Celková fyzická RAM:
            </label>
            <input
              type="text"
              value={answers['t1_physical_ram'] || ''}
              onChange={(e) => handleAnswerChange('t1_physical_ram', e.target.value)}
              placeholder="např. 16 GB"
              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 font-mono font-bold text-slate-900 text-xs focus:border-blue-600 focus:outline-none bg-white"
            />
          </div>

          <div className="p-3 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-1.5">
            <label className="text-xs font-bold text-blue-950 block">
              b) Volná RAM (K dispozici):
            </label>
            <input
              type="text"
              value={answers['t1_free_ram'] || ''}
              onChange={(e) => handleAnswerChange('t1_free_ram', e.target.value)}
              placeholder="např. 10,4 GB"
              className="w-full px-3 py-1.5 rounded-lg border border-blue-300 font-mono font-bold text-slate-900 text-xs focus:border-blue-600 focus:outline-none bg-white"
            />
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <label className="text-xs font-bold text-slate-800 block">
              c) Celková virtuální paměť (Potvrzeno – druhá hodnota za lomítkem):
            </label>
            <input
              type="text"
              value={answers['t1_virtual_memory'] || ''}
              onChange={(e) => handleAnswerChange('t1_virtual_memory', e.target.value)}
              placeholder="např. 35,5 GB (z 14,2 / 35,5 GB)"
              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 font-mono font-bold text-slate-900 text-xs focus:border-blue-600 focus:outline-none bg-white"
            />
          </div>
        </div>
      </div>

      {/* PŘÍPRAVA PLOCHY PŘED MĚŘENÍM: 3 STRUČNÉ KROKY VEDLE SEBE */}
      <div className="p-5 rounded-3xl bg-sky-50/80 border-2 border-sky-200 space-y-3">
        <div className="flex items-center gap-2 text-sky-950 font-black text-sm">
          <Monitor className="w-4 h-4 text-sky-600 shrink-0" />
          <span>Příprava plochy před měřením (3 kroky)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-700">
          <div className="bg-white rounded-2xl border border-sky-200/80 p-3 space-y-1">
            <div className="font-black text-sky-900">1. Levá půlka (Win + ←)</div>
            <p className="leading-relaxed">
              Spusť program <strong><code>Virtualni pamet.exe</code></strong> (<em>Alokace RAM a virtuální paměť</em>) a nech okno viditelné v levé polovině obrazovky.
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
            <div className="font-black text-sky-900">3. Co sledovat v programu</div>
            <p className="leading-relaxed">
              Program vypisuje u procesu <strong>fyzickou RAM</strong> i <strong>odkládací soubor (<code>pagefile.sys</code>)</strong> a u celého PC <strong>fyzickou RAM</strong> i <strong>celkovou virtuální paměť</strong>.
            </p>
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
                <th className="text-left py-2.5 px-3 rounded-tl-xl border border-slate-200 w-44">
                  Okamžik měření
                </th>
                <th className="text-left py-2.5 px-3 border border-slate-200">
                  Proces v RAM (MB)
                </th>
                <th className="text-left py-2.5 px-3 border border-slate-200">
                  Proces v pagefile.sys (MB)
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
                    value={answers['t2_before_pagefile'] || ''}
                    onChange={(e) => handleAnswerChange('t2_before_pagefile', e.target.value)}
                    placeholder="např. 0 MB"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 font-medium focus:border-indigo-600 focus:outline-none"
                  />
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t2_before_ram'] || ''}
                    onChange={(e) => handleAnswerChange('t2_before_ram', e.target.value)}
                    placeholder="např. 8 420 / 16 384 MB (51 %)"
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
                    value={answers['t2_after_pagefile'] || ''}
                    onChange={(e) => handleAnswerChange('t2_after_pagefile', e.target.value)}
                    placeholder="např. 0 MB"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 font-medium focus:border-indigo-600 focus:outline-none"
                  />
                </td>
                <td className="p-2 border border-slate-200">
                  <input
                    type="text"
                    value={answers['t2_after_ram'] || ''}
                    onChange={(e) => handleAnswerChange('t2_after_ram', e.target.value)}
                    placeholder="např. 11 490 / 16 384 MB (70 %)"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 font-medium focus:border-indigo-600 focus:outline-none"
                  />
                </td>
              </tr>

              <tr className="bg-emerald-50/35">
                <td className="p-2.5 border border-slate-200 font-black text-emerald-900">
                  Po uvolnění (Enter)
                </td>
                <td colSpan={2} className="p-2 border border-slate-200 text-slate-500 italic px-3">
                  Proces skončil (0 MB v RAM i v pagefile.sys)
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
              Spusť aplikaci znovu a zadej přibližně o <strong>2 GB (2 048 MB) více</strong>, než je tvá aktuálně volná RAM z Úlohy 1b (doba náběhu <strong>12 s</strong>).
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
              <label className="text-xs font-bold text-slate-800 block">
                a1) Kolik MB jsi zadal(a)?
              </label>
              <input
                type="text"
                value={answers['t3_target_mb'] || ''}
                onChange={(e) => handleAnswerChange('t3_target_mb', e.target.value)}
                placeholder="např. 12 000 MB"
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 font-mono font-bold text-slate-900 text-xs focus:border-amber-600 focus:outline-none bg-white"
              />
            </div>

            <div className="p-3 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-1.5">
              <label className="text-xs font-bold text-amber-950 block">
                a2) Proces v RAM vs. v <code>pagefile.sys</code>:
              </label>
              <input
                type="text"
                value={answers['t3_proc_split'] || ''}
                onChange={(e) => handleAnswerChange('t3_proc_split', e.target.value)}
                placeholder="např. RAM 9 800 MB, pagefile 2 200 MB"
                className="w-full px-3 py-1.5 rounded-lg border border-amber-300 font-mono font-bold text-slate-900 text-xs focus:border-amber-600 focus:outline-none bg-white"
              />
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
              <label className="text-xs font-bold text-slate-800 block">
                a3) Co udělala celková virtuální paměť PC?
              </label>
              <input
                type="text"
                value={answers['t3_virt_mem'] || ''}
                onChange={(e) => handleAnswerChange('t3_virt_mem', e.target.value)}
                placeholder="např. Rostla dál i po zaplnění RAM"
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900 font-medium text-xs focus:border-amber-600 focus:outline-none bg-white"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">
              b) Spadl program, nebo ho Windows zachránil? Jak? (1 věta)
            </label>
            <input
              type="text"
              value={answers['t3_how_os_saved'] || ''}
              onChange={(e) => handleAnswerChange('t3_how_os_saved', e.target.value)}
              placeholder="např. Nespadl – Windows odložil část nepoužívaných dat z RAM do odkládacího souboru (pagefile.sys) na disku."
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
              placeholder="např. Zastavilo se na 24 000 MB / nebo doběhlo do konce za cenu odkládání do pagefile.sys"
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
        </div>
      </div>

      {/* ZÁVĚREČNÝ TIP */}
      <div className="p-4 rounded-3xl bg-amber-50 border-2 border-amber-200 text-xs text-amber-950 flex items-start gap-3 shadow-xs">
        <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-black text-amber-900">
            Proč ukazoval program v Úloze 2 u odkládacího souboru (<code>pagefile.sys</code>) 0 MB, ale při nedostatku RAM číslo vyrostlo?{' '}
          </span>
          <span className="text-amber-900/90 leading-relaxed">
            Dokud má počítač dost volné fyzické RAM, Windows drží celý proces v rychlé RAM. Teprve když volná
            RAM dojde, začne operační systém část stránek odkládat na disk do <strong>odkládacího souboru (<code>pagefile.sys</code>)</strong>.
          </span>
        </div>
      </div>

      <ConfirmDialog
        open={clearConfirmOpen}
        title="Vymazat protokol?"
        message="Opravdu chcete smazat všechny zadané odpovědi v tomto protokolu?"
        confirmLabel="Vymazat"
        tone="danger"
        onCancel={() => setClearConfirmOpen(false)}
        onConfirm={() => {
          setClearConfirmOpen(false);
          setStudentName('');
          setAnswers({});
          localStorage.removeItem(STORAGE_KEY);
        }}
      />
    </div>
  );
}
