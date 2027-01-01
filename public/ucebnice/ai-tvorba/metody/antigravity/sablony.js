/* ==========================================================================
   Metoda 3: Google Antigravity — šablony projektů pro lokálního AI agenta
   Ukázka 1: Celá webová učebnice pro předmět (3 prompty + AGENTS.md)
   Ukázka 2: Moderní 2.5D Indie hra s vlastním enginem (Three.js + PBR + Bloom)
   Ukázka 3: Nativní výuková aplikace pro Windows (Python + PySide6 → .exe)
   Ukázka 4: Designérská 3D & USB kamera aplikace (Sketch-to-3D → .STL / .exe)
   ========================================================================== */

(function () {
  'use strict';

  var PORTAL_FOUNDATION_PROMPT =
    '=== PROMPT 1: ZÁKLAD WEBOVÉ UČEBNICE (univerzální kostra) ===\n' +
    'V této prázdné složce vytvoř základ moderní webové učebnice, do které později nastavím vlastní předmět a budu postupně přidávat kapitoly. Zatím nevytvářej žádný konkrétní předmět ani obsah — jen prázdnou, plně funkční kostru připravenou k rozšiřování.\n\n' +
    '• Technologie a provoz zdarma (0 Kč):\n' +
    '  - Použij Vite + React + TypeScript + Tailwind CSS + jednoduché ikony (lucide-react).\n' +
    '  - Aplikace běží čistě v prohlížeči bez placených API a bez vlastního serveru.\n' +
    '  - Připrav projekt na bezproblémový běh na GitHub Pages (relativní cesty base: "./" a routování přes hash #, aby fungovalo tlačítko Zpět v prohlížeči i obnovení stránky F5 bez chyby 404).\n' +
    '  - Celé rozhraní piš česky a nepoužívej nativní vyskakovací okna alert()/confirm().\n\n' +
    '• Rozšiřitelná struktura a navigace:\n' +
    '  - Odděl nastavení předmětu, seznam kapitol a samotný obsah kapitol — každá budoucí kapitola bude mít vlastní složku a krátké, přehledné soubory.\n' +
    '  - Vytvoř čistý, responzivní rozcestník (vyhledávání, filtrování podle témat, přehled splněných kapitol uložený v prohlížeči) s moderním vzhledem, který půjde v dalším kroku snadno přebarvit podle předmětu.\n' +
    '  - Připrav jednotný obal stránky kapitoly s jasným tlačítkem „Zpět na rozcestník“ (aby se žák vždy jedním kliknutím vrátil zpět z jakékoliv kapitoly), nadpisem a volitelnými záložkami, plus sdílený kvízový modul pro procvičování s okamžitým vysvětlením správné odpovědi.\n\n' +
    '• Paměť projektu pro další prompty:\n' +
    '  - Vytvoř v kořeni soubor AGENTS.md, kam stručně zapíšeš strukturu složek, pravidla jednotného vzhledu, navigaci zpět a postup, jak později nastavit předmět a přidávat nové kapitoly.\n\n' +
    '• Ověření:\n' +
    '  - Nainstaluj balíčky, spusť build bez chyb a ověř v prohlížeči, že prázdný rozcestník učebnice čistě naběhne bez chyb v konzoli.';

  var GAME_25D_ENGINE_PROMPT =
    '=== PROMPT 1: VLASTNÍ 2.5D HERNÍ ENGINE + MODERNÍ EFEKTY (univerzální základ bez Unity/Godotu) ===\n' +
    'Jsi seniorní 3D/WebGL game developer a grafik. V této prázdné složce postav od nuly modulární, moderní 2.5D akční herní engine (klasická přesná 2D side-scroller hratelnost v plně 3D osvětleném PBR světě se zářícími efekty — ŽÁDNÝ pixel-art!).\n\n' +
    '• Technologie a spolehlivý běh (0 Kč, bez externích assetů):\n' +
    '  - Vite + React + TypeScript + Tailwind CSS + lucide-react + čistá knihovna three (@types/three) včetně RoomEnvironment a post-processingu EffectComposer + RenderPass + UnrealBloomPass.\n' +
    '  - NEPOUŽÍVEJ @react-three/fiber ani žádné externí .glb/.png/.mp3 soubory (veškeré modely a textury generuj procedurálně přes Three.js PBR geometrie a THREE.CanvasTexture, aby build neměl jedinou 404 chybu).\n' +
    '  - Ve vite.config.ts nastav base: "./", přidej inline SVG favicon, NEPOUŽÍVEJ AI API klíče ani alert()/confirm(). Vše česky.\n\n' +
    '• Modulární architektura enginu (src/engine/ — zákaz monolitů nad 400 řádků):\n' +
    '  1) GameLoop.ts — stabilní 60 FPS smyčka s pevným fyzikálním krokem (fixedDt = 1/60), podporou hit-stop (mikro-zpomalení při kritickém zásahu) a dynamického slow-motion (timeScale).\n' +
    '  2) InputManager.ts — bleskurychlé ovládání klávesnicí (pohyb, 8směrné míření i za běhu, skok, lehnutí, proskočení tenkou plošinou dolů ↓ + Skok, střelba) + podpora Gamepad API (připraveno pro 2 hráče).\n' +
    '  3) Physics2D.ts — přesné 2D AABB kolize v rovině X/Y: pevné stěny, jednostranné one-way plošiny, rozpadající se mosty, pohyblivé plošiny a čisté hitboxy střel i zásahů.\n' +
    '  4) SceneRenderer.ts — moderní 2.5D kamera zboku s mírnou perspektivní hloubkou, PBR materiály (broušený kov, matná ocel, zářící emise), ACESFilmicToneMapping, PCFSoftShadowMap stíny, hloubková mlha (FogExp2), dynamická bodová světla záblesků výstřelů/explozí a post-processing UnrealBloomPass (plus přepínač kvality efektů Vysoká / Úsporná).\n' +
    '  5) ParticleVfx.ts — výkonný poolovaný 3D efektový systém (stabilních 60 FPS): záblesky hlavně (muzzle flash), odskakující žhavé 3D nábojnice s gravitací, jiskry odrážející se od podlahy, kouřové stopy, rozpínající se 3D rázové vlny (shockwave rings) a atmosférický šikmý déšť s občasnými blesky v hloubce.\n' +
    '  6) CameraRig.ts — plynulé sledování hráče s předstihem ve směru pohybu, dynamickým screen shake při explozích a filmovým oddálením u Boss arén.\n' +
    '  7) ArticulatedHero.ts — moderní 3D kloubová postava kyber-vojáka (kovové brnění, zářící hledí, plynulé animace nohou při běhu, otočné salto ve skoku, lehnutí na zem a hlaveň přesně sledující všech 8 směrů střelby se zpětným rázem).\n\n' +
    '• Registr úrovní a hratelná testovací aréna (src/levels/):\n' +
    '  - Vytvoř src/levels/registry.ts pro snadné přidávání dalších úrovní (1 úroveň = 1 modul v src/levels/).\n' +
    '  - Postav krátkou hratelnou testovací 2.5D arénu (00-arena.ts) s plošinami, deštěm, 2 zářícími terči a 1 testovací věží, aby šlo ihned ověřit 8směrnou střelbu, Bloom záři, jiskry, nábojnice a screen shake.\n\n' +
    '• Trvalá paměť (AGENTS.md + doc/history.md), GitHub Pages a ověření:\n' +
    '  - Vytvoř AGENTS.md s architekturou src/engine/, zákazem @react-three/fiber a monolitů (> 400 řádků), postupem přidání nové zbraně / nepřítele / 2.5D úrovně / Bosse a povinnou kontrolou npm run build.\n' +
    '  - Vytvoř doc/history.md a .github/workflows/deploy.yml (node-version: 22, npm install --legacy-peer-deps, npm run build, GitHub Pages actions v5/v3/v4).\n' +
    '  - Spusť npm install, ověř TypeScript i npm run build bez chyb, otevři hru v prohlížeči a potvrď plynulý běh bez chyb v konzoli.';

  var NATIVE_CAM_3D_FOUNDATION_PROMPT =
    '=== PROMPT 1: TECHNICKÝ ZÁKLAD — USB KAMERA + INTERAKTIVNÍ 3D NÁHLED (Python + OpenCV + PySide6) ===\n' +
    'V této prázdné složce vytvoř čistý, modulární základ nativní desktopové aplikace pro Windows v Pythonu, který propojuje živou USB webkameru (s podporou ArUco značek), kreslení/doladění myší a lehký interaktivní 3D náhled.\n\n' +
    '• Technologie a spolehlivý běh na každém školním PC (0 Kč, 100 % offline):\n' +
    '  - Python 3 + PySide6 (moderní, čisté světlé designérské UI v bezchybné češtině, vysoká čitelnost na projektoru) + opencv-python (včetně cv2.aruco) + numpy.\n' +
    '  - Vytvoř virtuální prostředí (.venv), requirements.txt a přehlednou modulární složku src/ (kamera na pozadí, zpracování obrazu, 3D geometrie a export, lehký 3D prohlížeč, UI — krátké čisté soubory bez monolitů).\n' +
    '  - NEPOUŽÍVEJ těžký PyTorch, QtWebEngine ani problematické PyOpenGL ovladače — interaktivní 3D náhled vykresluj čistě softwarově v PySide6 (QPainter + numpy: 3D rotace myší, přiblížení kolečkem, perspektivní projekce, hloubkové řazení trojúhelníků a realistické světelné stínování se zrcadlovými odlesky), aby fungoval 60 FPS na každém Windows PC a šel zabalit do malého .exe.\n\n' +
    '• Základní funkční kostra okna (2 čisté panely vedle sebe):\n' +
    '  - Levý panel (Vstup): výběr dostupné USB kamery v samostatném vlákně (QThread, aby okno nikdy nezamrzlo), detekce 4 rohových ArUco značek pro narovnání papíru, přepínač „Kreslit myší (bez kamery)“ a tlačítko „Nahrát obrázek“ — při chybějící kameře aplikace nikdy nespadne, ale plynule přepne na kreslení myší.\n' +
    '  - Pravý panel (3D náhled): připravené interaktivní 3D plátno s otáčením myší, zoomem kolečkem, volbou barevného povrchu a resetem pohledu (v tomto 1. kroku zobraz jen jednoduchý zkušební 3D tvar pro ověření plynulého otáčení).\n\n' +
    '• Paměť projektu a ověření:\n' +
    '  - Vytvoř v kořeni AGENTS.md s pravidly architektury (modulární src/, čisté světlé designérské UI bez přeplácání, asynchronní kamera s fallbackem bez kamery, lehký 3D QPainter renderer a vodotěsný binární .STL export s osou Z nahoru).\n' +
    '  - Nainstaluj balíčky do .venv, spusť aplikaci a ověř plynulý chod kamery / režimu bez kamery i plynulé 3D otáčení myší bez chyb v konzoli.';

  window.AiTvorbaRegistry.registerTemplates('antigravity', {
    apps: [
      {
        id: 'antigravity-portal',
        subject: 'Ukázka 1 · Předmětový portál',
        subjectClass: 'cj',
        typeTitle: 'Celá webová učebnice pro předmět',
        shortExample: '3krokový postup: 1. Univerzální základ + AGENTS.md → 2. Předmět (Dějepis) → 3. Kapitoly (Karel IV.)',
        demoUrl: 'https://gvimperk.github.io/Dejepis-Lab/',
        demoLabel: 'Vyzkoušet učebnici Dějepisu',
        prepTitle: 'Krok 0 · Postup na PC před odesláním 1. promptu',
        prepSteps: [
          {
            title: 'Prostředí na PC',
            text: 'Nainstalujte [[Node.js (LTS)]] a [[Google Antigravity]] (příp. Git pro GitHub).'
          },
          {
            title: 'Prázdná složka',
            text: 'Vytvořte složku bez diakritiky (např. [[MojeUcebnice]]).'
          },
          {
            title: 'Otevření v Antigravity',
            text: 'Otevřete složku přes [[Open Folder]] a spusťte nový chat.'
          },
          {
            title: '3 prompty postupně',
            text: 'Odešlete [[Prompt 1]] (základ) → [[Prompt 2]] (předmět) → [[Prompt 3]] (kapitola).'
          }
        ],
        sampleTabLabel: 'Vzor: Dějepis (3 prompty)',
        templateTabLabel: 'Šablona: Vlastní předmět (3 prompty)',
        sampleSwitcherLabel: 'Krok v Antigravity:',
        templateSwitcherLabel: 'Krok v Antigravity:',
        samplePrompts: [
          {
            label: '1. Technický základ (univerzální)',
            subtitle: 'Krok 1 / 3 — Postaví prázdnou rozšiřitelnou kostru učebnice s návratem zpět, sdíleným kvízem a pravidly AGENTS.md',
            hint: 'Univerzální základ — zkopírujte beze změny do prázdné složky',
            prompt: PORTAL_FOUNDATION_PROMPT
          },
          {
            label: '2. Předmět: Dějepis',
            subtitle: 'Krok 2 / 3 — Nastaví prázdnou kostru na vlastní učebnici dějepisu s teplou paletou, 4 bloky a strukturou kapitol',
            hint: 'Odešlete po dokončení Promptu 1 ve stejném projektu',
            prompt:
              '=== PROMPT 2: NASTAVENÍ PŘEDMĚTU (Dějepis) ===\n' +
              'Přečti si AGENTS.md a nastav tuto učebnici pro konkrétní předmět (zatím nevytvářej samotné kapitoly — jen uprav identitu, barvy, bloky a výchozí strukturu kapitol):\n\n' +
              '• Název učebnice a předmět: „Interaktivní učebnice dějepisu“ (předmět Dějepis).\n' +
              '• Cílová skupina a styl: 2. stupeň ZŠ a SŠ — přehledné souvislosti, příčiny a důsledky bez zbytečného biflování.\n' +
              '• Barvy a vzhled: Teplá historická paleta (hlavní akcent zlatohnědá/jantarová #b45309, doplňková tmavě břidlicová #1e293b) — slaď barvy rozcestníku, titulek stránky i ikonu webu.\n' +
              '• Struktura kapitol: Každá kapitola má tlačítko „Zpět na rozcestník“ a 3 záložky — „Teorie“, „Interaktivní ukázka“ a „Procvičování“ (vše volně přístupné bez hesla).\n' +
              '• Tematické bloky na rozcestníku:\n' +
              '  1) Středověk\n' +
              '  2) Novověk\n' +
              '  3) 19. století\n' +
              '  4) 20. století\n' +
              '• Dokončení: Zapiš zvolenou identitu, bloky a strukturu kapitol do AGENTS.md, ověř build bez chyb a zkontroluj vzhled rozcestníku v prohlížeči.'
          },
          {
            label: '3. Kapitola 1: Karel IV.',
            subtitle: 'Krok 3 / 3 — Přidá první kompletní kapitolu (Teorie · Interaktivní SVG mapa 1344–1378 · Procvičování)',
            hint: 'Stejný princip pak opakujete pro Kapitolu 2, 3, 4… po celý rok',
            prompt:
              '=== PROMPT 3: PŘIDÁNÍ KAPITOLY (Kapitola 1 · Karel IV.) ===\n' +
              'Přečti si AGENTS.md. Podle pravidel projektu vytvoř novou kapitolu ve vlastní složce s tlačítkem „Zpět na rozcestník“ a zvolenými 3 záložkami (Teorie | Interaktivní ukázka | Procvičování):\n\n' +
              '• Číslo, blok a název: Kapitola 1 · blok „Středověk“ · název „Karel IV. a Zlatý věk Koruny české“.\n' +
              '• Záložka 1 – Teorie: Přehledné výkladové karty (cesta na trůn, Země Koruny české, zakladatelské činy v Praze, Zlatá bula 1356, význam pro Evropu), časová osa klíčových letopočtů a stručný slovníček pojmů.\n' +
              '• Záložka 2 – Interaktivní ukázka: Čistě vektorová interaktivní „Mapa Prahy a říše Karla IV.“ propojená s posuvníkem letopočtů (1344–1378). Po kliknutí na jednotlivé památky a milníky (Katedrála sv. Víta, Univerzita Karlova, Nové Město pražské, Karlštejn, Karlův most, Hladová zeď) se zobrazí rok, původní účel, zajímavost a stav dnes; posuvník let postupně rozsvěcí stavby v pořadí jejich vzniku.\n' +
              '• Záložka 3 – Procvičování: 8 pestrých otázek ve sdíleném kvízovém modulu (s okamžitým vysvětlením správné odpovědi) zaměřených na souvislosti, příčiny a důsledky.\n' +
              '• Dokončení: Zaregistruj kapitolu na rozcestník, doplň stručný přehled hotové kapitoly do AGENTS.md, ověř build bez chyb a v prohlížeči otestuj všechny záložky, kvíz i návrat zpět na rozcestník.'
          }
        ],
        templatePrompts: [
          {
            label: '1. Technický základ (beze změny)',
            subtitle: 'Krok 1 / 3 — Univerzální základ bez vazby na konkrétní předmět: funguje pro Fyziku, Dějepis, Biologii i Informatiku',
            hint: 'Univerzální základ — zkopírujte beze změny do prázdné složky',
            highlightPlaceholders: false,
            prompt: PORTAL_FOUNDATION_PROMPT
          },
          {
            label: '2. Nastavení vlastního předmětu',
            subtitle: 'Krok 2 / 3 — Doplňte název vlastní učebnice, barvy, záložky kapitol a tematické bloky',
            hint: 'Přepište zvýrazněná pole v [závorkách] a odešlete po Promptu 1',
            prompt:
              '=== PROMPT 2: NASTAVENÍ PŘEDMĚTU (doplňte v závorkách) ===\n' +
              'Přečti si AGENTS.md a nastav tuto učebnici pro konkrétní předmět (zatím nevytvářej samotné kapitoly — jen uprav identitu, barvy, bloky a výchozí strukturu kapitol):\n\n' +
              '• Název učebnice a předmět: „[NÁZEV UČEBNICE, např. Učebnice fyziky / Atlas biologie / Dějepis online]“ (předmět [PŘEDMĚT]).\n' +
              '• Cílová skupina a styl: [ROČNÍK A ŠKOLA, např. 8.–9. třída ZŠ / 1.–2. roč. SŠ] — [STYL VÝKLADU, např. názorně na příkladech z praxe].\n' +
              '• Barvy a vzhled: [BARVA A STYL, např. čistě modrá #0284c7 / smaragdově zelená #059669 / teplá jantarová #b45309] — slaď barvy rozcestníku, titulek stránky i ikonu webu.\n' +
              '• Struktura kapitol: Každá kapitola má tlačítko „Zpět na rozcestník“ a záložky: [ZÁLOŽKY, např. Teorie | Interaktivní ukázka | Procvičování, nebo jen Výklad | Cvičení].\n' +
              '• Tematické bloky na rozcestníku:\n' +
              '  1) [BLOK 1, např. Mechanika / Starověk / Buňka]\n' +
              '  2) [BLOK 2, např. Elektřina / Středověk / Rostliny]\n' +
              '  3) [BLOK 3, např. Optika / Novověk / Živočichové]\n' +
              '  4) [BLOK 4, např. Moderní fyzika / 20. století / Člověk]\n' +
              '• Dokončení: Zapiš zvolenou identitu, bloky a strukturu kapitol do AGENTS.md, ověř build bez chyb a zkontroluj vzhled rozcestníku v prohlížeči.'
          },
          {
            label: '3. Přidání libovolné kapitoly',
            subtitle: 'Krok 3 / 3 — Opakovatelný prompt pro Kapitolu 1, 2, 3… (můžete do chatu rovnou přetáhnout vlastní PDF)',
            hint: 'Přepište pole v [závorkách] a opakujte pro každou další kapitolu',
            prompt:
              '=== PROMPT 3: PŘIDÁNÍ KAPITOLY (opakujte pro Kapitolu 1, 2, 3…) ===\n' +
              'Přečti si AGENTS.md. Podle pravidel projektu vytvoř novou kapitolu ve vlastní složce s tlačítkem „Zpět na rozcestník“ a dohodnutými záložkami:\n\n' +
              '• Číslo, blok a název: Kapitola [ČÍSLO, např. 1] · blok „[NÁZEV BLOKU]“ · název „[NÁZEV KAPITOLY]“.\n' +
              '• Podklady a návaznost: [Buď „Vycházej z přiloženého PDF/Wordu v chatu“, nebo vypište 4–5 klíčových bodů učiva] a naváž na předchozí kapitoly.\n' +
              '• Obsah teorie: Stručné výkladové karty, klíčové pojmy a srozumitelné příklady pro cílový ročník.\n' +
              '• Interaktivní část: Vytvoř [POPIS UKÁZKY, např. interaktivní vektorovou mapu / klikací schéma / simulátor s posuvníky / časovou osu] čistě klientsky bez externích obrázků.\n' +
              '• Procvičování: [POČET, např. 8] otázek ve sdíleném kvízovém modulu s okamžitým vysvětlením správné odpovědi.\n' +
              '• Dokončení: Zaregistruj kapitolu na rozcestník, doplň stručný přehled hotové kapitoly do AGENTS.md, ověř build bez chyb a v prohlížeči otestuj všechny záložky, kvíz i návrat zpět na rozcestník.'
          }
        ],
        iterateTips: [
          {
            label: '+ Přidat Kapitolu 2 z přiloženého PDF',
            prompt: 'Přečti si AGENTS.md. Podle přiloženého PDF v chatu a vzoru Kapitoly 1 přidej Kapitolu 2 se stejnou strukturou záložek, kvízem i tlačítkem Zpět na rozcestník, zaregistruj ji na rozcestník a ověř build bez chyb.'
          },
          {
            label: '+ Zkontrolovat všechny kapitoly v prohlížeči',
            prompt: 'Spusť lokální server, otevři učebnici v prohlížeči, proklikej rozcestník, filtr bloků, všechny záložky, dokončení kvízu i návrat zpět na rozcestník a oprav případné chyby v konzoli.'
          },
          {
            label: '+ Doplnit vizuální detaily v interaktivní ukázce',
            prompt: 'Vylepši čitelnost a vizuální detaily v interaktivní ukázce aktuální kapitoly tak, aby se skvěle ovládala myší na projektoru i prstem na mobilu, a ověř build bez chyb.'
          },
          {
            label: '+ Připravit čistý tisk teorie (A4)',
            prompt: 'Doplň do hlavičky kapitoly tlačítko „Vytisknout shrnutí“ a čistý styl pro tisk (@media print), který skryje navigaci a vytiskne přehledný studijní list na A4.'
          }
        ]
      },
      {
        id: 'antigravity-game',
        subject: 'Ukázka 2 · 2.5D Indie hra',
        subjectClass: 'hra',
        typeTitle: 'Moderní 2.5D akční hra (vlastní engine)',
        shortExample: 'Bez Unity/Godotu · Moderní 3D efekty a osvětlení · Vzor: Neo-Contra 2.5D (3 úrovně, Bossové, Co-op)',
        prepTitle: 'Krok 0 · Postup na PC před odesláním 1. promptu',
        prepSteps: [
          {
            title: 'Prostředí na PC',
            text: 'Nainstalujte [[Node.js (LTS)]] a [[Google Antigravity]] (příp. Git pro GitHub).'
          },
          {
            title: 'Prázdná složka',
            text: 'Vytvořte složku bez diakritiky (např. [[NeoContra25D]]).'
          },
          {
            title: 'Otevření v Antigravity',
            text: 'Otevřete složku přes [[Open Folder]] a spusťte nový chat.'
          },
          {
            title: '3 prompty postupně',
            text: 'Odešlete [[Prompt 1]] (2.5D engine) → [[Prompt 2]] (úrovně & Bossové) → [[Prompt 3]] (audio & Co-op).'
          }
        ],
        sampleTabLabel: 'Vzor: Neo-Contra 2.5D (3 prompty)',
        templateTabLabel: 'Šablona: Vlastní 2.5D hra (3 prompty)',
        sampleSwitcherLabel: 'Krok v Antigravity:',
        templateSwitcherLabel: 'Krok v Antigravity:',
        samplePrompts: [
          {
            label: '1. 2.5D Engine + efekty (univerzální)',
            subtitle: 'Krok 1 / 3 — Postaví vlastní 2.5D PBR + UnrealBloomPass herní engine, kloubového hrdinu, částice, fyziku a AGENTS.md',
            hint: 'Univerzální 2.5D základ bez pixel-artu — zkopírujte beze změny',
            prompt: GAME_25D_ENGINE_PROMPT
          },
          {
            label: '2. Neo-Contra: Zbraně, 3 úrovně & Bossové',
            subtitle: 'Krok 2 / 3 — Přidá kapsle se zbraněmi (S/L/M/F/B), 3 moderní 2.5D úrovně, vybuchující mosty a 3 vícefázové Bosse',
            hint: 'Odešlete po dokončení Promptu 1 ve stejném projektu',
            prompt:
              '=== PROMPT 2: HERNÍ SVĚT „NEO-CONTRA 2.5D“ (Zbraně, 3 úrovně a Bossové) ===\n' +
              'Přečti si AGENTS.md a doc/history.md. Na postaveném 2.5D PBR/Bloom enginu vybuduj plnohodnotnou moderní run-and-gun hru „Neo-Contra 2.5D“ (vysoká kvalita efektů, žádný pixel-art):\n\n' +
              '• Systém zbraní z létajících 3D kapslí (po sestřelení vypadne zářící kapsle s písmenem):\n' +
              '  - Výchozí: Pulzní útočná puška.\n' +
              '  - S (Spread Gun): 5 zářících oranžovo-rudých plazmových střel vějířovitě — královská zbraň s výrazným zábleskem hlavně.\n' +
              '  - M (Machine Gun): vysoká kadence, dlouhé trasírky a déšť odskakujících nábojnic.\n' +
              '  - L (Laser): silný azurový neonový paprsek s Bloom září pronikající nepřáteli.\n' +
              '  - F (Plasma Fireball): rotující ohnivé koule s malou rázovou vlnou při dopadu.\n' +
              '  - B (Energetický štít): rotující poloprůhledný 3D hexagonální štít na 12 s.\n\n' +
              '• 3 moderní 2.5D úrovně (každá jako samostatný modul v src/levels/):\n' +
              '  1) Úroveň 1 – Bouřková džungle & Vybuchující most: 3D džungle s mlhou, šikmý déšť, občasný blesk, hlídkující kyber-vojáci, výsuvné věže ze země, legendární ocelový most vybuchující článek po článku pod nohama hráče + Boss 1 „Aegis Gate“ (obří 3D obranná zeď se 2 otočnými děly, odstřelovačem a zářícím energetickým jádrem).\n' +
              '  2) Úroveň 2 – Vertikální přehrada / Vodopád: stoupání vzhůru po osvětlených ocelových lávkách kolem 3D animovaného vodopádu s mlhou, padajícími kameny a raketovými drony + Boss 2 „Valkýra MK-IV“ (obrněný bojový dron-vrtulník s laserovým zaměřovačem a salvami raket).\n' +
              '  3) Úroveň 3 – Neonová kyber-pevnost: tmavé kovové chodby se zářícími liniemi, časované laserové brány, pancéřovaní mechaničtí chodci + Finální Boss 3 „Red Falcon Core“ (3 bojové fáze, prstence plazmy, ochranné věže a velkolepá slow-motion řetězová exploze s rázovými vlnami při porážce).\n\n' +
              '• Moderní akční HUD a herní smyčka:\n' +
              '  - Skleněný moderní HUD (životy, odznak aktivní zbraně, skóre, násobič komba, dramatická HP lišta Bosse, pauza Esc a tlačítko Výběr úrovně / Restart).\n' +
              '• Dokončení: Zapiš zbraně, nepřátele a 3 úrovně do doc/history.md, ověř npm run build a otestuj v prohlížeči průchod i přepnutí úrovně bez chyb v konzoli.'
          },
          {
            label: '3. Audio, Co-op pro 2 hráče & další levely',
            subtitle: 'Krok 3 / 3 — Přidá dynamickou synth-rock hudbu (Web Audio), Co-op pro 2 hráče, žebříček a šablonu pro 4. úroveň',
            hint: 'Finální krok — dotáhne hru do plné indie podoby',
            prompt:
              '=== PROMPT 3: AUDIO ENGINE, CO-OP PRO 2 HRÁČE A ROZŠIŘOVÁNÍ ===\n' +
              'Přečti si AGENTS.md a doc/history.md. Dotáhni „Neo-Contra 2.5D“ do kompletní indie kvality:\n\n' +
              '• Dynamický audio engine (src/engine/AudioEngine.ts — 100 % Web Audio API bez .mp3):\n' +
              '  - Moderní syntezátorová synth-rock hudba generovaná živě v kódu: energický akční motiv pro úrovně, který plynule přepne na temnější dramatický motiv při příchodu Bosse, a fanfára při vítězství.\n' +
              '  - Distinctní úderné efekty pro každou zbraň zvlášť (Spread, Laser, Machine Gun, Plasma), cinknutí pancíře, varovná siréna Bosse, hluboké basové exploze a sebrání kapsle + posuvník hlasitosti a ztlumení v HUD.\n\n' +
              '• Lokální Co-op pro 2 hráče a hlavní menu:\n' +
              '  - Filmové 3D hlavní menu na pozadí živé deštivé scény: „1 Hráč“, „2 Hráči (Co-op)“, „Výběr úrovně“, „Kvalita efektů (Vysoká / Úsporná)“ a „Ovládání“.\n' +
              '  - Hráč 1 (azurové brnění: WASD + F/G) a Hráč 2 (karmínové brnění: Šipky + K/L nebo připojený Gamepad); sdílená chytrá 2.5D kamera udrží oba hráče v záběru a po ztrátě životů lze kolegovi sdílet život klávesou.\n' +
              '  - Lokální tabulka TOP 5 nejlepších skóre uložená v localStorage.\n\n' +
              '• Připravenost na další úrovně a ověření:\n' +
              '  - Doplň do AGENTS.md jasnou šablonu, jak krátkým promptem kdykoliv přidat Úroveň 4 (např. Sněhová základna nebo Vesmírný dok).\n' +
              '  - Aktualizuj doc/history.md, ověř npm run build a otestuj v prohlížeči hlavní menu, režim 1 i 2 hráčů, přepínač zvuku i bezchybnou konzoli.'
          }
        ],
        templatePrompts: [
          {
            label: '1. 2.5D Engine + efekty (beze změny)',
            subtitle: 'Krok 1 / 3 — Univerzální 2.5D PBR + Bloom engine funguje pro jakoukoliv moderní boční akční hru či plošinovku',
            hint: 'Univerzální 2.5D základ — zkopírujte beze změny do prázdné složky',
            highlightPlaceholders: false,
            prompt: GAME_25D_ENGINE_PROMPT
          },
          {
            label: '2. Vlastní svět, schopnosti a Bossové',
            subtitle: 'Krok 2 / 3 — Doplňte vlastní název hry, téma prostředí, zbraně/schopnosti a 3 unikátní úrovně s Bossy',
            hint: 'Přepište zvýrazněná pole v [závorkách] a odešlete po Promptu 1',
            prompt:
              '=== PROMPT 2: VLASTNÍ 2.5D HERNÍ SVĚT (doplňte v závorkách) ===\n' +
              'Přečti si AGENTS.md a doc/history.md. Na postaveném 2.5D PBR/Bloom enginu vybuduj moderní akční hru „[NÁZEV HRY, např. Cyber-Runner 2.5D / Vesmírná hlídka]“ ve stylu [VIZUÁLNÍ ATMOSFÉRA, např. deštivý kyberpunk / vulkanická planeta / steampunková pevnost]:\n\n' +
              '• Hrdina a systém [POČET, např. 5] vylepšení / zbraní ze zářících 3D kapslí:\n' +
              '  - Vzhled hrdiny: [POPIS 3D KLOUBOVÉ POSTAVY, např. průzkumný robot / kyber-voják].\n' +
              '  - Vylepšení/zbraně: [SEZNAM ZBRANÍ A SCHOPNOSTÍ, např. vějířová střelba, neonový laser, plazmové koule, energetický štít].\n\n' +
              '• 3 rozdílné 2.5D úrovně (každá jako samostatný modul v src/levels/):\n' +
              '  1) Úroveň 1 – [NÁZEV A PROSTŘEDÍ 1] + mechanika [SPECIÁLNÍ PRVEK, např. vybuchující most] + Boss 1: [POPIS BOSSE 1].\n' +
              '  2) Úroveň 2 – [NÁZEV A PROSTŘEDÍ 2, např. vertikální výstup] + Boss 2: [POPIS BOSSE 2].\n' +
              '  3) Úroveň 3 – [FINÁLNÍ PEVNOST / STANICE] + Finální Boss 3: [POPIS 3FÁZOVÉHO BOSSE se slow-motion explozí].\n\n' +
              '• Moderní skleněný HUD (životy, zbraň, skóre, HP Bosse, pauza Esc, výběr úrovně).\n' +
              '• Dokončení: Zapiš obsah do doc/history.md, ověř npm run build a otestuj všechny 3 úrovně v prohlížeči bez chyb v konzoli.'
          },
          {
            label: '3. Audio, Co-op a rozšiřování',
            subtitle: 'Krok 3 / 3 — Doplňte styl hudby, režim pro 2 hráče a přípravu pro přidávání dalších úrovní',
            hint: 'Přepište zvýrazněná pole v [závorkách] a odešlete jako 3. krok',
            prompt:
              '=== PROMPT 3: AUDIO, CO-OP A FINÁLNÍ POLADĚNÍ (doplňte v závorkách) ===\n' +
              'Přečti si AGENTS.md a doc/history.md. Dotáhni hru „[NÁZEV HRY]“ do kompletní indie kvality:\n\n' +
              '• Procedurální audio engine (src/engine/AudioEngine.ts — 100 % Web Audio API bez .mp3):\n' +
              '  - Styl hudby: [STYL HUDBY, např. energický synth-rock / temná sci-fi elektronika] s přepnutím na dramatický motiv u Bosse + osobité zvukové efekty každé zbraně, explozí a sebrání kapsle + ovládání hlasitosti.\n' +
              '• Menu, lokální Co-op a žebříček:\n' +
              '  - Hlavní menu nad živou 3D scénou: „1 Hráč“, „2 Hráči (Co-op)“ (klávesnice + Gamepad, odlišené barvy zbroje obou hráčů, chytrá sdílená kamera), „Výběr úrovně“, „Kvalita efektů“ a TOP 5 skóre v localStorage.\n' +
              '• Dokončení: Doplň do AGENTS.md návod na přidání 4. úrovně, aktualizuj doc/history.md, ověř npm run build a otestuj hru v prohlížeči bez chyb v konzoli.'
          }
        ],
        iterateTips: [
          {
            label: '+ Přidat 4. úroveň (Sněhová základna)',
            prompt: 'Přečti si AGENTS.md a doc/history.md. Přidej do src/levels/ novou Úroveň 4 „Sněhová základna“ s padajícím 3D sněhem, klouzavým ledem, obrněnými děly a novým 3D Bossem (pásový tank se 2 fázemi), zaregistruj ji do výběru úrovní a ověř npm run build.'
          },
          {
            label: '+ Přitvrdit efekty a „game feel“',
            prompt: 'Zvýrazni post-processing Bloom u laserů a explozí, přidej delší jiskřící odrazy od kovu, citelnější zpětný ráz hlavně a silnější rázovou vlnu při zničení Bosse — při zachování 60 FPS.'
          },
          {
            label: '+ Doladit ovládání a obtížnost',
            prompt: 'Přidej do hlavního menu přepínač obtížnosti (Lehká / Normální / Veterán) ovlivňující počet životů, rychlost nepřátelských střel a výdrž Bossů, a uprav coyote-time skoku (100 ms) pro ještě přesnější ovládání.'
          },
          {
            label: '+ Zkontrolovat 60 FPS a konzoli',
            prompt: 'Otevři hru v prohlížeči, otestuj režim 1 i 2 hráčů, přepnutí kvality efektů Vysoká/Úsporná i restart po prohře a oprav případné úniky paměti WebGL nebo chyby v konzoli.'
          }
        ]
      },
      {
        id: 'antigravity-native',
        subject: 'Ukázka 3 · Nativní aplikace (PC)',
        subjectClass: 'u3',
        typeTitle: 'Výukový desktopový program (Python → .exe)',
        shortExample: 'Mimo prohlížeč · 100 % Read-Only · Vzor: Síťový radar (ven, dovnitř, překlady DNS/MAC + vysvětlení pojmů)',
        prepTitle: 'Krok 0 · Postup na PC před odesláním 1. promptu',
        prepSteps: [
          {
            title: 'Prostředí na PC',
            text: 'Nainstalujte [[Python 3.11+]] a [[Google Antigravity]].'
          },
          {
            title: 'Prázdná složka',
            text: 'Vytvořte složku bez diakritiky (např. [[SitovyRadar]]).'
          },
          {
            title: 'Otevření v Antigravity',
            text: 'Otevřete složku přes [[Open Folder]] a spusťte nový chat.'
          },
          {
            title: '3 prompty postupně',
            text: 'Odešlete [[Prompt 1]] (ven & dovnitř) → [[Prompt 2]] (překlady & pojmy) → [[Prompt 3]] (.exe).'
          }
        ],
        sampleTabLabel: 'Vzor: Síťový radar (3 prompty)',
        templateTabLabel: 'Šablona: Vlastní výukový program (3 prompty)',
        sampleSwitcherLabel: 'Krok v Antigravity:',
        templateSwitcherLabel: 'Krok v Antigravity:',
        samplePrompts: [
          {
            label: '1. Základ: Co teče ven & dovnitř + živé grafy',
            subtitle: 'Krok 1 / 3 — Postaví jednoduchou 100 % Read-Only aplikaci pro 1.–2. roč. SŠ IT (živé grafy dat ven/dovnitř, spojení s firmou a státem + otevřené porty)',
            hint: 'Zkopírujte do prázdné složky otevřené v Antigravity',
            prompt:
              '=== PROMPT 1: VÝUKOVÁ APLIKACE „SÍŤOVÝ RADAR“ — CO TEČE VEN, DOVNITŘ A ŽIVÉ GRAFY (Python + PySide6, 100 % Read-Only) ===\n' +
              'V této prázdné složce vytvoř jednoduchou, přehlednou výukovou desktopovou aplikaci pro Windows v Pythonu („Síťový radar“) určenou pro 1.–2. ročník střední IT školy.\n\n' +
              '• Zásady jednoduchosti, výuky a bezpečnosti:\n' +
              '  - 100 % Read-Only: aplikace jen bezpečně čte data z Windows — nikdy neukončuje programy, nemění firewall ani nic nezapisuje do systému.\n' +
              '  - Musí fungovat i bez práv správce: když Windows u systémového programu nepovolí detail (AccessDenied), aplikace nespadne a čistě napíše „Systém Windows“.\n' +
              '  - Žádné překombinované UI ani zbytečný technický žargon (vynech stavy TCP jako TIME_WAIT/SYN_SENT, PID čísla i digitální podpisy). Ukazuj vždy jen základní data.\n' +
              '  - Čistý světlý vzhled s větším písmem pro dobrou čitelnost na projektoru. Celý program je v bezchybné češtině a u každého pojmu či sloupce je malé „?“ (nebo klikací nápověda) se srozumitelným českým vysvětlením.\n\n' +
              '• Technologie a čistá struktura:\n' +
              '  - Python 3 + PySide6 (nativní okno stylované přes QSS, živé grafy kreslené lehce přímo přes QPainter bez matplotlibu) + psutil.\n' +
              '  - Vytvoř virtuální prostředí (.venv), requirements.txt a jednoduché rozdělení souborů ve složce src/ (sběr dat, zjišťování firmy/státu na pozadí, texty vysvětlení, UI záložky a grafy).\n' +
              '  - Zjišťování firmy, státu a DNS prováděj vždy na pozadí (QThreadPool), aby okno nikdy nezamrzlo.\n\n' +
              '• Záložka 1 – „Co teče ven“ (kam můj počítač posílá data + živé grafy provozu):\n' +
              '  - Nahoře dva čisté, přehledné živé grafy vedle sebe za posledních 60 sekund (z psutil.net_io_counters, zastaví se po kliknutí na „Zmrazit“, každý s malým „?“ vysvětlujícím rozdíl mezi rychlostí a objemem dat):\n' +
              '    1) Graf „Data dovnitř (Stahování / Download)“ — modrá křivka s lehkou výplní, aktuální rychlost (KB/s nebo MB/s) a celkem staženo od spuštění (MB).\n' +
              '    2) Graf „Data ven (Odesílání / Upload)“ — oranžová/zelená křivka s lehkou výplní, aktuální rychlost (KB/s nebo MB/s) a celkem odesláno od spuštění (MB).\n' +
              '  - Pod grafy jednoduchá lišta: tlačítko „Zmrazit“ (pauza pro výklad), jednoduché vyhledávání a zaškrtávátko „Skrýt místní komunikaci 127.0.0.1“ (ve výchozím stavu ZAPNUTO, s vysvětlením co 127.0.0.1 znamená).\n' +
              '  - Tabulka s přesně 5 základními sloupci (obnovení každé 2 s): Program · Cílová firma · Stát a město · Služba (česky, např. Web HTTPS · 443, Překlad jmen DNS · 53) · IP adresa.\n' +
              '  - Vždy zdarma zjišťuj cílovou firmu a stát bez API klíče:\n' +
              '    • Privátní a místní adresy (127.0.0.0/8, 192.168.x.x, 10.x.x.x, 172.16–31.x.x, ::1) rozpoznej ihned lokálně („Tento počítač“, „Místní síť LAN“) a neposílej je na internet.\n' +
              '    • Veřejné IP zjišťuj dávkově přes bezplatné http://ip-api.com/batch (až 100 IP najednou: country, city, org, isp) s fallbackem na https://ipwho.is/<ip> a lokální JSON cache (7 dní).\n' +
              '  - Jednoduchý dolní vysvětlující řádek po kliknutí na spojení: přeloží vybraný řádek do 1 jasné české věty (např. „Program chrome.exe si právě zabezpečeně přes Web (HTTPS, port 443) vyměňuje data se serverem firmy Cloudflare v Německu.“).\n\n' +
              '• Záložka 2 – „Co smí dovnitř“ (otevřené porty mého počítače):\n' +
              '  - Přehled programů, které na tomto PC naslouchají a čekají na příchozí spojení — jen 4 základní sloupce: Program · Port a služba (česky) · Kdo se může připojit · Vysvětlení.\n' +
              '  - Místo technického zápisu použij srozumitelné barevné štítky: zeleně „Jen tento počítač (127.0.0.1)“ vs. oranžově „Kdokoli v místní síti (0.0.0.0)“.\n' +
              '  - Po kliknutí na řádek se dole zobrazí stručné české vysvětlení, proč má program tento port otevřený a jaký je rozdíl mezi lokálním a síťovým přístupem.\n\n' +
              '• Paměť projektu a ověření:\n' +
              '  - Vytvoř AGENTS.md se zásadami projektu (úroveň 1.–2. roč. SŠ IT, 100 % Read-Only, jednoduché nepřekombinované UI, pouze základní data, každý pojem česky vysvětlen).\n' +
              '  - Nainstaluj balíčky do .venv, spusť aplikaci a ověř plynulé vykreslování živých grafů dat ven a dovnitř, obě záložky i zjišťování firem a států bez chyb v konzoli.'
          },
          {
            label: '2. Překlady adres & Slovníček pojmů',
            subtitle: 'Krok 2 / 3 — Přidá záložku Překlady (DNS jméno ↔ IP + místní síť IP ↔ MAC) a přehledný Slovníček všech pojmů',
            hint: 'Odešlete po dokončení Promptu 1 ve stejném projektu',
            prompt:
              '=== PROMPT 2: PŘEKLADY ADRES (DNS / MAC) A SLOVNÍČEK VŠECH POJMŮ ===\n' +
              'Přečti si AGENTS.md a doplň do aplikace „Síťový radar“ další 2 jednoduché výukové záložky (stále čisté nepřekombinované UI, 100 % Read-Only, bez zbytečného žargonu):\n\n' +
              '• Záložka 3 – „Překlady adres (DNS a místní síť)“ (rozdělená jednoduše na horní a dolní část):\n' +
              '  1) Překlad názvu na IP (DNS — telefonní seznam internetu):\n' +
              '     - Jednoduché vstupní pole, kam žák napíše název webu (např. seznam.cz, google.com) nebo IP adresu, a tlačítko „Přeložit“.\n' +
              '     - Přehledně vypíše: IP adresa (IPv4 / IPv6), zpětný název serveru, Firma a stát (přes stejnou bezplatnou cache) a Odezva (ping v ms) + krátká česká věta vysvětlující, jak překlad proběhl.\n' +
              '  2) Překlad IP na fyzickou adresu MAC (moje místní síť):\n' +
              '     - Nahoře 3 základní údaje tohoto PC s vysvětlivkou „?“: Moje IP adresa · Maska sítě · Router (brána do internetu).\n' +
              '     - Tlačítko „Načíst zařízení v místní síti“ (běží na pozadí: ping + ARP tabulka Windows): jednoduchá tabulka se 4 sloupci — IP adresa · Fyzická adresa (MAC) · Výrobce zařízení (offline tabulka cca 100 běžných značek: Apple, Samsung, Intel, TP-Link, MikroTik, HP, Dell, Lenovo, Asus, Xiaomi, Raspberry Pi…) · Odezva (ms), s jasným štítkem „Tento PC“ a „Router“.\n' +
              '     - Jednoduchý vysvětlující řádek dole: vysvětlí, proč v místní síti počítač potřebuje jak IP adresu, tak fyzickou MAC adresu.\n\n' +
              '• Záložka 4 – „Vysvětlení pojmů“ (Slovníček pro 1.–2. roč. SŠ IT):\n' +
              '  - Přehledné karty (s rychlým filtrem), které srozumitelnou češtinou a na příkladu ze života vysvětlí KAŽDÝ pojem použitý v programu:\n' +
              '    • IP adresa (veřejná vs. soukromá v místní síti)\n' +
              '    • Fyzická adresa MAC a výrobce zařízení\n' +
              '    • Překlad DNS (jak se z názvu webu stane číslo)\n' +
              '    • Port a služba (80 HTTP, 443 HTTPS, 53 DNS)\n' +
              '    • Co teče ven vs. co smí dovnitř (rozdíl 127.0.0.1 a 0.0.0.0)\n' +
              '    • Stahování (Download — data dovnitř) vs. Odesílání (Upload — data ven), rychlost (KB/s) vs. objem (MB)\n' +
              '    • Router (brána) a místní síť (LAN) vs. Internet\n' +
              '    • Odezva (ping v milisekundách)\n' +
              '  - Propoj kliknutí na ikonky „?“ v celé aplikaci tak, aby rovnou otevřely příslušné vysvětlení.\n\n' +
              '• Ověření: Aktualizuj AGENTS.md, spusť aplikaci a ověř překlad DNS (např. seznam.cz), načtení místní sítě i všechna vysvětlení pojmů bez chyb.'
          },
          {
            label: '3. Export přehledu & samostatné .exe',
            subtitle: 'Krok 3 / 3 — Přidá jednoduchý export základního protokolu (HTML/CSV) a zabalí aplikaci do jediného souboru SitovyRadar.exe',
            hint: 'Finální krok — výsledkem je jediný .exe soubor bez nutnosti Pythonu',
            prompt:
              '=== PROMPT 3: JEDNODUCHÝ EXPORT PROTOKOLU A SAMOSTATNÉ .EXE ===\n' +
              'Přečti si AGENTS.md a dokonči aplikaci „Síťový radar“ jako přenosný výukový program (zachovej jednoduchý a čistý vzhled bez zbytečných panelů):\n\n' +
              '• Export jednoduchého protokolu do hodiny:\n' +
              '  - V horní liště přidej tlačítko „Uložit protokol (HTML)“, které vytvoří jeden přehledný, tisknutelný (A4) dokument se základními údaji: jméno žáka (volitelné pole), datum, tabulka „Co teče ven“ (program, firma, stát, služba), tabulka „Co smí dovnitř“ (lokální vs. síťové porty) a přehled místní sítě.\n' +
              '  - Vedle přidej tlačítko „Uložit CSV“ (UTF-8 BOM pro bezchybné otevření českých znaků v Excelu).\n\n' +
              '• Zabalení do jednoho přenosného souboru .exe (bez instalace Pythonu na školních PC):\n' +
              '  - Připrav skript build_exe.ps1 využívající PyInstaller (--onefile --windowed --name SitovyRadar), který zabalí program včetně tabulky MAC výrobců a slovníčku pojmů do jednoho souboru dist\\SitovyRadar.exe.\n' +
              '  - Spusť sestavení, ověř, že dist\\SitovyRadar.exe čistě naběhne mimo .venv, a vytvoř stručný README.md s návodem ke spuštění.'
          }
        ],
        templatePrompts: [
          {
            label: '1. Základ výukové aplikace (hlavní data)',
            subtitle: 'Krok 1 / 3 — Postaví jednoduchou 100 % Read-Only Python/PySide6 aplikaci bez překombinovaného UI a s českým vysvětlením pojmů',
            hint: 'Přepište zvýrazněná pole v [závorkách] a odešlete do prázdné složky',
            prompt:
              '=== PROMPT 1: VLASTNÍ JEDNODUCHÝ VÝUKOVÝ PROGRAM (Python + PySide6, doplňte v závorkách) ===\n' +
              'V této prázdné složce vytvoř jednoduchou, přehlednou výukovou desktopovou aplikaci pro Windows v Pythonu s názvem „[NÁZEV APLIKACE, např. Průzkumník sítě / Přehled procesů / Diagnostika disku]“ určenou pro [CÍLOVÁ SKUPINA, např. 1.–2. ročník SŠ IT].\n\n' +
              '• Zásady jednoduchosti a bezpečnosti:\n' +
              '  - 100 % Read-Only: aplikace jen bezpečně čte data z počítače — nic nemění, nemazá ani neukončuje.\n' +
              '  - Ošetři chybějící práva správce bez pádu aplikace. Žádné překombinované UI ani zbytečný technický žargon — zobrazuj vždy jen základní data.\n' +
              '  - Čistý světlý vzhled s větším písmem pro projektor, bezchybná čeština a malé „?“ se srozumitelným vysvětlením u každého pojmu či sloupce.\n\n' +
              '• Technologie: Python 3 + PySide6 (QSS) + [KNIHOVNA, např. psutil], virtuální prostředí .venv, přehledná složka src/ a delší operace vždy na pozadí (QThreadPool).\n\n' +
              '• První 2 jednoduché záložky:\n' +
              '  1) Záložka 1 – „[NÁZEV ZÁLOŽKY 1]“: tabulka s max. 4–5 základními sloupci ([VYPIS SLOUPCŮ]) + tlačítko „Zmrazit“ a dolní vysvětlující řádek, který po kliknutí přeloží vybraný záznam do 1 srozumitelné české věty.\n' +
              '  2) Záložka 2 – „[NÁZEV ZÁLOŽKY 2]“: [STRUČNÝ POPIS DRUHÉHO ZÁKLADNÍHO POHLEDU s barevnými lidskými štítky].\n\n' +
              '• Paměť projektu a ověření: Vytvoř AGENTS.md (jednoduché UI, pouze základní data, 100 % Read-Only, české vysvětlení všech pojmů), nainstaluj balíčky do .venv, spusť aplikaci a ověř chod bez chyb.'
          },
          {
            label: '2. Interaktivní vyzkoušení & Slovníček',
            subtitle: 'Krok 2 / 3 — Doplňte jednoduchý interaktivní nástroj (překlad/test) a kompletní Slovníček všech pojmů',
            hint: 'Přepište zvýrazněná pole v [závorkách] a odešlete po Promptu 1',
            prompt:
              '=== PROMPT 2: PRAKTICKÉ VYZKOUŠENÍ A SLOVNÍČEK POJMŮ (doplňte v závorkách) ===\n' +
              'Přečti si AGENTS.md a doplň další 2 jednoduché výukové záložky (zachovej čisté nepřekombinované UI):\n\n' +
              '• Záložka 3 – „[NÁZEV PRAKTICKÉ ZÁLOŽKY, např. Překlady / Vyzkoušej si]“: [POPIS JEDNODUCHÉHO VSTUPU A VÝSTUPU, kde si žák může zadat vlastní dotaz a vidět srozumitelný výsledek s vysvětlením].\n' +
              '• Záložka 4 – „Vysvětlení pojmů“: přehledné karty vysvětlující jednoduchou češtinou na příkladech ze života KAŽDÝ pojem, který se v programu objevuje ([SEZNAM HLAVNÍCH POJMŮ]). Propoj ikonky „?“ v aplikaci s tímto slovníčkem.\n' +
              '• Ověření: Aktualizuj AGENTS.md, spusť aplikaci a ověř všechny 4 záložky bez zamrzání a bez chyb.'
          },
          {
            label: '3. Export protokolu & samostatné .exe',
            subtitle: 'Krok 3 / 3 — Přidá export přehledu do HTML/CSV pro odevzdání a zabalí program do jednoho .exe',
            hint: 'Přepište název výsledného .exe a odešlete jako poslední krok',
            prompt:
              '=== PROMPT 3: EXPORT PROTOKOLU A SAMOSTATNÉ .EXE (doplňte v závorkách) ===\n' +
              'Přečti si AGENTS.md a dotáhni aplikaci „[NÁZEV APLIKACE]“ do přenosné podoby:\n\n' +
              '• Export do hodiny: Tlačítko „Uložit protokol (HTML)“ (čistý tisknutelný A4 přehled se základními tabulkami a místem pro jméno žáka a datum) + „Uložit CSV“ (UTF-8 BOM pro Excel).\n' +
              '• Zabalení do .exe: Vytvoř skript build_exe.ps1 s PyInstaller (--onefile --windowed --name [NAZEV_EXE_BEZ_DIAKRITIKY]), sestav dist\\[NAZEV_EXE_BEZ_DIAKRITIKY].exe, ověř jeho spuštění mimo .venv a doplň stručný README.md.'
          }
        ],
        iterateTips: [
          {
            label: '+ Přidat 5 badatelských úkolů do hodiny',
            prompt: 'Přečti si AGENTS.md. Přidej nenápadný rozbalovací panel „5 úkolů do hodiny“ (např. najdi IP routeru, přelož adresu školy přes DNS, zjisti kam volá prohlížeč, najdi 1 lokální port 127.0.0.1) s jednoduchým odškrtáváním.'
          },
          {
            label: '+ Ještě víc zjednodušit popisky pro začátečníky',
            prompt: 'Projdi všechny texty, popisky sloupců a vysvětlivky „?“ v aplikaci, nahraď zbývající anglické nebo příliš odborné výrazy srozumitelnou češtinou a ověř plynulý chod programu.'
          },
          {
            label: '+ Zvětšit písmo pro projektor',
            prompt: 'Přidej do horní lišty jednoduché tlačítko „Větší písmo“ pro čitelnost ze zadní lavice na školním projektoru a ověř, že se tabulky nikde neořezávají.'
          },
          {
            label: '+ Znovu sestavit a otestovat .exe',
            prompt: 'Spusť build_exe.ps1, ověř přibalení tabulky MAC výrobců i slovníčku pojmů do dist\\SitovyRadar.exe a otestuj spuštění výsledného .exe bez chyb.'
          }
        ]
      },
      {
        id: 'antigravity-sketch3d',
        subject: 'Ukázka 4 · USB kamera → 3D tisk',
        subjectClass: 'u2',
        typeTitle: 'Sketch-to-3D Studio (Skica → 3D → .STL)',
        shortExample: 'Nakresli fixem polovinu vázy na papír → kamera vytočí dutý 3D model → export .STL pro 3D tiskárnu',
        prepTitle: 'Krok 0 · Postup na PC před odesláním 1. promptu',
        prepSteps: [
          {
            title: 'Prostředí na PC',
            text: 'Nainstalujte [[Python 3.11+]] a [[Google Antigravity]] (USB kamera volitelná — má i režim myší).'
          },
          {
            title: 'Prázdná složka',
            text: 'Vytvořte složku bez diakritiky (např. [[SketchTo3D]]).'
          },
          {
            title: 'Otevření v Antigravity',
            text: 'Otevřete složku přes [[Open Folder]] a spusťte nový chat.'
          },
          {
            title: '2 prompty postupně',
            text: 'Odešlete [[Prompt 1]] (technický základ) → [[Prompt 2]] (aplikace Sketch-to-3D).'
          }
        ],
        sampleTabLabel: 'Vzor: Sketch-to-3D Studio (2 prompty)',
        templateTabLabel: 'Šablona: Vlastní 3D & kamera nástroj (2 prompty)',
        sampleSwitcherLabel: 'Krok v Antigravity:',
        templateSwitcherLabel: 'Krok v Antigravity:',
        samplePrompts: [
          {
            label: '1. Technický základ (univerzální)',
            subtitle: 'Krok 1 / 2 — Postaví spolehlivý základ (Python + OpenCV + lehký 3D prohlížeč + režim bez kamery + AGENTS.md)',
            hint: 'Univerzální základ — zkopírujte beze změny do prázdné složky',
            prompt: NATIVE_CAM_3D_FOUNDATION_PROMPT
          },
          {
            label: '2. Aplikace: Sketch-to-3D Studio',
            subtitle: 'Krok 2 / 2 — Přidá tisk šablony A5, vytočení duté/plné vázy z kresby, materiály, řez, hlídač převisů a export .STL',
            hint: 'Odešlete po dokončení Promptu 1 ve stejném projektu',
            prompt:
              '=== PROMPT 2: APLIKACE „SKETCH-TO-3D STUDIO“ (Papírová skica → Dutý 3D model → .STL) ===\n' +
              'Přečti si AGENTS.md a na připraveném základu dokonči designérskou výukovou aplikaci „Sketch-to-3D Studio“, která z jednoduché ruční kresby bočního profilu vytočí v reálném čase 3D model a vyexportuje ho pro školní 3D tiskárnu.\n\n' +
              '• 1) Tisknutelná kreslicí šablona A5 (1 kliknutí v horní liště):\n' +
              '  - Tlačítko „Vytisknout šablonu (A5)“ vygeneruje čistý tisknutelný HTML/PDF list se 4 rohovými ArUco značkami, modrou přerušovanou svislou osou otáčení uprostřed a krátkým českým návodem „Nakresli černým fixem pravou polovinu profilu vázy, hrnku či figurky“.\n\n' +
              '• 2) Levý panel — Načtení a doladění profilu (3 jednoduché způsoby):\n' +
              '  - Živá USB kamera: OpenCV podle 4 rohových ArUco značek narovná perspektivu papíru, najde černou křivku vpravo od středové osy, automaticky ji vyhladí (aby se netřásla ruka) a zobrazí ji přes obraz + tlačítko „Zmrazit skicu“.\n' +
              '  - Režim „Nakreslit / doladit myší“ (funguje i bez kamery): žák může tažením myší nakreslit křivku přímo vedle osy nebo posouvat body křivky sejmuté z kamery + tlačítko „Vymazat“ a 3 rychlé předlohy (Váza, Pohár, Šachová věž).\n' +
              '  - Hlídač převisů pro 3D tisk: pokud některý úsek křivky svírá se svislicí úhel přes 50°, zvýrazni ten úsek oranžově s českou radou „Prudký převis — pro tisk bez podpor křivku trochu zmírni“.\n\n' +
              '• 3) Pravý panel — Designérský 3D model (360° vytočení v reálném čase):\n' +
              '  - Okamžité 360° vytočení křivky s plynulým otáčením myší, zoomem a 4 klikacími vzorky materiálu (Matná keramika · Teplá terakota · Broušený kov · Přírodní dřevo).\n' +
              '  - Čisté designové posuvníky pod náhledem (vše s malým „?“ a českým vysvětlením):\n' +
              '    • Výška modelu (60–200 mm, výchozí 120 mm)\n' +
              '    • Počet stran po obvodu (8 = moderní fasetování až 48 = dokonale hladké)\n' +
              '    • Spirálové zkroucení / jemné žebrování (0° až 90°)\n' +
              '  - Přepínač typu tělesa (klíčové pro duté předměty):\n' +
              '    • „Dutý tvar“ (výchozí): z vnější křivky automaticky vytvoří uzavřený 2D řez ve tvaru písmene U — vnější stěna, horní lem, vnitřní stěna posunutá dovnitř o nastavitelnou tloušťku stěny (2–5 mm, s pojistkou proti protnutí v úzkém hrdle) a plné dno (2–6 mm).\n' +
              '    • „Plný tvar“ (pro figurky a Vase Mode / spirálový tisk): plný uzavřený 3D objem bez vnitřní dutiny.\n' +
              '  - Tlačítko „Zobrazit řez (půlku)“: vytočí jen 180° s vyplněným řezem stěny, aby žáci viděli dovnitř reálnou tloušťku stěny a dna!\n\n' +
              '• 4) Export vodotěsného .STL pro PrusaSlicer / Bambu Studio (1 kliknutí):\n' +
              '  - Výrazné tlačítko „Exportovat .STL“ uloží 100 % uzavřený (manifold) binární .STL soubor se správnými normálami mířícími ven a orientací osy Z nahoru (model stojí rovně dnem na podložce Z = 0).\n' +
              '  - Po exportu zobraz krátkou informaci: rozměry modelu v mm (Š × H × V), počet trojúhelníků a orientační tip pro slicer.\n\n' +
              '• Ověření: Aktualizuj AGENTS.md, spusť aplikaci, otestuj nakreslení profilu myší, přepnutí Dutý/Plný, Pohled v řezu, změnu materiálu i vygenerování platného .STL souboru bez chyb.'
          }
        ],
        templatePrompts: [
          {
            label: '1. Technický základ (beze změny)',
            subtitle: 'Krok 1 / 2 — Stejný základ funguje pro Skicu → 3D, Molekuly pod kamerou, Světelný stůl i Vývojové diagramy',
            hint: 'Univerzální základ — zkopírujte beze změny do prázdné složky',
            highlightPlaceholders: false,
            prompt: NATIVE_CAM_3D_FOUNDATION_PROMPT
          },
          {
            label: '2. Zadání vlastní 3D & kamera aplikace',
            subtitle: 'Krok 2 / 2 — Doplňte vlastní nápad s USB kamerou/kartičkami a interaktivním 3D nebo grafickým výstupem',
            hint: 'Přepište zvýrazněná pole v [závorkách] a odešlete po Promptu 1',
            prompt:
              '=== PROMPT 2: VLASTNÍ APLIKACE S USB KAMEROU A 3D NÁHLEDEM (doplňte v závorkách) ===\n' +
              'Přečti si AGENTS.md a na připraveném základu vytvoř čistou, designérskou výukovou aplikaci „[NÁZEV APLIKACE, např. Chemický stůl 3D / Stolní 3D Architekt / Skica na 3D tisk]“:\n\n' +
              '• Tisknutelné podklady (1 kliknutí): Přidej tlačítko pro vygenerování tisknutelného A4/A5 archu ([POPIS ŠABLONY NEBO ARUCO KARTIČEK, např. kartičky atomů H/O/C/N nebo budov města]).\n' +
              '• Levý panel (USB kamera + režim bez kamery): [CO MÁ KAMERA ROZPOZNÁVAT, např. černou skicu na papíře / blízkost a otočení ArUco kartiček na stole] + plnohodnotný režim ovládání myší bez připojené kamery.\n' +
              '• Pravý panel (3D / vizuální výstup): [CO SE VYKRESLUJE V REÁLNÉM ČASE, např. otáčecí 3D model molekuly se skutečnými úhly / 3D budovy se stíny / 360° vytočený tvar] + [2–3 JEDNODUCHÉ POSUVNÍKY NEBO PŘEPÍNAČE] a vysvětlivky „?“ v češtině.\n' +
              '• Export výsledku: Tlačítko pro uložení [TYP VÝSTUPU, např. vodotěsného .STL pro 3D tisk / PNG snímku / HTML protokolu].\n' +
              '• Ověření: Aktualizuj AGENTS.md, spusť aplikaci a ověř plynulou funkčnost v režimu myší i s kamerou bez chyb v konzoli.'
          }
        ],
        iterateTips: [
          {
            label: '+ Přidat vlnitý nebo zubatý horní okraj',
            prompt: 'Přečti si AGENTS.md. Přidej do designových posuvníků volbu „Vlnitý okraj“ (jemná sinusová vlna horního lemu vázy s nastavitelnou výškou v mm) při zachování vodotěsné duté stěny a platného .STL exportu.'
          },
          {
            label: '+ Přidat volitelné ucho k hrnku',
            prompt: 'Přečti si AGENTS.md. Přidej volitelný přepínač „Přidat ucho (hrnek)“, který k dutému tvaru čistě připojí zaoblené 3D ucho přizpůsobené výšce a poloměru profilu.'
          },
          {
            label: '+ Vylepšit kontrast čtení fixu pod horším světlem',
            prompt: 'Přidej do levého panelu kamery jednoduchý posuvník „Citlivost černého fixu“ (adaptivní prahování OpenCV) a náhled rozpoznané zelené křivky pro spolehlivé čtení i v šeru učebny.'
          },
          {
            label: '+ Zabalit do samostatného .exe',
            prompt: 'Vytvoř skript build_exe.ps1 pomocí PyInstaller (--onefile --windowed --name SketchTo3D), sestav dist\\SketchTo3D.exe a ověř spuštění i export .STL mimo virtuální prostředí.'
          }
        ]
      }
    ]
  });
})();
