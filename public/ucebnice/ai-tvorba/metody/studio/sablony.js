/* ==========================================================================
   Metoda 2: Google AI Studio (Build v cloudu) — šablony podle úrovní složitosti
   Všechny šablony i vzory sdílejí jednu základní technickou hlavičku (STUDIO_BASE_HEADER).
   Pod ní je už jen srozumitelné lidské zadání bez technického žargonu.
   ========================================================================== */

(function () {
  'use strict';

  var STUDIO_BASE_HEADER =
    '=== TECHNICKÝ ZÁKLAD (neměnit — zajišťuje moderní vzhled a čistý kód) ===\n' +
    'Jsi seniorní frontend vývojář a UI/UX designér. Vytvoř moderní webovou aplikaci podle zadání níže.\n' +
    '• Technologie a moderní vzhled: React + TypeScript + Tailwind CSS, vektorové ikony lucide-react a plynulé přechody framer-motion. Světlý kontrastní design s čistými kartami, jemnými stíny a výbornou čitelností na projektoru i mobilu.\n' +
    '• Modulární rozdělení kódu: Rozděl projekt přehledně do složek — veškerý obsah, data a scénáře ulož odděleně do src/data/, obrazovky a prvky rozhraní do samostatných komponent v src/components/ a výpočty či herní logiku do src/utils/.\n' +
    '• Pravidla provozu (0 Kč v cloudu): NEPOUŽÍVEJ Gemini API ani žádné API klíče. Ve vite.config.ts nastav base: "./" (připraveno pro GitHub Pages) a nevytvářej složku .github/workflows. Nepoužívej prohlížečová okna alert()/confirm(). Přidej čistý tisk výsledků (@media print). Celé rozhraní i texty piš bezchybnou češtinou.';

  function withBase(taskBody) {
    return STUDIO_BASE_HEADER + '\n\n' + taskBody;
  }

  window.AiTvorbaRegistry.registerTemplates('studio', {
    customProject: {
      id: 'custom',
      subject: 'Vlastní projekt',
      subjectClass: 'custom',
      typeTitle: 'Základní šablona pro vlastní cloudovou aplikaci',
      shortExample: 'Pevný technický základ nahoře + vlastní nápad lidsky pod čarou',
      metaprompt: withBase(
        '=== ZADÁNÍ APLIKACE (doplňte vlastní představu v závorkách) ===\n' +
        '• Název a zaměření: [NÁZEV APLIKACE] pro [CÍLOVOU SKUPINU, např. žáky SŠ] na téma [KONKRÉTNÍ TÉMA].\n' +
        '• Hlavní cíl: [CO MÁ APLIKACE DĚLAT, např. provést uživatele rozhodováním / ukázat vývoj událostí / procvičit látku].\n' +
        '• Obrazovky v horní liště:\n' +
        '  1) [OBRAZOVKA 1, např. Interaktivní pracovní plocha s bočním panelem]\n' +
        '  2) [OBRAZOVKA 2, např. Srovnání nebo procvičovací mise s automatickou kontrolou]\n' +
        '• Obsah a vizuální styl: Připrav [POČET, např. 5–12] konkrétních prvků či situací ve stylu [STYL, např. čisté kreativní studio / učebnice / laboratoř].'
      ),
      samplePrompt: withBase(
        '=== ZADÁNÍ APLIKACE ===\n' +
        'Vytvoř aplikaci „Průvodce výběrem počítačových komponent“ v moderním technickém stylu.\n\n' +
        '• Režim 1 – Průvodce krok za krokem:\n' +
        '  - 5 navazujících kroků: účel počítače, rozpočet, procesor a grafika, paměť a disk, kontrola zdroje a kompatibility.\n' +
        '  - Velké přehledné karty s volbami; v postranním panelu se průběžně skládá vybraná sestava s cenou a upozorněním na nevyvážené díly.\n\n' +
        '• Režim 2 – Porovnání sestav a tisk:\n' +
        '  - Porovnání 3 hotových referenčních sestav (Kancelářská, Herní, Pracovní) vedle sebe + možnost vytisknout vlastní doporučenou konfiguraci.'
      )
    },
    apps: [
      {
        id: 'studio-u1',
        subject: 'Úroveň 1 · Základ',
        subjectClass: 'u1',
        typeTitle: 'Interaktivní aplikace v prohlížeči',
        shortExample: 'Bez databáze · Vzor: Vektorová laboratoř (kreslení ↔ SVG kód)',
        metaprompt: withBase(
          '=== ZADÁNÍ APLIKACE (doplňte vlastní představu v závorkách) ===\n' +
          '• Typ a název: [TYP, např. interaktivní laboratoř / průvodce / časová osa] s názvem „[NÁZEV]“ pro [CÍLOVOU SKUPINU, např. 7.–9. třídu ZŠ a 1. roč. SŠ].\n' +
          '• Obsah: Připrav [POČET, např. 5–12] konkrétních prvků, úloh nebo situací k tématu [TÉMA].\n' +
          '• Hlavní obrazovky nebo panely:\n' +
          '  1) [HLAVNÍ PRACOVNÍ PLOCHA, např. interaktivní plátno se zavíratelným panelem detailu či živého kódu]\n' +
          '  2) [DRUHÝ POHLED, např. krátké výukové mise s automatickou kontrolou splnění]\n' +
          '• Doplňky: Srozumitelné české popisky a nápovědy k pojmům, bezpečná zpětná vazba při chybě a možnost vytisknout přehled.\n' +
          '• Barevný styl: [STYL, např. moderní kreativní studio / čistá učebnice].'
        ),
        samplePrompt: withBase(
          '=== ZADÁNÍ APLIKACE ===\n' +
          'Vytvoř přehlednou výukovou aplikaci „Vektorová laboratoř (SVG)“ pro žáky 7.–9. třídy ZŠ a 1. ročníku SŠ, která jednoduše ukáže, jak funguje vektorové kreslení a jeho textový zápis (SVG).\n\n' +
          '• Jednoduché a vzdušné rozhraní (horní lišta + velké plátno + zavíratelný pravý panel):\n' +
          '  1) Kompaktní horní lišta: nástroje Výběr a posun (včetně tahání tvarů myší po plátně), Čára, Obdélník, Kruh a Text. Vedle volba barvy výplně, barvy a tloušťky obrysu, posun vybraného tvaru o vrstvu výš/níž, smazání, lupa (100 % až 800 % pro ukázku dokonale ostrých hran), přepínač mřížky, Zpět, Stáhnout .svg a dvě výrazná tlačítka: „SVG kód“ (otevírá/zavírá pravý panel) a „Mise“.\n' +
          '  2) Velké kreslicí plátno uprostřed: čistá pracovní plocha se zapínatelnou souřadnicovou mřížkou a očíslovanými osami x, y (živé souřadnice kurzoru). Při zavřeném panelu SVG kódu zabírá plátno celou šířku okna.\n' +
          '  3) Zavíratelný pravý panel „SVG kód“: lze ho jedním kliknutím skrýt či otevřít. Obsahuje plně obousměrný editor SVG kódu s barevným zvýrazněním — každý tah na plátně okamžitě přepíše kód a označí řádek vybraného tvaru (a kliknutí na řádek vybere tvar na plátně). Jakákoliv ruční úprava čísel, barev nebo připsání nového prvku v kódu se hned projeví na plátně. Při překlepu aplikace nespadne — ponechá poslední platný obrázek a ukáže srozumitelnou českou hlášku, co opravit. Dole přidej krátký rozbalovací tahák atributů (cx, cy, r, x, y, width, height, fill, stroke, stroke-width).\n\n' +
          '• Režim „Výukové mise“ (5 krátkých úloh s automatickou kontrolou):\n' +
          '  - Jednoduchý startovací obrázek a 5 stupňovaných misí přímo v kompaktní liště nad plátnem (upravit poloměr r, přebarvit fill, změnit tloušťku obrysu, prohodit překrytí dvou prvků a ručně dopsat nový kruh nebo obdélník v SVG kódu) s okamžitým vyhodnocením.'
        ),
        iterateTips: [
          {
            label: '+ Doladit prvek v Annotation Mode',
            prompt: 'Zapni v náhledu Annotation Mode, zakroužkuj konkrétní panel nebo tlačítko a připiš: Zvětši písmo, zjednoduš rozvržení pro projektor a zbytek aplikace ponech beze změny.'
          },
          {
            label: '+ Přidat startovací vzory',
            prompt: 'Přidej do lišty tlačítko „Načíst vzor“ se 3 jednoduchými ukázkami (Domeček, Smajlík, Robot), na kterých si žáci mohou okamžitě zkoušet úpravy.'
          },
          {
            label: '+ Vylepšit tiskový přehled (A4)',
            prompt: 'Uprav tiskový vzhled tak, aby se po kliknutí na Tisk vytiskl čistý přehled na A4 bez horní navigace.'
          },
          {
            label: '+ Přepínač světlý / tmavý motiv',
            prompt: 'Přidej do pravého rohu horní lišty přepínač světlého a tmavého vzhledu se zachováním vysokého kontrastu.'
          }
        ]
      }
    ]
  });
})();
