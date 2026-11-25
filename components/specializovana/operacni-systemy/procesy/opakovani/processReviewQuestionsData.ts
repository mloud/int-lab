import { ReviewQuestion } from '@/components/ui/TopicReviewQuiz';

export const PROCESS_REVIEW_QUESTIONS: ReviewQuestion[] = [
  // ===========================================================================
  // PR1: ÚVOD A VZNIK PROCESU (3 otázky)
  // ===========================================================================
  {
    id: 1,
    type: 'single',
    category: 'Procesy a vznik',
    question: 'Jaký je hlavní rozdíl mezi programem a procesem?',
    options: [
      'Program je pasivní soubor uložený na disku (např. .exe), zatímco proces je jeho běžící instance zavedená v paměti RAM.',
      'Program běží v paměti RAM, kdežto proces leží na pevném disku.',
      'Program lze spustit vždy jen jednou, proces neomezeněkrát.',
      'Jde o dva různé názvy pro úplně stejnou věc.',
    ],
    correctIndices: [0],
    explanation:
      'Program (soubor .exe) je jen pasivní sada instrukcí na disku (jako zavřená kuchařka). Teprve po spuštění jej zavaděč OS načte do RAM, přidělí mu PID a vznikne živý proces.',
  },
  {
    id: 2,
    type: 'single',
    category: 'Procesy a vznik',
    question:
      'Otevřeš Průzkumník souborů (explorer.exe, PID 1200) a z něj spustíš Poznámkový blok (notepad.exe, PID 4510). Jaké bude mít Poznámkový blok číslo PPID?',
    options: [
      '1200 (PID rodičovského procesu explorer.exe, který ho spustil)',
      '4510 (jeho vlastní PID)',
      '0 (každá uživatelská aplikace má PPID 0)',
      '5710 (součet obou čísel)',
    ],
    correctIndices: [0],
    explanation:
      'PPID znamená Parent Process ID – tedy identifikační číslo rodičovského procesu, který daný proces spustil. Protože Poznámkový blok spustil Průzkumník s PID 1200, jeho PPID je 1200.',
  },
  {
    id: 3,
    type: 'single',
    category: 'Procesy a vznik',
    question: 'Proč operační systém dává každému procesu vlastní izolovaný prostor v paměti RAM?',
    options: [
      'Aby chyba nebo pád jednoho programu nemohla přepsat data a shodit jiný běžící program či jádro OS.',
      'Aby programy mohly snadněji číst data přímo z paměti ostatních programů.',
      'Protože každý spuštěný proces musí zabírat přesně stejně velkou část RAM.',
      'Aby data v RAM nezmizela po vypnutí počítače.',
    ],
    correctIndices: [0],
    explanation:
      'Izolace paměti chrání stabilitu a bezpečnost systému – proces smí zapisovat jen do své přidělené oblasti RAM. Kdyby se pokusil sáhnout do cizí paměti, jádro OS ho okamžitě zastaví.',
  },

  // ===========================================================================
  // PR2: STŘÍDÁNÍ PROCESŮ / MULTITASKING (3 otázky)
  // ===========================================================================
  {
    id: 4,
    type: 'single',
    category: 'Multitasking',
    question:
      'Na jednojádrovém procesoru běží současně hudba, prohlížeč a textový editor. Jak toho operační systém dosahuje?',
    options: [
      'Bleskově přepíná CPU mezi procesy v krátkých časových kvantech (desítky milisekund), takže pro člověka běží zdánlivě současně.',
      'Fyzicky rozdělí jedno jádro na tři pomalejší jádra.',
      'Vždy dokončí celý jeden program a teprve po jeho zavření pustí další.',
      'Hudbu a text nechá počítat pevný disk místo procesoru.',
    ],
    correctIndices: [0],
    explanation:
      'Princip sdílení času (time-sharing) dává každému procesu krátké časové kvantum. Protože k přepnutí dochází desítkykrát až stovkykrát za sekundu, lidské smysly vnímají plynulý souběžný běh.',
  },
  {
    id: 5,
    type: 'single',
    category: 'Multitasking',
    question:
      'Co musí operační systém před odebráním procesoru uložit do záznamu procesu (PCB), aby mohl proces později pokračovat přesně tam, kde skončil?',
    options: [
      'Aktuální hodnoty registrů CPU včetně čítače instrukcí (PC), který ukazuje na příští řádek kódu.',
      'Celý obsah pevného disku a všech otevřených složek.',
      'Pouze název programu a pozici jeho okna na ploše.',
      'Všechny soubory ze složky Stažené soubory.',
    ],
    correctIndices: [0],
    explanation:
      'Při přepnutí kontextu (Context Switch) musí OS uložit stav registrů CPU – především registr PC (Program Counter). Po návratu na procesor je obnoví a proces pokračuje bez ztráty rozdělané práce.',
  },
  {
    id: 6,
    type: 'multiple',
    category: 'Multitasking',
    question: 'Které dvě informace si operační systém vede o procesu v jeho záznamu PCB?',
    options: [
      'Jedinečné číslo procesu (PID) a jeho aktuální stav',
      'Uložené registry procesoru (včetně PC) pro návrat k běhu',
      'Celý zdrojový kód operačního systému Windows',
      'Přihlašovací heslo uživatele k e-mailu',
    ],
    correctIndices: [0, 1],
    explanation:
      'PCB (Process Control Block) je „občanský průkaz“ procesu v jádru OS. Obsahuje jeho PID, stav (Ready/Running/Blocked), prioritu, mapu paměti a uložené registry CPU včetně PC.',
  },

  // ===========================================================================
  // PR3: ŽIVOTNÍ CYKLUS A STAVY PROCESU (3 otázky)
  // ===========================================================================
  {
    id: 7,
    type: 'single',
    category: 'Stavy procesu',
    question:
      'Proces právě běží na CPU (RUNNING) a požádá o načtení velkého souboru z pomalého disku. Do jakého stavu ho OS přesune?',
    options: [
      'BLOCKED (Blokovaný) – proces uvolní CPU ostatním, dokud disk data nedodá.',
      'NEW (Nový) – proces se musí založit znovu od začátku.',
      'TERMINATED (Ukončený) – OS ho kvůli pomalému disku okamžitě ukončí.',
      'Zůstane v RUNNING a drží procesor obsazený, dokud disk nedočte.',
    ],
    correctIndices: [0],
    explanation:
      'Disk je oproti CPU řádově pomalejší (milisekundy vs. nanosekundy). Aby procesor zbytečně nečekal, OS proces uspí do stavu BLOCKED a mezitím pustí na CPU jiný připravený proces.',
  },
  {
    id: 8,
    type: 'single',
    category: 'Stavy procesu',
    question:
      'Disk konečně dočetl data, na která proces čekal ve stavu BLOCKED. Do jakého stavu proces přejde jako první?',
    options: [
      'READY (Připravený) – zařadí se do fronty a počká, až mu plánovač přidělí CPU.',
      'Okamžitě do RUNNING, i kdyby na CPU zrovna běžel jiný proces.',
      'Do NEW, aby dostal nové PID.',
      'Do EXIT, protože čtení skončilo.',
    ],
    correctIndices: [0],
    explanation:
      'Ze stavu BLOCKED nikdy nevede přímá šipka do RUNNING. Proces se nejprve probudí do stavu READY (fronta připravených) a teprve plánovač OS mu při nejbližší příležitosti přidělí procesor.',
  },
  {
    id: 9,
    type: 'single',
    category: 'Stavy procesu',
    question:
      'Procesu ve stavu RUNNING vypršelo časové kvantum, ale stále má rozdělaný výpočet. Kam ho plánovač OS přesune?',
    options: [
      'Do stavu READY (Připravený), odkud brzy dostane další časové kvantum.',
      'Do stavu BLOCKED, protože čeká na další kvantum.',
      'Do stavu TERMINATED, aby uvolnil paměť.',
      'Do stavu NEW.',
    ],
    correctIndices: [0],
    explanation:
      'Proces na nic pomalého (disk, síť) nečeká – je plně schopen pokračovat ve výpočtu. Proto přejde do stavu READY a jakmile na něj ve frontě přijde řada, vrátí se zpět do RUNNING.',
  },

  // ===========================================================================
  // PR4: VLÁKNA (THREADS) (4 otázky)
  // ===========================================================================
  {
    id: 10,
    type: 'single',
    category: 'Vlákna',
    question:
      'Proč moderní aplikace nebo 3D hra používá samostatné vlákno pro okno (UI) a druhé vlákno pro načítání dat z disku?',
    options: [
      'Když načítací vlákno čeká na pomalý disk (BLOCKED), UI vlákno dál plynule vykresluje okno a aplikace nezamrzne.',
      'Protože každé vlákno dostane vlastní fyzický pevný disk.',
      'Protože 2 vlákna automaticky zdvojnásobí kapacitu fyzické RAM.',
      'Protože jedno vlákno neumí číst data z disku.',
    ],
    correctIndices: [0],
    explanation:
      'Každé vlákno má vlastní čítač instrukcí (PC) a vlastní stav. Když se načítací vlákno zablokuje u disku, UI vlákno zůstává v běhu a okno aplikace nadále plynule reaguje.',
  },
  {
    id: 11,
    type: 'multiple',
    category: 'Vlákna',
    question: 'Které dvě věci sdílejí všechna vlákna uvnitř jednoho procesu?',
    options: [
      'Kód programu (instrukce v RAM)',
      'Společná data v paměti procesu a otevřené soubory',
      'Registr PC (čítač instrukcí) – ten musí být u všech vláken vždy na stejném řádku',
      'Identifikační číslo vlákna (TID)',
    ],
    correctIndices: [0, 1],
    explanation:
      'Proces je společná „kuchyně“ v RAM – vlákna sdílejí kód programu, společná data i otevřené soubory. Naopak každé vlákno má své vlastní TID, vlastní registr PC, stav a malý zásobník.',
  },
  {
    id: 12,
    type: 'single',
    category: 'Vlákna',
    question:
      'Počítač má 8 logických procesorů a měříme náročný výpočet postupně pro 1 až 13 vláken. Kdy zhruba přestane přidávání dalších vláken výpočet výrazně zrychlovat?',
    options: [
      'Po dosažení 8 vláken (počtu logických procesorů) – všechna jádra už jedou na 100 % a další vlákna se musí jen střídat.',
      'Už u 2 vláken, protože jeden proces nikdy nevyužije více než 2 vlákna.',
      'Nikdy – 100 vláken je vždy přesně 100× rychlejší než 1 vlákno.',
      'Až ve chvíli, kdy se zaplní celý pevný disk.',
    ],
    correctIndices: [0],
    explanation:
      'Do počtu logických procesorů (8) mohou vlákna běžet souběžně na hardwaru, takže čas prudce klesá. Po překročení 8 vláken už jsou všechna jádra plně vytížená a čas se dále nezkracuje (nebo mírně roste).',
  },
  {
    id: 13,
    type: 'single',
    category: 'Vlákna',
    question:
      'Proč webové prohlížeče (např. Chrome nebo Edge) dávají každou otevřenou záložku do samostatného procesu místo jednoho procesu s mnoha vlákny?',
    options: [
      'Protože pád jednoho vlákna shodí celý proces, kdežto pád samostatného procesu neohrozí ostatní otevřené záložky.',
      'Protože prohlížeč neumí používat vlákna.',
      'Aby všechny záložky mohly volně přepisovat paměť jiných webů.',
      'Protože Windows dovoluje v jednom procesu spustit jen jednu webovou stránku.',
    ],
    correctIndices: [0],
    explanation:
      'Vlákna jednoho procesu sdílejí stejnou paměť – chyba v jednom vlákně proto shodí celý proces. Oddělením karet do vlastních procesů zůstane zbytek prohlížeče v bezpečí, i když jeden web zamrzne.',
  },

  // ===========================================================================
  // PR5: VIRTUÁLNÍ PAMĚŤ A STRÁNKOVÁNÍ (4 otázky)
  // ===========================================================================
  {
    id: 14,
    type: 'single',
    category: 'Virtuální paměť',
    question:
      'Ve fyzické RAM jsou volné dva oddělené bloky (2× 4 GB) a chceme spustit 8GB hru. Jak tento problém fragmentace řeší stránkování?',
    options: [
      'Rozřeže paměť procesu na malé 4 KB stránky a rozprostře je do volných míst v RAM, takže data nemusí ležet v jednom kuse.',
      'Smazáním operačního systému uvolní místo pro hru v jednom souvislém bloku.',
      'Zmenší velikost hry na polovinu, aby se vešla do jednoho 4GB bloku.',
      'Hru vůbec nedovolí spustit, dokud uživatel nerestartuje počítač.',
    ],
    correctIndices: [0],
    explanation:
      'Díky stránkování proces „vidí“ svůj souvislý virtuální prostor, zatímco ve skutečné fyzické RAM mohou být jeho 4 KB stránky rozházené po libovolných volných rámcích.',
  },
  {
    id: 15,
    type: 'single',
    category: 'Virtuální paměť',
    question: 'K čemu v počítači slouží jednotka MMU a tabulka stránek?',
    options: [
      'Překládají virtuální adresy programu na skutečné rámce ve fyzické RAM a hlídají, zda stránka není odložená na disku.',
      'Zvyšují taktovací frekvenci procesoru při hraní her.',
      'Automaticky mažou staré soubory z Koše.',
      'Překládají anglické texty aplikací do češtiny.',
    ],
    correctIndices: [0],
    explanation:
      'Jednotka MMU (Memory Management Unit) pomocí tabulky stránek bleskově převádí virtuální adresy, se kterými pracuje program, na skutečné fyzické adresy v RAM (a přes Present bit pozná, zda je stránka v RAM nebo na disku).',
  },
  {
    id: 16,
    type: 'single',
    category: 'Virtuální paměť',
    question: 'Co přesně nastane při události Page Fault (výpadek stránky)?',
    options: [
      'Proces potřebuje stránku paměti, která není ve fyzické RAM, ale leží v odkládacím souboru (pagefile.sys) na disku – OS ji musí nahrát zpět do RAM.',
      'V počítači se fyzicky poškodil modul operační paměti RAM.',
      'Webový prohlížeč nenašel zadanou adresu (chyba 404).',
      'Procesor omylem přeskočil jednu instrukci programu.',
    ],
    correctIndices: [0],
    explanation:
      'Page Fault není havárie, ale běžný mechanismus virtuální paměti: MMU zjistí, že požadovaná stránka je odložená na disku, jádro OS ji načte zpět do volného rámce v RAM a proces pokračuje (jen s diskovým zpožděním).',
  },
  {
    id: 17,
    type: 'single',
    category: 'Virtuální paměť',
    question:
      'Ve Správci úloh (Výkon ➔ Paměť) vidíš fyzickou RAM 16,0 GB a u položky „Potvrzeno“ údaj 12,4 / 20,0 GB. Co z toho vyčteš o odkládacím souboru (pagefile.sys)?',
    options: [
      'Odkládací soubor na disku má přibližně 4,0 GB (20,0 − 16,0 GB), takže celkový strop virtuální paměti je 20,0 GB.',
      'Počítač má ve skutečnosti nainstalováno 20,0 GB fyzické RAM.',
      'Odkládací soubor je vypnutý (má 0 GB).',
      'Na pevném disku zbývá přesně 12,4 GB volného místa.',
    ],
    correctIndices: [0],
    explanation:
      'Druhé číslo u položky Potvrzeno (20,0 GB) představuje součet Fyzická RAM + pagefile.sys. Rozdíl 20,0 − 16,0 = 4,0 GB proto odpovídá aktuální velikosti odkládacího souboru na disku.',
  },
];
