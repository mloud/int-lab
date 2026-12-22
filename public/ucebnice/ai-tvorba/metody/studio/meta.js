/* ==========================================================================
   Metoda 2: Google AI Studio (Build v cloudu) — metadata, silné stránky a limity
   ========================================================================== */

window.AiTvorbaRegistry.registerMeta('studio', {
  name: 'Google AI Studio (Build v cloudu)',
  shortName: 'AI Studio',
  cardTitle: 'Google AI Studio',
  icon: 'studio',
  badge: '0 Kč · Cloud · 18+',
  cardDesc: 'Moderní React + Tailwind aplikace v prohlížeči bez lokální instalace — zdarma a bez platební karty přes GitHub Pages.',
  cardHighlights: [
    'Moderní UI (React, Tailwind, ikony, animace)',
    'Úpravy vzhledu myší přes Annotation Mode',
    'Publikování zdarma přes GitHub Pages (0 Kč)'
  ],
  ctaLabel: 'Vybrat AI Studio',
  subtitle: 'Plnohodnotné vícesouborové React/TypeScript aplikace v prohlížeči — 100 % zdarma bez platební karty a bez instalace.',
  theme: {
    main: '#6d28d9',
    dark: '#5b21b6',
    soft: '#f5f3ff',
    border: '#ddd6fe',
    glow: 'rgba(109, 40, 217, 0.14)'
  },
  pros: [
    'O třídu lepší UI než Canvas: React + Tailwind CSS, vektorové ikony, animace a data oddělená od kódu.',
    'Annotation Mode: prvek v náhledu zakroužkujete myší a AI upraví přesně danou komponentu.',
    '0 Kč bez platební karty: hotový projekt pošlete jedním klikem na GitHub a zdarma zveřejníte přes GitHub Pages.'
  ],
  cons: [
    'Věkový limit 18+: prostředí je pro učitele a plnoleté studenty (hotovou appku bez AI API ale otevřou žáci všech věků).',
    'Školní EDU účet a Billing: tlačítko Publish (Cloud Run) na EDU účtu vyžaduje Google Cloud Billing — proto používejte bezplatný GitHub Pages.',
    'Hlídat Gemini API: u výukových aplikací volání API v promptu zakažte, ať provoz nikdy nestojí ani korunu.'
  ],
  iterateTips: [
    {
      label: '+ Zkontrolovat 0 Kč (bez API)',
      prompt: 'Zkontroluj celý projekt a odstraň jakékoliv volání Gemini API nebo požadavky na API klíč — vše musí běžet čistě klientsky bez nákladů.'
    },
    {
      label: '+ Přidat čistý tisk / PDF',
      prompt: 'Přidej tlačítko „Vytisknout přehled“ a doplň čistý tiskový styl (@media print), který skryje navigaci a zachová barvy i čitelnost na A4.'
    },
    {
      label: '+ Vylepšit čitelnost pro projektor',
      prompt: 'Zvětši písmo, kontrast karet a ovládací prvky tak, aby rozhraní působilo čistě a bylo skvěle čitelné i ze zadní lavice na projektoru.'
    },
    {
      label: '+ Tip: Annotation Mode',
      prompt: 'Zapni v náhledu AI Studia nástroj Annotation Mode, označ myší konkrétní prvek a připiš: Uprav rozvržení a odsazení této karty, zbytek aplikace ponech beze změny.'
    }
  ]
});
