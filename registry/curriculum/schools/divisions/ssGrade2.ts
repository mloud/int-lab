import { GradeConfig } from '../../types';
import {
  OSS2_BEZPECNOST,
  OSS2_POKROCILA,
  OSS2_AD,
  outlineToChapter,
  outlineToSubchapters
} from '../../outlines';

export const SS_GRADE_2: GradeConfig = {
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
};
