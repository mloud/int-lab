'use client';

import React from 'react';
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  Box,
  ArrowRight,
  ArrowDown,
  AlertTriangle,
  Lock,
  FlaskConical,
  FolderLock,
  MousePointerClick,
  ScanSearch,
  Cpu,
  Fingerprint,
  Globe,
  Monitor,
  SearchCheck,
  CheckCircle2,
} from 'lucide-react';

export default function SandboxTheoryTab() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* =====================================================================
          ÚVOD: CO JE ANTIVIRUS A 3 OCHRANNÉ VRSTVY PŘI SPUŠTĚNÍ
          ===================================================================== */}
      <div className="p-5 sm:p-6 bg-indigo-50/90 rounded-3xl border-2 border-indigo-200/80 space-y-5">
        <div className="flex items-center gap-2 text-indigo-900 font-black text-xs uppercase tracking-wider">
          <Shield className="w-4 h-4 text-indigo-600" />
          Co je antivirus a kde stojí v ochraně Windows?
        </div>

        <p className="text-sm text-slate-700 leading-relaxed bg-white/90 p-4 rounded-2xl border border-indigo-200/80">
          <strong>Antivirus</strong> (ve Windows vestavěný <em>Microsoft Defender</em>) je ochranný program běžící trvale na pozadí s vysokými právy systému. Funguje jako <strong>celník mezi diskem a pamětí RAM</strong>: zkontroluje soubor ještě <strong>před spuštěním</strong> — a pokud ho pustí dál, <strong>hlídá jeho chování i za běhu</strong>.
        </p>

        {/* 3 ochranné vrstvy — stejný vizuální styl jako v kapitole Procesy & certifikáty */}
        <div className="space-y-3">
          <div className="text-[11px] font-black uppercase tracking-wider text-indigo-800 px-1">
            Tři ochranné vrstvy při spuštění souboru — teď se díváme pod lupou na 3. vrstvu:
          </div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
            {/* Vrstva 1 (zkrácená) */}
            <div className="lg:w-60 shrink-0 p-4 bg-gradient-to-br from-blue-50/80 to-white rounded-3xl border-2 border-blue-300/80 shadow-xs space-y-2 opacity-85">
              <div className="flex items-center justify-between gap-2">
                <span className="w-6 h-6 rounded-lg bg-blue-600 text-white font-black text-xs flex items-center justify-center">
                  1
                </span>
                <span className="text-[10px] font-black text-blue-800 bg-blue-100 px-2 py-0.5 rounded-full uppercase border border-blue-200">
                  Offline (CPU)
                </span>
              </div>
              <div className="font-black text-slate-800 flex items-center gap-1.5 text-xs">
                <Fingerprint className="w-4 h-4 text-blue-600 shrink-0" /> Integrita &amp; Podpis
              </div>
              <p className="text-slate-600 leading-relaxed text-[11px]">
                Kontrola digitálního podpisu a hashe (hlavně stažené soubory, ovladače, UAC).
              </p>
            </div>

            <div className="flex items-center justify-center shrink-0 self-center">
              <ArrowRight className="hidden lg:block w-5 h-5 text-indigo-400 stroke-[2.5]" />
              <ArrowDown className="block lg:hidden w-4 h-4 text-indigo-400 stroke-[2.5]" />
            </div>

            {/* Vrstva 2 (zkrácená) */}
            <div className="lg:w-60 shrink-0 p-4 bg-gradient-to-br from-indigo-50/80 to-white rounded-3xl border-2 border-indigo-300/80 shadow-xs space-y-2 opacity-85">
              <div className="flex items-center justify-between gap-2">
                <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-black text-xs flex items-center justify-center">
                  2
                </span>
                <span className="text-[10px] font-black text-indigo-800 bg-indigo-100 px-2 py-0.5 rounded-full uppercase border border-indigo-200">
                  Stažené (Cloud)
                </span>
              </div>
              <div className="font-black text-slate-800 flex items-center gap-1.5 text-xs">
                <ShieldAlert className="w-4 h-4 text-indigo-600 shrink-0" /> Prověrka reputace
              </div>
              <p className="text-slate-600 leading-relaxed text-[11px]">
                Dotaz do cloudu SmartScreen, zda program už znají ostatní uživatelé.
              </p>
            </div>

            <div className="flex items-center justify-center shrink-0 self-center">
              <ArrowRight className="hidden lg:block w-6 h-6 text-emerald-500 animate-pulse stroke-[2.5]" />
              <ArrowDown className="block lg:hidden w-5 h-5 text-emerald-500 animate-pulse stroke-[2.5]" />
            </div>

            {/* Vrstva 3 (ZVÝRAZNĚNÁ — Antivirový štít) */}
            <div className="flex-1 p-5 bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-3xl border-2 border-emerald-400 shadow-lg ring-4 ring-emerald-200/80 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="w-7 h-7 rounded-xl bg-white text-emerald-700 font-black text-xs flex items-center justify-center shadow-xs">
                  3
                </span>
                <span className="text-[10px] font-black text-emerald-950 bg-emerald-200 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Vždy (před i za běhu)
                </span>
              </div>
              <div className="font-black text-white flex items-center gap-2 text-base">
                <ShieldCheck className="w-5 h-5 text-emerald-200 shrink-0" /> Antivirový štít
              </div>
              <p className="text-emerald-50 leading-relaxed text-xs">
                Kontrola souboru <strong className="text-white">před načtením do RAM</strong> (vznik procesu s PID) + nepřetržitý dohled nad chováním <strong className="text-white">během běhu procesu</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          PILÍŘ 1 (SLOUČENÝ): OD KLIKNUTÍ NA .EXE PO BĚH V RAM + 3 TECHNIKY & KONTEXT
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-blue-600 text-white font-black flex items-center justify-center shrink-0">
            <ScanSearch className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              1. Jak antivirus pracuje
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Od kliknutí na <code>.exe</code> přes vstupní kontrolu a nahrání do RAM až po hlídání chování v kontextu
            </p>
          </div>
        </div>

        {/* Čistý vertikální krokový diagram od kliknutí po běh v RAM (max-w-xl mx-auto dle Pravidla 2) */}
        <div className="max-w-xl mx-auto p-5 bg-slate-50 rounded-3xl border-2 border-slate-200 space-y-2.5">
          {/* Start: Kliknutí */}
          <div className="p-3 rounded-2xl bg-slate-900 text-white text-xs font-black flex items-center justify-center gap-2 shadow-xs">
            <MousePointerClick className="w-4 h-4 text-cyan-300 shrink-0" />
            <span>Uživatel klikne na program.exe (soubor na disku)</span>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-4 h-4 text-blue-500 stroke-[2.5]" />
          </div>

          {/* KROK 1: Statická analýza */}
          <div className="p-4 rounded-2xl bg-blue-50/90 border-2 border-blue-300 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-black text-base text-blue-950">1. Statická analýza</span>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-200 text-blue-900">
                Před spuštěním
              </span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-700 leading-relaxed">
              <li>Porovná <strong>otisk (hash)</strong> a známé vzorce s databází virů (<em>signatury</em>).</li>
              <li><strong>Limit:</strong> Viry se drobně mění (stačí 1 bajt), aby získaly nový hash a databáze je nepoznala.</li>
            </ul>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-[10px] font-bold text-slate-500">Není v databázi známých virů</span>
            <ArrowDown className="w-4 h-4 text-amber-500 stroke-[2.5]" />
          </div>

          {/* KROK 2: Heuristika */}
          <div className="p-4 rounded-2xl bg-amber-50/90 border-2 border-amber-300 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-black text-base text-amber-950">2. Heuristika</span>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-200 text-amber-900">
                Stále před spuštěním
              </span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-700 leading-relaxed">
              <li>Hledá <strong>podezřelé znaky</strong> u neznámého souboru (chybějící podpis, zašifrovaný obsah, nebezpečné příkazy).</li>
              <li>Pošle popis souboru (hash, podpis, nalezené znaky) do <strong>cloudu antiviru</strong> k bleskovému ověření.</li>
              <li><strong>Hrozba v kroku 1 nebo 2?</strong> ➔ STOP &amp; Karanténa (soubor nejde do RAM).</li>
            </ul>
          </div>

          {/* Přechod do RAM */}
          <div className="flex flex-col items-center gap-1 py-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-600 text-white text-[11px] font-black uppercase tracking-wider shadow-xs">
              <Cpu className="w-3.5 h-3.5" /> Nahrání do RAM ➔ vzniká běžící proces (PID)
            </span>
            <ArrowDown className="w-5 h-5 text-rose-500 stroke-[2.5]" />
          </div>

          {/* KROK 3: Behaviorální analýza */}
          <div className="p-4 rounded-2xl bg-rose-50/90 border-2 border-rose-300 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-black text-base text-rose-950">3. Behaviorální analýza</span>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-rose-200 text-rose-900">
                Za běhu v RAM
              </span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-slate-700 leading-relaxed">
              <li>Sleduje <strong>skutečné chování procesu</strong> (zápis do registru po startu, hromadné šifrování souborů, mazání záloh).</li>
              <li>Vyhodnocuje souvislosti operací v čase (<strong>kontext</strong>).</li>
              <li><strong>Nebezpečné chování?</strong> ➔ Okamžité ukončení procesu (Kill PID) + Karanténa.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* =====================================================================
          PILÍŘ 2: KARANTÉNA, VÝJIMKY (EXCLUSIONS) A OCHRANA ANTIVIRU
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-rose-600 text-white font-black flex items-center justify-center shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              2. Práce s hrozbami: Karanténa a vyloučení
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Co se děje se zachyceným souborem a jak se útočníci snaží antivirus obejít
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-emerald-50/50 border-2 border-emerald-200 space-y-2">
            <div className="flex items-center gap-2 font-black text-base text-emerald-950">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              Karanténa ≠ smazání
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Zachycený soubor antivirus zamkne do zašifrované <strong>karantény</strong>, kde se nemůže spustit. Při <strong>falešném poplachu (False Positive)</strong> — např. vlastní program z programování — ho lze bezpečně obnovit.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-rose-50/60 border-2 border-rose-200 space-y-2">
            <div className="flex items-center gap-2 font-black text-base text-rose-950">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
              Past: Vyloučení (Exclusions)
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Častý trik útočníků a pochybných návodů z internetu: <em>„Před spuštěním přidej složku Stažené soubory do vyloučení antiviru.“</em> Jakmile složku přidáš do vyloučení, je nad ní antivirus <strong>úplně slepý</strong>!
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2">
            <div className="flex items-center gap-2 font-black text-base text-slate-900">
              <Lock className="w-5 h-5 text-indigo-600 shrink-0" />
              Ochrana před falšováním (Tamper Protection)
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>„Sebeobrana antiviru“</strong> — brání tomu, aby jakýkoliv program nebo skript na pozadí potichu vypnul ochranu (přes registr či příkazový řádek). Změnit nastavení smí jen člověk ručním kliknutím v <em>Zabezpečení Windows</em> s potvrzením UAC.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2">
            <div className="flex items-center gap-2 font-black text-base text-slate-900">
              <FolderLock className="w-5 h-5 text-cyan-600 shrink-0" />
              Řízený přístup ke složkám (Anti-Ransomware)
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Zamkne vybrané složky (<code>Dokumenty</code>, <code>Obrázky</code>, <code>Plocha</code>) proti změnám — upravovat nebo mazat v nich smí jen <strong>povolené programy</strong> (např. Word). Neznámý program nebo ransomware tak data nedokáže zašifrovat.
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================================
          PILÍŘ 3: TYPY ANTIVIROVÝCH KONTROL
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-cyan-600 text-white font-black flex items-center justify-center shrink-0">
            <SearchCheck className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              3. Typy antivirových kontrol
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Jakou kontrolu v Zabezpečení Windows vybrat podle situace
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-1.5">
            <div className="font-black text-base text-slate-900">Rychlá kontrola</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Projde jen kritická místa (RAM, běžící procesy, položky po startu, systémové složky). Trvá pár desítek sekund, ale <strong>neprochází celý disk</strong>.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-1.5">
            <div className="font-black text-base text-slate-900">Úplná kontrola</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Zkontroluje úplně všechny soubory a archivy na všech discích i běžící programy. Nejdůkladnější, ale trvá desítky minut až přes hodinu.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-1.5">
            <div className="font-black text-base text-slate-900">Vlastní kontrola</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Prověří jen ručně vybranou složku, soubor nebo připojenou USB flashku (totéž jako pravý klik ➔ <em>Prohledat pomocí programu Microsoft Defender</em>).
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-amber-50/70 border-2 border-amber-200 space-y-1.5">
            <div className="font-black text-base text-amber-950">Skenování offline (proti rootkitům)</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Restartuje PC do čistého záchranného prostředí <strong>ještě před spuštěním Windows</strong>. Odolný malware v tu chvíli neběží, nemůže se maskovat a lze ho bezpečně odstranit.
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================================
          PILÍŘ 4: IZOLOVANÉ TESTOVACÍ PROSTŘEDÍ (SANDBOX)
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-indigo-600 text-white font-black flex items-center justify-center shrink-0">
            <Box className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              4. Izolované testovací prostředí (Sandbox)
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Bezpečné „pískoviště“ pro otestování podezřelých souborů a odkazů mimo ostrý počítač
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          <strong>K čemu Sandbox slouží?</strong> Pokud si nejsi jistý neznámým programem, přílohou nebo odkazem, <strong>nikdy je neotevírej přímo na svém počítači</strong>. Otevřeš je v odděleném prostoru (Sandboxu), odkud se případný malware nedostane k tvým datům — a po zavření se celé prostředí beze stopy vymaže.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Rámeček 1: Sandbox ve Windows */}
          <div className="p-5 rounded-2xl bg-indigo-50/60 border-2 border-indigo-200 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-black text-base text-indigo-950">
                <Monitor className="w-5 h-5 text-indigo-600 shrink-0" />
                Sandbox ve Windows
              </span>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200">
                Windows 11 Pro
              </span>
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 leading-relaxed">
              <li>Vestavěný jednorázový systém Windows — naběhne za ~10 sekund přímo na tvém PC.</li>
              <li><strong>K čemu je:</strong> bezpečné otevření podezřelého <code>.exe</code>, PDF či webu; po zavření okna se vše <strong>100 % smaže</strong>.</li>
              <li><strong>Pozor:</strong> v edici Windows 11 Home chybí a ve výchozím stavu má přístup do sítě.</li>
            </ul>
          </div>

          {/* Rámeček 2: Online Sandbox */}
          <div className="p-5 rounded-2xl bg-cyan-50/60 border-2 border-cyan-200 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-black text-base text-cyan-950">
                <Globe className="w-5 h-5 text-cyan-600 shrink-0" />
                Online Sandbox
              </span>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200">
                Home i Pro (web)
              </span>
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 leading-relaxed">
              <li>Webový nástroj v prohlížeči (např. <strong>VirusTotal</strong>, <strong>ANY.RUN</strong>) — bez instalace na jakémkoliv PC.</li>
              <li><strong>K čemu je:</strong> prověří soubor nebo jeho hash desítkami antivirů najednou a ukáže chování souboru na cizím serveru.</li>
              <li><strong>Pozor:</strong> nikdy tam nenahrávej soukromé nebo citlivé firemní dokumenty!</li>
            </ul>
          </div>
        </div>
      </div>

      {/* =====================================================================
          PILÍŘ 4: BEZPEČNÝ TEST ANTIVIRU — STANDARD EICAR
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-emerald-600 text-white font-black flex items-center justify-center shrink-0">
            <FlaskConical className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              5. Bezpečný test antiviru: Mezinárodní standard EICAR
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Jak vyzkoušet funkčnost antiviru a karantény bez skutečného viru
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          Funkčnost antiviru nikdy netestujeme skutečným virem. Existuje mezinárodní testovací soubor <strong>EICAR</strong> — obyčejný text dlouhý přesně <strong>68 znaků</strong>. Nedokáže nic poškodit, ale všichni výrobci antivirů na světě zařadili jeho <strong>vzorec (signaturu)</strong> do svých databází jako cvičnou hrozbu <code>EICAR_Test_File</code>.
        </p>

        <div className="p-3.5 bg-emerald-50/70 rounded-2xl border border-emerald-200 text-xs text-emerald-950 leading-relaxed">
          💡 <strong>Propojení se žurnálem událostí:</strong> Zásah Defenderu se zapíše i do Prohlížeče událostí (<code>Windows Defender ➔ Operational</code>, <strong>Event ID 1116</strong> = detekce a <strong>1117</strong> = karanténa). Vyzkoušíme si to v <em>Praktickém listu</em>!
        </div>
      </div>

      {/* =====================================================================
          PILÍŘ 6: TŘI PRAVIDLA ANTIVIRU V PRAXI
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-slate-800 text-white font-black flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              6. Tři pravidla antiviru v praxi
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Co si odnést pro běžný provoz i správu počítačů
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-1.5">
            <div className="font-black text-base text-slate-900">Stačí Microsoft Defender?</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pro studenty a domácí PC <strong>ano</strong> (špičková detekce, bez reklam a zpomalování). Placené nástroje (<strong>EDR</strong>) nasazují hlavně firmy kvůli centrální správě stovek PC.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-1.5">
            <div className="font-black text-base text-slate-900">Nikdy dva antiviry najednou</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Dva aktivní štíty v jádru systému (Ring 0) se navzájem blokují, brzdí počítač a mohou způsobit pády. Proto Windows při instalaci jiného antiviru Defender automaticky uspí.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-1.5">
            <div className="font-black text-base text-slate-900">Žádný AV není 100 %</div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Úplně nový virus (<strong>Zero-day</strong>) ještě nemá signaturu v databázi. Základem obrany zůstávají aktualizace OS, opatrnost u UAC a pravidelné <strong>zálohy dat</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
