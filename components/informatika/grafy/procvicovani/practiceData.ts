import { PracticeTask } from './practiceTypes';

export const PRACTICE_TASKS: PracticeTask[] = [
  // =========================================================================
  // BLOK A: SLOUPCOVÉ GRAFY (1–3)
  // =========================================================================
  {
    id: 'task-1-paper',
    number: 1,
    title: 'Školní sběr starého papíru',
    category: 'bar',
    chartTypeLabel: 'Sloupcový graf 2D',
    difficulty: 'Lehká',
    sheetName: 'Sber_papiru',
    storyParagraphs: [
      'Na školní nástěnce se objevily konečné výsledky jarního sběru starého papíru na 2. stupni. Třída 7.A nasbírala 185 kg, deváťáci z 9.B přinesli celkem 240 kg a nejmladší třída 6.A odevzdala 130 kg. Třída 8.A dosáhla na rovných 210 kg, třída 9.A nasbírala 195 kg a 8.B přinesla 160 kg papíru.',
    ],
    taskGoals: [
      'Přepiš data z textu do přehledné tabulky a zformátuj ji dle pravidel (třídy seřaď podle výsledku, jednotku nepiš za čísla).',
      'Vytvoř 2D sloupcový graf, ze kterého bude na první pohled patrné pořadí tříd a vítěz sběru (včetně vhodného názvu a popisu os).',
    ],
    interpretationQuestions: [
      'Která třída zvítězila a o kolik kilogramů porazila třídu na druhém místě?',
      'Které dvě třídy měly výsledek nejblíže u sebe (nejmenší rozdíl)?',
    ],
    teacherTables: [
      {
        title: 'Vzorová tabulka (seřazeno sestupně)',
        headers: ['Třída', 'Papír (kg)'],
        rows: [
          ['9.B', 240],
          ['8.A', 210],
          ['9.A', 195],
          ['7.A', 185],
          ['8.B', 160],
          ['6.A', 130],
        ],
      },
    ],
    teacherCharts: [
      {
        kind: 'bar',
        title: 'Jarní sběr papíru – 2. stupeň',
        xLabel: 'Třída',
        yLabel: 'kg',
        highlightMax: true,
        items: [
          { label: '9.B', value: 240 },
          { label: '8.A', value: 210 },
          { label: '9.A', value: 195 },
          { label: '7.A', value: 185 },
          { label: '8.B', value: 160 },
          { label: '6.A', value: 130 },
        ],
      },
    ],
    teacherAnswers: [
      'Zvítězila třída 9.B (240 kg), druhou 8.A (210 kg) porazila o 30 kg.',
      'Nejblíže u sebe byly třídy 9.A (195 kg) a 7.A (185 kg) – rozdíl jen 10 kg.',
    ],
  },

  {
    id: 'task-2-club',
    number: 2,
    title: 'Hospodaření školního klubu (Příjmy a výdaje)',
    category: 'bar',
    chartTypeLabel: 'Skupinový sloupcový graf',
    difficulty: 'Střední',
    sheetName: 'Hospodareni_klubu',
    storyParagraphs: [
      'Studentský parlament zveřejnil pololetní přehled hospodaření školního klubu. V září klub získal příjmy 3 200 Kč a měl výdaje 2 500 Kč. V říjnu byly příjmy 2 800 Kč a výdaje 3 100 Kč (nákup nových her). V listopadu přišlo 3 500 Kč a utratilo se 2 400 Kč.',
      'V prosinci díky vánočnímu jarmarku vyrostly příjmy na 5 400 Kč při výdajích 3 800 Kč. V lednu klub vybral 2 600 Kč a utratil 2 200 Kč, v únoru pak činily příjmy 3 100 Kč a výdaje 2 700 Kč.',
    ],
    taskGoals: [
      'Sestav tabulku příjmů a výdajů za jednotlivé měsíce a zformátuj ji dle pravidel (včetně vhodného formátu měny Kč).',
      'Vytvoř skupinový sloupcový graf, který umožní snadno porovnat příjmy a výdaje v každém měsíci vedle sebe.',
    ],
    interpretationQuestions: [
      'Ve kterém jediném měsíci byly výdaje vyšší než příjmy (klub skončil ve ztrátě)?',
      'Ve kterém měsíci byl naopak rozdíl mezi příjmy a výdaji (zisk) největší?',
    ],
    teacherTables: [
      {
        title: 'Vzorová tabulka (formát Měna, 0 des. míst)',
        headers: ['Měsíc', 'Příjmy', 'Výdaje'],
        rows: [
          ['Září', '3 200 Kč', '2 500 Kč'],
          ['Říjen', '2 800 Kč', '3 100 Kč'],
          ['Listopad', '3 500 Kč', '2 400 Kč'],
          ['Prosinec', '5 400 Kč', '3 800 Kč'],
          ['Leden', '2 600 Kč', '2 200 Kč'],
          ['Únor', '3 100 Kč', '2 700 Kč'],
        ],
      },
    ],
    teacherCharts: [
      {
        kind: 'grouped-bar',
        title: 'Příjmy a výdaje školního klubu',
        xLabel: 'Měsíc',
        yLabel: 'Kč',
        seriesNames: ['Příjmy', 'Výdaje'],
        items: [
          { label: 'Zář', values: [3200, 2500] },
          { label: 'Říj', values: [2800, 3100] },
          { label: 'Lis', values: [3500, 2400] },
          { label: 'Pro', values: [5400, 3800] },
          { label: 'Led', values: [2600, 2200] },
          { label: 'Úno', values: [3100, 2700] },
        ],
      },
    ],
    teacherAnswers: [
      'V říjnu (příjmy 2 800 Kč, výdaje 3 100 Kč – ztráta 300 Kč).',
      'V prosinci (příjmy 5 400 Kč vs. výdaje 3 800 Kč – zisk 1 600 Kč).',
    ],
  },

  {
    id: 'task-3-sports',
    number: 3,
    title: 'Školní sportovní den – bodování tříd',
    category: 'bar',
    chartTypeLabel: 'Skládaný sloupcový graf',
    difficulty: 'Pokročilá',
    sheetName: 'Sportovni_den',
    storyParagraphs: [
      'Na konci školního roku soutěžily čtyři nejstarší třídy ve třech disciplínách: atletice, florbalu a přehazované. Třída 8.A získala 18 bodů z atletiky, 12 bodů z florbalu a 15 bodů z přehazované. Třída 8.B uhrála 14 bodů v atletice, 20 bodů ve florbalu a 16 bodů v přehazované.',
      'Deváťáci z 9.A brali 22 bodů v atletice, 16 bodů ve florbalu a 14 bodů v přehazované. Třída 9.B získala 15 bodů za atletiku, 24 bodů za florbal a 19 bodů za přehazovanou.',
    ],
    taskGoals: [
      'Sestav tabulku s body všech čtyř tříd v jednotlivých disciplínách a zformátuj ji dle pravidel.',
      'Vytvoř skládaný sloupcový graf s popisky hodnot, ze kterého okamžitě poznáš celkového vítěze i to, která disciplína rozhodla.',
    ],
    interpretationQuestions: [
      'Která třída zvítězila celkově a která disciplína jí k vítězství přinesla nejvíce bodů?',
      'Která třída vyhrála atletiku, ale přesto celkově neskončila na prvním místě?',
    ],
    teacherTables: [
      {
        title: 'Vzorová tabulka',
        headers: ['Třída', 'Atletika', 'Florbal', 'Přehazovaná'],
        rows: [
          ['8.A', 18, 12, 15],
          ['8.B', 14, 20, 16],
          ['9.A', 22, 16, 14],
          ['9.B', 15, 24, 19],
        ],
      },
    ],
    teacherCharts: [
      {
        kind: 'stacked-bar',
        title: 'Školní sportovní den – body tříd',
        xLabel: 'Třída',
        yLabel: 'Body',
        seriesNames: ['Atletika', 'Florbal', 'Přehazovaná'],
        items: [
          { label: '8.A', values: [18, 12, 15] },
          { label: '8.B', values: [14, 20, 16] },
          { label: '9.A', values: [22, 16, 14] },
          { label: '9.B', values: [15, 24, 19] },
        ],
      },
    ],
    teacherAnswers: [
      'Zvítězila třída 9.B (celkem 58 bodů), nejvíce bodů získala ve florbalu (24 b.).',
      'Atletiku vyhrála třída 9.A (22 b.), celkově však skončila druhá (52 b.).',
    ],
  },

  // =========================================================================
  // BLOK B: SPOJNICOVÉ GRAFY (4–6)
  // =========================================================================
  {
    id: 'task-4-fuel',
    number: 4,
    title: 'Vývoj ceny benzínu Natural 95',
    category: 'line',
    chartTypeLabel: 'Spojnicový graf',
    difficulty: 'Lehká',
    sheetName: 'Cena_benzinu',
    storyParagraphs: [
      'Automobilový magazín sledoval průměrnou cenu za jeden litr benzínu Natural 95 od ledna do srpna. V lednu stál litr 36,20 Kč, v únoru mírně vzrostl na 37,50 Kč a v březnu na 38,90 Kč. V dubnu dosáhla cena jarního maxima 39,40 Kč.',
      'V květnu následoval pokles na 38,10 Kč a v červnu na 37,30 Kč. Před prázdninami v červenci cena znovu stoupla na 38,60 Kč a v srpnu klesla na 37,80 Kč.',
    ],
    taskGoals: [
      'Vytvoř tabulku vývoje ceny po měsících a zformátuj ji dle pravidel (ceny jako měna se 2 desetinnými místy).',
      'Zobraz časový vývoj pomocí spojnicového grafu se značkami a poctivou svislou osou začínající na nule.',
    ],
    interpretationQuestions: [
      'Mezi kterými dvěma po sobě jdoucími měsíci cena vzrostla nejprudčeji a kdy nejvíce klesla?',
      'Jak by se změnil dojem z grafu, kdyby svislá osa Y nezačínala na 0 Kč, ale až na 35 Kč?',
    ],
    teacherTables: [
      {
        title: 'Vzorová tabulka (Měna, 2 des. místa)',
        headers: ['Měsíc', 'Cena za 1 litr'],
        rows: [
          ['Leden', '36,20 Kč'],
          ['Únor', '37,50 Kč'],
          ['Březen', '38,90 Kč'],
          ['Duben', '39,40 Kč'],
          ['Květen', '38,10 Kč'],
          ['Červen', '37,30 Kč'],
          ['Červenec', '38,60 Kč'],
          ['Srpen', '37,80 Kč'],
        ],
      },
    ],
    teacherCharts: [
      {
        kind: 'line',
        title: 'Vývoj ceny benzínu Natural 95',
        xLabel: 'Měsíc',
        yLabel: 'Kč/l',
        yMax: 45,
        items: [
          { label: 'Led', value: 36.2 },
          { label: 'Úno', value: 37.5 },
          { label: 'Bře', value: 38.9 },
          { label: 'Dub', value: 39.4 },
          { label: 'Kvě', value: 38.1 },
          { label: 'Čvn', value: 37.3 },
          { label: 'Čvc', value: 38.6 },
          { label: 'Srp', value: 37.8 },
        ],
      },
    ],
    teacherAnswers: [
      'Nejprudší růst: únor ➔ březen (+1,40 Kč); nejprudší pokles: duben ➔ květen (−1,30 Kč).',
      'Drobné výkyvy kolem 3 Kč by opticky vypadaly jako dramatický skok či pád přes celý graf (manipulace měřítkem).',
    ],
  },

  {
    id: 'task-5-battery',
    number: 5,
    title: 'Vybíjení baterie mobilu: 3D hra vs. video',
    category: 'line',
    chartTypeLabel: 'Dvojitý spojnicový graf',
    difficulty: 'Střední',
    sheetName: 'Vybijeni_baterie',
    storyParagraphs: [
      'Technologický test porovnal výdrž dvou plně nabitých (100 %) stejných telefonů po dobu 90 minut v 15minutových intervalech. Na prvním běžela náročná 3D hra: po 15 minutách klesla baterie na 84 %, ve 30. minutě na 68 %, ve 45. minutě na 51 %, v 60. minutě na 35 %, v 75. minutě na 19 % a v 90. minutě zbývala jen 4 %.',
      'Na druhém telefonu běželo Full HD video: v 15. minutě měl 93 %, ve 30. minutě 86 %, ve 45. minutě 78 %, v 60. minutě 71 %, v 75. minutě 63 % a v 90. minutě stále 56 % baterie.',
    ],
    taskGoals: [
      'Zpracuj výsledky měření (včetně času 0 min a 100 %) do tabulky a zformátuj ji dle pravidel.',
      'Vytvoř spojnicový graf se dvěma odlišenými křivkami, svislou osou v rozsahu 0 % až 100 % a zobraz oba typy mřížky (vodorovnou i svislou) pro lepší čitelnost.',
    ],
    interpretationQuestions: [
      'Po kolika minutách klesla baterie při hraní 3D hry přibližně na polovinu a kolik procent v tu chvíli zbývalo při videu?',
      'Odhadni z průběhu křivky, přibližně jak dlouho by telefon vydržel přehrávat video do úplného vybití.',
    ],
    teacherTables: [
      {
        title: 'Vzorová tabulka (formát Procenta)',
        headers: ['Čas (min)', 'Hraní 3D hry', 'Sledování videa'],
        rows: [
          [0, '100 %', '100 %'],
          [15, '84 %', '93 %'],
          [30, '68 %', '86 %'],
          [45, '51 %', '78 %'],
          [60, '35 %', '71 %'],
          [75, '19 %', '63 %'],
          [90, '4 %', '56 %'],
        ],
      },
    ],
    teacherCharts: [
      {
        kind: 'multi-line',
        title: 'Vybíjení baterie mobilu',
        xLabel: 'min',
        yLabel: '%',
        yMax: 100,
        seriesNames: ['3D hra', 'Video'],
        items: [
          { label: '0', values: [100, 100] },
          { label: '15', values: [84, 93] },
          { label: '30', values: [68, 86] },
          { label: '45', values: [51, 78] },
          { label: '60', values: [35, 71] },
          { label: '75', values: [19, 63] },
          { label: '90', values: [4, 56] },
        ],
      },
    ],
    teacherAnswers: [
      'Přibližně po 45 minutách (hra měla 51 %, video ve stejný okamžik 78 %).',
      'Za 90 minut ubylo 44 % baterie (cca půlka za ~100 min), telefon by tedy vydržel zhruba 3 až 3,5 hodiny (cca 200 min).',
    ],
  },

  {
    id: 'task-6-youtube',
    number: 6,
    title: 'Souboj dvou YouTube kanálů – Skupina A (Křížení trendů)',
    category: 'line',
    chartTypeLabel: 'Dvojitý spojnicový graf',
    difficulty: 'Pokročilá',
    sheetName: 'YouTube_kanaly_A',
    storyParagraphs: [
      'Dva spolužáci, Adam a Bára, sledovali 8 týdnů počet odběratelů svých YouTube kanálů. Adamův kanál „TechAdam“ měl tyto počty odběratelů: 1. týden 420, 2. týden 560, 3. týden 710, 4. týden 890, 5. týden 1 050, 6. týden 1 200, 7. týden 1 340 a 8. týden 1 480.',
      'Bářin kanál „BaraDraw“ zaznamenal tyto výsledky: 1. týden 180, 2. týden 290, 3. týden 430, 4. týden 620, 5. týden 1 050, 6. týden 1 520, 7. týden 1 890 a 8. týden 2 240 odběratelů.',
    ],
    taskGoals: [
      'Sestav tabulku obou kanálů po týdnech a zformátuj ji dle pravidel.',
      'Vytvoř přehledný spojnicový graf porovnávající oba trendy v čase a zobraz oba typy mřížky (vodorovnou i svislou) pro lepší odečítání hodnot.',
      'Přidej popisky dat, ale ponech v grafu zobrazený pouze ten jeden popisek v bodě, kde došlo k protnutí obou křivek.',
    ],
    interpretationQuestions: [
      'Ve kterém týdnu se obě křivky protnuly a kolik měli oba kanály v tu chvíli odběratelů?',
      'Kterému kanálu a ve kterém týdnu nejspíš vystřelilo virální video? Jak jsi to z grafu poznal(a)?',
    ],
    teacherTables: [
      {
        title: 'Vzorová tabulka',
        headers: ['Týden', 'TechAdam', 'BaraDraw'],
        rows: [
          ['Týden 1', '420', '180'],
          ['Týden 2', '560', '290'],
          ['Týden 3', '710', '430'],
          ['Týden 4', '890', '620'],
          ['Týden 5', '1 050', '1 050'],
          ['Týden 6', '1 200', '1 520'],
          ['Týden 7', '1 340', '1 890'],
          ['Týden 8', '1 480', '2 240'],
        ],
      },
    ],
    teacherCharts: [
      {
        kind: 'multi-line',
        title: 'Růst odběratelů dvou YouTube kanálů',
        xLabel: 'Týden',
        yLabel: 'Odběratelé',
        yMax: 2400,
        seriesNames: ['TechAdam', 'BaraDraw'],
        items: [
          { label: 'T1', values: [420, 180] },
          { label: 'T2', values: [560, 290] },
          { label: 'T3', values: [710, 430] },
          { label: 'T4', values: [890, 620] },
          { label: 'T5', values: [1050, 1050] },
          { label: 'T6', values: [1200, 1520] },
          { label: 'T7', values: [1340, 1890] },
          { label: 'T8', values: [1480, 2240] },
        ],
      },
    ],
    teacherAnswers: [
      'Křivky se protnuly v 5. týdnu na hodnotě 1 050 odběratelů.',
      'Kanálu BaraDraw v 5. týdnu – mezi 4. a 6. týdnem křivka náhle prudce zlomí sklon směrem vzhůru (+430 a +470 odběratelů), zatímco TechAdam roste stále rovnoměrně.',
    ],
  },

  {
    id: 'task-7-streamers',
    number: 7,
    title: 'Souboj dvou herních streamerů – Skupina B (Křížení trendů)',
    category: 'line',
    chartTypeLabel: 'Dvojitý spojnicový graf',
    difficulty: 'Pokročilá',
    sheetName: 'Herni_streameri_B',
    storyParagraphs: [
      'Dva kamarádi, David a Klára, sledovali po dobu 8 týdnů po vydání nové hry průměrný počet diváků na svých živých herních streamech. Davidův stream „PixelDavid“ měl v jednotlivých týdnech tyto počty sledujících: 1. týden 1 420, 2. týden 1 280, 3. týden 1 140, 4. týden 1 010, 5. týden 880, 6. týden 760, 7. týden 640 a 8. týden 530 diváků.',
      'Klářin stream „KlaraCraft“ zahájil s obrovským hypem, ale postupně zájem opadával: 1. týden 2 150, 2. týden 1 920, 3. týden 1 650, 4. týden 1 310, 5. týden 880, 6. týden 540, 7. týden 380 a 8. týden 260 diváků.',
    ],
    taskGoals: [
      'Sestav tabulku obou streamů po týdnech a zformátuj ji dle pravidel.',
      'Vytvoř přehledný spojnicový graf porovnávající oba trendy v čase a zobraz oba typy mřížky (vodorovnou i svislou) pro lepší odečítání hodnot.',
      'Přidej popisky dat, ale ponech v grafu zobrazený pouze ten jeden popisek v bodě, kde došlo k protnutí obou křivek.',
    ],
    interpretationQuestions: [
      'Ve kterém týdnu se obě křivky protnuly a kolik diváků měly oba streamy v tu chvíli?',
      'Kterému streamu a ve kterém týdnu propadla sledovanost nejprudčeji? Jak jsi to z grafu poznal(a)?',
    ],
    teacherTables: [
      {
        title: 'Vzorová tabulka',
        headers: ['Týden', 'PixelDavid', 'KlaraCraft'],
        rows: [
          ['Týden 1', '1 420', '2 150'],
          ['Týden 2', '1 280', '1 920'],
          ['Týden 3', '1 140', '1 650'],
          ['Týden 4', '1 010', '1 310'],
          ['Týden 5', '880', '880'],
          ['Týden 6', '760', '540'],
          ['Týden 7', '640', '380'],
          ['Týden 8', '530', '260'],
        ],
      },
    ],
    teacherCharts: [
      {
        kind: 'multi-line',
        title: 'Sledovanost herních streamů v čase',
        xLabel: 'Týden',
        yLabel: 'Diváci',
        yMax: 2400,
        seriesNames: ['PixelDavid', 'KlaraCraft'],
        items: [
          { label: 'T1', values: [1420, 2150] },
          { label: 'T2', values: [1280, 1920] },
          { label: 'T3', values: [1140, 1650] },
          { label: 'T4', values: [1010, 1310] },
          { label: 'T5', values: [880, 880] },
          { label: 'T6', values: [760, 540] },
          { label: 'T7', values: [640, 380] },
          { label: 'T8', values: [530, 260] },
        ],
      },
    ],
    teacherAnswers: [
      'Křivky se protnuly v 5. týdnu na shodné hodnotě 880 diváků.',
      'Streamu KlaraCraft mezi 4. a 5. týdnem (propad o 430 diváků) a mezi 5. a 6. týdnem (propad o 340 diváků) – křivka má v tomto úseku nejstrmější klesající spád, zatímco PixelDavid klesá rovnoměrně a mírně.',
    ],
  },

  // =========================================================================
  // BLOK C: VÝSEČOVÉ GRAFY (8–9)
  // =========================================================================
  {
    id: 'task-8-trip',
    number: 8,
    title: 'Rozpočet třídního výletu',
    category: 'pie',
    chartTypeLabel: 'Výsečový graf 2D',
    difficulty: 'Lehká',
    sheetName: 'Rozpocet_vyletu',
    storyParagraphs: [
      'Třídní učitel sestavil předběžný rozpočet na třídenní výlet deváté třídy. Vstupné do muzea a lanového centra vyjde na 4 500 Kč, doprava autobusem stojí 9 600 Kč a rezerva na nečekané výdaje je 1 500 Kč. Největší položkou je ubytování za 14 400 Kč a společná strava vyjde na 6 000 Kč.',
    ],
    taskGoals: [
      'Vytvoř tabulku výdajů v Kč, seřaď položky sestupně od nejdražší po nejlevnější a zformátuj ji dle pravidel.',
      'Vytvoř čistý 2D výsečový graf s procentuálními popisky dat, kde největší položka začíná nahoře na 12. hodině.',
    ],
    interpretationQuestions: [
      'Které dvě položky dohromady tvoří přibližně dvě třetiny celého rozpočtu výletu?',
      'Proč je pro tato data vhodnější výsečový graf než spojnicový graf?',
    ],
    teacherTables: [
      {
        title: 'Vzorová tabulka (seřazeno sestupně)',
        headers: ['Položka', 'Částka'],
        rows: [
          ['Ubytování', '14 400 Kč'],
          ['Autobus', '9 600 Kč'],
          ['Strava', '6 000 Kč'],
          ['Vstupné', '4 500 Kč'],
          ['Rezerva', '1 500 Kč'],
        ],
      },
    ],
    teacherCharts: [
      {
        kind: 'pie',
        title: 'Rozpočet třídního výletu (celkem 36 000 Kč)',
        items: [
          { label: 'Ubytování', value: 14400 },
          { label: 'Autobus', value: 9600 },
          { label: 'Strava', value: 6000 },
          { label: 'Vstupné', value: 4500 },
          { label: 'Rezerva', value: 1500 },
        ],
      },
    ],
    teacherAnswers: [
      'Ubytování (40 %) + Autobus (27 %) = 67 %, tedy přesně dvě třetiny rozpočtu.',
      'Zobrazujeme rozdělení jednoho celku (100 %) na jednotlivé části, nesledujeme vývoj v čase.',
    ],
  },

  {
    id: 'task-9-energy',
    number: 9,
    title: 'Energetický mix ČR – Skupina A',
    category: 'pie',
    chartTypeLabel: 'Výsečový / prstencový graf',
    difficulty: 'Střední',
    sheetName: 'Energeticky_mix_A',
    storyParagraphs: [
      'Z čeho Česká republika vyrábí elektřinu? Podle zjednodušeného ročního přehledu pochází 8 % ze zemního plynu, 34 % z hnědého uhlí, 2 % z vodních elektráren, 40 % z jaderných elektráren a 1 % z větrných elektráren.',
      'Další podíly výroby tvoří biomasa 5 %, černé uhlí 2 %, solární elektrárny 6 % a bioplynové stanice 2 %.',
    ],
    taskGoals: [
      'Sestav tabulku tak, aby graf zůstal přehledný (všechny drobné zdroje pod 3 % sluč z hlavy do kategorie „Ostatní“ na konec), a zformátuj ji dle pravidel.',
      'Vytvoř 2D výsečový nebo prstencový (Donut) graf s popisky v procentech a nenápadným barevným odlišením kategorie „Ostatní“.',
    ],
    interpretationQuestions: [
      'Kdyby ČR vypla všechny elektrárny na hnědé uhlí, stačilo by k úplnému nahrazení jejich výpadku ztrojnásobit výrobu zemního plynu a solárních elektráren? O kolik procent by to nestačilo, nebo přebývalo?',
      'Proč bylo užitečné sloučit 4 nejmenší zdroje do kategorie „Ostatní“ místo jejich samostatného vykreslení?',
    ],
    teacherTables: [
      {
        title: 'Vzorová tabulka (sloučeno do 6 řádků)',
        headers: ['Zdroj elektřiny', 'Podíl'],
        rows: [
          ['Jaderné elektrárny', '40 %'],
          ['Hnědé uhlí', '34 %'],
          ['Zemní plyn', '8 %'],
          ['Solární elektrárny', '6 %'],
          ['Biomasa', '5 %'],
          ['Ostatní (voda, bioplyn, č. uhlí, vítr)', '7 %'],
        ],
      },
    ],
    teacherCharts: [
      {
        kind: 'donut',
        title: 'Energetický mix ČR',
        items: [
          { label: 'Jádro', value: 40 },
          { label: 'Hnědé uhlí', value: 34 },
          { label: 'Zemní plyn', value: 8 },
          { label: 'Slunce', value: 6 },
          { label: 'Biomasa', value: 5 },
          { label: 'Ostatní', value: 7, isOther: true },
        ],
      },
    ],
    teacherAnswers: [
      'Nestačilo by to o 6 % (procentních bodů): výpadek hnědého uhlí je 34 %, ztrojnásobením zemního plynu (8 %) a slunce (6 %) přidáme navíc 2 × (8 + 6) = 28 % (34 − 28 = 6 %).',
      'Graf by jinak obsahoval 9 výsečí včetně velmi tenkých, nepřehledných proužků (pravidlo max. 6–7 výsečí).',
    ],
  },

  {
    id: 'task-10-energy-eu',
    number: 10,
    title: 'Energetický mix EU – Skupina B',
    category: 'pie',
    chartTypeLabel: 'Výsečový / prstencový graf',
    difficulty: 'Střední',
    sheetName: 'Energeticky_mix_B',
    storyParagraphs: [
      'Z čeho se vyrábí elektřina v zjednodušeném přehledu Energetického mixu EU? Podle roční statistiky pochází 16 % ze zemního plynu, 2 % z biomasy, 32 % z větrných elektráren, 1 % z geotermální energie a 13 % z vodních elektráren.',
      'Další podíly výroby tvoří solární elektrárny 9 %, ropné elektrárny 1 %, jaderné elektrárny 24 % a hnědé uhlí 2 %.',
    ],
    taskGoals: [
      'Sestav tabulku tak, aby graf zůstal přehledný (všechny drobné zdroje pod 3 % sluč z hlavy do kategorie „Ostatní“ na konec), a zformátuj ji dle pravidel.',
      'Vytvoř 2D výsečový nebo prstencový (Donut) graf s popisky v procentech a nenápadným barevným odlišením kategorie „Ostatní“.',
    ],
    interpretationQuestions: [
      'Kdyby EU vypla všechny jaderné elektrárny, stačilo by k úplnému nahrazení jejich výpadku zdvojnásobit výrobu vodních a solárních elektráren? O kolik procent by to nestačilo, nebo přebývalo?',
      'Proč bylo užitečné sloučit 4 nejmenší zdroje do kategorie „Ostatní“ místo jejich samostatného vykreslení?',
    ],
    teacherTables: [
      {
        title: 'Vzorová tabulka (sloučeno do 6 řádků)',
        headers: ['Zdroj elektřiny', 'Podíl'],
        rows: [
          ['Větrné elektrárny', '32 %'],
          ['Jaderné elektrárny', '24 %'],
          ['Zemní plyn', '16 %'],
          ['Vodní elektrárny', '13 %'],
          ['Solární elektrárny', '9 %'],
          ['Ostatní (hnědé uhlí, biomasa, ropa, geotermální)', '6 %'],
        ],
      },
    ],
    teacherCharts: [
      {
        kind: 'donut',
        title: 'Energetický mix EU',
        items: [
          { label: 'Vítr', value: 32 },
          { label: 'Jádro', value: 24 },
          { label: 'Zemní plyn', value: 16 },
          { label: 'Voda', value: 13 },
          { label: 'Slunce', value: 9 },
          { label: 'Ostatní', value: 6, isOther: true },
        ],
      },
    ],
    teacherAnswers: [
      'Nestačilo by to o 2 % (procentní body): výpadek jádra je 24 %, zdvojnásobením vody (13 %) a slunce (9 %) získáme navíc jen 22 % (13 + 9 = 22 %; 24 − 22 = 2 %).',
      'Graf by jinak obsahoval 9 výsečí včetně velmi tenkých, nepřehledných proužků (pravidlo max. 6–7 výsečí).',
    ],
  },

  // =========================================================================
  // BLOK D: MISTROVSKÁ VÝZVA (11)
  // =========================================================================
  {
    id: 'task-11-merch',
    number: 11,
    title: 'Mistrovská výzva: Charitativní prodej školního merche',
    category: 'challenge',
    chartTypeLabel: 'Vyber správné typy grafů sám!',
    hideChartTypeForStudent: true,
    difficulty: 'Pokročilá',
    sheetName: '3 listy: Tridy, Trzby, Velikosti',
    storyParagraphs: [
      'Škola během jednoho týdne prodávala charitativní trička a mikiny. Závěrečná zpráva organizátorů obsahuje tři druhy statistik:',
      'A) Prodej podle tříd: Třída 9.A prodala 42 kusů, třída 9.B celkem 35 kusů, třída 8.A prodala 31 kusů, třída 7.A celkem 24 kusů a třída 6.A prodala 18 kusů.',
      'B) Denní tržby během týdne: V pondělí se vybralo 4 800 Kč, v úterý 6 200 Kč, ve středu tržba klesla na 5 400 Kč, ve čtvrtek stoupla na 7 900 Kč a v pátek vyvrcholila na 10 700 Kč.',
      'C) Podíl prodaných velikostí z celkového počtu (100 %): Nejžádanější byla velikost M (40 %), velikosti S a L tvořily shodně po 25 % a velikost XL zaujímala zbývajících 10 %.',
    ],
    taskGoals: [
      'Zpracuj části A, B a C do tří samostatných tabulek (ideálně na 3 pojmenovaných listech jednoho sešitu) a každou zformátuj dle pravidel.',
      'Ke každé tabulce samostatně vyber nejvhodnější typ grafu, doplň všechny povinné popisy a uprav graf tak, aby byl čitelný bez zbytečných prvků.',
    ],
    interpretationQuestions: [
      'Jaký typ grafu jsi zvolil pro část A, B a C a proč se hodí právě tento typ?',
      'Ve kterém dni v týdnu zaznamenaly tržby jediný pokles oproti předchozímu dni a která třída prodala nejvíce kusů?',
    ],
    teacherTables: [
      {
        title: 'A) Prodej podle tříd',
        headers: ['Třída', 'Prodáno (ks)'],
        rows: [
          ['9.A', 42],
          ['9.B', 35],
          ['8.A', 31],
          ['7.A', 24],
          ['6.A', 18],
        ],
      },
      {
        title: 'B) Denní tržby',
        headers: ['Den', 'Tržba'],
        rows: [
          ['Pondělí', '4 800 Kč'],
          ['Úterý', '6 200 Kč'],
          ['Středa', '5 400 Kč'],
          ['Čtvrtek', '7 900 Kč'],
          ['Pátek', '10 700 Kč'],
        ],
      },
      {
        title: 'C) Podíl velikostí',
        headers: ['Velikost', 'Podíl'],
        rows: [
          ['M', '40 %'],
          ['S', '25 %'],
          ['L', '25 %'],
          ['XL', '10 %'],
        ],
      },
    ],
    teacherCharts: [
      {
        kind: 'bar',
        title: 'A) Sloupcový – Prodej podle tříd',
        xLabel: 'Třída',
        yLabel: 'ks',
        highlightMax: true,
        items: [
          { label: '9.A', value: 42 },
          { label: '9.B', value: 35 },
          { label: '8.A', value: 31 },
          { label: '7.A', value: 24 },
          { label: '6.A', value: 18 },
        ],
      },
      {
        kind: 'line',
        title: 'B) Spojnicový – Denní tržby',
        xLabel: 'Den',
        yLabel: 'Kč',
        yMax: 12000,
        items: [
          { label: 'Po', value: 4800 },
          { label: 'Út', value: 6200 },
          { label: 'St', value: 5400 },
          { label: 'Čt', value: 7900 },
          { label: 'Pá', value: 10700 },
        ],
      },
      {
        kind: 'pie',
        title: 'C) Výsečový – Velikosti (100 %)',
        items: [
          { label: 'M', value: 40 },
          { label: 'S', value: 25 },
          { label: 'L', value: 25 },
          { label: 'XL', value: 10 },
        ],
      },
    ],
    teacherAnswers: [
      'A = sloupcový (porovnání tříd), B = spojnicový (vývoj tržeb v čase), C = výsečový 2D (podíl na celku 100 %).',
      'Jediný pokles byl ve středu (ze 6 200 Kč na 5 400 Kč); nejvíce kusů prodala třída 9.A (42 ks).',
    ],
  },
];
