/* ==========================================================================
   Metoda 2: Google AI Studio (Build) — šablony (Informatika, Čeština, Fyzika)
   ========================================================================== */

window.AiTvorbaRegistry.registerTemplates('studio', {
  apps: [
    {
      id: 'studio-it',
      subject: 'Informatika',
      subjectClass: 'it',
      typeTitle: 'Krokovatelný simulátor algoritmů',
      shortExample: 'Řadicí algoritmy se pseudokódem a soubojem',
      metaprompt:
        'Vytvoř čistě klientskou interaktivní aplikaci (React + TypeScript).\n' +
        'ZÁKAZ: Nepoužívej Gemini API ani žádné API klíče. Vše běží 100% lokálně v prohlížeči.\n\n' +
        '1. ZADÁNÍ:\n' +
        '- Oblast: [PŘEDMĚT, např. Informatika], úroveň: [ROČNÍK, např. 3. roč. SŠ]\n' +
        '- Téma: [TÉMA, např. řadicí algoritmy / BFS & DFS / plánování CPU]\n\n' +
        '2. ARCHITEKTURA:\n' +
        '- 2 záložky: 1) „Krokovací laboratoř“, 2) „Porovnání & Statistika“.\n' +
        '- Předpočítej kroky do pole stavů (snapshots) pro plynulé krokování VPŘED i VZAD + rychlost.\n' +
        '- Souběžně zvýrazňuj řádek českého pseudokódu a počítej klíčové operace.\n\n' +
        '3. DESIGN:\n' +
        '- Světlý kontrastní vzhled pro projektor, bez alert(), kompletně v češtině.',
      samplePrompt:
        'Vytvoř aplikaci „Laboratoř řadicích algoritmů“ (React + TypeScript) pro 2.–3. ročník SŠ.\n' +
        'DŮLEŽITÉ: 100% klientská aplikace — NEPOUŽÍVEJ Gemini API ani žádný API klíč.\n\n' +
        '1. ZÁLOŽKA „KROKOVÁNÍ“:\n' +
        '- Algoritmy: Bubble Sort, Selection Sort, Insertion Sort, Quick Sort.\n' +
        '- Vstupy: Náhodný, Téměř seřazený, Obrácený, Vlastní (8–20 čísel).\n' +
        '- Barevné sloupce (porovnání, výměna, pivot, seřazeno), ovládání Start/Pauza/Krok zpět/Krok vpřed/Reset/Rychlost.\n' +
        '- Český pseudokód se zvýrazněním řádku, krátkým komentářem kroku a počítadlem porovnání i výměn.\n\n' +
        '2. ZÁLOŽKA „SOUBOJ“:\n' +
        '- Souběžný běh 2 algoritmů nad stejným polem + srovnávací tabulka operací.\n\n' +
        '3. DESIGN:\n' +
        '- Světlý kontrastní styl pro projektor, responzivní, bez alert(), vše česky.'
    },
    {
      id: 'studio-cj',
      subject: 'Čeština',
      subjectClass: 'cj',
      typeTitle: 'Laboratoř rozboru textu',
      shortExample: 'Maturitní rozbor (tropy, figury, vypravěč)',
      metaprompt:
        'Vytvoř aplikaci „Laboratoř rozboru textu“ (React + TypeScript) pro rozbor literárních ukázek.\n' +
        'ZÁKAZ: Nepoužívej Gemini API ani API klíče. Ukázky i klíč ulož do lokálního datového souboru.\n\n' +
        '1. ZADÁNÍ:\n' +
        '- Úroveň: [ROČNÍK, např. 3.–4. roč. SŠ], okruh: [OKRUH, např. literatura 19.–20. st.]\n' +
        '- Připrav [POČET, např. 4] přesné krátké ukázky z volných děl.\n\n' +
        '2. ROZHRANÍ:\n' +
        '- Výběr ukázky → pracovní plocha (vlevo text s barevnou paletou pro označování jazykových prostředků, vpravo rozbor: druh, žánr, vypravěč, kompozice).\n' +
        '- Vyhodnocení s definicemi pojmů a čistý tisk výsledku (window.print()).\n\n' +
        '3. DESIGN:\n' +
        '- Světlý redakční styl s výbornou čitelností, bez alert(), spisovná čeština.',
      samplePrompt:
        'Vytvoř aplikaci „Maturitní literární laboratoř“ (React + TypeScript) pro 3.–4. ročník SŠ.\n' +
        'DŮLEŽITÉ: 100% klientská aplikace bez Gemini API. Ukázky a anotace ulož do samostatného .ts datového souboru.\n\n' +
        '1. 4 UKÁZKY Z VOLNÝCH DĚL (8–14 řádků):\n' +
        '- 1) K. H. Mácha – Máj (epiteton, personifikace, přirovnání, rým).\n' +
        '- 2) K. J. Erben – Polednice (zvukomalba, přímá řeč, elipsa).\n' +
        '- 3) J. Neruda – Povídky malostranské (ironie, charakteristika, er-forma).\n' +
        '- 4) K. Čapek – R.U.R. (drama, scénické poznámky, konflikt).\n\n' +
        '2. FUNKCE:\n' +
        '- Levý panel: Klikatelné úseky + paleta (Metafora, Personifikace, Zvukomalba, Přirovnání, Kontrast).\n' +
        '- Pravý panel: Kvízové karty pro druh, žánr, vypravěče / lyrický subjekt a téma.\n' +
        '- Kontrola zobrazí vzorové řešení, stručné definice tropů/figur a tlačítko Tisk shrnutí.\n\n' +
        '3. DESIGN:\n' +
        '- Světlý učebnicový styl, vysoký kontrast, bez alert(), vše česky.'
    },
    {
      id: 'studio-fyz',
      subject: 'Fyzika',
      subjectClass: 'fyz',
      typeTitle: 'Virtuální laboratoř s živými grafy',
      shortExample: 'Harmonický oscilátor: y(t), v(t), a(t) a energie',
      metaprompt:
        'Vytvoř virtuální fyzikální laboratoř (React + TypeScript) s živými grafy.\n' +
        'ZÁKAZ: 100% klientská aplikace bez Gemini API a bez API klíčů.\n\n' +
        '1. ZADÁNÍ:\n' +
        '- Úroveň: [ROČNÍK, např. 2.–3. roč. SŠ], systém: [SYSTÉM, např. pružinový oscilátor / RLC obvod]\n\n' +
        '2. FYZIKA A VIZUALIZACE:\n' +
        '- Fyzikální modul v jednotkách SI s numericky stabilním řešičem Runge-Kutta 4. řádu (RK4).\n' +
        '- 2 sloupce: vlevo animace + posuvníky + Start/Pauza/Zpomalit/Reset; vpravo živé grafy [VELIČINY, např. y(t), v(t), a(t)] a graf energií.\n' +
        '- Záložka „3 laboratorní mise“ s automatickou kontrolou.\n\n' +
        '3. DESIGN:\n' +
        '- Světlý vědecký dashboard pro projektor, SI osy, bez alert(), česky.',
      samplePrompt:
        'Vytvoř virtuální laboratoř „Harmonický oscilátor na pružině“ (React + TypeScript) pro 2.–3. ročník SŠ.\n' +
        'DŮLEŽITÉ: 100% klientská aplikace bez Gemini API a API klíčů.\n\n' +
        '1. FYZIKA (SI + RK4):\n' +
        '- Samostatný modul řešící m·a = −k·y − b·v metodou Runge-Kutta 4. řádu (RK4).\n' +
        '- Parametry: m (0,2–5 kg), k (5–100 N/m), y0 (−0,5 až 0,5 m), tlumení b (0–2 kg/s). Výpočet T, f, ω.\n\n' +
        '2. VIZUALIZACE:\n' +
        '- Vlevo: Pružina se závažím, metrová osa, přepínatelné vektory F a v, Start / Pauza / 0,25× / Reset.\n' +
        '- Vpravo: Živý graf posledních 10 s s přepínači y(t), v(t), a(t) + sloupcový graf Ek, Ep, E_celk (při b=0 konstantní).\n\n' +
        '3. 3 MISE:\n' +
        '- 1) Nastav m a k pro T = 1,00 s (±0,03 s).\n' +
        '- 2) Zastav v bodě max. rychlosti a nulového zrychlení.\n' +
        '- 3) Nastav tlumení b tak, aby amplituda klesla pod polovinu do 3 kmitů.\n\n' +
        '4. DESIGN:\n' +
        '- Světlý vědecký vzhled, jasné SI jednotky, bez alert(), vše česky.'
    }
  ]
});
