'use client';

import React, { useState } from 'react';
import {
  Presentation,
  CheckCircle2,
  Lock,
  Unlock,
  KeyRound,
  MessageSquareQuote,
  Lightbulb,
  ClipboardCheck,
} from 'lucide-react';
import { OPENING_TEMPLATE, PRESENTATION_TOPICS } from './guiPresentationsData';

// SHA-256 hash hesla OS2026 (shodný s ostatními učitelskými moduly v OSS 1)
const TEACHER_PIN_HASH =
  '1315e5df74ae234ea7d73028d852847e6ef87634f0189016e86e1f23deb5034f';

async function sha256Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text.trim());
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export default function GuiPresentationsTab() {
  const [teacherUnlocked, setTeacherUnlocked] = useState(false);
  const [showPinForm, setShowPinForm] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinError('');
    try {
      const hash = await sha256Hex(pinInput.toUpperCase());
      if (hash === TEACHER_PIN_HASH) {
        setTeacherUnlocked(true);
        setShowPinForm(false);
        setPinInput('');
      } else {
        setPinError('Nesprávný učitelský PIN.');
      }
    } catch {
      setPinError('Ověření PINu se nezdařilo.');
    }
  };

  return (
    <div className="space-y-7 animate-in fade-in duration-500">
      {/* ZADÁNÍ PRO STUDENTY + UČITELSKÝ PIN */}
      <section className="p-5 sm:p-6 bg-gradient-to-br from-indigo-50 via-white to-purple-50 rounded-3xl border-2 border-indigo-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shrink-0">
              <Presentation className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-black text-slate-900">
              Best Practices Windows 11: Nauč to ostatní!
            </h2>
          </div>

          <div className="shrink-0">
            {teacherUnlocked ? (
              <button
                type="button"
                onClick={() => setTeacherUnlocked(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black shadow-xs transition-colors cursor-pointer"
              >
                <Unlock className="w-3.5 h-3.5" />
                <span>Zamknout učitelské řešení</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setShowPinForm((v) => !v);
                  setPinError('');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-bold shadow-2xs transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5 text-slate-500" />
                <span>Řešení pro učitele (PIN)</span>
              </button>
            )}
          </div>
        </div>

        {/* FORMULÁŘ PRO ZADÁNÍ UČITELSKÉHO PINU */}
        {showPinForm && !teacherUnlocked && (
          <form
            onSubmit={handleUnlock}
            className="p-3.5 rounded-2xl bg-white border-2 border-indigo-200 flex flex-col sm:flex-row items-start sm:items-center gap-2.5"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <KeyRound className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Zadej učitelský PIN:</span>
            </div>
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="PIN učitele..."
              autoFocus
              className="px-3 py-1.5 rounded-xl border border-slate-300 text-sm font-mono text-slate-900 focus:border-indigo-600 focus:outline-none w-44"
            />
            <button
              type="submit"
              className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black cursor-pointer"
            >
              Odemknout
            </button>
            {pinError && <span className="text-xs font-bold text-rose-600">{pinError}</span>}
          </form>
        )}

        <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed pl-1">
          <li className="flex items-start gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0" />
            <span>
              <strong>Živá ukázka a společná práce (5–10 minut)</strong> — ty vysvětluješ a ukazuješ přímo ve Windows 11, ostatní si to zároveň zkoušejí na svých počítačích.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0" />
            <span>
              <strong>Ukázka na reálných příkladech</strong> — předveď použití na konkrétní situaci z běžné práce na PC.
            </span>
          </li>
        </ul>

        {/* DOPORUČENÁ ÚVODNÍ VĚTA */}
        <div className="p-3.5 rounded-2xl bg-white/90 border border-indigo-200 flex items-start gap-2.5">
          <MessageSquareQuote className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
          <div className="text-xs text-slate-700 leading-relaxed">
            <span className="font-black uppercase tracking-wider text-indigo-700 block mb-0.5">
              Jak začít ukázku (úvodní věta):
            </span>
            <span className="italic font-medium text-slate-800">{OPENING_TEMPLATE}</span>
          </div>
        </div>
      </section>

      {/* PŘEHLED 10 TÉMAT SEŘAZENÝCH DLE POUŽITELNOSTI */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
            <span className="w-3 h-7 rounded-full bg-purple-600" />
            Nabídka 12 témat (seřazeno podle každodenní použitelnosti)
          </h2>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            #1 nejpoužívanější ➔ #12 doplňkové
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PRESENTATION_TOPICS.map((topic) => (
            <article
              key={topic.id}
              className="p-5 bg-white rounded-3xl border-2 border-slate-200 hover:border-indigo-300 transition-colors shadow-xs flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-xl bg-slate-900 text-white text-xs font-black">
                    Téma #{topic.id}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${topic.frequencyColor}`}
                  >
                    {topic.frequency}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-900 tracking-tight leading-snug">
                  {topic.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">{topic.description}</p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="text-[11px] font-black uppercase tracking-wider text-indigo-700">
                    Co ukázat a naučit ostatní:
                  </div>
                  <ul className="space-y-1.5">
                    {topic.mustShow.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* UČITELSKÉ ŘEŠENÍ (ODEMČENÉ PŘES PIN OS2026) */}
                {teacherUnlocked && (
                  <div className="p-4 rounded-2xl bg-rose-50/80 border-2 border-rose-200 space-y-3 animate-in fade-in duration-300">
                    <div className="text-[11px] font-black uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5" />
                      Učitelské řešení & scénář ukázky
                    </div>

                    <div className="text-xs text-slate-700 leading-relaxed bg-white/80 p-2.5 rounded-xl border border-rose-100">
                      <strong className="text-rose-800 block mb-0.5">Příklad úvodní věty:</strong>
                      <span className="italic">{topic.solution.openingExample}</span>
                    </div>

                    <div className="text-xs text-slate-700 leading-relaxed">
                      <strong className="text-rose-900">Co úkol řeší:</strong>{' '}
                      {topic.solution.problemSolved}
                    </div>

                    <div className="space-y-2">
                      {topic.solution.tasks.map((task) => (
                        <div
                          key={task.title}
                          className="p-2.5 rounded-xl bg-white border border-rose-200/80 space-y-1"
                        >
                          <div className="text-xs font-black text-slate-800">{task.title}</div>
                          <ol className="list-decimal pl-4 space-y-1 text-xs text-slate-600 leading-relaxed">
                            {task.steps.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                        </div>
                      ))}
                    </div>

                    <div className="pt-1 border-t border-rose-200/70 space-y-1">
                      <div className="text-[11px] font-black uppercase tracking-wider text-rose-800 flex items-center gap-1">
                        <ClipboardCheck className="w-3.5 h-3.5" />
                        Kontrolní body hodnocení:
                      </div>
                      <ul className="space-y-1">
                        {topic.solution.teacherChecklist.map((chk) => (
                          <li
                            key={chk}
                            className="text-xs text-rose-950/85 leading-relaxed flex items-start gap-1.5"
                          >
                            <span className="text-rose-600 font-bold">•</span>
                            <span>{chk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
