import { WorksheetSchema } from '@/components/ui/WorksheetKit';
import { ReviewQuestion } from '@/components/ui/TopicReviewQuiz';

export const PERSISTENCE_WORKSHEET_SCHEMA: WorksheetSchema = {
  storageKey: 'oss2_bz3_persistence_worksheet_v1',
  title: 'Praktický list: 4 způsoby persistence v OS Windows',
  subject: 'Operační systémy 2 – Bezpečnost 1 (BZ3)',
  fileName: 'Protokol_BZ3_Persistence_A_Registr',
  intro:
    'Využijte znalosti z interaktivního průvodce: otevřete jednotlivá místa automatického spouštění přímo ve vašich Windows, vyzkoušejte si vytvoření testovací persistence a odpovězte na otázky.',
  tasks: [
    {
      id: 'task-1-startup',
      number: '1',
      title: 'Úkol 1: Složka „Po spuštění“ (Startup Folder)',
      subtitle: 'Ověření spouštění na úrovni souborového systému',
      steps: [
        {
          id: 't1-s1',
          text: 'Otevřete složku Po spuštění pro aktuálního uživatele (`Win + R ➔ shell:startup`) a zapište si její skutečnou cestu z adresního řádku Průzkumníku.',
        },
        {
          id: 't1-s2',
          text: 'V této složce vytvořte zástupce (`Nový ➔ Zástupce`) na program `calc.exe` s názvem `TestKalkulacka`.',
        },
        {
          id: 't1-s3',
          text: 'Zkontrolujte záložku `Aplikace po spuštění` ve Správci úloh (`Ctrl + Shift + Esc`) a ověřte, že se zde zástupce objevil.',
        },
        {
          id: 't1-s4',
          text: 'Odhlaste se ze systému Windows a znovu se přihlaste – ověřte, že se Kalkulačka po náběhu plochy sama automaticky spustila.',
        },
        {
          id: 't1-s5',
          text: 'Po ověření zástupce `TestKalkulacka` ze složky Po spuštění smažte.',
        },
      ],
      questions: [
        {
          id: 'q1-paths',
          type: 'textarea',
          label: '1A. Zapište plnou cestu ke složce Po spuštění. Spustila se Kalkulačka po novém přihlášení a potřebuje malware k zápisu sem práva správce (UAC)?',
          placeholder: '',
        },
      ],
    },
    {
      id: 'task-2-scheduler-logon',
      number: '2',
      title: 'Úkol 2: Plánovač úloh (Task Scheduler)',
      subtitle: 'Vytvoření automatické úlohy spouštěné při přihlášení uživatele',
      steps: [
        {
          id: 't2-s1',
          text: 'Spusťte Plánovač úloh (`Win + R ➔ taskschd.msc`) a v pravém panelu klikněte na `Vytvořit základní úlohu...`.',
        },
        {
          id: 't2-s2',
          text: 'Pojmenujte úlohu `TestEdge`, jako aktivační událost (Trigger) zvolte `Při přihlášení`, jako akci `Spustit program` a zadejte `msedge.exe`. Úlohu dokončete.',
        },
        {
          id: 't2-s3',
          text: 'V Knihovně plánovače úloh vyhledejte `TestEdge`, klikněte na ni a v dolním panelu na záložce `Obecné` zjistěte, pod jakým účtem běží.',
        },
        {
          id: 't2-s4',
          text: 'Po ověření testovací úlohu `TestEdge` označte a smažte (klávesa Delete).',
        },
      ],
      questions: [
        {
          id: 'q2-logon-task',
          type: 'textarea',
          label: '2A. Pod jakým účtem se úloha TestEdge vytvořila? Vyžadovalo její vytvoření práva správce (UAC)?',
          placeholder: '',
        },
      ],
    },
    {
      id: 'task-3-services',
      number: '3',
      title: 'Úkol 3: Systémové služby Windows (Services)',
      subtitle: 'Rychlá inspekce služby Zařazování tisku a účtu SYSTEM',
      steps: [
        {
          id: 't3-s1',
          text: 'Otevřete konzoli Služby (`Win + R ➔ services.msc`) a vyhledejte službu `Zařazování tisku` (`Print Spooler`).',
        },
        {
          id: 't3-s2',
          text: 'Dvojklikem otevřete její Vlastnosti a zkontrolujte `Typ spouštění` (záložka `Obecné`) a nastavený účet (záložka `Přihlášení`).',
        },
      ],
      questions: [
        {
          id: 'q3-services-account',
          type: 'text',
          label: '3A. Jaký má služba Typ spouštění a pod jakým účtem běží (záložka Přihlášení)?',
          placeholder: '',
        },
        {
          id: 'q3-services-security',
          type: 'textarea',
          label: '3B. Proč je tento účet pro útočníka tak nebezpečný a může novou službu vytvořit běžný uživatel bez práv správce (UAC)?',
          placeholder: '',
        },
      ],
    },
    {
      id: 'task-4-registry',
      number: '4',
      title: 'Úkol 4: Systémový registr (Klíč Run)',
      subtitle: 'Zápis programu do uživatelské větve registru HKCU pro automatický start',
      steps: [
        {
          id: 't4-s1',
          text: 'Spusťte Editor registru (`Win + R ➔ regedit`) a přejděte do klíče: `HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Run`.',
        },
        {
          id: 't4-s2',
          text: 'V pravém okně klikněte pravým tlačítkem ➔ `Nový` ➔ `Řetězcová hodnota (REG_SZ)`, pojmenujte ji `TestNotepad` a jako hodnotu zadejte `notepad.exe`.',
        },
        {
          id: 't4-s3',
          text: 'Otevřete Správce úloh (`Ctrl + Shift + Esc`) ➔ `Aplikace po spuštění` a ověřte, že se tam záznam `TestNotepad` (Poznámkový blok) okamžitě objevil (odhlášení není nutné).',
        },
        {
          id: 't4-s4',
          text: 'Po ověření se vraťte do `regedit` na klíč `Run`, hodnotu `TestNotepad` označte a smažte (klávesa Delete).',
        },
      ],
      questions: [
        {
          id: 'q4-registry-test',
          type: 'textarea',
          label: '4A. Zapište celou cestu ke klíči Run. Objevil se záznam ve Správci úloh a vyžadoval zápis do větve HKCU práva správce (UAC)?',
          placeholder: '',
        },
      ],
    },
    {
      id: 'task-5-autoruns',
      number: '5',
      title: 'Úkol 5: Audit v Sysinternals Autoruns',
      subtitle: 'Forenzní pohled na všechna místa automatického spouštění najednou',
      steps: [
        {
          id: 't5-s1',
          text: 'Spusťte nástroj `autoruns64.exe` (případně využijte interaktivní simulátor v předchozí záložce).',
        },
        {
          id: 't5-s2',
          text: 'V menu `Options` zaškrtněte `Hide Microsoft Entries` a proklikejte záložky `Logon`, `Scheduled Tasks` a `Services`.',
        },
      ],
      questions: [
        {
          id: 'q5-autoruns-logon',
          type: 'text',
          label: '5A. Která dvě místa automatického spouštění (z Úkolu 1 a Úkolu 4) sdružuje záložka Logon v Autoruns?',
          placeholder: '',
        },
        {
          id: 'q5-autoruns-taskmgr',
          type: 'text',
          label: '5B. Zobrazuje běžný Správce úloh (Aplikace po spuštění) položky ze záložek Scheduled Tasks a Services? (Ano / Ne)',
          placeholder: '',
        },
        {
          id: 'q5-autoruns-color',
          type: 'text',
          label: '5C. Jakou barvou Autoruns podbarvuje podezřelé položky (bez platného podpisu vydavatele nebo s chybějícím souborem)?',
          placeholder: '',
        },
      ],
    },
    {
      id: 'task-6-disable-taskmgr',
      number: '6*',
      bonus: true,
      title: 'Úkol 6* (Bonus): Sabotáž obrany – zákaz Správce úloh přes registr',
      subtitle: 'Ukázka pro rychlejší žáky (doporučeno ve VirtualBoxu), jak malware sváže administrátorovi ruce',
      steps: [
        {
          id: 't6-s1',
          text: 'V Editoru registru (`regedit`) přejděte do klíče: `HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies`.',
        },
        {
          id: 't6-s2',
          text: 'Pokud v `Policies` neexistuje podklíč `System`, vytvořte ho (`Nový ➔ Klíč` s názvem `System`).',
        },
        {
          id: 't6-s3',
          text: 'Uvnitř `System` vytvořte `Hodnota DWORD (32bitová)` s názvem `DisableTaskMgr` a nastavte hodnotu `1`.',
        },
        {
          id: 't6-s4',
          text: 'Stiskněte `Ctrl + Shift + Esc` a zapište chybovou hlášku Windows.',
        },
        {
          id: 't6-s5',
          text: 'DŮLEŽITÝ ÚKLID: Změňte `DisableTaskMgr` zpět na `0` (nebo hodnotu smažte) a ověřte, že Správce úloh znovu funguje!',
        },
      ],
      questions: [
        {
          id: 'q6-taskmgr-message',
          type: 'text',
          label: '6A. Jakou chybovou hlášku Windows zobrazily při pokusu o otevření Správce úloh?',
          placeholder: '',
        },
        {
          id: 'q6-taskmgr-security',
          type: 'textarea',
          label: '6B. Proč je tato technika pro útočníka tak nebezpečná, když zároveň zablokuje i Editor registru?',
          placeholder: '',
        },
      ],
    },
  ],
};

export const PERSISTENCE_QUIZ_QUESTIONS: ReviewQuestion[] = [
  {
    id: 1,
    type: 'single',
    category: 'Princip persistence',
    question: 'Proč potřebuje většina malwaru (např. spyware nebo backdoor) v operačním systému získat tzv. persistenci?',
    options: [
      'Protože operační paměť RAM se při vypnutí nebo restartu počítače vymaže a bez automatického spuštění by malware po restartu nebyl aktivní.',
      'Protože bez zápisu do registru nedokáže proces v operační paměti vůbec komunikovat s procesorem (CPU).',
      'Protože Windows automaticky mažou složku Stažené soubory každých 24 hodin.',
      'Protože persistence automaticky opatří škodlivý soubor platným digitálním certifikátem.',
    ],
    correctIndices: [0],
    explanation:
      'Běžící program žije v paměti RAM, která je volatilní. Po restartu PC paměť RAM ztratí veškerý obsah, takže malware musí zajistit, aby ho OS po startu znovu načetl z disku.',
  },
  {
    id: 2,
    type: 'single',
    category: 'Oprávnění a UAC',
    question: 'Která z následujících metod persistence VYŽADUJE práva administrátora (potvrzení UAC)?',
    options: [
      'Vytvoření nové systémové služby Windows (Services) nebo zápis do větve HKEY_LOCAL_MACHINE (HKLM).',
      'Vložení zástupce do uživatelské složky Po spuštění (shell:startup).',
      'Zápis klíče do uživatelské větve registru HKEY_CURRENT_USER (HKCU\\...\\Run).',
      'Vytvoření běžné uživatelské úlohy v Plánovači úloh spouštěné při přihlášení daného uživatele.',
    ],
    correctIndices: [0],
    explanation:
      'Systémové služby a větev HKLM ovlivňují celý počítač a všechny uživatele, proto do nich smí zapisovat pouze proces s právy správce (Admin / UAC).',
  },
  {
    id: 3,
    type: 'single',
    category: 'Složka Po spuštění',
    question: 'Jakým rychlým příkazem v dialogu Spustit (Win + R) otevřete složku „Po spuštění“ pouze pro aktuálně přihlášeného uživatele?',
    options: ['shell:startup', 'shell:common startup', 'msconfig /startup', 'regedit /startup'],
    correctIndices: [0],
    explanation:
      'Příkaz shell:startup otevře složku Startup v profilu přihlášeného uživatele (%AppData%). Příkaz shell:common startup otevírá celosystémovou složku v C:\\ProgramData.',
  },
  {
    id: 4,
    type: 'single',
    category: 'Správce úloh vs. Autoruns',
    question: 'Proč běžný Správce úloh (záložka „Aplikace po spuštění“) NESTAČÍ k odhalení všech typů persistence?',
    options: [
      'Protože zobrazuje jen složku Po spuštění a základní klíče Run, ale vůbec neukazuje Plánovač úloh ani Systémové služby.',
      'Protože Správce úloh zobrazuje pouze programy podepsané společností Microsoft.',
      'Protože Správce úloh nedokáže číst větev HKEY_CURRENT_USER.',
      'Protože záložka Aplikace po spuštění se vymaže při každém restartu počítače.',
    ],
    correctIndices: [0],
    explanation:
      'Správce úloh kontroluje jen Složku Po spuštění a základní klíče Run. Úlohy v Plánovači úloh i systémové služby odhalí až specializovaný nástroj Sysinternals Autoruns.',
  },
  {
    id: 5,
    type: 'single',
    category: 'Časová osa startu',
    question: 'Který typ persistence se spouští NEJDŘÍVE – ještě předtím, než se k počítači přihlásí jakýkoliv uživatel?',
    options: [
      'Systémová služba Windows (Windows Service) s typem spouštění Automaticky.',
      'Zástupce ve složce shell:startup.',
      'Klíč v registru HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Run.',
      'Položka v klíči HKEY_CURRENT_USER\\...\\RunOnce.',
    ],
    correctIndices: [0],
    explanation:
      'Systémové služby startuje jádro OS při samotném bootu počítače na pozadí (pod účtem SYSTEM), ještě než se vůbec objeví přihlašovací obrazovka uživatele.',
  },
  {
    id: 6,
    type: 'single',
    category: 'Plánovač úloh',
    question: 'Ve Správci úloh ukončíte podezřelý proces miner.exe, ale za 5 minut se proces sám znovu objeví (i bez restartu PC). Který mechanismus persistence ho nejpravděpodobněji oživuje?',
    options: [
      'Pravidelná úloha v Plánovači úloh (Task Scheduler) nastavená na opakovaný časový interval.',
      'Položka v registru RunOnce.',
      'Zástupce ve složce shell:startup.',
      'Statická knihovna DLL ve složce System32.',
    ],
    correctIndices: [0],
    explanation:
      'Složka Startup i klíče Run/RunOnce se vykonávají pouze při přihlášení uživatele. Opakované spouštění za běhu systému (např. každých 5 minut) typicky zajišťuje Plánovač úloh.',
  },
  {
    id: 7,
    type: 'single',
    category: 'Systémový registr',
    question: 'Jaký je rozdíl mezi klíčem Run a klíčem RunOnce v systémovém registru Windows?',
    options: [
      'Položky v Run se spouštějí při každém přihlášení, zatímco položky v RunOnce se spustí pouze jednou při nejbližším přihlášení a poté se samy smažou.',
      'Klíč Run funguje jen pro běžné uživatele, zatímco RunOnce funguje pouze pro účet Administrator.',
      'Klíč RunOnce spouští programy v nouzovém režimu (Safe Mode), zatímco Run v běžném režimu.',
      'Mezi klíči není žádný rozdíl, jde jen o starší a novější název.',
    ],
    correctIndices: [0],
    explanation:
      'RunOnce slouží legitimně např. k dokončení instalace po restartu – program se po přihlášení spustí jedinkrát a systém záznam z RunOnce automaticky odstraní.',
  },
  {
    id: 8,
    type: 'single',
    category: 'Nástroje OS',
    question: 'Jakými příkazy v dialogu Spustit (Win + R) otevřete Plánovač úloh, Systémové služby a Editor registru?',
    options: [
      'taskschd.msc (Plánovač úloh), services.msc (Služby), regedit (Editor registru).',
      'scheduler.exe (Plánovač úloh), srv.msc (Služby), registry.msc (Editor registru).',
      'cron.msc (Plánovač úloh), daemons.msc (Služby), reg.exe (Editor registru).',
      'msconfig (Plánovač úloh), taskmgr (Služby), cmd (Editor registru).',
    ],
    correctIndices: [0],
    explanation:
      'Standardní konzole ve Windows se spouštějí přes taskschd.msc (Plánovač úloh), services.msc (Služby) a regedit / regedit.exe (Editor registru).',
  },
  {
    id: 9,
    type: 'single',
    category: 'Postup likvidace',
    question: 'Jaký je správný profesionální postup odstranění běžícího malwaru, který si v paměti aktivně hlídá a obnovuje svůj záznam v registru?',
    options: [
      '1. Pozastavit proces (Suspend) ➔ 2. Smazat záznam persistence (Autoruns / Registr) ➔ 3. Ukončit proces (Kill) a smazat soubor z disku.',
      '1. Smazat soubor na disku ➔ 2. Restartovat počítač ➔ 3. Smazat registr.',
      '1. Ukončit proces (Kill) ➔ 2. Restartovat počítač ➔ 3. Zkontrolovat složku Po spuštění.',
      'Stačí smazat klíč v registru, běžící proces v paměti RAM se tím automaticky ukončí sám.',
    ],
    correctIndices: [0],
    explanation:
      'Pokud proces nejprve jen zmrazíte (Suspend), nemůže reagovat a obnovit smazaný klíč v registru. Poté klidně vyčistíte persistenci a nakonec proces ukončíte a smažete z disku.',
  },
  {
    id: 10,
    type: 'fill',
    category: 'Sysinternals',
    question: 'Jak se jmenuje specializovaný nástroj ze sady Microsoft Sysinternals, který na jednom místě zobrazí všechny automaticky spouštěné programy (Logon, Plánovač úloh, Služby, Ovladače)? (Napište jednoslovný název nástroje)',
    correctAnswers: ['Autoruns', 'autoruns', 'autoruns.exe', 'autoruns64.exe', 'Autoruns64'],
    expectedFormat: 'Jednoslovný název nástroje (např. Autoruns)',
    explanation:
      'Nástroj Sysinternals Autoruns (autoruns.exe / autoruns64.exe) je zlatým standardem pro forenzní kontrolu všech míst automatického spouštění ve Windows.',
  },
];
