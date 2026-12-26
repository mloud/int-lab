import { GradeConfig } from '../../types';
import {
  OSS3_LINUX_SPRAVA,
  OSS3_LINUX_SLUZBY,
  OSS3_GIT,
  OSS3_CYBER,
  OSS3_TEAM,
  outlineToChapter
} from '../../outlines';

export const SS_GRADES_3_TO_4: GradeConfig[] = [
  {
    grade: 3,
    gradeLabel: '3. Ročník',
    pillColor: 'bg-emerald-600',
    subjects: [
      {
        id: 'ops3',
        title: 'Operační systémy 3',
        tag: 'ops3',
        description: 'Linux a jeho správa, verzování v Gitu, kyberbezpečnost a týmová spolupráce.',
        icon: 'Terminal',
        gradient: 'from-slate-700 to-slate-900',
        route: '/specializovana/operacni-systemy-3',
        chapters: [
          outlineToChapter(OSS3_LINUX_SPRAVA),
          outlineToChapter(OSS3_LINUX_SLUZBY),
          outlineToChapter(OSS3_GIT),
          outlineToChapter(OSS3_CYBER),
          outlineToChapter(OSS3_TEAM)
        ]
      },
      {
        id: 'rob3',
        title: 'Robotika 1',
        tag: 'rob3',
        description: 'Mikrokontroléry, internet věcí (IoT), mobilní robotika Cutebot a autonomní aréna VEX AIM v Pythonu.',
        icon: 'Bot',
        gradient: 'from-emerald-600 to-teal-700',
        route: '/specializovana/robotika-3',
        chapters: [
          {
            id: 'rob3-iot',
            title: 'Mikrokontroléry a internet věcí (IoT)',
            description: 'micro:bit v2, GPIO piny, senzory prostředí, OLED displej a přenos dat na web.',
            tag: 'iot',
            icon: 'Cpu',
            gradient: 'from-emerald-600 to-teal-700',
            route: '/specializovana/robotika-3/iot',
            hasSubchapters: true,
            subchapters: [
              { id: 'rob3-iot-gpio', title: 'GPIO a digitální signály', description: 'Ovládání pinů, čtení tlačítek a logické úrovně v Pythonu', tag: 'gp', icon: 'Cpu', gradient: 'from-emerald-600 to-teal-700', route: '/specializovana/robotika-3/iot/gpio', inPreparation: true },
              { id: 'rob3-iot-senzor', title: 'Senzory prostředí a analogový vstup', description: 'Vzorkování teploty, světla a čidel IoT sady', tag: 'snz', icon: 'Activity', gradient: 'from-emerald-600 to-teal-700', route: '/specializovana/robotika-3/iot/senzory', inPreparation: true },
              { id: 'rob3-iot-oled', title: 'OLED displej a stavové hlášení', description: 'Zobrazení naměřených dat na displeji SSD1306 a řízení relé', tag: 'oled', icon: 'Monitor', gradient: 'from-emerald-600 to-teal-700', route: '/specializovana/robotika-3/iot/oled', inPreparation: true },
              { id: 'rob3-iot-web', title: 'Přenos telemetrie na web', description: 'Odesílání naměřených hodnot do sítě a webová vizualizace', tag: 'web', icon: 'Radio', gradient: 'from-emerald-600 to-teal-700', route: '/specializovana/robotika-3/iot/web', inPreparation: true }
            ]
          },
          {
            id: 'rob3-cutebot',
            title: 'Autonomní podvozek Cutebot',
            description: 'DC motory, bezpečné zastavení ultrazvukem, sledování čáry a řešení překážek.',
            tag: 'cut',
            icon: 'Bot',
            gradient: 'from-teal-600 to-cyan-700',
            route: '/specializovana/robotika-3/cutebot',
            hasSubchapters: true,
            subchapters: [
              { id: 'rob3-cut-motory', title: 'Řízení motorů a pohyb', description: 'Plynulá regulace rychlosti, zatáčení a manévry v Pythonu', tag: 'mot', icon: 'Cog', gradient: 'from-teal-600 to-cyan-700', route: '/specializovana/robotika-3/cutebot/motory', inPreparation: true },
              { id: 'rob3-cut-sonar', title: 'Ultrazvuk a bezpečné brzdění', description: 'Bezkontaktní měření vzdálenosti a reakce na překážku', tag: 'us', icon: 'Radio', gradient: 'from-teal-600 to-cyan-700', route: '/specializovana/robotika-3/cutebot/ultrazvuk', inPreparation: true },
              { id: 'rob3-cut-cara', title: 'Sledování vodicí linie', description: 'Infračervené podvozkové senzory a jízda po černé čáře', tag: 'line', icon: 'Activity', gradient: 'from-teal-600 to-cyan-700', route: '/specializovana/robotika-3/cutebot/cara', inPreparation: true },
              { id: 'rob3-cut-bludiste', title: 'Autonomní navigace v prostoru', description: 'Kombinace senzorů a řešení překážkových drah', tag: 'nav', icon: 'Compass', gradient: 'from-teal-600 to-cyan-700', route: '/specializovana/robotika-3/cutebot/bludiste', inPreparation: true }
            ]
          },
          {
            id: 'rob3-aim',
            title: 'Autonomní aréna VEX AIM',
            description: 'Všesměrová Omni kola, AI Vision kamera, AprilTags, magnet a herní strategie na čas.',
            tag: 'aim',
            icon: 'Compass',
            gradient: 'from-cyan-600 to-blue-700',
            route: '/specializovana/robotika-3/vex-aim',
            hasSubchapters: true,
            subchapters: [
              { id: 'rob3-aim-kinematika', title: 'Kinematika podvozku a Omni kola', description: '3-motorový holonomní pohon a všesměrový pohyb bez otáčení', tag: 'omni', icon: 'Compass', gradient: 'from-cyan-600 to-blue-700', route: '/specializovana/robotika-3/vex-aim/kinematika', inPreparation: true },
              { id: 'rob3-aim-kamera', title: 'AI Vision kamera a AprilTags', description: 'Orientace v aréně podle pozičních značek na mantinelech', tag: 'tag', icon: 'ScanFace', gradient: 'from-cyan-600 to-blue-700', route: '/specializovana/robotika-3/vex-aim/kamera', inPreparation: true },
              { id: 'rob3-aim-objekty', title: 'Detekce herních sudů a magnet', description: 'Barevné podpisy a záchyt herního objektu integrovaným magnetem', tag: 'mag', icon: 'Palette', gradient: 'from-cyan-600 to-blue-700', route: '/specializovana/robotika-3/vex-aim/objekty', inPreparation: true },
              { id: 'rob3-aim-kicker', title: 'Mechanický vykopávač (Kicker)', description: 'Mechanické uvolnění a odkopnutí předmětu do cílové zóny', tag: 'kck', icon: 'Cog', gradient: 'from-cyan-600 to-blue-700', route: '/specializovana/robotika-3/vex-aim/kicker', inPreparation: true },
              { id: 'rob3-aim-arena', title: 'Autonomní herní strategie na čas', description: 'Komplexní mise v aréně: vyhledání, sebrání a odvoz puků', tag: 'arn', icon: 'Bot', gradient: 'from-cyan-600 to-blue-700', route: '/specializovana/robotika-3/vex-aim/arena', inPreparation: true }
            ]
          }
        ]
      },
      {
        id: 'prg3',
        title: 'Programování a hry 3',
        tag: 'prg3',
        description: '3D vývoj ve virtuálním prostředí v Unity a síťové klient–server aplikace v Pythonu s databází.',
        icon: 'Code',
        gradient: 'from-violet-600 to-indigo-600',
        route: '/specializovana/programovani-3',
        chapters: [
          {
            id: 'prg3-unity-uvod',
            title: '3D prostředí a scény v Unity',
            description: 'Tvorba 3D prostředí, transformace, materiály, osvětlení a kamera.',
            tag: 'u3d',
            icon: 'Box',
            gradient: 'from-violet-600 to-purple-600',
            route: '/specializovana/programovani-3/unity-uvod',
            hasSubchapters: false,
            inPreparation: true,
            unavailable: true
          },
          {
            id: 'prg3-unity-fyzika',
            title: 'Fyzika a herní interakce',
            description: 'RigidBody, kolizní tvary, spouštěče (triggery), prostorový zvuk a interakce.',
            tag: 'uphy',
            icon: 'Activity',
            gradient: 'from-purple-600 to-indigo-600',
            route: '/specializovana/programovani-3/unity-fyzika',
            hasSubchapters: false,
            inPreparation: true,
            unavailable: true
          },
          {
            id: 'prg3-unity-build',
            title: 'Uživatelské rozhraní a sestavení',
            description: 'Herní HUD, skriptování herního cyklu a export pro fyzické cílové zařízení.',
            tag: 'ubld',
            icon: 'MonitorUp',
            gradient: 'from-indigo-600 to-blue-600',
            route: '/specializovana/programovani-3/unity-sestaveni',
            hasSubchapters: false,
            inPreparation: true,
            unavailable: true
          },
          {
            id: 'prg3-architektura-klient-server',
            title: 'Architektura klient–server a síťová komunikace',
            description: 'Přechod od desktopového rozhraní ke klient–server architektuře, HTTP komunikace a JSON.',
            tag: 'net',
            icon: 'Network',
            gradient: 'from-blue-600 to-cyan-600',
            route: '/specializovana/programovani-3/klient-server',
            hasSubchapters: false,
            inPreparation: true,
            unavailable: true
          },
          {
            id: 'prg3-backend-databaze',
            title: 'Backend a databázové úložiště',
            description: 'Tvorba aplikačního rozhraní (API), bezpečné SQL dotazy a perzistence dat.',
            tag: 'api',
            icon: 'Database',
            gradient: 'from-cyan-600 to-teal-600',
            route: '/specializovana/programovani-3/backend-api',
            hasSubchapters: false,
            inPreparation: true,
            unavailable: true
          }
        ]
      }
    ]
  },

  // 4. ROČNÍK SŠ
  {
    grade: 4,
    gradeLabel: '4. Ročník',
    pillColor: 'bg-indigo-600',
    subjects: [
      {
        id: 'rob4',
        title: 'Robotika 2',
        tag: 'rob4',
        description: 'Robotické mechanismy VEX IQ, průmyslové 6-osé rameno KUKA a komplexní projekt v Pythonu.',
        icon: 'Bot',
        gradient: 'from-indigo-600 to-purple-700',
        route: '/specializovana/robotika-4',
        chapters: [
          {
            id: 'rob4-vex-iq',
            title: 'Robotické mechanismy VEX IQ',
            description: 'VEX IQ Brain, Smart motory s enkodéry, laserový dálkoměr ToF a motorizované chapadlo.',
            tag: 'viq',
            icon: 'Layers',
            gradient: 'from-indigo-600 to-purple-700',
            route: '/specializovana/robotika-4/vex-iq',
            hasSubchapters: true,
            subchapters: [
              { id: 'rob4-iq-motory', title: 'Smart Motory a polohování s enkodéry', description: 'Přesný pohyb, otáčky a snímání polohy v úhlech', tag: 'mot', icon: 'Cog', gradient: 'from-indigo-600 to-purple-700', route: '/specializovana/robotika-4/vex-iq/motory', inPreparation: true },
              { id: 'rob4-iq-senzory', title: 'Laserový ToF senzor a optický senzor barev', description: 'Měření vzdálenosti paprskem a rozpoznávání barev kostek', tag: 'snz', icon: 'Radio', gradient: 'from-indigo-600 to-purple-700', route: '/specializovana/robotika-4/vex-iq/senzory', inPreparation: true },
              { id: 'rob4-iq-chapadlo', title: 'Konstrukce motorizovaného chapadla', description: 'Stavba ramen a kleští Clawbot pro úchop předmětů', tag: 'clw', icon: 'Wrench', gradient: 'from-indigo-600 to-purple-700', route: '/specializovana/robotika-4/vex-iq/chapadlo', inPreparation: true },
              { id: 'rob4-iq-manipulace', title: 'Autonomní prostorová manipulace a třídění', description: 'Přesun břemen v prostoru a třídění podle barvy', tag: 'man', icon: 'Bot', gradient: 'from-indigo-600 to-purple-700', route: '/specializovana/robotika-4/vex-iq/manipulace', inPreparation: true }
            ]
          },
          {
            id: 'rob4-kuka',
            title: 'Průmyslová robotika KUKA',
            description: '6-osé průmyslové rameno, bezpečnost a E-STOP, smartPAD, Teach-In a Pick & Place.',
            tag: 'kuka',
            icon: 'Bot',
            gradient: 'from-purple-600 to-pink-700',
            route: '/specializovana/robotika-4/kuka',
            hasSubchapters: true,
            subchapters: [
              { id: 'rob4-kuka-bezpecnost', title: 'Bezpečnost práce a nouzové zastavení E-STOP', description: 'Pravidla bezpečnosti, ochranné zóny a zastavení ramene', tag: 'safe', icon: 'ShieldCheck', gradient: 'from-purple-600 to-pink-700', route: '/specializovana/robotika-4/kuka/bezpecnost', inPreparation: true },
              { id: 'rob4-kuka-smartpad', title: 'smartPAD panel a Jogging v osách A1–A6', description: 'Ruční pojezd kloubovými osami a ovládání rychlosti', tag: 'jog', icon: 'Compass', gradient: 'from-purple-600 to-pink-700', route: '/specializovana/robotika-4/kuka/smartpad', inPreparation: true },
              { id: 'rob4-kuka-souradnice', title: 'Kartézské souřadnice WORLD a TOOL', description: 'Orientace v prostoru základny a nástrojového bodu', tag: 'xyz', icon: 'Layers', gradient: 'from-purple-600 to-pink-700', route: '/specializovana/robotika-4/kuka/souradnice', inPreparation: true },
              { id: 'rob4-kuka-teachin', title: 'Ukládání bodů Teach-In a trajektorie', description: 'Záznam prostorových pozic, bod-bod (PTP) a lineární pohyb (LIN)', tag: 'tch', icon: 'Activity', gradient: 'from-purple-600 to-pink-700', route: '/specializovana/robotika-4/kuka/teachin', inPreparation: true },
              { id: 'rob4-kuka-pickplace', title: 'Průmyslový cyklus Pick & Place', description: 'Samostatné zvládnutí manipulace a přemístění součástky', tag: 'pnp', icon: 'Bot', gradient: 'from-purple-600 to-pink-700', route: '/specializovana/robotika-4/kuka/pickplace', inPreparation: true }
            ]
          },
          {
            id: 'rob4-projekt',
            title: 'Projekt',
            description: 'Samostatná nebo týmová realizace komplexního robotického zařízení s obhajobou.',
            tag: 'prj',
            icon: 'Target',
            gradient: 'from-pink-600 to-rose-700',
            route: '/specializovana/robotika-4/projekt',
            hasSubchapters: true,
            subchapters: [
              { id: 'rob4-proj-zadani', title: 'Specifikace zadání a návrh architektury', description: 'Volba technologické platformy a plán realizačních etap', tag: 'req', icon: 'Layers', gradient: 'from-pink-600 to-rose-700', route: '/specializovana/robotika-4/projekt/zadani', inPreparation: true },
              { id: 'rob4-proj-vyvoj', title: 'Vývoj řídicího systému v Pythonu', description: 'Tvorba a optimalizace řídicího softwaru a algoritmů', tag: 'dev', icon: 'Code', gradient: 'from-pink-600 to-rose-700', route: '/specializovana/robotika-4/projekt/vyvoj', inPreparation: true },
              { id: 'rob4-proj-testovani', title: 'Integrace senzorů a ladění chování', description: 'Testování systému v reálných podmínkách a odstranění chyb', tag: 'tst', icon: 'Activity', gradient: 'from-pink-600 to-rose-700', route: '/specializovana/robotika-4/projekt/testovani', inPreparation: true },
              { id: 'rob4-proj-obhajoba', title: 'Technická dokumentace a veřejná obhajoba', description: 'Uživatelská dokumentace, prezentace a praktická demonstrace', tag: 'def', icon: 'Target', gradient: 'from-pink-600 to-rose-700', route: '/specializovana/robotika-4/projekt/obhajoba', inPreparation: true }
            ]
          }
        ]
      },
      {
        id: 'prg4',
        title: 'Programování a hry 4',
        tag: 'prg4',
        description: 'Vývoj webového klienta, zabezpečení a autentizace aplikací, týmové nástroje a maturitní projekt.',
        icon: 'Code',
        gradient: 'from-emerald-600 to-teal-600',
        route: '/specializovana/programovani-4',
        chapters: [
          {
            id: 'prg4-web-klient',
            title: 'Vývoj webového klienta a frontend',
            description: 'Struktura webového rozhraní, stylování a asynchronní komunikace s API.',
            tag: 'web',
            icon: 'Globe',
            gradient: 'from-emerald-600 to-teal-600',
            route: '/specializovana/programovani-4/webovy-klient',
            hasSubchapters: false,
            inPreparation: true,
            unavailable: true
          },
          {
            id: 'prg4-bezpecnost-autentizace',
            title: 'Zabezpečení, autentizace a správa uživatelů',
            description: 'Autentizace, hashování hesel, ochrana vstupů a ošetření zranitelností.',
            tag: 'sec',
            icon: 'ShieldCheck',
            gradient: 'from-teal-600 to-cyan-600',
            route: '/specializovana/programovani-4/zabezpeceni',
            hasSubchapters: false,
            inPreparation: true,
            unavailable: true
          },
          {
            id: 'prg4-sw-inzenyrstvi',
            title: 'Softwarové inženýrství a týmové nástroje',
            description: 'Zásady čistého kódu, automatizované testování a týmové větvení v Gitu.',
            tag: 'eng',
            icon: 'GitBranch',
            gradient: 'from-cyan-600 to-blue-600',
            route: '/specializovana/programovani-4/sw-inzenyrstvi',
            hasSubchapters: false,
            inPreparation: true,
            unavailable: true
          },
          {
            id: 'prg4-maturitni-projekt',
            title: 'Komplexní maturitní projekt',
            description: 'Samostatný návrh, realizace komplexní vícevrstvé aplikace, dokumentace a obhajoba.',
            tag: 'prj',
            icon: 'FolderKanban',
            gradient: 'from-blue-600 to-indigo-600',
            route: '/specializovana/programovani-4/maturitni-projekt',
            hasSubchapters: false,
            inPreparation: true,
            unavailable: true
          }
        ]
      }
    ]
  }
];
