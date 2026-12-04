"use client";

import React from 'react';
import { TaskCard } from '../ScratchShared';
import {
  ScratchBlock,
  ScratchInput,
  ScratchCElseBlock,
  ScratchHexagon,
  ScratchReporter,
  ScratchSpeechBubble,
} from '../ScratchBlocks';

export const MessagesTaskPinLock = ({ teacherMode }: { teacherMode: boolean }) => {
  return (
    <div className="flex flex-col gap-8">
      {/* ÚKOL 5 */}
      <TaskCard
        number="5"
        title="Číselný zámek (PIN klávesnice)"
        taskId="msg-pinlock"
        saveAs="CiselnyZamek.sb3"
        showTeacher={teacherMode}
        teacherNote={
          <div className="space-y-4">
            <p className="text-xs text-slate-700">
              <strong>Princip:</strong> Všechna tlačítka pouze vysílají zprávy (<code>cislice_1</code>, <code>cislice_2</code>, <code>cislice_3</code>, <code>over_pin</code>, <code>smaz</code>). Veškerou logiku má u sebe postava <strong>Kocoura</strong> – přijímá zprávy od číslic, skládá z nich proměnnou <code>zadany_pin</code> pomocí bloku <code>spoj</code> a po zprávě <code>over_pin</code> kód porovná se správným PINem <code>123</code>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs text-slate-800">
              <div className="space-y-3">
                <div className="bg-white p-3 rounded-xl border border-amber-200 space-y-1">
                  <div className="text-amber-800 font-bold font-sans uppercase text-[11px] mb-1">
                    Tlačítka číslic (např. Tlačítko 1):
                  </div>
                  <div><ScratchBlock category="events">po kliknutí na mě</ScratchBlock></div>
                  <div className="pl-4">
                    <ScratchBlock category="events">vyšli zprávu <ScratchInput type="dropdown">cislice_1</ScratchInput></ScratchBlock>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-amber-200 space-y-1">
                  <div className="text-amber-800 font-bold font-sans uppercase text-[11px] mb-1">
                    Tlačítko OK:
                  </div>
                  <div><ScratchBlock category="events">po kliknutí na mě</ScratchBlock></div>
                  <div className="pl-4">
                    <ScratchBlock category="events">vyšli zprávu <ScratchInput type="dropdown">over_pin</ScratchInput> a čekej</ScratchBlock>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-amber-200 space-y-1">
                  <div className="text-amber-800 font-bold font-sans uppercase text-[11px] mb-1">
                    Tlačítko C (Část B – Smazat):
                  </div>
                  <div><ScratchBlock category="events">po kliknutí na mě</ScratchBlock></div>
                  <div className="pl-4">
                    <ScratchBlock category="events">vyšli zprávu <ScratchInput type="dropdown">smaz</ScratchInput></ScratchBlock>
                  </div>
                </div>
              </div>

              <div className="bg-white p-3 rounded-xl border border-amber-200 space-y-1">
                <div className="text-amber-800 font-bold font-sans uppercase text-[11px] mb-1">
                  Scénář postavy Kocour:
                </div>
                <div><ScratchBlock category="events">po kliknutí na zelenou vlajku</ScratchBlock></div>
                <div className="pl-4"><ScratchBlock category="variables">nastav <ScratchInput type="dropdown">zadany_pin</ScratchInput> na <ScratchInput> </ScratchInput></ScratchBlock></div>

                <div className="pt-2"><ScratchBlock category="events">po obdržení zprávy <ScratchInput type="dropdown">cislice_1</ScratchInput></ScratchBlock></div>
                <div className="pl-4">
                  <ScratchBlock category="variables">
                    nastav <ScratchInput type="dropdown">zadany_pin</ScratchInput> na{' '}
                    <ScratchReporter category="operators">
                      spoj <ScratchReporter category="variables">zadany_pin</ScratchReporter> <ScratchInput>1</ScratchInput>
                    </ScratchReporter>
                  </ScratchBlock>
                </div>
                <div className="pl-4 text-[11px] font-sans text-slate-500 italic">(obdobně pro zprávy cislice_2 a cislice_3)</div>

                <div className="pt-2"><ScratchBlock category="events">po obdržení zprávy <ScratchInput type="dropdown">over_pin</ScratchInput></ScratchBlock></div>
                <div className="pl-4">
                  <ScratchCElseBlock
                    category="control"
                    topLabel={<span>když <ScratchHexagon category="operators"><ScratchReporter category="variables">zadany_pin</ScratchReporter> = <ScratchInput>123</ScratchInput></ScratchHexagon> tak</span>}
                    elseChildren={
                      <div className="pl-2">
                        <ScratchBlock category="looks">bublina [Chybný PIN!] na <ScratchInput>2</ScratchInput> sekund</ScratchBlock>
                      </div>
                    }
                  >
                    <div className="pl-2">
                      <ScratchBlock category="looks">bublina [Přístup povolen!] na <ScratchInput>2</ScratchInput> sekund</ScratchBlock>
                    </div>
                  </ScratchCElseBlock>
                </div>
                <div className="pl-4 pt-1">
                  <ScratchBlock category="variables">nastav <ScratchInput type="dropdown">zadany_pin</ScratchInput> na <ScratchInput> </ScratchInput></ScratchBlock>
                </div>

                <div className="pt-2"><ScratchBlock category="events">po obdržení zprávy <ScratchInput type="dropdown">smaz</ScratchInput></ScratchBlock></div>
                <div className="pl-4"><ScratchBlock category="variables">nastav <ScratchInput type="dropdown">zadany_pin</ScratchInput> na <ScratchInput> </ScratchInput></ScratchBlock></div>
              </div>
            </div>
          </div>
        }
      >
        <p className="leading-relaxed">
          Vytvoř elektronický číselný zámek s klikací klávesnicí. Klikáním na číslice sestavíš třímístný PIN kód a tlačítkem <strong>OK</strong> jej pošleš ke kontrole postavě <strong>Kocoura</strong>:
        </p>

        {/* Vizuální náhled scény číselného zámku */}
        <div className="my-5 p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-200">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center justify-between">
            <span>Ukázka scény číselného zámku ve Scratchi:</span>
            <span className="text-[11px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded font-mono font-bold">PIN: 123</span>
          </div>

          <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 sm:p-6 shadow-sm flex flex-col md:flex-row items-center justify-around gap-6">
            {/* Levá část: Monitor proměnné */}
            <div className="flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-2 bg-orange-100 border border-orange-400 rounded-md px-2.5 py-1 text-xs font-mono font-bold text-orange-950 shadow-xs">
                <span>zadany_pin</span>
                <span className="bg-orange-500 text-white px-2 py-0.5 rounded text-[11px]">123</span>
              </div>
            </div>

            {/* Střed: Klávesnice zámku */}
            <div className="flex flex-col items-center">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Klávesnice (Postavy)</span>
              <div className="flex flex-col gap-2 bg-slate-100 p-3 rounded-2xl border border-slate-200 shadow-inner">
                <div className="grid grid-cols-3 gap-2">
                  {['1', '2', '3'].map((btn) => (
                    <div
                      key={btn}
                      className="w-11 h-10 rounded-xl flex items-center justify-center font-bold text-sm shadow-sm select-none border-b-2 bg-white text-slate-800 border-slate-300"
                    >
                      {btn}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-10 rounded-xl flex items-center justify-center font-bold text-sm shadow-sm select-none border-b-2 bg-rose-500 text-white border-rose-700">
                    C
                  </div>
                  <div className="h-10 rounded-xl flex items-center justify-center font-bold text-sm shadow-sm select-none border-b-2 bg-emerald-500 text-white border-emerald-700">
                    OK
                  </div>
                </div>
              </div>
            </div>

            {/* Pravá část: Kocour s bublinou */}
            <div className="flex flex-col items-center relative pt-2">
              <div className="mb-2">
                <ScratchSpeechBubble>Přístup povolen!</ScratchSpeechBubble>
              </div>
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                  <polygon points="20,40 10,15 38,25" fill="#f59e0b" stroke="#d97706" strokeWidth="2" strokeLinejoin="round" />
                  <polygon points="18,34 14,20 32,26" fill="#fde68a" />
                  <polygon points="80,40 90,15 62,25" fill="#f59e0b" stroke="#d97706" strokeWidth="2" strokeLinejoin="round" />
                  <polygon points="82,34 86,20 68,26" fill="#fde68a" />
                  <ellipse cx="50" cy="72" rx="24" ry="22" fill="#f59e0b" stroke="#d97706" strokeWidth="2" />
                  <ellipse cx="50" cy="74" rx="14" ry="14" fill="#ffffff" />
                  <ellipse cx="50" cy="46" rx="28" ry="22" fill="#f59e0b" stroke="#d97706" strokeWidth="2" />
                  <ellipse cx="50" cy="52" rx="16" ry="11" fill="#ffffff" />
                  <ellipse cx="38" cy="40" rx="6" ry="8" fill="#ffffff" stroke="#d97706" strokeWidth="1" />
                  <circle cx="39" cy="40" r="3.5" fill="#1e293b" />
                  <circle cx="41" cy="38" r="1.2" fill="#ffffff" />
                  <ellipse cx="62" cy="40" rx="6" ry="8" fill="#ffffff" stroke="#d97706" strokeWidth="1" />
                  <circle cx="61" cy="40" r="3.5" fill="#1e293b" />
                  <circle cx="63" cy="38" r="1.2" fill="#ffffff" />
                  <polygon points="50,49 47,46 53,46" fill="#0f172a" />
                  <path d="M47 51 Q50 54 53 51" fill="none" stroke="#0f172a" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="22" y1="48" x2="33" y2="49" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="20" y1="53" x2="32" y2="52" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="78" y1="48" x2="67" y2="49" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="80" y1="53" x2="68" y2="52" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 my-4 text-sm text-slate-800">
          {/* ČÁST A */}
          <div className="bg-slate-50/70 p-3.5 rounded-2xl border border-slate-200">
            <span className="font-bold text-amber-800 block mb-1.5 text-xs uppercase tracking-wide">
              Část A (Základ – zadávání číslic a ověření PINu):
            </span>
            <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700">
              <li>
                Vytvoř proměnnou <span className="font-bold text-amber-600">zadany_pin</span> a po kliknutí na zelenou vlajku ji nastav na prázdný text.
              </li>
              <li>
                Vytvoř 3 tlačítka číslic (<strong>1</strong>, <strong>2</strong>, <strong>3</strong>). Každé tlačítko po kliknutí <strong>pouze vyšle zprávu</strong> (např. <span className="font-bold text-amber-600">cislice_1</span>, <span className="font-bold text-amber-600">cislice_2</span>, <span className="font-bold text-amber-600">cislice_3</span>). Postava <strong>Kocoura</strong> tuto zprávu přijme a příslušnou číslici připojí na konec proměnné <span className="font-bold text-amber-600">zadany_pin</span> pomocí bloku <em>spoj</em>. Pro číslici <strong>1</strong> to postav takto:
                <div className="mt-2.5 mb-1 grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1 overflow-x-auto">
                    <div className="text-amber-800 font-bold font-sans uppercase text-[11px] mb-1">Tlačítko 1 (jen posílá zprávu):</div>
                    <div><ScratchBlock category="events">po kliknutí na mě</ScratchBlock></div>
                    <div className="pl-3">
                      <ScratchBlock category="events">vyšli zprávu <ScratchInput type="dropdown">cislice_1</ScratchInput></ScratchBlock>
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1 overflow-x-auto">
                    <div className="text-amber-800 font-bold font-sans uppercase text-[11px] mb-1">Kocour (přijme zprávu a skládá PIN):</div>
                    <div><ScratchBlock category="events">po obdržení zprávy <ScratchInput type="dropdown">cislice_1</ScratchInput></ScratchBlock></div>
                    <div className="pl-3">
                      <ScratchBlock category="variables">
                        nastav <ScratchInput type="dropdown">zadany_pin</ScratchInput> na{' '}
                        <ScratchReporter category="operators">
                          spoj <ScratchReporter category="variables">zadany_pin</ScratchReporter> <ScratchInput>1</ScratchInput>
                        </ScratchReporter>
                      </ScratchBlock>
                    </div>
                  </div>
                </div>
              </li>
              <li>
                Vytvoř tlačítko <strong>OK</strong>: po kliknutí vyšle zprávu <span className="font-bold text-amber-600">over_pin a čekej</span>.
              </li>
              <li>
                Postava <strong>Kocoura</strong> po obdržení zprávy <code>over_pin</code> zkontroluje, zda je <span className="font-bold text-amber-600">zadany_pin</span> roven správnému kódu <code>123</code>:
                <ul className="list-disc pl-5 mt-1 space-y-0.5 text-xs text-slate-600">
                  <li>pokud kód souhlasí, oznámí v bublině: <em>„Přístup povolen!“</em> (na 2 s),</li>
                  <li>jinak oznámí: <em>„Chybný PIN!“</em> (na 2 s).</li>
                </ul>
              </li>
              <li>
                Po každém vyhodnocení Kocour proměnnou <span className="font-bold text-amber-600">zadany_pin</span> vyprázdní, aby bylo možné zadat kód znovu.
              </li>
            </ol>
          </div>

          {/* ČÁST B */}
          <div className="bg-slate-50/70 p-3.5 rounded-2xl border border-slate-200">
            <span className="font-bold text-amber-800 block mb-1.5 text-xs uppercase tracking-wide">
              Část B (Rozšíření – tlačítko Smazat):
            </span>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Přidej tlačítko <strong>C (Smazat)</strong>, které po kliknutí vyšle zprávu <span className="font-bold text-amber-600">smaz</span>. Postava <strong>Kocoura</strong> po obdržení této zprávy vymaže rozdělaný <span className="font-bold text-amber-600">zadany_pin</span> zpět na prázdný text (když se při zadávání překlikneš).
            </p>
          </div>
        </div>

        <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-amber-900 mt-2">
          💡 <strong>Tip:</strong> Vytvoř jen jedno tlačítko číslice, klikni na něj pravým tlačítkem v seznamu postav a zvol <em>Duplikovat</em>. Pak stačí jen změnit číslo v kostýmu a název vysílané zprávy (<code>cislice_2</code>, <code>cislice_3</code>).
        </div>
      </TaskCard>
    </div>
  );
};
