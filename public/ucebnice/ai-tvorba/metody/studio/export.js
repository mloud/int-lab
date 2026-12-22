/* ==========================================================================
   Metoda 2: Google AI Studio (Build) — export na GitHub (organizace) a síťový disk
   Předpokládá hotový GitHub účet + školní GitHub organizaci (0 Kč, bez karty).
   ========================================================================== */

(function () {
  'use strict';

  var GITHUB_PAGES_WORKFLOW = [
    'name: Publikovat na GitHub Pages',
    '',
    'on:',
    '  push:',
    '    branches: [main, master]',
    '  workflow_dispatch:',
    '',
    'permissions:',
    '  contents: read',
    '  pages: write',
    '  id-token: write',
    '',
    'concurrency:',
    '  group: pages',
    '  cancel-in-progress: true',
    '',
    'jobs:',
    '  build:',
    '    runs-on: ubuntu-latest',
    '    steps:',
    '      - uses: actions/checkout@v4',
    '      - uses: actions/setup-node@v4',
    '        with:',
    '          node-version: 22',
    '      - run: npm install --legacy-peer-deps',
    '      - run: npm run build',
    '      - uses: actions/configure-pages@v5',
    '      - uses: actions/upload-pages-artifact@v3',
    '        with:',
    '          path: ./dist',
    '  deploy:',
    '    environment:',
    '      name: github-pages',
    '      url: ${{ steps.deployment.outputs.page_url }}',
    '    runs-on: ubuntu-latest',
    '    needs: build',
    '    steps:',
    '      - id: deployment',
    '        uses: actions/deploy-pages@v4'
  ].join('\n');

  var OFFLINE_HTML_WORKFLOW = [
    'name: Sestavit offline HTML pro síťový disk',
    '',
    'on:',
    '  push:',
    '    branches: [main, master]',
    '  workflow_dispatch:',
    '',
    'jobs:',
    '  offline-html:',
    '    runs-on: ubuntu-latest',
    '    steps:',
    '      - uses: actions/checkout@v4',
    '      - uses: actions/setup-node@v4',
    '        with:',
    '          node-version: 22',
    '      - run: npm install --legacy-peer-deps',
    '      - run: npm run build:offline',
    '      - uses: actions/upload-artifact@v4',
    '        with:',
    '          name: aplikace-offline',
    '          path: dist-offline/index.html'
  ].join('\n');

  window.AiTvorbaRegistry.registerExport('studio', {
    title: 'Export a nasazení z Google AI Studia (0 Kč, bez karty)',
    subtitle: 'Počítá s hotovým GitHub účtem a školní organizací — jak živý web, tak 1 offline soubor na síťový disk bez instalace Node.js.',
    alertType: 'tip',
    alertTitle: 'Bez Google Cloud Billingu a bez instalace ve škole',
    alertText:
      'Tlačítko Publish (Cloud Run) na školních EDU účtech vyžaduje platební kartu — nepoužívejte ho. Přes školní GitHub organizaci získáte zdarma živý odkaz (GitHub Pages) i 1 klikací offline .html soubor na síťový disk.',
    methods: [
      {
        recommended: true,
        badge: 'Doporučeno · 0 Kč · Web',
        title: '1. GitHub (školní organizace) → GitHub Pages',
        meta: 'Veřejný odkaz zdarma pro žáky všech věků — snadno ho vložíte do Google Učebny i na školní Google Web.',
        steps: [
          'V AI Studiu odešlete přípravný prompt č. 1 níže (zkontroluje base: "./" a 0 API klíčů; složku .github/workflows v AI Studiu nevytvářejte).',
          'V horní liště AI Studia klikněte na [[Save to GitHub]] a založte nový veřejný ([[Public]]) repozitář. Pokud AI Studio uloží repozitář pod váš osobní účet, na GitHubu ho za 10 sekund převeďte do školní organizace přes [[Settings]] → [[Danger Zone]] → [[Transfer]].',
          'V repozitáři nejprve otevřete [[Settings]] → [[Pages]] a u položky Build and deployment → Source přepněte volbu na [[GitHub Actions]] (repozitář musí být [[Public]]).',
          'Teprve potom přidejte soubor .github/workflows/deploy.yml přes [[Add file]] → [[Create new file]], vložte kód č. 2 níže a klikněte na [[Commit changes]]. Build se ihned spustí a do minuty aplikace běží na https://organizace.github.io/nazev-repo/.'
        ],
        snippets: [
          {
            title: '1) Přípravný prompt v Google AI Studiu (před Save to GitHub):',
            code: 'Nastav base: "./" ve vite.config.ts a ověř, že projekt nepoužívá Gemini API ani žádné API klíče. Nevytvářej složku .github/workflows.',
            copyable: true
          },
          {
            title: '2) Soubor .github/workflows/deploy.yml (vložte přímo na GitHubu):',
            code: GITHUB_PAGES_WORKFLOW,
            copyable: true
          },
          {
            title: 'Sdílení žákům (i pod 18 let):',
            code: 'Hotovou HTTPS adresu z GitHub Pages vložte jako odkaz do Google Učebny nebo na Google Web (Stránky → + → Vložit celou stránku → Podle adresy URL). Aplikaci bez Gemini API otevřou žáci ZŠ i SŠ bez přihlášení.',
            copyable: false
          }
        ]
      },
      {
        recommended: false,
        badge: 'Offline · Síťový disk',
        title: '2. Offline .html na síťový disk (přes GitHub)',
        meta: 'GitHub v cloudu zabalí projekt do 1 samostatného .html souboru — na školním síťovém disku funguje dvojklikem bez internetu a bez Node.js.',
        steps: [
          'V AI Studiu odešlete přípravný prompt č. 1 níže (přidá vite-plugin-singlefile a lokální Tailwind bez CDN) a klikněte na [[Save to GitHub]] do repozitáře vaší školní organizace.',
          'Přímo na webu GitHubu vytvořte přes [[Add file]] → [[Create new file]] soubor .github/workflows/offline.yml, vložte kód č. 2 níže a uložte ([[Commit changes]]).',
          'Počkejte přibližně 1 minutu, otevřete záložku [[Actions]] → poslední zelený běh → dole v sekci [[Artifacts]] klikněte na [[aplikace-offline]] a stáhněte ZIP.',
          'ZIP rozbalte, soubor index.html přejmenujte (např. vektorova-laborator.html) a uložte na školní [[síťový disk]] — žáci jej spustí dvojklikem bez internetu.'
        ],
        snippets: [
          {
            title: '1) Přípravný prompt v Google AI Studiu (pro 1 offline .html soubor):',
            code: 'Přidej vite-plugin-singlefile a do package.json přidej skript "build:offline", který sestaví jeden samostatný soběstačný soubor dist-offline/index.html funkční po otevření z disku (file://) bez internetu. Pokud projekt používá Tailwind přes CDN v index.html, nahraď jej lokálním balíčkem Tailwind CSS v package.json. Nevytvářej složku .github/workflows.',
            copyable: true
          },
          {
            title: '2) Soubor .github/workflows/offline.yml (vložte přímo na GitHubu):',
            code: OFFLINE_HTML_WORKFLOW,
            copyable: true
          },
          {
            title: 'Pozor na přímé tlačítko Download app (.zip) v AI Studiu:',
            code: 'ZIP stažený přímo z Google AI Studia obsahuje nepřeložené zdrojové kódy (React + TypeScript) — po rozbalení na síťový disk dvojklikem na index.html NEFUNGUJE (zobrazí bílou stránku). Používejte ho jen jako zálohu zdrojového kódu nebo pro spuštění na PC s nainstalovaným Node.js (npm install && npm run dev).',
            copyable: false
          }
        ]
      }
    ]
  });
})();
