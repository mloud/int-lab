import { WorksheetSchema } from '@/components/ui/WorksheetKit';

export const EVENTLOG_WORKSHEET_SCHEMA: WorksheetSchema = {
  storageKey: 'oss2_bz4_eventlog_worksheet_v1',
  title: 'Praktický list: Prohlížeč událostí (eventvwr.msc)',
  subject: 'Operační systémy 2 – Bezpečnost 1',
  fileName: 'Protokol_Zurnal_Udalosti_Windows',
  intro:
    'Pracujte přímo v Prohlížeči událostí ve Windows 11. Postupujte postupně od základního přehledu přes filtrování podle Event ID až po vlastní bezpečnostní hlídku a testovací zápis.',
  tasks: [
    {
      id: 'task-1-overview',
      number: '1',
      title: 'Úvodní přehled událostí (Přehled a souhrn)',
      subtitle: 'Orientace na úvodní obrazovce Prohlížeče událostí',
      steps: [
        {
          id: 't1-s1',
          text: 'V levém stromu klikněte na uzel `Prohlížeč událostí (Místní)`.',
        },
        {
          id: 't1-s2',
          text: 'Podívejte se do tabulky `Shrnutí administrativních událostí` na sloupec `7 dní`.',
        },
      ],
      questions: [
        {
          id: 'q1-counts',
          type: 'textarea',
          label: 'Zapište počty událostí za posledních 7 dní:',
          placeholder:
            'Kritická: ...\nChyba: ...\nInformace: ...\nÚspěšný audit: ...\nNeúspěšný audit: ...',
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
          text: 'Najděte si správné Event ID pro spuštění operačního systému. V pravém panelu `Akce` klikněte na `Filtrovat aktuální protokol…`, v poli `Přihlášeno` zvolte `Posledních 7 dní`, zadejte nalezené ID do pole `<Všechna ID událostí>` a potvrďte `OK`.',
        },
        {
          id: 't2-s3',
          text: 'Sledujte vyfiltrované záznamy o spuštění operačního systému.',
        },
      ],
      questions: [
        {
          id: 'q2-boot',
          type: 'textarea',
          label: 'Jaké Event ID jsi použil(a), kolikrát byl počítač za posledních 7 dní zapnut a jaké je přesné datum a čas posledního zapnutí?',
          placeholder: 'Použité Event ID: ...\nPočet zapnutí za 7 dní: ...\nPoslední zapnutí (datum a čas): ...',
        },
      ],
    },
    {
      id: 'task-3-shutdown-1074',
      number: '3',
      title: 'Kdo a proč naposledy vypnul nebo restartoval počítač?',
      subtitle: 'Vyhledání události vypnutí / restartu v protokolu Systém',
      steps: [
        {
          id: 't3-s1',
          text: 'Zjistěte správné Event ID pro řádné vypnutí nebo restart počítače. V protokolu `Systém` klikněte na `Filtrovat aktuální protokol…`, zadejte toto ID do pole `<Všechna ID událostí>` a potvrďte `OK`.',
        },
        {
          id: 't3-s2',
          text: 'Rozklikněte nejnovější vyfiltrovanou událost a přečtěte si její detail v dolní záložce `Obecné`.',
        },
      ],
      questions: [
        {
          id: 'q3-shutdown',
          type: 'textarea',
          label: 'Zapište použité Event ID, datum a čas události, zda šlo o vypnutí nebo restart, který uživatel/proces akci spustil a jaký byl důvod:',
          placeholder: 'Event ID: ...\nDatum a čas: ...\nAkce (vypnutí / restart): ...\nUživatel / proces: ...\nDůvod: ...',
        },
      ],
    },
    {
      id: 'task-4-app-errors-ai',
      number: '4',
      title: 'Lovec pádů aplikací: Export do XML a analýza pomocí AI',
      subtitle: 'Filtrování chyb za 30 dní, export XML a moderní diagnostika s AI',
      steps: [
        {
          id: 't4-s1',
          text: 'V levém stromu otevřete `Protokoly systému Windows` ➔ `Aplikace`.',
        },
        {
          id: 't4-s2',
          text: 'V pravém panelu `Akce` klikněte na `Filtrovat aktuální protokol…`, v poli `Přihlášeno` zvolte `Posledních 30 dní` a zaškrtněte pouze úrovně `Kritická` a `Chyba` ➔ `OK`.',
        },
        {
          id: 't4-s3',
          text: 'V panelu `Akce` klikněte na `Uložit filtrovaný soubor protokolu jako…`, dole v poli `Uložit jako typ` přepněte z `.evtx` na `Soubory XML (*.xml)` a soubor uložte (např. `chyby_aplikace.xml`).',
        },
        {
          id: 't4-s4',
          text: 'Nahrajte soubor `chyby_aplikace.xml` do AI asistenta a použijte tento prompt: `Jsi zkušený Windows administrátor. Přikládám export chyb z protokolu Aplikace (XML) za posledních 30 dní. 1) Urči TOP 3 nejčastěji chybující programy/zdroje a počty jejich chyb. 2) U nejčastější chyby stručně vysvětli pravděpodobnou příčinu. 3) Navrhni 2 konkrétní kroky, jak problém opravit. Odpověz stručně v bodech česky.`',
        },
        {
          id: 't4-s5',
          text: '⚠️ Bezpečnostní pravidlo do praxe: Protokol Aplikace na školním PC je pro cvičení v pořádku, ale citlivé firemní logy (zejména protokol Zabezpečení s IP adresami a účty) se do veřejných AI nikdy neposílají bez anonymizace!',
        },
      ],
      questions: [
        {
          id: 'q4-app-ai',
          type: 'textarea',
          label: 'Podle výsledku AI analýzy zapište TOP 3 nejčastěji chybující programy, příčinu nejčastější chyby a navrhované řešení:',
          placeholder:
            'TOP 3 chybující aplikace (včetně počtu): ...\nPravděpodobná příčina nejčastější chyby: ...\nNavrhovaná oprava: ...',
        },
      ],
    },
    {
      id: 'task-5-logon-4624',
      number: '5',
      title: 'Najdi své vlastní přihlášení (Úspěšné přihlášení & Typ přihlášení)',
      subtitle: 'První práce s bezpečnostním auditem v protokolu Zabezpečení',
      steps: [
        {
          id: 't5-s1',
          text: 'V levém stromu otevřete `Protokoly systému Windows` ➔ `Zabezpečení`.',
        },
        {
          id: 't5-s2',
          text: 'Najděte si správné Event ID pro úspěšné přihlášení uživatele. V panelu `Akce` klikněte na `Filtrovat aktuální protokol…`, v horním poli `Přihlášeno` zvolte `Poslední hodina` a toto ID zadejte do filtru.',
        },
        {
          id: 't5-s3',
          text: 'Vysvětlení — **Typ přihlášení (Logon Type)** říká, *jak* se uživatel přihlásil: `2` = fyzicky u klávesnice, `3` = přes síť (sdílená složka), `5` = služba na pozadí (systémový šum), `7` = odemčení obrazovky, `10` = vzdálená plocha (RDP).',
        },
        {
          id: 't5-s4',
          text: 'Najděte své vlastní dnešní přihlášení (hledejte `Typ přihlášení: 2`, případně `7` nebo `11` a svůj název účtu — ignorujte systémové účty jako `SYSTEM` nebo `Typ 5`).',
        },
      ],
      questions: [
        {
          id: 'q5-logon',
          type: 'textarea',
          label: 'Zapište použité Event ID, svůj název účtu, přesný čas přihlášení a číslo Typu přihlášení (a co toto číslo znamená):',
          placeholder: 'Event ID: ...\nNázev účtu: ...\nČas: ...\nTyp přihlášení (číslo a význam): ...',
        },
      ],
    },
    {
      id: 'task-6-failed-4625',
      number: '6',
      title: 'Experiment: Vyvolej vlastní stopu neúspěšného přihlášení',
      subtitle: 'Reálný test přes přihlašovací obrazovku Windows (GUI)',
      steps: [
        {
          id: 't6-s1',
          text: 'Odhlaste se ze systému Windows (`Start ➔ Profil ➔ Odhlásit se`), případně zamkněte obrazovku (`Win + L`).',
        },
        {
          id: 't6-s2',
          text: 'Na přihlašovací obrazovce schválně zadejte **2× špatné heslo** a až na třetí pokus se přihlaste správným heslem.',
        },
        {
          id: 't6-s3',
          text: 'Otevřete `Prohlížeč událostí ➔ Protokoly systému Windows ➔ Zabezpečení`, v panelu `Akce` klikněte na `Aktualizovat` (`F5`) a vyfiltrujte správné Event ID pro neúspěšné přihlášení.',
        },
      ],
      questions: [
        {
          id: 'q6-failed',
          type: 'textarea',
          label: 'Zapište Event ID neúspěšného přihlášení, přesné časy obou pokusů, cílový účet, Typ přihlášení a důvod selhání ze záložky Obecné:',
          placeholder: 'Event ID: ...\nČasy pokusů: ...\nCílový účet: ...\nTyp přihlášení: ...\nDůvod selhání: ...',
        },
      ],
    },
    {
      id: 'task-7-admin-4672',
      number: '7',
      title: 'Kdo získal administrátorská práva?',
      subtitle: 'Sledování přihlášení se zvláštními oprávněními',
      steps: [
        {
          id: 't7-s1',
          text: 'Zjistěte Event ID pro přidělení zvláštních (administrátorských) oprávnění při přihlášení a vyfiltrujte ho v protokolu `Zabezpečení`.',
        },
        {
          id: 't7-s2',
          text: 'Prohlédněte si několik nejnovějších záznamů a zjistěte, které uživatelské účty se v nich objevují.',
        },
      ],
      questions: [
        {
          id: 'q7-admin',
          type: 'textarea',
          label: 'Jaké Event ID jsi použil(a), které účty se objevily a proč správce vedle běžných přihlášení hlídá právě i tuto událost?',
          placeholder: 'Event ID: ...\nNalezené účty: ...\nProč je tato událost důležitá: ...',
        },
      ],
    },
    {
      id: 'task-8-custom-view',
      number: '8',
      title: 'Vytvoř vlastní bezpečnostní hlídku (Vlastní zobrazení)',
      subtitle: 'Trvalý uložený filtr pro nejrizikovější bezpečnostní události',
      steps: [
        {
          id: 't8-s1',
          text: 'V pravém panelu `Akce` klikněte na `Vytvořit vlastní zobrazení…`.',
        },
        {
          id: 't8-s2',
          text: 'V poli `Protokoly událostí` zaškrtněte `Protokoly systému Windows ➔ Zabezpečení` a do pole `<Všechna ID událostí>` napište (oddělené čárkou) tři klíčová Event ID: **neúspěšné přihlášení**, **vytvoření nového uživatelského účtu** a **smazání bezpečnostního protokolu**.',
        },
        {
          id: 't8-s3',
          text: 'Potvrďte `OK` a uložte pohled pod názvem `Bezpecnostni_hlidka`. Podívejte se na něj v levém stromu pod uzlem `Vlastní zobrazení`.',
        },
      ],
      questions: [
        {
          id: 'q8-custom-view',
          type: 'textarea',
          label: 'Která 3 Event ID jsi do hlídky zadal(a), kolik událostí zobrazila a jakou výhodu má uložené Vlastní zobrazení oproti jednorázovému filtru?',
          placeholder: 'Zadaná 3 Event ID: ...\nPočet zobrazených událostí: ...\nVýhoda Vlastního zobrazení: ...',
        },
      ],
    },
    {
      id: 'task-9-task-scheduler',
      number: '9',
      title: 'Automatický hlídač: Skript hlidac.bat + Plánovač úloh',
      subtitle: 'Reálná automatická reakce na neúspěšné přihlášení',
      steps: [
        {
          id: 't9-s1',
          text: 'Vytvořte složku `C:\\Skripty` a v Poznámkovém bloku v ní uložte soubor `C:\\Skripty\\hlidac.bat` (pozor na příponu `.bat`, ne `.bat.txt`!) s tímto obsahem:\n`@echo off`\n`echo [%DATE% %TIME%] POZOR: Neuspesne prihlaseni >> C:\\Skripty\\poplach.txt`\n`msg * "POZOR: Zaznamenano neuspesne prihlaseni!"`',
        },
        {
          id: 't9-s2',
          text: 'V Prohlížeči událostí v protokolu `Zabezpečení` klikněte pravým tlačítkem na svou událost neúspěšného přihlášení (z Úlohy 6) a zvolte `Připojit úlohu k této události…`.',
        },
        {
          id: 't9-s3',
          text: 'V průvodci pojmenujte úlohu `Hlidac_Chybne_Heslo`, zkontrolujte předvyplněný protokol (`Zabezpečení`) i správné Event ID, jako akci vyberte `Spustit program`, vyberte `C:\\Skripty\\hlidac.bat` a průvodce dokončete.',
        },
        {
          id: 't9-s4',
          text: 'Otestujte hlídače naživo: zamkněte obrazovku (`Win + L`), zadejte **1× špatné heslo** a pak se přihlaste správným heslem. Otevřete soubor `C:\\Skripty\\poplach.txt` a zkontrolujte zapsaný záznam (a zda vyskočilo varovné okno).',
        },
        {
          id: 't9-s5',
          text: 'Otevřete `Plánovač úloh` (`Win + R ➔ taskschd.msc`), najděte úlohu ve složce `Knihovna plánovače úloh ➔ Události prohlížeče událostí` a po vyzkoušení ji pravým tlačítkem odstraňte, ať po sobě necháte PC čisté.',
        },
      ],
      questions: [
        {
          id: 'q9-scheduler',
          type: 'textarea',
          label: 'Zkopírujte vygenerovaný řádek ze souboru C:\\Skripty\\poplach.txt, napište složku v Plánovači úloh a popište, jak by podobný hlídač využil správce ve firmě:',
          placeholder:
            'Zapsaný řádek z poplach.txt: ...\nSložka v Plánovači úloh: ...\nVyužití ve firmě: ...',
        },
      ],
    },
  ],
};
