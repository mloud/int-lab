/* ==========================================================================
   Metoda 3: Google Antigravity (Lokální agent na PC) — metadata, silné stránky a limity
   ========================================================================== */

window.AiTvorbaRegistry.registerMeta('antigravity', {
  name: 'Google Antigravity (Lokální agent na PC)',
  shortName: 'Antigravity',
  cardTitle: 'Google Antigravity',
  icon: 'antigravity',
  badge: 'Lokální agent · PC',
  cardDesc: 'Autonomní vývojový agent přímo u vás na počítači — pro rozsáhlé portály, převod PDF na offline učebnice i programy mimo prohlížeč.',
  cardHighlights: [
    'Celé portály, stovky souborů a pravidla AGENTS.md',
    'Čte lokální PDF/Word, spouští testy i prohlížeč',
    'Neomezené jazyky: Next.js, offline HTML, Python, C#'
  ],
  ctaLabel: 'Vybrat Antigravity',
  subtitle: 'Autonomní AI agent přímo nad složkou na vašem počítači — zvládá rozsáhlé školní portály, lokální podklady (PDF/Word), nativní programy i automatické testování v prohlížeči.',
  theme: {
    main: '#0d9488',
    dark: '#0f766e',
    soft: '#f0fdfa',
    border: '#99f6e4',
    glow: 'rgba(13, 148, 136, 0.14)'
  },
  pros: [
    'Celé portály a dlouhodobá paměť: díky pravidlům AGENTS.md udrží jednotný design, navigaci a desítky až stovky stránek v jednom projektu (přesně tak vznikl portál IntLab).',
    'Práce s lokálními soubory na disku: načte vaše PDF/Word přípravy a vyrobí z nich 100 % offline učebnici s metodikou pod PINem, nebo zpracuje celou složku úkolů.',
    'Libovolné technologie i mimo web: vedle webů (Next.js, čisté offline HTML) napíše a spustí nativní nástroje v Pythonu, C#, PowerShellu či kód pro Arduino/ESP32.',
    'Autonomní build, Git a testy: agent sám spustí npm run build, otestuje výsledek v reálném prohlížeči, najde chyby v konzoli a připraví nasazení na GitHub Pages.'
  ],
  cons: [
    'Vyžaduje instalaci na PC: na rozdíl od Canvasu a AI Studia musíte nainstalovat Antigravity App (nebo rozšíření do IDE) a na zamčených školních PC požádat správce.',
    'Účty a kvóty: osobní Google účet má bezplatnou týdenní kvótu (vyšší modely v placených plánech); školní Google Workspace účty musí nejprve povolit správce domény.',
    'Na 1 aplikaci zbytečně složité: pokud potřebujete jen jednu interaktivní hru, 3D vizualizaci nebo sandbox, v prohlížeči ji rychleji vytvoříte v AI Studiu nebo Canvasu.',
    'Pro tvůrce systémů a SŠ projekty: nejlépe se hodí pro autory celých učebnic a portálů, učitele informatiky nebo studenty SŠ u maturitních a ročníkových prací.'
  ],
  iterateTips: [
    {
      label: '+ Zkontrolovat build a chyby v prohlížeči',
      prompt: 'Spusť lokální build i dev server, otevři výsledek v prohlížeči, ověř konzoli bez chyb a případné problémy rovnou oprav.'
    },
    {
      label: '+ Zapsat pravidla do AGENTS.md',
      prompt: 'Vytvoř nebo aktualizuj soubor AGENTS.md v kořeni projektu s pravidly našeho designu, rozdělením modulů a postupem kontroly před commitem.'
    },
    {
      label: '+ Zkontrolovat čistý Git stav',
      prompt: 'Zkontroluj git status, spusť typovou kontrolu i ověření integrity projektu a připrav přehledný popis změn pro commit.'
    }
  ]
});
