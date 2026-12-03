'use client';
import React from 'react';
import { Circle, Code } from 'lucide-react';
import { FsChapterShell } from '@/components/specializovana/operacni-systemy/souborove-systemy/FsShared';
import { createTaskKit, useTeacherMode, TeacherPinBar, CanvasPreview, Rect } from '@/components/ui/TaskKit';
import { STORAGE_KEYS } from '@/lib/storageKeys';

const { TaskCard, PythonSnippet } = createTaskKit({
  tone: 'teal',
  layout: 'footer',
  storageKeyFor: (id) => STORAGE_KEYS.pythonTask('py14', id),
});

interface PythonOvalsChapterProps {
  onBack: () => void;
}

const Oval = ({
  x1,
  y1,
  width,
  height,
  fill = 'transparent',
  noBorder = false,
}: {
  x1: number;
  y1: number;
  width: number;
  height: number;
  fill?: string;
  noBorder?: boolean;
}) => (
  <div
    className={`absolute ${noBorder ? '' : 'border border-black'} rounded-[50%]`}
    style={{ left: x1, top: y1, width, height, backgroundColor: fill }}
  />
);

// Deterministické souřadnice 10 stromů pro náhled úlohy 8 (bez hydration mismatch)
const FOREST_TREES = [
  { x: 52, y: 112 },
  { x: 74, y: 120 },
  { x: 88, y: 108 },
  { x: 130, y: 118 },
  { x: 146, y: 102 },
  { x: 162, y: 110 },
  { x: 178, y: 124 },
  { x: 222, y: 106 },
  { x: 238, y: 118 },
  { x: 254, y: 126 },
];

// Deterministické elipsy pro náhled úlohy 11* (18×12 mřížka, 256 elips škálovaných do náhledu)
const ALIEN_ELLIPSES = Array.from({ length: 180 }, (_, i) => {
  const col = ((i * 7 + 3) % 18) + 1;
  const row = ((i * 11 + 5) % 12) + 1;
  const a = ((i * 13 + 7) % 14) + 3;
  const b = ((i * 17 + 11) % 14) + 3;
  return {
    cx: col * 16 - 4,
    cy: row * 15 - 2,
    w: a,
    h: b,
  };
});

const PythonOvalsChapter: React.FC<PythonOvalsChapterProps> = ({ onBack }) => {
  const teacher = useTeacherMode();
  const { teacherMode } = teacher;

  return (
    <FsChapterShell
      title="Elipsy a kruhy"
      subtitle="Programování v jazyce Python pro střední školy — Lekce 14"
      icon={<Circle className="w-8 h-8 text-teal-600" />}
      onBack={onBack}
      accentColor="teal"
      tabs={[{ id: 'lekce', label: 'Lekce 14', icon: Code }]}
    >
      <TeacherPinBar tone="teal" state={teacher} />

      <div className="space-y-6 max-w-4xl mx-auto pb-12">
        {/* ÚLOHA 1 */}
        <TaskCard
          number="1"
          title="Úloha 1"
          taskId="1"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Opakování akumulátoru z minulé lekce: <code>soucet = 0</code>, cyklus{' '}
              <code>for i in range(100): soucet = soucet + i</code> a nakonec <code>print(soucet)</code>. Výsledek je 4950.
            </p>
          }
        >
          <p>
            Napiš program <code>soucet_99.py</code>, který pomocí cyklu zjistí, jaký je součet čísel{' '}
            <code>0 + 1 + 2 + ... + 99</code>. Výsledek program vypíše pomocí příkazu <code>print</code>.
          </p>
        </TaskCard>

        {/* ÚLOHA 2 */}
        <TaskCard
          number="2"
          title="Úloha 2"
          taskId="2"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Úvod k příkazu <code>create_oval</code>. Žáci kód opíší, spustí a sledují výsledek.
            </p>
          }
        >
          <p>
            V jazyce Python kreslíme elipsy a kruhy příkazem <code>create_oval</code>. Vytvoř nový program{' '}
            <code>elipsa.py</code> a zapiš do něj následující kód:
          </p>
          <PythonSnippet
            code={`import tkinter\n\ncanvas = tkinter.Canvas()\ncanvas.pack()\n\ncanvas.create_oval(10, 10, 200, 150)`}
          />
          <p>Vyzkoušej, co program nakreslí.</p>
        </TaskCard>

        {/* ÚLOHA 3 */}
        <TaskCard
          number="3"
          title="Úloha 3"
          taskId="3"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Žáci zjistí, že elipsa je vždy vepsaná do pomyslného obdélníku určeného protilehlými vrcholy{' '}
              <code>[x1, y1]</code> a <code>[x2, y2]</code>.
            </p>
          }
        >
          <p>
            Přidej na konec programu příkaz pro kreslení obdélníku se stejnými čísly, jako jsou v příkazu{' '}
            <code>create_oval</code>. Jaká bude vzájemná pozice elipsy a obdélníku?
          </p>
          <p className="mt-3">
            Čísla, která píšeme do závorek v příkazech <code>canvas.create_oval</code> a{' '}
            <code>canvas.create_rectangle</code>, nazýváme <strong className="text-blue-700">parametry</strong>:
          </p>
          <PythonSnippet
            code={`canvas.create_rectangle(x1, y1, x2, y2)\ncanvas.create_oval(x1, y1, x2, y2)`}
          />
          <p className="mt-2">
            V příkazu <code>create_rectangle</code> určovaly dvojice <code>[x1, y1]</code>,{' '}
            <code>[x2, y2]</code> souřadnice protilehlých vrcholů kresleného obdélníku. V příkazu{' '}
            <code>create_oval</code> určují dvojice <code>[x1, y1]</code>, <code>[x2, y2]</code> souřadnice
            protilehlých vrcholů obdélníku, do kterého se vepíše elipsa. Obdélník se však nenakreslí.
          </p>
        </TaskCard>

        {/* ÚLOHA 4 */}
        <TaskCard
          number="4"
          title="Úloha 4"
          taskId="4"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Čtverce mají rozměry 40×40 (<code>170, 50, 210, 90</code>), 60×60 (<code>160, 90, 220, 150</code>) a
              80×80 (<code>150, 150, 230, 230</code>).
            </p>
          }
        >
          <p>
            Pomocí čtverců je možné nakreslit věž z kostek. Vytvoř nový program <code>vez.py</code> a napiš do
            něj kód, který ji nakreslí. Při kreslení využij souřadnice z následujícího obrázku:
          </p>
          <CanvasPreview width={300} height={240} className="border-none shadow-none bg-white">
            <Rect x1={130} y1={20} width={40} height={40} fill="transparent" />
            <div
              className="absolute font-mono text-[11px] text-slate-700"
              style={{ left: 130, top: 20, transform: 'translate(-108%, -50%)' }}
            >
              [170, 50]
            </div>

            <Rect x1={120} y1={60} width={60} height={60} fill="transparent" />
            <div
              className="absolute font-mono text-[11px] text-slate-700"
              style={{ left: 120, top: 60, transform: 'translate(-108%, -50%)' }}
            >
              [160, 90]
            </div>

            <Rect x1={110} y1={120} width={80} height={80} fill="transparent" />
            <div
              className="absolute font-mono text-[11px] text-slate-700"
              style={{ left: 110, top: 120, transform: 'translate(-108%, -50%)' }}
            >
              [150, 150]
            </div>
            <div
              className="absolute font-mono text-[11px] text-slate-700"
              style={{ left: 190, top: 200, transform: 'translate(8%, 10%)' }}
            >
              [230, 230]
            </div>
          </CanvasPreview>
        </TaskCard>

        {/* ÚLOHA 5 */}
        <TaskCard
          number="5"
          title="Úloha 5"
          taskId="5"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Kruh vznikne vepsáním elipsy do čtverce. V programu z úlohy 4 stačí přepsat{' '}
              <code>create_rectangle</code> na <code>create_oval</code>.
            </p>
          }
        >
          <p>
            Diskutuj se sousedem, jak nakreslit kruh. Potom změň předchozí program tak, aby se místo věže kreslil
            sněhulák.
          </p>
        </TaskCard>

        {/* ÚLOHA 6 */}
        <TaskCard
          number="6"
          title="Úloha 6"
          taskId="6"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Procvičení parametru <code>fill=&apos;barva&apos;</code> a vrstvení elips přes sebe.
            </p>
          }
        >
          <p>
            Napiš program <code>ufo.py</code>, který pomocí alespoň pěti elips nakreslí UFO. Rozměry i barvy zvol
            dle svého uvážení. Inspirovat se můžeš (ale nemusíš) na následujícím obrázku:
          </p>
          <CanvasPreview width={300} height={170} className="border-none shadow-none bg-white">
            <Oval x1={110} y1={20} width={80} height={100} fill="#9ca3af" />
            <Oval x1={40} y1={75} width={220} height={62} fill="#6b7280" />
            <Oval x1={74} y1={96} width={22} height={22} fill="#7dd3fc" />
            <Oval x1={139} y1={96} width={22} height={22} fill="#fde047" />
            <Oval x1={204} y1={96} width={22} height={22} fill="#22c55e" />
          </CanvasPreview>
          <p className="mt-2">
            Barevné elipsy se kreslí podobně jako barevné obdélníky pomocí parametru <code>fill</code>:
          </p>
          <PythonSnippet code={`canvas.create_oval(x1, y1, x2, y2, fill='barva')`} />
        </TaskCard>

        {/* ÚLOHA 7 */}
        <TaskCard
          number="7"
          title="Úloha 7"
          taskId="7"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Kmen: <code>canvas.create_rectangle(x-5, y, x+5, y+50, fill=&apos;brown&apos;)</code>. Koruna:{' '}
              <code>canvas.create_oval(x-30, y-100, x+30, y, fill=&apos;green&apos;)</code>.
            </p>
          }
        >
          <p>
            Vytvoř nový program <code>strom.py</code> a v něm podprogram <code>strom</code>, který do proměnných{' '}
            <code>x</code>, <code>y</code> přiřadí čísla <code>200</code>, <code>150</code> a pomocí elipsy a
            obdélníku nakreslí strom. Proměnné <code>x</code>, <code>y</code> představují souřadnice středu horní
            strany obdélníku (viz následující obrázek).
          </p>
          <CanvasPreview width={300} height={175} className="border-none shadow-none bg-white">
            <Rect x1={145} y1={110} width={10} height={50} fill="transparent" />
            <Oval x1={120} y1={10} width={60} height={100} fill="transparent" />
            <div
              className="absolute text-blue-600 text-base font-bold leading-none"
              style={{ left: 150, top: 110, transform: 'translate(-50%, -50%)' }}
            >
              ×
            </div>
            <div
              className="absolute text-blue-600 font-mono text-xs font-bold"
              style={{ left: 170, top: 102 }}
            >
              ← x, y
            </div>
          </CanvasPreview>
          <p className="mt-2">
            Při kreslení stromu použij proměnné <code>x</code>, <code>y</code> tak, aby bylo možné změnou jejich
            hodnot strom přemístit. Korunu stromu nakresli jako zelenou elipsu se šířkou 60 a výškou 100. Kmen
            bude představován hnědým obdélníkem, který bude široký 10 a vysoký 50. Pozor, mezi kmenem a korunou
            by neměla být mezera (viz obrázek níže).
          </p>
          <CanvasPreview width={300} height={175} className="border-none shadow-none bg-white">
            <Rect x1={145} y1={110} width={10} height={50} fill="#991b1b" />
            <Oval x1={120} y1={10} width={60} height={100} fill="#15803d" />
          </CanvasPreview>
        </TaskCard>

        {/* ÚLOHA 8 */}
        <TaskCard
          number="8"
          title="Úloha 8"
          taskId="8"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Uvnitř podprogramu <code>strom()</code> nahradí pevné hodnoty za{' '}
              <code>x = random.randint(...)</code>, <code>y = random.randint(...)</code> a podprogram zavolají v
              cyklu <code>for i in range(10): strom()</code>.
            </p>
          }
        >
          <p>
            Uprav předchozí program tak, aby se kreslil les. V podprogramu <code>strom</code> přiřaď do proměnných{' '}
            <code>x</code>, <code>y</code> náhodné souřadnice a zavolej tento podprogram desetkrát.
          </p>
          <CanvasPreview width={300} height={180} className="border border-slate-400 bg-slate-100">
            {FOREST_TREES.map((t, idx) => (
              <React.Fragment key={idx}>
                <Rect x1={t.x - 4} y1={t.y} width={8} height={36} fill="#991b1b" />
                <Oval x1={t.x - 20} y1={t.y - 68} width={40} height={68} fill="#15803d" />
              </React.Fragment>
            ))}
          </CanvasPreview>
        </TaskCard>

        {/* ÚLOHA 9 */}
        <TaskCard
          number="9"
          title="Úloha 9"
          taskId="9"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Střed <code>[200, 100]</code>: červený kruh <code>(200-45, 100-45, 200+45, 100+45)</code>, bílý kruh{' '}
              <code>(200-35, 100-35, 200+35, 100+35)</code>.
            </p>
          }
        >
          <p>
            Diskutuj se sousedem, jak nakreslit kruh, jestliže znáš jeho střed a poloměr. Potom vytvoř nový
            program <code>znacka.py</code>, který pomocí příkazu <code>canvas.create_oval</code> nakreslí dopravní
            značku <em>Zákaz vjezdu</em> (viz obrázek níže). Značka bude tvořena dvěma soustřednými kruhy, jejichž
            společný střed bude mít souřadnice <code>[200, 100]</code>. Velký červený kruh bude mít poloměr{' '}
            <code>45</code> a bílý kruh bude mít poloměr <code>35</code>.
          </p>
          <CanvasPreview width={300} height={150} className="border-none shadow-none bg-white">
            <Oval x1={150 - 45} y1={75 - 45} width={90} height={90} fill="red" />
            <Oval x1={150 - 35} y1={75 - 35} width={70} height={70} fill="white" />
          </CanvasPreview>
        </TaskCard>

        {/* ÚLOHA 10 */}
        <TaskCard
          number="10"
          title="Úloha 10"
          taskId="10"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              Do programu z úlohy 9 doplní dva příkazy <code>canvas.create_text</code> na souřadnicích kolem{' '}
              <code>x = 200</code> (např. <code>y = 92</code> pro PRŮJEZD a <code>y = 108</code> pro ZAKÁZÁN).
            </p>
          }
        >
          <p>
            Uprav předchozí program tak, aby nakreslil dopravní značku <em>Průjezd zakázán</em> (viz obrázek
            níže). Tato značka se od značky <em>Zákaz vjezdu</em> liší jen nápisem uvnitř bílého kruhu.
          </p>
          <CanvasPreview width={300} height={150} className="border-none shadow-none bg-white">
            <Oval x1={150 - 45} y1={75 - 45} width={90} height={90} fill="red" />
            <Oval x1={150 - 35} y1={75 - 35} width={70} height={70} fill="white" />
            <div
              className="absolute font-sans font-bold text-[10px] text-slate-900 flex flex-col items-center justify-center leading-tight"
              style={{ left: 150, top: 75, transform: 'translate(-50%, -50%)' }}
            >
              <span>PRŮJEZD</span>
              <span>ZAKÁZÁN</span>
            </div>
          </CanvasPreview>
        </TaskCard>

        {/* ÚLOHA 11* */}
        <TaskCard
          number="11*"
          title="Úloha 11*"
          taskId="11"
          showTeacher={teacherMode}
          teacherNote={
            <p>
              V cyklu <code>for i in range(256)</code>: <code>x = random.randint(1, 18) * 20</code>,{' '}
              <code>y = random.randint(1, 12) * 20</code>, <code>a = random.randint(1, 20)</code>,{' '}
              <code>b = random.randint(1, 20)</code>,{' '}
              <code>canvas.create_oval(x - a/2, y - b/2, x + a/2, y + b/2)</code>.
            </p>
          }
        >
          <p>Mimozemšťané nám poslali následující zprávu:</p>
          <CanvasPreview width={300} height={190} className="border border-slate-400 bg-slate-100">
            {ALIEN_ELLIPSES.map((el, i) => (
              <Oval
                key={i}
                x1={el.cx - el.w / 2}
                y1={el.cy - el.h / 2}
                width={el.w}
                height={el.h}
                fill="transparent"
              />
            ))}
          </CanvasPreview>
          <p className="mt-3">
            Zřejmě očekávají, že jim odpovíme podobně vypadající zprávou. Napiš program{' '}
            <code>ufo_zprava.py</code>, který takovou (byť náhodnou) zprávu vygeneruje.
          </p>
          <p className="mt-2">
            Zjistili jsme, že zpráva se skládá z 256 malých elips. Elipsy jsou kreslené do mřížky, která má 18
            sloupců a 12 řádků. Každé políčko mřížky má rozměry <code>20x20</code>. Elipsu nakreslíš tak, že:
          </p>
          <ul className="list-disc pl-6 space-y-1 mt-1">
            <li>
              vygeneruješ náhodná čísla pro pořadové číslo řádku a pořadové číslo sloupce, vynásobíš je 20 a to
              budou souřadnice středu elipsy,
            </li>
            <li>vygeneruješ náhodná čísla od 1 do 20 pro šířku a výšku malé elipsy,</li>
            <li>když znáš střed a velikost elipsy, tak ji nakreslíš.</li>
          </ul>
          <p className="mt-2">Toto zopakuješ 256krát.</p>
        </TaskCard>
      </div>
    </FsChapterShell>
  );
};

export default PythonOvalsChapter;
