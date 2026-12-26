/* ==========================================================================
   Metoda 3: Google Antigravity — export a nasazení přes GitHub Pages
   ========================================================================== */

window.AiTvorbaRegistry.registerExport('antigravity', {
  title: 'Export a nasazení z Google Antigravity',
  subtitle: 'Nasazení neřešíte ručně — stačí agentovi zadat jeden pokyn v češtině a o build i GitHub se postará sám.',
  alertType: 'tip',
  alertTitle: 'Nasazení i nové kapitoly jedním pokynem v chatu',
  alertText:
    'Antigravity má přímý přístup k terminálu a Gitu — před každým nahráním sám ověří bezchybný build a novou kapitolu během minuty publikuje na veřejný web GitHub Pages.',
  methods: [
    {
      recommended: true,
      badge: 'Doporučeno · 0 Kč · Web',
      title: '1. Automaticky na GitHub Pages',
      meta: 'Veřejný odkaz zdarma pro celou školu — každá nová kapitola i oprava se projeví do minuty.',
      steps: [
        'Založte nový veřejný ([[Public]]) repozitář na GitHub.com (osobní nebo ve vaší [[školní organizaci]]).',
        'Zadejte agentovi v Antigravity pokyn níže — ověří build, propojí repozitář a nahraje projekt.',
        'V repozitáři jednorázově ověřte [[Settings]] → [[Pages]] → Source: [[GitHub Actions]] — další změny už se nasazují automaticky.'
      ],
      snippetTitle: 'Pokyn pro agenta (první nasazení):',
      snippet: 'Ověř npm run build bez chyb, zkontroluj .gitignore a .github/workflows/deploy.yml (node-version: 22, npm install --legacy-peer-deps), propoj projekt s repozitářem [URL REPOZITÁŘE NA GITHUBU] a proveď první commit a push na větev main.'
    },
    {
      recommended: false,
      badge: 'Další kapitoly · Tým',
      title: '2. Průběžné aktualizace a týmová práce',
      meta: 'Přidané kapitoly i drobné opravy publikujete na web během pár sekund jedním pokynem v Antigravity.',
      steps: [
        'Po přidání nové kapitoly (Prompt 3) zkontrolujte změny lokálně v prohlížeči.',
        'Zadejte agentovi pokyn pro bezpečný commit a push (viz níže) — GitHub Actions web do minuty přestaví.',
        'Kolegové v organizaci mohou repozitář naklonovat do vlastního Antigravity nebo upravovat podklady v [[src/chapters/]] přímo na GitHubu.'
      ],
      snippetTitle: 'Pokyn pro agenta (publikování nové kapitoly):',
      snippet: 'Zkontroluj git status, ověř npm run build bez chyb, vytvoř přehledný commit pro novou kapitolu a pushni změny na GitHub.'
    }
  ]
});
