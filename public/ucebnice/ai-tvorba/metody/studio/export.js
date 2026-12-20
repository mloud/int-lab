/* ==========================================================================
   Metoda 2: Google AI Studio (Build) — export a nasazení
   ========================================================================== */

window.AiTvorbaRegistry.registerExport('studio', {
  title: 'Export a nasazení z Google AI Studia',
  subtitle: 'AI Studio generuje React/Vite projekt — před spuštěním jako web je potřeba provést build.',
  alertType: 'warn',
  alertTitle: 'Stažený ZIP nejde jen rozbalit a spustit dvojklikem!',
  alertText:
    'Obsahuje zdrojový kód React/TS. Aby v prohlížeči fungoval, musí projít buildem — automaticky na GitHub Pages, nebo lokálně přes Antigravity / Node.js.',
  methods: [
    {
      recommended: true,
      badge: 'Doporučeno',
      title: '1. GitHub Sync → GitHub Pages',
      meta: '1 veřejná HTTPS adresa s automatickou aktualizací při úpravě.',
      steps: [
        'V AI Studiu odešlete přípravný prompt níže.',
        'Nahoře klikněte na ikonu [[GitHub]] a synchronizujte projekt do repozitáře.',
        'Na GitHubu otevřete [[Settings]] → [[Pages]] → Source: [[GitHub Actions]].'
      ],
      snippetTitle: 'Přípravný prompt v AI Studiu:',
      snippet: 'Nastav base: "./" ve vite.config.ts, přidej .github/workflows/deploy.yml pro build Vite aplikace na GitHub Pages a ověř, že kód nepoužívá žádné API klíče.'
    },
    {
      recommended: false,
      badge: 'Offline disk',
      title: '2. Převod ZIPu na 1 offline HTML',
      meta: 'Když aplikaci potřebujete na flashku nebo disk bez internetu.',
      steps: [
        'Stáhněte ZIP a rozbalte složku.',
        'Otevřete v Google Antigravity (nebo VS Code).',
        'Zabalte pomocí vite-plugin-singlefile (prompt níže).',
        'Soubor dist/index.html funguje dvojklikem z disku.'
      ],
      snippetTitle: 'Prompt pro převod na 1 soubor:',
      snippet: 'Nainstaluj vite-plugin-singlefile, uprav vite.config.ts pro výstup do 1 souboru, spusť npm run build a ověř offline běh dist/index.html.'
    },
    {
      recommended: false,
      badge: 'Google Workspace',
      title: '3. Vložení URL do Google Sites',
      meta: 'Napojení hotové adresy z GitHub Pages do vlastního webu.',
      steps: [
        'Zkopírujte HTTPS adresu z GitHub Pages (krok 1).',
        'Google Sites → Vložit → Podle adresy URL → „Celá stránka“.',
        'V Classroomu nebo portálu vložte jako běžný odkaz.'
      ],
      snippetTitle: 'Kontrola bezpečnosti před zveřejněním:',
      snippet: 'Ověřte před nahráním na GitHub, že v projektu nezůstal soubor .env ani import @google/genai.',
      copyable: false
    }
  ]
});
