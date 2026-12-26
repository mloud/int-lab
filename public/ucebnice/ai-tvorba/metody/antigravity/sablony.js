/* ==========================================================================
   Metoda 3: Google Antigravity — šablony projektů pro lokálního AI agenta
   Ukázka 1: Celá webová učebnice pro předmět (3 prompty + AGENTS.md)
   Ukázka 2: Moderní 2.5D Indie hra s vlastním enginem (Three.js + PBR + Bloom)
   ========================================================================== */

(function () {
  'use strict';

  var PORTAL_FOUNDATION_PROMPT =
    '=== PROMPT 1: ZÁKLAD WEBOVÉ UČEBNICE (univerzální kostra, nezávislá na předmětu) ===\n' +
    'Jsi seniorní frontend architekt a UI/UX designér. V této prázdné složce založ čistou, modulární webovou učebnici připravenou na pozdější nastavení libovolného předmětu a postupné přidávání desítek kapitol. Zatím nevytvářej žádný konkrétní předmět ani kapitoly — postav prázdnou, plně funkční platformu.\n\n' +
    '• Technologie a bezproblémový běh (0 Kč):\n' +
    '  - Vite + React + TypeScript + Tailwind CSS + lucide-react + react-router-dom.\n' +
    '  - POUŽIJ HashRouter, aby všechny adresy kapitol fungovaly bez chyby 404 na GitHub Pages i po obnovení stránky (F5).\n' +
    '  - Ve vite.config.ts nastav base: "./" a do index.html přidej jednoduchý inline SVG favicon (žádné cesty začínající kořenovým "/").\n' +
    '  - NEPOUŽÍVEJ žádné AI API klíče, externí placené služby ani prohlížečová okna alert()/confirm(). Celé rozhraní piš bezchybnou češtinou.\n\n' +
    '• Jednotný design a sdílené šablony (src/components/layout/ a src/components/ui/):\n' +
    '  - Světlý učebnicový design s jemným mřížkovým pozadím (#f8fafc), skleněnými zaoblenými kartami, vysokým kontrastem pro projektor a responzivitou pro mobil/tablet. Akcentní barvu naváž na CSS proměnné v src/index.css, aby šla jedním krokem přebarvit podle předmětu.\n' +
    '  1) SubjectHub — úvodní rozcestník čtoucí data ze src/config/subject.ts a src/registry/chapters.ts: hlavička předmětu, živé vyhledávání kapitol, pilulkový filtr tematických bloků, ukazatel celkového postupu žáka (uloženo v localStorage) a mřížka přehledných karet kapitol (číslo v rohu, ikona, název, popis a tlačítko „Otevřít kapitolu“). U bloků bez kapitol zobraz čistou kartu „Zatím bez kapitol — připraveno k doplnění“.\n' +
    '  2) ChapterShell — jednotný rámec každé kapitoly: tlačítko zpět na rozcestník, nadpis, stav splnění a přepínač přesně 3 záložek: „Teorie“ | „Interaktivní ukázka“ | „Procvičování“ (volně přístupné bez PIN zámku).\n' +
    '  3) ReviewQuiz — standardizovaná šablona procvičování: krokování po 1 otázce, horní skoková lišta 1..N, Fisher-Yates náhodné míchání možností při startu i resetu, dvoutaktní tlačítko („Vyhodnotit“ → barevná zpětná vazba + didaktické vysvětlení → „Další otázka“), závěrečný přehled s rozborem chyb a automatické označení kapitoly jako splněné při ≥ 70 % v localStorage.\n\n' +
    '• Modulární struktura „1 kapitola = 1 složka“ (zákaz monolitů nad 400 řádků):\n' +
    '  - src/config/subject.ts — konfigurace předmětu (název, podtitul, cílová skupina, akcentní barva, seznam tematických bloků; zatím vyplň neutrální zástupné hodnoty „Nová učebnice“).\n' +
    '  - src/registry/chapters.ts — centrální registr kapitol (zatím prázdné pole s jasným TypeScript typem ChapterDefinition).\n' +
    '  - src/chapters/ — vyhrazená složka, kam se bude každá budoucí kapitola ukládat do vlastní podsložky (XX-nazev/ obsahující index.tsx, TheoryTab.tsx, InteractiveTab.tsx, PracticeTab.tsx a data.ts).\n\n' +
    '• Trvalá paměť projektu (zásadní pro další prompty):\n' +
    '  - Vytvoř v kořeni projektu soubor AGENTS.md se všemi pravidly projektu: design systém, povinné použití ChapterShell (3 záložky bez PINu) a ReviewQuiz, zákaz monolitů (> 400 řádků), přesný postup nastavení předmětu (src/config/subject.ts) a 4krokový postup přidání nové kapitoly + povinné ověření npm run build.\n' +
    '  - Vytvoř soubor doc/history.md připravený pro průběžný zápis hotových kapitol a probraných pojmů.\n\n' +
    '• Autonomní ověření a GitHub Pages:\n' +
    '  - Připrav .github/workflows/deploy.yml (větve main i master, workflow_dispatch, node-version: 22, npm install --legacy-peer-deps, npm run build, actions/configure-pages@v5, actions/upload-pages-artifact@v3 s path: "./dist", actions/deploy-pages@v4).\n' +
    '  - Spusť npm install a ověř TypeScript i npm run build bez chyb. Otevři aplikaci v prohlížeči a potvrď, že prázdná kostra rozcestníku naběhne čistě bez chyb v konzoli.';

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

  window.AiTvorbaRegistry.registerTemplates('antigravity', {
    apps: [
      {
        id: 'antigravity-portal',
        subject: 'Ukázka 1 · Předmětový portál',
        subjectClass: 'cj',
        typeTitle: 'Celá webová učebnice pro předmět',
        shortExample: '3krokový postup: 1. Univerzální základ + AGENTS.md → 2. Předmět (Dějepis) → 3. Kapitoly (Karel IV.)',
        prepTitle: 'Krok 0 · Postup na PC před odesláním 1. promptu',
        prepSteps: [
          {
            title: 'Prostředí na PC',
            text: 'Nainstalujte [[Node.js (LTS)]] a [[Google Antigravity]] (příp. Git pro GitHub).'
          },
          {
            title: 'Prázdná složka',
            text: 'Vytvořte složku bez diakritiky (např. [[DejepisLab]]).'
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
            subtitle: 'Krok 1 / 3 — Postaví prázdnou modulární platformu, sdílený design, ReviewQuiz a pravidla AGENTS.md (nezávislé na předmětu)',
            hint: 'Univerzální základ — zkopírujte beze změny do prázdné složky',
            prompt: PORTAL_FOUNDATION_PROMPT
          },
          {
            label: '2. Předmět: Dějepis',
            subtitle: 'Krok 2 / 3 — Přepne prázdnou kostru na „DějepisLab“ s historickou paletou a 4 tematickými bloky',
            hint: 'Odešlete po dokončení Promptu 1 ve stejném projektu',
            prompt:
              '=== PROMPT 2: NASTAVENÍ PŘEDMĚTU (Dějepis) ===\n' +
              'Přečti si AGENTS.md a podle něj nastav tuto učebnici pro konkrétní předmět (zatím nevytvářej samotné kapitoly — pouze uprav identitu, design a tematické bloky):\n\n' +
              '• Název portálu a předmět: „DějepisLab — Interaktivní učebnice dějepisu“ (předmět Dějepis).\n' +
              '• Cílová skupina a tón: 2. stupeň ZŠ a SŠ — přehledné souvislosti, příčiny a důsledky bez zbytečného biflování.\n' +
              '• Barevná paleta a ikona: Teplá historická paleta (hlavní akcent sytě jantarová/zlatohnědá #b45309, doplňková tmavě břidlicová #1e293b) — uprav CSS proměnné, hlavičku rozcestníku, <title> i inline SVG favicon v index.html.\n' +
              '• Tematické bloky (v src/config/subject.ts):\n' +
              '  1) Středověk (ikona koruny / hradu)\n' +
              '  2) Novověk (ikona kompasu)\n' +
              '  3) 19. století (ikona ozubeného kola / knihovny)\n' +
              '  4) 20. století (ikona globu / novin)\n' +
              '• Dokončení: Zapiš zvolenou identitu a bloky do AGENTS.md i doc/history.md, spusť npm run build a zkontroluj vzhled rozcestníku v prohlížeči.'
          },
          {
            label: '3. Kapitola 1: Karel IV.',
            subtitle: 'Krok 3 / 3 — Přidá první kompletní kapitolu (Teorie · Interaktivní SVG mapa 1344–1378 · Procvičování)',
            hint: 'Stejný princip pak opakujete pro Kapitolu 2, 3, 4… po celý rok',
            prompt:
              '=== PROMPT 3: PŘIDÁNÍ KAPITOLY (Kapitola 1 · Karel IV.) ===\n' +
              'Přečti si AGENTS.md a doc/history.md. Podle pravidel projektu vytvoř novou kapitolu a dodrž přesně 3 záložky v ChapterShell (Teorie | Interaktivní ukázka | Procvičování, bez PINu):\n\n' +
              '• Číslo, blok a název: Kapitola 1 · blok „Středověk“ · název „Karel IV. a Zlatý věk Koruny české“.\n' +
              '• Podklady a návaznost: Úvodní kapitola bloku pro 2. stupeň ZŠ / SŠ.\n' +
              '• Záložka 1 – Teorie (TheoryTab.tsx): Přehledné výkladové karty (cesta na trůn, Země Koruny české, zakladatelské činy v Praze, Zlatá bula 1356, význam pro Evropu), zvýrazněná časová osa klíčových letopočtů a stručný slovníček pojmů.\n' +
              '• Záložka 2 – Interaktivní ukázka (InteractiveTab.tsx): Čistě vektorová (inline SVG) interaktivní „Mapa Prahy a říše Karla IV.“ propojená s posuvníkem letopočtů (1344–1378). Po kliknutí na jednotlivé památky a milníky (Katedrála sv. Víta, Univerzita Karlova, Nové Město pražské, Karlštejn, Karlův most, Hladová zeď) se zobrazí rok, původní účel, zajímavost a stav dnes; posuvník let postupně rozsvěcí stavby v pořadí jejich vzniku.\n' +
              '• Záložka 3 – Procvičování (PracticeTab.tsx): 8 pestrých otázek v sdílené komponentě ReviewQuiz (bez spoilerů v nadpisech, s jasným didaktickým vysvětlením u každé otázky) zaměřených na souvislosti, příčiny a důsledky.\n' +
              '• Dokončení: Zaregistruj kapitolu v src/registry/chapters.ts, doplň záznam a probrané pojmy do doc/history.md, ověř npm run build a otestuj všechny 3 záložky i dokončení kvízu v prohlížeči bez chyb v konzoli.'
          }
        ],
        templatePrompts: [
          {
            label: '1. Technický základ (beze změny)',
            subtitle: 'Krok 1 / 3 — Tento prompt nic nevyplňuje: stejný základ funguje pro Fyziku, Dějepis, Biologii i Informatiku',
            hint: 'Univerzální základ — zkopírujte beze změny do prázdné složky',
            highlightPlaceholders: false,
            prompt: PORTAL_FOUNDATION_PROMPT
          },
          {
            label: '2. Nastavení vlastního předmětu',
            subtitle: 'Krok 2 / 3 — Doplňte název portálu, barvy a tematické bloky pro váš předmět',
            hint: 'Přepište zvýrazněná pole v [závorkách] a odešlete po Promptu 1',
            prompt:
              '=== PROMPT 2: NASTAVENÍ PŘEDMĚTU (doplňte v závorkách) ===\n' +
              'Přečti si AGENTS.md a podle něj nastav tuto učebnici pro konkrétní předmět (zatím nevytvářej samotné kapitoly — pouze uprav identitu, design a tematické bloky):\n\n' +
              '• Název portálu a předmět: „[NÁZEV PORTÁLU, např. FyzikaLab / BioAtlas / DějepisLab]“ (předmět [PŘEDMĚT]).\n' +
              '• Cílová skupina a tón: [ROČNÍK A ŠKOLA, např. 8.–9. třída ZŠ / 1.–2. roč. SŠ] — [TÓN VÝKLADU, např. názorně na příkladech z praxe].\n' +
              '• Barevná paleta a ikona: [BARVA A STYL, např. čistě modrá #0284c7 / smaragdově zelená #059669 / teplá jantarová #b45309] — uprav CSS proměnné, hlavičku rozcestníku, <title> i inline SVG favicon v index.html.\n' +
              '• Tematické bloky (v src/config/subject.ts):\n' +
              '  1) [BLOK 1, např. Mechanika / Starověk / Buňka]\n' +
              '  2) [BLOK 2, např. Elektřina / Středověk / Rostliny]\n' +
              '  3) [BLOK 3, např. Optika / Novověk / Živočichové]\n' +
              '  4) [BLOK 4, např. Moderní fyzika / 20. století / Člověk]\n' +
              '• Dokončení: Zapiš zvolenou identitu a bloky do AGENTS.md i doc/history.md, spusť npm run build a zkontroluj vzhled rozcestníku v prohlížeči.'
          },
          {
            label: '3. Přidání libovolné kapitoly',
            subtitle: 'Krok 3 / 3 — Opakovatelný prompt pro Kapitolu 1, 2, 3… (můžete do chatu rovnou přetáhnout vlastní PDF)',
            hint: 'Přepište pole v [závorkách] a opakujte pro každou další kapitolu',
            prompt:
              '=== PROMPT 3: PŘIDÁNÍ KAPITOLY (opakujte pro Kapitolu 1, 2, 3…) ===\n' +
              'Přečti si AGENTS.md a doc/history.md. Podle pravidel projektu vytvoř novou kapitolu a dodrž přesně 3 záložky v ChapterShell (Teorie | Interaktivní ukázka | Procvičování, bez PINu):\n\n' +
              '• Číslo, blok a název: Kapitola [ČÍSLO, např. 1] · blok „[NÁZEV BLOKU]“ · název „[NÁZEV KAPITOLY]“.\n' +
              '• Podklady a návaznost: [Buď „Vycházej z přiloženého PDF/Wordu v chatu“, nebo vypište 4–5 klíčových bodů učiva] a logicky naváž na předchozí kapitoly v doc/history.md.\n' +
              '• Záložka 1 – Teorie (TheoryTab.tsx): Stručné výkladové karty, klíčové pojmy a srozumitelné příklady pro cílový ročník.\n' +
              '• Záložka 2 – Interaktivní ukázka (InteractiveTab.tsx): Vytvoř [POPIS UKÁZKY, např. interaktivní vektorovou mapu / klikací schéma / simulátor s posuvníky / časovou osu] čistě klientsky bez externích obrázků.\n' +
              '• Záložka 3 – Procvičování (PracticeTab.tsx): [POČET, např. 8] otázek v sdílené komponentě ReviewQuiz (bez spoilerů v nadpisech, s didaktickým vysvětlením u každé odpovědi).\n' +
              '• Dokončení: Zaregistruj kapitolu v src/registry/chapters.ts, doplň záznam a probrané pojmy do doc/history.md, ověř npm run build a otestuj všechny 3 záložky i dokončení kvízu v prohlížeči bez chyb v konzoli.'
          }
        ],
        iterateTips: [
          {
            label: '+ Přidat Kapitolu 2 z přiloženého PDF',
            prompt: 'Přečti si AGENTS.md a doc/history.md. Podle přiloženého PDF v chatu a přesného vzoru Kapitoly 1 přidej Kapitolu 2 se všemi 3 záložkami (Teorie, Interaktivní ukázka, Procvičování v ReviewQuiz), zaregistruj ji do chapters.ts, doplň doc/history.md a ověř npm run build.'
          },
          {
            label: '+ Zkontrolovat všechny kapitoly v prohlížeči',
            prompt: 'Spusť lokální server, otevři portál v prohlížeči, proklikej rozcestník, filtr bloků, všechny 3 záložky i dokončení kvízu a oprav případné chyby v konzoli.'
          },
          {
            label: '+ Doplnit vizuální detaily v interaktivní ukázce',
            prompt: 'Vylepši čitelnost a vizuální detaily v InteractiveTab.tsx aktuální kapitoly tak, aby se skvěle ovládala myší na projektoru i prstem na mobilu, a ověř npm run build.'
          },
          {
            label: '+ Připravit čistý tisk teorie (A4)',
            prompt: 'Doplň do ChapterShell tlačítko „Vytisknout shrnutí“ a čistý styl @media print pro záložku Teorie (skryje navigaci a vytiskne čistý studijní list na A4).'
          }
        ]
      },
      {
        id: 'antigravity-game',
        subject: 'Ukázka 2 · 2.5D Indie hra',
        subjectClass: 'hra',
        typeTitle: 'Moderní 2.5D akční hra (vlastní engine)',
        shortExample: 'Bez Unity/Godotu · Three.js PBR + Bloom efekty · Vzor: Neo-Contra 2.5D (3 úrovně, Bossové, Co-op)',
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
      }
    ]
  });
})();
