'use client';

import React from 'react';
import { Monitor, Cpu, Sliders, Keyboard, ShieldAlert, LayoutGrid } from 'lucide-react';
import GuiDesktopAnnotatedDiagram from './GuiDesktopAnnotatedDiagram';

export default function GuiEnvironmentTheoryTab() {
  const cplApplets = [
    {
      cmd: 'ncpa.cpl',
      name: 'Síťová připojení',
      desc: 'Přehled adaptérů (Ethernet, Wi-Fi), nastavení statické IPv4 a DNS.',
    },
    {
      cmd: 'sysdm.cpl',
      name: 'Vlastnosti systému',
      desc: 'Název počítače, pracovní skupina/doména, proměnné prostředí a virtuální paměť.',
    },
    {
      cmd: 'appwiz.cpl',
      name: 'Programy a funkce',
      desc: 'Klasický přehled nainstalovaných aplikací a jejich odinstalace.',
    },
    {
      cmd: 'mmsys.cpl',
      name: 'Zvuk',
      desc: 'Podrobné nastavení vstupních a výstupních zvukových zařízení.',
    },
    {
      cmd: 'control',
      name: 'Ovládací panely',
      desc: 'Otevře celé klasické rozhraní Ovládacích panelů.',
    },
  ];

  const shortcuts = [
    { keys: 'Ctrl + Shift + Esc', desc: 'Okamžité otevření Správce úloh (záchrana zamrzlého GUI).' },
    { keys: 'Win + X', desc: 'Menu správce (Správce zařízení, Správa disků, Terminál, Systém).' },
    { keys: 'Win + R', desc: 'Dialog Spustit (rychlé volání .cpl appletů, cmd, %appdata%).' },
    { keys: 'Win + I', desc: 'Otevření moderního Nastavení Windows 11.' },
    { keys: 'Win + šipky', desc: 'Přichycení oken (Snap Layouts) na poloviny a čtvrtiny.' },
    { keys: 'Win + Ctrl + D / ← / →', desc: 'Vytvoření a přepínání virtuálních ploch.' },
    { keys: 'Win + V', desc: 'Historie schránky (vkládání dříve zkopírovaných položek).' },
    { keys: 'Win + Shift + S', desc: 'Nástroj Výstřižky (rychlý snímek části obrazovky).' },
    { keys: 'Win + L', desc: 'Okamžité zamknutí obrazovky (základní bezpečnostní návyk!).' },
    { keys: 'Win + D', desc: 'Okamžité zobrazení plochy / návrat oken.' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* BLOK 1: UKÁZKA PLOCHY WINDOWS 11 S POPSANÝMI ČÁSTMI */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
          <span className="w-3 h-7 rounded-full bg-sky-600" />
          1. Hlavní části plochy Windows 11
        </h2>

        <p className="text-sm text-slate-600 leading-relaxed">
          Než se podíváme pod kapotu, pojďme si přesně pojmenovat všechny hlavní části grafického
          rozhraní (<strong>GUI — Graphical User Interface</strong>), se kterými se ve Windows 11
          setkáváš každý den. V další záložce <em>Simulátor plochy Win 11</em> si každou z nich
          budeš moci interaktivně proklikat.
        </p>

        <GuiDesktopAnnotatedDiagram />
      </section>

      {/* BLOK 2: POD KAPOTOU — EXPLORER.EXE A DWM.EXE */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
          <span className="w-3 h-7 rounded-full bg-indigo-600" />
          2. Pod kapotou rozhraní: explorer.exe a dwm.exe
        </h2>

        <p className="text-sm text-slate-600 leading-relaxed">
          Vše, co na monitoru výše vidíš — tapeta, ikony, hlavní panel i jednotlivá okna — není
          součástí jádra OS, ale běží jako běžné <strong>procesy v uživatelském prostoru (User Space)</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 bg-indigo-50/70 rounded-3xl border-2 border-indigo-200 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
                <Monitor className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-black text-indigo-950 tracking-tight">explorer.exe</h3>
                <span className="text-xs font-bold text-indigo-600">Průzkumník Windows (Shell)</span>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Zajišťuje uživatelskou skořápku: vykresluje <strong>plochu, ikony, hlavní panel, nabídku Start</strong> a okna složek. Pokud zamrzne, ostatní otevřené programy (např. prohlížeč nebo Poznámkový blok) dál běží v RAM.
            </p>
          </div>

          <div className="p-5 bg-purple-50/70 rounded-3xl border-2 border-purple-200 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-sm">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-black text-purple-950 tracking-tight">dwm.exe</h3>
                <span className="text-xs font-bold text-purple-600">Desktop Window Manager</span>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Kompozitor oken — využívá grafickou kartu (GPU) ke skládání všech oken na monitor. Stará se o <strong>zaoblené rohy, stíny, průhlednost, plynulé animace a živé náhledy</strong> na hlavním panelu.
            </p>
          </div>
        </div>
      </section>

      {/* BLOK 3: ADMINISTRACE A KONFIGURACE OS */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
          <span className="w-3 h-7 rounded-full bg-purple-600" />
          3. Administrace a konfigurace OS: Dvě tváře Windows 11
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 bg-slate-50 rounded-3xl border-2 border-slate-200 space-y-2.5">
            <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Sliders className="w-5 h-5 text-indigo-600" />
              Moderní Nastavení
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Přehledné rozhraní určené pro běžnou každodenní správu: rozlišení displeje, Wi-Fi a Bluetooth, aktualizace Windows Update, účty a přizpůsobení vzhledu.
            </p>
            <div className="pt-1 text-xs text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2 leading-relaxed">
              <strong>Jak spustit:</strong> klávesová zkratka{' '}
              <code className="px-1.5 py-0.5 bg-indigo-50 text-indigo-800 rounded font-bold">
                Win + I
              </code>{' '}
              nebo <em>Start ➔ Nastavení</em>.
            </div>
          </div>

          <div className="p-5 bg-slate-50 rounded-3xl border-2 border-slate-200 space-y-2.5">
            <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-purple-600" />
              Klasické Ovládací panely
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Hlubší „inženýrské“ nástroje, které správce potřebuje při diagnostice sítí, proměnných prostředí, pokročilého napájení nebo správy odkládacího souboru.
            </p>
            <div className="pt-1 text-xs text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2 leading-relaxed">
              <strong>Jak spustit:</strong> stiskni{' '}
              <code className="px-1.5 py-0.5 bg-purple-50 text-purple-800 rounded font-bold">
                Win + R
              </code>
              , napiš{' '}
              <code className="px-1.5 py-0.5 bg-purple-50 text-purple-800 rounded font-bold">
                control
              </code>{' '}
              a potvrď Enterem (nebo stiskni <code>Win</code> a napiš <em>Ovládací panely</em>).
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl border-2 border-slate-200 overflow-hidden">
          <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200">
            <h3 className="text-xl font-black text-slate-800 tracking-tight">
              Rychlé .cpl applety přes dialog Spustit (Win + R)
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {cplApplets.map((item) => (
              <div
                key={item.cmd}
                className="px-5 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
              >
                <code className="px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-800 font-mono text-xs font-bold w-fit shrink-0">
                  {item.cmd}
                </code>
                <span className="text-sm font-bold text-slate-800 sm:w-44 shrink-0">
                  {item.name}
                </span>
                <span className="text-sm text-slate-600 leading-relaxed">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOK 4: ERGONOMIE A ZKRATKY */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
          <span className="w-3 h-7 rounded-full bg-emerald-600" />
          4. Ergonomie a klíčové zkratky správce
        </h2>

        <p className="text-sm text-slate-600 leading-relaxed">
          Rozdíl mezi běžným uživatelem a IT správcem je v rychlosti ovládání. Pomocí{' '}
          <strong>Snap Layouts</strong> (přichycování oken), <strong>virtuálních ploch</strong> a
          desatera klávesových zkratek ušetříš při správě systému stovky zbytečných kliknutí.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {shortcuts.map((s) => (
            <div
              key={s.keys}
              className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3"
            >
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-slate-300 shadow-2xs text-xs font-mono font-bold text-slate-800 shrink-0">
                <Keyboard className="w-3.5 h-3.5 text-emerald-600" />
                <span>{s.keys}</span>
              </div>
              <span className="text-sm text-slate-600 leading-relaxed">{s.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* POZNÁMKA NA ZÁVĚR */}
      <section className="p-5 bg-rose-50/80 rounded-3xl border-2 border-rose-200 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="text-[11px] font-black uppercase tracking-wider text-rose-600">
            Poznámka z praxe
          </div>
          <h3 className="text-xl font-black text-rose-900 tracking-tight">
            Záchrana zamrzlého rozhraní bez restartu PC
          </h3>
          <p className="text-sm text-rose-900/80 leading-relaxed">
            Když přestane reagovat hlavní panel nebo nabídka Start, <strong>nevypínej počítač natvrdo</strong>! Stiskni{' '}
            <code className="px-1.5 py-0.5 bg-white rounded border border-rose-200 font-bold">
              Ctrl + Shift + Esc
            </code>{' '}
            (Správce úloh) ➔ najdi <strong>Průzkumník Windows</strong> ➔ klikni na <strong>Restartovat</strong> (nebo při úplném zmizení lišty zvol <em>Spustit novou úlohu</em> ➔ napiš <code>explorer.exe</code>).
          </p>
        </div>
      </section>
    </div>
  );
}
