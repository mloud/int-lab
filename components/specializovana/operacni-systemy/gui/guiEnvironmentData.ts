import { ReviewQuestion } from '@/components/ui/TopicReviewQuiz';

export type HotspotId =
  | 'desktop'
  | 'icons'
  | 'window'
  | 'start'
  | 'search'
  | 'taskview'
  | 'taskbar-apps'
  | 'tray'
  | 'quick-settings'
  | 'clock-notif'
  | 'show-desktop';

export interface DesktopHotspot {
  id: HotspotId;
  nameCz: string;
  nameEn: string;
  category: 'Plocha a okna' | 'Hlavní panel';
  process: 'explorer.exe' | 'dwm.exe + notepad.exe' | 'explorer.exe + dwm.exe';
  summary: string;
  details: string[];
  shortcut: string;
  adminTip: string;
  survivesExplorerCrash: boolean;
}

export const DESKTOP_HOTSPOTS: DesktopHotspot[] = [
  {
    id: 'desktop',
    nameCz: 'Plocha (pozadí)',
    nameEn: 'Desktop',
    category: 'Plocha a okna',
    process: 'explorer.exe',
    summary:
      'Hlavní pracovní prostor uživatele. Z pohledu operačního systému nejde o žádné kouzlo — plocha je obyčejná složka na disku, jejíž obsah vykresluje proces explorer.exe.',
    details: [
      'Fyzicky leží v C:\\Users\\<Jméno>\\Desktop (sdílené ikony pro všechny uživatele v C:\\Users\\Public\\Desktop).',
      'Pravým kliknutím na prázdnou plochu otevřeš kontextové menu (Nastavení zobrazení, Přizpůsobení, Otevřít v Terminálu).',
      'Pokud se ukončí proces explorer.exe, tapeta i ikony na ploše okamžitě zmizí.',
    ],
    shortcut: 'Win + D (zobrazit / skrýt plochu)',
    adminTip:
      'Neukládej na plochu obří složky s daty — při každém přihlášení a načítání profilu zbytečně zpomalují start prostředí.',
    survivesExplorerCrash: false,
  },
  {
    id: 'icons',
    nameCz: 'Ikony, zástupci (.lnk) a Koš',
    nameEn: 'Desktop Icons, Shortcuts & Recycle Bin',
    category: 'Plocha a okna',
    process: 'explorer.exe',
    summary:
      'Rychlý přístup k souborům, složkám a aplikacím. Klíčové je rozlišit skutečný soubor od pouhého zástupce (soubor .lnk se zahnutou šipkou v rohu).',
    details: [
      'Zástupce (.lnk) má jen pár kilobajtů a obsahuje pouze cestu ke skutečnému programu — jeho smazáním program neodinstaluješ.',
      'Koš (Recycle Bin) dočasně drží smazané soubory z lokálního disku, aby šly obnovit.',
      'Pozor: Smazání pomocí Shift + Delete nebo mazání z USB flash disku Koš úplně obchází!',
    ],
    shortcut: 'Shift + Delete (trvalé smazání bez Koše)',
    adminTip:
      'Zkopírováním zástupce hry z plochy na flash disk hru nepřenesete — na jiném PC bude odkaz ukazovat do prázdna.',
    survivesExplorerCrash: false,
  },
  {
    id: 'window',
    nameCz: 'Otevřené okno aplikace',
    nameEn: 'Application Window & Title Bar',
    category: 'Plocha a okna',
    process: 'dwm.exe + notepad.exe',
    summary:
      'Samostatný běžící proces aplikace (zde notepad.exe). Obsah uvnitř kreslí samotný program, ale rám okna, stíny, zaoblené rohy a plynulé přetahování skládá přes GPU proces dwm.exe.',
    details: [
      'Záhlaví okna (Title Bar) obsahuje název souboru a tlačítka Minimalizovat (_), Maximalizovat (□) a Zavřít (×).',
      'Najetím myši na tlačítko Maximalizovat (□) se ve Windows 11 rozbalí Snap Layouts pro rozložení oken do mřížky.',
      'Důležité: Při pádu procesu explorer.exe zůstávají otevřená okna aplikací dál běžet v paměti RAM!',
    ],
    shortcut: 'Win + šipky (přichycení) • Alt + F4 (zavřít)',
    adminTip:
      'Přepínání mezi otevřenými okny zvládneš nejrychleji klávesovou zkratkou Alt + Tab bez sahání na myš.',
    survivesExplorerCrash: true,
  },
  {
    id: 'start',
    nameCz: 'Nabídka Start (a menu správce)',
    nameEn: 'Start Menu & Power User Menu',
    category: 'Hlavní panel',
    process: 'explorer.exe',
    summary:
      'Centrální rozcestník pro spouštění připnutých aplikací, přístup k profilu uživatele a vypnutí či restart počítače.',
    details: [
      'Levý klik (nebo klávesa Win) otevře klasickou nabídku Start s připnutými aplikacemi.',
      'Pravý klik na ikonu Start (nebo Win + X) otevře „tajné“ menu správce: Správce zařízení, Správa disků, Terminál, Správce úloh.',
      'Slouží také k bezpečnému odhlášení, uspání a restartu systému.',
    ],
    shortcut: 'Win (Start) • Win + X (menu správce)',
    adminTip:
      'Zkratka Win + X je jeden z nejrychlejších nástrojů IT správce — dostaneš se odtud na 2 kliknutí do Správy disků i Terminálu.',
    survivesExplorerCrash: false,
  },
  {
    id: 'search',
    nameCz: 'Vyhledávání',
    nameEn: 'Windows Search',
    category: 'Hlavní panel',
    process: 'explorer.exe',
    summary:
      'Rychlé vyhledávání nainstalovaných aplikací, položek v Nastavení, Ovládacích panelech i lokálních souborů.',
    details: [
      'Nemusíš nikam klikat — stačí stisknout klávesu Win a rovnou začít psát název programu (např. „cmd“, „pozn“, „správce“).',
      'Pravým kliknutím na nalezený nástroj (např. Příkazový řádek) ho můžeš rovnou spustit jako správce.',
      'Indexování souborů na pozadí zrychluje vyhledávání dokumentů.',
    ],
    shortcut: 'Win + S (nebo jen Win a psát)',
    adminTip:
      'Když hledáš konfigurační nástroj a nechceš ho lovit v nabídkách, napiš do Startu třeba „ovládací“ nebo „oddíly“.',
    survivesExplorerCrash: false,
  },
  {
    id: 'taskview',
    nameCz: 'Zobrazení úloh a virtuální plochy',
    nameEn: 'Task View & Virtual Desktops',
    category: 'Hlavní panel',
    process: 'explorer.exe + dwm.exe',
    summary:
      'Přehled všech otevřených oken najednou a správa více nezávislých virtuálních ploch pro oddělení různých pracovních činností.',
    details: [
      'Umožňuje vytvořit samostatnou plochu např. pro „Škola / Lab“ a druhou pro „Dokumentace / Komunikace“.',
      'Okna lze mezi virtuálními plochami jednoduše přetahovat myší.',
      'Živé zmenšené náhledy oken v přehledu vykresluje Desktop Window Manager (dwm.exe).',
    ],
    shortcut: 'Win + Tab • Win + Ctrl + D (nová) • Win + Ctrl + ←/→',
    adminTip:
      'Virtuální plochy nezabírají skoro žádnou RAM navíc — jen logicky rozdělují otevřená okna do přehledných pracovních zón.',
    survivesExplorerCrash: false,
  },
  {
    id: 'taskbar-apps',
    nameCz: 'Připnuté a běžící aplikace na liště',
    nameEn: 'Taskbar Pinned & Running Apps',
    category: 'Hlavní panel',
    process: 'explorer.exe + dwm.exe',
    summary:
      'Zobrazuje zástupce často používaných programů i aktuálně spuštěné aplikace. Jasně rozlišuje, co je jen připnuté a co právě běží v RAM.',
    details: [
      'Malá čárka/pilulka pod ikonou znamená, že aplikace právě běží jako proces v operační paměti.',
      'Širší světlejší podklad pod ikonou označuje aktuálně aktivní okno v popředí.',
      'Najetím myši na spuštěnou ikonu zobrazí dwm.exe živý náhled okna.',
    ],
    shortcut: 'Win + 1, Win + 2, Win + 3… (spustí/přepne aplikaci dle pořadí)',
    adminTip:
      'Když držíš Shift a klikneš na běžící ikonu na hlavním panelu, otevře se nová instance téhož programu (nový proces s novým PID).',
    survivesExplorerCrash: false,
  },
  {
    id: 'tray',
    nameCz: 'Oznamovací oblast (skryté ikony)',
    nameEn: 'System Tray / Overflow Area',
    category: 'Hlavní panel',
    process: 'explorer.exe',
    summary:
      'Domov pro aplikace a služby běžící tiše na pozadí (antivir, OneDrive, ovladač grafické karty, komunikační nástroje).',
    details: [
      'Tyto programy nemají otevřené okno na ploše, ale stále běží jako procesy a spotřebovávají RAM i CPU.',
      'Šipka nahoru (^) rozbalí skryté ikony na pozadí, abys nezaplnil celý hlavní panel.',
      'Zavření křížkem (×) u některých aplikací (např. Discord, Steam) aplikaci neukončí, jen ji schová sem.',
    ],
    shortcut: 'Win + B (přesun fokusu do oznamovací oblasti)',
    adminTip:
      'Pokud je počítač pomalý po startu, podívej se nejdřív sem a do Správce úloh (záložka Aplikace po spuštění).',
    survivesExplorerCrash: false,
  },
  {
    id: 'quick-settings',
    nameCz: 'Rychlé nastavení',
    nameEn: 'Quick Settings (Wi-Fi, Sound, Battery)',
    category: 'Hlavní panel',
    process: 'explorer.exe',
    summary:
      'Sdružené tlačítko pro okamžité přepínání síťového připojení (Wi-Fi / Ethernet), Bluetooth, hlasitosti zvuku, jasu displeje a režimu napájení.',
    details: [
      'Jedním kliknutím otevře kompaktní panel s posuvníky hlasitosti a jasu.',
      'Ukazuje aktuální stav připojení k síti (ikona Wi-Fi, kabelu nebo glóbusu při výpadku internetu).',
      'Z tohoto panelu se lze jedním kliknutím prokliknout i do plného Nastavení (Win + I).',
    ],
    shortcut: 'Win + A (otevřít Rychlé nastavení)',
    adminTip:
      'Rychlá kontrola při výpadku sítě: glóbus = odpojeno od sítě, ikona Wi-Fi/monitoru = síťové rozhraní je aktivní.',
    survivesExplorerCrash: false,
  },
  {
    id: 'clock-notif',
    nameCz: 'Hodiny, datum a Centrum oznámení',
    nameEn: 'Clock, Calendar & Notification Center',
    category: 'Hlavní panel',
    process: 'explorer.exe',
    summary:
      'Zobrazuje systémový čas, datum a po kliknutí otevírá kalendář spolu se seznamem systémových a aplikačních oznámení.',
    details: [
      'Zobrazuje upozornění Windows Update, antiviru (Windows Security), e-mailů nebo připojených USB zařízení.',
      'Obsahuje přepínač Nerušit (Do Not Disturb) pro prezentace nebo nerušenou práci.',
      'Systémový čas se synchronizuje přes internet (NTP) — špatný čas může způsobit chyby HTTPS certifikátů!',
    ],
    shortcut: 'Win + N (otevřít Centrum oznámení a kalendář)',
    adminTip:
      'Pokud prohlížeč hlásí chyby bezpečnostních certifikátů na všech webech, zkontroluj jako první datum a čas vpravo dole.',
    survivesExplorerCrash: false,
  },
  {
    id: 'show-desktop',
    nameCz: 'Proužek „Zobrazit plochu“',
    nameEn: 'Show Desktop Button',
    category: 'Hlavní panel',
    process: 'explorer.exe',
    summary:
      'Nenápadný tenký svislý proužek úplně na pravém okraji hlavního panelu. Jedním kliknutím okamžitě minimalizuje všechna otevřená okna a ukáže plochu.',
    details: [
      'Opětovným kliknutím vrátí všechna okna přesně na jejich původní místa.',
      'Funguje stejně jako klávesová zkratka Win + D.',
      'V nastavení hlavního panelu lze zapnout i funkci „Náhled plochy“ při pouhém najetí myší.',
    ],
    shortcut: 'Win + D',
    adminTip:
      'Když máš otevřených 10 oken a potřebuješ rychle sáhnout pro soubor na ploše, stačí hodit myš úplně do pravého dolního rohu a kliknout.',
    survivesExplorerCrash: false,
  },
];

export interface Gui1LabAnswers {
  [key: string]: string;
}

export const GUI1_QUIZ_QUESTIONS: ReviewQuestion[] = [
  {
    id: 1,
    type: 'single',
    category: 'Anatomie GUI',
    question:
      'Který proces ve Windows 11 má na starosti vykreslení plochy, ikon, nabídky Start a hlavního panelu?',
    options: ['explorer.exe', 'dwm.exe', 'winlogon.exe', 'svchost.exe'],
    correctIndices: [0],
    explanation:
      'Proces explorer.exe (Průzkumník Windows / Shell) zajišťuje plochu, ikony, hlavní panel, Start i okna složek. Proces dwm.exe se stará o kompozici oken (stíny, animace, průhlednost).',
  },
  {
    id: 2,
    type: 'single',
    category: 'Anatomie GUI',
    question:
      'Zamrzl ti hlavní panel a nabídka Start, ale myš se stále hýbe. Jaký je nejsprávnější správcovský postup?',
    options: [
      'Otevřít Správce úloh (Ctrl + Shift + Esc) a restartovat proces Průzkumník Windows (explorer.exe).',
      'Okamžitě podržet tlačítko napájení na skříni PC po dobu 5 sekund.',
      'Odpojit monitor od grafické karty a znovu ho zapojit.',
      'Smazat složku C:\\Windows\\Explorer.',
    ],
    correctIndices: [0],
    explanation:
      'Hlavní panel a plocha jsou jen běžný proces explorer.exe v User Space. Jeho restart ve Správci úloh vyřeší zamrznutí během několika sekund bez ztráty rozdělané práce v ostatních aplikacích.',
  },
  {
    id: 3,
    type: 'single',
    category: 'Anatomie GUI',
    question:
      'Co se stane s otevřeným oknem Poznámkového bloku (notepad.exe), když ve Správci úloh ukončíš proces explorer.exe?',
    options: [
      'Poznámkový blok zůstane dál otevřený a běžící v RAM, zmizí jen plocha, ikony a hlavní panel.',
      'Poznámkový blok okamžitě spadne a všechna neuložená data se ztratí.',
      'Celý počítač se okamžitě restartuje s modrou obrazovkou (BSOD).',
      'Zobrazí se pouze hlavní panel a zmizí jen Poznámkový blok.',
    ],
    correctIndices: [0],
    explanation:
      'Aplikace běží jako nezávislé procesy v paměti RAM. Ukončení explorer.exe odstraní pouze uživatelskou skořápku (plochu a lištu), samotné otevřené programy běží dál.',
  },
  {
    id: 4,
    type: 'single',
    category: 'Konfigurace OS',
    question:
      'Který příkaz zadaný do dialogu Spustit (Win + R) otevře přímo klasický přehled síťových adaptérů (Ethernet, Wi-Fi)?',
    options: ['ncpa.cpl', 'appwiz.cpl', 'sysdm.cpl', 'mmsys.cpl'],
    correctIndices: [0],
    explanation:
      'ncpa.cpl otevírá Síťová připojení (Network Connections). Pro srovnání: appwiz.cpl = odinstalace programů, sysdm.cpl = vlastnosti systému, mmsys.cpl = zvuk.',
  },
  {
    id: 5,
    type: 'single',
    category: 'Konfigurace OS',
    question:
      'Jakou klávesovou zkratkou otevřeš „tajné“ menu správce (Správce zařízení, Správa disků, Terminál, Správce úloh)?',
    options: ['Win + X', 'Win + A', 'Win + V', 'Win + L'],
    correctIndices: [0],
    explanation:
      'Zkratka Win + X (nebo pravý klik na tlačítko Start) otevírá rychlé menu pokročilých nástrojů správce.',
  },
  {
    id: 6,
    type: 'single',
    category: 'Ergonomie',
    question:
      'Potřebuješ rychle vložit text, který jsi zkopíroval (Ctrl + C) už před třemi kroky. Kterou zkratku použiješ?',
    options: ['Win + V', 'Win + Shift + S', 'Win + Ctrl + D', 'Win + D'],
    correctIndices: [0],
    explanation:
      'Win + V otevírá historii schránky Windows, kde si můžeš vybrat z dříve zkopírovaných textů či obrázků (a důležité položky si i připnout).',
  },
  {
    id: 7,
    type: 'multiple',
    category: 'Ergonomie',
    question:
      'Vyber VŠECHNY správné dvojice „klávesová zkratka – její funkce“ ve Windows 11:',
    options: [
      'Win + L — okamžité zamknutí obrazovky',
      'Win + Shift + S — nástroj Výstřižky (snímek části obrazovky)',
      'Win + Ctrl + D — vytvoření nové virtuální plochy',
      'Win + I — otevření Správce úloh',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Win + L zamkne PC, Win + Shift + S spustí Výstřižky a Win + Ctrl + D vytvoří novou virtuální plochu. Win + I otevírá moderní Nastavení (Správce úloh je Ctrl + Shift + Esc).',
  },
  {
    id: 8,
    type: 'single',
    category: 'Anatomie GUI',
    question:
      'Jakou roli plní proces dwm.exe (Desktop Window Manager)?',
    options: [
      'Skládá výsledný obraz oken na monitor pomocí grafické karty (animace, stíny, průhlednost, živé náhledy).',
      'Slouží k instalaci programů a aktualizací Windows Update.',
      'Spravuje přístupová práva uživatelů a hesla na disku.',
      'Přiděluje IP adresy síťovým kartám.',
    ],
    correctIndices: [0],
    explanation:
      'Desktop Window Manager (dwm.exe) je kompozitor oken — využívá hardwarovou akceleraci GPU k plynulému skládání a vykreslování všech oken na monitor.',
  },
];
