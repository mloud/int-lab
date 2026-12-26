import { GradeConfig } from '../../types';
import {
  OSS1_GUI,
  OSS1_CLI,
  OSS1_USERS,
  OSS1_SOFTWARE,
  OSS1_NETWORKS,
  OSS1_PROJECT,
  outlineToChapter
} from '../../outlines';

export const SS_GRADE_1: GradeConfig = {
  grade: 1,
  gradeLabel: '1. Ročník',
  pillColor: 'bg-purple-600',
  subjects: [
    {
      id: 'ops1',
      title: 'Operační systémy 1',
      tag: 'ops1',
      description: 'Základy architektury OS, bootování, simulátory a souborové systémy.',
      icon: 'Cpu',
      gradient: 'from-purple-600 to-indigo-600',
      route: '/specializovana/operacni-systemy-1',
      chapters: [
        {
          id: 'win-install',
          title: 'Instalace OS',
          description: 'Simulátor instalace Windows 11 pro IT techniky.',
          tag: 'win',
          icon: 'MonitorUp',
          gradient: 'from-purple-600 to-indigo-600',
          actionLabel: 'Spustit simulátor',
          route: '/specializovana/operacni-systemy-1/instalace',
          hasSubchapters: false
        },
        {
          id: 'os-hardware',
          title: 'Základy hardwaru pro OS',
          description: 'Hardware z pohledu operačního systému a komunikace s komponentami.',
          tag: 'osh',
          icon: 'Cpu',
          gradient: 'from-purple-600 to-indigo-600',
          route: '/specializovana/operacni-systemy-1/hardware',
          hasSubchapters: true,
          subchapters: [
            { id: 'von-neumann', title: 'Von Neumannova architektura', description: 'Sběrnice, řadič a registry procesoru', tag: 'vna', icon: 'Cpu', gradient: 'from-indigo-600 to-purple-700', route: '/specializovana/operacni-systemy-1/hardware/von-neumann' },
            { id: 'ram', title: 'Operační paměť RAM', description: 'Architektura paměťových buněk a adresace', tag: 'ram', icon: 'Cpu', gradient: 'from-purple-600 to-indigo-600', route: '/specializovana/operacni-systemy-1/hardware/ram' }
          ]
        },
        {
          id: 'os-intro',
          title: 'Úvod do OS',
          description: 'Základní pojmy, kernel, vrstvy systému a komunikace hardwaru.',
          tag: 'osi',
          icon: 'Monitor',
          gradient: 'from-purple-600 to-indigo-600',
          route: '/specializovana/operacni-systemy-1/uvod',
          hasSubchapters: false
        },
        {
          id: 'os-arch',
          title: 'Architektura OS',
          description: 'Struktura a moduly moderního operačního systému.',
          tag: 'osa',
          icon: 'Layers',
          gradient: 'from-purple-600 to-indigo-600',
          route: '/specializovana/operacni-systemy-1/architektura',
          hasSubchapters: false
        },
        {
          id: 'os-test-practice',
          title: 'Procvičování na test 1',
          description: 'Interaktivní příprava a procvičování: 11 otázek z hardwaru a základů OS s okamžitým vyhodnocením a vysvětlením.',
          tag: 'KVÍZ',
          icon: 'HelpCircle',
          gradient: 'from-emerald-500 to-teal-600',
          actionLabel: 'Spustit procvičování',
          route: '/specializovana/operacni-systemy-1/test01-rozbor',
          hasSubchapters: false
        },
        {
          id: 'os-test',
          title: 'Hodnocená práce',
          description: 'Hardware, úvod do OS a architektura OS. 45 minut, 50 bodů. Odemčení na heslo.',
          tag: 'TEST',
          icon: 'ShieldCheck',
          gradient: 'from-rose-500 to-red-600',
          actionLabel: 'Otevřít zadání',
          route: '/specializovana/operacni-systemy-1/test01',
          hasSubchapters: false,
          isTest: true
        },
        {
          id: 'os-history',
          title: 'Evoluce OS',
          description: 'Historie operačních systémů, přehled distribucí a rodiny OS.',
          tag: 'osh',
          icon: 'Clock',
          gradient: 'from-purple-600 to-indigo-600',
          route: '/specializovana/operacni-systemy-1/vyvoj',
          hasSubchapters: false
        },
        {
          id: 'os-virt',
          title: 'Virtualizace',
          description: 'Hypervisory, virtuální stroje a izolace prostředí.',
          tag: 'vrt',
          icon: 'Layers',
          gradient: 'from-purple-600 to-indigo-600',
          route: '/specializovana/operacni-systemy-1/virtualizace',
          hasSubchapters: false
        },
        {
          id: 'fs-menu',
          title: 'Souborový systém a disky',
          description: 'FAT, NTFS, alokace dat, klastry a simulátory disků.',
          tag: 'fs',
          icon: 'HardDrive',
          gradient: 'from-purple-600 to-indigo-500',
          route: '/specializovana/operacni-systemy-1/souborove-systemy',
          hasSubchapters: true,
          subchapters: [
            {
              id: 'fs-uvod',
              title: 'Úvod a architektura',
              description: 'K čemu slouží souborový systém a jak si předává data s hardwarem a aplikacemi.',
              tag: 'FS1',
              icon: 'Layers',
              gradient: 'from-blue-500 to-indigo-500',
              route: '/specializovana/operacni-systemy-1/souborove-systemy/uvod',
              orderNumber: 1,
              actionLabel: 'Otevřít kapitolu'
            },
            {
              id: 'fs-media',
              title: 'Paměťová média',
              description: 'HDD a SSD pod lupou. Plotny, stopy, sektory, NAND paměť a proč je SSD tak rychlé.',
              tag: 'FS2',
              icon: 'Disc3',
              gradient: 'from-sky-500 to-cyan-500',
              route: '/specializovana/operacni-systemy-1/souborove-systemy/media',
              orderNumber: 2,
              actionLabel: 'Otevřít kapitolu'
            },
            {
              id: 'fs-deleni',
              title: 'Dělení disku',
              description: 'Oddíly a svazky, standard GPT, formátování a co je na disku potřeba ke startu OS.',
              tag: 'FS3',
              icon: 'PieChart',
              gradient: 'from-emerald-500 to-teal-500',
              route: '/specializovana/operacni-systemy-1/souborove-systemy/deleni-disku',
              orderNumber: 3,
              actionLabel: 'Otevřít kapitolu'
            },
            {
              id: 'fs-fat',
              title: 'Systém souborů',
              description: 'Od hardwaru k OS. Clustery, tabulka souborů, vnitřní fragmentace a mýtus o smazaných datech.',
              tag: 'FS4',
              icon: 'Table2',
              gradient: 'from-purple-500 to-fuchsia-500',
              route: '/specializovana/operacni-systemy-1/souborove-systemy/alokace-fat',
              orderNumber: 4,
              actionLabel: 'Otevřít kapitolu'
            },
            {
              id: 'fs-read',
              title: 'Architektura v praxi',
              description: 'Simulace toku dat při čtení souboru. Propojení OS, FAT tabulky a samotného disku.',
              tag: 'FS5',
              icon: 'AppWindow',
              gradient: 'from-rose-500 to-red-500',
              route: '/specializovana/operacni-systemy-1/souborove-systemy/cteni-souboru',
              orderNumber: 5,
              actionLabel: 'Otevřít kapitolu'
            },
            {
              id: 'fs-adv',
              title: 'Pokročilá témata a údržba',
              description: 'Fragmentace disku, defragmentace, oprava chyb (CHKDSK) a alokační strategie (First/Best Fit).',
              tag: 'FS-ADV',
              icon: 'Wrench',
              gradient: 'from-slate-700 to-slate-900',
              route: '/specializovana/operacni-systemy-1/souborove-systemy/pokrocile',
              orderNumber: 99,
              actionLabel: 'Otevřít kapitolu'
            },
            {
              id: 'fs-boot',
              title: 'Start systému (Boot)',
              description: 'Průběh startu počítače od firmware UEFI po zavedení operačního systému z disku.',
              tag: 'FS6',
              icon: 'Hourglass',
              gradient: 'from-purple-600 to-indigo-600',
              route: '/specializovana/operacni-systemy-1/souborove-systemy/boot',
              orderNumber: 6,
              actionLabel: 'Otevřít kapitolu'
            },
            {
              id: 'fs-test-sub',
              title: 'Hodnocená práce: Souborové systémy a disky',
              description: 'Souborové systémy, paměťová média, alokace dat a formátování disku. 40 minut. Odemčení na PIN.',
              tag: 'TEST',
              icon: 'ShieldCheck',
              gradient: 'from-rose-500 to-red-600',
              route: '/specializovana/operacni-systemy-1/test02',
              orderNumber: 'TEST',
              actionLabel: 'Otevřít zadání',
              isTest: true
            }
          ]
        },
        {
          id: 'fs-test',
          title: 'Hodnocená práce',
          description: 'Souborové systémy, paměťová média, alokace dat a formátování disku. 40 minut. Odemčení na heslo.',
          tag: 'TEST',
          icon: 'ShieldCheck',
          gradient: 'from-rose-500 to-red-600',
          actionLabel: 'Otevřít zadání',
          route: '/specializovana/operacni-systemy-1/test02',
          hasSubchapters: false,
          isTest: true
        },
        {
          id: 'proc-mem',
          title: 'Procesy a paměť',
          description: 'Vznik procesu, identifikace PID, paměťový prostor a střídání procesů na CPU.',
          tag: 'pm',
          icon: 'Cpu',
          gradient: 'from-purple-600 to-indigo-600',
          route: '/specializovana/operacni-systemy-1/procesy',
          hasSubchapters: true,
          subchapters: [
            {
              id: 'proc-intro',
              title: 'Úvod a vznik procesu',
              description: 'Co je program, jak z něj vznikne proces, identifikace PID a rozdělení na kód a data.',
              tag: 'PR1',
              icon: 'Layers',
              gradient: 'from-blue-500 to-indigo-500',
              route: '/specializovana/operacni-systemy-1/procesy/uvod',
              orderNumber: 1,
              actionLabel: 'Otevřít kapitolu'
            },
            {
              id: 'proc-switching',
              title: 'Střídání procesů (Multitasking)',
              description: 'Jak jeden procesor obslouží desítky programů naráz: časová kvanta, registr PC a přepínání kontextu.',
              tag: 'PR2',
              icon: 'RefreshCw',
              gradient: 'from-indigo-500 to-purple-600',
              route: '/specializovana/operacni-systemy-1/procesy/stridani',
              orderNumber: 2,
              actionLabel: 'Otevřít kapitolu'
            },
            {
              id: 'proc-states',
              title: 'Životní cyklus a stavy',
              description: 'Stavový diagram procesu: Běžící, Připravený a Čekající na I/O operace disku.',
              tag: 'PR3',
              icon: 'Activity',
              gradient: 'from-purple-500 to-indigo-500',
              route: '/specializovana/operacni-systemy-1/procesy/stavy',
              orderNumber: 3,
              actionLabel: 'Otevřít kapitolu'
            },
            {
              id: 'proc-threads',
              title: 'Vlákna (Threads)',
              description: 'Rozdíl mezi těžkým procesem a lehkým vláknem, sdílená paměť a moderní multitasking.',
              tag: 'PR4',
              icon: 'GitBranch',
              gradient: 'from-emerald-500 to-teal-500',
              route: '/specializovana/operacni-systemy-1/procesy/vlakna',
              orderNumber: 4,
              actionLabel: 'Otevřít kapitolu'
            },
            {
              id: 'proc-virtual-mem',
              title: 'Virtuální paměť a stránkování',
              description: 'Jak systém řeší nedostatek RAM: virtuální paměť, stránkování a odkládací prostor (swap).',
              tag: 'PR5',
              icon: 'HardDrive',
              gradient: 'from-amber-500 to-orange-600',
              route: '/specializovana/operacni-systemy-1/procesy/virtualni-pamet',
              orderNumber: 5,
              actionLabel: 'Otevřít kapitolu'
            },
            {
              id: 'proc-review',
              title: 'Opakování: Procesy a paměť',
              description: 'Souhrnné procvičení kapitol PR1–PR5: vznik procesu, multitasking, stavy, vlákna a virtuální paměť.',
              tag: 'PR6',
              icon: 'HelpCircle',
              gradient: 'from-violet-500 to-indigo-600',
              route: '/specializovana/operacni-systemy-1/procesy/opakovani',
              orderNumber: 6,
              actionLabel: 'Spustit opakování'
            },
            {
              id: 'proc-adv',
              title: 'Pokročilá témata',
              description: 'Plánování procesoru (FIFO, Round Robin), alokátor paměti a krokování instrukcí.',
              tag: 'PR-ADV',
              icon: 'Database',
              gradient: 'from-slate-600 to-slate-800',
              route: '/specializovana/operacni-systemy-1/procesy/pokrocile',
              orderNumber: 99,
              actionLabel: 'Otevřít kapitolu'
            }
          ]
        },
        {
          id: 'proc-test',
          title: 'Hodnocená práce',
          description: 'Procesy, multitasking, přepnutí kontextu, životní cyklus, vlákna a virtuální paměť. 30–35 minut, 25 bodů. Odemčení na heslo.',
          tag: 'TEST',
          icon: 'ShieldCheck',
          gradient: 'from-rose-500 to-red-600',
          actionLabel: 'Otevřít zadání',
          route: '/specializovana/operacni-systemy-1/test03',
          hasSubchapters: false,
          isTest: true
        },
        outlineToChapter(OSS1_GUI),
        outlineToChapter(OSS1_CLI),
        outlineToChapter(OSS1_USERS),
        outlineToChapter(OSS1_SOFTWARE),
        {
          id: 'os-devices',
          title: 'Správa zařízení a ovladače',
          description: 'Architektura ovladačů, Plug and Play, Správce zařízení, tiskárny a nástroj pnputil.',
          tag: 'dev',
          icon: 'Cpu',
          gradient: 'from-purple-600 to-indigo-600',
          route: '/specializovana/operacni-systemy-1/zarizeni',
          hasSubchapters: false,
          inPreparation: true
        },
        {
          id: 'os-scheduler',
          title: 'Plánovač úloh a automatický provoz',
          description: 'Konzole taskschd.msc, spouštěče a akce, běh pod účtem SYSTEM a příkaz schtasks.',
          tag: 'plan',
          icon: 'Clock',
          gradient: 'from-purple-600 to-indigo-600',
          route: '/specializovana/operacni-systemy-1/planovac',
          hasSubchapters: false,
          inPreparation: true
        },
        outlineToChapter(OSS1_NETWORKS),
        outlineToChapter(OSS1_PROJECT)
      ]
    },
    {
      id: 'prg1',
      title: 'Programování a hry 1',
      tag: 'prg1',
      description: 'Základy algoritmizace, vizuální blokový jazyk Scratch a herní projekty.',
      icon: 'Code',
      gradient: 'from-emerald-600 to-teal-600',
      route: '/specializovana/programovani',
      chapters: [
        {
          id: 'scratch',
          title: 'Scratch projekty',
          description: 'Vizuální blokové programování, proměnné, podmínky, cykly, podprogramy a seznamy.',
          tag: 'scr',
          icon: 'Code',
          gradient: 'from-emerald-600 to-teal-600',
          route: '/specializovana/programovani/scratch',
          hasSubchapters: true,
          subchapters: [
            { id: 'scr-sekvence', title: 'Lekce 1: Sekvence', description: 'Algoritmus a sekvence příkazů pro postavu', tag: 'scr1', icon: 'BookOpen', gradient: 'from-amber-500 to-orange-500', route: '/specializovana/programovani/scratch?lekce=1' },
            { id: 'scr-promenne', title: 'Lekce 2: Proměnné', description: 'Základy práce s proměnnými a operátory', tag: 'scr2', icon: 'BookOpen', gradient: 'from-amber-500 to-orange-500', route: '/specializovana/programovani/scratch?lekce=2' },
            { id: 'scr-cykly', title: 'Lekce 3: Cykly', description: 'Proměnná v cyklu a kreslení geometrie', tag: 'scr3', icon: 'BookOpen', gradient: 'from-amber-500 to-orange-500', route: '/specializovana/programovani/scratch?lekce=3' },
            { id: 'scr-podprogramy', title: 'Lekce 4: Podprogramy', description: 'Vlastní bloky a procedurální dekompozice', tag: 'scr4', icon: 'BookOpen', gradient: 'from-amber-500 to-orange-500', route: '/specializovana/programovani/scratch?lekce=4' },
            { id: 'scr-podminky', title: 'Lekce 5: Podmínky', description: 'Podmíněný příkaz (když - tak) a větvení', tag: 'scr5', icon: 'BookOpen', gradient: 'from-amber-500 to-orange-500', route: '/specializovana/programovani/scratch?lekce=5' },
            { id: 'scr-seznamy', title: 'Lekce 6: Seznamy', description: 'Seznamy a pole dat, inventář a žebříček skóre', tag: 'scr6', icon: 'ListOrdered', gradient: 'from-amber-500 to-orange-500', route: '/specializovana/programovani/scratch?lekce=6' }
          ]
        },
        {
          id: 'microbit',
          title: 'micro:bit',
          description: 'Programování hardwarového mikrokontroléru BBC micro:bit v2 v kombinaci s vývojovými diagramy.',
          tag: 'mb',
          icon: 'Cpu',
          gradient: 'from-emerald-600 to-teal-600',
          route: '/specializovana/programovani/microbit',
          hasSubchapters: true,
          subchapters: [
            {
              id: 'mb-uvod',
              title: 'Úvod: Neznámé zařízení',
              description: 'Samostatné objevení BBC micro:bit v2, způsobu programování a všech vstupů desky.',
              tag: 'MB1',
              icon: 'Cpu',
              gradient: 'from-emerald-600 to-teal-600',
              route: '/specializovana/programovani/microbit/uvod',
              orderNumber: 1,
              actionLabel: 'Otevřít kapitolu'
            },
            {
              id: 'mb-led',
              title: 'LED displej a vývojové diagramy',
              description: 'Souřadnice 5×5 matice, úhlopříčka cyklem, čtení vývojového diagramu a vlastní návrh tvaru.',
              tag: 'MB2',
              icon: 'LayoutGrid',
              gradient: 'from-emerald-600 to-teal-600',
              route: '/specializovana/programovani/microbit/led-displej',
              orderNumber: 2,
              actionLabel: 'Otevřít kapitolu'
            }
          ]
        },
        {
          id: 'raycaster',
          title: '3D Raycaster hra',
          description: 'Herní retro engine ve stylu Wolfenstein 3D, raycasting a vykreslování stěn.',
          tag: 'ray',
          icon: 'Code',
          gradient: 'from-emerald-600 to-teal-600',
          route: '/specializovana/programovani/projekty/raycaster',
          hasSubchapters: false
        }
      ]
    }
  ]
};
