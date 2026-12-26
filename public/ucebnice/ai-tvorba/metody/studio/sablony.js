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
    '• Pravidla provozu (0 Kč v cloudu): NEPOUŽÍVEJ Gemini API ani žádné API klíče. Ve vite.config.ts nastav base: "./", žádné cesty v index.html nesmí začínat kořenovým "/" a do <head> přidej inline SVG favicon (žádné 404 chyby na GitHub Pages). Nepoužívej prohlížečová okna alert()/confirm(). Přidej čistý tisk výsledků (@media print). Celé rozhraní i texty piš bezchybnou češtinou.';

  var STUDIO_3D_BASE_HEADER =
    '=== TECHNICKÝ ZÁKLAD 3D (neměnit — zajišťuje realistický 3D vzhled a čistý kód) ===\n' +
    'Jsi seniorní 3D frontend vývojář (Three.js) a UI/UX designér. Vytvoř moderní interaktivní 3D výukovou aplikaci / hru v prohlížeči podle zadání níže.\n' +
    '• Technologie a 3D engine: React + TypeScript + Tailwind CSS, ikony lucide-react a čistá knihovna three (@types/three) s OrbitControls a RoomEnvironment (NEPOUŽÍVEJ @react-three/fiber ani externí .glb/.png/.mp3 soubory, aby byl build 100 % spolehlivý bez chyb 404).\n' +
    '• Realistická 3D grafika v prohlížeči: Použij PBR materiály (MeshStandardMaterial / MeshPhysicalMaterial — broušený kov, měď, zlato, matná ocel, sklo), ACESFilmicToneMapping, studiové nasvícení přes RoomEnvironment + směrové světlo s měkkými stíny (PCFSoftShadowMap). Detailní textury (spoje, popisy, obrazovky) vykresli procedurálně přes THREE.CanvasTexture. Zvukové efekty generuj přes Web Audio API (s přepínačem ztlumení).\n' +
    '• Modulární rozdělení kódu: Rozděl projekt přehledně do složek — data a popisy do src/data/, 3D stavitele modelů a scénu do src/three/ (nebo src/utils/) a herní HUD či informační panely do src/components/. Při unmontu vždy čistě uvolni WebGL renderer a event listenery.\n' +
    '• Pravidla provozu (0 Kč v cloudu): NEPOUŽÍVEJ Gemini API ani žádné API klíče. Ve vite.config.ts nastav base: "./", žádné cesty v index.html nesmí začínat kořenovým "/" a do <head> přidej inline SVG favicon. Nepoužívej alert()/confirm(). Celé rozhraní i texty piš bezchybnou češtinou.';

  var STUDIO_3D_REALTIME_HEADER =
    '=== 1. TECHNICKÝ ZÁKLAD (neměnit — zajišťuje 3D Cartoon vzhled a živou hru) ===\n' +
    'Jsi seniorní 3D frontend vývojář (Three.js), game designer a Firebase architekt. Vytvoř moderní multiplayerovou 3D Cartoon aplikaci pro celou třídu podle zadání níže.\n' +
    '• Technologie a 3D engine: React + TypeScript + Tailwind CSS, ikony lucide-react, čistá knihovna three (@types/three), firebase (modulární SDK: firebase/app a firebase/database) a qrcode (@types/qrcode) pro generování QR kódů přímo v prohlížeči. NEPOUŽÍVEJ @react-three/fiber ani žádné externí .glb/.png/.mp3 soubory, aby byl build 100 % spolehlivý bez chyb 404.\n' +
    '• 3D Cartoon (Cel-Shaded) grafika s vysokou úrovní detailů: Použij stylizovaný komiksový 3D vzhled (MeshToonMaterial s procedurální 4stupňovou DataTexture gradientMap s NearestFilter + černé komiksové obrysy přes Inverted-Hull Outline mesh s BackSide + syté kontrastní barvy, výrazné klíčové a obrysové rim-light světlo, plovoucí 3D arénu se zářící mřížkou a krystaly). Všechny 3D modely a efekty postav z bohaté vícedílné procedurální geometrie a textur THREE.CanvasTexture. Zvukové efekty generuj živě přes Web Audio API (s přepínačem ztlumení).\n' +
    '• Výkon pro školní mobily: Plnou 3D Three.js arénu vykresluj POUZE na obrazovce učitele (projektor/tabule). Obrazovka žáka (mobil/PC) používá bleskurychlé odlehčené 2D cartoon rozhraní s obřími tlačítky, aby plynule běžela i na starších telefonech.\n' +
    '• Modulární rozdělení kódu: Rozděl projekt přehledně do složek — výchozí sady dat do src/data/, 3D modely a arénu do src/three/, konfiguraci a synchronizaci Firebase do src/services/, obrazovky učitele, žáka a editor do src/components/.\n' +
    '• Pravidla provozu (0 Kč v cloudu): NEPOUŽÍVEJ Gemini API ani žádné placené API. Ve vite.config.ts nastav base: "./", žádné cesty v index.html nesmí začínat kořenovým "/" a do <head> přidej inline SVG favicon. Nepoužívej alert()/confirm(). Celé rozhraní i texty piš bezchybnou češtinou.';

  function buildFirebaseSection(appSlug) {
    return (
      '=== 2. PŘIPOJENÍ ŠKOLNÍ DATABÁZE FIREBASE (doplňte vlastní firebaseConfig) ===\n' +
      '• Data aplikace ukládej v Firebase Realtime Database výhradně pod cesty "apps/' + appSlug + '/rooms/{roomCode}" a "apps/' + appSlug + '/quizzes/{quizId}".\n' +
      '• Přísná kompatibilita s bezpečnostními pravidly Firebase (Rules):\n' +
      '  - Kód místnosti {roomCode} MUSÍ být vždy čistě 4 číslice 1000–9999 (regex ^[0-9]{4}$, bez písmen!) a pole pro zadání kódu na mobilu žáka nastav jako inputMode="numeric" (číselná klávesnice).\n' +
      '  - Každý hráč zapisovaný do "rooms/{roomCode}/players/{playerId}" musí obsahovat řetězec "name" o délce max. 24 znaků; každá sada v "quizzes/{quizId}" musí obsahovat pole "questions" a řetězec "title" o délce max. 80 znaků.\n' +
      '  - NIKDY nečti ani nemaž nadřazenou větev "apps/' + appSlug + '/rooms" najednou (pravidla povolují čtení/zápis až uvnitř konkrétního 4číselného kódu). Staré místnosti maž bezpečně po jednotlivých kódech uložených v localStorage učitele a při kliknutí na „Ukončit místnost“.\n' +
      '• Pokud zůstanou níže zástupné hodnoty v závorkách (nebo učitel zvolí přepínač „Demo s boty“), aplikace musí bez chyby běžet lokálně se simulovanou třídou 8 botů, aby ji šlo okamžitě vyzkoušet.\n' +
      '• Vytvoř soubor src/services/firebaseConfig.ts s touto konfigurací:\n' +
      '[VLOŽTE VÁŠ FIREBASE CONFIG Z KONZOLE FIREBASE:\n' +
      '  apiKey: "...",\n' +
      '  authDomain: "...",\n' +
      '  databaseURL: "...",\n' +
      '  projectId: "...",\n' +
      '  storageBucket: "...",\n' +
      '  messagingSenderId: "...",\n' +
      '  appId: "..."\n' +
      ']'
    );
  }

  var STUDIO_SANDBOX_BASE_HEADER =
    '=== 1. TECHNICKÝ ZÁKLAD (neměnit — zajišťuje skutečný běh kódu v prohlížeči a čistý kód) ===\n' +
    'Jsi seniorní frontend architekt a tvůrce interaktivních programovacích učebnic. Vytvoř přehlednou webovou aplikaci (Interaktivní učebnice + Volný Sandbox) v React + TypeScript + Tailwind CSS + lucide-react podle zadání níže.\n' +
    '• Běhový motor 100 % v prohlížeči (0 Kč, bez serveru):\n' +
    '  - Pro Python: použij skutečný CPython ve WebAssembly (Pyodide v0.28.2) běžící uvnitř inline ES Module Blob Web Workeru (new Worker(URL.createObjectURL(blob), { type: "module" }) s import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v0.28.2/full/pyodide.mjs" a indexURL: "https://cdn.jsdelivr.net/pyodide/v0.28.2/full/"). Přidej 4sekundový timeout a tlačítko „Stop“, které worker bezpečně ukončí (worker.terminate()) a nastartuje nový, aby nekonečný cyklus while True nikdy nezamrzl prohlížeč.\n' +
    '  - Bezproblémové input() bez window.prompt(): v konzoli připrav pole „Vstupy (každý vstup na nový řádek)“ a před spuštěním přepiš builtins.input tak, aby četl řádek po řádku z tohoto pole (a při automatických testech z testovacího vstupu).\n' +
    '  - Pokud zadání níže vyžaduje jiný jazyk (SQL → sql.js SQLite WASM z CDN; HTML/CSS/JS → izolovaný sandbox iframe se živým náhledem a zachycením console.log), použij odpovídající klientský běhový motor pod stejným jednotným rozhraním src/engine/.\n' +
    '• Spolehlivý editor kódu a české vysvětlení chyb: Použij čistý vlastní React editor kódu se synchronizovaným barevným zvýrazněním syntaxe, číslováním řádků, podporou klávesy Tab (4 mezery) a automatickým odsazením po dvojtečce (NEPOUŽÍVEJ těžký Monaco ani problematické balíčky s konflikty React 19). Ke každé běžné běhové či syntaktické chybě přidej srozumitelnou českou radu, jak ji opravit.\n' +
    '• Modulární rozdělení kódu: Odděl běhový motor a testovací runner do src/engine/, každou kapitolu kurzu do samostatného datového souboru v src/data/chapters/ (teorie, spustitelná ukázka, startovací kód, zadání, 2 stupňované nápovědy, vzorové řešení a automatické testy) a 2panelové UI do src/components/. Ukládej postup žáka i vlastní skripty ze sandboxu do localStorage.\n' +
    '• Pravidla provozu (0 Kč v cloudu): NEPOUŽÍVEJ Gemini API ani žádné API klíče. Ve vite.config.ts nastav base: "./", žádné cesty v index.html nesmí začínat kořenovým "/" a do <head> přidej inline SVG favicon. Nepoužívej alert()/confirm(). Světlý kontrastní design skvěle čitelný na projektoru, vše bezchybnou češtinou.';

  function withBaseSandbox(taskBody) {
    return STUDIO_SANDBOX_BASE_HEADER + '\n\n' + taskBody;
  }

  function withBase(taskBody) {
    return STUDIO_BASE_HEADER + '\n\n' + taskBody;
  }

  function withBase3D(taskBody) {
    return STUDIO_3D_BASE_HEADER + '\n\n' + taskBody;
  }

  function withBaseRealtime(appSlug, taskBody) {
    return STUDIO_3D_REALTIME_HEADER + '\n\n' + buildFirebaseSection(appSlug) + '\n\n' + taskBody;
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
        demoUrl: 'https://gvimperk.github.io/Vektorova-laborator/',
        demoLabel: 'Vyzkoušet Vektorovou laboratoř',
        metaprompt: withBase(
          '=== ZADÁNÍ APLIKACE (doplňte vlastní představu v závorkách) ===\n' +
          '• Typ a název: [TYP, např. interaktivní laboratoř / průvodce / časová osa] s názvem „[NÁZEV]“ pro [CÍLOVOU SKUPINU, např. 7.–9. třídu ZŠ a 1. roč. SŠ].\n' +
          '• Obsah: Připrav [POČET, např. 5–12] konkrétních prvků, úloh nebo situací k tématu [TÉMA].\n' +
          '• Hlavní obrazovky nebo panely:\n' +
          '  1) [HLAVNÍ PRACOVNÍ PLOCHA, např. interaktivní plátno se zavíratelným panelem detailu či živého kódu]\n' +
          '  2) [DRUHÝ POHLED, např. srovnání variant, přehled pojmů nebo export výsledku]\n' +
          '• Doplňky: Srozumitelné české popisky a nápovědy k pojmům, bezpečná zpětná vazba při chybě a možnost vytisknout přehled.\n' +
          '• Barevný styl: [STYL, např. moderní kreativní studio / čistá učebnice].'
        ),
        samplePrompt: withBase(
          '=== ZADÁNÍ APLIKACE ===\n' +
          'Vytvoř přehlednou výukovou aplikaci „Vektorová laboratoř (SVG)“ pro žáky 7.–9. třídy ZŠ a 1. ročníku SŠ, která jednoduše ukáže, jak funguje vektorové kreslení a jeho textový zápis (SVG).\n\n' +
          '• Jednoduché a vzdušné rozhraní (horní lišta + velké plátno + zavíratelný pravý panel):\n' +
          '  1) Kompaktní horní lišta: nástroje Výběr a posun (včetně tahání tvarů myší po plátně), Čára, Obdélník, Kruh a Text. Vedle volba barvy výplně, barvy a tloušťky obrysu, posun vybraného tvaru o vrstvu výš/níž, smazání, lupa (100 % až 800 % pro ukázku dokonale ostrých hran), přepínač mřížky, Zpět, Stáhnout .svg a výrazné tlačítko „SVG kód“ (otevírá/zavírá pravý panel).\n' +
          '  2) Velké kreslicí plátno uprostřed: čistá pracovní plocha se zapínatelnou souřadnicovou mřížkou a očíslovanými osami x, y (živé souřadnice kurzoru). Při zavřeném panelu SVG kódu zabírá plátno celou šířku okna.\n' +
          '  3) Zavíratelný pravý panel „SVG kód“: lze ho jedním kliknutím skrýt či otevřít. Obsahuje plně obousměrný editor SVG kódu s barevným zvýrazněním — každý tah na plátně okamžitě přepíše kód a označí řádek vybraného tvaru (a kliknutí na řádek vybere tvar na plátně). Jakákoliv ruční úprava čísel, barev nebo připsání nového prvku v kódu se hned projeví na plátně. Při překlepu aplikace nespadne — ponechá poslední platný obrázek a ukáže srozumitelnou českou hlášku, co opravit. Dole přidej krátký rozbalovací tahák atributů (cx, cy, r, x, y, width, height, fill, stroke, stroke-width).'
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
      },
      {
        id: 'studio-u2',
        subject: 'Úroveň 2 · 3D',
        subjectClass: 'u2',
        typeTitle: '3D vizualizace a hra v prohlížeči',
        shortExample: 'Interaktivní 3D scéna se skóre · Vzor: 3D Stavba počítače',
        demoUrl: 'https://gvimperk.github.io/Stavba-PC/',
        demoLabel: 'Vyzkoušet 3D Stavbu PC',
        metaprompt: withBase3D(
          '=== ZADÁNÍ APLIKACE (doplňte vlastní představu v závorkách) ===\n' +
          '• Název a zaměření: Realistická 3D výuková hra „[NÁZEV, např. 3D Stavba počítače / 3D Sestavení motoru / 3D Sluneční soustava]“ pro [CÍLOVOU SKUPINU, např. 9. třídu ZŠ].\n' +
          '• Hlavní 3D scéna: Uprostřed stojí [HLAVNÍ 3D OBJEKT, např. otevřená PC skříň se základní deskou], vedle něj leží přehledně vyskládané 3D součásti. Celou scénou lze volně otáčet myší + v horní liště jsou tlačítka rychlých pohledů kamery.\n' +
          '• Fáze a součásti (celkem [POČET, např. 8–10] prvků):\n' +
          '  1) Fáze 1 – [VNITŘNÍ ČÁSTI, např. seznam 5–6 dílů a kam patří]\n' +
          '  2) Fáze 2 – [VNĚJŠÍ ČÁSTI / ZAPOJENÍ, např. seznam 3–4 prvků a jejich připojení]\n' +
          '• Ovládání, popisy a skóre:\n' +
          '  - Kliknutím na 3D prvek se zobrazí srozumitelný popis pro daný věk (funkce + přirovnání ze života).\n' +
          '  - Kliknutím na správný cílový slot ve 3D se prvek plynule animací zacvakne na místo (+100 bodů); při chybě se odečtou body a ukáže se krátká česká rada. Přidej přepínač „Nápověda“.\n' +
          '• Finále: Po dokončení se spustí závěrečná 3D animace funkčního modelu a zobrazí se výsledková karta se skóre, úspěšností a možností volně si hotový 3D model prohlížet.'
        ),
        samplePrompt: withBase3D(
          '=== ZADÁNÍ APLIKACE ===\n' +
          'Vytvoř realistickou 3D výukovou hru „3D Stavba počítače“ pro žáky 9. třídy základní školy, jejímž cílem je naučit žáky rozpoznat základní počítačové komponenty, pochopit jejich význam a správně počítač sestavit i zapojit.\n\n' +
          '• 3D scéna a plynulé otáčení:\n' +
          '  - Na realistickém tmavém pracovním stole s antistatickou podložkou stojí uprostřed otevřená moderní počítačová skříň (s odkrytou bočnicí pro dobrý výhled dovnitř), ve které je už napevno osazená detailní základní deska (s jasně viditelnou paticí procesoru, sloty pro RAM, M.2 slotem, dlouhým PCIe slotem, spodní šachtou pro zdroj a zadním panelem konektorů).\n' +
          '  - Vedle skříně leží na antistatické podložce přehledně vyskládané 3D komponenty v realistických tvarech a poměrech.\n' +
          '  - Celou 3D scénou lze kdykoliv volně otáčet myší, přibližovat kolečkem a posouvat (OrbitControls s plynulým tlumením). V horní liště přidej 4 rychlá tlačítka kamery pro snadnou orientaci: „Celý stůl“, „Vnitřek skříně“, „Zadní konektory“ a „Reset pohledu“.\n\n' +
          '• Dvě navazující fáze stavby (celkem 10 komponent):\n' +
          '  1) Fáze 1 – Vnitřek počítače (osazení do skříně na základní desku):\n' +
          '     - Procesor (CPU) → patice (socket) na základní desce.\n' +
          '     - Chladič procesoru s větrákem → přímo na osazený procesor (nelze nasadit dříve než CPU — pokud to žák zkusí dříve, aplikace ho přátelsky upozorní, že nejdřív musí osadit procesor).\n' +
          '     - Operační paměť (RAM) → 2 moduly do svislých slotů vedle procesoru.\n' +
          '     - SSD disk (M.2) → plochý M.2 slot na základní desce.\n' +
          '     - Grafická karta (GPU) s dvěma ventilátory → vodorovný PCIe x16 slot.\n' +
          '     - Napájecí zdroj (PSU) → spodní pozice ve skříni (po osazení se zobrazí čistě vedené napájecí kabely k desce).\n' +
          '  2) Fáze 2 – Připojení vnějších zařízení (odemkne se po dokončení Fáze 1 a plynule ukáže periferie + zadní konektory):\n' +
          '     - Monitor → připojení HDMI kabelem do výstupu grafické karty vzadu na skříni (po zapojení se vykreslí realistický 3D kabel a monitor stojí na stole).\n' +
          '     - Klávesnice → připojení USB kabelem do USB portu na zadním panelu základní desky.\n' +
          '     - Myš → připojení USB kabelem do druhého USB portu na zadním panelu základní desky.\n' +
          '     - Napájecí kabel (230 V) → zapojení zezadu přímo do napájecího zdroje (PSU).\n\n' +
          '• Jednoduché ovládání, popisy komponent a herní skóre:\n' +
          '  - Kliknutím na libovolnou 3D komponentu (na stole i už osazenou v PC) se komponenta jemně zvýrazní a v přehledném postranním/spodním panelu se zobrazí její karta pro 9. třídu: český název + zkratka, stručné vysvětlení funkce ve 2–3 větách, přirovnání z běžného života (např. CPU = mozek, RAM = pracovní stůl, SSD = knihovna, PSU = elektrárna) a 1 zajímavost.\n' +
          '  - Jakmile má žák vybranou neosazenou komponentu, ve skříni / na zadním panelu se zobrazí interaktivní cílové sloty (zvýrazněné poloprůhledné zóny po najetí myší):\n' +
          '    • V herním režimu (výchozí) svítí všechny volné sloty neutrální modrou barvou, takže žák musí sám poznat, kam vybraná komponenta patří.\n' +
          '    • Přepínač „Nápověda“ (pro slabší žáky, ubere malý bonus bodů) označí přesně správný slot zeleně.\n' +
          '  - Kliknutí na správný slot: 3D komponenta se plynulou animací přemístí a zacvakne přesně na své místo, přehraje se jemný zvuk zacvaknutí, přičte se +100 bodů (s bonusem za sérii bez chyby) a odškrtne se v přehledu postupu (X / 10).\n' +
          '  - Kliknutí na špatný slot: komponenta zůstane na stole, odečte se −25 bodů a objeví se krátká srozumitelná česká rada, proč sem nepatří (např. „Toto je PCIe slot pro grafickou kartu, operační paměť patří do dlouhých svislých slotů vedle procesoru.“).\n\n' +
          '• Slavnostní zapnutí počítače a závěrečné vyhodnocení:\n' +
          '  - Po úspěšném osazení všech 10 částí se aktivuje výrazné tlačítko „Zapnout počítač“ (a klikací tlačítko Power přímo na 3D skříni).\n' +
          '  - Po zapnutí se plynule roztočí 3D ventilátory chladiče CPU i grafické karty, uvnitř skříně se rozsvítí decentní stavové LED diody, zazní krátký zvuk startu a na 3D monitoru naběhne animovaná spouštěcí obrazovka se systémem.\n' +
          '  - Zobrazí se přehledná výsledková karta s celkovým skóre, úspěšností v %, počtem chyb, dosaženou hodností (např. Junior technik / PC Architekt), tlačítkem „Prohlédnout hotový 3D počítač“ (zavře výsledek a umožní si běžící PC ze všech stran otáčet a klikat na popisy) a tlačítkem „Hrát znovu“.'
        ),
        iterateTips: [
          {
            label: '+ Doladit pozici 3D dílu v Annotation Mode',
            prompt: 'Zapni v náhledu Annotation Mode, zakroužkuj konkrétní součástku nebo slot a připiš: Zvětši cílovou zónu pro snazší kliknutí myší a mírně posuň pozici osazené součástky tak, aby přesně seděla ve slotu.'
          },
          {
            label: '+ Zpřehlednit zadní konektory',
            prompt: 'Přidej na zadní panel počítačové skříně zřetelné barevné popisky konektorů (HDMI na grafice, USB na základní desce, 230 V na zdroji) a při výběru periferie plynule natoč kameru na zadní stranu PC.'
          },
          {
            label: '+ Přidat krátký závěrečný kvíz',
            prompt: 'Přidej po zapnutí počítače volitelné tlačítko „Rychlý test (5 otázek)“, který prověří, jestli žák správně přiřadí funkce k CPU, RAM, SSD, GPU a zdroji.'
          },
          {
            label: '+ Režim Prohlížečka (bez bodů)',
            prompt: 'Přidej do horní lišty přepínač „Prohlížečka“, který sestaví celý 3D počítač najednou a umožní žákům klikat na jednotlivé komponenty a číst si jejich popisy bez skóre.'
          }
        ]
      },
      {
        id: 'studio-u3',
        subject: 'Úroveň 3 · Učebnice kódu',
        subjectClass: 'u3',
        typeTitle: 'Interaktivní učebnice + Sandbox',
        shortExample: 'Skutečný Python v prohlížeči (WASM) · Od základů po kontejnery a OOP',
        demoUrl: 'https://gvimperk.github.io/Python-akademie/',
        demoLabel: 'Vyzkoušet Python Akademii',
        metaprompt: withBaseSandbox(
          '=== 2. ZADÁNÍ APLIKACE (doplňte vlastní jazyk, téma, počet kapitol a obtížnost) ===\n' +
          '• Název a jazyk: Interaktivní učebnice s volným sandboxem „[NÁZEV, např. Python Akademie / SQL Laboratoř / HTML & CSS Studio]“ pro jazyk [JAZYK, např. Python 3 / SQL (SQLite) / HTML + CSS + JS].\n' +
          '• Cílová skupina a obtížnost: [SKUPINA A ROZSAH OBTÍŽNOSTI, např. 1.–2. ročník SŠ, postupně od úplných začátečníků až po kontejnery a OOP].\n' +
          '• Hlavní rozvržení (maximální přehlednost):\n' +
          '  1) Horní lišta s přepínačem 2 režimů: „Kurz (Teorie + Úkoly)“ a „Volný Sandbox“ + ukazatel postupu splněných úloh.\n' +
          '  2) V režimu „Kurz“ přehledný 2panelový Split-Screen: vlevo zavíratelný strom kapitol a 2 záložky „Teorie“ (krátký výklad + klikací ukázka „Vyzkoušet v editoru“) a „Úkol“ (zadání bez spoilerů + stupňovaná nápověda pod tlačítky: Nápověda 1 → Nápověda 2 → Vzorové řešení); vpravo editor kódu, tlačítka Spustit / Zkontrolovat úkol / Stop / Obnovit, živá konzole a zelené/červené automatické testy.\n' +
          '  3) V režimu „Volný Sandbox“ plně otevřené hřiště s možností ukládat vlastní soubory v prohlížeči, [POČET, např. 3] startovací šablony a tlačítko pro stažení hotového kódu.\n' +
          '• Počet kapitol a graduální osnova (celkem [POČET KAPITOL, např. 6] kapitol, každá po [POČET ÚLOH, např. 3–4] stupňovaných úlohách s automatickými testy):\n' +
          '  1) [KAPITOLA 1 — úplné základy]\n' +
          '  2) [KAPITOLA 2 — rozhodování / filtrování]\n' +
          '  3) [KAPITOLA 3 — opakování / agregace]\n' +
          '  4) [KAPITOLA 4 — kolekce / spojování dat]\n' +
          '  5) [KAPITOLA 5 — funkce / pokročilejší struktury]\n' +
          '  6) [KAPITOLA 6 — pokročilá témata, např. OOP / návrh tabulek / interaktivní projekt]'
        ),
        samplePrompt: withBaseSandbox(
          '=== 2. ZADÁNÍ APLIKACE ===\n' +
          'Vytvoř vysoce přehlednou interaktivní výukovou aplikaci „Python Akademie (Od základů po kontejnery a OOP)“ se skutečným spouštěním Pythonu přímo v prohlížeči.\n\n' +
          '• Dva přehledné režimy v horní liště:\n' +
          '  1) „Kurz (Teorie + Úkoly)“ — řízené učení po kapitolách se sledováním postupu (X / 18 splněných úloh) uloženým v prohlížeči.\n' +
          '  2) „Volný Sandbox“ — plně otevřené programovací hřiště bez omezení, s možností vytvářet/ukládat vlastní .py skripty v localStorage, načíst 3 startovací šablony (Prázdný skript, Práce se slovníkem a seznamem, Ukázka OOP třídy) a stáhnout svůj kód jako .py soubor.\n\n' +
          '• Maximálně přehledné 2panelové rozhraní v režimu Kurz:\n' +
          '  - Levý panel: Zavíratelný strom 6 kapitol s postupným odškrtáváním a u každé úlohy 2 čisté záložky:\n' +
          '    • „Teorie“ — stručný, srozumitelný výklad s tahákem syntaxe a tlačítkem „Vyzkoušet ukázku v editoru“.\n' +
          '    • „Úkol“ — jasné zadání bez spoilerů, ukázka očekávaného výstupu a stupňovaná podpora skrytá pod tlačítky: „💡 Nápověda 1“ → „💡 Nápověda 2“ → „🔑 Zobrazit vzorové řešení“.\n' +
          '  - Pravý panel: Editor kódu se zvýrazněním Python syntaxe a číslováním řádků, tlačítka „▶ Spustit“, „✓ Zkontrolovat úkol“, „⏹ Stop“ a „↺ Obnovit zadání“. Dole přehledná konzole (s polem vstupů pro input() a českými radami k chybám) a panel automatických testů (zelené fajfky za každý splněný test → po splnění všech testů se úloha odškrtne a nabídne přechod na další).\n\n' +
          '• Graduální osnova 6 kapitol (v každé 3 stupňované úlohy od zahřívací po samostatnou výzvu = 18 plně otestovaných úloh):\n' +
          '  1) Kapitola 1 – Výstup, proměnné a výpočty: print(), proměnné, int/float/str, f-stringy a jednoduché výpočty.\n' +
          '  2) Kapitola 2 – Vstup a větvení: input(), převod int(), podmínky if / elif / else, porovnávání a logické operátory.\n' +
          '  3) Kapitola 3 – Cykly for a while: range(), opakování akcí, sčítání v cyklu a podmínkový cyklus while.\n' +
          '  4) Kapitola 4 – Kontejnery I (Seznamy a text): list, indexace, append(), procházení cyklem, len/sum/min/max a metody řetězců (strip, split).\n' +
          '  5) Kapitola 5 – Funkce a Kontejnery II (Slovníky, n-tice, množiny): def/return, slovníky dict (klíč–hodnota), tuple, set a ošetření chyb try/except.\n' +
          '  6) Kapitola 6 – Základy OOP (Třídy a objekty): definice class, konstruktor __init__, parametr self, atributy a metody instance, seznam objektů a jednoduchý příklad dědičnosti.'
        ),
        iterateTips: [
          {
            label: '+ Přidat další kapitolu (např. JSON a soubory)',
            prompt: 'Přidej do src/data/chapters/ novou Kapitolu 7 „Práce s JSON a daty“ se 3 stupňovanými úlohami, teorií, nápovědami a automatickými testy a napoj ji do osnovy.'
          },
          {
            label: '+ Přidat více úloh do existující kapitoly',
            prompt: 'Rozšiř Kapitolu 6 (Základy OOP) o další 3 praktické úlohy (např. Bankovní účet s vkladem a výběrem, Herní postava s útokem a HP) včetně automatických testů.'
          },
          {
            label: '+ Přidat vizuální paměť proměnných',
            prompt: 'Přidej do konzole volitelnou záložku „Proměnné“, která po doběhnutí skriptu přehledně zobrazí tabulku výsledných proměnných, jejich datového typu a hodnoty.'
          },
          {
            label: '+ Převést celou učebnici na SQL (sql.js)',
            prompt: 'Zachovej stejné 2panelové rozhraní a postup žáka, ale vyměň Pyodide engine za sql.js (SQLite WASM) se 3 školními tabulkami (zaci, predmety, znamky) a 6 kapitolami SQL od SELECT po JOIN a GROUP BY.'
          }
        ]
      },
      {
        id: 'studio-u4',
        subject: 'Úroveň 4 · Živá třída',
        subjectClass: 'u4',
        typeTitle: 'Živá třídní hra s databází',
        shortExample: 'QR kód + Firebase Spark (0 Kč) · Vzor: 3D Cartoon Boss Fight',
        demoUrl: 'https://gvimperk.github.io/Tridni-Boss-Fight/',
        demoLabel: 'Vyzkoušet 3D Boss Fight',
        metaprompt: withBaseRealtime(
          '[NAZEV-SLOZKY-V-DB, např. tridni-kviz]',
          '=== 3. ZADÁNÍ APLIKACE (doplňte vlastní představu v závorkách) ===\n' +
          '• Název a koncept: Živá třídní 3D Cartoon aplikace „[NÁZEV HRY, např. Třídní Boss Fight / Vesmírný závod týmů / Živá hlasovací aréna]“ pro [CÍLOVOU SKUPINU, např. 2. stupeň ZŠ a SŠ].\n' +
          '• Role a připojení:\n' +
          '  - Učitel na projektoru zakládá místnost se 4místným kódem a velkým QR kódem (parametr ?join=XXXX automaticky předvyplní kód na mobilu žáka).\n' +
          '  - Žáci na mobilech/PC bez registrace zadají jen přezdívku a vyberou barvu/ikonku avataru.\n' +
          '• 3D vizuální motiv na tabuli: [POPIS 3D SCÉNY NEBO POSTAV, např. 3 volitelní 3D kreslení Bossové / 3D rakety týmů] s plynulými animacemi, reakcemi na odpovědi třídy a finální oslavou.\n' +
          '• Průběh kola a typy úkolů: [TYPY OTÁZEK, např. A/B/C/D, Pravda/Mýtus, číselný odhad] + živé počítadlo odpovědí, odpočet času a společný bonus při vysoké úspěšnosti třídy.\n' +
          '• Obsah a správa: [POČET, např. 3] vestavěné sady po [POČET, např. 8] otázkách na témata [TÉMATA] + vestavěný Editor otázek, Import/Export .json a ukládání do sdílené školní knihovny pod učitelským PINem [PIN, např. 2026].'
        ),
        samplePrompt: withBaseRealtime(
          'boss-fight',
          '=== 3. ZADÁNÍ APLIKACE ===\n' +
          'Vytvoř kooperativní třídní kvízovou 3D hru „Třídní Boss Fight (3D Cartoon)“, ve které celá třída společně bojuje proti obřímu 3D kreslenému Bossovi na tabuli.\n\n' +
          '• Úvodní výběr role a rychlé připojení přes QR kód:\n' +
          '  - Dvě výrazné karty: „Jsem učitel (Tabule / Projektor)“ a „Jsem žák (Mobil / PC)“.\n' +
          '  - Pokud adresa obsahuje parametr ?join=XXXX (z naskenovaného QR kódu), otevře se rovnou přihlášení žáka s předvyplněným kódem místnosti — žák jen zadá přezdívku (max. 20 znaků), vybere si barvu/ikonku avataru a klikne „Vstoupit do boje“.\n\n' +
          '• Výběr ze 3 vysoce detailních 3D kreslených Bossů (učitel vybere před startem):\n' +
          '  1) „Malware Drak“ — fialovo-tyrkysový kybernetický drak s rohy, svítícíma očima, mávajícími vícedílnými křídly, šupinatým ocasem a zářícím energetickým jádrem na hrudi.\n' +
          '  2) „Brute-Force Titan“ — oranžovo-ocelový obří robotický golem s masivními rameny, LED hledím měnícím výraz očí podle stavu, rotujícím reaktorem na hrudi a vznášejícími se pěstmi.\n' +
          '  3) „Ransom-Kraken“ — limetkovo-purpurový zmutovaný megavirus s pulzujícími ostny, rotujícími prstenci zámků, třemi komiksovými očima a vlnícími se 3D chapadly.\n' +
          '  - Každý Boss má plynulé klidové animace (dýchání, mrkání, levitace), výraznou reakci na zásah (záblesk, škubnutí, třes kamery, jiskry a vyskakující čísla poškození) a dramatickou animaci porážky s explozí 3D konfet.\n\n' +
          '• Průběh hry na tabuli (Učitel) a na mobilech (Žáci):\n' +
          '  1) Lobby: Na tabuli svítí velký QR kód, 4místný kód místnosti, živé bubliny připojených žáků, výběr sady otázek, délka kola (15 / 20 / 30 s), přepínač „Demo s boty“ a tlačítko „Spustit bitvu“.\n' +
          '  2) Průběh kola (mix 3 typů otázek): výběr A/B/C/D (4 velké barevné komiksové karty), Pravda / Mýtus a číselný odhad na posuvníku (body podle přesnosti). Nahoře na 3D aréně je ukazatel HP Bosse (přepočítaný podle počtu žáků tak, aby šel Boss porazit při ~70–75 % úspěšnosti třídy), ukazatel Štítu třídy a počítadlo odpovědí (např. 18 / 24).\n' +
          '  3) Vyhodnocení kola na 3D tabuli: Po skončení odpočtu se ukáže správná odpověď se stručným českým vysvětlením a rozložením odpovědí třídy. Ze spodní části 3D arény vyletí barevné energetické střely za každého žáka, který odpověděl správně, a zasáhnou Bosse (se jmény nejrychlejších střelců a čísly poškození). Při úspěšnosti alespoň 80 % třídy se spustí „SUPERÚTOK TŘÍDY!“ (zlatý paprsek, 1,5× bonusové poškození a velký částicový výbuch). Špatné odpovědi spustí krátký protiútok Bosse proti Štítu třídy.\n' +
          '  4) Konec bitvy a ocenění: Po poražení Bosse (nebo dohrání poslední otázky) se zobrazí slavnostní pódium a 3 motivační individuální ocenění bez zostuzení posledních míst: „Nejsilnější střelec“, „Nejpřesnější hráč“ a „Nejdelší série“ + tlačítka „Nová bitva“ a „Ukončit místnost“.\n\n' +
          '• 3 vestavěné sady otázek + Editor a společná školní knihovna:\n' +
          '  - 3 hotové sady po 8 otázkách pro ZŠ/SŠ (mix A/B/C/D, Pravda/Mýtus a odhad): „Hardware a počítače“, „Kyberbezpečnost“ a „Internet a sítě“.\n' +
          '  - Tlačítko „Editor a knihovna sad“: přehledný editor otázek, Import/Export jako .json, tlačítko „Zkopírovat AI prompt pro vytvoření nové sady otázek“ (učitel jakéhokoliv předmětu si vygeneruje JSON za 10 s a vloží ho do hry) a tlačítko „Uložit do společné školní knihovny“ (chráněné učitelským PINem 2026), aby sadu ihned viděli i kolegové.'
        ),
        iterateTips: [
          {
            label: '+ Zvýraznit 3D Cartoon detaily Bosse',
            prompt: 'Zvyrazni komiksové černé obrysy (inverted hull) a přidej všem třem 3D Bossům bohatší detaily, plynulejší animaci zásahu a výraznější zlatý paprsek při Superútoku třídy.'
          },
          {
            label: '+ Přidat sadu otázek z jiného předmětu',
            prompt: 'Přidej do src/data/ další hotovou sadu 8 otázek na téma „Dějepis – 20. století“ (nebo jiný předmět podle učitele) se stejným mixem typů otázek.'
          },
          {
            label: '+ Vylepšit čitelnost mobilní karty žáka',
            prompt: 'Zvětši tlačítka odpovědí na obrazovce žáka na mobilu pro pohodlné klikání palcem a přidej výraznou barevnou animaci po zásahu Bosse i zobrazení aktuální série (combo).'
          },
          {
            label: '+ Export výsledků třídy (CSV)',
            prompt: 'Přidej na závěrečnou obrazovku učitele tlačítko „Stáhnout přehled (.csv)“, které uloží úspěšnost u jednotlivých otázek pro rychlou zpětnou vazbu z hodiny.'
          }
        ]
      }
    ]
  });
})();
