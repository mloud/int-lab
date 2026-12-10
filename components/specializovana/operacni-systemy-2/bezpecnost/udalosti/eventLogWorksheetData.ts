import { WorksheetSchema } from '@/components/ui/WorksheetKit';

export const EVENTLOG_WORKSHEET_SCHEMA: WorksheetSchema = {
  storageKey: 'oss2_bz4_eventlog_worksheet_v2',
  title: 'Praktický list: Prohlížeč událostí (eventvwr.msc)',
  subject: 'Operační systémy 2 – Bezpečnost 1',
  fileName: 'Protokol_Zurnal_Udalosti_Windows',
  intro:
    'Pracujte přímo v Prohlížeči událostí ve Windows 11. Potřebná čísla Event ID záměrně nejsou v zadání — zjistěte si je samostatně. Úlohy 1–8 jsou základní, úlohy 9* a 10* jsou pro pokročilé.',
  tasks: [
    {
      id: 'task-1-overview',
      number: '1',
      title: 'Úvodní přehled událostí (Přehled a souhrn)',
      subtitle: 'Orientace na hlavní obrazovce Prohlížeče událostí',
      steps: [
        {
          id: 't1-s1',
          text: 'V levém stromu klikněte na nejvyšší uzel `Prohlížeč událostí (Místní)`.',
          explanation: 'Načtení souhrnu může trvat několik sekund — počkejte, až zmizí text „Načítání…“.',
        },
        {
          id: 't1-s2',
          text: 'V tabulce `Shrnutí administrativních událostí` sledujte sloupec `7 dní`.',
          explanation: 'Zajímejte se o pět řádků: Kritická, Chyba, Informace, Úspěšný audit a Neúspěšný audit.',
        },
      ],
      questions: [
        {
          id: 'q1-counts-table',
          type: 'table',
          label: 'Zapište počty událostí za posledních 7 dní:',
          columns: ['Úroveň / typ události', 'Počet za 7 dní'],
          rows: ['Kritická', 'Chyba', 'Informace', 'Úspěšný audit', 'Neúspěšný audit'],
        },
        {
          id: 'q1-dominant',
          type: 'text',
          label: 'Který typ událostí tvoří naprostou většinu záznamů a proč?',
          placeholder: 'Např. Informace / Úspěšný audit — protože zaznamenávají běžný provoz systému…',
        },
      ],
    },
    {
      id: 'task-2-boot-12',
      number: '2',
      title: 'Kdy se počítač zapnul za posledních 7 dní?',
      subtitle: 'Vyhledání správného Event ID a filtrování časového rozsahu v protokolu Systém',
      steps: [
        {
          id: 't2-s1',
          text: 'V levém stromu rozbalte `Protokoly systému Windows` ➔ klikněte na `Systém`.',
        },
        {
          id: 't2-s2',
          text: 'Najděte si Event ID pro **spuštění operačního systému (Kernel-General)**.',
          explanation: 'Tato událost funguje spolehlivě i při zapnutém Rychlém spuštění Windows.',
        },
        {
          id: 't2-s3',
          text: 'V pravém panelu `Akce` klikněte na `Filtrovat aktuální protokol…`, nastavte `Přihlášeno: Posledních 7 dní`, zadejte nalezené ID do pole `<Všechna ID událostí>` a potvrďte `OK`.',
          explanation: 'Počet vyfiltrovaných záznamů uvidíte hned v horní liště prostředního panelu (např. „Počet událostí: 6“).',
        },
      ],
      questions: [
        {
          id: 'q2-id',
          type: 'text',
          label: 'Použité Event ID (spuštění OS):',
          placeholder: 'Číslo Event ID…',
        },
        {
          id: 'q2-count',
          type: 'text',
          label: 'Kolikrát byl počítač zapnut za posledních 7 dní:',
          placeholder: 'Počet záznamů…',
        },
        {
          id: 'q2-last',
          type: 'text',
          label: 'Přesné datum a čas posledního zapnutí:',
          placeholder: 'Např. 08.12.2026 07:48:12',
        },
      ],
    },
    {
      id: 'task-3-shutdown-1074',
      number: '3',
      title: 'Experiment: Restartuj počítač a najdi vlastní stopu v žurnálu',
      subtitle: 'Zkušební restart a analýza události vypnutí / restartu v protokolu Systém',
      steps: [
        {
          id: 't3-s1',
          text: 'Podívejte se na aktuální čas na hlavním panelu a klasicky **restartujte počítač** (`Start ➔ Napájení ➔ Restartovat`).',
        },
        {
          id: 't3-s2',
          text: 'Po přihlášení do Windows otevřete `Prohlížeč událostí` (`Win + R ➔ eventvwr.msc`) a rozbalte `Protokoly systému Windows ➔ Systém`.',
        },
        {
          id: 't3-s3',
          text: 'Najděte si Event ID pro **restart systému** a vyfiltrujte ho v protokolu `Systém`.',
          explanation: 'Pokud by v pravém panelu zůstal aktivní starý filtr, klikněte nejdříve na `Vymazat filtr`.',
        },
        {
          id: 't3-s4',
          text: 'Rozklikněte nejnovější vyfiltrovanou událost (z vašeho právě provedeného restartu) a přečtěte si její detail v dolní záložce `Obecné`.',
        },
      ],
      questions: [
        {
          id: 'q3-id',
          type: 'text',
          label: 'Použité Event ID (restart systému):',
          placeholder: 'Číslo Event ID…',
        },
        {
          id: 'q3-when-action',
          type: 'text',
          label: 'Přesné datum a čas vašeho restartu:',
          placeholder: 'Např. 08.12.2026 08:55:12',
        },
        {
          id: 'q3-who-reason',
          type: 'text',
          label: 'Který uživatel a proces restart spustil:',
          placeholder: 'Např. Explorer.EXE / váš účet…',
        },
      ],
    },
    {
      id: 'task-4-app-errors-ai',
      number: '4',
      title: 'Analýza pádů aplikací pomocí AI (Export do XML)',
      subtitle: 'Filtrování chyb v protokolu Aplikace, export do XML a rychlá diagnostika',
      steps: [
        {
          id: 't4-s1',
          text: 'V protokolu `Aplikace` klikněte na `Filtrovat aktuální protokol…`, zvolte `Posledních 30 dní` a zaškrtněte pouze `Kritická` a `Chyba` ➔ `OK`.',
          explanation: 'Pokud je chyb přes ~150, zkraťte rozsah na `Posledních 7 dní` (pokud 0, přepněte na `Kdykoli`).',
        },
        {
          id: 't4-s2',
          text: 'V panelu `Akce` zvolte `Uložit filtrovaný soubor protokolu jako…`, přepněte typ souboru na **`Soubory XML (*.xml)`** a uložte jako `chyby_aplikace.xml`.',
        },
        {
          id: 't4-s3',
          text: 'Nahrajte `chyby_aplikace.xml` do AI asistenta a použijte tento prompt:',
          codeLabel: 'Prompt pro AI',
          code: 'Přikládám export chyb z Windows protokolu Aplikace (XML). Stručně česky v bodech:\n1) Vypiš TOP 3 nejčastěji chybující programy a počty chyb.\n2) Vyhodnoť, zda některá z chyb představuje závažné riziko pro stabilitu nebo bezpečnost systému, a stručně zdůvodni proč.',
        },
      ],
      note: '**Bezpečnostní pravidlo:** Školní protokol `Aplikace` je pro cvičení v pořádku, ale citlivé firemní logy (hlavně `Zabezpečení` s IP a účty) do veřejné AI bez anonymizace nepatří.',
      questions: [
        {
          id: 'q4-top3',
          type: 'textarea',
          label: 'TOP 3 nejčastěji chybující programy (včetně počtu chyb):',
          placeholder: '1) ...\n2) ...\n3) ...',
        },
        {
          id: 'q4-cause-fix',
          type: 'textarea',
          label: 'Představuje některá z chyb závažné riziko pro stabilitu nebo bezpečnost systému? Stručně zdůvodni:',
          placeholder: 'Zhodnocení a stručné zdůvodnění z AI analýzy…',
        },
      ],
    },
    {
      id: 'task-5-logon-4624',
      number: '5',
      title: 'Ověření fyzického přihlášení po restartu (Typ přihlášení 2)',
      subtitle: 'Kontrola v protokolu Zabezpečení, zda se po restartu vygeneroval záznam s Typem 2',
      steps: [
        {
          id: 't5-s0',
          text: 'Podívejte se na aktuální čas na hlavním panelu, **restartujte počítač** (`Start ➔ Napájení ➔ Restartovat`) a znovu se přihlaste ke svému účtu.',
        },
        {
          id: 't5-s1',
          text: 'Otevřete `Prohlížeč událostí` (`Win + R ➔ eventvwr.msc`) ➔ `Protokoly systému Windows` ➔ `Zabezpečení`.',
        },
        {
          id: 't5-s2',
          text: 'Najděte si Event ID pro **úspěšné přihlášení**, klikněte na `Filtrovat aktuální protokol…`, nastavte `Přihlášeno: Poslední hodina` a ID zadejte do filtru.',
        },
        {
          id: 't5-s3',
          text: 'Najděte čerstvý záznam ze svého právě provedeného přihlášení se svým názvem účtu a v záložce `Obecné` ověřte, že je u něj zapsán **`Typ přihlášení: 2`** (fyzicky u počítače).',
          explanation: 'Záznamy účtu `SYSTEM` nebo `Typ přihlášení: 5` (služby na pozadí) přeskočte.',
        },
      ],
      questions: [
        {
          id: 'q5-id',
          type: 'text',
          label: 'Použité Event ID (úspěšné přihlášení):',
          placeholder: 'Číslo Event ID…',
        },
        {
          id: 'q5-account-time',
          type: 'text',
          label: 'Tvůj název účtu, přesný čas přihlášení a ověřený Typ přihlášení:',
          placeholder: 'Např. student05 — 08.12.2026 08:56:14 — Typ přihlášení: 2',
        },
      ],
    },
    {
      id: 'task-6-failed-4625',
      number: '6',
      title: 'Experiment: Zamčení obrazovky, chybné heslo a následné odemčení',
      subtitle: 'Sledování neúspěšného a následného úspěšného přihlášení v protokolu Zabezpečení',
      steps: [
        {
          id: 't6-s1',
          text: 'Zamkněte obrazovku klávesovou zkratkou `Win + L`.',
        },
        {
          id: 't6-s2',
          text: 'Na zamčené obrazovce zadejte **1× špatné heslo** a hned poté odemkněte počítač **správným heslem**.',
        },
        {
          id: 't6-s3',
          text: 'V protokolu `Zabezpečení` stiskněte `F5` (`Aktualizovat`), klikněte na **`Vymazat filtr`** a vyfiltrujte najednou obě Event ID (oddělená čárkou): **neúspěšné přihlášení** a **úspěšné přihlášení** (`Přihlášeno: Poslední hodina`).',
          explanation: 'Důležité: V časové ose uvidíte těsně za sebou neúspěšný pokus a o pár sekund později úspěšné odemčení vašeho účtu (všimněte si Typu přihlášení).',
        },
      ],
      questions: [
        {
          id: 'q6-id-times',
          type: 'text',
          label: 'Použitá 2 Event ID a přesné časy obou událostí (chybné heslo ➔ správné odemčení):',
          placeholder: 'Např. ID ... (09:20:05) ➔ ID ... (09:20:14)',
        },
        {
          id: 'q6-details',
          type: 'text',
          label: 'Cílový účet, důvod selhání u chybného pokusu a Typ přihlášení u odemčení:',
          placeholder: 'Účet, důvod selhání a číslo Typu přihlášení…',
        },
        {
          id: 'q6-security',
          type: 'textarea',
          label: 'Jaký je pro bezpečnostního správce rozdíl mezi tímto 1 chybným pokusem a 50 pokusy za minutu ze stejné IP adresy?',
          placeholder: '1–2 věty (překlep uživatele vs. jaký typ útoku)…',
        },
      ],
    },
    {
      id: 'task-8-custom-view',
      number: '7',
      title: 'Vytvoř vlastní bezpečnostní hlídku (Vlastní zobrazení)',
      subtitle: 'Trvalý uložený filtr pro 3 nejrizikovější bezpečnostní události',
      steps: [
        {
          id: 't8-s1',
          text: 'V pravém panelu `Akce` klikněte na `Vytvořit vlastní zobrazení…`.',
        },
        {
          id: 't8-s2',
          text: 'V poli `Protokoly událostí` zaškrtněte `Protokoly systému Windows ➔ Zabezpečení` a do pole `<Všechna ID událostí>` napište (oddělené čárkou) tři Event ID: **neúspěšné přihlášení**, **vytvoření nového účtu** a **smazání protokolu Zabezpečení**.',
          explanation: 'Čísla napište za sebe s čárkou (např. `1111,2222,3333`).',
        },
        {
          id: 't8-s3',
          text: 'Potvrďte `OK`, uložte pohled jako `Bezpecnostni_hlidka` a otevřete jej v levém stromu pod uzlem `Vlastní zobrazení`.',
        },
      ],
      questions: [
        {
          id: 'q8-ids',
          type: 'text',
          label: 'Která 3 Event ID jsi do hlídky zadal(a):',
          placeholder: 'Tři čísla oddělená čárkou…',
        },
        {
          id: 'q8-count',
          type: 'text',
          label: 'Kolik událostí hlídka zobrazila:',
          placeholder: 'Počet událostí…',
        },
        {
          id: 'q8-benefit',
          type: 'textarea',
          label: 'Jakou praktickou výhodu má uložené Vlastní zobrazení oproti jednorázovému filtru?',
          placeholder: '1–2 věty…',
        },
      ],
    },
    {
      id: 'task-detective-logs',
      number: '8',
      title: 'Detektivní analýza: Co říkají tyto 3 výpisy ze žurnálu?',
      subtitle: 'Korelace základních Event ID v čase — odhal, co je běžný provoz a co bezpečnostní incident',
      steps: [
        {
          id: 'tdet-s1',
          text: 'Prostudujte **Výpis 1** (datum, čas a Event ID) a zhodnoťte, co se na počítači odehrálo:',
          codeLabel: 'Výpis 1 (Datum a čas | Event ID)',
          code: '11.05. 08:02:10  |  12\n11.05. 08:03:05  |  4624\n11.05. 15:58:40  |  4634\n12.05. 07:59:12  |  4624\n12.05. 10:14:01  |  4625\n12.05. 10:14:02  |  4625\n12.05. 10:14:03  |  4625\n12.05. 10:14:04  |  4625\n12.05. 10:14:05  |  4625\n12.05. 10:14:05  |  4740',
        },
        {
          id: 'tdet-s2',
          text: 'Prostudujte **Výpis 2** (datum, čas a Event ID) a zhodnoťte, co se na počítači odehrálo:',
          codeLabel: 'Výpis 2 (Datum a čas | Event ID)',
          code: '11.05. 07:58:10  |  12\n11.05. 07:59:02  |  4625\n11.05. 07:59:11  |  4624\n11.05. 16:05:22  |  4634\n11.05. 16:06:00  |  1074\n12.05. 08:01:15  |  12\n12.05. 08:02:04  |  4624',
        },
        {
          id: 'tdet-s3',
          text: 'Prostudujte **Výpis 3** (datum, čas a Event ID) a zhodnoťte, co se na počítači odehrálo:',
          codeLabel: 'Výpis 3 (Datum a čas | Event ID)',
          code: '11.05. 08:05:12  |  12\n11.05. 08:06:01  |  4624\n11.05. 16:10:44  |  4634\n12.05. 02:14:01  |  4625\n12.05. 02:14:02  |  4625\n12.05. 02:14:03  |  4625\n12.05. 02:14:04  |  4625\n12.05. 02:14:05  |  4625\n12.05. 02:14:06  |  4624\n12.05. 02:14:06  |  4672\n12.05. 02:15:18  |  4720\n12.05. 02:15:30  |  4732\n12.05. 02:16:02  |  1102',
        },
      ],
      questions: [
        {
          id: 'q-det-1',
          type: 'textarea',
          label: 'Výpis 1 — Je stav v pořádku, nebo jde o incident? Stručně popiš průběh událostí:',
          placeholder: 'Stav (V pořádku / Zastavený útok / Kritický incident) + stručný popis děje…',
        },
        {
          id: 'q-det-2',
          type: 'textarea',
          label: 'Výpis 2 — Je stav v pořádku, nebo jde o incident? Stručně popiš průběh událostí:',
          placeholder: 'Stav (V pořádku / Zastavený útok / Kritický incident) + stručný popis děje…',
        },
        {
          id: 'q-det-3',
          type: 'textarea',
          label: 'Výpis 3 — Je stav v pořádku, nebo jde o incident? Stručně popiš průběh událostí:',
          placeholder: 'Stav (V pořádku / Zastavený útok / Kritický incident) + stručný popis děje…',
        },
      ],
    },
    {
      id: 'task-7-admin-4672',
      number: '9*',
      bonus: true,
      title: 'Experiment: Simulace administrátorského přihlášení (runas)',
      subtitle: 'Úloha pro pokročilé: vyvolání nové relace se zvláštními oprávněními v protokolu Zabezpečení',
      steps: [
        {
          id: 't7-s1',
          text: 'Otevřete příkazový řádek (`Win + R ➔ cmd`), spusťte níže uvedený příkaz a po výzvě zadejte své heslo (heslo se při psaní nezobrazuje) ➔ `Enter`:',
          explanation: 'Otevře se Poznámkový blok pod zcela novou přihlašovací relací vašeho účtu (obyčejné kliknutí „Spustit jako správce ➔ Ano“ novou relaci nevytváří).',
          codeLabel: 'Příkazový řádek (cmd)',
          code: 'runas /user:%USERNAME% notepad.exe',
        },
        {
          id: 't7-s2',
          text: 'V protokolu `Zabezpečení` stiskněte `F5` (`Aktualizovat`), klikněte na **`Vymazat filtr`** a vyfiltrujte Event ID pro **zvláštní (administrátorská) práva** (`Přihlášeno: Poslední hodina`).',
        },
        {
          id: 't7-s3',
          text: 'Rozklikněte čerstvý záznam svého účtu z právě spuštěného příkazu `runas` a prohlédněte si seznam přidělených oprávnění v dolní záložce `Obecné`.',
        },
      ],
      questions: [
        {
          id: 'q7-id',
          type: 'text',
          label: 'Použité Event ID (zvláštní / admin práva) a přesný čas vašeho záznamu:',
          placeholder: 'Např. ID ... — 09:35:12',
        },
        {
          id: 'q7-accounts',
          type: 'text',
          label: 'Tvůj účet a 2 příklady přidělených oprávnění z detailu události:',
          placeholder: 'Např. SeDebugPrivilege, SeBackupPrivilege…',
        },
        {
          id: 'q7-why',
          type: 'textarea',
          label: 'Proč správce hlídá tuto událost i vedle běžných přihlášení (a proč obyčejné „Spustit jako správce ➔ Ano“ nový záznam nevytvoří)?',
          placeholder: 'Stručně 1–2 věty…',
        },
      ],
    },
    {
      id: 'task-9-task-scheduler',
      number: '10*',
      bonus: true,
      title: 'Automatický hlídač: Skript hlidac.bat + Plánovač úloh',
      subtitle: 'Bonusová výzva pro rychlejší: automatická reakce systému na neúspěšné přihlášení',
      steps: [
        {
          id: 't9-s1',
          text: 'Vytvořte složku `C:\\Skripty` a v Poznámkovém bloku do ní uložte soubor `C:\\Skripty\\hlidac.bat` s tímto obsahem:',
          explanation: 'Pozor při ukládání v Poznámkovém bloku: zvolte `Soubor ➔ Uložit jako`, dole přepněte `Uložit jako typ` na `Všechny soubory (*.*)` a napište `hlidac.bat` (jinak vznikne nefunkční `hlidac.bat.txt`!).',
          codeLabel: 'C:\\Skripty\\hlidac.bat',
          code: '@echo off\necho [%DATE% %TIME%] POZOR: Neuspesne prihlaseni >> C:\\Skripty\\poplach.txt\nmsg * "POZOR: Zaznamenano neuspesne prihlaseni!"',
        },
        {
          id: 't9-s2',
          text: 'V Prohlížeči událostí v protokolu `Zabezpečení` klikněte pravým tlačítkem na svou událost neúspěšného přihlášení (z Úlohy 6) a zvolte `Připojit úlohu k této události…`.',
        },
        {
          id: 't9-s3',
          text: 'V průvodci pojmenujte úlohu `Hlidac_Chybne_Heslo`, zkontrolujte protokol (`Zabezpečení`) a Event ID, jako akci vyberte `Spustit program`, vyberte `C:\\Skripty\\hlidac.bat` a průvodce dokončete.',
        },
        {
          id: 't9-s4',
          text: 'Otestujte hlídače naživo: zamkněte obrazovku (`Win + L`), zadejte **1× špatné heslo**, pak se přihlaste správným heslem a otevřete soubor `C:\\Skripty\\poplach.txt`.',
          explanation: 'Použijte zamčení `Win + L` (ne Odhlásit se — úloha běží jen při přihlášeném uživateli). Hlavním 100% důkazem je nový řádek v `poplach.txt` (vyskakovací okno z `msg *` se na zamčené obrazovce nemusí zobrazit).',
        },
        {
          id: 't9-s5',
          text: 'Otevřete `Plánovač úloh` (`Win + R ➔ taskschd.msc`), najděte úlohu ve složce `Knihovna plánovače úloh ➔ Události prohlížeče událostí` a po vyzkoušení ji odstraňte, ať po sobě necháte PC čisté.',
        },
      ],
      questions: [
        {
          id: 'q9-line',
          type: 'text',
          label: 'Zkopírujte vygenerovaný řádek ze souboru C:\\Skripty\\poplach.txt:',
          placeholder: '[datum čas] POZOR: Neuspesne prihlaseni',
        },
        {
          id: 'q9-folder',
          type: 'text',
          label: 'Přesný název složky v Plánovači úloh, kam Windows úlohu uložily:',
          placeholder: 'Název složky…',
        },
        {
          id: 'q9-usage',
          type: 'textarea',
          label: 'Jak by podobnou automatickou reakci na událost využil správce na firemním serveru?',
          placeholder: 'Např. odeslání e-mailu / Teams upozornění, zablokování IP adresy…',
        },
      ],
    },
  ],
};
