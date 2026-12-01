export interface PresentationTaskSolution {
  title: string;
  steps: string[];
}

export interface PresentationTeacherSolution {
  openingExample: string;
  problemSolved: string;
  tasks: PresentationTaskSolution[];
  teacherChecklist: string[];
}

export interface PresentationTopic {
  id: number;
  title: string;
  frequency: string;
  frequencyColor: string;
  description: string;
  mustShow: string[];
  solution: PresentationTeacherSolution;
}

export const OPENING_TEMPLATE =
  '„Znáte ten moment, kdy [konkrétní každodenní problém]? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a za pár sekund — otevřete si počítače, zkusíme si to hned společně.“';

export const PRESENTATION_TOPICS: PresentationTopic[] = [
  {
    id: 1,
    title: 'Snap Layouts & Snap Groups',
    frequency: 'Každou hodinu',
    frequencyColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description:
      'Prostorová organizace 2–4 oken na jedné obrazovce bez ručního zmenšování myší. Nauč třídu pracovat se skupinami oken jako v dispečinku.',
    mustShow: [
      'Rozložení oken najetím na tlačítko Maximalizovat (□), přes Win + Z a pomocí Win + šipky.',
      'Rozdíl mezi jednotlivým oknem a Snap Group (obnovení celé skupiny oken jedním klikem z lišty).',
      'Praktická ukázka: prohlížeč + dokument + Poznámkový blok vedle sebe.',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy píšete referát, pořád překlikáváte mezi prohlížečem a Wordem nebo ručně zmenšujete okna myší? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a za pár sekund — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Odstraňuje neustálé přepínání mezi maximalizovanými okny a zdlouhavé ruční tahání okrajů oken, když potřebujeme vidět více zdrojů najednou.',
      tasks: [
        {
          title: 'Úkol A: Mřížka 3 oken (Psaní referátu / protokolu)',
          steps: [
            'Otevři 3 aplikace: Prohlížeč (zdroj), Poznámkový blok / Word (psaní) a Průzkumník (složka se soubory).',
            'Najeď myší na tlačítko Maximalizovat (□) u prohlížeče (nebo stiskni Win + Z) a vyber rozložení 50 % vlevo + dvě čtvrtiny vpravo.',
            'Umísti Prohlížeč vlevo, Poznámkový blok vpravo nahoře a Průzkumník vpravo dole.',
            'Ukázka jen klávesnicí: Win + ← (levá půlka), u druhého okna Win + → a Win + ↑ (pravý horní roh), u třetího Win + → a Win + ↓.',
          ],
        },
        {
          title: 'Úkol B: Snap Group (Návrat k celé sestavě jedním klikem)',
          steps: [
            'Přes poskládaná 3 okna maximalizuj jinou aplikaci (např. Kalkulačku), aby je zakryla.',
            'Najeď myší na ikonu prohlížeče na hlavním panelu — vedle samotného okna se zobrazí celá uložená skupina (Snap Group).',
            'Klikni na náhled skupiny — všechna 3 okna se vrátí přesně na svá místa najednou.',
          ],
        },
      ],
      teacherChecklist: [
        'Ukázal jak ovládání myší (□ / horní okraj), tak klávesnicí (Win + Z / Win + šipky).',
        'Předvedl Snap Group (obnovení celé sestavy z hlavního panelu), ne jen obyčejné rozpůlení 2 oken.',
      ],
    },
  },
  {
    id: 2,
    title: 'Moderní Průzkumník: Záložky, Rychlý přístup a hledání',
    frequency: 'Každý den',
    frequencyColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description:
      'Jak kopírovat a třídit soubory v jediném přehledném okně místo šesti oken přes sebe, rychle otevírat oblíbené složky a najít soubor podle jména.',
    mustShow: [
      'Záložky (Ctrl + T, Ctrl + W) a rychlé přesouvání či kopírování souborů přímo mezi záložkami.',
      'Připnutí často používané složky do Rychlého přístupu pro její spuštění na 1 kliknutí.',
      'Jednoduché vyhledávání podle jména se základní maskou (např. *.pdf, *.txt nebo ukol*).',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy kopírujete soubory mezi několika složkami, máte přes celou plochu pět oken Průzkumníka a nemůžete najít ten jeden dokument? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a za pár sekund — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Ruší chaos z mnoha oken Průzkumníka, zrychluje každodenní otevírání školních/projektových složek a zjednodušuje hledání souborů podle názvu či přípony.',
      tasks: [
        {
          title: 'Úkol A: Záložky, přesun a kopírování v jediném okně',
          steps: [
            'Otevři Průzkumník (Win + E) a stiskni Ctrl + T pro novou záložku (otevři v jedné Dokumenty, ve druhé vytvoř složku Skola_Test).',
            'V Dokumentech vytvoř soubor poznamka.txt. Chyť ho myší, najeď na hlavičku záložky Skola_Test (záložka se přepne) a pusť — soubor se přesune.',
            'Zopakuj s přidržením klávesy Ctrl při tažení (nebo Ctrl + C / Ctrl + V mezi záložkami) — vznikne kopie.',
            'Zavři přebytečnou záložku zkratkou Ctrl + W (přepínání mezi záložkami: Ctrl + Tab).',
          ],
        },
        {
          title: 'Úkol B: Rychlé otevírání složky + hledání se základní maskou',
          steps: [
            'Klikni pravým tlačítkem na složku Skola_Test ➔ Připnout k Rychlému přístupu. Zavři a znovu otevři Průzkumník — složka je vlevo na 1 kliknutí.',
            'V poli Hledat vpravo nahoře zadej *.txt (najde všechny textové soubory) nebo pozn* (najde vše začínající na „pozn“).',
          ],
        },
      ],
      teacherChecklist: [
        'Ukázal skutečné přetažení/kopírování souboru mezi záložkami v jediném okně.',
        'Předvedl připnutí složky do Rychlého přístupu i základní vyhledávání s maskou * (např. *.txt).',
      ],
    },
  },
  {
    id: 3,
    title: 'Pokročilá schránka (Win + V)',
    frequency: 'Každý den',
    frequencyColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description:
      'Konec nekonečného přepínání mezi okny při kopírování více údajů. Ukaž, jak ze schránky udělat chytrý zásobník textů a šablon.',
    mustShow: [
      'Aktivace historie schránky přes Win + V a hromadné zkopírování 3–4 položek za sebou.',
      'Připínání trvalých šablon (např. podpis, e-mail, příkaz), které přežijí i restart PC.',
      'Vkládání prostého textu bez formátování (aby se při kopírování z webu nerozbil vzhled dokumentu).',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy potřebujete z webu zkopírovat tři různé údaje, musíte šestkrát přepínat okna tam a zpět a text se vám navíc vloží s ošklivým pozadím? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a za pár sekund — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Nahrazuje omezenou jednopolíčkovou schránku (Ctrl + C) plnohodnotným zásobníkem, ukládá opakované šablony a brání rozbití formátování dokumentu.',
      tasks: [
        {
          title: 'Úkol A: Hromadný sběr údajů bez přepínání oken',
          steps: [
            'Stiskni Win + V a klikni na Zapnout (pokud historie ještě neběží).',
            'Otevři libovolný článek na webu a bez přepínání oken postupně zkopíruj (Ctrl + C) 3 věci: nadpis, jeden odstavec a URL adresu.',
            'Teprve teď přepni do Wordu / Poznámkového bloku, stiskni Win + V a vlož všechny 3 položky v libovolném pořadí.',
          ],
        },
        {
          title: 'Úkol B: Trvalá šablona (špendlík) + vložení čistého textu',
          steps: [
            'Zkopíruj svůj školní podpis (např. S pozdravem, Jan Novák, 1.IT), otevři Win + V a klikni u něj na špendlík (Připnout) — přežije i restart PC.',
            'Zkopíruj barevný nadpis z webu do Wordu: nejdřív běžně přes Ctrl + V (rozbije vzhled), pak přes Win + V ➔ tři tečky (...) ➔ Vložit jako prostý text.',
          ],
        },
      ],
      teacherChecklist: [
        'Ukázal reálné zkopírování více položek za sebou bez přepínání a následné vložení přes Win + V.',
        'Předvedl připnutí položky špendlíkem i vložení prostého textu bez formátování.',
      ],
    },
  },
  {
    id: 4,
    title: 'Výstřižky nové generace: OCR, začernění a video',
    frequency: 'Skoro každý den',
    frequencyColor: 'bg-sky-50 text-sky-700 border-sky-200',
    description:
      'Nástroj Výstřižky (Win + Shift + S) ve Windows 11 umí mnohem víc než jen obyčejný screenshot. Ukaž jeho skryté profi funkce.',
    mustShow: [
      'Typy snímků včetně časového zpoždění (jak vyfotit rozbalené menu, které jinak zmizí).',
      'Textové akce (OCR): zkopírování textu přímo z obrázku a automatické začernění e-mailů či telefonů.',
      'Vestavěné nahrávání videa z obrazovky bez instalace externího programu.',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy potřebujete opsat text z obrázku nebo videa, vyfotit rozbalené menu, které po kliknutí zmizí, nebo rychle natočit krátký návod z obrazovky? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a za pár sekund — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Šetří čas při přepisování textu z obrázků (OCR), chrání osobní údaje před posláním screenshotu a nahrazuje externí programy pro krátké nahrávání obrazovky.',
      tasks: [
        {
          title: 'Úkol A: Zpožděný snímek + OCR + automatické začernění',
          steps: [
            'Otevři aplikaci Výstřižky (Start ➔ Výstřižky), nastav Zpoždění 3 sekundy ➔ klikni na Nový a rychle otevři pravé menu na ploše (menu zůstane na snímku!).',
            'Vyfoť část webu s textem a e-mailovou adresou (např. kontakt na stránkách školy).',
            'V okně Výstřižků klikni na Textové akce (OCR) ➔ Kopírovat veškerý text a vlož ho do Poznámkového bloku.',
            'Klikni na Rychlé začernění — e-mail či telefon se automaticky začerní na 1 kliknutí.',
          ],
        },
        {
          title: 'Úkol B: Krátké video z obrazovky bez OBS',
          steps: [
            'V horní liště Výstřižků přepni z Fotoaparátu na Kameru (Záznam) ➔ klikni Nový, označ vybrané okno a spusť 5sekundový záznam.',
            'Zastav záznam a ukaž, že vznikl hotový .mp4 soubor k okamžitému uložení.',
          ],
        },
      ],
      teacherChecklist: [
        'Předvedl naživo OCR (zkopírování editovatelného textu z obrázku) i Rychlé začernění.',
        'Ukázal zpožděný snímek pro rozbalené menu a přepnutí na záznam videa.',
      ],
    },
  },
  {
    id: 5,
    title: 'Ovládání Windows 11 „bez myši“',
    frequency: 'Každý den',
    frequencyColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description:
      'Styl práce zkušeného IT správce, který nesundává ruce z klávesnice. Sestav plynulou ukázku ovládání celého systému jen klávesnicí.',
    mustShow: [
      'Chytré pořadí ikon na hlavním panelu a jejich okamžité spouštění/přepínání přes Win + 1..9.',
      'Menu správce Win + X a rychlé vyvolání nástrojů klávesou (Terminál, Správce zařízení, Správa disků).',
      'Rychlé vyhledávání přes Win + psaní, přepínání oken Alt + Tab a návrat na plochu Win + D.',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy kvůli každému přepnutí okna nebo spuštění programu pořád hledáte kurzor a přejíždíte myší přes celou obrazovku? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a za pár sekund — dejte ruce z myši, zkusíme si to hned společně.“',
      problemSolved:
        'Výrazně zrychluje každodenní ovládání PC a dává IT správci jistotu i v situaci, kdy myš nefunguje nebo pracuje vzdáleně.',
      tasks: [
        {
          title: 'Úkol A: 1 minuta bez myši (Win + 1..9, Alt + Tab, Win + D)',
          steps: [
            'Zkontroluj pořadí prvních 3 ikon na hlavním panelu (1., 2., 3. pozice zleva).',
            'Bez dotyku myši spusť a přepni aplikace přes Win + 1, Win + 2, Win + 3.',
            'Vyzkoušej rychlé přepnutí posledních dvou oken (Alt + Tab), skok na plochu a zpět (Win + D) a zavření testovacího okna (Alt + F4).',
          ],
        },
        {
          title: 'Úkol B: Spouštění nástrojů přes Win a menu správce Win + X',
          steps: [
            'Stiskni Win, napiš rovnou „kalk“ a stiskni Enter — spustí se Kalkulačka bez jediného kliknutí.',
            'Stiskni Win + X a pak podtržené písmeno nástroje (např. Správce zařízení, Správa disků nebo Terminál).',
            'Připomeň bezpečnostní návyk Win + L (okamžité zamknutí PC při odchodu od stolu).',
          ],
        },
      ],
      teacherChecklist: [
        'Předvedl plynulou práci bez sahání na myš (Win + 1..3, Alt + Tab, Win + psaní, Win + X).',
        'Vysvětlil, že čísla ve Win + 1..9 odpovídají pořadí ikon na hlavním panelu.',
      ],
    },
  },
  {
    id: 6,
    title: 'Virtuální plochy',
    frequency: 'Několikrát týdně',
    frequencyColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    description:
      'Oddělení pracovních světů (např. Škola vs. Programování vs. Osobní) na jednom monitoru tak, aby tě nic nerozptylovalo.',
    mustShow: [
      'Vytvoření plochy (Win + Ctrl + D), rychlé přepínání (Win + Ctrl + ← / →) a zavření (Win + Ctrl + F4).',
      'Přejmenování ploch, nastavení odlišného pozadí a přesun okna z jedné plochy na druhou (Win + Tab).',
      'Kdy se hodí volba „Zobrazit toto okno na všech plochách“ (např. hudba nebo poznámky).',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy máte na jednom monitoru otevřenou školní práci, do toho chat, hudbu a deset záložek a na hlavním panelu už se vůbec nevyznáte? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a za pár sekund — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Odděluje různé pracovní kontexty na jediném monitoru bez dokupování druhého displeje a udržuje čistý hlavní panel.',
      tasks: [
        {
          title: 'Úkol A: Dva pracovní světy (Škola vs. Osobní)',
          steps: [
            'Na Ploše 1 otevři Poznámkový blok / Word (školní práce).',
            'Stiskni Win + Ctrl + D — vytvoří se nová čistá Plocha 2. Otevři na ní Prohlížeč (např. hudba nebo zprávy).',
            'Přepínej plynule mezi plochami klávesami Win + Ctrl + ← a Win + Ctrl + →.',
          ],
        },
        {
          title: 'Úkol B: Správa ve Win + Tab, přejmenování a připnutí na všechny plochy',
          steps: [
            'Stiskni Win + Tab, klikni na název Plocha 1 / Plocha 2 a přejmenuj je na „Škola“ a „Volný čas“.',
            'Přetáhni jedno okno myší z plochy „Volný čas“ na plochu „Škola“.',
            'Klikni ve Win + Tab pravým tlačítkem na okno (např. Poznámkový blok) ➔ Zobrazit toto okno na všech plochách. Na závěr zavři druhou plochu (Win + Ctrl + F4) a ukaž, že okna se nezavřou, jen se přesunou zpět na Plochu 1.',
          ],
        },
      ],
      teacherChecklist: [
        'Ukázal klávesové zkratky (Win + Ctrl + D, šipky, F4) i vizuální přehled Win + Tab.',
        'Vysvětlil, že zavřením virtuální plochy se otevřené aplikace neztratí (přesunou se na sousední plochu).',
      ],
    },
  },
  {
    id: 7,
    title: 'Zástupci (.lnk), hlavní panel a spuštění po startu',
    frequency: 'Při nastavení PC',
    frequencyColor: 'bg-teal-50 text-teal-700 border-teal-200',
    description:
      'Jak si nastavit okamžitý přístup k oblíbeným programům a složkám a nechat vybrané aplikace automaticky otevřít hned po přihlášení do Windows.',
    mustShow: [
      'Vytvoření zástupce (.lnk) na ploše, rozdíl oproti skutečnému souboru (šipka v rohu, pole Cíl ve Vlastnostech) a vlastní klávesová zkratka zástupce.',
      'Připnutí nejpoužívanějších aplikací na hlavní panel (Taskbar) a jejich přehledné seřazení.',
      'Automatické spuštění programu nebo dokumentu po startu Windows přes složku shell:startup (Win + R).',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy každé ráno zapnete počítač a ručně otevíráte pořád ty samé tři programy nebo složky, které jsou zahrabané hluboko na disku? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a za pár sekund — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Odstraňuje zdlouhavé hledání často používaných programů či složek a umožňuje zautomatizovat otevření pracovních nástrojů hned po přihlášení do systému.',
      tasks: [
        {
          title: 'Úkol A: Zástupce na ploše (.lnk) a připnutí na hlavní panel',
          steps: [
            'Najdi v Průzkumníku testovací složku (např. Skola_Test) nebo program (notepad.exe), klikni pravým ➔ Zobrazit další možnosti ➔ Odeslat ➔ Plocha (vytvořit zástupce).',
            'Otevři Vlastnosti zástupce (Alt + Enter): ukaž malou velikost (pár KB), pole Cíl (kde skutečně leží soubor) a nastav vlastní spouštěcí zkratku (např. Ctrl + Alt + P).',
            'Spusť Poznámkový blok, klikni na jeho ikonu na hlavním panelu pravým tlačítkem ➔ Připnout na hlavní panel (vysvětli, proč je lišta přehlednější než přeplněná plocha).',
          ],
        },
        {
          title: 'Úkol B: Automatické spuštění po startu přes shell:startup',
          steps: [
            'Stiskni Win + R, napiš shell:startup a potvrď Enterem — otevře se skrytá složka Po spuštění pro aktuálního uživatele.',
            'Zkopíruj do této složky vytvořeného zástupce (např. Poznámkový blok nebo konkrétní soubor ukoly.txt) — při příštím přihlášení se automaticky otevře.',
            'Otevři Správce úloh (Ctrl + Shift + Esc) ➔ Aplikace po spuštění a ověř, že se tam položka objevila. Na závěr zástupce ze shell:startup zase smaž, aby zůstalo školní PC čisté.',
          ],
        },
      ],
      teacherChecklist: [
        'Vysvětlil jasně rozdíl mezi zástupcem (.lnk) a skutečným souborem (smazání zástupce nesmaže program).',
        'Předvedl příkaz shell:startup přes Win + R, vložení zástupce i následné ověření a úklid.',
      ],
    },
  },
  {
    id: 8,
    title: 'Hygiena systému: Inteligentní úložiště a start PC',
    frequency: 'Při údržbě PC',
    frequencyColor: 'bg-amber-50 text-amber-800 border-amber-200',
    description:
      'Jak udržet Windows 11 svižné a čisté čistě vestavěnými nástroji — bez instalace pochybných „čističů“ z internetu.',
    mustShow: [
      'Nastavení automatického úklidu dočasných souborů a Koše v Inteligentním úložišti (Storage Sense).',
      'Kontrola, co zabírá nejvíc místa na disku v Nastavení ➔ Systém ➔ Úložiště.',
      'Zkrocení programů po startu (Aplikace po spuštění + dopad na spuštění ve Správci úloh).',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy se vám počítač zapíná věčnost, disk hlásí plné místo a první, co vás napadne, je stáhnout nějaký zázračný čistič z internetu? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a bezpečně bez cizích programů — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Předchází zaplnění systémového disku C: a pomalému startu OS čistě nativními nástroji bez rizika malwaru z pochybných „optimalizátorů“.',
      tasks: [
        {
          title: 'Úkol A: Audit místa na disku a Inteligentní úložiště',
          steps: [
            'Otevři Nastavení (Win + I) ➔ Systém ➔ Úložiště a ukaž rozpad místa (Nainstalované aplikace, Dočasné soubory, Ostatní).',
            'Rozklikni Dočasné soubory — ukaž, kolik GB lze bezpečně uvolnit (Koš, cache aktualizací, náhledy).',
            'Otevři Inteligentní úložiště (Storage Sense) a ukaž automatické pravidlo pro mazání Koše a dočasných souborů (např. starších než 30 dní).',
          ],
        },
        {
          title: 'Úkol B: Zrychlení startu počítače (Aplikace po spuštění)',
          steps: [
            'Otevři Správce úloh (Ctrl + Shift + Esc) ➔ záložka Aplikace po spuštění.',
            'Seřaď seznam podle sloupce „Dopad na spuštění“ (Vysoký / Střední / Nízký).',
            'Vysvětli, které aplikace lze bezpečně zakázat (např. Steam, Spotify, Discord, Teams — spustíš si je až když chceš) a co naopak nevypínat (antivir Windows Security, ovladače zvuku/touchpadu).',
          ],
        },
      ],
      teacherChecklist: [
        'Ukázal reálný rozpad úložiště a nastavení Inteligentního úložiště v Nastavení.',
        'Rozlišil ve Správci úloh zbytečné aplikace po startu od důležitých systémových/bezpečnostních položek.',
      ],
    },
  },
  {
    id: 9,
    title: 'Správa více monitorů a směšovač hlasitosti',
    frequency: 'Situačně',
    frequencyColor: 'bg-purple-50 text-purple-700 border-purple-200',
    description:
      'Jistota při připojení externího monitoru, projektoru nebo televize při prezentaci a k tomu přesné ovládání zvuku pro jednotlivé aplikace zvlášť.',
    mustShow: [
      'Správné nastavení více monitorů (např. notebook + externí monitor) a všechny 4 módy Win + P (Pouze PC, Duplikovat, Rozšířit, Pouze druhá obrazovka) včetně uspořádání polohy a DPI.',
      'Praktické využití externí televize nebo projektoru při prezentaci (režim Rozšířit: prezentace běží na TV/projektoru, poznámky máš na notebooku).',
      'Moderní Směšovač hlasitosti v Rychlém nastavení (Win + A) — rozdílná hlasitost a jiné výstupní zařízení pro různé aplikace.',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy připojíte notebook k projektoru nebo druhému monitoru, kurzor myši utíká na opačnou stranu, celá třída vidí vaše poznámky a zvuk z videa hraje z notebooku místo z televize? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a za pár sekund — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Odstraňuje nejčastější technické trapasy při prezentování na projektoru/TV, špatném seřazení dvou monitorů a zmatku se zvukovými výstupy.',
      tasks: [
        {
          title: 'Úkol A: Více monitorů, módy Win + P a prezentace na externí TV/projektoru',
          steps: [
            'Stiskni Win + P a projdi všechny 4 režimy: Pouze obrazovka počítače, Duplikovat (stejný obraz na obou), Rozšířit (dvě nezávislé plochy vedle sebe), Pouze druhá obrazovka (zhasne displej notebooku).',
            'Otevři Nastavení (Win + I) ➔ Systém ➔ Obrazovka: ukaž tlačítko Identifikovat (čísla 1 a 2), přetažení monitorů podle skutečné polohy na stole a volbu „Nastavit tento displej jako hlavní“ + Měřítko (DPI).',
            'Scénář prezentace na TV/projektoru: přepni na Rozšířit — na TV/projektor přesuň prezentaci (nebo zapni Zobrazení prezentujícího v PowerPointu), na displeji notebooku vidíš poznámky a časovač, které publikum nevidí.',
          ],
        },
        {
          title: 'Úkol B: Směšovač hlasitosti pro jednotlivé aplikace (Win + A)',
          steps: [
            'Otevři Rychlé nastavení (Win + A) a klikni na ikonu směšovače vedle posuvníku hlasitosti (příp. Ctrl + Win + V).',
            'Ukaž rychlé přepnutí výstupního zařízení (např. z reproduktorů notebooku na HDMI televizi nebo sluchátka).',
            'Ukaž individuální posuvníky hlasitosti: ztiš prohlížeč s hudbou na 20 %, zatímco hovor nebo systémové zvuky nech na 80 %.',
          ],
        },
      ],
      teacherChecklist: [
        'Vysvětlil všechny 4 módy Win + P a praktický rozdíl Duplikovat vs. Rozšířit při prezentaci na TV/projektoru.',
        'Ukázal fyzické srovnání polohy monitorů v Nastavení a moderní Směšovač hlasitosti v Win + A.',
      ],
    },
  },
  {
    id: 10,
    title: 'Soustředění (Focus Sessions) a pravidla Nerušit',
    frequency: 'Při učení & práci',
    frequencyColor: 'bg-rose-50 text-rose-700 border-rose-200',
    description:
      'Jak efektivně vyřešit a dotáhnout konkrétní úkol bez rozptylování — práce v soustředěných časových blocích a chytré blokování rušivých oznámení.',
    mustShow: [
      'Jak efektivně řešit zadaný úkol pomocí Focus Sessions v aplikaci Hodiny (rozdělení na soustředěné bloky + krátké pauzy, přiřazení konkrétního úkolu a práce bez přepínání na jiné věci).',
      'Co systém během relace Soustředění automaticky udělá (ztlumí oznámení, skryje blikání a odznaky na hlavním panelu).',
      'Automatická pravidla režimu Nerušit (při prezentaci / sdílení obrazovky) a nastavení Prioritních oznámení.',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy máte napsat úkol za půl hodiny, ale každé dvě minuty vám pípne zpráva, blikne ikona na liště a za hodinu nemáte hotovo skoro nic? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a dotáhnout úkol do konce — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Řeší prokrastinaci a neustálé vyrušování — učí techniku hluboké práce (jeden konkrétní úkol v ohraničeném časovém bloku + automatické ztišení rušivých podnětů v OS).',
      tasks: [
        {
          title: 'Úkol A: Efektivní dotažení úkolu přes Focus Sessions (aplikace Hodiny)',
          steps: [
            'Otevři aplikaci Hodiny (Start ➔ Hodiny) ➔ záložka Relace soustředění (Focus Sessions).',
            'Rozděl větší úkol (např. „Napsat protokol do OSS 1“) na konkrétní 25–30minutový blok (metoda Pomodoro — automaticky vloží 5min přestávku) a zapiš si tento 1 cíl.',
            'Spusť relaci Soustředění a ukaž 3 věci, které Windows 11 udělají samy: zapnou režim Nerušit, skryjí blikání aplikací na liště a schovají odznaky nepřečtených zpráv.',
            'Vysvětli pracovní pravidlo: během odpočtu řeším jen ten 1 úkol; teprve v 5min pauze odepisuji na zprávy.',
          ],
        },
        {
          title: 'Úkol B: Automatická pravidla režimu Nerušit (při prezentaci)',
          steps: [
            'Otevři Nastavení (Win + I) ➔ Systém ➔ Oznámení ➔ Automaticky zapnout režim Nerušit.',
            'Zaškrtni pravidlo „Při duplikování displeje“ (při prezentaci na projektoru třídě nikdy nevyskočí soukromá zpráva!) a „Při hraní hry / v režimu celé obrazovky“.',
            'Ukaž volbu Nastavit prioritní oznámení — vyber, která 1–2 důležitá upozornění (např. budík nebo hovor) smí projít i přes Nerušit.',
          ],
        },
      ],
      teacherChecklist: [
        'Nezůstal jen u „vypnutí notifikací“, ale ukázal celý postup efektivního řešení 1 úkolu v časovém bloku s pauzou.',
        'Předvedl automatická pravidla Nerušit (zejména při duplikování obrazovky / prezentaci) a prioritní oznámení.',
      ],
    },
  },
];
