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
      'Rozložení oken myší (najetím na tlačítko Maximalizovat □ nebo přetažením na střed horního okraje obrazovky) i klávesnicí (Win + Z + číslo zóny, Win + šipky).',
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
            'Najeď myší na tlačítko Maximalizovat (□) nebo přetáhni okno na střed horního okraje obrazovky (Snap Bar) a vyber rozložení 50 % vlevo + dvě čtvrtiny vpravo.',
            'Ukázka čistě klávesnicí: stiskni Win + Z — u každé zóny se zobrazí číslo, vyber rozložení a pozici číslem na klávesnici (nebo klasicky Win + ← / → / ↑ / ↓).',
            'Umísti Prohlížeč vlevo, Poznámkový blok vpravo nahoře a Průzkumník vpravo dole.',
          ],
        },
        {
          title: 'Úkol B: Snap Group (Návrat k celé sestavě jedním klikem)',
          steps: [
            'Přes poskládaná 3 okna maximalizuj jinou aplikaci (např. Kalkulačku přes Win + ↑), aby je zakryla.',
            'Najeď myší na ikonu prohlížeče na hlavním panelu — vedle samotného okna se zobrazí celá uložená skupina (Snap Group).',
            'Klikni na náhled skupiny — všechna 3 okna se vrátí přesně na svá místa najednou.',
          ],
        },
      ],
      teacherChecklist: [
        'Ukázal ovládání myší (tlačítko □ nebo horní Snap Bar) i čistě klávesnicí (Win + Z s čísly zón / Win + šipky).',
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
      'Jak kopírovat a třídit soubory v jediném přehledném okně místo šesti oken přes sebe, zapnout přípony souborů, rychle přejmenovávat a najít soubor podle jména.',
    mustShow: [
      'Záložky (Ctrl + T, Ctrl + W, Ctrl + Tab) a přesouvání či kopírování souborů mezi záložkami nebo přetažením na složku v adresním řádku.',
      'IT základ: zapnutí přípon názvů souborů, rychlá tvorba složky (Ctrl + Shift + N), přejmenování (F2) a Kopírovat jako cestu (Ctrl + Shift + C).',
      'Připnutí často používané složky do Rychlého přístupu a vyhledávání se základní maskou (např. *.pdf, *.txt nebo ukol*).',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy kopírujete soubory mezi několika složkami, máte přes celou plochu pět oken Průzkumníka a nemůžete najít ten jeden dokument? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a za pár sekund — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Ruší chaos z mnoha oken Průzkumníka, zabraňuje chybám s dvojitými příponami (např. soubor.txt.txt), zrychluje otevírání složek a zjednodušuje hledání i kopírování cest.',
      tasks: [
        {
          title: 'Úkol A: Záložky, přípony souborů a přesun v jediném okně',
          steps: [
            'Otevři Průzkumník (Win + E) a nejdřív v horní liště zapni Zobrazit ➔ Zobrazit ➔ Přípony názvů souborů (IT základ, aby nevznikaly skryté dvojité přípony jako poznamka.txt.txt).',
            'Stiskni Ctrl + T pro novou záložku: v jedné měj Dokumenty, ve druhé vytvoř novou složku přes Ctrl + Shift + N a pojmenuj ji Skola_Test (přejmenování kdykoliv přes F2).',
            'V Dokumentech vytvoř soubor poznamka.txt. Chyť ho myší, najeď na hlavičku záložky Skola_Test (záložka se přepne) a pusť — soubor se přesune. Ukaž i přetažení přímo na nadřazenou složku v adresním řádku (breadcrumb).',
            'Zopakuj s přidržením klávesy Ctrl (kopie). Vyzkoušej Ctrl + Shift + C na souboru — zkopíruje přesnou cestu souboru do schránky. Zavři záložku přes Ctrl + W.',
          ],
        },
        {
          title: 'Úkol B: Rychlé otevírání složky + hledání se základní maskou',
          steps: [
            'Klikni pravým tlačítkem na složku Skola_Test ➔ Připnout k Rychlému přístupu. Zavři a znovu otevři Průzkumník — složka je vlevo na 1 kliknutí.',
            'V poli Hledat vpravo nahoře (zkratka Ctrl + F) zadej *.txt (najde všechny textové soubory) nebo pozn* (najde vše začínající na „pozn“).',
          ],
        },
      ],
      teacherChecklist: [
        'Nezapomněl zapnout Přípony názvů souborů a vysvětlit, proč je to pro IT důležité.',
        'Ukázal skutečné přetažení souboru mezi záložkami (i na adresní řádek), F2, Ctrl + Shift + C a hledání s maskou *.',
      ],
    },
  },
  {
    id: 3,
    title: 'Pokročilá schránka (Win + V)',
    frequency: 'Každý den',
    frequencyColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description:
      'Konec nekonečného přepínání mezi okny při kopírování více údajů. Ukaž, jak ze schránky udělat chytrý zásobník textů, šablon a čistého vkládání bez rozbitého formátu.',
    mustShow: [
      'Aktivace historie schránky přes Win + V a hromadné zkopírování 3–4 položek za sebou bez přepínání oken.',
      'Připínání trvalých šablon špendlíkem (např. podpis, e-mail, příkaz) a čištění nepotřebné historie.',
      'Vkládání prostého textu bez formátování: přes Win + V (tři tečky ➔ prostý text) i rychlou zkratkou Ctrl + Shift + V.',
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
            'Zkopíruj svůj školní podpis (např. S pozdravem, Jan Novák, 1.IT), otevři Win + V a klikni u něj na špendlík (Připnout) — zůstane uložený i po kliknutí na Vymazat vše a na vlastním PC přežije i restart.',
            'Zkopíruj barevný nadpis z webu do Wordu nebo e-mailu: nejdřív běžně přes Ctrl + V (rozbije vzhled), pak čistě přes Win + V ➔ tři tečky (...) ➔ Vložit jako prostý text, nebo přímo zkratkou Ctrl + Shift + V.',
          ],
        },
      ],
      teacherChecklist: [
        'Ukázal reálné zkopírování více položek za sebou bez přepínání a následné vložení přes Win + V.',
        'Předvedl připnutí položky špendlíkem i vložení prostého textu (přes Win + V i Ctrl + Shift + V). Pozn.: na školních PC s mazáním profilů připnutí po restartu zmizí — dobré zmínit.',
      ],
    },
  },
  {
    id: 4,
    title: 'Výstřižky nové generace: OCR, začernění a video',
    frequency: 'Skoro každý den',
    frequencyColor: 'bg-sky-50 text-sky-700 border-sky-200',
    description:
      'Nástroj Výstřižky (Win + Shift + S) ve Windows 11 umí mnohem víc než jen obyčejný screenshot. Ukaž jeho skryté profi funkce včetně rychlého videa bez OBS.',
    mustShow: [
      'Typy snímků včetně časového zpoždění (jak vyfotit rozbalené menu, které jinak zmizí).',
      'Textové akce (OCR): zkopírování textu přímo z obrázku a automatické Rychlé začernění e-mailů či telefonů.',
      'Vestavěné nahrávání videa z obrazovky (Win + Shift + R), přepnutí mikrofonu / systémového zvuku a ořez výsledného .mp4.',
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
            'Vyfoť část webu s textem a e-mailovou adresou (např. kontakt na stránkách školy) přes Win + Shift + S.',
            'V okně Výstřižků klikni na Textové akce (OCR) ➔ Kopírovat veškerý text a vlož ho do Poznámkového bloku.',
            'Klikni na Rychlé začernění — e-mail či telefon se automaticky začerní na 1 kliknutí.',
          ],
        },
        {
          title: 'Úkol B: Krátké video z obrazovky bez OBS (Win + Shift + R)',
          steps: [
            'Stiskni přímo zkratku Win + Shift + R (nebo v aplikaci Výstřižky přepni z Fotoaparátu na Kameru), označ vybranou oblast obrazovky a ukaž přepínače mikrofonu a systémového zvuku.',
            'Spusť 5sekundový záznam, zastav ho a ukaž, že se .mp4 automaticky uložilo do složky Videa\\Záznamy obrazovky (snímky do Obrázky\\Snímky obrazovky) a lze ho rovnou oříznout.',
          ],
        },
      ],
      teacherChecklist: [
        'Předvedl naživo OCR (zkopírování editovatelného textu z obrázku) i Rychlé začernění (před hodinou ověřit, že má školní PC aktuální verzi Výstřižků z MS Store).',
        'Ukázal zpožděný snímek pro rozbalené menu a rychlé spuštění záznamu videa přes Win + Shift + R.',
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
      'Čtyři hlavní zkratky správce: Win + E (Průzkumník), Win + I (Nastavení), Ctrl + Shift + Esc (Správce úloh) a menu Win + X.',
      'Rychlé spouštění přes Win + psaní, přepínání oken Alt + Tab, návrat na plochu Win + D a zamknutí PC Win + L.',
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
          title: 'Úkol B: Systémové „kotvy“ a menu správce Win + X',
          steps: [
            'Stiskni Win, napiš rovnou „kalk“ a stiskni Enter — spustí se Kalkulačka bez jediného kliknutí.',
            'Otevři postupně Průzkumník (Win + E), Nastavení (Win + I) a Správce úloh (Ctrl + Shift + Esc).',
            'Stiskni Win + X a vyber nástroj (např. Správce zařízení, Správa disků nebo Terminál) šipkami ↑/↓ + Enter nebo podtrženým písmenem (pozor: písmena v české verzi se liší od anglické).',
            'Připomeň bezpečnostní návyk Win + L (okamžité zamknutí PC při odchodu od stolu).',
          ],
        },
      ],
      teacherChecklist: [
        'Předvedl plynulou práci bez sahání na myš (Win + 1..3, Alt + Tab, Win + E / I, Ctrl + Shift + Esc, Win + X).',
        'Vysvětlil, že čísla ve Win + 1..9 odpovídají pořadí ikon na hlavním panelu, a zmínil bezpečnostní návyk Win + L.',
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
      'Vytvoření plochy (Win + Ctrl + D), rychlé přepínání (Win + Ctrl + ← / → nebo 4 prsty na touchpadu) a zavření (Win + Ctrl + F4).',
      'Přejmenování ploch, nastavení odlišného pozadí a přesun okna z jedné plochy na druhou (Win + Tab).',
      'Volba „Zobrazit toto okno na všech plochách“ a nastavení hlavního panelu pro plochy (Nastavení ➔ Multitasking ➔ Plochy).',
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
            'Přepínej plynule mezi plochami klávesami Win + Ctrl + ← a Win + Ctrl + → (na notebooku funguje i přejetí 4 prsty po touchpadu).',
          ],
        },
        {
          title: 'Úkol B: Správa ve Win + Tab, připnutí okna a chování hlavního panelu',
          steps: [
            'Stiskni Win + Tab, klikni na název Plocha 1 / Plocha 2 a přejmenuj je na „Škola“ a „Volný čas“.',
            'Přetáhni jedno okno myší z plochy „Volný čas“ na plochu „Škola“.',
            'Klikni ve Win + Tab pravým tlačítkem na okno (např. Poznámkový blok) ➔ Zobrazit toto okno na všech plochách. Ukaž i v Nastavení ➔ Systém ➔ Multitasking ➔ Plochy volbu, zda hlavní panel zobrazuje jen okna aktuální plochy.',
            'Na závěr zavři druhou plochu (Win + Ctrl + F4) a ukaž, že okna se nezavřou, jen se přesunou zpět na Plochu 1.',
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
      'Vytvoření zástupce (.lnk) na ploše (tip: Shift + pravý klik hned otevře klasické menu), rozdíl oproti skutečnému souboru (pole Cíl) a vlastní klávesová zkratka zástupce.',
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
            'Najdi v Průzkumníku testovací složku (např. Skola_Test) nebo program (notepad.exe). Stiskni Shift + pravý klik (okamžitě otevře klasické menu bez klikání na „Zobrazit další možnosti“) ➔ Odeslat ➔ Plocha (vytvořit zástupce).',
            'Otevři Vlastnosti zástupce (Alt + Enter): ukaž malou velikost (pár KB), pole Cíl (kde skutečně leží soubor) a nastav vlastní klávesovou zkratku (např. Ctrl + Alt + P). Důležitá poznámka: vlastní zkratka funguje jen tehdy, když zástupce leží na Ploše nebo v nabídce Start!',
            'Spusť Poznámkový blok, klikni na jeho ikonu na hlavním panelu pravým tlačítkem ➔ Připnout na hlavní panel (vysvětli, proč je lišta přehlednější než přeplněná plocha).',
          ],
        },
        {
          title: 'Úkol B: Automatické spuštění po startu přes shell:startup',
          steps: [
            'Stiskni Win + R, napiš shell:startup a potvrď Enterem — otevře se skrytá složka Po spuštění pro aktuálního uživatele (pozn.: shell:common startup platí pro všechny uživatele PC a vyžaduje správce).',
            'Zkopíruj do této složky vytvořeného zástupce (např. Poznámkový blok nebo konkrétní soubor ukoly.txt) — při příštím přihlášení se automaticky otevře.',
            'Otevři Správce úloh (Ctrl + Shift + Esc) ➔ Aplikace po spuštění a ověř, že se tam položka objevila. Na závěr zástupce ze shell:startup zase smaž, aby zůstalo školní PC čisté.',
          ],
        },
      ],
      teacherChecklist: [
        'Vysvětlil jasně rozdíl mezi zástupcem (.lnk) a skutečným souborem (smazání zástupce nesmaže program) i podmínku umístění zástupce pro funkční klávesovou zkratku.',
        'Předvedl Shift + pravý klik, příkaz shell:startup přes Win + R, vložení zástupce i následné ověření a úklid.',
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
      'Kontrola, co zabírá nejvíc místa na disku (Systém ➔ Úložiště + seřazení Nainstalovaných aplikací podle velikosti).',
      'Nastavení automatického úklidu dočasných souborů a Koše v Inteligentním úložišti (Storage Sense) + trvalé smazání bez Koše (Shift + Delete).',
      'Zkrocení programů po startu (Aplikace po spuštění + dopad na spuštění ve Správci úloh).',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy se vám počítač zapíná věčnost, disk hlásí plné místo a první, co vás napadne, je stáhnout nějaký zázračný čistič z internetu? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a bezpečně bez cizích programů — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Předchází zaplnění systémového disku C: a pomalému startu OS čistě nativními nástroji bez rizika malwaru z pochybných „optimalizátorů“.',
      tasks: [
        {
          title: 'Úkol A: Audit místa na disku, Koš a Inteligentní úložiště',
          steps: [
            'Otevři Nastavení (Win + I) ➔ Systém ➔ Úložiště a ukaž rozpad místa (Nainstalované aplikace — ukaž seřazení podle velikosti pro rychlé nalezení „žroutů“ disku, dále Dočasné soubory a Ostatní).',
            'Rozklikni Dočasné soubory — ukaž, kolik GB lze bezpečně uvolnit (Koš, cache, náhledy; upozorni na rozdíl Delete vs. Shift + Delete bez Koše). Pozn.: na školních PC bez admin práv se některé systémové položky jen zobrazí.',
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
        'Ukázal reálný rozpad úložiště, seřazení aplikací podle velikosti a nastavení Inteligentního úložiště.',
        'Rozlišil ve Správci úloh zbytečné aplikace po startu od důležitých systémových/bezpečnostních položek (s respektem k právům ve školní učebně).',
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
      'Správné nastavení více monitorů a 4 módy Win + P (Pouze PC, Duplikovat, Rozšířit, Pouze druhá obrazovka) včetně uspořádání polohy, DPI a okamžitého přesunu okna na druhý monitor přes Win + Shift + ← / →.',
      'Praktické využití externí televize nebo projektoru při prezentaci (režim Rozšířit: prezentace běží na TV/projektoru, poznámky máš na notebooku).',
      'Moderní Směšovač hlasitosti v Rychlém nastavení (Win + A nebo přímo Win + Ctrl + V) — rozdílná hlasitost a výstupní zařízení pro různé aplikace.',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy připojíte notebook k projektoru nebo druhému monitoru, kurzor myši utíká na opačnou stranu, celá třída vidí vaše poznámky a zvuk z videa hraje z notebooku místo z televize? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a za pár sekund — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Odstraňuje nejčastější technické trapasy při prezentování na projektoru/TV, špatném seřazení dvou monitorů a zmatku se zvukovými výstupy.',
      tasks: [
        {
          title: 'Úkol A: Více monitorů, módy Win + P a přesun okna Win + Shift + šipky',
          steps: [
            'Stiskni Win + P a projdi všechny 4 režimy: Pouze obrazovka počítače, Duplikovat (stejný obraz na obou), Rozšířit (dvě nezávislé plochy vedle sebe), Pouze druhá obrazovka (zhasne displej notebooku).',
            'Otevři Nastavení (Win + I) ➔ Systém ➔ Obrazovka: ukaž tlačítko Identifikovat (čísla 1 a 2), přetažení monitorů podle skutečné polohy na stole, volbu „Nastavit tento displej jako hlavní“ a Měřítko (DPI).',
            'Scénář prezentace na TV/projektoru: přepni na Rozšířit — okno s prezentací „přehodíš“ na projektor jedním stiskem Win + Shift + → (nemusíš ho lovit myší za okraj!) a na notebooku necháš poznámky prezentujícího.',
          ],
        },
        {
          title: 'Úkol B: Směšovač hlasitosti pro jednotlivé aplikace (Win + Ctrl + V)',
          steps: [
            'Otevři přímo výběr výstupu a směšovač přes Win + Ctrl + V (nebo přes Rychlé nastavení Win + A ➔ ikona směšovače vedle hlasitosti).',
            'Ukaž rychlé přepnutí výstupního zařízení (např. z reproduktorů notebooku na HDMI televizi nebo sluchátka).',
            'Měj otevřené alespoň 2 aplikace se zvukem (např. prohlížeč + systémové zvuky) a ukaž individuální posuvníky hlasitosti: prohlížeč s hudbou ztiš na 20 %, zatímco hovor nebo výklad nech na 80 %.',
          ],
        },
      ],
      teacherChecklist: [
        'Vysvětlil všechny 4 módy Win + P, rozdíl Duplikovat vs. Rozšířit při prezentaci a zkratku Win + Shift + ← / → (panel Win + P lze ukázat i v učebně s 1 monitorem).',
        'Předvedl Win + Ctrl + V / Win + A se skutečným zobrazením individuálních posuvníků hlasitosti pro spuštěné aplikace.',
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
      'Rychlé spuštění relace Soustředění na 2 kliknutí přes Kalendář vpravo dole (Win + N ➔ Soustředění) i detailní práce v aplikaci Hodiny (bloky + pauzy + konkrétní úkol).',
      'Co systém během relace Soustředění automaticky udělá (zapne Nerušit, skryje blikání a odznaky na hlavním panelu — viz Nastavení ➔ Systém ➔ Soustředění).',
      'Automatická pravidla režimu Nerušit (při prezentaci / duplikování displeje) a nastavení Prioritních oznámení.',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy máte napsat úkol za půl hodiny, ale každé dvě minuty vám pípne zpráva, blikne ikona na liště a za hodinu nemáte hotovo skoro nic? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a dotáhnout úkol do konce — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Řeší prokrastinaci a neustálé vyrušování — učí techniku hluboké práce (jeden konkrétní úkol v ohraničeném časovém bloku + automatické ztišení rušivých podnětů v OS).',
      tasks: [
        {
          title: 'Úkol A: Efektivní dotažení úkolu přes Soustředění (Win + N i Hodiny)',
          steps: [
            'Ukaž nejrychlejší cestu: stiskni Win + N (Centrum oznámení a Kalendář vpravo dole) — úplně dole nastav délku (např. 30 min) a klikni na Soustředění.',
            'Pak otevři aplikaci Hodiny ➔ Relace soustředění (Focus Sessions): ukaž rozdělení většího úkolu na bloky (metoda Pomodoro — automaticky vloží 5min přestávky) a zapsání 1 konkrétního cíle.',
            'V Nastavení (Win + I) ➔ Systém ➔ Soustředění ukaž 3 věci, které Windows 11 udělají samy: zapnou Nerušit, skryjí blikání aplikací na liště a schovají odznaky nepřečtených zpráv.',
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
        'Ukázal jak rychlé spuštění přes Kalendář (Win + N), tak práci s konkrétním úkolem a přestávkami v aplikaci Hodiny.',
        'Předvedl automatická pravidla Nerušit (zejména při duplikování obrazovky / prezentaci) a prioritní oznámení.',
      ],
    },
  },
  {
    id: 11,
    title: 'Lupa a prezentační triky pro živé ukázky (Win + +)',
    frequency: 'Při prezentaci',
    frequencyColor: 'bg-purple-50 text-purple-700 border-purple-200',
    description:
      'Když ukazuješ kód, tabulku nebo nastavení na projektoru, zadní lavice drobný text nepřečtou. Nauč třídu profi práci s vestavěnou Lupou a zvýrazněním kurzoru myši.',
    mustShow: [
      'Okamžité zapnutí a ovládání Lupy klávesnicí: Win + + (přiblížení), Win + - (oddálení) a Win + Esc (vypnutí).',
      'Přepínání 3 režimů Lupy: Celá obrazovka (Ctrl + Alt + F), Čočka kolem kurzoru (Ctrl + Alt + L) a Ukotvený pruh nahoře (Ctrl + Alt + D).',
      'Zvýraznění kurzoru myši pro prezentace: větší barevný ukazatel v Přístupnosti + „radar“ (kruh kolem myši po stisku klávesy Ctrl).',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy prezentujete svůj program nebo nastavení na projektoru, lidé v zadních lavicích mžourají na maličký text a vůbec nevidí, kam zrovna klikáte myší? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a za pár sekund — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Dělá živé ukázky kódu, tabulek a systémových dialogů perfektně čitelné i ze zadních lavic nebo při sdílení obrazovky v Teams — bez nutnosti měnit rozlišení monitoru.',
      tasks: [
        {
          title: 'Úkol A: Živé přiblížení detailu pomocí Lupy a jejích 3 režimů',
          steps: [
            'Otevři okno s drobným textem (např. Správce úloh, kód nebo Nastavení) a stiskni Win + + (plus) — Lupa se okamžitě zapne a přiblíží oblast kolem kurzoru.',
            'Zkus krok přiblížení a oddálení přes Win + + a Win + - (v nastavení Lupy lze upravit krok zvětšení např. na jemných 25 % nebo 50 %).',
            'Přepni mezi všemi 3 režimy: Ctrl + Alt + F (Celá obrazovka — nejlepší pro kód), Ctrl + Alt + L (Čočka — chová se jako lupa jen kolem myši), Ctrl + Alt + D (Ukotvená — horní pruh ukazuje zvětšený detail).',
            'Okamžitě Lupu vypni zkratkou Win + Esc (a jako bonus ukaž předčítání vybraného textu od kurzoru: Ctrl + Alt + levý klik).',
          ],
        },
        {
          title: 'Úkol B: Viditelný kurzor myši a „radar“ po stisku Ctrl',
          steps: [
            'Otevři Nastavení (Win + I) ➔ Přístupnost ➔ Ukazatel myši a dotyk — ukaž zvětšení kurzoru a přepnutí na výraznou barvu (např. žlutou nebo inverzní), aby byl na projektoru neztratitelný.',
            'V Nastavení ➔ Bluetooth a zařízení ➔ Myš ➔ Další nastavení myši ➔ záložka Možnosti ukazatele zaškrtni „Ukázat umístění ukazatele po stisku klávesy CTRL“.',
            'Potvrď OK a ťukni na levý Ctrl — kolem kurzoru se zobrazí soustředný kruh („radar“), kterým publiku okamžitě ukážeš, kde na obrazovce jsi. (Na závěr na školním PC vrať kurzor do původního stavu.)',
          ],
        },
      ],
      teacherChecklist: [
        'Předvedl rychlé ovládání Lupy čistě klávesnicí (Win + +, Win + -, Win + Esc) a přepnutí mezi režimy Celá obrazovka / Čočka / Ukotvená.',
        'Ukázal alespoň jeden prezentační trik s kurzorem (zvětšení/barva v Přístupnosti nebo „radar“ po stisku Ctrl) a po ukázce vše vrátil do výchozího stavu.',
      ],
    },
  },
  {
    id: 12,
    title: 'Nativní archivy (ZIP, 7z, TAR), hromadné přejmenování a náhled',
    frequency: 'Několikrát týdně',
    frequencyColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    description:
      'Windows 11 dnes umí vytvářet i rozbalovat archivy ZIP, 7z a TAR bez instalace WinRARu. K tomu přidej bleskové hromadné přejmenování souborů a čtení obsahu bez otevírání aplikací.',
    mustShow: [
      'Nativní tvorba archivu pravým klikem ➔ Komprimovat do (ZIP, 7z, TAR) a rozbalení archivu (Extrahovat vše) bez instalace cizích programů.',
      'Hromadné přejmenování více souborů najednou v Průzkumníku (označit ➔ F2 ➔ společný základ ➔ automatické číslování).',
      'Podokno náhledu (Alt + P) a Podokno podrobností (Alt + Shift + P) — rychlá kontrola obrázků, textů a PDF bez jejich spouštění.',
    ],
    solution: {
      openingExample:
        '„Znáte ten moment, kdy máte odevzdat deset souborů najednou, potřebujete rozbalit .7z archiv na cizím PC bez WinRARu, nebo máte přejmenovat dvacet fotek z projektu? Pojďme si ukázat, jak to ve Windows 11 vyřešit chytře a za pár sekund — otevřete si počítače, zkusíme si to hned společně.“',
      problemSolved:
        'Šetří minuty při hromadné práci se soubory, eliminuje potřebu instalovat externí archivační programy pro běžné formáty a umožňuje bleskový náhled dokumentů.',
      tasks: [
        {
          title: 'Úkol A: Nativní komprese do ZIP, 7z a TAR (bez WinRARu)',
          steps: [
            'Vytvoř testovací složku Archivy_Test a vlož do ní 4–5 drobných souborů (např. textové soubory a obrázek).',
            'Označ všechny soubory (Ctrl + A), klikni pravým tlačítkem ➔ Komprimovat do... a ukaž volby Soubor ZIP, Soubor 7z a Soubor TAR (příp. Další možnosti pro úroveň komprese).',
            'Vytvoř jeden archiv .zip a jeden .7z, porovnej jejich velikost a ukaž rozbalení do nové složky přes pravý klik ➔ Extrahovat vše.',
          ],
        },
        {
          title: 'Úkol B: Hromadné přejmenování (F2) + Podokno náhledu (Alt + P)',
          steps: [
            'V téže složce označ 4 testovací soubory stejného typu (např. fotky nebo .txt), stiskni F2, napiš společný základ „Protokol_OSS1“ a potvrď Enterem.',
            'Ukaž výsledek: Windows automaticky přejmenují všechny označené soubory na Protokol_OSS1 (1), Protokol_OSS1 (2), Protokol_OSS1 (3)... (a přes Ctrl + Z lze hromadné přejmenování hned vrátit zpět!).',
            'Zapni Podokno náhledu zkratkou Alt + P a projížděj soubory šipkami ↑/↓ — obsah .txt, obrázků či PDF vidíš vpravo okamžitě bez otevírání aplikace. Zkus i Podokno podrobností (Alt + Shift + P) pro metadata souboru.',
          ],
        },
      ],
      teacherChecklist: [
        'Předvedl nativní tvorbu i rozbalení archivu přímo v Průzkumníku (včetně rozlišení ZIP vs. 7z/TAR; pozn.: 7z/TAR vyžaduje Windows 11 24H2+, ve starším buildu ukázat alespoň ZIP).',
        'Ukázal hromadné přejmenování přes F2 (včetně kroku zpět přes Ctrl + Z) a rychlé procházení souborů s Podoknem náhledu (Alt + P).',
      ],
    },
  },
];
