"use client";

import React from 'react';
import { Grid3X3, Compass, PenTool } from 'lucide-react';
import { TaskCard } from '../MicrobitShared';
import {
  MakeCodeBlock,
  MakeCodeCBlock,
  MakeCodeInput,
  MakeCodeReporter,
  MakeCodeAvailableBlocks,
} from '../MakeCodeBlocks';
import { FlowchartLegend } from './FlowchartLegend';
import { FlowchartLetterL } from './FlowchartLetterL';

export const MicrobitLedTasks = ({ teacherMode }: { teacherMode: boolean }) => {
  return (
    <div className="flex flex-col gap-8">
      {/* ÚKOL 1: Souřadnice displeje & úhlopříčka */}
      <TaskCard
        number="1"
        title="Souřadnice displeje & úhlopříčka cyklem"
        taskId="mb-led-1"
        showTeacher={teacherMode}
        teacherNote={
          <div className="space-y-2.5 text-xs leading-relaxed">
            <p>
              <strong>Pozor na rozdíl oproti Scratchi:</strong> Na micro:bitu leží bod <code>(0, 0)</code>{' '}
              v <strong>levém horním rohu</strong>, osa <code>X</code> roste doprava (<code>0..4</code>) a osa{' '}
              <code>Y</code> roste <strong>dolů</strong> (<code>0..4</code>). Stejný systém žáci později potkají na plátně v Pythonu!
            </p>
            <p>
              <strong>Vzorové řešení (tlačítko A a B):</strong>
            </p>
            <div className="flex flex-wrap gap-3 items-start pt-1">
              <MakeCodeCBlock
                category="input"
                isHat
                topLabel={
                  <span>
                    při stisku tlačítka <MakeCodeInput type="dropdown">A</MakeCodeInput>
                  </span>
                }
              >
                <MakeCodeBlock category="basic">vymazat obrazovku</MakeCodeBlock>
                <MakeCodeBlock category="variables">
                  nastavit <MakeCodeInput type="dropdown">i</MakeCodeInput> na <MakeCodeInput>0</MakeCodeInput>
                </MakeCodeBlock>
                <MakeCodeCBlock
                  category="loops"
                  isLoop
                  topLabel={
                    <span>
                      opakovat <MakeCodeInput>5</MakeCodeInput> krát
                    </span>
                  }
                >
                  <MakeCodeBlock category="led">
                    rozsvítit x <MakeCodeReporter category="variables">i</MakeCodeReporter> y{' '}
                    <MakeCodeReporter category="variables">i</MakeCodeReporter>
                  </MakeCodeBlock>
                  <MakeCodeBlock category="variables">
                    změnit <MakeCodeInput type="dropdown">i</MakeCodeInput> o <MakeCodeInput>1</MakeCodeInput>
                  </MakeCodeBlock>
                </MakeCodeCBlock>
              </MakeCodeCBlock>

              <MakeCodeCBlock
                category="input"
                isHat
                topLabel={
                  <span>
                    při stisku tlačítka <MakeCodeInput type="dropdown">B</MakeCodeInput>
                  </span>
                }
              >
                <MakeCodeBlock category="basic">vymazat obrazovku</MakeCodeBlock>
                <MakeCodeBlock category="variables">
                  nastavit <MakeCodeInput type="dropdown">i</MakeCodeInput> na <MakeCodeInput>0</MakeCodeInput>
                </MakeCodeBlock>
                <MakeCodeCBlock
                  category="loops"
                  isLoop
                  topLabel={
                    <span>
                      opakovat <MakeCodeInput>5</MakeCodeInput> krát
                    </span>
                  }
                >
                  <MakeCodeBlock category="led">
                    rozsvítit x{' '}
                    <MakeCodeReporter category="math">
                      <MakeCodeInput>4</MakeCodeInput> − <MakeCodeReporter category="variables">i</MakeCodeReporter>
                    </MakeCodeReporter>{' '}
                    y <MakeCodeReporter category="variables">i</MakeCodeReporter>
                  </MakeCodeBlock>
                  <MakeCodeBlock category="variables">
                    změnit <MakeCodeInput type="dropdown">i</MakeCodeInput> o <MakeCodeInput>1</MakeCodeInput>
                  </MakeCodeBlock>
                </MakeCodeCBlock>
              </MakeCodeCBlock>
            </div>
          </div>
        }
      >
        <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
          <p>
            LED displej micro:bitu tvoří mřížka světelných bodů (pixelů), kde má každý bod své souřadnice{' '}
            <code>(x, y)</code>. Ve Scratchi byl střed uprostřed — zjisti experimentem, jak je displej
            očíslovaný na micro:bitu!
          </p>

          <ol className="list-decimal pl-5 space-y-2">
            <li>
              Najdi v MakeCode v kategorii <strong>LED</strong> příkaz <code>rozsviť x, y</code> (<code>plot x y</code>)
              a <strong>experimentuj</strong> s různými čísly — zjisti sám rozměry displeje, odkud souřadnice začínají
              a jaké souřadnice mají všechny 4 rohy.
            </li>
            <li>
              Naprogramuj, aby se po stisku tlačítka <strong>A</strong> rozsvítila <strong>úhlopříčka z levého horního
              do pravého spodního rohu</strong> — pomocí <strong>cyklu</strong> a jediného příkazu <code>rozsviť x, y</code>{' '}
              (ne ručním skládáním bloků pod sebe).
            </li>
            <li>
              Naprogramuj, aby se po stisku tlačítka <strong>B</strong> rozsvítila <strong>opačná úhlopříčka</strong>{' '}
              (z pravého horního do levého spodního rohu) — opět pomocí cyklu a příkazu <code>rozsviť x, y</code>.
            </li>
          </ol>

          <MakeCodeAvailableBlocks title="Nápověda — budeš potřebovat cyklus opakuj a proměnnou:">
            <MakeCodeCBlock
              category="loops"
              isLoop
              topLabel={
                <span>
                  opakovat <MakeCodeInput type="empty" /> krát
                </span>
              }
            />
            <MakeCodeBlock category="led">
              rozsvítit x <MakeCodeInput type="empty" /> y <MakeCodeInput type="empty" />
            </MakeCodeBlock>
            <MakeCodeReporter category="variables">i</MakeCodeReporter>
          </MakeCodeAvailableBlocks>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 text-xs text-slate-600">
            <Grid3X3 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Tip:</strong> Na papír si nakresli mřížku displeje a zapiš si do ní objevené souřadnice
              sloupců (<code>x</code>) a řádků (<code>y</code>) — bude se ti hodit i v dalších úkolech!
            </span>
          </div>
        </div>
      </TaskCard>

      {/* ÚKOL 2: Čtení vývojových diagramů (srovnání 2 cyklů vs. 1 cyklus — tajný tvar L) */}
      <TaskCard
        number="2"
        title="Přečti vývojové diagramy — Co dělají tyto dva diagramy?"
        taskId="mb-led-2"
        showTeacher={teacherMode}
        teacherNote={
          <div className="space-y-2.5 text-xs leading-relaxed">
            <p>
              <strong>Správný výsledek:</strong> <strong>Oba diagramy vykreslí úplně stejný tvar — písmeno L!</strong>
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Diagram A (2 cykly):</strong> Nejprve v 1. cyklu vykreslí celý levý svislý sloupec{' '}
                <code>(0, 0)..(0, 4)</code>, poté znovu vynuluje <code>i = 0</code> a ve 2. cyklu dokreslí
                spodní řádek <code>(0, 4)..(4, 4)</code>.
              </li>
              <li>
                <strong>Diagram B (1 cyklus):</strong> V každém kroku cyklu rozsvítí oba body najednou{' '}
                (<code>(0, i)</code> i <code>(i, 4)</code>) — dosáhne téhož výsledku kratším a elegantnějším algoritmem.
              </li>
            </ul>
            <p>
              <strong>Didaktický cíl:</strong> Žáci si nejprve oba diagramy projdou na papíře (trasování proměnné{' '}
              <code>i</code>), uvědomí si, že <em>stejný problém má více různých řešení</em>, a teprve pak ověří
              svou předpověď na micro:bitu.
            </p>
          </div>
        }
      >
        <div className="space-y-5 text-sm text-slate-600 leading-relaxed">
          <p>
            Níže vidíš <strong>dva vývojové diagramy (Diagram A a Diagram B)</strong>. Tvým cílem je naučit se
            diagramy číst a porovnávat — <strong>nepřepisuj je hned do počítače</strong>!
          </p>

          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>Analýza na papíře (předpověď):</strong> Projdi nejprve <strong>Diagram A</strong> a poté{' '}
              <strong>Diagram B</strong> od <code>START</code> po <code>KONEC</code>. Zapisuj si, jak se mění
              proměnná <code>i</code>, a do mřížky na papíře vybarvi rozsvícené body.{' '}
              <strong>Co dělají tyto dva diagramy a jaký je mezi nimi rozdíl?</strong>
            </li>
            <li>
              <strong>Ověření na micro:bitu:</strong> Přepiš oba diagramy do MakeCode (např. Diagram A na tlačítko{' '}
              <strong>A</strong> a Diagram B na tlačítko <strong>B</strong>), nahraj program na micro:bit a ověř
              svoji předpověď.
            </li>
          </ol>

          <FlowchartLegend />
          <FlowchartLetterL />

          <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-center gap-2.5 text-xs text-amber-950">
            <Compass className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Otázka k zamyšlení:</strong> Který z obou diagramů je kratší a proč? Kdy se vyplatí spojit
              příkazy do jednoho cyklu a kdy je lepší nechat cykly oddělené?
            </span>
          </div>
        </div>
      </TaskCard>

      {/* ÚKOL 3: Vlastní vývojový diagram -> micro:bit */}
      <TaskCard
        number="3"
        title="Navrhni vlastní vývojový diagram a naprogramuj ho"
        taskId="mb-led-3"
        showTeacher={teacherMode}
        teacherNote={
          <div className="space-y-2.5 text-xs leading-relaxed">
            <p>
              <strong>Povinný postup:</strong> Nejdřív zkontrolujte žákovi nakreslený vývojový diagram (na papíře
              nebo ve <strong>Flowgorithmu</strong>), a teprve po schválení ať zapne MakeCode!
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Písmeno T (2 cykly):</strong> <code>(i, 0)</code> pro <code>i = 0..4</code> + <code>(2, i)</code> pro <code>i = 0..4</code></li>
              <li><strong>Znak + (2 cykly):</strong> <code>(i, 2)</code> + <code>(2, i)</code> pro <code>i = 0..4</code></li>
              <li><strong>Písmeno C nebo U (3 cykly):</strong> tři okrajové strany matice</li>
              <li><strong>Obvodový rámeček čtverce (4 cykly nebo 1 cyklus se 4 příkazy <code>rozsviť</code>):</strong> <code>(i,0)</code>, <code>(i,4)</code>, <code>(0,i)</code>, <code>(4,i)</code>!</li>
            </ul>
          </div>
        }
      >
        <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
          <p>
            Teď si role otočíme — <strong>nejdřív budeš architektem a až potom programátorem</strong>.
            Vyber si jeden z tvarů níže (nebo si vymysli vlastní jednoduché písmeno či obrazec) a navrhni pro něj algoritmus s využitím cyklů:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1">
              <div className="font-black text-emerald-900 uppercase tracking-wider">Lehčí (2 cykly)</div>
              <p className="text-slate-600">Písmeno <strong>T</strong> nebo znak <strong>+</strong></p>
            </div>
            <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1">
              <div className="font-black text-amber-900 uppercase tracking-wider">Střední (3 cykly)</div>
              <p className="text-slate-600">Písmeno <strong>H</strong>, <strong>C</strong> nebo <strong>Z</strong></p>
            </div>
            <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-1">
              <div className="font-black text-indigo-900 uppercase tracking-wider">Výzva</div>
              <p className="text-slate-600"><strong>Obvodový rámeček</strong> kolem celého displeje</p>
            </div>
          </div>

          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>Návrh diagramu:</strong> Nakresli na papír (nebo ve <strong>Flowgorithmu</strong>) čistý
              vývojový diagram pomocí cyklů a příkazu <code>rozsviť (x, y)</code>. Nepoužívej ruční výpis jednotlivých bodů bez cyklu!
            </li>
            <li>
              <strong>Ruční kontrola:</strong> Projdi si vlastní diagram krok za krokem a ověř na mřížce 5×5, že ti
              nikde nechybí bod a cykly opravdu skončí (neskončí v nekonečné smyčce).
            </li>
            <li>
              <strong>Realizace na micro:bitu:</strong> Přepiš svůj schválený diagram do MakeCode, nahraj ho na
              micro:bit a ověř, že se na LED displeji rozsvítil přesně tvůj navržený tvar.
            </li>
          </ol>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 text-xs text-slate-600">
            <PenTool className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Pravidlo dobrého návrhu:</strong> Každý cyklus v diagramu musí mít 3 věci —{' '}
              <strong>počáteční hodnotu</strong> (<code>i = 0</code>), <strong>podmínku ukončení</strong> (<code>i &lt;= 4 ?</code>)
              a <strong>změnu proměnné</strong> (<code>i = i + 1</code>).
            </span>
          </div>
        </div>
      </TaskCard>
    </div>
  );
};
