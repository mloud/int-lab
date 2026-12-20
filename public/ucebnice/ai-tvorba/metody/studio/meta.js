/* ==========================================================================
   Metoda 2: Google AI Studio (Build) — metadata, silné stránky, limity a výstupy
   ========================================================================== */

window.AiTvorbaRegistry.registerMeta('studio', {
  name: 'Google AI Studio (Build — bez API)',
  shortName: 'AI Studio',
  cardTitle: 'Google AI Studio (Build)',
  icon: 'studio',
  badge: 'Více obrazovek',
  cardDesc: 'Vícesouborové React aplikace s grafy, záložkami a krokováním v prohlížeči.',
  cardHighlights: [
    'Záložky, grafy a krokování',
    'Čistě v prohlížeči (0 Kč za API)',
    'Sync na GitHub + export ZIP'
  ],
  ctaLabel: 'Vybrat AI Studio',
  subtitle: 'Vícesouborové React/TypeScript aplikace s grafy a záložkami — zcela bez placeného AI API.',
  theme: {
    main: '#6d28d9',
    dark: '#5b21b6',
    soft: '#f5f3ff',
    border: '#ddd6fe',
    glow: 'rgba(109, 40, 217, 0.14)'
  },
  pros: [
    'Vícesouborový React + TS: kód se při větších úpravách nerozpadá.',
    'Složitější rozhraní: zvládá záložky, krokování vpřed/vzad i živé grafy.',
    '0 Kč za provoz: po zákazu Gemini API běží vše v prohlížeči + 1klikový GitHub sync.'
  ],
  cons: [
    'Nutný build: stažený ZIP nelze jen rozbalit a spustit dvojklikem.',
    'Hlídat API klíče: bez výslovného zákazu v promptu samo přidává Gemini API.',
    'Přístup ve škole: správce domény může mít AI Studio pro žáky vypnuté.'
  ],
  iterateTips: [
    {
      label: '+ Odstranit Gemini API',
      prompt: 'Zkontroluj celý projekt a odstraň jakékoliv volání Gemini API — vše musí běžet čistě lokálně v prohlížeči.'
    },
    {
      label: '+ Vejít na 1 obrazovku',
      prompt: 'Uprav rozvržení tak, aby se simulace i ovládací panel vešly na 1 obrazovku bez scrollování.'
    },
    {
      label: '+ Přidat Krok zpět & Reset',
      prompt: 'Přidej tlačítko „Krok zpět“ a „Reset“ do výchozího stavu.'
    }
  ]
});
