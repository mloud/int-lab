'use client';

import React from 'react';
import {
  Shield,
  ShieldCheck,
  Network,
  ArrowLeftRight,
  Globe,
  Home,
  Building2,
  Activity,
  Home as HouseIcon,
  DoorOpen,
  FileCode2,
  Cpu,
} from 'lucide-react';
import { DefinitionCard } from '@/components/ui/DefinitionCard';
import {
  FirewallIntroDiagram,
  FirewallPortFilteringDiagram,
} from './FirewallDiagrams';

export default function FirewallTheoryTab() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* =====================================================================
          HLAVNÍ DEFINICE: CO JE FIREWALL
          ===================================================================== */}
      <DefinitionCard
        icon={Shield}
        term="Firewall"
        definition={
          <>
            (brána firewall) je bezpečnostní prvek (součást operačního systému nebo síťové zařízení), který{' '}
            <strong>kontroluje a filtruje síťový provoz</strong> mezi počítačem a sítí podle nastavených pravidel.
          </>
        }
        note={
          <>
            Zjednodušeně funguje jako <strong>vrátný na síťové kartě</strong> — u každého příchozího i odchozího paketu
            rozhodne, zda ho <strong>pustí dál</strong>, nebo <strong>zablokuje</strong>.
          </>
        }
      />

      {/* =====================================================================
          ÚVOD: KDE FIREWALL STOJÍ A JAK SE LIŠÍ OD ANTIVIRU?
          ===================================================================== */}
      <div className="p-5 sm:p-6 bg-indigo-50/90 rounded-3xl border-2 border-indigo-200/80 space-y-5">
        <div className="flex items-center gap-2 text-indigo-900 font-black text-xs uppercase tracking-wider">
          <Network className="w-4 h-4 text-indigo-600" />
          Kde firewall stojí a jak se liší od antiviru?
        </div>

        {/* Obecné schéma: Koncový firewall přímo uvnitř Počítače / OS ⇄ Síť */}
        <FirewallIntroDiagram />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white rounded-2xl border-2 border-indigo-200/80 space-y-1.5">
            <div className="flex items-center gap-2 font-black text-sm text-indigo-950">
              <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
              Antivirus vs. Firewall
            </div>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 leading-relaxed">
              <li><strong>Antivirus</strong> hlídá soubory na disku a chování procesů v paměti RAM.</li>
              <li><strong>Firewall</strong> hlídá síťovou kartu — brání síťovým červům zvenčí a blokuje podezřelé programy při odesílání dat ven.</li>
            </ul>
          </div>

          <div className="p-4 bg-white rounded-2xl border-2 border-indigo-200/80 space-y-1.5">
            <div className="flex items-center gap-2 font-black text-sm text-indigo-950">
              <Network className="w-4 h-4 text-indigo-600 shrink-0" />
              Routerový vs. Koncový firewall
            </div>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 leading-relaxed">
              <li><strong>Síťový (routerový) firewall</strong> chrání celou domácnost nebo školu na hranici s internetem.</li>
              <li><strong>Koncový firewall ve Windows</strong> chrání přímo tvůj notebook — nepostradatelný na cizí Wi-Fi nebo v lokální síti.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* =====================================================================
          PILÍŘ 1: CO FIREWALL ČTE V PAKETU + VERTIKÁLNÍ DIAGRAM PRŮCHODU
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-blue-600 text-white font-black flex items-center justify-center shrink-0">
            <DoorOpen className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              1. Jak firewall filtruje pakety (IP, Port a Protokol)
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Proč na jednom počítači projde webový prohlížeč, ale sdílení souborů zůstane zavřené
            </p>
          </div>
        </div>

        {/* Příklad zápisu IP adresa : Port */}
        <div className="max-w-xl mx-auto p-4 sm:p-5 bg-slate-50 rounded-2xl border-2 border-slate-200 text-center space-y-2.5">
          <div className="text-xs font-black uppercase tracking-wider text-slate-500">
            Příklad zápisu IP adresy a portu
          </div>
          <div className="inline-flex items-start justify-center gap-1.5 sm:gap-2">
            <div className="flex flex-col items-center gap-1.5">
              <span className="px-3.5 py-1.5 rounded-xl bg-blue-100 border-2 border-blue-300 font-mono text-lg sm:text-2xl font-black text-blue-900 tracking-tight">
                192.168.0.1
              </span>
              <span className="text-[11px] font-black uppercase tracking-wider text-blue-700">
                ↑ IP adresa
              </span>
              <span className="text-[11px] text-slate-500 font-medium -mt-1">
                konkrétní počítač
              </span>
            </div>

            <span className="font-mono text-2xl sm:text-3xl font-black text-slate-400 pt-1 select-none">
              :
            </span>

            <div className="flex flex-col items-center gap-1.5">
              <span className="px-3.5 py-1.5 rounded-xl bg-indigo-100 border-2 border-indigo-300 font-mono text-lg sm:text-2xl font-black text-indigo-900 tracking-tight">
                3389
              </span>
              <span className="text-[11px] font-black uppercase tracking-wider text-indigo-700">
                ↑ Port
              </span>
              <span className="text-[11px] text-slate-500 font-medium -mt-1">
                služba (Vzdálená plocha)
              </span>
            </div>
          </div>
        </div>

        {/* Analogie domu: 3 karty */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-blue-50/70 border-2 border-blue-200 space-y-1.5">
            <div className="flex items-center gap-2 font-black text-base text-blue-950">
              <HouseIcon className="w-4 h-4 text-blue-600 shrink-0" />
              IP adresa = dům
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Určuje konkrétní <strong>počítač v síti</strong> (odkud paket přišel a komu patří).
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50/70 border-2 border-indigo-200 space-y-1.5">
            <div className="flex items-center gap-2 font-black text-base text-indigo-950">
              <DoorOpen className="w-4 h-4 text-indigo-600 shrink-0" />
              Port = číslo dveří
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Určuje konkrétní <strong>službu / program</strong> uvnitř počítače (číslo <code>0–65535</code>).
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-cyan-50/70 border-2 border-cyan-200 space-y-1.5">
            <div className="flex items-center gap-2 font-black text-base text-cyan-950">
              <FileCode2 className="w-4 h-4 text-cyan-600 shrink-0" />
              Protokol = typ provozu
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>TCP</strong> (spolehlivá data — web), <strong>UDP</strong> (rychlý přenos — hry, DNS) a <strong>ICMP</strong> (diagnostika <code>ping</code>, nemá port).
            </p>
          </div>
        </div>

        {/* Schéma: IP počítače, Firewall uvnitř OS a třídění paketů dle portu ke službám */}
        <FirewallPortFilteringDiagram />

        {/* Přehled nejznámějších portů a služeb */}
        <div className="space-y-2.5">
          <div className="text-xs font-black uppercase tracking-wider text-slate-500">
            Nejznámější porty a služby (pro orientaci):
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5">
              <code className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-900 font-black shrink-0">80</code>
              <div>
                <div className="font-black text-slate-800">HTTP</div>
                <div className="text-[11px] text-slate-500">Nešifrovaný web</div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5">
              <code className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 font-black shrink-0">443</code>
              <div>
                <div className="font-black text-slate-800">HTTPS</div>
                <div className="text-[11px] text-slate-500">Šifrovaný web</div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5">
              <code className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-900 font-black shrink-0">53</code>
              <div>
                <div className="font-black text-slate-800">DNS</div>
                <div className="text-[11px] text-slate-500">Překlad domén na IP</div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5">
              <code className="px-2 py-0.5 rounded-md bg-cyan-100 text-cyan-900 font-black shrink-0">22</code>
              <div>
                <div className="font-black text-slate-800">SSH</div>
                <div className="text-[11px] text-slate-500">Vzdálená konzole</div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5">
              <code className="px-2 py-0.5 rounded-md bg-rose-100 text-rose-900 font-black shrink-0">445</code>
              <div>
                <div className="font-black text-slate-800">SMB</div>
                <div className="text-[11px] text-slate-500">Sdílení souborů Win</div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5">
              <code className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-black shrink-0">3389</code>
              <div>
                <div className="font-black text-slate-800">RDP</div>
                <div className="text-[11px] text-slate-500">Vzdálená plocha Win</div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 sm:col-span-2">
              <code className="px-2 py-0.5 rounded-md bg-slate-200 text-slate-800 font-black shrink-0">ICMP</code>
              <div>
                <div className="font-black text-slate-800">Ping (diagnostika sítě)</div>
                <div className="text-[11px] text-slate-500">Samostatný protokol — nemá číslo portu</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          PILÍŘ 2: PŘÍCHOZÍ VS. ODCHOZÍ SMĚR & STAVOVÝ FIREWALL
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-emerald-600 text-white font-black flex items-center justify-center shrink-0">
            <ArrowLeftRight className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              2. Příchozí vs. Odchozí komunikace
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Výchozí nastavení brány firewall ve Windows 11
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-rose-50/60 border-2 border-rose-200 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-black text-base text-rose-950">Příchozí (Inbound)</span>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-rose-200 text-rose-900">
                Výchozí: BLOKOVÁNO
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Někdo zvenčí se snaží připojit k tvému počítači (např. <code>ping</code>, cizí uživatel, síťový červ). Windows ve výchozím stavu <strong>vše nevyžádané blokují</strong>, pokud neexistuje výslovné povolovací pravidlo.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/60 border-2 border-emerald-200 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-black text-base text-emerald-950">Odchozí (Outbound)</span>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900">
                Výchozí: POVOLENO
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Program na tvém počítači se připojuje ven do internetu (prohlížeč, aktualizace — ale i případný <strong>trojan</strong>). Windows ve výchozím stavu <strong>vše pouštějí ven</strong>, dokud nevytvoříš blokovací pravidlo.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 text-sm text-slate-700 leading-relaxed">
          <strong className="text-indigo-950 block mb-1">Proč se říká „Stavový“ (Stateful) firewall?</strong>
          Když prohlížeč pošle požadavek <strong>ven</strong> na webový server, firewall si toto spojení zapamatuje a <strong>odpověď serveru zpět dovnitř automaticky pustí</strong> — i když jsou jinak příchozí spojení blokována.
        </div>
      </div>

      {/* =====================================================================
          PILÍŘ 3: TŘI SÍŤOVÉ PROFILY WINDOWS
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-indigo-600 text-white font-black flex items-center justify-center shrink-0">
            <Globe className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              3. Tři síťové profily ve Windows
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Firewall mění svou přísnost podle toho, k jaké síti je notebook zrovna připojen
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          <strong>Odchozí provoz</strong> (web <code>443</code>, <code>DNS 53</code>) funguje ve všech profilech. Profily se liší tím, <strong>jaké příchozí služby pustí dovnitř</strong>:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50/60 border-2 border-emerald-200 space-y-2.5">
            <div>
              <div className="flex items-center gap-2 font-black text-base text-emerald-950">
                <Globe className="w-4 h-4 text-emerald-600 shrink-0" />
                Veřejná síť
              </div>
              <div className="text-xs text-emerald-800/80 font-semibold mt-0.5">
                Kavárna, školní Wi-Fi
              </div>
            </div>
            <ul className="space-y-1.5 text-sm text-slate-600 leading-relaxed">
              <li>
                <strong className="text-emerald-700">✓ Povoluje:</strong> jen odchozí provoz a odpovědi.
              </li>
              <li>
                <strong className="text-rose-700">✕ Zakazuje:</strong> sdílení (<code>SMB 445</code>), tiskárny, viditelnost v síti i cizí <code>ping</code>.
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2.5">
            <div>
              <div className="flex items-center gap-2 font-black text-base text-slate-900">
                <Home className="w-4 h-4 text-blue-600 shrink-0" />
                Privátní (Soukromá) síť
              </div>
              <div className="text-xs text-slate-500 font-semibold mt-0.5">
                Domácí Wi-Fi
              </div>
            </div>
            <ul className="space-y-1.5 text-sm text-slate-600 leading-relaxed">
              <li>
                <strong className="text-emerald-700">✓ Povoluje:</strong> navíc domácí sdílení (<code>SMB 445</code>), tiskárny, NAS a lokální <code>ping</code>.
              </li>
              <li>
                <strong className="text-rose-700">✕ Zakazuje:</strong> cizí spojení a vypnuté služby (např. <code>RDP 3389</code>).
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2.5">
            <div>
              <div className="flex items-center gap-2 font-black text-base text-slate-900">
                <Building2 className="w-4 h-4 text-indigo-600 shrink-0" />
                Doménová síť
              </div>
              <div className="text-xs text-slate-500 font-semibold mt-0.5">
                Firma / škola v doméně (AD)
              </div>
            </div>
            <ul className="space-y-1.5 text-sm text-slate-600 leading-relaxed">
              <li>
                <strong className="text-emerald-700">✓ Povoluje:</strong> jen co nastaví IT správce (<code>SMB 445</code>, aktualizace, <code>RDP 3389</code>).
              </li>
              <li>
                <strong className="text-rose-700">✕ Zakazuje:</strong> vše ostatní (uživatel pravidla nemění).
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* =====================================================================
          PILÍŘ 4: JAK ODHALIT, KTERÝ PROCES KOMUNIKUJE (RESMON.EXE)
          ===================================================================== */}
      <div className="p-6 sm:p-8 bg-white rounded-[2.5rem] border-2 border-slate-100 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-cyan-600 text-white font-black flex items-center justify-center shrink-0">
            <Activity className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-xl font-black text-slate-800">
              4. Který program právě komunikuje? (Sledování prostředků)
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Propojení síťových spojení s konkrétním procesem (<code>PID</code>) a stavem firewallu
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          Ve Windows 11 stačí spustit <code>Win + R ➔ resmon.exe</code> (<strong>Sledování prostředků</strong>) a přepnout na záložku <strong>Síť</strong>. Bez jediného příkazu v terminálu hned uvidíš dvě klíčové tabulky:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 font-black text-base text-slate-900">
              <Cpu className="w-4 h-4 text-cyan-600 shrink-0" />
              Připojení TCP (aktivní spojení)
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Ukazuje živá spojení právě teď: <strong>název procesu (<code>.exe</code>)</strong>, jeho <strong><code>PID</code></strong>, lokální port a <strong>vzdálenou adresu/port</strong>, kam program posílá data.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-1.5">
            <div className="flex items-center gap-2 font-black text-base text-slate-900">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              Naslouchající porty (čekající služby)
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Seznam procesů, které mají otevřený port a čekají na příchozí spojení — včetně přímého sloupce <strong>Stav brány firewall</strong> (<em>Povoleno</em> vs. <em>Není povoleno</em>).
            </p>
          </div>
        </div>

        <div className="p-3.5 bg-cyan-50/70 rounded-2xl border border-cyan-200 text-xs text-cyan-950 leading-relaxed">
          💡 <strong>Tip pro terminál (CLI alternativa):</strong> Totéž na příkazové řádce vypíše příkaz <code>netstat -ano</code> — ukáže stavy <code>LISTENING</code> (naslouchá), <code>ESTABLISHED</code> (aktivně přenáší data) a <code>PID</code> procesu.
        </div>
      </div>
    </div>
  );
}
