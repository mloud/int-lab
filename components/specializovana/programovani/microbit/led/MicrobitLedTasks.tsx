"use client";

import React from 'react';
import Link from 'next/link';
import { Grid3X3, Compass, PenTool, Workflow, ExternalLink } from 'lucide-react';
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
import { LedPatternGallery } from './LedPatternGallery';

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
                <strong>Diagram 1 (2 cykly):</strong> Nejprve v 1. cyklu vykreslí celý levý svislý sloupec{' '}
                <code>(0, 0)..(0, 4)</code>, poté znovu vynuluje <code>i = 0</code> a ve 2. cyklu dokreslí
                spodní řádek <code>(0, 4)..(4, 4)</code>.
              </li>
              <li>
                <strong>Diagram 2 (1 cyklus):</strong> V každém kroku cyklu rozsvítí oba body najednou{' '}
                (<code>(0, i)</code> i <code>(i, 4)</code>) — dosáhne téhož výsledku kratším a elegantnějším algoritmem.
              </li>
            </ul>
            <p>
              <strong>Didaktický cíl:</strong> Žáci si nejprve zakreslí na papír výstup Diagramu 1 a hned ho ověří
              na micro:bitu, teprve poté totéž udělají pro Diagram 2 a porovnají obě řešení téhož problému.
            </p>
          </div>
        }
      >
        <div className="space-y-5 text-sm text-slate-600 leading-relaxed">
          <p>
            Níže vidíš <strong>dva vývojové diagramy (Diagram 1 a Diagram 2)</strong>. Postupuj přesně krok za krokem —{' '}
            <strong>každý diagram nejprve rozlušti na papíře a teprve pak ho naprogramuj</strong>:
          </p>

          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>Diagram 1 na papír:</strong> Projdi <strong>Diagram 1</strong> od <code>START</code> po{' '}
              <code>KONEC</code>, sleduj změny proměnné <code>i</code> a <strong>zakresli na papír</strong> do mřížky
              displeje, jak bude vypadat jeho výstup.
            </li>
            <li>
              <strong>Diagram 1 na micro:bit:</strong> Naprogramuj <strong>Diagram 1</strong> v MakeCode (např. na
              tlačítko <strong>A</strong>), nahraj ho na micro:bit a ověř, zda ses trefil se svým nákresem.
            </li>
            <li>
              <strong>Diagram 2 na papír:</strong> Stejně projdi <strong>Diagram 2</strong> a{' '}
              <strong>zakresli na papír</strong> jeho výsledný výstup.
            </li>
            <li>
              <strong>Diagram 2 na micro:bit &amp; porovnání:</strong> Naprogramuj <strong>Diagram 2</strong> v MakeCode
              (např. na tlačítko <strong>B</strong>) a ověř výsledek.{' '}
              <strong>Co dělají tyto dva diagramy a jaký je mezi nimi rozdíl?</strong>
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
              nebo v našem <strong>Editoru vývojových diagramů</strong>), a teprve po schválení ať zapne MakeCode!
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>1. Základ (1 cyklus <code>i = 0..4</code>):</strong>{' '}
                <strong>T</strong>: <code>(i, 0)</code> + <code>(2, i)</code> ·{' '}
                <strong>+</strong>: <code>(i, 2)</code> + <code>(2, i)</code> ·{' '}
                <strong>Rámeček</strong>: <code>(i, 0)</code>, <code>(i, 4)</code>, <code>(0, i)</code>, <code>(4, i)</code>.
              </li>
              <li>
                <strong>2. Střední (různé meze / krok / podmínka):</strong>{' '}
                <strong>F</strong>: <code>(0, i)</code> + <code>(i, 0)</code> pro <code>0..4</code> a kratší{' '}
                <code>(i, 2)</code> jen pro <code>0..2</code> (buď 2. cyklus, nebo podmínka <code>i &lt;= 2 ?</code>) ·{' '}
                <strong>P</strong>: svislá <code>0..4</code>, vodorovné <code>0..3</code>, pravá <code>0..2</code> ·{' '}
                <strong>Šipka ↑</strong>: středová osa <code>(2, i)</code> pro <code>0..4</code> + hrot{' '}
                <code>(2 − i, i)</code> a <code>(2 + i, i)</code> jen pro <code>0..2</code>.
              </li>
              <li>
                <strong>3. Výzva (vnořený cyklus — 2 proměnné <code>x, y</code>):</strong>{' '}
                <strong>Čtverec 3×3</strong>: <code>y = 1..3</code> a uvnitř <code>x = 1..3</code> ·{' '}
                <strong>Schody ◣</strong>: <code>y = 0..4</code> a uvnitř <code>x = 0..y</code> (mez závisí na <code>y</code>!) ·{' '}
                <strong>Šachovnice</strong>: <code>y = 0..4</code>, <code>x = 0..4</code> + podmínka{' '}
                <code>(x + y) mod 2 == 0 ?</code>.
              </li>
            </ul>
          </div>
        }
      >
        <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
          <p>
            Teď si role otočíme — <strong>nejdřív budeš architektem a až potom programátorem</strong>.
            Vyber si tvar z jedné ze <strong>3 úrovní obtížnosti</strong> níže a navrhni pro něj vývojový diagram pomocí cyklů:
          </p>

          <LedPatternGallery />

          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>Návrh diagramu:</strong> Nakresli na papír (nebo v našem{' '}
              <strong>Editoru vývojových diagramů</strong> / Flowgorithmu) čistý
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

          {/* Přímé prokliknutí do nezávislého Editoru vývojových diagramů */}
          <div className="pt-1">
            <Link
              href="/nastroje/vyvojove-diagramy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-wider shadow-sm transition-colors"
            >
              <Workflow className="w-4 h-4" />
              <span>Otevřít Editor vývojových diagramů</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </Link>
          </div>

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
