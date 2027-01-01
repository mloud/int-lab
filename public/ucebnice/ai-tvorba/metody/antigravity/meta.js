/* ==========================================================================
   Metoda 3: Google Antigravity (Lokální agent na PC) — metadata, silné stránky a limity
   ========================================================================== */

window.AiTvorbaRegistry.registerMeta('antigravity', {
  name: 'Google Antigravity (Lokální agent na PC)',
  shortName: 'Antigravity',
  cardTitle: 'Google Antigravity',
  icon: 'antigravity',
  badge: 'Portály · Hry · .exe',
  cardDesc: 'Autonomní vývojový agent přímo u vás na PC — pro celé učebnice, moderní 2.5D hry i desktopové programy (.exe) mimo prohlížeč.',
  cardHighlights: [
    'Celé učebnice s dlouhodobou pamětí (AGENTS.md)',
    'Čte lokální PDF/Word, spouští testy i prohlížeč',
    'Weby, 2.5D hry i nativní programy v Pythonu (.exe)'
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
    'Dlouhodobé a rozsáhlé projekty bez rozpadu: díky paměti projektu (AGENTS.md) udrží jednotný vzhled, přehlednou navigaci i desítky až stovky stránek — projekt můžete rozšiřovat postupně po celý školní rok.',
    'Přímá práce s vlastními soubory na disku: načte vaše stávající PDF, Wordy, prezentace, obrázky či celou složku příprav a převede je rovnou do interaktivní podoby bez ručního kopírování.',
    'Žádné limity prohlížeče a libovolné technologie: vedle moderních webových učebnic a her napíše a spustí i nativní programy v Pythonu, C#, PowerShellu či kód pro Arduino/ESP32.',
    'Autonomní testování, opravy a publikování: agent sám nainstaluje balíčky, spustí build, prokliká aplikaci v reálném prohlížeči, opraví případné chyby v konzoli a jedním pokynem ji nasadí na GitHub Pages.'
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
