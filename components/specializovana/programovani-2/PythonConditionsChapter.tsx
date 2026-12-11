'use client';
import React from 'react';
import { GitBranch, Code } from 'lucide-react';
import { FsChapterShell } from '@/components/specializovana/operacni-systemy/souborove-systemy/FsShared';
import { createTaskKit, useTeacherMode, TeacherPinBar, CanvasPreview, Rect } from '@/components/ui/TaskKit';
import { STORAGE_KEYS } from '@/lib/storageKeys';

const { TaskCard, PythonSnippet } = createTaskKit({
  tone: 'red',
  layout: 'footer',
  storageKeyFor: id => STORAGE_KEYS.pythonTask('py16', id),
});

interface PythonConditionsChapterProps {
  onBack: () => void;
}

const Oval = ({
  x1,
  y1,
  width,
  height,
  fill = 'transparent',
  stroke = 'black',
}: {
  x1: number;
  y1: number;
  width: number;
  height: number;
  fill?: string;
  stroke?: string;
}) => (
  <div
    className="absolute rounded-[50%]"
    style={{ left: x1, top: y1, width, height, backgroundColor: fill, border: `1px solid ${stroke}` }}
  />
);

const PythonConditionsChapter: React.FC<PythonConditionsChapterProps> = ({ onBack }) => {
  const teacher = useTeacherMode();
  const { teacherMode } = teacher;

  return (
    <FsChapterShell
      title="Větvení"
      subtitle="Programování v jazyce Python pro střední školy — Lekce 16"
      icon={<GitBranch className="w-8 h-8 text-red-600" />}
      onBack={onBack}
      accentColor="red"
      tabs={[{ id: 'lekce', label: 'Lekce 16', icon: Code }]}
    >
      <TeacherPinBar tone="red" state={teacher} />

      <div className="space-y-6 max-w-4xl mx-auto pb-12">
        <TaskCard
          number="1"
          title=""
          taskId="1"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Řešení:
              <br />
              <code>import tkinter</code>
              <br />
              <code>canvas = tkinter.Canvas()</code>
              <br />
              <code>canvas.pack()</code>
              <br />
              <br />
              <code>canvas.create_oval(160, 40, 220, 100, fill='red')</code>
              <br />
              <code>canvas.create_oval(160, 100, 220, 160, fill='gold')</code>
              <br />
              <code>canvas.create_oval(160, 160, 220, 220, fill='green')</code>
            </p>
          }
        >
          <p>
            Napiš program <code>semafor_velky.py</code>, který pomocí barevných kruhů nakreslí semafor se třemi světly jako na obrázku níže:
          </p>
          <CanvasPreview width={260} height={180} bgColor="#f0f0f0">
            <Oval x1={110} y1={30} width={40} height={40} fill="red" />
            <Oval x1={110} y1={70} width={40} height={40} fill="gold" />
            <Oval x1={110} y1={110} width={40} height={40} fill="green" />
          </CanvasPreview>
        </TaskCard>

        <TaskCard
          number="2*"
          title=""
          taskId="2"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Řešení:
              <br />
              <code>import random</code>
              <br />
              <code>for i in range(10):</code>
              <br />
              <code>    print(random.choice(['Dobré ráno', 'Dobrý den', 'Dobrý večer', 'Dobrou noc']))</code>
            </p>
          }
        >
          <p>
            Napiš program <code>nahodny_pozdrav.py</code>, který pomocí příkazu <code>random.choice([...])</code> vypíše jeden z následujících pozdravů: <code>Dobré ráno</code>, <code>Dobrý den</code>, <code>Dobrý večer</code>, <code>Dobrou noc</code>. Použij cyklus, aby se vypsalo 10 pozdravů. Například:
          </p>
          <div className="font-mono bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm whitespace-pre mt-3">
            {`Dobrou noc\nDobrý den\nDobrou noc\nDobrý večer\nDobrou noc\nDobrou noc\nDobré ráno\nDobrou noc\nDobrý večer\nDobrou noc`}
          </div>
        </TaskCard>

        <TaskCard
          number="3"
          title=""
          taskId="3"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Pro <code>3 &gt; 4</code> počítač vypíše <code>False</code> (nepravda). Žáci se poprvé setkávají s pravdivostními hodnotami <code>True</code> a <code>False</code>.
            </p>
          }
        >
          <p>Počítač dokáže porovnávat čísla. Napiš do příkazového řádku:</p>
          <div className="flex flex-wrap items-center gap-3 font-mono bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 text-sm my-3">
            <code>{`>>> 1 < 2`}</code>
            <span className="font-sans text-slate-600">
              a potvrď klávesou <em>Enter</em>
            </span>
          </div>
          <p>Počítač čísla porovná a vypíše:</p>
          <div className="flex flex-wrap items-center gap-3 font-mono bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 text-sm my-3">
            <code>True</code>
            <span className="font-sans text-slate-600">
              ... počítač nám odpověděl, že je pravda, že <code>1</code> je menší než <code>2</code>
            </span>
          </div>
          <p>
            Víme, že <code>3</code> není větší než <code>4</code>. Vyzkoušej, co počítač vypíše, když do příkazového řádku zadáš:
          </p>
          <div className="font-mono bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 text-sm mt-3">
            <code>{`>>> 3 > 4`}</code>
          </div>
        </TaskCard>

        <TaskCard
          number="4"
          title=""
          taskId="4"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Výsledky: a) <code>False</code> (3 není větší než 3), b) <code>True</code> (-1 je větší než -2), c) <code>False</code> (9 &lt; 7 je nepravda), d) <code>True</code> (100 &lt; 101).
            </p>
          }
        >
          <p>Můžeš porovnávat i složitější výrazy. Jaké výsledky počítač vypíše, když zadáš:</p>
          <ul className="list-none pl-2 mt-3 space-y-2 font-mono bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm text-slate-700">
            <li>a) {`>>> 1 + 2 > 3`}</li>
            <li>b) {`>>> -1 > -2`}</li>
            <li>c) {`>>> (1 + 2) * 3 < 1 + 2 * 3`}</li>
            <li>
              d) {`>>> a = 100`}
              <br />
              <span className="pl-5">{`>>> a < 101`}</span>
            </li>
          </ul>
        </TaskCard>

        <TaskCard
          number="5"
          title=""
          taskId="5"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Základní zavedení příkazu <code>if ... else ...</code>. Důležité je upozornit na dvojtečky za podmínkou i za <code>else</code> a na odsazení příkazů uvnitř větví o 4 mezery.
            </p>
          }
        >
          <p>
            Chceme vytvořit program <code>teplo_zima.py</code>, který by nám řekl, zda je venku teplo nebo zima. Mohlo by to fungovat tak, že do proměnné <code>teplota</code> přiřadíme číslo. Potom by počítač pro teplotu větší než 20 stupňů vypsal, že je teplo. Jinak by nám řekl, že je zima. Takto to naprogramuješ:
          </p>
          {/* Schéma příkazu if/else s dvojtečkami a odsazením přesně dle str. 3 PDF */}
          <div className="my-4 bg-slate-50 border border-slate-200 rounded-xl p-4 overflow-x-auto">
            <div className="flex items-start min-w-[540px]">
              {/* Levé zakřivené šipky na odsazené printy */}
              <svg width="36" height="162" viewBox="0 0 36 162" className="shrink-0" aria-hidden="true">
                <defs>
                  <marker id="py16-arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b" />
                  </marker>
                </defs>
                <path d="M 10 158 C 2 128, 4 82, 32 78" fill="none" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#py16-arr5)" />
                <path d="M 10 158 C 14 140, 18 126, 32 122" fill="none" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#py16-arr5)" />
              </svg>

              {/* Kód */}
              <pre className="font-mono text-[13px] leading-[1.68] text-slate-800 m-0">
teplota = <span className="bg-yellow-200 px-0.5 rounded-xs">25</span>{'\n'}
print(&apos;Je&apos;, teplota, &apos;stupňů.&apos;){'\n'}
{'\n'}
if teplota &gt; 20:{'\n'}
{'    '}print(&apos;Dnes je teplo.&apos;){'\n'}
else:{'\n'}
{'    '}print(&apos;Dnes je zima.&apos;){'\n'}
{'\n'}
print(&apos;Správně se obleč.&apos;)
              </pre>

              {/* Pravé šipky k dvojtečkám */}
              <div className="relative flex items-center ml-1 mt-[58px]">
                <svg width="110" height="62" viewBox="0 0 110 62" className="shrink-0 -ml-16" aria-hidden="true">
                  <defs>
                    <marker id="py16-arr5r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b" />
                    </marker>
                  </defs>
                  <path d="M 104 34 C 76 18, 42 12, 8 10" fill="none" stroke="#1e293b" strokeWidth="1.4" markerEnd="url(#py16-arr5r)" />
                  <path d="M 104 34 C 74 44, 34 50, 4 52" fill="none" stroke="#1e293b" strokeWidth="1.4" markerEnd="url(#py16-arr5r)" />
                </svg>
                <span className="text-sm text-slate-800 font-medium whitespace-nowrap ml-1">
                  Dvojtečky jsou velmi důležité
                </span>
              </div>
            </div>
            <p className="mt-2 text-sm text-slate-800 font-medium">
              Příkazy <code>print</code> nech odsazené od kraje (Python tam automaticky vložil 4 mezery)
            </p>
          </div>
          <p>Jestli jsi program napsal správně, po jeho spuštění uvidíš:</p>
          <div className="font-mono bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm whitespace-pre mt-2">
            {`Je 25 stupňů.\nDnes je teplo.\nSprávně se obleč.`}
          </div>
        </TaskCard>

        <TaskCard
          number="6"
          title=""
          taskId="6"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Po změně na <code>teplota = 10</code> se vypíše: <code>Je 10 stupňů.</code> / <code>Dnes je zima.</code> / <code>Správně se obleč.</code>
            </p>
          }
        >
          <p>
            Změň v programu <code>teplo_zima.py</code> hodnotu proměnné <code>teplota</code> z <code className="bg-yellow-200 px-1 rounded">25</code> na <code>10</code>. Program spusť. Co se vypíše?
          </p>
          <p className="mt-4 font-semibold text-slate-800">Jak program funguje?</p>
          {/* Přesné schéma „Jak program funguje?“ dle str. 3 PDF */}
          <div className="my-3 bg-slate-50 border border-slate-200 rounded-xl p-4 overflow-x-auto">
            <div className="min-w-[520px]">
              {/* Popisky nahoře + svislé šipky na if a podmínku */}
              <div className="text-sm text-slate-800 space-y-1 mb-1">
                <div>
                  <code className="text-blue-600 font-semibold">if ... else ...</code> je nový příkaz pro{' '}
                  <span className="text-blue-600 font-semibold">větvení</span> programu
                </div>
                <div className="pl-10">
                  <span className="text-emerald-600 font-semibold">podmínka</span>, podle které se počítač rozhodne, kterou větev dále vykoná
                </div>
              </div>
              <svg width="260" height="32" viewBox="0 0 260 32" className="block" aria-hidden="true">
                <defs>
                  <marker id="py16-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
                  </marker>
                  <marker id="py16-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
                  </marker>
                </defs>
                <line x1="8" y1="2" x2="8" y2="28" stroke="#2563eb" strokeWidth="1.6" markerEnd="url(#py16-arr-blue)" />
                <line x1="62" y1="6" x2="62" y2="28" stroke="#059669" strokeWidth="1.6" markerEnd="url(#py16-arr-green)" />
              </svg>

              {/* Kód + pravé složené závorky větví if / else */}
              <div className="flex items-start">
                <pre className="font-mono text-[13px] leading-[1.7] text-slate-800 m-0">
teplota = 10{'\n'}
print(&apos;Je&apos;, teplota, &apos;stupňů.&apos;){'\n'}
{'\n'}
<span className="text-blue-600 font-semibold">if</span> <span className="text-emerald-700 font-semibold">teplota &gt; 20</span>:{'\n'}
{'    '}print(&apos;Dnes je teplo.&apos;){'\n'}
<span className="text-blue-600 font-semibold">else</span>:{'\n'}
{'    '}print(&apos;Dnes je zima.&apos;){'\n'}
{'\n'}
print(&apos;Správně se obleč.&apos;)
                </pre>
                <div className="ml-5 flex flex-col text-sm font-mono text-blue-600 font-semibold pt-[88px] space-y-[22px]">
                  <div className="leading-[1.7]">{'}'} větev if</div>
                  <div className="leading-[1.7]">{'}'} větev else</div>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3">
            Když počítač uvidí příkaz <code>if ... else ...</code>, nejdříve vyhodnotí <span className="text-emerald-700 font-semibold">podmínku</span>. Když je podmínka splněná, vykoná se příkaz ve větvi <code className="text-blue-700">if</code>, jinak se vykoná příkaz ve větvi <code className="text-blue-700">else</code>.
          </p>
        </TaskCard>

        <TaskCard
          number="7"
          title=""
          taskId="7"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Řešení:
              <br />
              <code>teplota = -3</code>
              <br />
              <code>print('Je', teplota, 'stupňů.')</code>
              <br />
              <code>if teplota &lt; 0:</code>
              <br />
              <code>    print('Vezmi si rukavice')</code>
              <br />
              <code>else:</code>
              <br />
              <code>    print('Rukavice nejsou potřeba.')</code>
              <br />
              <br />
              Pro <code>0</code> podmínka <code>teplota &lt; 0</code> neplatí, vypíše se tedy <code>Rukavice nejsou potřeba.</code>
            </p>
          }
        >
          <p>
            Uprav program <code>teplo_zima.py</code> tak, aby pro:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-slate-600">
            <li>
              záporné teploty vypsal <code>Vezmi si rukavice</code>,
            </li>
            <li>
              jinak vypsal <code>Rukavice nejsou potřeba.</code>
            </li>
          </ul>
          <p className="mt-4">
            Ověř, že program funguje správně pro kladné i záporné hodnoty. Co tvůj program vypíše pro <code>0</code>?
          </p>
        </TaskCard>

        <TaskCard
          number="8"
          title=""
          taskId="8"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Řešení:
              <br />
              <code>hmotnost = 100</code>
              <br />
              <code>if hmotnost &gt; 50:</code>
              <br />
              <code>    print('Zaplatíš 55 korun')</code>
              <br />
              <code>else:</code>
              <br />
              <code>    print('Zaplatíš 47 korun.')</code>
              <br />
              <br />
              Pro 30 → 47 Kč, pro 50 → 47 Kč (není větší než 50), pro 100 → 55 Kč.
            </p>
          }
        >
          <p>
            Chceme poslat doporučený dopis. Vytvoř program <code>cena_dopisu.py</code>, který ti poradí s cenou dopisu. Na začátku programu přiřaď do proměnné <code>hmotnost</code> číslo s hmotností tvého dopisu. Použij příkaz pro větvení programu, aby pro dopis s hmotností:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-slate-600">
            <li>
              větší než <code>50</code> vypsal <code>Zaplatíš 55 korun</code>,
            </li>
            <li>
              jinak vypsal <code>Zaplatíš 47 korun.</code>
            </li>
          </ul>
          <p className="mt-4">
            Ověř, že program počítá správně cenu dopisu pro hmotnosti: <code>30</code>, <code>50</code> a <code>100</code>.
          </p>
        </TaskCard>

        <TaskCard
          number="9"
          title=""
          taskId="9"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Řešení:
              <br />
              <code>pocet = 5</code>
              <br />
              <code>print('Za', pocet, 'kopečků zmrzliny zaplatíš:')</code>
              <br />
              <code>if pocet &gt; 4:</code>
              <br />
              <code>    print(pocet * 20, 'korun.')</code>
              <br />
              <code>else:</code>
              <br />
              <code>    print(pocet * 25, 'korun.')</code>
              <br />
              <br />
              Pro 4 → 100 korun, pro 5 → 100 korun, pro 6 → 120 korun.
            </p>
          }
        >
          <p>
            Jdeme na zmrzlinu. Cena za jeden kopeček zmrzliny je 25 korun. Zmrzlinář však nabízí slevu: když vezmeme víc než 4 kopečky, cena za každý kopeček bude 20 korun. Vytvoř program <code>zmrzlina.py</code>, ve kterém na začátku přiřadíš do proměnné <code>pocet</code> počet kopečků a on vypíše výslednou cenu. Například:
          </p>
          <div className="font-mono bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm whitespace-pre mt-3">
            {`Za 5 kopečků zmrzliny zaplatíš:\n100 korun.`}
          </div>
          <p className="mt-4">
            Ověř, že program správně počítá cenu zmrzliny pro <code>4</code>, <code>5</code> a <code>6</code> kopečků.
          </p>
        </TaskCard>

        <TaskCard
          number="10"
          title=""
          taskId="10"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Řešení:
              <br />
              <code>import tkinter</code>
              <br />
              <code>canvas = tkinter.Canvas()</code>
              <br />
              <code>canvas.pack()</code>
              <br />
              <br />
              <code>cas = 5</code>
              <br />
              <code>if cas &lt; 30:</code>
              <br />
              <code>    canvas.create_oval(160, 40, 220, 100, fill='red')</code>
              <br />
              <code>else:</code>
              <br />
              <code>    canvas.create_oval(160, 160, 220, 220, fill='green')</code>
            </p>
          }
        >
          <p>
            V 1. úloze jsi vytvářel program <code>semafor_velky.py</code>, který kreslil semafor. Nyní bychom chtěli vylepšit tento program tak, že na semaforu bude svítit buď jen červené, nebo jen zelené světlo. Do proměnné <code>cas</code> přiřaď počet sekund. Když je toto číslo menší než <code>30</code>, nakreslí se červené světlo, jinak se nakreslí zelené světlo.
          </p>
          <div className="flex flex-wrap justify-around items-center gap-6 mt-4">
            <div className="text-center">
              <CanvasPreview width={220} height={160} bgColor="#f0f0f0">
                <Oval x1={92} y1={26} width={36} height={36} fill="red" />
              </CanvasPreview>
              <div className="font-mono text-sm mt-2">pro cas = 5</div>
            </div>
            <div className="text-center">
              <CanvasPreview width={220} height={160} bgColor="#f0f0f0">
                <Oval x1={92} y1={98} width={36} height={36} fill="green" />
              </CanvasPreview>
              <div className="font-mono text-sm mt-2">pro cas = 50</div>
            </div>
          </div>
          <p className="mt-4">
            Ověř, že tvůj program kreslí správné světlo pro časy <code>5</code>, <code>30</code> i <code>50</code> sekund.
          </p>
        </TaskCard>

        <TaskCard
          number="11"
          title=""
          taskId="11"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Řešení: Před <code>if</code> se nakreslí všechny tři prázdné kružnice bez výplně (obrys nesvítících světel) a poté se v příkazu <code>if ... else ...</code> překreslí příslušný kruh červenou nebo zelenou barvou.
            </p>
          }
        >
          <p>
            Vylepši program <code>semafor_velky.py</code> tak, aby byla vidět i nesvítící světla podobně jako na obrázcích níže:
          </p>
          <div className="flex flex-wrap justify-around items-center gap-6 mt-4">
            <CanvasPreview width={220} height={160} bgColor="#f0f0f0">
              <Oval x1={92} y1={26} width={36} height={36} fill="red" />
              <Oval x1={92} y1={62} width={36} height={36} fill="transparent" />
              <Oval x1={92} y1={98} width={36} height={36} fill="transparent" />
            </CanvasPreview>
            <CanvasPreview width={220} height={160} bgColor="#f0f0f0">
              <Oval x1={92} y1={26} width={36} height={36} fill="transparent" />
              <Oval x1={92} y1={62} width={36} height={36} fill="transparent" />
              <Oval x1={92} y1={98} width={36} height={36} fill="green" />
            </CanvasPreview>
          </div>
        </TaskCard>

        <TaskCard
          number="12"
          title=""
          taskId="12"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Řešení:
              <br />
              <code>import tkinter</code>
              <br />
              <code>canvas = tkinter.Canvas()</code>
              <br />
              <code>canvas.pack()</code>
              <br />
              <br />
              <code>a = 50</code>
              <br />
              <code>b = 100</code>
              <br />
              <code>if a &gt; b:</code>
              <br />
              <code>    canvas.create_rectangle(100, 260 - b, 100 + a, 260, fill='red')</code>
              <br />
              <code>else:</code>
              <br />
              <code>    canvas.create_rectangle(100, 260 - a, 100 + b, 260, fill='red')</code>
            </p>
          }
        >
          <p>
            Máme krabici ve tvaru obdélníku s délkami stran, které jsou uložené v proměnných <code>a</code>, <code>b</code>. Krabici chceme položit vždy naležato. Vytvoř program <code>krabice.py</code>, ve kterém na začátku přiřadíš do proměnných <code>a</code>, <code>b</code> rozměry krabice. Program nakreslí krabici tak, aby <strong>vždy</strong> ležela delší stranou na zemi (příklady jsou na obrázcích níže).
          </p>
          <div className="flex flex-wrap justify-around items-center gap-6 mt-4">
            <div className="text-center">
              <CanvasPreview width={220} height={150} bgColor="#f0f0f0">
                <Rect x1={55} y1={107} width={70} height={35} fill="red" />
              </CanvasPreview>
              <div className="font-mono text-sm mt-2">a = 50, b = 100</div>
            </div>
            <div className="text-center">
              <CanvasPreview width={220} height={150} bgColor="#f0f0f0">
                <Rect x1={55} y1={93} width={140} height={49} fill="red" />
              </CanvasPreview>
              <div className="font-mono text-sm mt-2">a = 200, b = 70</div>
            </div>
          </div>
          <p className="mt-4">
            Ověř, že program funguje správně pro různé kombinace hodnot proměnných <code>a</code>, <code>b</code>.
          </p>
        </TaskCard>

        <TaskCard
          number="13*"
          title=""
          taskId="13"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Řešení:
              <br />
              <code>import tkinter</code>
              <br />
              <code>canvas = tkinter.Canvas()</code>
              <br />
              <code>canvas.pack()</code>
              <br />
              <br />
              <code>r1 = 30</code>
              <br />
              <code>r2 = 20</code>
              <br />
              <code>if r1 &gt; r2:</code>
              <br />
              <code>    canvas.create_oval(200 - r1, 200 - 2 * r1, 200 + r1, 200, fill='blue')</code>
              <br />
              <code>    canvas.create_oval(200 - r2, 200 - 2 * r1 - 2 * r2, 200 + r2, 200 - 2 * r1, fill='blue')</code>
              <br />
              <code>else:</code>
              <br />
              <code>    canvas.create_oval(200 - r2, 200 - 2 * r2, 200 + r2, 200, fill='blue')</code>
              <br />
              <code>    canvas.create_oval(200 - r1, 200 - 2 * r2 - 2 * r1, 200 + r1, 200 - 2 * r2, fill='blue')</code>
            </p>
          }
        >
          <p>
            Vytvoř nový program <code>kruhy_nad_sebou.py</code>, který bude kreslit nad sebe dva kruhy. Do proměnných <code>r1</code>, <code>r2</code> přiřaď poloměry kruhů. Napiš kód programu, který nakreslí oba dva kruhy tak, aby menší kruh ležel <strong>vždy</strong> na větším podobně jako na obrázku níže.
          </p>
          <div className="text-center mt-4">
            <CanvasPreview width={220} height={150} bgColor="#f0f0f0">
              <Oval x1={94} y1={35} width={32} height={32} fill="blue" />
              <Oval x1={86} y1={67} width={48} height={48} fill="blue" />
            </CanvasPreview>
            <div className="font-mono text-sm mt-2">r1 = 30, r2 = 20</div>
          </div>
          <p className="mt-4">Ověř, že program funguje správně pro různé kombinace poloměrů.</p>
        </TaskCard>
      </div>
    </FsChapterShell>
  );
};

export default PythonConditionsChapter;
