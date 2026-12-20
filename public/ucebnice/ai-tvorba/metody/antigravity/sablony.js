/* ==========================================================================
   Metoda 3: Google Antigravity — šablony (Informatika, Čeština, Fyzika)
   ========================================================================== */

window.AiTvorbaRegistry.registerTemplates('antigravity', {
  apps: [
    {
      id: 'antigravity-it',
      subject: 'Informatika',
      subjectClass: 'it',
      typeTitle: 'Prohlížečové pískoviště (WebAssembly)',
      shortExample: 'SQL Detektivka nad reálným SQLite (sql.js)',
      metaprompt:
        'Vytvoř modulární prohlížečové pískoviště (Vite + React + TypeScript) pro výuku a procvičování informatiky.\n\n' +
        '1. ZADÁNÍ A TECHNOLOGIE:\n' +
        '- Úroveň: [ROČNÍK, např. 3. roč. SŠ], téma: [TÉMA, např. SQL přes sql.js / Python přes Pyodide].\n' +
        '- 100% klientský běh (WebAssembly), bez serveru a bez AI API klíčů.\n\n' +
        '2. ARCHITEKTURA:\n' +
        '- Zadání [POČET, např. 6] stupňovaných misí odděl do src/data/missions.ts.\n' +
        '- Automatická kontrola výsledku, 2 stupně nápovědy, ER schéma / tahák syntaxe, Reset.\n\n' +
        '3. AGENTNÍ OVĚŘENÍ A EXPORT:\n' +
        '- Nainstaluj závislosti, spusť dev server, v prohlížeči otestuj průchod 2 misemi i chybový dotaz.\n' +
        '- Připrav vite.config.ts (base: "./") a GitHub Actions pro GitHub Pages. Vše česky.',
      samplePrompt:
        'Vytvoř v této složce aplikaci „SQL Detektivka“ (Vite + React + TypeScript + sql.js) pro 3. ročník SŠ.\n\n' +
        '1. DATABÁZE (SQLITE V PROHLÍŽEČI):\n' +
        '- Zkopíruj sql-wasm.wasm lokálně do public/ (bez závislosti na externím CDN).\n' +
        '- Příběh „Zmizelý školní pohár“ — 4 tabulky: osoby(id, jmeno, role, trida), mistnosti(id, nazev, patro), pristupy_cipem(id, osoba_id, mistnost_id, cas_vstupu), svedectvi(id, osoba_id, vypoved).\n\n' +
        '2. 6 MISÍ (v src/data/missions.ts):\n' +
        '- 1) SELECT + WHERE, 2) čas + ORDER BY, 3) JOIN dvou tabulek, 4) LIKE ve výpovědích, 5) GROUP BY + COUNT, 6) finální usvědčení pachatele.\n\n' +
        '3. UI A TEST:\n' +
        '- Vlevo: zadání, ER schéma, 2 nápovědy, pokrok 1–6. Vpravo: SQL editor (Ctrl+Enter), tabulka výsledků, české vysvětlení SQL chyby, tlačítko „Ověřit misi“.\n' +
        '- Spusť v prohlížeči, ověř načtení WASM i první 2 mise a připrav nasazení na GitHub Pages.'
    },
    {
      id: 'antigravity-cj',
      subject: 'Čeština',
      subjectClass: 'cj',
      typeTitle: 'Modulární „živá učebnice“',
      shortExample: 'Mapa české literatury 19. a 20. století',
      metaprompt:
        'Vytvoř modulární „živou učebnici“ (Vite + React + TypeScript) pro studium literatury na SŠ.\n\n' +
        '1. ZADÁNÍ A ODDĚLENÁ DATA:\n' +
        '- Úroveň: [ROČNÍK, např. 2.–4. roč. SŠ], celek: [CELEK, např. Česká literatura 19.–20. st.].\n' +
        '- Veškerý obsah (etapy, autoři, díla, znaky, otázky) ulož do src/data/curriculum.json + přidej český návod UPRAVA-DAT.md.\n' +
        '- 100% statický běh bez databáze a bez AI API klíčů.\n\n' +
        '2. MODULY:\n' +
        '- Časová osa s vyhledáváním, „Srovnávač 2 směrů“, rychlý kvíz s vysvětlením a tisknutelný certifikát (@media print).\n\n' +
        '3. OVĚŘENÍ A EXPORT:\n' +
        '- Otestuj v prohlížeči bez chyb v konzoli; připrav GitHub Pages i build:offline (vite-plugin-singlefile).',
      samplePrompt:
        'Vytvoř v této složce portál „Mapa české literatury 19. a 20. století“ (Vite + React + TypeScript) pro SŠ.\n\n' +
        '1. DATA (src/data/literatura.json + UPRAVA-DAT.md):\n' +
        '- 6 etap: Národní obrození, Romantismus, Realismus, Česká moderna, Meziválečná próza a avantgarda, Literatura po r. 1945.\n' +
        '- U každé etapy: období, kontext, 4 znaky, 3 autoři po 2 dílech, 2 testové otázky.\n\n' +
        '2. 4 OBRAZOVKY:\n' +
        '- „Časová osa“ (rozklikávací karty + vyhledávání), „Srovnávač 2 směrů“ (znaky a hrdina vedle sebe), „Test k maturitě“ (10 náhodných otázek se zdůvodněním), „Certifikát“ (jméno, datum, čistý @media print do PDF).\n\n' +
        '3. OVĚŘENÍ A EXPORT:\n' +
        '- Světlý učebnicový design, 0 API klíčů. Otestuj všechny záložky v prohlížeči a připrav GitHub Pages workflow i skript build:offline (vite-plugin-singlefile).'
    },
    {
      id: 'antigravity-fyz',
      subject: 'Fyzika',
      subjectClass: 'fyz',
      typeTitle: '2D fyzikální laboratoř + export CSV',
      shortExample: 'Srážky a nakloněná rovina (Matter.js) → Google Tabulky',
      metaprompt:
        'Vytvoř 2D fyzikální laboratoř (Vite + React + TypeScript + matter-js) s dataloggerem a exportem CSV pro tabulkový procesor.\n\n' +
        '1. ZADÁNÍ:\n' +
        '- Úroveň: [ROČNÍK, např. 1.–2. roč. SŠ], sestavy: [SESTAVY, např. srážky vozíků, nakloněná rovina].\n\n' +
        '2. FYZIKA A EXPORT DAT:\n' +
        '- Pevné měřítko (100 px = 1 m) a konstantní krok dt pro přesné SI jednotky (m, s, m/s, kg·m/s).\n' +
        '- Datalogger vzorkuje každých 0,05 s; tlačítko „Export .csv“ s volbou oddělovače (; nebo ,) pro Google Tabulky a Excel.\n\n' +
        '3. OVĚŘENÍ A DISTRIBUCE:\n' +
        '- 0 API klíčů. Otestuj v prohlížeči experimenty i stažení CSV; připrav GitHub Pages i build:offline. Vše česky.',
      samplePrompt:
        'Vytvoř v této složce 2D laboratoř „Srážky a nakloněná rovina“ (Vite + React + TypeScript + matter-js) pro SŠ.\n\n' +
        '1. 2 REŽIMY:\n' +
        '- A) Srážka 2 vozíků: m1, m2 (0,5–5 kg), v1, v2 (−5 až +5 m/s), restituce e (0–1), živý součet hybnosti p_celk.\n' +
        '- B) Nakloněná rovina: úhel (5°–60°), hmotnost m, součinitel tření f (0–0,8).\n\n' +
        '2. SENZORY A CSV PRO GOOGLE TABULKY:\n' +
        '- Měřítko 100 px = 1 m, pevný časový krok. Záznam t [s], x1 [m], v1 [m/s], v2 [m/s], p [kg·m/s] + mini-graf rychlosti.\n' +
        '- Tlačítko „Stáhnout .csv“ (UTF-8, přepínač středník / čárka).\n\n' +
        '3. OVĚŘENÍ A EXPORT:\n' +
        '- Světlý laboratorní vzhled (Start/Pauza/Zpomalit/Reset). V prohlížeči ověř zachování hybnosti u pružné srážky a připrav GitHub Pages + build:offline.'
    }
  ]
});
