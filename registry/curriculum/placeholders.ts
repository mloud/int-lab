export interface LessonPlaceholderMeta {
  /** Štítek hardwaru / platformy zobrazený v hlavičce připravené lekce */
  hardware: string;
  /** Volitelný delší podtitul (jinak se použije description ze SSOT kurikula) */
  subtitle?: string;
}

/**
 * Doplňková metadata pro chystané lekce Robotiky 1 a Robotiky 2 (LessonPlaceholderShell).
 * Názvy, předměty a nadřazené kapitoly se berou automaticky z registry/curriculum/schools/divisions/ssGrades3to4.ts.
 * Jakmile lekce dostane plný obsah (vlastní page.tsx + odstranění inPreparation: true), stačí záznam zde smazat.
 */
export const LESSON_PLACEHOLDER_META: Record<string, LessonPlaceholderMeta> = {
  // Robotika 1 – IoT
  '/specializovana/robotika-3/iot/gpio': {
    hardware: 'micro:bit v2',
  },
  '/specializovana/robotika-3/iot/senzory': {
    hardware: 'micro:bit v2 + IoT sada',
    subtitle: 'Vzorkování teploty, světla a čidel IoT sady přes ADC',
  },
  '/specializovana/robotika-3/iot/oled': {
    hardware: 'OLED SSD1306 (I2C) + Relé',
  },
  '/specializovana/robotika-3/iot/web': {
    hardware: 'micro:bit v2 + Web Dashboard',
  },

  // Robotika 1 – Cutebot
  '/specializovana/robotika-3/cutebot/motory': {
    hardware: 'Elecfreaks Cutebot',
  },
  '/specializovana/robotika-3/cutebot/ultrazvuk': {
    hardware: 'Cutebot + Sonar',
    subtitle: 'Bezkontaktní měření vzdálenosti a reakce na překážku v Pythonu',
  },
  '/specializovana/robotika-3/cutebot/cara': {
    hardware: 'Cutebot IR senzory',
    subtitle: 'Infračervené podvozkové senzory a spolehlivá jízda po černé čáře',
  },
  '/specializovana/robotika-3/cutebot/bludiste': {
    hardware: 'Cutebot (Sonar + IR)',
    subtitle: 'Kombinace senzorů a řešení překážkových drah a bludiště',
  },

  // Robotika 1 – VEX AIM
  '/specializovana/robotika-3/vex-aim/kinematika': {
    hardware: 'VEX AIM Coding Robot',
    subtitle: '3-motorový holonomní pohon a všesměrový pohyb bez otáčení šasi',
  },
  '/specializovana/robotika-3/vex-aim/kamera': {
    hardware: 'VEX AIM (AI Vision Sensor)',
    subtitle: 'Orientace v aréně podle pozičních značek na mantinelech v Pythonu',
  },
  '/specializovana/robotika-3/vex-aim/objekty': {
    hardware: 'VEX AIM (Elektromagnet)',
  },
  '/specializovana/robotika-3/vex-aim/kicker': {
    hardware: 'VEX AIM Kicker Mechanism',
    subtitle: 'Mechanické uvolnění a odkopnutí herního předmětu do cílové zóny',
  },
  '/specializovana/robotika-3/vex-aim/arena': {
    hardware: 'VEX AIM Aréna',
    subtitle: 'Komplexní mise v aréně: vyhledání, sebrání a odvoz puků a sudů',
  },

  // Robotika 2 – VEX IQ
  '/specializovana/robotika-4/vex-iq/motory': {
    hardware: 'VEX IQ Brain & Smart Motory',
    subtitle: 'Přesný pohyb, otáčky a snímání polohy v úhlech v prostředí VEXcode Python',
  },
  '/specializovana/robotika-4/vex-iq/senzory': {
    hardware: 'VEX IQ Distance & Optical Sensor',
  },
  '/specializovana/robotika-4/vex-iq/chapadlo': {
    hardware: 'VEX IQ Clawbot Kit',
    subtitle: 'Stavba ramen a kleští Clawbot pro bezpečný úchop a zdvih předmětů',
  },
  '/specializovana/robotika-4/vex-iq/manipulace': {
    hardware: 'VEX IQ s manipulátorem',
    subtitle: 'Přesun břemen v prostoru a třídění podle barvy a velikosti',
  },

  // Robotika 2 – KUKA
  '/specializovana/robotika-4/kuka/bezpecnost': {
    hardware: 'Průmyslová buňka KUKA',
    subtitle: 'Pravidla bezpečnosti, ochranné zóny, souhlasný spínač a zastavení ramene',
  },
  '/specializovana/robotika-4/kuka/smartpad': {
    hardware: 'KUKA smartPAD',
    subtitle: 'Ruční pojezd jednotlivými rotačními osami ramene a ovládání rychlosti',
  },
  '/specializovana/robotika-4/kuka/souradnice': {
    hardware: 'KUKA 6-osé rameno',
    subtitle: 'Pohyb v prostoru X, Y, Z, bázový systém WORLD a nástrojový bod TOOL',
  },
  '/specializovana/robotika-4/kuka/teachin': {
    hardware: 'KUKA KRL / smartPAD',
    subtitle: 'Záznam prostorových pozic, pohyb bod-bod (PTP) a lineární pohyb (LIN)',
  },
  '/specializovana/robotika-4/kuka/pickplace': {
    hardware: 'KUKA buňka s chapadlem',
    subtitle: 'Samostatné zvládnutí manipulace, uchopení součástky a uložení na paletku',
  },

  // Robotika 2 – Projekt
  '/specializovana/robotika-4/projekt/zadani': {
    hardware: 'Volitelná platforma (VEX / KUKA / IoT)',
    subtitle: 'Volba technologické platformy, specifikace požadavků a plán milníků',
  },
  '/specializovana/robotika-4/projekt/vyvoj': {
    hardware: 'Python 3 / VEXcode / MicroPython',
    subtitle: 'Tvorba a optimalizace řídicího softwaru, algoritmů a stavového automatu',
  },
  '/specializovana/robotika-4/projekt/testovani': {
    hardware: 'Kompletní robotický systém',
    subtitle: 'Zátěžové testování systému v reálných podmínkách a odstranění chyb',
  },
  '/specializovana/robotika-4/projekt/obhajoba': {
    hardware: 'Demonstrační pracoviště',
    subtitle: 'Zpracování uživatelské příručky, živá demonstrace funkce a ústní obhajoba',
  },
};
