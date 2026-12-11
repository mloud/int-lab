"use client";

import React from 'react';
import { Table2 } from 'lucide-react';
import { TaskCard } from '../MicrobitShared';

export const MicrobitIntroTasks = ({ teacherMode }: { teacherMode: boolean }) => {
  return (
    <div className="flex flex-col gap-8">
      <TaskCard
        number="1"
        title="Neznámé zařízení — Objev, co všechno micro:bit umí!"
        taskId="mb-uvod-1"
        showTeacher={teacherMode}
        teacherNote={
          <div className="space-y-3 text-xs leading-relaxed">
            <p>
              <strong>Cíl objevitelské úlohy:</strong> Studenti si sami zjistí programovací prostředí{' '}
              <code>makecode.microbit.org</code>, způsob nahrávání programu přes USB (WebUSB nebo soubor{' '}
              <code>.hex</code> na jednotku <code>MICROBIT</code>) a prozkoumají všechny vestavěné vstupy desky{' '}
              <strong>BBC micro:bit v2</strong> bez spodních pinů.
            </p>
            <div>
              <strong>Přehled možných vstupů na micro:bit v2 (bez pinů):</strong>
              <ul className="list-disc pl-5 mt-1 space-y-0.5">
                <li><strong>Tlačítka:</strong> A, B, A+B současně</li>
                <li><strong>Dotykové logo (v2):</strong> dotyk / stisk zlatého loga nahoře</li>
                <li><strong>Akcelerometr (gesta):</strong> zatřesení (shake), náklon vlevo, náklon vpravo, logo nahoru/dolů, displej nahoru/dolů</li>
                <li><strong>Mikrofon (v2):</strong> hlasitý zvuk (tlesknutí / fouknutí)</li>
                <li><strong>Světelný senzor (přes LED matici):</strong> např. posvícení baterkou z mobilu (<code>úroveň světla &gt; 235</code>)</li>
                <li><strong>Další senzory pro experty:</strong> teplotní senzor v CPU, kompas (azimut)</li>
              </ul>
            </div>
            <p>
              <strong>Tip na závěr hodiny (5 min):</strong> Nechte žáky ve dvojicích na baterky otestovat
              sousedův micro:bit podle jeho tabulky na papíře — okamžitě se navzájem inspirují o senzory,
              které sami neobjevili.
            </p>
          </div>
        }
      >
        <div className="space-y-5 text-sm text-slate-600 leading-relaxed">
          <p>
            Dostáváš do ruky neznámý minipočítač <strong>BBC micro:bit v2</strong>, USB kabel a baterii.
            Tvým úkolem je <strong>samostatně zjistit, jak toto zařízení funguje, jak se programuje a jaké všechny vstupy dokáže rozpoznat</strong>.
          </p>

          <ol className="list-decimal pl-5 space-y-2">
            <li>
              Zjisti si, v jakém prostředí se <strong>BBC micro:bit v2</strong> programuje a jak do něj nahraješ vlastní program.
            </li>
            <li>
              Prozkoumej desku i dostupné bloky a najdi <strong>co nejvíce různých vstupů a akcí</strong>{' '}
              (tlačítka, dotyk, pohyb, náklony, senzory… <em>bez používání spodních pinů</em>).
            </li>
            <li>
              Vytvoř jeden program, který <strong>každému objevenému vstupu přiřadí vlastní číslo (<code>1</code>, <code>2</code>, <code>3</code>, …)</strong>{' '}
              a po spuštění akce toto číslo na chvíli zobrazí na displeji.
            </li>
            <li>
              Každý funkční vstup si zapiš <strong>na papír do tabulky</strong>, odpoj USB a na baterii ověř, že vše funguje.
            </li>
          </ol>

          {/* Ukázka tabulky na papír */}
          <div className="space-y-2.5 pt-1">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-500">
              <Table2 className="w-4 h-4 text-emerald-600" />
              <span>Ukázka tabulky (zapiš si na papír):</span>
            </div>

            <div className="max-w-lg overflow-hidden rounded-2xl border-2 border-slate-200 bg-white">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-4 font-black uppercase tracking-wider w-40 border-r border-slate-200">
                      Číslo na displeji
                    </th>
                    <th className="py-2.5 px-4 font-black uppercase tracking-wider">
                      Akce / vstup na micro:bitu
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr>
                    <td className="py-2.5 px-4 font-black text-slate-800 border-r border-slate-200">1</td>
                    <td className="py-2.5 px-4 italic text-slate-400">např. stisk tlačítka A</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-black text-slate-800 border-r border-slate-200">2</td>
                    <td className="py-2.5 px-4 text-slate-300">…</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-black text-slate-800 border-r border-slate-200">3</td>
                    <td className="py-2.5 px-4 text-slate-300">…</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-black text-slate-500 border-r border-slate-200">…</td>
                    <td className="py-2.5 px-4 text-slate-400 italic">pokračuj podle počtu objevených vstupů</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </TaskCard>
    </div>
  );
};
