/* ==========================================================================
   Metoda 2: Google AI Studio (Build v cloudu) — metadata, silné stránky a limity
   ========================================================================== */

window.AiTvorbaRegistry.registerMeta('studio', {
  name: 'Google AI Studio (Build v cloudu)',
  shortName: 'AI Studio',
  cardTitle: 'Google AI Studio',
  icon: 'studio',
  badge: '0 Kč · Cloud · 18+',
  toolUrl: 'https://aistudio.google.com/',
  toolLabel: 'Otevřít AI Studio',
  prepTitle: 'Krok 0 · Kde a jak prompt v Google AI Studiu použít',
  prepSteps: [
    {
      title: 'Otevřete AI Studio',
      text: 'Přejděte na [[aistudio.google.com]] a přihlaste se účtem 18+.'
    },
    {
      title: 'Přepněte na Build',
      text: 'V levém menu zvolte sekci [[Build]] (tvorba aplikací s živým náhledem).'
    },
    {
      title: 'Vložte prompt',
      text: 'Zkopírujte prompt níže, odešlete a hotovou appku publikujte zdarma přes GitHub Pages.'
    }
  ],
  cardDesc: 'Moderní webové aplikace, 3D vizualizace i třídní hry v prohlížeči bez lokální instalace — zdarma přes GitHub Pages.',
  cardHighlights: [
    'Moderní vzhled, 3D scény i živá třídní hra',
    'Úpravy kliknutím na prvek (Annotation Mode)',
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
    'O třídu lepší vzhled než Canvas: moderní komponenty, ikony, 3D vizualizace i data oddělená od kódu.',
    'Úpravy myší (Annotation Mode): zakroužkujete prvek přímo v náhledu a AI upraví přesně danou část.',
    '0 Kč bez platební karty: hotový projekt pošlete na GitHub a zdarma zveřejníte přes GitHub Pages.'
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
