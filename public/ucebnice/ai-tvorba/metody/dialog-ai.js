/* ==========================================================================
   Část 2 · 4. možnost: Volba nástroje a technický návrh v dialogu s AI
   Univerzální statický prompt: AI se přizpůsobí zkušenostem žáka, postupně
   ho po 1 otázce s lidským vysvětlením navede na Web vs. Nativní .exe
   a vygeneruje perfektní technicko-funkční prompt přesně pro 1 ze 3 nástrojů.
   ========================================================================== */

(function (global) {
  'use strict';

  global.AiTvorbaDialogData = {
    pill: 'Část 2 · Dialog s AI · Konečný prompt a výběr nástroje',
    title: 'Konečný prompt v Dialogu s AI (výběr nástroje a technický návrh)',
    goal: 'Zkopíruj univerzální dialogový prompt do běžného chatu a připoj Výstup Kroku 3 (nebo svůj vlastní nápad). AI se přizpůsobí tvým zkušenostem, krok za krokem vysvětlí technické volby (web vs. .exe) a sestaví perfektní konečný prompt přesně pro jeden z našich 3 nástrojů.',
    flowSteps: [
      {
        title: '1. Tvoje úroveň',
        text: 'AI se nejdřív zeptá, kolik máš zkušeností — podle toho volí jazyk a míru vysvětlení.'
      },
      {
        title: '2. Web vs. .exe',
        text: 'Po jedné otázce projde spouštění, hardware (kameru/soubory) a rozšiřitelnost s jasným vysvětlením.'
      },
      {
        title: '3. Výběr nástroje',
        text: 'Doporučí přesně 1 z našich 3 bezplatných nástrojů (Canvas / AI Studio / Antigravity) a vysvětlí proč.'
      },
      {
        title: '4. Perfektní prompt',
        text: 'Sestaví hotový prompt (Technická architektura + Zadání projektu) připravený do NOVÉHO chatu.'
      }
    ],
    promptTitle: 'Univerzální dialogový prompt · Konečný prompt pro Část 2',
    promptHint: 'Vlož [VÝSTUP KROKU 3] (nebo popis svého nápadu) do běžného chatu (bez Canvasu)',
    promptTemplate:
      'Chovej se jako trpělivý učitel informatiky, softwarový architekt a prompt inženýr.\n' +
      'Chci vytvořit vlastní funkční aplikaci, ale potřebuji s tebou nejdřív v krátkém dialogu vybrat nejlepší technickou cestu (web vs. nativní program .exe) a sestavit perfektní konečný zadávací prompt pro jeden ze 3 školních AI nástrojů.\n\n' +
      '=== MŮJ PROJEKT (Výstup Kroku 3 nebo popis nápadu) ===\n' +
      '[SEM VLOŽ CELÝ BLOK === VÝSTUP KROKU 3 === NEBO STRUČNÝ POPIS SVÉHO PROJEKTU]\n\n' +
      '=== POVOLENÉ NÁSTROJE (vybírej VÝHRADNĚ z těchto 3 bezplatných nástrojů — nenavrhuj placené služby ani cizí platformy) ===\n' +
      '1. Gemini Canvas — pro jednoduché 1stránkové webové aktivity, kvízy a lehké simulace. Výstup: 1 samostatný offline soubor .html (HTML + CSS + vanilla JS, 0 externích CDN, funguje dvojklikem z file://, nehodí se pro kameru/WASM ani rozsáhlý kód).\n' +
      '2. Google AI Studio (Build) — pro moderní víceobrazovkové webové aplikace, 3D vizualizace, hry a aplikace s kamerou v prohlížeči. Stack: React + TypeScript + Tailwind CSS + lucide-react, čistě klientsky (0 Kč provoz bez Gemini API), publikace zdarma na GitHub Pages (vite.config.ts s base: "./", žádné cesty začínající "/").\n' +
      '3. Google Antigravity (Lokální agent na PC) — pro nativní desktopové programy pro Windows (.exe v Python 3 + PySide6 + PyInstaller, práce s USB kamerou/OpenCV, soubory PC, sítí OS, druhým fullscreen oknem na Smart TV) NEBO pro rozsáhlé modulární webové portály a pokročilé 2.5D/3D aplikace s pamětí projektu v AGENTS.md.\n\n' +
      '=== PRAVIDLA DIALOGU (postupuj přísně krok za krokem) ===\n' +
      '1. ADAPTACE NA ZKUŠENOSTI: Jako ÚPLNĚ PRVNÍ mi polož jen jednu jednoduchou otázku, jaké mám zkušenosti s tvorbou aplikací a programováním (úplný začátečník / mírně pokročilý / pokročilý IT). Po celý zbytek rozhovoru přizpůsob slovník a vysvětlování přesně mé úrovni.\n' +
      '2. POSTUPNÉ OTÁZKY S VYSVĚTLENÍM: Pak se mnou projdi 4–5 klíčových technických rozhodnutí — ptej se VŽDY JEN NA JEDNU OTÁZKU a počkej na moji odpověď. U každé otázky jednou až dvěma větami lidsky vysvětli, co jednotlivé možnosti znamenají a proč je rozhodnutí důležité:\n' +
      '   a) Kde a jak se aplikace bude spouštět (1 offline soubor / webový odkaz pro třídu / klasický program .exe ve Windows).\n' +
      '   b) Práce s hardwarem a prostředím (potřebuje USB kameru, soubory na disku, systémová data PC nebo druhé okno na Smart TV? Vysvětli případný rozdíl mezi prohlížečem na localhost/HTTPS a nativním programem).\n' +
      '   c) Dělení na moduly a budoucí rozšiřitelnost (budeme do aplikace později přidávat další hry, kapitoly, úlohy nebo funkce?).\n' +
      '   d) Ukládání dat a testování bez hardwaru (co se má ukládat v prohlížeči/souboru a jak aplikaci vyzkoušet v Demo režimu, když zrovna chybí kamera nebo data).\n' +
      '   e) Vzhled, kontrast a cílový displej (projektor / Smart TV / notebook / mobil).\n' +
      '3. DOPORUČENÍ A POTVRZENÍ: Na základě mých odpovědí vyber přesně JEDEN z výše uvedených 3 nástrojů, ve 2–3 větách srozumitelně vysvětli PROČ (včetně případných omezení) a zeptej se, jestli s volbou souhlasím.\n' +
      '4. FINÁLNÍ VÝSTUP (až po mém souhlasu — NEPIŠ žádný programový kód aplikace!): Vytvoř pro mě:\n' +
      '   A) Jediný čistý, zkopírovatelný blok kódu obsahující PERFEKTNÍ, maximálně konkrétní zadávací prompt připravený rovnou do NOVÉHO chatu ve zvoleném nástroji. Tento prompt MUSÍ mít dvě jasně oddělené části:\n' +
      '      - === ČÁST 1: TECHNICKÁ ARCHITEKTURA A MANTINELY ===\n' +
      '        • Zvolený nástroj, přesný stack a pravidla provozu za 0 Kč (žádné placené AI API, žádné alert()/confirm(), bezchybná čeština).\n' +
      '        • Dělení na moduly a rozšiřitelnost: přesná struktura složek/souborů (žádné obří monolity) a jasné rozhraní/šablona pro snadné přidávání dalších modulů či obsahu.\n' +
      '        • Přesná technická logika: stavové automaty (např. ochrana proti dvojitému započítání), časová smyčka (deltaTime), souřadnice/zrcadlení a přesné schéma ukládání (localStorage nebo soubory).\n' +
      '        • Odolnost a nasazení: povinný Demo/Fallback režim bez hardwaru, přehledný stav načítání, české chybové hlášky a přesná pravidla nasazení pro vybraný nástroj (offline 0 CDN / base: "./" pro GitHub Pages / .venv + PyInstaller .exe + AGENTS.md).\n' +
      '      - === ČÁST 2: KONKRÉTNÍ ZADÁNÍ PROJEKTU ===\n' +
      '        • Přesný cíl, uživatel a reálné podmínky použití.\n' +
      '        • Konkrétní seznam obrazovek, rozvržení UI, výrazně klikatelných ovládacích prvků a co přesně se stane po každé akci.\n' +
      '        • Detailní popis všech klíčových funkcí 1. verze a konkrétních reálných požadavků.\n' +
      '        • Seznam „CO ZÁMĚRNĚ NEDĚLAT v 1. verzi“ (aby aplikace zůstala jednoduchá a spolehlivá).\n' +
      '   B) Pod blokem promptu přidej krátké lidské vysvětlení (3–4 věty) pro mě jako studenta: proč je zvolená architektura dobrá a jak do ní v budoucnu přidám další modul nebo funkci.\n\n' +
      'Začni hned teď otázkou číslo 1 (na moje zkušenosti).',
    nextTitle: 'Máš od AI doporučený nástroj a hotový finální prompt?',
    nextSubtitle: 'Otevři vybraný nástroj v NOVÉM chatu, vlož svůj vygenerovaný prompt a tady najdeš přesný postup spuštění i exportu:',
    toolShortcuts: [
      {
        methodId: 'canvas',
        name: 'Gemini Canvas',
        tag: '1 offline .html soubor',
        desc: 'Spuštění v Gemini Canvas + uložení do offline .html nebo vložení na web.'
      },
      {
        methodId: 'studio',
        name: 'Google AI Studio',
        tag: 'Web / 3D · GitHub Pages',
        desc: 'Vložení promptu v AI Studio Build + publikace zdarma na GitHub Pages.'
      },
      {
        methodId: 'antigravity',
        name: 'Google Antigravity',
        tag: 'Windows .exe · Modulární portál',
        desc: 'Příprava složky na PC, stavba s agentem + export na web nebo do .exe.'
      }
    ]
  };
})(window);
