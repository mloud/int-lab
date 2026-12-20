/* ==========================================================================
   Metoda 1: Gemini Canvas — šablony (Matematika, Čeština, Fyzika, Hry + Vlastní projekt)
   ========================================================================== */

window.AiTvorbaRegistry.registerTemplates('canvas', {
  customProject: {
    id: 'custom',
    subject: 'Vlastní projekt',
    subjectClass: 'custom',
    typeTitle: 'Vytvořit vlastní projekt v Gemini Canvas',
    shortExample: 'Univerzální šablona pro jakýkoliv předmět, obor či projekt',
    metaprompt:
      'Jsi zkušený didaktik a frontend vývojář. Vytvoř interaktivní webovou aplikaci podle zadání níže.\n\n' +
      '1. ZADÁNÍ:\n' +
      '- Oblast / předmět: [OBLAST NEBO PŘEDMĚT]\n' +
      '- Cílová úroveň: [ROČNÍK A ÚROVEŇ]\n' +
      '- Konkrétní téma: [TÉMA APLIKACE]\n' +
      '- Typ aktivity: [NAPŘ. KVÍZ / TRENAŽÉR / SIMULACE / TŘÍDĚNÍ POJMŮ / ÚNIKOVKA]\n\n' +
      '2. OBSAH A INTERAKCE:\n' +
      '- Připrav [POČET, např. 8–12] konkrétních úloh nebo interaktivních prvků k tématu.\n' +
      '- Okamžitá zpětná vazba s krátkým vysvětlením správného řešení + možnost nápovědy.\n' +
      '- Přehledné skóre, ukazatel postupu a tlačítko pro opakování / novou sadu.\n\n' +
      '3. TECHNICKÉ PODMÍNKY:\n' +
      '- Pouze 1 soubor (HTML + CSS + vanilla JS), ZERO externích CDN — 100% offline přes file://.\n' +
      '- Světlý kontrastní design vhodný na projektor (1366×768) i mobil, žádné alert()/confirm(), vše v češtině.',
    samplePrompt:
      'Jsi frontend vývojář a autor vzdělávacích aplikací. Vytvoř interaktivní procvičovací aplikaci „Třídění pojmů & Rychlý test“ na téma Základy počítačových sítí (úroveň 2. ročníku SŠ).\n\n' +
      '1. FUNKCE (2 PŘEPÍNATELNÉ REŽIMY):\n' +
      '- Režim 1 „Třídění“: 12 karet pojmů (IP adresa, MAC adresa, DNS, DHCP, HTTP, HTTPS, Switch, Router, Firewall, TCP, UDP, Ping), které uživatel kliknutím nebo přetažením zařazuje do 3 kategorií (Adresování, Protokoly a služby, Síťové prvky).\n' +
      '- Režim 2 „Rychlý test“: 8 náhodně promíchaných otázek s okamžitým vysvětlením po každé odpovědi.\n' +
      '- Zobrazuj průběžné skóre, počet chyb a tlačítko „Nový pokus“ (včetně možnosti procvičit jen chybné položky).\n\n' +
      '2. TECHNICKÉ PODMÍNKY:\n' +
      '- Pouze 1 HTML soubor (vanilla JS/CSS), 0 externích CDN (100% offline z file://).\n' +
      '- Světlý kontrastní vzhled bez zbytečného scrollování, žádné alert()/confirm(), kompletně v češtině.'
  },
  apps: [
    {
      id: 'canvas-mat',
      subject: 'Matematika',
      subjectClass: 'mat',
      typeTitle: 'Vizuální trenažér & kvíz',
      shortExample: 'Zlomky: porovnávání, krácení a sčítání',
      metaprompt:
        'Jsi didaktik matematiky a frontend vývojář. Vytvoř vizuální procvičovací trenažér podle zadání níže.\n\n' +
        '1. ZADÁNÍ A CÍLOVÁ ÚROVEŇ:\n' +
        '- Oblast a úroveň: Matematika, [ROČNÍK, např. 7. ročník ZŠ]\n' +
        '- Konkrétní téma: [TÉMA, např. porovnávání, krácení a sčítání zlomků]\n' +
        '- Rozsah hodnot: [ROZSAH, např. jmenovatele 2–12, společný jmenovatel max. 24]\n\n' +
        '2. VIZUÁLNÍ MODEL A INTERAKCE:\n' +
        '- Vytvoř [POČET, např. 3] přepínatelné režimy úloh od lehčích po těžší.\n' +
        '- Přidej interaktivní SVG model ([MODEL, např. klikací dílky kruhu a obdélníkového pásu]), který ukazuje vztah mezi zlomky a lze jej v režimu „Test“ skrýt.\n' +
        '- Tlačítko „Nápověda“ zobrazí jen 1. krok (např. společný jmenovatel) bez výsledku; po kontrole zobraz srozumitelný postup i kontrolu základního tvaru.\n' +
        '- Kolo o 10 úlohách, skóre, série (streak), potvrzení klávesou Enter a přehled chyb na konci.\n\n' +
        '3. TECHNICKÉ PODMÍNKY:\n' +
        '- Pouze 1 soubor (HTML + CSS + vanilla JS + inline SVG), ZERO externích CDN — 100% offline přes file://.\n' +
        '- Světlý kontrastní design pro projektor (1366×768) i tablet, žádné alert()/confirm(), spisovná čeština.',
      samplePrompt:
        'Jsi didaktik matematiky a frontend vývojář. Vytvoř interaktivní trenažér „Vizuální zlomky“ (úroveň 7. ročníku ZŠ).\n\n' +
        '1. 3 REŽIMY ÚLOH (JMENOVATELE 2, 3, 4, 5, 6, 8, 10, 12; NSN MAX. 24):\n' +
        '- Porovnávání: volba <, = nebo > mezi dvěma zlomky s možností rozdělit modely na společný jmenovatel.\n' +
        '- Krácení na základní tvar: zadání zkráceného čitatele a jmenovatele; aplikace upozorní, pokud zlomek ještě jde dál krátit.\n' +
        '- Sčítání a odčítání: úlohy s různými jmenovateli a kladným výsledkem; zadání výsledku jako zlomek v základním tvaru.\n\n' +
        '2. INTERAKTIVNÍ SVG MODEL A ZPĚTNÁ VAZBA:\n' +
        '- Přepínač modelu „Kruh / Pás“ s klikacími dílky pro vybarvení zlomku a tlačítkem „Ukázat společný jmenovatel“ (v režimu „Test“ skryté).\n' +
        '- Tlačítko „Nápověda“ napoví nejmenší společný násobek (NSN) bez konečného výsledku. Po odeslání zobraz celý rozpis řešení.\n' +
        '- Kolo o 10 úlohách, počítadlo skóre a série (streak), souhrn chyb na konci, ovládání klávesou Enter.\n\n' +
        '3. TECHNICKÉ PODMÍNKY:\n' +
        '- Pouze 1 HTML soubor (vanilla JS/CSS + inline SVG), 0 externích CDN (100% offline z file://).\n' +
        '- Světlý kontrastní vzhled bez zbytečného scrollování, žádné alert()/confirm(), kompletně v češtině.'
    },
    {
      id: 'canvas-cj',
      subject: 'Čeština',
      subjectClass: 'cj',
      typeTitle: 'Diagnostická úloha „Detektiv chyb“',
      shortExample: 'Interpunkce a shoda v souvislém textu',
      metaprompt:
        'Jsi jazykový korektor a webový vývojář. Vytvoř interaktivní aktivitu „Najdi a oprav chybu“ podle zadání níže.\n\n' +
        '1. ZADÁNÍ:\n' +
        '- Úroveň: [ROČNÍK, např. 2. ročník SŠ]\n' +
        '- Jazykový jev: [JEV, např. interpunkce v souvětí, shoda podmětu s přísudkem]\n\n' +
        '2. FUNKCE:\n' +
        '- [POČET, např. 2] souvislé texty (120–160 slov), v každém přesně [POČET CHYB, např. 8] jednoznačných chyb.\n' +
        '- Klikatelná slova/mezery; u chyby nabídni 3 možnosti opravy + ihned zobraz přesné pravidlo ČJ.\n' +
        '- Počítadlo nalezených chyb, planých kliknutí a přehled pravidel k tisku.\n\n' +
        '3. TECHNICKÉ PODMÍNKY:\n' +
        '- 1 soubor HTML/CSS/JS bez CDN (100% offline z file://), klidná čitelná typografie, bez alert(), bezchybná čeština.',
      samplePrompt:
        'Jsi jazykový korektor a frontend vývojář. Vytvoř aplikaci „Pravopisný detektiv“ pro 2. ročník SŠ.\n\n' +
        '1. OBSAH (2 PŘEPÍNATELNÉ TEXTY, CCA 140 SLOV):\n' +
        '- 1) Reportáž ze školní expedice, 2) Recenze filmu.\n' +
        '- V každém textu ukryj přesně 8 nesporných chyb: 3× shoda podmětu s přísudkem, 3× čárka (vedlejší věta, volný přístavek), 2× předpony s-/z- či velká písmena.\n\n' +
        '2. INTERAKCE:\n' +
        '- Každé slovo/hrana je klikatelné. Správné místo zaznamená „planý poplach“.\n' +
        '- U chyby otevři výběr ze 3 oprav; po správné volbě oprav text zeleně a v pravém panelu zobraz pravidlo.\n' +
        '- Tlačítko „Nápověda“ (zvýrazní odstavec s chybou) + závěrečné shrnutí slabých pravidel.\n\n' +
        '3. TECHNICKÉ PODMÍNKY:\n' +
        '- 1 HTML soubor (vanilla JS/CSS), 0 CDN (offline file://), světlý čitelný styl (řádkování 1.8), bez alert().'
    },
    {
      id: 'canvas-fyz',
      subject: 'Fyzika',
      subjectClass: 'fyz',
      typeTitle: 'Vizualizace 1 jevu s misemi',
      shortExample: 'Šikmý vrh s vektory rychlosti a cíli',
      metaprompt:
        'Jsi autor fyzikálních vizualizací a frontend vývojář. Vytvoř 2D simulaci jednoho jevu podle zadání níže.\n\n' +
        '1. ZADÁNÍ:\n' +
        '- Úroveň: [ROČNÍK, např. 1. ročník SŠ]\n' +
        '- Jev: [JEV, např. šikmý vrh / skládání vlnění / Ohmův zákon]\n\n' +
        '2. FYZIKA A ŘÍZENÉ ÚKOLY:\n' +
        '- Výpočty odděl do čistých komentovaných funkcí v jednotkách SI.\n' +
        '- Posuvníky: [PARAMETRY S JEDNOTKAMI A ROZSAHY] + živý panel hodnot a vektorů.\n' +
        '- Panel „3 mise“ s automatickým vyhodnocením splnění.\n\n' +
        '3. TECHNICKÉ PODMÍNKY:\n' +
        '- 1 HTML soubor (HTML5 <canvas>, vanilla JS/CSS), 0 externích CDN (offline file://).\n' +
        '- Vše na jednu obrazovku (1366×768) bez scrollování, světlý styl, bez alert(), česky.',
      samplePrompt:
        'Jsi vývojář fyzikálních simulací. Vytvoř simulaci „Šikmý vrh v homogenním tíhovém poli“.\n\n' +
        '1. FYZIKA (SI JEDNOTKY):\n' +
        '- Analytické vzorce v čistých funkcích: x(t)=v0·cos(α)·t, y(t)=y0+v0·sin(α)·t−0.5·g·t².\n' +
        '- Posuvníky: v0 (5–50 m/s), α (0°–90°), y0 (0–20 m), prostředí (Země 9,81 / Měsíc 1,62 / Mars 3,71 m/s²).\n' +
        '- Přepínač vektorů rychlosti (vx, vy) a „duchů“ předchozích trajektorií. Živě zobrazuj T, dolet d, h_max.\n\n' +
        '2. 3 MISE (přepínač Volně / Mise):\n' +
        '- 1) Zásah cíle v 40 m na Zemi při y0=0 m a v0=22 m/s.\n' +
        '- 2) Přehoz zdi (výška 15 m ve 25 m) a zásah cíle v 50 m.\n' +
        '- 3) Dva různé úhly se stejným doletem na Měsíci.\n\n' +
        '3. TECHNICKÉ PODMÍNKY:\n' +
        '- 1 HTML soubor (Canvas + vanilla JS/CSS), 0 CDN (offline file://), metrová mřížka, Start/Pauza/Krok/Reset, bez alert(), česky.'
    },
    {
      id: 'canvas-hra',
      subject: 'Hry',
      subjectClass: 'hra',
      typeTitle: '2D arkáda & akční plošinovka',
      shortExample: 'Závody shora (Micro Machines) nebo akční plošinovka (Contra)',
      sampleSwitcherLabel: 'Vzorová hra:',
      metaprompt:
        'Jsi zkušený vývojář 2D webových her. Vytvoř hratelnou hru pro PC (klávesnice / myš) podle zadání níže.\n\n' +
        '1. ZADÁNÍ HRY:\n' +
        '- Žánr a pohled kamery: [ŽÁNR, např. závodní arkáda shora / boční akční plošinovka / bludiště / postřehovka]\n' +
        '- Téma a hlavní postava: [TÉMA A HRDINA, např. autíčko na školním stole / voják v džungli]\n' +
        '- Ovládání na PC: [OVLÁDÁNÍ, např. klávesnice (Šipky nebo WASD + Mezerník) / klávesnice + myš]\n\n' +
        '2. HERNÍ MECHANIKY A OBRAZOVKY:\n' +
        '- Cíl hry a postup: [CÍL, např. projet 3 kola na 1. místě / prostřílet se na konec úrovně k bossovi]\n' +
        '- Překážky, soupeři a bonusy: [NEPŘÁTELÉ, PŘEKÁŽKY A POWER-UPY]\n' +
        '- Férová hratelnost: [POČET ŽIVOTŮ, např. 3 životy s krátkou nesmrtelností po zásahu], plynulý nárůst obtížnosti a pauza klávesou P.\n' +
        '- 3 stavy přímo v plátně: Úvodní obrazovka s návodem ovládání → Hra s HUDem (skóre, životy/čas, rekord) → Konec hry / Vítězství s tlačítkem „Hrát znovu“.\n\n' +
        '3. TECHNICKÉ PODMÍNKY (UČEBNA & SÍŤOVÝ DISK):\n' +
        '- Pouze 1 samostatný HTML soubor (HTML5 <canvas>, vanilla JS/CSS), ZERO externích obrázků, zvuků a CDN — 100% funkční offline přes file://.\n' +
        '- Pohyb počítej přes requestAnimationFrame a deltaTime (omezené na max. 0.05 s), retro zvuky generuj přes Web Audio API (s tlačítkem Zvuk zap/vyp).\n' +
        '- Plátno roztáhni na celé okno (100vw × 100vh, margin: 0, overflow: hidden) s automatickým přizpůsobením velikosti, zablokuj posuv stránky šipkami/mezerníkem, žádné alert(), vše česky.',
      samplePrompts: [
        {
          id: 'micromachines',
          label: '1. Závodní arkáda (styl Micro Machines)',
          subtitle: 'Závody angličáků shora mezi pravítky, tužkami a inkoustem na školní lavici',
          prompt:
            'Jsi vývojář 2D arkádových her. Vytvoř kompletní hratelnou top-down závodní hru „Mikro-závodníci na školní lavici“ ve stylu klasiky Micro Machines.\n\n' +
            '1. TRAŤ NA ŠKOLNÍM STOLE A POHLED SHORA:\n' +
            '- Velká uzavřená trať (cca 2400×1600 px) na dřevěné desce stolu, kamera plynule sleduje hráčovo autíčko.\n' +
            '- Mantinely a překážky vykresli čistou vektorovou grafikou na <canvas>: pravítka, tužky, sešity, pružné gumy (odrážejí auto), rozlitý inkoust (krátký smyk) a žluté šipky zrychlení (boost).\n' +
            '- Závod na 3 kola hlídaný průjezdními checkpointy (nelze zkracovat trať) + malá minimapa v rohu a šipka k dalšímu checkpointu.\n\n' +
            '2. FYZIKA AUTA, AI SOUPEŘI A OVLÁDÁNÍ (KLÁVESNICE):\n' +
            '- Zábavná arkádová 2D fyzika s lehkým driftem v zatáčkách, stopami pneumatik na stole a obláčky kouře.\n' +
            '- Ovládání: Šipky nebo WASD (plyn, brzda/zpátečka, zatáčení), Mezerník = ruční brzda do smyku, R = vrácení na poslední checkpoint, P = pauza.\n' +
            '- Hráč závodí proti 3 barevným AI autíčkům, která sledují waypoints trati s drobnou odchylkou a vzájemnými kolizemi.\n\n' +
            '3. OBRAZOVKY, ZVUK A TECHNICKÉ PODMÍNKY:\n' +
            '- 3 stavy v plátně: Start (výběr barvy autíčka + přehled kláves) → Odpočet 3-2-1-START! a závod (HUD: pořadí 1./4, kolo 1/3, čas a nejrychlejší kolo) → Cílová výsledková listina s tlačítkem „Nový závod“.\n' +
            '- Syntetizovaný zvuk motoru, smyku a odrazu přes Web Audio API + tlačítko „Zvuk zap/vyp“.\n' +
            '- Pouze 1 HTML soubor (vanilla JS/CSS + <canvas>), 0 externích obrázků a CDN (100% offline z file://), fyzika přes deltaTime, plátno přes celé okno (100vw × 100vh, overflow: hidden), zablokuj scrollování stránky šipkami/mezerníkem, žádné alert(), vše česky.'
        },
        {
          id: 'contra',
          label: '2. Akční plošinovka (styl Contra)',
          subtitle: 'Boční run-and-gun akce se střelbou do 8 směrů, power-upy a bossem na konci',
          prompt:
            'Jsi vývojář 2D retro akčních her. Vytvoř kompletní hratelnou boční run-and-gun plošinovku „Operace Železná džungle“ inspirovanou klasikou Contra.\n\n' +
            '1. OVLÁDÁNÍ NA PC (KLÁVESNICE NEBO KLÁVESNICE + MYŠ):\n' +
            '- Režim Klávesnice: A/D nebo Šipky ←/→ běh, W/↑ míření nahoru (v běhu šikmo), S/↓ přikrčení + se skokem seskok z tenké plošiny dolů, Mezerník (nebo Z) skok, J/X/Ctrl střelba v 8 směrech.\n' +
            '- Souběžně podporuj i Myš: míření kurzorem myši a střelbu levým tlačítkem (hráč může použít, co mu vyhovuje). Klávesa P = pauza.\n\n' +
            '2. ÚROVEŇ, ZBRANĚ (POWER-UPY) A NEPŘÁTELÉ:\n' +
            '- Boční posuvná úroveň (cca 4200 px) s paralaxním pozadím: džungle, mosty nad vodou, propasti a vyvýšené průchozí plošiny (zespodu na ně lze vyskočit).\n' +
            '- 3 typy nepřátel: běžící vojáci, střelci na plošinách a otočné střílející věže ve zdech (výrazné oranžové střely, kterým lze uhnout) + na konci úrovně obrněný Boss (pevnostní stěna se 2 děly, blikajícím jádrem a ukazatelem zdraví).\n' +
            '- Létající bonusové kapsle po sestřelení pustí zbraň: S (Spread Gun — vějíř 5 střel), R (rychlopalba) a B (štít na 8 s).\n' +
            '- 3 životy + 3 sekundy blikající nesmrtelnosti po zásahu či pádu do propasti (bezpečný respawn na nejbližší plošině).\n\n' +
            '3. EFEKTY, ZVUK A TECHNICKÉ PODMÍNKY:\n' +
            '- Pixel-art / retro arkádová grafika kreslená procedurálně na <canvas>, částicové exploze, otřes kamery a 8bitové zvuky (střelba, skok, bonus, výbuch) přes Web Audio API s tlačítkem „Zvuk zap/vyp“.\n' +
            '- 3 obrazovky v plátně: Úvodní menu s přehledem ovládání → Hra s HUDem (životy, aktivní zbraň, skóre) → Vítězství / Game Over s tlačítkem „Hrát znovu“.\n' +
            '- Pouze 1 HTML soubor (vanilla JS/CSS), 0 externích obrázků a CDN (100% offline z file://), stabilní deltaTime (max. 0.05 s), plátno přes celé okno (100vw × 100vh, overflow: hidden), zablokuj scrollování stránky klávesami, žádné alert(), vše česky.'
        }
      ],
      iterateTips: [
        {
          label: '+ Roztáhnout na celé okno',
          prompt: 'Uprav styl i <canvas>, aby hra vyplňovala 100 % šířky i výšky okna (100vw × 100vh, margin: 0, overflow: hidden) a plynule se škálovala při změně velikosti okna.'
        },
        {
          label: '+ Upravit rychlost a obtížnost',
          prompt: 'Zpomal začátek hry o 25 %, dej hráči trochu více prostoru na reakci a zvyšuj obtížnost plynuleji.'
        },
        {
          label: '+ Opravit kolize a zasekávání',
          prompt: 'Zkontroluj a oprav kolize hráče s překážkami a plošinami, aby se postava ani auto nikde nezasekávalo a nepropadávalo.'
        },
        {
          label: '+ Vylepšit efekty a 8bit zvuky',
          prompt: 'Přidej výraznější částicové efekty, jemný otřes kamery při nárazu/výbuchu a vylepši retro zvuky přes Web Audio API.'
        },
        {
          label: '+ Přidat 2. trať / úroveň',
          prompt: 'Po dokončení 1. úrovně přidej přechod do 2. těžší úrovně s novým prostředím, rozložením překážek a novým bonusem.'
        }
      ]
    }
  ]
});
