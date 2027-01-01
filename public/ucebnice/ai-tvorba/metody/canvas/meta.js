/* ==========================================================================
   Metoda 1: Gemini Canvas — metadata, silné stránky, limity a výstupy
   ========================================================================== */

window.AiTvorbaRegistry.registerMeta('canvas', {
  name: 'Gemini Canvas',
  shortName: 'Canvas',
  cardTitle: 'Gemini Canvas',
  icon: 'canvas',
  badge: 'Nejrychlejší · 1 soubor',
  toolUrl: 'https://gemini.google.com/',
  toolLabel: 'Otevřít Gemini',
  prepTitle: 'Krok 0 · Kde a jak prompt v Gemini Canvas použít',
  prepSteps: [
    {
      title: 'Otevřete Gemini',
      text: 'Přejděte na [[gemini.google.com]] (běžný nebo školní účet Google).'
    },
    {
      title: 'Zapněte Canvas',
      text: 'Pod polem chatu klikněte na [[Nástroje]] a zapněte režim [[Canvas]].'
    },
    {
      title: 'Vložte prompt',
      text: 'Zkopírujte prompt níže, odešlete a vpravo se ihned spustí živý náhled.'
    }
  ],
  cardDesc: 'Rychlé kvízy, trenažéry, simulace i 2D minihry přímo vedle chatu.',
  cardHighlights: [
    'Hotovo za 5–10 min bez instalace',
    '1 soubor funkční i offline',
    'Učebna, Weby Google i síťový disk'
  ],
  ctaLabel: 'Vybrat Canvas',
  subtitle: 'Jeden samostatný HTML soubor přímo vedle chatu — bez instalace a programování.',
  theme: {
    main: '#2563eb',
    dark: '#1d4ed8',
    soft: '#eff6ff',
    border: '#bfdbfe',
    glow: 'rgba(37, 99, 235, 0.14)'
  },
  pros: [
    'Hotovo za 5–10 min: kvíz, trenažér, simulace nebo 2D hra bez instalace.',
    'Živý náhled vedle chatu: vzhled i chyby doladíte jednoduše česky.',
    '1 soubor (.html): spustíte dvojklikem na jakémkoliv PC i bez internetu.'
  ],
  cons: [
    'Jen menší aplikace: u delšího kódu mohou další úpravy rozbít starší části.',
    '1 obrazovka bez databáze: nehodí se pro rozsáhlé portály ani uživatelské účty.',
    'Bez živé třídy na mobilech: neumí propojit mobily žáků s tabulí (pro to zvolte AI Studio).'
  ],
  iterateTips: [
    {
      label: '+ Zvětšit pro projektor',
      prompt: 'Zvětši písmo a tlačítka, aby aplikace byla dobře čitelná i na projektoru.'
    },
    {
      label: '+ Přidat skóre a Nový pokus',
      prompt: 'Přidej tlačítko „Nový pokus“ a přehledné počítadlo skóre.'
    },
    {
      label: '+ Opravit chybu kliknutí',
      prompt: 'Když kliknu na [POPIS PRVKU], nic se nestane — oprav tuto chybu a zbytek ponech beze změny.'
    }
  ]
});
