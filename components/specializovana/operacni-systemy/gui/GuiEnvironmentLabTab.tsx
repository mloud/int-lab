'use client';

import React, { useState, useEffect } from 'react';
import { Download, Trash2, CheckCircle2, Monitor, Sliders, Keyboard } from 'lucide-react';
import { Gui1LabAnswers } from './guiEnvironmentData';
import { exportGui1LabWord } from './GuiEnvironmentWordExport';

const STORAGE_KEY = 'intlab_worksheet_oss1_gui1_v1';

export default function GuiEnvironmentLabTab() {
  const [studentName, setStudentName] = useState('');
  const [answers, setAnswers] = useState<Gui1LabAnswers>({});
  const [saveStatus, setSaveStatus] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        if (data.studentName) setStudentName(data.studentName);
        if (data.answers) setAnswers(data.answers);
      }
    } catch (e) {
      console.error('Chyba při načítání protokolu GUI1:', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ studentName, answers }));
      setSaveStatus('Uloženo');
      const timer = setTimeout(() => setSaveStatus(''), 2000);
      return () => clearTimeout(timer);
    } catch (e) {
      console.error('Chyba při ukládání protokolu GUI1:', e);
    }
  }, [studentName, answers]);

  const setField = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleClear = () => {
    if (confirm('Opravdu chceš smazat všechny zadané odpovědi v tomto pracovním listu?')) {
      setStudentName('');
      setAnswers({});
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* HLAVIČKA S JMÉNEM A EXPORTEM */}
      <div className="p-5 bg-slate-50/90 rounded-3xl border-2 border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="w-full md:w-auto flex-1">
          <label className="block text-xs font-black uppercase tracking-wider text-slate-500 mb-1.5">
            Jméno a příjmení studenta
          </label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Zadej své jméno a příjmení..."
            className="w-full max-w-md px-4 py-2 rounded-xl border-2 border-slate-300 text-slate-900 font-bold focus:border-indigo-600 focus:outline-none text-sm"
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
            type="button"
            onClick={() => exportGui1LabWord(studentName, answers)}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all text-xs cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Exportovat do Wordu (.doc)</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-xl border border-rose-200 transition-colors text-xs cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Vymazat</span>
          </button>
        </div>
      </div>

      {/* ÚLOHA 1 */}
      <section className="p-6 bg-white rounded-3xl border-2 border-slate-200 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
            <Monitor className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800">
              Úloha 1: Pitevna explorer.exe a dwm.exe ve Správci úloh
            </h2>
            <p className="text-sm text-slate-500">
              Otevři Správce úloh (<code>Ctrl + Shift + Esc</code>) ➔ záložka <strong>Podrobnosti</strong>.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
            <div className="text-xs font-black uppercase tracking-wider text-indigo-700">
              Proces explorer.exe
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">PID</label>
                <input
                  type="text"
                  value={answers.u1_exp_pid || ''}
                  onChange={(e) => setField('u1_exp_pid', e.target.value)}
                  placeholder="např. 6240"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Spotřeba RAM</label>
                <input
                  type="text"
                  value={answers.u1_exp_ram || ''}
                  onChange={(e) => setField('u1_exp_ram', e.target.value)}
                  placeholder="např. 85 MB"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
            <div className="text-xs font-black uppercase tracking-wider text-purple-700">
              Proces dwm.exe
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">PID</label>
                <input
                  type="text"
                  value={answers.u1_dwm_pid || ''}
                  onChange={(e) => setField('u1_dwm_pid', e.target.value)}
                  placeholder="např. 1420"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Spotřeba RAM</label>
                <input
                  type="text"
                  value={answers.u1_dwm_ram || ''}
                  onChange={(e) => setField('u1_dwm_ram', e.target.value)}
                  placeholder="např. 62 MB"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-bold text-slate-700">
            1b) Otevři Poznámkový blok a pak ve Správci úloh ukonči úlohu <code>explorer.exe</code>. Co přesně zmizelo a co zůstalo na obrazovce?
          </label>
          <textarea
            rows={2}
            value={answers.u1_crash_obs || ''}
            onChange={(e) => setField('u1_crash_obs', e.target.value)}
            placeholder="Popiš vlastními slovy, co se stalo..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-bold text-slate-700">
            1c) Ve Správci úloh zvol <em>Spustit novou úlohu</em> ➔ napiš <code>explorer.exe</code>. Jaké má nyní PID a proč se změnilo?
          </label>
          <input
            type="text"
            value={answers.u1_new_pid || ''}
            onChange={(e) => setField('u1_new_pid', e.target.value)}
            placeholder="Nové PID a stručné vysvětlení..."
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>
      </section>

      {/* ÚLOHA 2 */}
      <section className="p-6 bg-white rounded-3xl border-2 border-slate-200 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800">
              Úloha 2: Konfigurace přes Win + X a Win + R (.cpl applety)
            </h2>
            <p className="text-sm text-slate-500">
              Vyzkoušej správcovské menu a rychlé spouštění ovládacích appletů bez proklikávání.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-bold text-slate-700">
            2a) Stiskni <code>Win + X</code> a vypiš 3 správcovské nástroje, které se v menu objevily:
          </label>
          <input
            type="text"
            value={answers.u2_winx || ''}
            onChange={(e) => setField('u2_winx', e.target.value)}
            placeholder="např. Správce zařízení, Správa disků, Terminál..."
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              <code>sysdm.cpl</code> — Přesný název PC
            </label>
            <input
              type="text"
              value={answers.u2_hostname || ''}
              onChange={(e) => setField('u2_hostname', e.target.value)}
              placeholder="např. PC-UC1-05"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              <code>ncpa.cpl</code> — Aktivní síťový adaptér
            </label>
            <input
              type="text"
              value={answers.u2_adapter || ''}
              onChange={(e) => setField('u2_adapter', e.target.value)}
              placeholder="např. Ethernet / Wi-Fi"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              <code>appwiz.cpl</code> — 1 program + verze/velikost
            </label>
            <input
              type="text"
              value={answers.u2_program || ''}
              onChange={(e) => setField('u2_program', e.target.value)}
              placeholder="např. 7-Zip 24.08 (5 MB)"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* ÚLOHA 3 */}
      <section className="p-6 bg-white rounded-3xl border-2 border-slate-200 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Keyboard className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800">
              Úloha 3: Ergonomie a produktivita v praxi
            </h2>
            <p className="text-sm text-slate-500">
              Vyzkoušej si organizaci oken (2×2), virtuální plochy a historii schránky přímo ve Windows.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-bold text-slate-700">
            3a) Otevři 4 okna a poskládej je do mřížky 2×2 pomocí <code>Win + šipky</code>. Jak se tato funkce ve Windows 11 jmenuje a kdy ji využiješ?
          </label>
          <input
            type="text"
            value={answers.u3_snap || ''}
            onChange={(e) => setField('u3_snap', e.target.value)}
            placeholder="Název funkce a praktické využití..."
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-bold text-slate-700">
            3b) Vytvoř 2. virtuální plochu (<code>Win + Ctrl + D</code>), přepni se zpět a aktivuj historii schránky (<code>Win + V</code>). Zkopíruj postupně 3 slova a vlož první z nich. K čemu se historie schránky hodí správci?
          </label>
          <textarea
            rows={2}
            value={answers.u3_ergo || ''}
            onChange={(e) => setField('u3_ergo', e.target.value)}
            placeholder="Tvé shrnutí z praxe..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>
      </section>
    </div>
  );
}
