import { DivisionConfig } from '../../types';

export const ZS_DIVISION: DivisionConfig = {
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
            },
            {
              id: 'prace-s-daty',
              title: 'Práce s daty',
              description: 'Třídění, porovnávání a prezentace dat pomocí tabulek a grafů.',
              tag: 'dat',
              icon: 'BarChart3',
              gradient: 'from-cyan-500 to-blue-600',
              route: '/informatika/prace-s-daty',
              hasSubchapters: true,
              subchapters: [
                {
                  id: 'prace-s-daty-porovnavame',
                  title: 'Porovnáváme a prezentujeme data',
                  description: '',
                  tag: 'PD1',
                  icon: 'BarChart3',
                  gradient: 'from-cyan-500 to-blue-600',
                  route: '/informatika/prace-s-daty/porovnavame',
                  orderNumber: 1,
                  actionLabel: 'Otevřít kapitolu',
                },
              ],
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
};
