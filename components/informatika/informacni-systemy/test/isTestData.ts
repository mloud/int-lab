export type CopiesPerPage = 1 | 2 | 3 | 4;

export interface IsTestQuestion {
  number: number;
  text: string;
  points: number;
  /** Počet tečkovaných řádků pro odpověď při 1× / 2× / 3× / 4× na A4 */
  lines: Record<CopiesPerPage, number>;
  solution: string[];
}

export const IS_TEST_META = {
  id: 'inf7-is-short-test',
  title: 'Krátký test: Informační systémy',
  subtitle: 'Informatika 7 / Sekunda • 10–15 minut',
  totalPoints: 13,
  /** Heslo učitele (case-insensitive, porovnává se UPPERCASE přes SHA-256) */
  teacherPin: 'OS2026',
};

export const IS_TEST_QUESTIONS: IsTestQuestion[] = [
  {
    number: 1,
    text: 'Co je informační systém?',
    points: 2,
    lines: { 1: 4, 2: 2, 3: 2, 4: 1 },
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
    lines: { 1: 4, 2: 2, 3: 2, 4: 1 },
    solution: [
      'Aby systém rozpoznal konkrétního člověka (zobrazil mu jeho vlastní data/profil), rozlišil jeho přístupová práva (role) a ochránil data před cizími lidmi.',
    ],
  },
  {
    number: 4,
    text: 'Vyjmenuj alespoň 3 uživatelské role v IS knihovny a ke každé krátce napiš, co v systému smí dělat.',
    points: 6,
    lines: { 1: 7, 2: 4, 3: 3, 4: 2 },
    solution: [
      'Návštěvník (nepřihlášený) – smí pouze prohlížet veřejný katalog knih, nic nemění.',
      'Čtenář – smí si rezervovat knihy, sledovat a prodlužovat své vlastní výpůjčky.',
      'Knihovník – zapisuje půjčení a vrácení knih, přidává nové knihy, spravuje čtenáře a pokuty.',
      'Administrátor (správce) – zakládá účty zaměstnanců, nastavuje oprávnění, stará se o chod a zálohy systému.',
      '(Hodnocení: 1 b. za každou smysluplnou roli + 1 b. za správný popis jejích oprávnění, max. 6 b.)',
    ],
  },
];

export const IS_TEST_GRADING_SCALE = [
  { grade: '1', range: '13–12 bodů' },
  { grade: '2', range: '11–9 bodů' },
  { grade: '3', range: '8–6 bodů' },
  { grade: '4', range: '5–4 body' },
  { grade: '5', range: '3–0 bodů' },
];
