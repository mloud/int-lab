export interface EventIdEntry {
  id: string;
  name: string;
  meaning: string;
  isKey?: boolean;
}

export const SECURITY_EVENT_IDS: EventIdEntry[] = [
  {
    id: '4624',
    name: 'Úspěšné přihlášení',
    meaning: 'Někdo se úspěšně přihlásil (v detailu vidíme účet, IP a Typ přihlášení).',
    isKey: true,
  },
  {
    id: '4625',
    name: 'Neúspěšné přihlášení',
    meaning: 'Špatné heslo nebo neznámý účet. Série v krátkém čase = brute-force útok.',
    isKey: true,
  },
  {
    id: '4634',
    name: 'Odhlášení účtu',
    meaning: 'Ukončení relace uživatele (určí, jak dlouho byl účet přihlášen).',
  },
  {
    id: '4672',
    name: 'Zvláštní (admin) práva',
    meaning: 'Přihlásil se účet s administrátorskými oprávněními.',
  },
  {
    id: '4720',
    name: 'Vytvoření nového účtu',
    meaning: 'V systému vznikl nový uživatel (útočník si často založí tajný účet).',
  },
  {
    id: '4732',
    name: 'Přidání účtu do lokální skupiny',
    meaning: 'Účet byl přidán do lokální skupiny — kritické zejména u skupiny Administrators (eskalace práv).',
  },
  {
    id: '4722 / 4726',
    name: 'Povolení / Smazání účtu',
    meaning: 'Aktivace zakázaného účtu (např. Administrator) nebo odstranění účtu.',
  },
  {
    id: '4740',
    name: 'Uzamčení účtu',
    meaning: 'Účet se automaticky zamkl po sérii chybných pokusů (4625).',
  },
  {
    id: '1102',
    name: 'Smazání protokolu Zabezpečení',
    meaning: 'Kritický poplach! Někdo vymazal bezpečnostní log (zametání stop).',
    isKey: true,
  },
];

export const SYSTEM_EVENT_IDS: EventIdEntry[] = [
  {
    id: '12',
    name: 'Spuštění operačního systému (Kernel-General)',
    meaning: 'Přesný záznam startu jádra Windows (funguje spolehlivě i při Rychlém spuštění).',
    isKey: true,
  },
  {
    id: '1074',
    name: 'Vypnutí / restart systému (User32)',
    meaning: 'Přesně zaznamená, který uživatel nebo proces (např. aktualizace) vypnul či restartoval PC a proč.',
  },
  {
    id: '6005',
    name: 'Start služby Event Log',
    meaning: 'Spuštění samotné služby protokolování událostí po startu systému.',
  },
  {
    id: '6006',
    name: 'Řádné vypnutí Event Logu',
    meaning: 'Počítač byl čistě a standardně vypnut.',
  },
  {
    id: '6008',
    name: 'Neočekávané vypnutí',
    meaning: 'Předchozí vypnutí nebylo řádné (výpadek proudu, zamrznutí, tvrdý reset).',
  },
  {
    id: '41',
    name: 'Kernel-Power (Kritická)',
    meaning: 'Systém se restartoval bez čistého vypnutí (BSOD, zdroj, přehřátí).',
  },
  {
    id: '7045',
    name: 'Instalace nové služby',
    meaning: 'V systému přibyla nová služba na pozadí (často způsob persistence malwaru po restartu).',
    isKey: true,
  },
  {
    id: '104',
    name: 'Smazání protokolu Systém',
    meaning: 'Obdoba 1102 pro protokoly Systém a Aplikace.',
  },
];

export const APPLICATION_EVENT_IDS: EventIdEntry[] = [
  {
    id: '1000',
    name: 'Chyba aplikace (Application Error)',
    meaning: 'Konkrétní program (.exe) spadl — v detailu najdeme soubor i chybový modul.',
  },
  {
    id: '1002',
    name: 'Zamrznutí aplikace (Application Hang)',
    meaning: 'Program přestal odpovídat a musel být ukončen.',
  },
];
