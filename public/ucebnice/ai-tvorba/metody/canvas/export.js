/* ==========================================================================
   Metoda 1: Gemini Canvas — 4 možnosti exportu, uložení a sdílení
   ========================================================================== */

window.AiTvorbaRegistry.registerExport('canvas', {
  title: 'Export a sdílení z Gemini Canvas',
  subtitle: 'Vyberte cíl sdílení a kliknutím zobrazte přesný postup.',
  methods: [
    {
      recommended: true,
      badge: '1 klik · Škola',
      title: '1. Sdílení v Učebně a přes Disk',
      meta: 'Nejrychlejší cesta ve škole — žáci nic nestahují a aplikaci otevřou přímo v prohlížeči.',
      steps: [
        'Vpravo nahoře v Canvasu rozšiřte náhled na [[Celá obrazovka ⛶]] — objeví se ikona [[Sdílet ↑]].',
        'Pro třídu zvolte [[Sdílení v Učebně]] — aplikace se rovnou připojí k úkolu nebo materiálu.',
        'Pro kolegy či odkaz zvolte [[Sdílet přes Disk]] (řídí se oprávněními školního Disku).'
      ],
      snippetTitle: 'Na co pamatovat:',
      snippet: 'Vyžaduje školní účet a internet. Pro práci bez internetu zvolte možnost 2, pro veřejný web možnost 3.',
      copyable: false
    },
    {
      recommended: false,
      badge: 'Offline · Učebna',
      title: '2. Stažení souboru (síťový disk)',
      meta: 'Funguje dvojklikem i zcela bez internetu, bez přihlašování a na každém počítači.',
      steps: [
        'Vpravo nahoře klikněte na [[Exportovat ▾]] → [[Stáhnout kód]] (uloží se .html soubor).',
        'Nahrajte soubor na školní síťový disk, flashku nebo odešlete jako přílohu.',
        'Spusťte dvojklikem v prohlížeči (z Google Disku je nutné soubor nejprve [[Stáhnout]]).'
      ],
      snippetTitle: 'Pokud aplikace nejde bez internetu, dopište do chatu:',
      snippet: 'Přepiš celý kód bez externích skriptů a stylů z internetu (0 CDN). Musí fungovat 100% offline po otevření z disku.',
      copyable: true
    },
    {
      recommended: false,
      badge: '1 klik · Google',
      title: '3. Nový Google Web (na 1 klik)',
      meta: 'Samostatná webová stránka vytvořená přímo z Canvasu bez kopírování kódu.',
      steps: [
        'Klikněte na [[Exportovat ▾]] → [[Weby Google]] — na Disku se vytvoří nový koncept webu.',
        'Vpravo nahoře klikněte na [[Publikovat]] a zvolte, kdo web uvidí (škola / kdokoliv).',
        'Zkopírujte veřejný odkaz přes ikonu [[Kopírovat odkaz 🔗]] (ne editační adresu s /edit).'
      ],
      snippetTitle: 'Na co pamatovat:',
      snippet: 'Každý export založí nový samostatný Google Web. Pro více aplikací na jednom webu zvolte možnost 4.',
      copyable: false
    },
    {
      recommended: false,
      badge: 'Celá stránka · Google',
      title: '4. Vložení do vlastního Google Webu',
      meta: 'Přidání hry či aplikace přes celé okno na váš stávající učitelský nebo třídní Google Web.',
      steps: [
        'V celé obrazovce Canvasu klikněte na [[Sdílet ↑]] → [[Kopírovat obsah]] (nebo zkopírujte kartu [[Kód]]).',
        'Pro běh přes celé okno otevřete na Google Webu [[Stránky]] → najeďte na [[+]] → [[Vložit celou stránku]] → [[Přidat vložení]] → [[Vložit kód]].',
        'V [[Nastavení ⚙]] → [[Navigace]] přepněte režim na [[Postranní]] (zmizí horní lišta) a klikněte na [[Publikovat]].'
      ],
      snippetTitle: 'Celá obrazovka (F11) a omezení Webů Google:',
      snippet: 'Rámeček (iframe) Webů Google blokuje JS tlačítko requestFullscreen(), alert() i localStorage. Kombinace „Vložit celou stránku“ + Postranní navigace + klávesa F11 v prohlížeči ale roztáhne hru na 100 % obrazovky.',
      copyable: false
    }
  ]
});
