/* ==========================================================================
   Metoda 3: Google Antigravity — metadata, silné stránky, limity a výstupy
   ========================================================================== */

window.AiTvorbaRegistry.registerMeta('antigravity', {
  name: 'Google Antigravity (IDE + GitHub)',
  shortName: 'Antigravity',
  cardTitle: 'Google Antigravity',
  icon: 'antigravity',
  badge: 'Projekty & GitHub',
  cardDesc: 'Lokální vývojové prostředí s agentem pro portály, SQL/fyzikální enginy a autotest.',
  cardHighlights: [
    'Oddělená data (JSON) pro tým',
    'Agent sám otestuje aplikaci v prohlížeči',
    'Web i offline HTML na 1 pokyn'
  ],
  ctaLabel: 'Vybrat Antigravity',
  subtitle: 'Lokální vývojové prostředí s agentem pro modulární projekty, SQL/fyzikální enginy a automatické testování.',
  theme: {
    main: '#0d9488',
    dark: '#0f766e',
    soft: '#f0fdfa',
    border: '#99f6e4',
    glow: 'rgba(13, 148, 136, 0.14)'
  },
  pros: [
    'Oddělená data (JSON): úlohy a texty snadno upravíte i bez zásahu do kódu.',
    'Autotest v prohlížeči: agent aplikaci sám spustí, prokliká a opraví chyby.',
    'Pokročilé enginy: zvládá SQL (sql.js), fyziku (Matter.js) i export na web a offline.'
  ],
  cons: [
    'Nutná instalace IDE: vyžaduje základní orientaci v projektech a GitHubu.',
    'Školní počítače: na zamčených stanicích musí prostředí nainstalovat IT správce.',
    'Pro malé kvízy zbytečné: na rychlou jednoúčelovou aktivitu zvolte raději Canvas.'
  ],
  iterateTips: [
    {
      label: '+ Otestovat v prohlížeči',
      prompt: 'Spusť aplikaci v prohlížeči, otestuj všechny úlohy a oprav případné chyby v konzoli.'
    },
    {
      label: '+ Oddělit úlohy do JSON',
      prompt: 'Přesuň data úloh do samostatného souboru data/ulohy.json, ať je lze upravovat bez zásahu do kódu.'
    },
    {
      label: '+ Ověřit build & offline',
      prompt: 'Ověř, že npm run build projde bez chyb a projekt funguje jak na GitHub Pages, tak offline.'
    }
  ]
});
