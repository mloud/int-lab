export type SimDirection = 'priprava' | 'odchozi' | 'server' | 'prichozi-ok' | 'prichozi-blok';

export interface StateTableEntry {
  client: string;
  server: string;
  protocol: string;
  status: 'ceka' | 'shoda' | 'nenalezeno';
  statusLabel: string;
}

export interface HttpsSimStep {
  id: number;
  shortTitle: string;
  title: string;
  direction: SimDirection;
  badgeText: string;
  packet?: {
    src: string;
    dst: string;
    protocol: string;
    note: string;
  };
  stateEntry: StateTableEntry | null;
  firewallNote: string;
  explanation: string;
}

export const HTTPS_SIM_STEPS: HttpsSimStep[] = [
  {
    id: 1,
    shortTitle: 'Dočasný port',
    title: '1. Prohlížeč dostane dočasný port',
    direction: 'priprava',
    badgeText: 'Příprava na klientovi',
    packet: {
      src: '192.168.1.25:54321',
      dst: '77.75.79.222:443',
      protocol: 'TCP (HTTPS)',
      note: 'Požadavek na načtení webu seznam.cz',
    },
    stateEntry: null,
    firewallNote: 'Stavová tabulka je prázdná — žádný paket zatím neodešel.',
    explanation:
      'Otevřeš v prohlížeči web https://seznam.cz. Operační systém přidělí prohlížeči náhodný dočasný port (:54321), aby věděl, kterému oknu má později doručit odpověď.',
  },
  {
    id: 2,
    shortTitle: 'Odchozí paket',
    title: '2. Odchozí paket projde a firewall si ho zapamatuje',
    direction: 'odchozi',
    badgeText: 'Odchozí (Outbound) — POVOLENO',
    packet: {
      src: '192.168.1.25:54321',
      dst: '77.75.79.222:443',
      protocol: 'TCP (HTTPS)',
      note: 'Paket odchází ven ze sítě klienta',
    },
    stateEntry: {
      client: '192.168.1.25:54321',
      server: '77.75.79.222:443',
      protocol: 'TCP',
      status: 'ceka',
      statusLabel: 'Zapsáno — čekám odpověď',
    },
    firewallNote: 'Odchozí provoz je výchozím nastavením povolen. Stavový firewall si spojení uloží do paměti.',
    explanation:
      'Paket míří ven přes koncový firewall. Protože je odchozí provoz povolený, firewall ho pustí a zároveň si zapíše záznam do stavové tabulky (odkud a kam spojení vede).',
  },
  {
    id: 3,
    shortTitle: 'Server :443',
    title: '3. Server přijme dotaz na portu :443 a chystá odpověď',
    direction: 'server',
    badgeText: 'Zpracování na serveru',
    packet: {
      src: '77.75.79.222:443',
      dst: '192.168.1.25:54321',
      protocol: 'TCP (HTTPS)',
      note: 'Server prohodí zdroj a cíl a posílá web zpět',
    },
    stateEntry: {
      client: '192.168.1.25:54321',
      server: '77.75.79.222:443',
      protocol: 'TCP',
      status: 'ceka',
      statusLabel: 'Stále v paměti firewallu',
    },
    firewallNote: 'Firewall na tvém notebooku drží záznam otevřený a čeká na návrat odpovědi.',
    explanation:
      'Webový server poslouchá na známém portu :443 (HTTPS). Připraví zašifrovanou stránku a adresuje ji zpět na tvou IP adresu a tvůj dočasný port :54321.',
  },
  {
    id: 4,
    shortTitle: 'Odpověď zpět',
    title: '4. Stavový firewall pustí odpověď dovnitř',
    direction: 'prichozi-ok',
    badgeText: 'Příchozí odpověď — POVOLENO (stavově)',
    packet: {
      src: '77.75.79.222:443',
      dst: '192.168.1.25:54321',
      protocol: 'TCP (HTTPS)',
      note: 'Návratová data doručena prohlížeči na port :54321',
    },
    stateEntry: {
      client: '192.168.1.25:54321',
      server: '77.75.79.222:443',
      protocol: 'TCP',
      status: 'shoda',
      statusLabel: '✓ Shoda — odpověď povolena',
    },
    firewallNote: 'Příchozí provoz je jinak blokován, ale firewall našel shodu ve stavové tabulce — proto odpověď pustí!',
    explanation:
      'Odpověď ze serveru dorazí k tvému firewallu. Ten v paměti pozná, že sis stránku sám vyžádal, paket pustí dovnitř a OS ho podle dočasného portu :54321 předá přímo prohlížeči.',
  },
  {
    id: 5,
    shortTitle: 'Cizí paket',
    title: '5. Nevyžádaný paket zvenčí firewall zablokuje',
    direction: 'prichozi-blok',
    badgeText: 'Příchozí (Inbound) — BLOKOVÁNO',
    packet: {
      src: '185.12.44.9:60412',
      dst: '192.168.1.25:3389',
      protocol: 'TCP (RDP)',
      note: 'Nevyžádaný pokus o připojení k Vzdálené ploše',
    },
    stateEntry: {
      client: '192.168.1.25:54321',
      server: '77.75.79.222:443',
      protocol: 'TCP',
      status: 'nenalezeno',
      statusLabel: '✕ Žádná shoda pro 185.12.44.9 / :3389',
    },
    firewallNote: 'Cizí paket neodpovídá žádnému tvému odchozímu spojení — firewall ho okamžitě zahodí.',
    explanation:
      'Když zkusí přijít cizí nevyžádaný paket (např. na port :3389), firewall pro něj ve stavové tabulce nenajde žádný záznam a okamžitě ho zablokuje.',
  },
];
