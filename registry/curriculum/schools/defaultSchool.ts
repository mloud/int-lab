import { SchoolConfig } from '../types';
import {
  OSS1_GUI,
  OSS1_CLI,
  OSS1_USERS,
  OSS1_SOFTWARE,
  OSS1_NETWORKS,
  OSS1_PROJECT,
  OSS2_BEZPECNOST,
  OSS2_POKROCILA,
  OSS2_AD,
  OSS3_LINUX_SPRAVA,
  OSS3_LINUX_SLUZBY,
  OSS3_GIT,
  OSS3_CYBER,
  OSS3_TEAM,
  outlineToChapter,
  outlineToSubchapters
} from '../outlines';

export const DEFAULT_SCHOOL: SchoolConfig = {
  id: 'intlab-default',
  name: 'IntLab – Výukový portál informatiky',
  shortName: 'IntLab',
  description: 'Kompletní výukový portál informatiky pro základní školy, střední školy a specializované IT obory',
  divisions: [
    // =========================================================================
    // 1. DIVIZE: ZÁKLADNÍ ŠKOLA (6.–9. ročník)
    // =========================================================================
    {
      id: 'obecna-it',
      title: 'Základní škola',
      subtitle: '2. stupeň ZŠ (6.–9. ročník)',
      description: 'Objevte základy digitálního světa. Od binární soustavy, přes barvy, kompresi a algoritmy až po fungování moderního internetu.',
      icon: 'Binary',
      watermarkIcon: 'Code',
      colorScheme: 'blue',
      route: '/informatika',
      grades: [
        // 6. ROČNÍK
        {
          grade: 6,
          gradeLabel: '6. Třída',
          pillColor: 'bg-blue-600',
          subjects: [
            {
              id: 'inf-6',
              title: 'Informatika 6',
              tag: 'inf6',
              description: 'Základy digitálního světa, kódování, šifrování dat, barvy v RGB, vektorová grafika a binární čísla.',
              icon: 'Binary',
              gradient: 'from-blue-600 to-indigo-600',
              route: '/informatika/6',
              chapters: [
                {
                  id: 'kody',
                  title: 'Kódy kolem nás',
                  description: 'Piktogramy, prací symboly, digitální emoce (Emoji) a mezinárodní kódy států.',
                  tag: 'cod',
                  icon: 'Binary',
                  gradient: 'from-rose-500 to-pink-500',
                  route: '/informatika/kody',
                  hasSubchapters: false,
                },
                {
                  id: 'sifry',
                  title: 'Šifrování dat',
                  description: 'Principy kryptografie, Caesarova substituční šifra, mřížka a vlastní šifrování.',
                  tag: 'enc',
                  icon: 'Lock',
                  gradient: 'from-emerald-500 to-teal-500',
                  route: '/informatika/sifry',
                  hasSubchapters: false,
                },
                {
                  id: 'barvy',
                  title: 'Kódování barev',
                  description: 'Aditivní skládání světel RGB na monitoru, míchací laboratoř a omalovánky.',
                  tag: 'rgb',
                  icon: 'Palette',
                  gradient: 'from-blue-500 to-indigo-500',
                  route: '/informatika/barvy',
                  hasSubchapters: false,
                },
                {
                  id: 'cary',
                  title: 'Obrázek z čar',
                  description: 'Vektorová geometrie, skládání tvarů, body a úsečky v souřadnicovém plátně.',
                  tag: 'lin',
                  icon: 'Shapes',
                  gradient: 'from-indigo-500 to-purple-500',
                  route: '/informatika/cary',
                  hasSubchapters: true,
                  subchapters: [
                    { id: 'cary-cary', title: 'Úsečky a čáry', description: 'Kreslení čar v souřadnicovém systému', tag: 'ln1', icon: 'Shapes', gradient: 'from-indigo-500 to-purple-500', route: '/informatika/cary/cary' },
                    { id: 'cary-tvary', title: 'Geometrické tvary', description: 'Polygonové obrazce a skládání geometrie', tag: 'ln2', icon: 'Shapes', gradient: 'from-purple-500 to-pink-500', route: '/informatika/cary/tvary' },
                    { id: 'cary-vektory', title: 'Vektorové plátno', description: 'Editor a manipulace s vektorovými body', tag: 'ln3', icon: 'Shapes', gradient: 'from-blue-500 to-indigo-500', route: '/informatika/cary/vektory' }
                  ]
                },
                {
                  id: 'komprese-zs',
                  title: 'Komprese (jednoduše)',
                  description: 'Základy zmenšování dat, slovníková metoda textu a slučování barevných pixelů.',
                  tag: 'com',
                  icon: 'BoxSelect',
                  gradient: 'from-teal-500 to-emerald-500',
                  route: '/informatika/komprese',
                  hasSubchapters: true,
                  subchapters: [
                    { id: 'kom-text', title: 'Slovníková metoda', description: 'Zmenšování textu nahrazováním slov', tag: 'c1', icon: 'BoxSelect', gradient: 'from-teal-500 to-emerald-500', route: '/informatika/komprese/text' },
                    { id: 'kom-obrazek', title: 'Slučování pixelů', description: 'Komprese jednoduchých obrázků', tag: 'c2', icon: 'BoxSelect', gradient: 'from-emerald-500 to-teal-600', route: '/informatika/komprese/formaty/obrazek' },
                    { id: 'kom-hra', title: 'Interaktivní kompresní hra', description: 'Trénink komprese v herním simulátoru', tag: 'c3', icon: 'BoxSelect', gradient: 'from-cyan-500 to-blue-500', route: '/informatika/komprese/hra' }
                  ]
                },
                {
                  id: 'binarni-zs',
                  title: 'Binární čísla',
                  description: 'Dvojková soustava hravě, převodník čísel, logická hradla a binární sčítání.',
                  tag: 'bin',
                  icon: 'Binary',
                  gradient: 'from-amber-500 to-orange-500',
                  route: '/informatika/binarni',
                  hasSubchapters: true,
                  subchapters: [
                    { id: 'bin-prevod', title: 'Převodník soustav', description: 'Převod mezi desítkovou a dvojkovou', tag: 'b1', icon: 'Binary', gradient: 'from-amber-500 to-orange-500', route: '/informatika/binarni/prevod' },
                    { id: 'bin-scitani', title: 'Binární sčítání', description: 'Algoritmus sčítání nul a jedniček', tag: 'b2', icon: 'Binary', gradient: 'from-orange-500 to-amber-600', route: '/informatika/binarni/scitani' },
                    { id: 'bin-pravdivost', title: 'Logická hradla', description: 'Pravdivostní tabulky AND, OR, NOT', tag: 'b3', icon: 'Binary', gradient: 'from-yellow-500 to-orange-500', route: '/informatika/binarni/pravdivostni-tabulka' }
                  ]
                }
              ]
            }
          ]
        },

        // 7. ROČNÍK
        {
          grade: 7,
          gradeLabel: '7. Třída',
          pillColor: 'bg-teal-600',
          subjects: [
            {
              id: 'inf-7',
              title: 'Informatika 7',
              tag: 'inf7',
              description: 'Algoritmické myšlení, grafové modely, Eulerovské tahy, kolize v rozvrhu a plánování procesů.',
              icon: 'Network',
              gradient: 'from-teal-600 to-emerald-600',
              route: '/informatika/7',
              chapters: [
                {
                  id: 'modely',
                  title: 'Modely a sítě',
                  description: 'Pokročilé grafové algoritmy, minimální kostra, Petriho sítě a plánování procesů.',
                  tag: 'mod',
                  icon: 'Network',
                  gradient: 'from-purple-500 to-pink-500',
                  route: '/informatika/modely',
                  hasSubchapters: true,
                  subchapters: [
                    { id: 'mod-cesty', title: 'Hledání cest', description: 'Dijkstrův algoritmus a navigace', tag: 'm1', icon: 'Network', gradient: 'from-purple-500 to-pink-500', route: '/informatika/modely/hledani-cesty' },
                    { id: 'mod-blatov', title: 'Eulerovské tahy', description: 'Problém mostů a procházení grafu', tag: 'm2', icon: 'Network', gradient: 'from-pink-500 to-rose-500', route: '/informatika/modely/blatov' },
                    { id: 'mod-kostra', title: 'Minimální kostra', description: 'Kruskalův algoritmus propojení sítě', tag: 'm3', icon: 'Network', gradient: 'from-indigo-500 to-purple-500', route: '/informatika/modely/kostra' },
                    { id: 'mod-rozvrh', title: 'Graf rozvrhu', description: 'Barvení grafů a kolize hodin', tag: 'm4', icon: 'Network', gradient: 'from-violet-500 to-purple-600', route: '/informatika/modely/graf-rozvrhu' },
                    { id: 'mod-paralel', title: 'Paralelní procesy', description: 'Petriho sítě a synchronizace úloh', tag: 'm5', icon: 'Network', gradient: 'from-purple-600 to-indigo-600', route: '/informatika/modely/paralelni-procesy' }
                  ]
                },
                {
                  id: 'informacni-systemy',
                  title: 'Informační systémy',
                  description: 'Co je informační systém, z čeho se skládá, uživatelské účty, profily, role a interaktivní žákovská knížka.',
                  tag: 'is',
                  icon: 'Database',
                  gradient: 'from-teal-600 to-cyan-600',
                  route: '/informatika/informacni-systemy',
                  hasSubchapters: false
                }
              ]
            }
          ]
        },

        // 8. ROČNÍK
        {
          grade: 8,
          gradeLabel: '8. Třída',
          pillColor: 'bg-indigo-600',
          subjects: [
            {
              id: 'inf-8',
              title: 'Informatika 8',
              tag: 'inf8',
              description: 'Měření velikosti dat, jednotky KB až TB, paměťová média, výpočty kapacity a rychlosti stahování.',
              icon: 'HardDrive',
              gradient: 'from-indigo-600 to-purple-600',
              route: '/informatika/8',
              chapters: [
                {
                  id: 'jednotky',
                  title: 'Jednotky dat',
                  description: 'Bity, bajty, předpony KB až TB, výpočty kapacity paměti a rychlosti stahování.',
                  tag: 'dum',
                  icon: 'HardDrive',
                  gradient: 'from-fuchsia-500 to-purple-600',
                  route: '/informatika/jednotky',
                  hasSubchapters: true,
                  subchapters: [
                    { id: 'jed-teorie', title: 'Teorie jednotek', description: 'Přehled předpon a převodní tabulka', tag: 'u1', icon: 'HardDrive', gradient: 'from-fuchsia-500 to-purple-600', route: '/informatika/jednotky/teorie' },
                    { id: 'jed-praxe', title: 'Praktické výpočty', description: 'Kapacita disků a rychlost stahování v praxi', tag: 'u2', icon: 'HardDrive', gradient: 'from-purple-600 to-indigo-600', route: '/informatika/jednotky/praxe' }
                  ]
                }
              ]
            }
          ]
        },

        // 9. ROČNÍK
        {
          grade: 9,
          gradeLabel: '9. Třída',
          pillColor: 'bg-rose-600',
          subjects: [
            {
              id: 'inf-9',
              title: 'Informatika 9',
              tag: 'inf9',
              description: 'Hardware a architektura PC, operační systémy, pokročilá komprese dat, grafy a technologie budoucnosti.',
              icon: 'Cpu',
              gradient: 'from-rose-600 to-pink-600',
              route: '/informatika/9',
              chapters: [
                {
                  id: 'hardware-zs',
                  title: 'Součásti počítače',
                  description: 'Hardware komponenty, procesor, paměť RAM, sběrnice a konfigurátor sestavy.',
                  tag: 'hwm',
                  icon: 'Cpu',
                  gradient: 'from-sky-500 to-cyan-500',
                  route: '/informatika/hardware',
                  hasSubchapters: true,
                  subchapters: [
                    { id: 'hw-trideni', title: 'Třídění komponent', description: 'Vstupní, výstupní a vnitřní komponenty', tag: 'h1', icon: 'Cpu', gradient: 'from-sky-500 to-cyan-500', route: '/informatika/hardware/trideni' },
                    { id: 'hw-cesta', title: 'Cesta dat', description: 'Sběrnice a tok dat mezi CPU, RAM a diskem', tag: 'h2', icon: 'Cpu', gradient: 'from-cyan-500 to-blue-500', route: '/informatika/hardware/cesta-dat' },
                    { id: 'hw-konfig', title: 'Konfigurátor PC', description: 'Návrh počítačové sestavy na míru', tag: 'h3', icon: 'Cpu', gradient: 'from-blue-500 to-indigo-500', route: '/informatika/hardware/konfigurator' },
                    { id: 'hw-stavba', title: 'Stavba PC', description: 'Virtuální montáž základní desky a komponent', tag: 'h4', icon: 'Cpu', gradient: 'from-indigo-500 to-purple-500', route: '/informatika/hardware/stavba-pc' }
                  ]
                },
                {
                  id: 'os-zs',
                  title: 'Operační systémy',
                  description: 'Správa procesů a paměti, bootovací sekvence, přípony a klávesové zkratky.',
                  tag: 'osm',
                  icon: 'Monitor',
                  gradient: 'from-slate-600 to-gray-700',
                  route: '/informatika/os',
                  hasSubchapters: true,
                  subchapters: [
                    { id: 'os-boot', title: 'Bootování OS', description: 'Startovací fáze systému a BIOS/UEFI', tag: 'o1', icon: 'Monitor', gradient: 'from-slate-600 to-gray-700', route: '/informatika/os/boot' },
                    { id: 'os-ram', title: 'Správa RAM', description: 'Simulátor obsazení operační paměti', tag: 'o2', icon: 'Monitor', gradient: 'from-gray-700 to-slate-800', route: '/informatika/os/ram' },
                    { id: 'os-pripony', title: 'Přípony souborů', description: 'Asociace programů a formáty souborů', tag: 'o3', icon: 'Monitor', gradient: 'from-slate-700 to-gray-600', route: '/informatika/os/pripony' },
                    { id: 'os-zkratky', title: 'Klávesové zkratky', description: 'Efektivní ovládání prostředí OS', tag: 'o4', icon: 'Monitor', gradient: 'from-gray-600 to-slate-700', route: '/informatika/os/zkratky' },
                    { id: 'os-match', title: 'Přiřazování OS', description: 'Znaky a porovnání systémů Win, Linux, Mac', tag: 'o5', icon: 'Monitor', gradient: 'from-slate-800 to-gray-900', route: '/informatika/os/match' }
                  ]
                },
                {
                  id: 'komprese-formaty',
                  title: 'Komprese (pokročilejší)',
                  description: 'Barevná hloubka, RLE kódování, ztrátový JPEG a porovnání multimediálních formátů.',
                  tag: 'ko2',
                  icon: 'BoxSelect',
                  gradient: 'from-orange-500 to-red-500',
                  route: '/informatika/komprese/formaty',
                  hasSubchapters: true,
                  subchapters: [
                    { id: 'kf-velikost', title: 'Porovnání velikosti', description: 'Porovnání multimediálních souborů', tag: 'f1', icon: 'BoxSelect', gradient: 'from-orange-500 to-red-500', route: '/informatika/komprese/formaty/velikost' },
                    { id: 'kf-text', title: 'Krokování komprese', description: 'Fáze algoritmu krok za krokem', tag: 'f2', icon: 'BoxSelect', gradient: 'from-red-500 to-orange-600', route: '/informatika/komprese/formaty/text-kroky' },
                    { id: 'kf-rle', title: 'RLE komprese', description: 'Běhové kódování opakujících se hodnot', tag: 'f3', icon: 'BoxSelect', gradient: 'from-amber-500 to-red-500', route: '/informatika/komprese/formaty/rle' },
                    { id: 'kf-jpeg', title: 'JPEG simulátor', description: 'Ztrátová komprese a artefakty', tag: 'f4', icon: 'BoxSelect', gradient: 'from-red-600 to-rose-600', route: '/informatika/komprese/formaty/jpeg' }
                  ]
                },
                {
                  id: 'budoucnost',
                  title: 'Technologie budoucnosti',
                  description: 'Internet věcí (IoT), automatizace Průmyslu 4.0 a virtuální realita (VR).',
                  tag: 'fut',
                  icon: 'Sparkles',
                  gradient: 'from-yellow-500 to-amber-500',
                  route: '/informatika/budoucnost',
                  hasSubchapters: true,
                  subchapters: [
                    { id: 'fut-iot', title: 'Internet věcí (IoT)', description: 'Chytrá domácnost a senzory', tag: 't1', icon: 'Sparkles', gradient: 'from-yellow-500 to-amber-500', route: '/informatika/budoucnost/iot' },
                    { id: 'fut-prumysl', title: 'Průmysl 4.0', description: 'Robotizace a automatizovaná výroba', tag: 't2', icon: 'Sparkles', gradient: 'from-amber-500 to-orange-500', route: '/informatika/budoucnost/prumysl' },
                    { id: 'fut-vr', title: 'Virtuální realita', description: 'VR brýle a imerzivní simulace', tag: 't3', icon: 'Sparkles', gradient: 'from-orange-500 to-yellow-600', route: '/informatika/budoucnost/vr' }
                  ]
                },
                {
                  id: 'grafy',
                  title: 'Grafy',
                  description: 'Tvorba, čtení, vizualizace a interpretace datových řad pomocí různých typů grafů.',
                  tag: 'gra',
                  icon: 'BarChart3',
                  gradient: 'from-emerald-500 to-green-600',
                  route: '/informatika/grafy',
                  hasSubchapters: true,
                  subchapters: [
                    {
                      id: 'grafy-sloupcove',
                      title: 'Sloupcové grafy',
                      description: 'Čtení, vizualizace a interpretace datových řad pomocí sloupcových grafů.',
                      tag: 'GR1',
                      icon: 'BarChart3',
                      gradient: 'from-emerald-500 to-green-600',
                      route: '/informatika/grafy/sloupcove',
                      orderNumber: 1,
                      actionLabel: 'Otevřít kapitolu'
                    },
                    {
                      id: 'grafy-spojnicove',
                      title: 'Spojnicové grafy',
                      description: 'Sledování vývoje a trendů v čase, čtení časových řad a odhalení manipulací měřítkem.',
                      tag: 'GR2',
                      icon: 'LineChart',
                      gradient: 'from-blue-500 to-indigo-600',
                      route: '/informatika/grafy/spojnicove',
                      orderNumber: 2,
                      actionLabel: 'Otevřít kapitolu'
                    },
                    {
                      id: 'grafy-vysecove',
                      title: 'Výsečové grafy',
                      description: 'Zobrazení podílů z jednoho celku (100 %), koláčové a prstencové grafy a odhalení 3D zkreslení.',
                      tag: 'GR3',
                      icon: 'PieChart',
                      gradient: 'from-amber-500 to-orange-600',
                      route: '/informatika/grafy/vysecove',
                      orderNumber: 3,
                      actionLabel: 'Otevřít kapitolu'
                    },
                    {
                      id: 'grafy-procvicovani',
                      title: 'Procvičování grafů',
                      description: 'Tiskové zadání A4 s 9 úlohami na sloupcové, spojnicové i výsečové grafy (bez vzorců) s exportem do Wordu.',
                      tag: 'GR4',
                      icon: 'ClipboardList',
                      gradient: 'from-violet-500 to-purple-600',
                      route: '/informatika/grafy/procvicovani',
                      orderNumber: 4,
                      actionLabel: 'Otevřít procvičování'
                    }
                  ]
                },
                {
                  id: 'ar',
                  title: 'Laboratoř AR',
                  description: 'Interaktivní rozšířená realita a 3D virtuální modely přímo ve vašem mobilním telefonu.',
                  tag: 'ar',
                  icon: 'ScanFace',
                  gradient: 'from-rose-500 to-pink-500',
                  actionLabel: 'Otevřít AR Laboratoř',
                  route: '/informatika/ar',
                  hasSubchapters: false,
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 2. DIVIZE: STŘEDNÍ ŠKOLA (Všeobecná informatika SŠ)
    // =========================================================================
    {
      id: 'stredni-skola',
      title: 'Střední škola',
      subtitle: 'Všeobecná informatika SŠ',
      description: 'Pokročilé matematické a algoritmické principy kódování, stromové struktury a teorie informací.',
      icon: 'BoxSelect',
      watermarkIcon: 'Cpu',
      colorScheme: 'emerald',
      route: '/stredni-skola',
      grades: [
        {
          grade: 1,
          gradeLabel: '1. Ročník SŠ',
          pillColor: 'bg-emerald-600',
          subjects: [
            {
              id: 'inf-ss',
              title: 'Informatika pro SŠ',
              tag: 'inss',
              description: 'Matematické algoritmy kódování dat, Huffmanův strom a optimální prefixové kódy.',
              icon: 'BoxSelect',
              gradient: 'from-emerald-600 to-teal-600',
              route: '/stredni-skola/1',
              chapters: [
                {
                  id: 'komprese-algoritmy',
                  title: 'Komprese algoritmy',
                  description: 'Matematické a stromové algoritmy kódování dat, Huffmanův optimální strom.',
                  tag: 'cpa',
                  icon: 'BoxSelect',
                  gradient: 'from-emerald-600 to-teal-600',
                  route: '/informatika/komprese/algoritmy',
                  hasSubchapters: true,
                  subchapters: [
                    { id: 'huffman', title: 'Huffmanův algoritmus', description: 'Stavba optimálního prefixového binárního stromu', tag: 'huf', icon: 'BoxSelect', gradient: 'from-emerald-600 to-teal-600', route: '/informatika/komprese/algoritmy/huffman' },
                    { id: 'kontrolni-soucet', title: 'Kontrolní součet', description: 'Detekce chyb a hashování dat', tag: 'chk', icon: 'ShieldCheck', gradient: 'from-teal-600 to-emerald-700', route: '/informatika/komprese/kontrolni-soucet' }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 3. DIVIZE: SPECIALIZOVANÁ IT (Odborné SŠ předměty)
    // =========================================================================
    {
      id: 'specializovana-it',
      title: 'Specializovaná IT',
      subtitle: 'Odborná informatika pro IT obory',
      description: 'Ponořte se do hloubky počítačových věd. Operační systémy, struktury na disku, simulátory paměti, vývoj her a architektura OS.',
      icon: 'Cpu',
      watermarkIcon: 'Database',
      colorScheme: 'purple',
      route: '/specializovana',
      grades: [
        // 1. ROČNÍK SŠ
        {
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
        },

        // 2. ROČNÍK SŠ
        {
          grade: 2,
          gradeLabel: '2. Ročník',
          pillColor: 'bg-pink-600',
          subjects: [
            {
              id: 'ops2',
              title: 'Operační systémy 2',
              tag: 'ops2',
              description: 'Zálohování podnikových dat, bezpečnost Windows 11, PowerShell a centrální správa v doméně.',
              icon: 'Cpu',
              gradient: 'from-blue-600 to-cyan-600',
              route: '/specializovana/operacni-systemy-2',
              chapters: [
                {
                  id: 'zalohovani',
                  title: 'Zálohování dat',
                  description: 'Metody zálohování, pravidlo 3-2-1, inkrementální a cloudové zálohy.',
                  tag: 'bak',
                  icon: 'HardDrive',
                  gradient: 'from-blue-600 to-cyan-600',
                  route: '/specializovana/operacni-systemy-2/zalohovani',
                  hasSubchapters: true,
                  subchapters: [
                    { id: 'bak-uvod', title: 'Úvod do zálohování', description: 'Význam záloh a pravidlo 3-2-1', tag: 'b1', icon: 'HardDrive', gradient: 'from-blue-600 to-cyan-600', route: '/specializovana/operacni-systemy-2/zalohovani/uvod' },
                    { id: 'bak-manual', title: 'Manuální záloha', description: 'Kopírování a struktura složek', tag: 'b2', icon: 'HardDrive', gradient: 'from-blue-600 to-cyan-600', route: '/specializovana/operacni-systemy-2/zalohovani/manualni' },
                    { id: 'bak-system', title: 'Systémové nástroje', description: 'Zálohování ve Windows a historie souborů', tag: 'b3', icon: 'HardDrive', gradient: 'from-blue-600 to-cyan-600', route: '/specializovana/operacni-systemy-2/zalohovani/system' },
                    { id: 'bak-cloud', title: 'Cloudové zálohy', description: 'Synchronizace a vzdálená úložiště', tag: 'b4', icon: 'HardDrive', gradient: 'from-blue-600 to-cyan-600', route: '/specializovana/operacni-systemy-2/zalohovani/cloud' },
                    { id: 'bak-cobian', title: 'Cobian Reflector', description: 'Konfigurace automatizovaného zálohování', tag: 'b5', icon: 'HardDrive', gradient: 'from-blue-600 to-cyan-600', route: '/specializovana/operacni-systemy-2/zalohovani/cobian' },
                    { id: 'bak-test', title: 'Test: Výpočet kapacity záloh', description: 'Písemná práce – porovnání nároků na diskový prostor u plné, inkrementální a diferenciální zálohy.', tag: 'TEST', icon: 'FileSpreadsheet', gradient: 'from-rose-500 to-red-600', route: '/specializovana/operacni-systemy-2/zalohovani/test', isTest: true }
                  ]
                },
                {
                  id: 'bezpecnost',
                  title: 'Bezpečnost 1',
                  description: 'Zabezpečení Windows 11, analýza procesů, Sandbox, Defender, Firewall a šifrování.',
                  tag: 'sec',
                  icon: 'ShieldCheck',
                  gradient: 'from-blue-600 to-cyan-600',
                  route: '/specializovana/operacni-systemy-2/bezpecnost',
                  hasSubchapters: true,
                  subchapters: [
                    {
                      id: 'bezp-malware',
                      title: 'Úvod do malwaru a principy nákazy',
                      description: 'Proč CPU vykoná škodlivý kód, typologie 6 hrozeb, simulace mazání disku a chování v RAM.',
                      tag: 'BZ1',
                      icon: 'ShieldAlert',
                      gradient: 'from-blue-600 to-indigo-600',
                      route: '/specializovana/operacni-systemy-2/bezpecnost/malware',
                      orderNumber: 1,
                      actionLabel: 'Otevřít kapitolu'
                    },
                    {
                      id: 'bezp-procesy-certifikaty',
                      title: 'Správa procesů & Certifikáty',
                      description: 'Procesní strom, ověřování podpisů Authenticode, reputační cloud a praktická laboratoř v OS.',
                      tag: 'BZ2',
                      icon: 'FileCheck',
                      gradient: 'from-blue-600 to-cyan-600',
                      route: '/specializovana/operacni-systemy-2/bezpecnost/procesy-a-certifikaty',
                      orderNumber: 2,
                      actionLabel: 'Otevřít kapitolu'
                    },
                    {
                      id: 'bezp-test-malware-procesy',
                      title: 'Test: Malware a správa procesů',
                      description: 'Hodnocená písemná práce: typologie malwaru, třífázový filtr spuštění ve Windows, forenzní znaky v OS a digitální certifikáty.',
                      tag: 'TEST',
                      icon: 'FileCheck',
                      gradient: 'from-rose-500 to-pink-600',
                      route: '/specializovana/operacni-systemy-2/bezpecnost/test',
                      orderNumber: 3,
                      actionLabel: 'Spustit test',
                      isTest: true
                    },
                    {
                      id: 'bezp-registr',
                      title: 'Persistence škodlivého kódu a registr',
                      description: '5 úrovní automatického spouštění (Startup, zástupci, Plánovač, Služby, Registr) a audit v Autoruns.',
                      tag: 'BZ3',
                      icon: 'FileCode',
                      gradient: 'from-blue-600 to-cyan-600',
                      route: '/specializovana/operacni-systemy-2/bezpecnost/registr',
                      orderNumber: 4,
                      actionLabel: 'Otevřít kapitolu'
                    },
                    // BZ4–BZ9: zatím přehledové stránky (viz registry/curriculum/outlines)
                    ...outlineToSubchapters(OSS2_BEZPECNOST)
                  ]
                },
                outlineToChapter(OSS2_POKROCILA),
                outlineToChapter(OSS2_AD)
              ]
            },
            {
              id: 'prg2',
              title: 'Programování a hry 2',
              tag: 'prg2',
              description: 'Výuka programovacího jazyka Python, grafika v Tkinter a interaktivní úlohy.',
              icon: 'Code',
              gradient: 'from-amber-500 to-orange-600',
              route: '/specializovana/programovani-2',
              chapters: [
                {
                  id: 'python-zaklady',
                  title: 'Python Výpisy a výrazy',
                  description: 'Interaktivní konzole, matematické výpočty, priority operací a chybová hlášení.',
                  tag: 'py1',
                  icon: 'Terminal',
                  gradient: 'from-amber-500 to-orange-500',
                  route: '/specializovana/programovani-2/python-zaklady',
                  hasSubchapters: false
                },
                {
                  id: 'python-promenne',
                  title: 'Python Proměnné',
                  description: 'Krabičky v paměti, operace a práce s proměnnými.',
                  tag: 'py2',
                  icon: 'Folder',
                  gradient: 'from-orange-500 to-amber-600',
                  route: '/specializovana/programovani-2/python-promenne',
                  hasSubchapters: false
                },
                {
                  id: 'python-program',
                  title: 'První Program',
                  description: 'Příkaz print, psaní prvních skriptů, ukládání souborů a textové obrázky.',
                  tag: 'py3',
                  icon: 'Code',
                  gradient: 'from-rose-500 to-pink-600',
                  route: '/specializovana/programovani-2/python-program',
                  hasSubchapters: false
                },
                {
                  id: 'python-vypisy',
                  title: 'Proměnné a výpisy',
                  description: 'Kombinování textu s proměnnými, matematické vzorce a formátování.',
                  tag: 'py4',
                  icon: 'Code',
                  gradient: 'from-purple-500 to-indigo-600',
                  route: '/specializovana/programovani-2/python-vypisy',
                  hasSubchapters: false
                },
                {
                  id: 'python-kresleni',
                  title: 'Kreslení v Tkinter',
                  description: 'Grafické plátno, kreslení tvarů a souřadnicový systém počítače.',
                  tag: 'py5',
                  icon: 'Palette',
                  gradient: 'from-sky-500 to-blue-600',
                  route: '/specializovana/programovani-2/python-kresleni',
                  hasSubchapters: false
                },
                {
                  id: 'python-barvy',
                  title: 'Barvy a Vlajky',
                  description: 'Vybarvování tvarů, kreslení státních vlajek a překrývání vrstev.',
                  tag: 'py6',
                  icon: 'Palette',
                  gradient: 'from-emerald-500 to-teal-600',
                  route: '/specializovana/programovani-2/python-barvy',
                  hasSubchapters: false
                },
                {
                  id: 'python-kresleni-s-promennymi',
                  title: 'Kreslení s proměnnými',
                  description: 'Matematika v souřadnicích, posouvání tvarů a hledání středů.',
                  tag: 'py7',
                  icon: 'Code',
                  gradient: 'from-indigo-500 to-violet-600',
                  route: '/specializovana/programovani-2/python-kresleni-s-promennymi',
                  hasSubchapters: false
                },
                {
                  id: 'python-podprogramy',
                  title: 'Podprogramy',
                  description: 'Vlastní příkazy, skládání funkcí a kreslení složitých obrazců.',
                  tag: 'py8',
                  icon: 'Code',
                  gradient: 'from-amber-500 to-yellow-600',
                  route: '/specializovana/programovani-2/python-podprogramy',
                  hasSubchapters: false
                },
                {
                  id: 'python-nahoda',
                  title: 'Náhoda',
                  description: 'Generování čísel, házení kostkou a náhodné generování obrazců.',
                  tag: 'py9',
                  icon: 'Sparkles',
                  gradient: 'from-fuchsia-500 to-pink-600',
                  route: '/specializovana/programovani-2/python-nahoda',
                  hasSubchapters: false
                },
                {
                  id: 'python-text',
                  title: 'Kreslení textu',
                  description: 'Vypisování slov na grafickou plochu a popisky obrazců.',
                  tag: 'py10',
                  icon: 'Code',
                  gradient: 'from-cyan-500 to-teal-600',
                  route: '/specializovana/programovani-2/python-text',
                  hasSubchapters: false
                },
                {
                  id: 'python-cyklus',
                  title: 'Program s opakováním',
                  description: 'Základy for cyklu, opakování příkazů a kreslení tisíců tvarů.',
                  tag: 'py11',
                  icon: 'Code',
                  gradient: 'from-rose-500 to-red-600',
                  route: '/specializovana/programovani-2/python-cyklus',
                  hasSubchapters: false
                },
                {
                  id: 'python-promenna-cyklu',
                  title: 'Proměnná cyklu',
                  description: 'Využití čísla kroku \'i\' pro posouvání tvarů a pokročilou matematiku.',
                  tag: 'py12',
                  icon: 'Code',
                  gradient: 'from-violet-500 to-purple-600',
                  route: '/specializovana/programovani-2/python-promenna-cyklu',
                  hasSubchapters: false
                },
                {
                  id: 'python-vyrazy',
                  title: 'Výrazy v cyklu',
                  description: 'Postupné přičítání hodnot k proměnné (x = x + 10) a akumulace sumy.',
                  tag: 'py13',
                  icon: 'Code',
                  gradient: 'from-orange-500 to-amber-600',
                  route: '/specializovana/programovani-2/python-vyrazy',
                  hasSubchapters: false
                },
                {
                  id: 'python-elipsy',
                  title: 'Elipsy a kruhy',
                  description: 'Kreslení oblin, kružnic, sněhuláků, stromů a dopravních značek.',
                  tag: 'py14',
                  icon: 'Shapes',
                  gradient: 'from-teal-500 to-emerald-600',
                  route: '/specializovana/programovani-2/python-elipsy',
                  hasSubchapters: false
                },
                {
                  id: 'python-kruhy-a-cykly',
                  title: 'Kruhy a cykly',
                  description: 'Náhodný výběr choice, protnutí elips a kreslení desky a mincí.',
                  tag: 'py15',
                  icon: 'Code',
                  gradient: 'from-yellow-500 to-amber-600',
                  route: '/specializovana/programovani-2/python-kruhy-a-cykly',
                  hasSubchapters: false
                },
                {
                  id: 'python-vetveni',
                  title: 'Větvení (if/else)',
                  description: 'Rozhodování počítače, podmínky a interaktivní chování programu.',
                  tag: 'py16',
                  icon: 'GitBranch',
                  gradient: 'from-red-500 to-rose-600',
                  route: '/specializovana/programovani-2/python-vetveni',
                  hasSubchapters: false
                },
                {
                  id: 'python-vetveni-a-konstrukce',
                  title: 'Větvení a konstrukce',
                  description: 'Rozbočky uvnitř for cyklů pro střídání tvarů a animaci dne a noci.',
                  tag: 'py17',
                  icon: 'GitBranch',
                  gradient: 'from-indigo-500 to-blue-600',
                  route: '/specializovana/programovani-2/python-vetveni-a-konstrukce',
                  hasSubchapters: false
                },
                {
                  id: 'python-vnorene-vetveni',
                  title: 'Vnořené větvení',
                  description: 'Podmínky uvnitř podmínek, počítadla a operátory == a !=.',
                  tag: 'py18',
                  icon: 'GitBranch',
                  gradient: 'from-pink-500 to-rose-600',
                  route: '/specializovana/programovani-2/python-vnorene-vetveni',
                  hasSubchapters: false
                },
                {
                  id: 'python-podprogram-s-parametrem',
                  title: 'Parametry funkcí',
                  description: 'Tajemství v závorkách. Posílání argumentů a interaktivní kvízy.',
                  tag: 'py19',
                  icon: 'Code',
                  gradient: 'from-emerald-500 to-teal-600',
                  route: '/specializovana/programovani-2/python-podprogram-s-parametrem',
                  hasSubchapters: false
                },
                {
                  id: 'python-kresleni-mysi',
                  title: 'Kreslení myší',
                  description: 'Události z myši (motion, press), Canvas bind a efekt spreje!',
                  tag: 'py20',
                  icon: 'Code',
                  gradient: 'from-cyan-500 to-blue-600',
                  route: '/specializovana/programovani-2/python-kresleni-mysi',
                  hasSubchapters: false
                }
              ]
            }
          ]
        },

        // 3. ROČNÍK SŠ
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
      ]
    }
  ]
};
