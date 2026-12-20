/* ==========================================================================
   Metoda 3: Google Antigravity — export a nasazení
   ========================================================================== */

window.AiTvorbaRegistry.registerExport('antigravity', {
  title: 'Export a nasazení z Google Antigravity',
  subtitle: 'Nasazení neřešíte ručně — stačí agentovi zadat jeden finální pokyn v češtině.',
  alertType: 'tip',
  alertTitle: 'Jeden projekt → dva cíle (web i offline disk)',
  alertText:
    'Ze stejného projektu vygenerujete jak veřejný web na GitHub Pages, tak 1 soběstačný offline HTML soubor do učebny nebo pro prezentaci bez internetu.',
  methods: [
    {
      recommended: true,
      badge: 'Doporučeno',
      title: '1. Automaticky na GitHub Pages',
      meta: 'Každá oprava se na veřejném odkazu projeví do minuty.',
      steps: [
        'Vytvořte prázdný repozitář na GitHub.com.',
        'Zadejte agentovi v Antigravity pokyn níže.',
        'Na GitHubu otevřete [[Settings]] → [[Pages]] → Source: [[GitHub Actions]].'
      ],
      snippetTitle: 'Pokyn pro agenta:',
      snippet: 'Nastav base: "./" ve vite.config.ts, vytvoř .github/workflows/deploy.yml pro build Vite na GitHub Pages, zkontroluj .gitignore a ověř npm run build.'
    },
    {
      recommended: false,
      badge: 'Offline provoz',
      title: '2. Zabalení do 1 offline .html souboru',
      meta: 'Pro práci bez internetu, na flashku nebo sdílený disk.',
      steps: [
        'Zadejte agentovi pokyn pro vite-plugin-singlefile.',
        'Agent upraví konfiguraci a spustí build.',
        'Soubor dist/index.html přejmenujte a otevřete dvojklikem.'
      ],
      snippetTitle: 'Pokyn pro agenta:',
      snippet: 'Přidej vite-plugin-singlefile a skript "build:offline" v package.json pro 1 soběstačný dist/index.html funkční přes file://. Spusť build a ověř.'
    },
    {
      recommended: false,
      badge: 'Týmová práce',
      title: '3. Úpravy v týmu přes GitHub',
      meta: 'Spolupracovníci mohou měnit data i bez instalace IDE.',
      steps: [
        'Úlohy a texty leží odděleně v JSON souboru.',
        'Na GitHubu stačí kliknout na ikonu tužky (Edit) a upravit obsah.',
        'GitHub Actions po uložení web automaticky přestaví.'
      ],
      snippetTitle: 'Alternativa bez Gitu:',
      snippet: 'Obsah složky dist/ můžete nahrát přímo na libovolný webový nebo školní intranetový server.',
      copyable: false
    }
  ]
});
