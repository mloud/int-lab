'use client';

import React from 'react';
import {
  TestWorksheetShell,
  Question,
  Sub,
  Answer,
  DrawBox,
} from '@/components/ui/TestWorksheetShell';

interface ProcessMemoryTestWorksheetProps {
  onBack: () => void;
}

export default function ProcessMemoryTestWorksheet({ onBack }: ProcessMemoryTestWorksheetProps) {
  return (
    <TestWorksheetShell
      id="proc-mem-summary-test03"
      title="Hodnocená práce: Procesy a paměť"
      subtitle="Operační systémy 1 (OSS 1) — Procesy, multitasking, životní cyklus, vlákna a virtuální paměť"
      studentPinHash="c65f8eccc82462d02bdcaa9dc5bba508baee2951c2a858fd4737b232ed45a04a"
      teacherPinHash="1315e5df74ae234ea7d73028d852847e6ef87634f0189016e86e1f23deb5034f"
      onBack={onBack}
    >
      {(showSolutions) => (
        <div className="space-y-5 text-slate-900 font-serif leading-relaxed">
          {/* ========================= POKYNY A HODNOCENÍ ========================= */}
          <section className="print-avoid-break bg-slate-50 border-2 border-slate-700 p-3.5 rounded-md mb-5">
            <h2 className="text-[11pt] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-1 mb-1.5">
              Pokyny a bodové hodnocení:
            </h2>
            <ul className="text-[9.5pt] space-y-0.5 list-disc pl-5 text-slate-800">
              <li>
                <strong>Časový limit:</strong> 30–35 minut.
              </li>
              <li>
                <strong>Celkový počet bodů:</strong> 25 bodů (1: 2 b • 2: 2 b • 3: 1 b • 4: 3 b • 5: 2 b • 6: 2 b • 7: 5 b • 8: 2 b • 9: 3 b • 10: 3 b).
              </li>
              {showSolutions && (
                <li className="text-rose-700 font-sans font-bold">
                  Stupnice: 1 (25–22 b.) • 2 (21–18 b.) • 3 (17–13 b.) • 4 (12–9 b.) • 5 (8–0 b.)
                </li>
              )}
            </ul>
          </section>

          {/* ========================= OTÁZKA 1 ========================= */}
          <Question id="1" title="Rozdíl mezi programem a procesem (2 body)" compact>
            <p className="mb-1.5">Jaký je rozdíl mezi programem a procesem?</p>
            <Answer
              show={showSolutions}
              lines={3}
              lineHeight="6.5mm"
              solution={
                <span>
                  <strong>Program</strong> je pasivní soubor instrukcí uložený na disku (např. <code>notepad.exe</code>).{' '}
                  <strong>Proces</strong> je živá, běžící instance tohoto programu zavedená do operační paměti <strong>RAM</strong> s přiděleným identifikátorem <strong>PID</strong> a vlastními prostředky.
                </span>
              }
            />
          </Question>

          {/* ========================= OTÁZKA 2 ========================= */}
          <Question id="2" title="Ochrana paměti procesů (2 body)" compact>
            <p className="mb-1.5">
              Z jakého důvodu je zakázáno jednomu procesu zasahovat do paměti druhého procesu?
            </p>
            <Answer
              show={showSolutions}
              lines={3}
              lineHeight="6.5mm"
              solution={
                <span>
                  Kvůli <strong>stabilitě</strong> (chyba nebo pád jednoho programu nesmí přepsat data jiného programu ani shodit celý operační systém) a <strong>bezpečnosti</strong> (cizí aplikace či malware nesmí číst hesla a citlivá data jiného procesu — tzv. <em>izolace paměti</em>).
                </span>
              }
            />
          </Question>

          {/* ========================= OTÁZKA 3 ========================= */}
          <Question id="3" title="Identifikace procesů v OS (1 bod)" compact>
            <p className="mb-1.5">
              Podle čeho operační systém jednoznačně rozeznává jednotlivé procesy? Uveď název tohoto identifikátoru.
            </p>
            <Answer
              show={showSolutions}
              lines={1}
              lineHeight="6.5mm"
              solution={
                <span>
                  Podle unikátního číselného identifikátoru <strong>PID (Process Identifier)</strong> — díky němu OS rozliší i několik současně spuštěných oken téhož programu.
                </span>
              }
            />
          </Question>

          {/* ========================= OTÁZKA 4 ========================= */}
          <Question id="4" title="Multitasking (3 body)" compact>
            <p className="mb-1.5">
              Vysvětli pojem <strong>multitasking</strong> a nakresli jednoduché schéma, jak tento princip funguje na jednom procesorovém jádru.
            </p>
            <Answer
              show={showSolutions}
              lines={2}
              lineHeight="6.5mm"
              solution={
                <span>
                  <strong>Definice (1,5 b.):</strong> Schopnost OS vytvářet iluzi současného běhu více procesů najednou. Jedno jádro CPU vždy vykonává jen jediný proces, ale OS je extrémně rychle střídá po malých časových úsecích (<em>časových kvantech</em>, cca 10–20 ms).
                </span>
              }
            />
            {showSolutions ? (
              <div className="mt-2 p-2.5 bg-rose-50/70 border border-rose-300 rounded-md font-sans text-[8.5pt] text-rose-800">
                <strong>Vzorové schéma (1,5 b.):</strong> Časová osa jednoho jádra CPU s rychlým střídáním procesů po kvantech:
                <div className="mt-1.5 flex items-center gap-1 font-mono text-[8.5pt] font-bold">
                  <span className="px-2 py-1 bg-blue-100 border border-blue-400 text-blue-900 rounded">P1 (Word)</span>
                  <span>➔</span>
                  <span className="px-2 py-1 bg-emerald-100 border border-emerald-400 text-emerald-900 rounded">P2 (Spotify)</span>
                  <span>➔</span>
                  <span className="px-2 py-1 bg-amber-100 border border-amber-400 text-amber-900 rounded">P3 (Chrome)</span>
                  <span>➔</span>
                  <span className="px-2 py-1 bg-blue-100 border border-blue-400 text-blue-900 rounded">P1 (Word)</span>
                  <span>➔ … čas t</span>
                </div>
              </div>
            ) : (
              <DrawBox height="45mm" label="Schéma multitaskingu na jednom jádru CPU:" />
            )}
          </Question>

          {/* ========================= OTÁZKA 5 ========================= */}
          <Question id="5" title="Přepnutí kontextu — Context Switch (2 body)" compact>
            <p className="mb-1.5">
              Vysvětli pojem <strong>přepnutí kontextu</strong> při přepínání z jednoho procesu na druhý.
            </p>
            <Answer
              show={showSolutions}
              lines={3}
              lineHeight="6.5mm"
              solution={
                <span>
                  Jde o uložení okamžitého stavu právě přerušeného procesu (hlavně hodnoty registru <strong>PC</strong> — čítače instrukcí — a ostatních registrů CPU do paměti / PCB) a následné nahrání uloženého stavu dalšího procesu do procesoru, aby mohl plynule pokračovat přesně tam, kde minule skončil.
                </span>
              }
            />
          </Question>

          {/* ========================= OTÁZKA 6 ========================= */}
          <Question id="6" title="Extrémně malé časové kvantum (2 body)" compact>
            <p className="mb-1.5">
              Co by se stalo, kdybychom nastavili časové kvantum na extrémně malou hodnotu (např. <strong>0,0001 ms</strong>)?
            </p>
            <Answer
              show={showSolutions}
              lines={3}
              lineHeight="6.5mm"
              solution={
                <span>
                  Samotné přepnutí kontextu spotřebuje určitý čas (tzv. <strong>režie / overhead</strong>). Při extrémně malém kvantu by procesor trávil téměř 100 % času pouhým ukládáním a přepínáním registrů a na skutečnou práci aplikací by nezbyl téměř žádný výkon ➔ systém by se extrémně zpomalil.
                </span>
              }
            />
          </Question>

          {/* ========================= OTÁZKA 7 ========================= */}
          <Question id="7" title="Životní cyklus procesu (5 bodů)" compact>
            <Sub label="a) Nakresli 5stavové schéma životního cyklu procesu (včetně šipek přechodů) (2,5 bodu):" compact>
              {showSolutions ? (
                <div className="mt-1.5 p-2.5 bg-rose-50/70 border border-rose-300 rounded-md font-sans text-[8.5pt] text-rose-800 space-y-1">
                  <div>
                    <strong>Vzorové přechody:</strong>{' '}
                    <code>NEW ➔ READY ⇄ RUNNING ➔ EXIT (TERMINATED)</code>
                  </div>
                  <div>
                    <strong>Čekání na I/O (disk/síť):</strong>{' '}
                    <code>RUNNING ➔ BLOCKED (WAITING) ➔ READY</code> <em>(nikdy ne přímo zpět do RUNNING!)</em>
                  </div>
                </div>
              ) : (
                <DrawBox height="38mm" />
              )}
            </Sub>

            <Sub label="b) Stručně popiš, co znamenají všechny stavy (2,5 bodu):" compact>
              <Answer
                show={showSolutions}
                lines={6}
                lineHeight="6.2mm"
                solution={
                  <div className="space-y-0.5">
                    <div>• <strong>NEW (Nový):</strong> Proces právě vzniká, OS ho zavádí do RAM a přiděluje mu PID.</div>
                    <div>• <strong>READY (Připraven):</strong> Proces je v RAM a čeká ve frontě na přidělení procesoru (CPU).</div>
                    <div>• <strong>RUNNING (Běžící):</strong> Instrukce procesu se právě v tuto chvíli vykonávají na jádru CPU.</div>
                    <div>• <strong>BLOCKED / WAITING (Blokovaný):</strong> Proces čeká na pomalou událost (čtení z disku, síť, stisk klávesy) a nesmí zdržovat CPU.</div>
                    <div>• <strong>TERMINATED / EXIT (Ukončen):</strong> Proces skončil, OS uvolňuje jeho RAM a maže PID.</div>
                  </div>
                }
              />
            </Sub>
          </Question>

          {/* ========================= OTÁZKA 8 ========================= */}
          <Question id="8" title="Vlákna v operačním systému (2 body)" compact>
            <p className="mb-1.5">
              Uveď <strong>2 hlavní důvody</strong>, proč programy používají více vláken najednou.
            </p>
            <Answer
              show={showSolutions}
              lines={3}
              lineHeight="6.5mm"
              solution={
                <div className="space-y-0.5">
                  <div>1. <strong>Aplikace nezamrzne při čekání na I/O (odezva):</strong> Jedno vlákno může čekat na disk nebo síť (<em>BLOCKED</em>), zatímco druhé dál vykresluje okno a reaguje na uživatele.</div>
                  <div>2. <strong>Využití více jader CPU (paralelismus / výkon):</strong> Více vláken téhož procesu může běžet skutečně současně na různých jádrech procesoru a výrazně zrychlit výpočty.</div>
                </div>
              }
            />
          </Question>

          {/* ========================= OTÁZKA 9 ========================= */}
          <Question id="9" title="Nedostatek fyzické paměti RAM (3 body)" compact>
            <p className="mb-1.5">
              Jak si operační systém poradí, pokud potřebujeme spustit aplikace a nemáme dostatek volné fyzické paměti RAM?
            </p>
            <Answer
              show={showSolutions}
              lines={3}
              lineHeight="6.5mm"
              solution={
                <span>
                  Operační systém využije <strong>virtuální paměť (stránkování)</strong>: dočasně odloží neaktivní stránky jiných programů z fyzické RAM do <strong>odkládacího souboru (<code>pagefile.sys</code>) na disku</strong>, čímž uvolní rámce v RAM pro novou aplikaci. Program díky tomu nespadne, jen při častém odkládání systém zpomalí.
                </span>
              }
            />
          </Question>

          {/* ========================= OTÁZKA 10 ========================= */}
          <Question id="10" title="Page Fault — výpadek stránky (3 body)" compact>
            <p className="mb-1.5">
              Co znamená <strong>Page Fault (výpadek stránky)</strong>? Jedná se o kritický stav systému?
            </p>
            <Answer
              show={showSolutions}
              lines={4}
              lineHeight="6.5mm"
              solution={
                <span>
                  <strong>Page Fault (2 b.):</strong> Nastane ve chvíli, kdy proces potřebuje data ze stránky, která zrovna není ve fyzické RAM, ale leží v odkládacím souboru (<code>pagefile.sys</code>) na disku. OS proces krátce pozastaví, načte chybějící stránku z disku do volného rámce RAM, aktualizuje tabulku stránek a proces pokračuje dál.
                  <br />
                  <strong>Kritický stav? (1 b.):</strong> <strong>Ne</strong> — nejedná se o chybu ani pád systému, ale o naprosto běžný každodenní mechanismus správy virtuální paměti.
                </span>
              }
            />
          </Question>
        </div>
      )}
    </TestWorksheetShell>
  );
}
