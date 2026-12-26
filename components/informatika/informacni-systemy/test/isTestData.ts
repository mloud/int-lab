import { DEFAULT_TEACHER_PIN_HASH } from '@/lib/crypto';

export type CopiesPerPage = 1 | 2 | 3 | 4;

export interface IsTestQuestion {
  number: number;
  text: string;
  points: number;
  /** Počet tečkovaných řádků pro odpověď při 1× / 2× / 3× / 4× na A4 */
  lines: Record<CopiesPerPage, number>;
  /** Volitelné předkreslené bloky (entity) bez spojnic — rozloží se do mřížky 2×2 */
  diagramBlocks?: [string, string, string, string];
  solution: string[];
}

export const IS_TEST_META = {
  id: 'inf7-is-short-test',
  title: 'Krátký test: Informační systémy',
  subtitle: 'Informatika 7 / Sekunda • 15 minut',
  totalPoints: 16,
  /** SHA-256 hash učitelského PINu (bez hesla v otevřeném textu) */
  teacherPinHash: DEFAULT_TEACHER_PIN_HASH,
};

export const IS_TEST_QUESTIONS: IsTestQuestion[] = [
  {
    number: 1,
    text: 'Co je informační systém?',
    points: 2,
    lines: { 1: 4, 2: 2, 3: 1, 4: 1 },
    solution: [
      'Počítačový systém / program, který shromažďuje, bezpečně ukládá, zpracovává a zobrazuje informace (data), aby usnadnil práci či rozhodování. (1 b. systém/program + 1 b. práce s daty).',
    ],
  },
  {
    number: 2,
    text: 'Uveď 3 příklady informačních systémů.',
    points: 3,
    lines: { 1: 3, 2: 2, 3: 1, 4: 1 },
    solution: [
      'Libovolné 3 správné příklady (1 b. za každý): např. školní žákovská (Bakaláři / Edookit), školní jídelna, e-shop (Alza, Rohlik), internetové bankovnictví, systém knihovny, rezervační systém kina, nemocniční systém, Netflix/Spotify apod.',
    ],
  },
  {
    number: 3,
    text: 'Proč informační systém potřebuje uživatelský účet?',
    points: 2,
    lines: { 1: 4, 2: 2, 3: 1, 4: 1 },
    solution: [
      'Aby systém rozpoznal konkrétního člověka (zobrazil mu jeho vlastní data/profil), rozlišil jeho přístupová práva (role) a ochránil data před cizími lidmi.',
    ],
  },
  {
    number: 4,
    text: 'Vyjmenuj alespoň 3 uživatelské role v IS knihovny a ke každé krátce napiš, co v systému smí dělat.',
    points: 6,
    lines: { 1: 6, 2: 3, 3: 2, 4: 2 },
    solution: [
      'Návštěvník (nepřihlášený) – smí pouze prohlížet veřejný katalog knih, nic nemění.',
      'Čtenář – smí si rezervovat knihy, sledovat a prodlužovat své vlastní výpůjčky.',
      'Knihovník – zapisuje půjčení a vrácení knih, přidává nové knihy, spravuje čtenáře a pokuty.',
      'Administrátor (správce) – zakládá účty zaměstnanců, nastavuje oprávnění, stará se o chod a zálohy systému.',
      '(Hodnocení: 1 b. za každou smysluplnou roli + 1 b. za správný popis jejích oprávnění, max. 6 b.)',
    ],
  },
  {
    number: 5,
    text: 'Hudební aplikace (např. Spotify): Propoj šipkami rámečky, které k sobě patří, a na každou šipku napiš sloveso, jak spolu souvisí.',
    points: 3,
    lines: { 1: 0, 2: 0, 3: 0, 4: 0 },
    // Rozložení 2×2 (Uživatel vlevo nahoře, Zpěvák vpravo nahoře, Playlist vlevo dole, Skladba vpravo dole) -> šipky se nekříží!
    diagramBlocks: ['Uživatel', 'Zpěvák', 'Playlist', 'Skladba'],
    solution: [
      'Uživatel ── vytváří / spravuje ──▶ Playlist',
      'Playlist ── obsahuje ──▶ Skladba',
      'Zpěvák ── nazpíval / vytvořil ──▶ Skladba (příp. opačně: Skladba ── patří ──▶ Zpěvák)',
      '(Hodnocení: 1 b. za každou správnou šipku včetně vhodného slovesa, max. 3 b.; uznat lze i logickou doplňkovou vazbu Uživatel ── poslouchá ──▶ Skladba.)',
    ],
  },
];

export const IS_TEST_GRADING_SCALE = [
  { grade: '1', range: '16–14 bodů' },
  { grade: '2', range: '13–11 bodů' },
  { grade: '3', range: '10–8 bodů' },
  { grade: '4', range: '7–5 bodů' },
  { grade: '5', range: '4–0 bodů' },
];
