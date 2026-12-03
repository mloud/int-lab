'use client';
import React, { useState } from 'react';
import {
  Lock,
  Unlock,
  Printer,
  FileDown,
  Eye,
  EyeOff,
  UserCheck,
  Scissors,
  ShieldCheck,
} from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { sha256 } from '@/lib/crypto';
import { CopiesPerPage, IS_TEST_META } from './isTestData';
import { IsTestSheetCard } from './IsTestSheetCard';
import { exportIsTestToWord } from './isTestWordExport';

export const InformationSystemsTestTab: React.FC = () => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  // Bezpečný autorizační token v localStorage (SHA-256 hash hesla učitele)
  const [authToken, setAuthToken] = useLocalStorage<string>(
    `test-${IS_TEST_META.id}-auth-token`,
    ''
  );
  const [copiesPerPage, setCopiesPerPage] = useState<CopiesPerPage>(3);
  const [showHeaderMeta, setShowHeaderMeta] = useState<boolean>(true);
  const [showSolutions, setShowSolutions] = useState<boolean>(false);

  const expectedTeacherHash = sha256(IS_TEST_META.teacherPin.toUpperCase()).toLowerCase();
  const isUnlocked = Boolean(authToken && authToken === expectedTeacherHash);

  const effectiveCopies: CopiesPerPage = showSolutions ? 1 : copiesPerPage;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const entered = pin.trim().toUpperCase();
    if (!entered) return;

    const enteredHash = sha256(entered).toLowerCase();
    if (enteredHash === expectedTeacherHash) {
      setAuthToken(enteredHash);
      setError(false);
      setPin('');
    } else {
      setError(true);
      setPin('');
    }
  };

  const handleLock = () => {
    setAuthToken('');
    setShowSolutions(false);
  };

  if (!isUnlocked) {
    return (
      <div className="w-full py-8 flex items-center justify-center">
        <div className="bg-white p-8 sm:p-10 rounded-[2.5rem] shadow-xl border-4 border-rose-100 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-rose-100 text-rose-600 rounded-3xl mx-auto flex items-center justify-center mb-5 shadow-inner">
            <Lock className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-black text-slate-800 mb-2 uppercase tracking-tight">
            Zamčený test pro učitele
          </h2>
          <p className="text-sm text-slate-600 font-medium mb-6 leading-relaxed">
            Zadání testu k tisku (1× / 2× / 3× na A4) a vzorové řešení jsou chráněny učitelským
            heslem.
          </p>

          <form onSubmit={handleUnlock} className="space-y-4">
            <input
              type="password"
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setError(false);
              }}
              placeholder="Zadejte PIN"
              className={`w-full text-center text-2xl font-bold tracking-[0.3em] p-4 rounded-2xl border-2 transition-colors focus:outline-hidden ${
                error
                  ? 'border-rose-400 bg-rose-50 text-rose-600'
                  : 'border-slate-200 focus:border-rose-400 focus:ring-4 focus:ring-rose-100'
              }`}
              autoFocus
            />
            {error && (
              <p className="text-rose-600 font-bold text-sm">Nesprávný učitelský PIN!</p>
            )}

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-black uppercase tracking-widest transition-all hover:scale-[1.01] active:scale-[0.98] shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Unlock className="w-5 h-5" /> Odemknout test
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-5">
      {/* Tiskové styly A4 – tiskne se výhradně arch #is-test-print-sheet */}
      <style>{`
        @page { size: A4 portrait; margin: 7mm 10mm; }
        @media print {
          html, body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          body * { visibility: hidden !important; }
          #is-test-print-sheet, #is-test-print-sheet * { visibility: visible !important; }
          #is-test-print-sheet {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: none !important;
            min-height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
            background-color: white !important;
          }
          .print-avoid-break { break-inside: avoid; page-break-inside: avoid; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>

      {/* Ovládací lišta pro učitele */}
      <div className="max-w-[210mm] mx-auto bg-slate-50 p-3 rounded-3xl border-2 border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-black">
            <ShieldCheck className="w-4 h-4" /> Učitel odemčen
          </span>

          {/* Počet opakování zadání na jednu A4 */}
          {!showSolutions && (
            <div className="flex items-center bg-white p-1 rounded-2xl border border-slate-200 shadow-xs">
              <span className="px-2 text-xs font-bold text-slate-500 flex items-center gap-1">
                <Scissors className="w-3.5 h-3.5" /> Na A4:
              </span>
              {([1, 2, 3, 4] as const).map((cnt) => (
                <button
                  key={cnt}
                  onClick={() => setCopiesPerPage(cnt)}
                  className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    copiesPerPage === cnt
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {cnt}×
                </button>
              ))}
            </div>
          )}

          {/* Přepínač řádku pro jméno */}
          {!showSolutions && (
            <button
              onClick={() => setShowHeaderMeta((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold border transition-all cursor-pointer ${
                showHeaderMeta
                  ? 'bg-white border-slate-300 text-slate-800 shadow-xs'
                  : 'bg-slate-200/70 border-slate-300 text-slate-500'
              }`}
              title="Zapnout nebo vypnout řádek Jméno / Třída / Datum na každém lístku"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>{showHeaderMeta ? 'Jméno' : 'Bez jména'}</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Přepínač vzorového řešení */}
          <button
            onClick={() => setShowSolutions((v) => !v)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
              showSolutions
                ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm'
                : 'bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300'
            }`}
          >
            {showSolutions ? (
              <>
                <EyeOff className="w-3.5 h-3.5" /> Skrýt řešení
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" /> Vzorové řešení
              </>
            )}
          </button>

          {/* Export do Wordu */}
          <button
            onClick={() => exportIsTestToWord(copiesPerPage, showHeaderMeta, showSolutions)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-sm transition-all uppercase tracking-wider text-xs cursor-pointer"
          >
            <FileDown className="w-4 h-4" /> Word
          </button>

          {/* Tisk A4 / PDF */}
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-black rounded-2xl shadow-md transition-all hover:scale-[1.02] active:scale-95 uppercase tracking-wider text-xs cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Tisk A4 ({effectiveCopies}×)
          </button>

          {/* Zamknout zpět */}
          <button
            onClick={handleLock}
            className="flex items-center gap-1 px-3 py-2 bg-white hover:bg-slate-100 text-slate-600 border border-slate-300 rounded-2xl text-xs font-bold transition-all cursor-pointer"
            title="Znovu zamknout test heslem"
          >
            <Lock className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Tiskový arch A4 */}
      <article
        id="is-test-print-sheet"
        className="max-w-[210mm] mx-auto bg-white shadow-xl border border-slate-200 rounded-xl p-5 sm:p-8"
      >
        <div className={effectiveCopies >= 3 ? 'space-y-1' : 'space-y-2'}>
          {Array.from({ length: effectiveCopies }).map((_, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && (
                <div className="flex items-center gap-2 text-slate-400 select-none my-0.5">
                  <div className="flex-1 border-t border-dashed border-slate-400" />
                  <span className="text-[7pt] font-sans uppercase tracking-wider flex items-center gap-1 leading-none">
                    <Scissors className="w-2.5 h-2.5" /> odstřihnout
                  </span>
                  <div className="flex-1 border-t border-dashed border-slate-400" />
                </div>
              )}
              <IsTestSheetCard
                showSolutions={showSolutions}
                showStudentMeta={showHeaderMeta}
                copiesPerPage={effectiveCopies}
              />
            </React.Fragment>
          ))}
        </div>
      </article>
    </div>
  );
};
