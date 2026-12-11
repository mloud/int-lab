'use client';
import React from 'react';
import { GitMerge, Code } from 'lucide-react';
import { FsChapterShell } from '@/components/specializovana/operacni-systemy/souborove-systemy/FsShared';
import { createTaskKit, useTeacherMode, TeacherPinBar, CanvasPreview, Rect } from '@/components/ui/TaskKit';
import { STORAGE_KEYS } from '@/lib/storageKeys';

const { TaskCard, PythonSnippet } = createTaskKit({
  tone: 'yellow',
  layout: 'footer',
  storageKeyFor: id => STORAGE_KEYS.pythonTask('py17', id),
});


interface PythonBranchingChapterProps {
  onBack: () => void;
}

const Oval = ({ x1, y1, width, height, fill = "transparent", stroke = "black" }: { x1: number, y1: number, width: number, height: number, fill?: string, stroke?: string }) => (
  <div 
    className="absolute rounded-[50%]" 
    style={{ left: x1, top: y1, width, height, backgroundColor: fill, border: `1px solid ${stroke}` }} 
  />
);

const PythonBranchingChapter: React.FC<PythonBranchingChapterProps> = ({ onBack }) => {
  const teacher = useTeacherMode();
  const { teacherMode } = teacher;

  return (
    <FsChapterShell
      title="Větvení a konstrukce"
      subtitle="Programování v jazyce Python pro střední školy — Lekce 17"
      icon={<GitMerge className="w-8 h-8 text-yellow-600" />}
      onBack={onBack}
      accentColor="yellow"
      tabs={[{ id: 'lekce', label: 'Lekce 17', icon: Code }]}
    >
      <TeacherPinBar tone="yellow" state={teacher} />

      <div className="space-y-6 max-w-4xl mx-auto pb-12">
        <TaskCard number="1" title="" taskId="1" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>vek = 15</code><br/><code>if vek &lt; 18:</code><br/><code>    print('Ahoj')</code><br/><code>else:</code><br/><code>    print('Dobrý den')</code></p>}>
          <p>Kamarádku pozdravíš neformálně „Ahoj“, ale starší lidi pozdravíš formálněji, například „Dobrý den“. Napiš program <code>pozdravy_podle_veku.py</code>, ve kterém do proměnné <code>vek</code> přiřadíš věk člověka. Potom použij příkaz větvení na to, aby se program podle věku rozhodl, který z uvedených dvou pozdravů vypíše. Otestuj, jaké pozdravy se vypisují pro různé hodnoty proměnné <code>vek</code>.</p>
        </TaskCard>

        <TaskCard number="2" title="" taskId="2" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>hodin = 7</code><br/><code>if hodin &lt; 10:</code><br/><code>    print('Vyděláš si', hodin * 80, 'korun.')</code><br/><code>else:</code><br/><code>    print('Vyděláš si', hodin * 100, 'korun.')</code></p>}>
          <p>Na brigádě ve stánku se zmrzlinou dostaneš mzdu podle následujícího pravidla:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-slate-600">
            <li>když budeš pracovat méně než 10 hodin, vyděláš si 80 korun za hodinu,</li>
            <li>jinak si vyděláš 100 korun za hodinu.</li>
          </ul>
          <p className="mt-4">Vytvoř nový program, ve kterém do proměnné <code>hodin</code> přiřaď počet hodin, které jsi odpracoval. Potom pomocí příkazu větvení vypiš, kolik si vyděláš. Program by měl vypsat:</p>
          <div className="flex justify-around items-center mt-4">
            <div className="text-center font-mono text-sm bg-slate-50 p-2 rounded-lg">
              Vyděláš si 560 korun.<br/>
              <span className="text-slate-500 font-sans">pro hodin = 7</span>
            </div>
            <div className="text-center font-mono text-sm bg-slate-50 p-2 rounded-lg">
              Vyděláš si 1200 korun.<br/>
              <span className="text-slate-500 font-sans">pro hodin = 12</span>
            </div>
          </div>
        </TaskCard>

        <TaskCard number="3" title="" taskId="3" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>hodin = 20</code><br/><code>if hodin &lt; 10:</code><br/><code>    mzda = hodin * 80</code><br/><code>else:</code><br/><code>    mzda = hodin * 100</code><br/><code>print('Vyděláš si', mzda, 'korun.')</code></p>}>
          <p>Předchozí úloha se dá řešit i takto:</p>
          <PythonSnippet code={`hodin = 20\nif ..............................:\n    mzda = ..............................\nelse:\n    mzda = ..............................\nprint('Vyděláš si', mzda, 'korun.')`} />
          <p className="mt-2">Doplň namísto vytečkovaných částí správné výrazy. Ověř, že program správně počítá mzdu pro různé hodnoty proměnné <code>hodin</code>.</p>
        </TaskCard>

        <TaskCard number="4" title="" taskId="4" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>megabajty = 6</code><br/><code>if megabajty &lt; 10:</code><br/><code>    cena = megabajty * 2</code><br/><code>else:</code><br/><code>    cena = 20</code><br/><code>print('Zaplatíš', cena, 'korun.')</code></p>}>
          <p>Mobilní operátor <em>Vegafon</em> počítá platby za přenesená data podle následujících pravidel:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-slate-600">
            <li>když za den přeneseš méně než 10 megabajtů dat, zaplatíš za každý megabajt 2 koruny,</li>
            <li>jinak zaplatíš za celý den 20 korun.</li>
          </ul>
          <p className="mt-4">Napiš program <code>mobilni_data.py</code>, ve kterém do proměnné <code>megabajty</code> přiřadíš počet přenesených megabajtů dat za jeden den. Použij příkaz větvení na to, abys do proměnné <code>cena</code> přiřadil vyúčtovanou cenu. Nakonec tuto cenu vypiš. Výpis může vypadat například takto:</p>
          <div className="flex justify-around items-center mt-4">
            <div className="text-center font-mono text-sm bg-slate-50 p-2 rounded-lg">
              Zaplatíš 12 korun.<br/>
              <span className="text-slate-500 font-sans">pro megabajty = 6</span>
            </div>
            <div className="text-center font-mono text-sm bg-slate-50 p-2 rounded-lg">
              Zaplatíš 20 korun.<br/>
              <span className="text-slate-500 font-sans">pro megabajty = 20</span>
            </div>
          </div>
        </TaskCard>

        <TaskCard number="5" title="" taskId="5" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>megabajty = 20</code><br/><code>if megabajty &lt; 10:</code><br/><code>    cena = megabajty * 1</code><br/><code>else:</code><br/><code>    cena = 10 + (megabajty - 10) * 3</code><br/><code>print('Zaplatíš', cena, 'korun.')</code></p>}>
          <p>Mobilní operátor <em>Zodrafon</em> počítá platby za přenesená data podle odlišných pravidel:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-slate-600">
            <li>když za den přeneseš méně než 10 megabajtů, zaplatíš za každý megabajt 1 korunu,</li>
            <li>jinak zaplatíš 10 korun a k tomu za každý megabajt nad limit 10 megabajtů 3 koruny.</li>
          </ul>
          <p className="mt-4">Napiš program <code>mobilni_data2.py</code>, který počítá a vypisuje cenu podle těchto pravidel, a ověř, zda funguje správně. Program by měl například vypsat:</p>
          <div className="flex justify-around items-center mt-4">
            <div className="text-center font-mono text-sm bg-slate-50 p-2 rounded-lg">
              Zaplatíš 6 korun.<br/>
              <span className="text-slate-500 font-sans">pro megabajty = 6</span>
            </div>
            <div className="text-center font-mono text-sm bg-slate-50 p-2 rounded-lg">
              Zaplatíš 40 korun.<br/>
              <span className="text-slate-500 font-sans">pro megabajty = 20</span>
            </div>
          </div>
        </TaskCard>

        <TaskCard number="6" title="" taskId="6" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>import tkinter</code><br/><code>canvas = tkinter.Canvas()</code><br/><code>canvas.pack()</code><br/><br/><code>cas = 4</code><br/><code>if cas &lt; 8:</code><br/><code>    canvas.create_oval(150, 50, 250, 150, fill='white')</code><br/><code>else:</code><br/><code>    canvas.create_oval(150, 50, 250, 150, fill='yellow')</code></p>}>
          <p>Vytvoř program <code>den_noc.py</code>, který podle zadaného času nakreslí do grafické plochy slunce nebo měsíc. Do proměnné <code>cas</code> přiřaď počet hodin. Použij příkaz větvení na to, aby se pro <code>cas &lt; 8</code> kreslil měsíc jako bílý kruh, jinak se kreslilo slunce jako žlutý kruh. Poloměr kruhu nechť je v obou případech 50 a střed kruhu má souřadnice <code>[200, 100]</code>. Program by měl například nakreslit:</p>
          <div className="flex justify-around items-center mt-4">
            <div className="text-center">
              <CanvasPreview width={200} height={150} bgColor="#f0f0f0">
                <Oval x1={75} y1={25} width={50} height={50} fill="white" stroke="#475569" />
              </CanvasPreview>
              <div className="font-mono text-sm mt-2">pro cas = 4</div>
            </div>
            <div className="text-center">
              <CanvasPreview width={200} height={150} bgColor="#f0f0f0">
                <Oval x1={75} y1={25} width={50} height={50} fill="yellow" stroke="#475569" />
              </CanvasPreview>
              <div className="font-mono text-sm mt-2">pro cas = 14</div>
            </div>
          </div>
        </TaskCard>

        <TaskCard number="7" title="" taskId="7" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>import tkinter</code><br/><code>canvas = tkinter.Canvas()</code><br/><code>canvas.pack()</code><br/><br/><code>cas = 4</code><br/><code>if cas &lt; 8:</code><br/><code>    canvas.create_rectangle(0, 0, 400, 300, fill='navy')</code><br/><code>    canvas.create_oval(150, 50, 250, 150, fill='white')</code><br/><code>else:</code><br/><code>    canvas.create_rectangle(0, 0, 400, 300, fill='cyan')</code><br/><code>    canvas.create_oval(150, 50, 250, 150, fill='yellow')</code></p>}>
          <p>Do předchozího řešení doplň kreslení pozadí – měsíc se nakreslí na tmavomodré pozadí, slunce na světlemodré pozadí:</p>
          <div className="flex justify-around items-center mt-4">
            <div className="text-center">
              <CanvasPreview width={200} height={150} bgColor="navy">
                <Oval x1={75} y1={25} width={50} height={50} fill="white" stroke="transparent" />
              </CanvasPreview>
              <div className="font-mono text-sm mt-2">pro cas = 4</div>
            </div>
            <div className="text-center">
              <CanvasPreview width={200} height={150} bgColor="cyan">
                <Oval x1={75} y1={25} width={50} height={50} fill="yellow" stroke="#475569" />
              </CanvasPreview>
              <div className="font-mono text-sm mt-2">pro cas = 14</div>
            </div>
          </div>
          <p className="mt-4">Stačí, když do každé větve přidáš příkaz na kreslení velkého obdélníku, který překryje celou grafickou plochu:</p>
          {/* Schéma odsazení přesně dle str. 4 PDF */}
          <div className="my-4 bg-slate-50 border border-slate-200 rounded-xl p-4 overflow-x-auto">
            <div className="relative flex items-start gap-2 min-w-[560px]">
              <svg width="36" height="148" viewBox="0 0 36 148" className="shrink-0 mt-1" aria-hidden="true">
                <defs>
                  <marker id="py17-arr7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b" />
                  </marker>
                </defs>
                <path d="M 16 144 C 2 115, 2 48, 32 42" fill="none" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#py17-arr7)" />
                <path d="M 16 144 C 10 128, 12 112, 32 108" fill="none" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#py17-arr7)" />
              </svg>
              <pre className="font-mono text-[13px] leading-[1.65] text-slate-800 m-0">
{`if ..............................:
    canvas.create_rectangle(.............................., fill='navy')
    canvas.create_oval(.............................., fill='white')
else:
    canvas.create_rectangle(.............................., fill='cyan')
    canvas.create_oval(.............................., fill='yellow')`}
              </pre>
            </div>
            <p className="mt-2 text-sm text-slate-700 font-medium">
              Příkazy, které tvoří tělo větví <code>if</code> i <code>else</code>, nech odsazené od kraje (Python tam automaticky vložil 4 mezery)
            </p>
          </div>
        </TaskCard>

        <TaskCard number="8" title="" taskId="8" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>import tkinter</code><br/><code>canvas = tkinter.Canvas()</code><br/><code>canvas.pack()</code><br/><br/><code>cas = 14</code><br/><code>x = 200</code><br/><code>y = 150</code><br/><code>if cas &lt; 8:</code><br/><code>    canvas.create_rectangle(0, 0, 400, 300, fill='navy')</code><br/><code>    canvas.create_oval(x - 50, y - 50, x + 50, y + 50, fill='white')</code><br/><code>else:</code><br/><code>    canvas.create_rectangle(0, 0, 400, 300, fill='cyan')</code><br/><code>    canvas.create_oval(x - 50, y - 50, x + 50, y + 50, fill='yellow')</code><br/><code>canvas.create_rectangle(0, 180, 400, 300, fill='green')</code></p>}>
          <p>Uprav předchozí program tak, aby se nejdříve do proměnných <code>x</code>, <code>y</code> přiřadily souřadnice středu kruhu a ty se potom použily v příkazech <code>create_oval</code>. Kromě toho přidej na úplný konec programu i kreslení zeleného obdélníku, který bude představovat krajinu. Potom program pro <code>x = 200</code> a <code>y = 150</code> bude kreslit scény jako na následujících obrázcích:</p>
          <div className="flex justify-around items-center mt-4">
            <div className="text-center">
              <CanvasPreview width={200} height={150} bgColor="navy">
                <Oval x1={75} y1={50} width={50} height={50} fill="white" stroke="transparent" />
                <Rect x1={0} y1={90} width={200} height={60} fill="green" stroke="transparent" />
              </CanvasPreview>
              <div className="font-mono text-sm mt-2">pro cas = 4</div>
            </div>
            <div className="text-center">
              <CanvasPreview width={200} height={150} bgColor="cyan">
                <Oval x1={75} y1={50} width={50} height={50} fill="yellow" stroke="#475569" />
                <Rect x1={0} y1={90} width={200} height={60} fill="green" stroke="transparent" />
              </CanvasPreview>
              <div className="font-mono text-sm mt-2">pro cas = 14</div>
            </div>
          </div>
          <p className="mt-4">Horní okraj zeleného obdélníku umísti na y-ovou souřadnici 180.</p>
        </TaskCard>

        <TaskCard number="9" title="" taskId="9" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>import tkinter</code><br/><code>import random</code><br/><code>canvas = tkinter.Canvas()</code><br/><code>canvas.pack()</code><br/><br/><code>cas = random.randint(0, 16)</code><br/><code>x = random.randint(100, 300)</code><br/><code>y = random.randint(100, 200)</code><br/><code>if cas &lt; 8:</code><br/><code>    canvas.create_rectangle(0, 0, 400, 300, fill='navy')</code><br/><code>    canvas.create_oval(x - 50, y - 50, x + 50, y + 50, fill='white')</code><br/><code>else:</code><br/><code>    canvas.create_rectangle(0, 0, 400, 300, fill='cyan')</code><br/><code>    canvas.create_oval(x - 50, y - 50, x + 50, y + 50, fill='yellow')</code><br/><code>canvas.create_rectangle(0, 180, 400, 300, fill='green')</code></p>}>
          <p>Vylepši předchozí program tak, aby fungoval jako náhodný generátor krajinek – přiřaď na začátku do proměnných <code>x</code>, <code>y</code>, <code>cas</code> náhodná čísla:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-slate-600">
            <li><code>x</code> z rozsahu 100, 300</li>
            <li><code>y</code> z rozsahu 100, 200</li>
            <li><code>cas</code> z rozsahu 0, 16</li>
          </ul>
          <p className="mt-4">Program několikrát spusť a sleduj, zda se krajinky vytváří dle tvého očekávání:</p>
          <div className="flex flex-wrap justify-around items-center gap-6 mt-4">
            <CanvasPreview width={200} height={150} bgColor="navy">
              <Oval x1={105} y1={62} width={50} height={50} fill="white" stroke="transparent" />
              <Rect x1={0} y1={90} width={200} height={60} fill="green" stroke="transparent" />
            </CanvasPreview>
            <CanvasPreview width={200} height={150} bgColor="cyan">
              <Oval x1={110} y1={68} width={50} height={50} fill="yellow" stroke="#475569" />
              <Rect x1={0} y1={90} width={200} height={60} fill="green" stroke="transparent" />
            </CanvasPreview>
          </div>
        </TaskCard>

        <TaskCard number="10" title="" taskId="10" showTeacher={teacherMode} teacherNote={<p>Oba programy (s dvěma cykly vs. jeden cyklus + if) vypisují to samé, jen druhý používá vnořené větvení.</p>}>
          <p>Následující program vypisuje denní harmonogram:</p>
          <PythonSnippet code={`for i in range(8):\n    print(i, 'ještě spím')\nfor i in range(6):\n    print(8 + i, 'jsem ve škole')`} />
          <p>Diskutuj se spolužákem, co konkrétně program vypíše. Poté program spusť v Pythonu a zkontroluj, zda byla Tvá domněnka správná.</p>
          <p className="mt-4">Předchozí program se dá zapsat i takto, jen pomocí jediného cyklu:</p>
          {/* Schéma vnoření a odsazení přesně dle str. 5 PDF */}
          <div className="my-4 bg-slate-50 border border-slate-200 rounded-xl p-4 overflow-x-auto">
            <div className="flex items-start min-w-[540px]">
              <svg width="42" height="128" viewBox="0 0 42 128" className="shrink-0" aria-hidden="true">
                <defs>
                  <marker id="py17-arr10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b" />
                  </marker>
                </defs>
                <path d="M 28 124 C 6 105, 6 58, 38 56" fill="none" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#py17-arr10)" />
                <path d="M 28 124 C 18 112, 20 102, 38 98" fill="none" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#py17-arr10)" />
              </svg>
              <pre className="font-mono text-[13px] leading-[1.65] text-slate-800 m-0">
<span className="text-amber-700 font-semibold">for</span> i <span className="text-amber-700 font-semibold">in</span> <span className="text-purple-700">range</span>(14):{'\n'}
{'    '}<span className="text-amber-700 font-semibold">if</span> i &lt; 8:{'\n'}
{'        '}<span className="text-purple-700">print</span>(i, <span className="text-emerald-700">&apos;ještě spím&apos;</span>){'\n'}
{'    '}<span className="text-amber-700 font-semibold">else</span>:{'\n'}
{'        '}<span className="text-purple-700">print</span>(i, <span className="text-emerald-700">&apos;jsem ve škole&apos;</span>)
              </pre>
              <div className="flex items-center ml-3 mt-[22px]">
                <svg width="16" height="86" viewBox="0 0 16 86" className="shrink-0" aria-hidden="true">
                  <path d="M 2 2 C 9 2, 8 10, 8 20 L 8 34 C 8 40, 12 43, 14 43 C 12 43, 8 46, 8 52 L 8 66 C 8 76, 9 84, 2 84" fill="none" stroke="#1e293b" strokeWidth="1.5" />
                </svg>
                <span className="ml-2 text-sm text-slate-700 font-medium whitespace-nowrap">
                  tělo cyklu – je potřeba jej odsadit od kraje
                </span>
              </div>
            </div>
            <div className="pl-8 mt-1 text-sm text-slate-700 font-medium">
              tyto příkazy je potřeba odsadit od kraje ještě více
            </div>
          </div>
          <p>Tělo cyklu <code>for</code> obsahuje jeden <span className="text-blue-700 font-semibold">vnořený</span> příkaz větvení <code>if else</code>. Vyzkoušej, jak funguje tato verze.</p>
        </TaskCard>

        <TaskCard number="11" title="" taskId="11" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>for i in range(10):</code><br/><code>    if i &lt; 5:</code><br/><code>        print('Mám', i * 10, 'korun, jsem chudý')</code><br/><code>    else:</code><br/><code>        print('Mám', i * 10, 'korun, jsem bohatý')</code></p>}>
          <p>Vytvoř nový program <code>chudy_bohaty.py</code>. V něm podobně jako v předchozí úloze použij cyklus s vnořeným větvením a vypiš:</p>
          <div className="font-mono bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm whitespace-pre">
Mám 0 korun, jsem chudý<br/>
Mám 10 korun, jsem chudý<br/>
Mám 20 korun, jsem chudý<br/>
Mám 30 korun, jsem chudý<br/>
Mám 40 korun, jsem chudý<br/>
Mám 50 korun, jsem bohatý<br/>
Mám 60 korun, jsem bohatý<br/>
Mám 70 korun, jsem bohatý<br/>
Mám 80 korun, jsem bohatý<br/>
Mám 90 korun, jsem bohatý
          </div>
          <p className="mt-4 text-sm text-slate-600">Proměnná cyklu se mění od 0 do 9 a vypisuje se desetinásobek hodnoty této proměnné.</p>
        </TaskCard>

        <TaskCard number="12" title="" taskId="12" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>for n in range(11):</code><br/><code>    if n * n &lt; 5 * n:</code><br/><code>        print(n * n, 'je menší než', 5 * n)</code><br/><code>    else:</code><br/><code>        print(n * n, 'je větší nebo rovno', 5 * n)</code><br/><br/>Pro která n onen vztah platí? Odpověď: pro n = 1, 2, 3, 4.</p>}>
          <p>Víš, pro která čísla <code>n</code> platí, že <code>n²</code> je menší než <code>5 * n</code>? Napiš program <code>nasobky_peti.py</code>, který pro všechna čísla od 0 do 10 otestuje tento vztah a vypíše o tom patřičnou informaci, například:</p>
          <div className="font-mono bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm whitespace-pre">
...<br/>
16 je menší než 20<br/>
25 je větší nebo rovno 25<br/>
36 je větší nebo rovno 30<br/>
...
          </div>
          <p className="mt-4">Co tvůj program zjistil? Pro která <code>n</code> onen vztah platí?</p>
        </TaskCard>

        <TaskCard number="13" title="" taskId="13" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>import tkinter</code><br/><code>canvas = tkinter.Canvas()</code><br/><code>canvas.pack()</code><br/><br/><code>x = 20</code><br/><code>for i in range(15):</code><br/><code>    if i &lt; 8:</code><br/><code>        canvas.create_oval(x, 100, x + 20, 120, fill='red')</code><br/><code>    else:</code><br/><code>        canvas.create_oval(x, 100, x + 20, 120, fill='blue')</code><br/><code>    x = x + 20</code></p>}>
          <p>Vytvoř nový program <code>koralky_na_niti.py</code>, ve kterém pomocí jediného cyklu s vnořeným větvením nakresli 15 korálků jako na obrázku níže. Prvních 8 korálků bude červených a zbylých 7 modrých.</p>
          <CanvasPreview width={360} height={100} bgColor="#f0f0f0">
            {Array.from({ length: 15 }).map((_, i) => (
              <Oval key={i} x1={i * 20 + 30} y1={40} width={20} height={20} fill={i < 8 ? "red" : "blue"} />
            ))}
          </CanvasPreview>
        </TaskCard>

        <TaskCard number="14*" title="" taskId="14" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>import tkinter</code><br/><code>import random</code><br/><code>canvas = tkinter.Canvas()</code><br/><code>canvas.pack()</code><br/><br/><code>x = 20</code><br/><code>for i in range(15):</code><br/><code>    if i &lt; 8:</code><br/><code>        barva = random.choice(['red', 'yellow'])</code><br/><code>        canvas.create_oval(x, 100, x + 20, 120, fill=barva)</code><br/><code>    else:</code><br/><code>        barva = random.choice(['blue', 'green'])</code><br/><code>        canvas.create_oval(x, 100, x + 20, 120, fill=barva)</code><br/><code>    x = x + 20</code></p>}>
          <p>Uprav předchozí program tak, aby se prvních 8 korálků barvilo náhodně pomocí</p>
          <PythonSnippet code={`random.choice(['red', 'yellow'])`} />
          <p>a zbylých 7 pomocí</p>
          <PythonSnippet code={`random.choice(['blue', 'green'])`} />
          <p className="mt-4">Výsledek může vypadat například jako na následujícím obrázku:</p>
          <CanvasPreview width={360} height={100} bgColor="#f0f0f0">
            {(['yellow', 'red', 'red', 'red', 'red', 'yellow', 'yellow', 'yellow', 'blue', 'blue', 'green', 'green', 'green', 'blue', 'blue'] as const).map((color, i) => (
              <Oval
                key={i}
                x1={i * 20 + 30}
                y1={40}
                width={20}
                height={20}
                fill={color}
              />
            ))}
          </CanvasPreview>
        </TaskCard>

        <TaskCard number="15*" title="" taskId="15" showTeacher={teacherMode} teacherNote={<p>Řešení:<br/><code>import tkinter</code><br/><code>import random</code><br/><code>canvas = tkinter.Canvas()</code><br/><code>canvas.pack()</code><br/><br/><code>def koralek():</code><br/><code>    x = random.randint(10, 390)</code><br/><code>    y = random.randint(10, 290)</code><br/><code>    if x &lt; 200:</code><br/><code>        barva = random.choice(['red', 'yellow'])</code><br/><code>    else:</code><br/><code>        barva = random.choice(['blue', 'green'])</code><br/><code>    canvas.create_oval(x - 10, y - 10, x + 10, y + 10, fill=barva)</code><br/><br/><code>for i in range(100):</code><br/><code>    koralek()</code></p>}>
          <p>Vytvoř nový program <code>rozsypane_koralky.py</code> a v něm definuj podprogram <code>koralek</code>. V tomto podprogramu vygeneruj náhodné pozice <code>x</code>, <code>y</code> pro střed korálku. Program potom podle x-ové souřadnice nakreslí:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-slate-600">
            <li>červený nebo žlutý korálek, pokud je <code>x &lt; 200</code>;</li>
            <li>modrý nebo zelený korálek pro ostatní čísla.</li>
          </ul>
          <p className="mt-4">Využij kreslení korálků z předchozí úlohy.</p>
          <p>Když zavoláš podprogram <code>koralek</code> v cyklu stokrát, můžeš dostat například takovýto obrázek:</p>
          <CanvasPreview width={300} height={200} bgColor="#f0f0f0">
            {Array.from({ length: 100 }).map((_, i) => {
              const x = ((i * 73 + 29) % 276) + 12;
              const y = ((i * 47 + 19) % 176) + 12;
              const isLeft = x < 150;
              const fill = isLeft ? (i % 2 === 0 ? 'red' : 'yellow') : (i % 2 === 0 ? 'blue' : 'green');
              return (
                <Oval key={i} x1={x - 7} y1={y - 7} width={14} height={14} fill={fill} />
              );
            })}
          </CanvasPreview>
        </TaskCard>

      </div>
    </FsChapterShell>
  );
};

export default PythonBranchingChapter;
