'use client';

import React from 'react';
import { 
  Sparkles, 
  Shield, 
  Zap, 
  Cpu, 
  Layers, 
  Activity, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Key, 
  Fingerprint, 
  Terminal,
  Search,
  ShieldCheck,
  FileCheck,
  Network,
  FileCode,
  Bug,
  ShieldAlert,
  ArrowRight,
  ArrowDown
} from 'lucide-react';

export default function ProcessTheoryTab() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* 1. NAVÁZÁNÍ NA 1. ROČNÍK (Mentální most z OSS 1) */}
      <div className="p-5 sm:p-6 bg-blue-50/90 rounded-3xl border-2 border-blue-200/80 space-y-2">
        <div className="flex items-center gap-2 text-blue-900 font-black text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-blue-600" />
          Navázání na 1. ročník (Co už známe z OSS 1)
        </div>
        <p className="text-sm text-blue-950 leading-relaxed font-medium">
          V 1. ročníku jsme zjistili, že <strong>program na disku</strong> je pasivní soubor bajtů. 
          Teprve po zavedení do <strong>paměti RAM</strong> a přidělení číselného identifikátoru <strong>PID</strong> 
          vznikne živý <strong>proces</strong>, jehož instrukce vykonává CPU. V bezpečnosti ale řešíme novou otázku: 
          <em> Jak systém pozná, zda je program bezpečný, ještě než ho vůbec pustí do procesoru?</em>
        </p>
      </div>

      {/* =========================================================================
          PILÍŘ 1: CO SE STANE PŘI DVOJKLIKU NA .EXE? (3 ÚROVNĚ KONTROLY)
          ========================================================================= */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-indigo-600 text-white font-black flex items-center justify-center shrink-0 shadow-sm">
            <Zap className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              1. Třífázový filtr: Co dělá Windows při spuštění .exe souboru?
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Operační systém nepustí cizí kód do procesoru okamžitě – provede bleskový řetězec prověrek
            </p>
          </div>
        </div>

        {/* Sekvenční proud 3 fází se spojovacími šipkami */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 relative">
          
          {/* Fáze 1 */}
          <div className="flex-1 p-5 bg-gradient-to-br from-blue-50/80 to-white rounded-3xl border-2 border-blue-400 shadow-md space-y-3 relative">
            <div className="flex items-center justify-between">
              <span className="w-7 h-7 rounded-xl bg-blue-600 text-white font-black text-xs flex items-center justify-center shadow-sm">
                1
              </span>
              <span className="text-[10px] font-black text-blue-800 bg-blue-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-blue-200">
                100% offline (CPU)
              </span>
            </div>
            <div>
              <div className="font-black text-slate-900 flex items-center gap-2 text-sm">
                <Fingerprint className="w-4 h-4 text-blue-600" /> Integrita &amp; Digitální podpis
              </div>
              <p className="text-slate-600 leading-relaxed text-xs mt-1.5">
                Procesor spočítá <strong>hash (otisk)</strong> souboru a porovná ho s hashem v digitálním podpisu. 
                Pokud byl kód změněn (např. virem), hash nesouhlasí a systém soubor <strong>okamžitě zablokuje</strong>.
              </p>
            </div>
            <div className="text-[10px] text-blue-700 font-bold bg-blue-100/60 p-2 rounded-xl border border-blue-200/60">
              ✓ Podpis platí ➔ postup do Fáze 2
            </div>
          </div>

          {/* Šipka 1 -> 2 */}
          <div className="flex items-center justify-center text-slate-400 shrink-0 self-center">
            <ArrowRight className="hidden lg:block w-6 h-6 text-indigo-400 animate-pulse stroke-[2.5]" />
            <ArrowDown className="block lg:hidden w-5 h-5 text-indigo-400 animate-pulse stroke-[2.5]" />
          </div>

          {/* Fáze 2 */}
          <div className="flex-1 p-5 bg-gradient-to-br from-indigo-50/80 to-white rounded-3xl border-2 border-indigo-400 shadow-md space-y-3 relative">
            <div className="flex items-center justify-between">
              <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center shadow-sm">
                2
              </span>
              <span className="text-[10px] font-black text-indigo-800 bg-indigo-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-indigo-200">
                Online (Cloud)
              </span>
            </div>
            <div>
              <div className="font-black text-slate-900 flex items-center gap-2 text-sm">
                <ShieldAlert className="w-4 h-4 text-indigo-600" /> Prověrka reputace
              </div>
              <p className="text-slate-600 leading-relaxed text-xs mt-1.5">
                Systém se zeptá cloudové databáze (SmartScreen / Smart App Control): 
                <em> Známe tento program? Běží na milionech PC, nebo vznikl před minutou?</em>
              </p>
            </div>
            <div className="text-[10px] text-indigo-700 font-bold bg-indigo-100/60 p-2 rounded-xl border border-indigo-200/60">
              ✓ Reputace v pořádku ➔ postup do Fáze 3
            </div>
          </div>

          {/* Šipka 2 -> 3 */}
          <div className="flex items-center justify-center text-slate-400 shrink-0 self-center">
            <ArrowRight className="hidden lg:block w-6 h-6 text-emerald-400 animate-pulse stroke-[2.5]" />
            <ArrowDown className="block lg:hidden w-5 h-5 text-emerald-400 animate-pulse stroke-[2.5]" />
          </div>

          {/* Fáze 3 */}
          <div className="flex-1 p-5 bg-gradient-to-br from-emerald-50/80 to-white rounded-3xl border-2 border-emerald-400 shadow-md space-y-3 relative">
            <div className="flex items-center justify-between">
              <span className="w-7 h-7 rounded-xl bg-emerald-600 text-white font-black text-xs flex items-center justify-center shadow-sm">
                3
              </span>
              <span className="text-[10px] font-black text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-emerald-200">
                Před spuštěním
              </span>
            </div>
            <div>
              <div className="font-black text-slate-900 flex items-center gap-2 text-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Antivirový štít
              </div>
              <p className="text-slate-600 leading-relaxed text-xs mt-1.5">
                Antivirus zkontroluje, zda soubor neobsahuje známý vir. Pokud je čistý, systém nahraje program do paměti RAM, přidělí mu identifikační číslo <strong>PID</strong> a procesor začne vykonávat jeho instrukce.
              </p>
            </div>
            <div className="text-[10px] text-emerald-700 font-bold bg-emerald-100/60 p-2 rounded-xl border border-emerald-200/60">
              🚀 V paměti RAM vzniká běžící proces
            </div>
          </div>

        </div>
      </div>

      {/* =========================================================================
          PILÍŘ 2: HASH, CERTIFIKÁT A DIGITÁLNÍ PODPIS (3 ČISTÉ POJMY)
          ========================================================================= */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 font-black flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              2. Hash, certifikát a digitální podpis programu
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Tři jasně oddělené pojmy, díky kterým systém ví, kdo program vytvořil a že ho nikdo nezměnil
            </p>
          </div>
        </div>

        {/* Vizuální rovnice: Hash + Certifikát = Digitální podpis */}
        <div className="p-4 bg-indigo-50/80 rounded-2xl border-2 border-indigo-200 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-black text-indigo-950">
          <span className="px-3 py-1.5 bg-white rounded-xl border border-indigo-200 shadow-xs">
            1. Hash <span className="font-medium text-slate-500">(otisk prstu = nezměněno)</span>
          </span>
          <span className="text-indigo-500 text-base">+</span>
          <span className="px-3 py-1.5 bg-white rounded-xl border border-indigo-200 shadow-xs">
            2. Certifikát <span className="font-medium text-slate-500">(občanka = kdo to napsal)</span>
          </span>
          <span className="text-indigo-500 text-base">=</span>
          <span className="px-3 py-1.5 bg-indigo-600 text-white rounded-xl shadow-xs">
            3. Digitální podpis <span className="font-medium text-indigo-100">(zapečetěný .exe)</span>
          </span>
        </div>

        {/* 3 vizuální karty pojmů s minimem textu */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* 1. Hash */}
          <div className="p-4 bg-slate-50 rounded-2xl border-2 border-slate-200 flex flex-col justify-between gap-3">
            <div className="flex items-center gap-2 text-slate-900 font-black text-xs">
              <Fingerprint className="w-4 h-4 text-blue-600 shrink-0" /> 1. Hash (otisk souboru)
            </div>

            {/* Vizuální schéma: [.exe] -> [hash] */}
            <div className="flex items-center justify-center gap-2 py-3 px-2 bg-white rounded-xl border border-slate-200">
              <div className="px-2.5 py-2 bg-slate-100 border-2 border-slate-400 rounded-lg text-center">
                <FileCode className="w-4 h-4 text-slate-700 mx-auto mb-0.5" />
                <div className="font-mono font-bold text-[10px] text-slate-800">app.exe</div>
              </div>
              <div className="flex flex-col items-center shrink-0">
                <span className="text-[9px] font-black text-blue-600 uppercase">SHA-256</span>
                <ArrowRight className="w-4 h-4 text-blue-600" />
              </div>
              <div className="px-2.5 py-2 bg-blue-50 border-2 border-blue-400 rounded-lg font-mono text-[10px] font-black text-blue-900 text-center">
                <div>9f86d081</div>
                <div className="text-blue-600">...a4c2e7</div>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed text-[11px]">
              Otisk obsahu souboru. Změna 1 bitu změní celé číslo (<strong>lavinový efekt</strong>). Neříká, <em>kdo</em> soubor vytvořil.
            </p>
          </div>

          {/* 2. Certifikát */}
          <div className="p-4 bg-blue-50/60 rounded-2xl border-2 border-blue-200 flex flex-col justify-between gap-3">
            <div className="flex items-center gap-2 text-blue-950 font-black text-xs">
              <FileCheck className="w-4 h-4 text-blue-600 shrink-0" /> 2. Digitální certifikát
            </div>

            {/* Vizuální rámeček certifikátu ("občanka") */}
            <div className="p-2.5 bg-white rounded-xl border-2 border-blue-400 shadow-xs space-y-1 font-mono text-[10px]">
              <div className="flex items-center justify-between border-b border-blue-100 pb-1 font-sans font-black text-[9px] uppercase tracking-wider text-blue-700">
                <span>CERTIFIKÁT (CA)</span>
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              </div>
              <div className="text-slate-700"><strong>Autor:</strong> Microsoft Corp.</div>
              <div className="text-slate-700"><strong>Vydal:</strong> DigiCert CA</div>
              <div className="text-slate-700"><strong>Platí:</strong> 2025 – 2028</div>
              <div className="text-slate-500 truncate"><strong>Veř. klíč:</strong> 30820122...</div>
            </div>

            <p className="text-rose-800 leading-relaxed text-[11px] bg-rose-50/80 px-2.5 py-1.5 rounded-xl border border-rose-200">
              <strong>Chybí certifikát?</strong> Neznámý autor ➔ varování nebo blokace OS.
            </p>
          </div>

          {/* 3. Digitální podpis */}
          <div className="p-4 bg-indigo-50/60 rounded-2xl border-2 border-indigo-200 flex flex-col justify-between gap-3">
            <div className="flex items-center gap-2 text-indigo-950 font-black text-xs">
              <Key className="w-4 h-4 text-indigo-600 shrink-0" /> 3. Digitální podpis
            </div>

            {/* Vizuální rámeček podepsaného .exe souboru */}
            <div className="bg-white rounded-xl border-2 border-indigo-500 overflow-hidden shadow-xs">
              <div className="px-2.5 py-1 bg-indigo-600 text-white font-mono font-bold text-[10px] flex items-center justify-between">
                <span>app.exe</span>
                <span className="text-[9px] font-sans uppercase bg-white/20 px-1.5 rounded">Podepsáno</span>
              </div>
              <div className="p-2 space-y-1.5">
                <div className="px-2 py-1.5 bg-slate-100 border border-slate-300 rounded-lg text-center font-mono text-[10px] font-bold text-slate-700">
                  Kód programu (instrukce)
                </div>
                <div className="px-2 py-1.5 bg-indigo-50 border border-indigo-300 rounded-lg text-center text-[10px] font-bold text-indigo-900">
                  🔒 Zamčený Hash + Certifikát
                </div>
              </div>
            </div>

            <p className="text-indigo-950 leading-relaxed text-[11px]">
              Spojuje hash a certifikát do souboru — potvrzuje <strong>autora</strong> i <strong>neporušenost</strong>.
            </p>
          </div>
        </div>

        {/* Srovnání: Originál vs Napadený program */}
        <div className="space-y-3">
          <div className="text-xs font-black uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            Co se stane, když se do podepsaného programu pokusí proniknout virus?
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
            {/* Originál */}
            <div className="p-4 rounded-2xl border-2 border-emerald-400 bg-emerald-50/40 space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-emerald-200">
                <span className="font-bold text-slate-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Originální program
                </span>
                <span className="text-[10px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300">
                  Hash sedí + platný certifikát ✓
                </span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Windows spočítá hash souboru a zjistí, že přesně souhlasí s hashem v digitálním podpisu. Certifikát patří ověřenému vydavateli ➔ <strong>program se spustí</strong>.
              </p>
            </div>

            {/* Napadený program */}
            <div className="p-4 rounded-2xl border-2 border-rose-400 bg-rose-50/40 space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-rose-200">
                <span className="font-bold text-slate-900 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-rose-600" /> Program napadený virem / poškozený
                </span>
                <span className="text-[10px] font-black text-rose-800 bg-rose-100 px-2 py-0.5 rounded-full border border-rose-300">
                  Nesoulad hashe ✗
                </span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Virus připsal do souboru škodlivý kód (nebo se soubor poškodil), takže se změnil jeho hash. Vypočtený hash už <strong>nesouhlasí s hashem v digitálním podpisu</strong> a nový podpis útočník bez tajného klíče autora nevytvoří ➔ <strong>Windows program zablokuje</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          PILÍŘ 3: 4 FORENZNÍ PRAVIDLA SPRÁVCE (JAK ODHALIT VETŘELCE)
          ========================================================================= */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 font-black flex items-center justify-center shrink-0">
            <Search className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              3. Zlatá pravidla správce: Jak odhalit maskovaný malware v procesech?
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              V systému běží 200–300 procesů najednou – pouhé jméno programu nestačí!
            </p>
          </div>
        </div>

        <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200 text-xs text-amber-950 font-medium">
          💡 <strong>Zásada:</strong> Jméno procesu je pouhý textový řetězec. Útočník svůj virus nepojmenuje <code>virus.exe</code>, 
          ale <code>svchost.exe</code>, aby splynul s desítkami legitimních procesů. Proto správce kontroluje tyto 4 indicie:
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {/* Pravidlo 1 */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs">
              <FileText className="w-4 h-4 text-blue-600" /> 1. Překlep ve jménu
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              Záměna písmenek (typosquatting): např. <code className="font-mono bg-slate-200 px-1 rounded">scvhost.exe</code>, <code className="font-mono bg-slate-200 px-1 rounded">svch0st.exe</code> (s nulou) nebo <code className="font-mono bg-slate-200 px-1 rounded">explorerr.exe</code>.
            </p>
          </div>

          {/* Pravidlo 2 */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs">
              <Layers className="w-4 h-4 text-indigo-600" /> 2. Cesta na disku
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              Pravý <code>svchost.exe</code> sídlí výhradně v <code className="font-mono bg-slate-200 px-1 rounded">C:\Windows\System32</code>. Pokud běží ze složky <em>Stažené soubory</em> nebo <em>AppData</em>, jde o malware!
            </p>
          </div>

          {/* Pravidlo 3 */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs">
              <Cpu className="w-4 h-4 text-purple-600" /> 3. Extrémní RAM a CPU
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              Těžební malware (miner) nebo ransomware vytíží procesor na 100 % nebo zabere stovky MB paměti RAM. Rychle ho odhalí filtr v příkazovém řádku.
            </p>
          </div>

          {/* Pravidlo 4 */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> 4. Chybějící podpis
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              Systémový proces bez ověřeného digitálního podpisu Microsoftu (Verified Signer) je v moderním systému vždy kritickým varovným signálem.
            </p>
          </div>
        </div>
      </div>

      {/* =========================================================================
          PILÍŘ 4: NÁSTROJE
          ========================================================================= */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 font-black flex items-center justify-center shrink-0">
            <Terminal className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              4. Nástroje
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Jednoduchý přehled nástrojů a k čemu je který dobrý
            </p>
          </div>
        </div>

        <ul className="divide-y divide-slate-100 border border-slate-200 rounded-2xl bg-slate-50/70 text-xs">
          <li className="px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <strong className="text-slate-900 flex items-center gap-1.5 sm:w-44 shrink-0">
              <Terminal className="w-3.5 h-3.5 text-blue-600 shrink-0" /> tasklist (CMD)
            </strong>
            <span className="text-slate-600">
              Rychlý textový výpis běžících procesů, jejich PID a spotřeby RAM v příkazovém řádku.
            </span>
          </li>
          <li className="px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <strong className="text-slate-900 flex items-center gap-1.5 sm:w-44 shrink-0">
              <Network className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> resmon.exe
            </strong>
            <span className="text-slate-600">
              Ukáže síťová spojení procesů – na jaké cizí IP adresy a porty program komunikuje.
            </span>
          </li>
          <li className="px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <strong className="text-slate-900 flex items-center gap-1.5 sm:w-44 shrink-0">
              <Activity className="w-3.5 h-3.5 text-indigo-600 shrink-0" /> Process Explorer
            </strong>
            <span className="text-slate-600">
              Zobrazuje strom procesů, ověřuje digitální podpisy a kontroluje soubory na VirusTotal.
            </span>
          </li>
          <li className="px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <strong className="text-slate-900 flex items-center gap-1.5 sm:w-44 shrink-0">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" /> Smart App Control
            </strong>
            <span className="text-slate-600">
              Ochrana ve Windows 11, která zablokuje spuštění neznámého nebo nepodepsaného programu.
            </span>
          </li>
        </ul>
      </div>

    </div>
  );
}
