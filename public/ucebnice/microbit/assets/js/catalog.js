/* ==========================================================================
   Centrální katalog učebnice micro:bit
   Jediné místo pro správu bloků, témat, časových dotací a pomůcek.
   ========================================================================== */

(function (global) {
  'use strict';

  var BLOCKS = [
    {
      id: 'led',
      num: '1',
      shortTitle: 'LED displej',
      title: '1. LED displej a cykly',
      desc: 'První programy, texty, ikony, souřadnice (x, y) a úsporné opakování.',
      color: '#0d9488',
      colorDark: '#0f766e',
      softBg: '#f0fdfa'
    },
    {
      id: 'tlacitka',
      num: '2',
      shortTitle: 'Tlačítka a hudba',
      title: '2. Tlačítka, hudba a hry',
      desc: 'Události tlačítek, proměnné, podmínky, zvuky a postřehové hry.',
      color: '#2563eb',
      colorDark: '#1d4ed8',
      softBg: '#eff6ff'
    },
    {
      id: 'poloha',
      num: '3',
      shortTitle: 'Poloha a kompas',
      title: '3. Poloha, akcelerometr a kompas',
      desc: 'Náklony, zatřesení, náhodná čísla, výpočty a orientace podle kompasu.',
      color: '#7c3aed',
      colorDark: '#6d28d9',
      softBg: '#f5f3ff'
    },
    {
      id: 'svetlo',
      num: '4',
      shortTitle: 'Světlo a měření',
      title: '4. Senzory a badatelské měření',
      desc: 'Sběr reálných dat, tabulka, graf a interpretace výsledků.',
      color: '#d97706',
      colorDark: '#b45309',
      softBg: '#fffbeb'
    },
    {
      id: 'sit',
      num: '5',
      shortTitle: 'Síť a rádio',
      title: '5. Síť a rádiová komunikace',
      desc: 'Bezdrátové propojení dvou a více micro:bitů, přenos čísel i textů a základy sítí.',
      color: '#db2777',
      colorDark: '#be185d',
      softBg: '#fdf2f8'
    }
  ];

  var TOPICS = [
    {
      id: '01-led-zaklady',
      num: '01',
      block: 'led',
      title: 'LED displej – texty, ikony a první cyklus',
      desc: 'První program (při spuštění × opakuj stále), jméno po písmenech, čísla 0–9 cyklem, ikony a inverze.',
      slides: 6,
      duration: '1 vyučovací hodina',
      tags: ['při spuštění', 'opakuj 10 krát', 'ikony a inverze'],
      led: ['01010', '11111', '11111', '01110', '00100']
    },
    {
      id: '02-led-souradnice',
      num: '02',
      block: 'led',
      title: 'LED souřadnice (x, y) a cykly',
      desc: 'Ovládání jednotlivých diod (x, y), první řádek cyklem, prostřední řádek tam a zpět, vnořený cyklus 5×5.',
      slides: 6,
      duration: '1–2 vyučovací hodiny',
      tags: ['souřadnice x, y', 'vnořený cyklus', 'okrajové diody'],
      led: ['11111', '10001', '10001', '10001', '11111']
    },
    {
      id: '03-pocitadlo',
      num: '03',
      block: 'tlacitka',
      title: 'Počítadlo skóre s hudbou',
      desc: 'Počítání stisků tlačítky A a B, zvuková odezva, vyhodnocení přes A+B a nulování zatřesením.',
      slides: 7,
      duration: '1 vyučovací hodina',
      tags: ['tlačítka A / B / A+B', 'proměnná', 'melodie'],
      led: ['11111', '10000', '11110', '00001', '11110']
    },
    {
      id: '04-rozhodci-knp',
      num: '04',
      block: 'tlacitka',
      title: 'Rozhodčí pro Kámen, nůžky, papír',
      desc: 'Duel dvou hráčů na 3 vítězné body (hráč A + samostatně B) s ohlášením vítěze, restartem a ochranou po konci hry.',
      slides: 7,
      duration: '1 vyučovací hodina',
      tags: ['duel na 3 body', 'dvě proměnné', 'stav hry'],
      led: ['00000', '00000', '10000', '10001', '10001']
    },
    {
      id: '05-postrehova-hra',
      num: '05',
      block: 'tlacitka',
      title: 'Postřehová hra (běžící tečka)',
      desc: 'Běžící světelný bod po prostředním řádku, chytání uprostřed, start logem a turnaj.',
      slides: 10,
      duration: '1–2 vyučovací hodiny',
      tags: ['pohyb po x', 'dotykové logo', 'skóre'],
      led: ['00100', '00000', '01110', '00000', '00100']
    },
    {
      id: '06-padajici-tecka',
      num: '06',
      block: 'tlacitka',
      title: 'Chyť padající tečku',
      desc: 'Samostatná navazující hra: tečka padá shora dolů po ose y a hráč ji chytá dole.',
      slides: 6,
      duration: '1 vyučovací hodina',
      tags: ['osa y', 'samostatný návrh', 'zrychlování'],
      led: ['00100', '00100', '00100', '00000', '01110']
    },
    {
      id: '07-vodovaha',
      num: '07',
      block: 'poloha',
      title: 'Digitální vodováha',
      desc: 'Rozpoznání náklonů ve všech směrech, rovina na stole, zvukový alarm a plynulá bublina.',
      slides: 6,
      duration: '1 vyučovací hodina',
      tags: ['akcelerometr', 'gesta polohy', 'rotace (°)'],
      led: ['11111', '10001', '10101', '10001', '11111']
    },
    {
      id: '08-kamen-nuzky-papir',
      num: '08',
      block: 'poloha',
      title: 'Kámen, nůžky, papír',
      desc: 'Náhodné losování při zatřesení, uložení volby do proměnné, podmínky K/N/P a hra ve dvojici.',
      slides: 6,
      duration: '1 vyučovací hodina',
      tags: ['zatřesení', 'náhodné číslo', '5×5 obrázky'],
      led: ['11001', '11010', '00100', '11010', '11001']
    },
    {
      id: '09-kalkulacka',
      num: '09',
      block: 'poloha',
      title: 'Kalkulačka na micro:bitu',
      desc: 'Zadávání čísel tlačítkem A (a samostatně B), sčítání a odčítání náklonem, porovnání A+B a dělení nulou.',
      slides: 7,
      duration: '1 vyučovací hodina',
      tags: ['počet A / B', 'výpočty náklonem', 'dělení 0'],
      led: ['00000', '11111', '00000', '11111', '00000']
    },
    {
      id: '10-kompas',
      num: '10',
      block: 'poloha',
      title: 'Kompas na micro:bitu',
      desc: 'Kalibrace senzoru, hodnoty 0°–359°, směrová růžice, světové strany i kompas pro nevidomé.',
      slides: 7,
      duration: '1–2 vyučovací hodiny',
      tags: ['kompas (°)', 'kalibrace', 'světové strany'],
      led: ['01111', '10000', '01110', '00001', '11110'],
      aid: {
        label: 'Růžice (PDF)',
        path: '../../pomucky/smerova-ruzice.pdf',
        external: true
      }
    },
    {
      id: '11-intenzita-svetla',
      num: '11',
      block: 'svetlo',
      title: 'Měření intenzity světla',
      desc: 'Senzor světla (0–255), hledání MAX/MIN, měření po 5 cm podle pravítka, graf a rozbor s AI.',
      slides: 6,
      duration: '1–2 vyučovací hodiny',
      tags: ['úroveň světla', 'měření po 5 cm', 'graf a AI'],
      led: ['10101', '01110', '11111', '01110', '10101'],
      aid: {
        label: 'Pravítko 60 cm',
        path: '../../pomucky/pravitko.html',
        external: false
      }
    },
    {
      id: '12-radio-zaklady',
      num: '12',
      block: 'sit',
      title: 'Rádiové spojení dvou micro:bitů',
      desc: 'Skupina rádia (0–255), přenos tam i zpět, mazání zatřesením, rozlišení tlačítek A/B přes receivedNumber, text přes A+B a pokus s kanálem 0.',
      slides: 8,
      duration: '1–2 vyučovací hodiny',
      tags: ['skupina rádia', 'receivedNumber', 'čísla × text'],
      led: ['00100', '01010', '10101', '00100', '00100']
    },
    {
      id: '13-vzdalene-pocitadlo',
      num: '13',
      block: 'sit',
      title: 'Vzdálené počítadlo (dálkový ovladač)',
      desc: 'Ovladač a vzdálená tabule: přičítání (+1) tlačítkem A, odečítání (−1) tlačítkem B, srovnání protokolů, ochrana nad 0 a reset přes A+B.',
      slides: 7,
      duration: '1 vyučovací hodina',
      tags: ['ovladač × tabule', 'přičti +1 / −1', 'reset A+B'],
      led: ['00100', '01110', '00100', '00000', '11111']
    },
    {
      id: '14-morseova-abeceda',
      num: '14',
      block: 'sit',
      title: 'Morseova abeceda přes rádio',
      desc: 'Bezdrátový telegraf se zvukem i LED: ladění splývajících teček (D/U), oddělovač písmen (TIE), řídicí kódy 0–3 a tajná šifrovací mise.',
      slides: 7,
      duration: '1–2 vyučovací hodiny',
      tags: ['tečka / čárka', 'řízení tempa', 'řídicí znaky'],
      led: ['00000', '00100', '00000', '11111', '00000'],
      aid: {
        label: 'Morseovka (A4)',
        path: '../../pomucky/morseovka.html',
        external: false
      }
    }
  ];

  var AIDS = [
    {
      id: 'smerova-ruzice',
      title: 'Směrová růžice k tisku (PDF)',
      desc: '4× kruhová směrová růžice (0°–360°, S/V/J/Z) na jednu stránku A4 k rozstříhání a položení na podlahu.',
      path: 'pomucky/smerova-ruzice.pdf',
      topicRef: 'K tématu 10 · Kompas',
      btnLabel: 'Otevřít PDF →',
      external: true
    },
    {
      id: 'pravitko',
      title: 'Skládací měřítko 60 cm k tisku',
      desc: 'Černobílá šablona A4 se dvěma přesnými měřítky 0–60 cm (po třech 20cm úsecích) pro měření světla.',
      path: 'pomucky/pravitko.html',
      topicRef: 'K tématu 11 · Intenzita světla',
      btnLabel: 'Otevřít pravítko →',
      external: false
    },
    {
      id: 'morseovka',
      title: 'Tabulka Morseovy abecedy a tajné kartičky (A4)',
      desc: '2× přehledná tabulka A–Z a 0–9 pro dvojice + 12 rozstříhatelných tajných zpráv ve 3 úrovních (včetně pastí D, U, TIE, TEN).',
      path: 'pomucky/morseovka.html',
      topicRef: 'K tématu 14 · Morseova abeceda',
      btnLabel: 'Otevřít tabulku a kartičky →',
      external: false
    }
  ];

  global.MicrobitCatalog = {
    BLOCKS: BLOCKS,
    TOPICS: TOPICS,
    AIDS: AIDS,
    getBlock: function (id) {
      return BLOCKS.find(function (b) { return b.id === id; }) || BLOCKS[0];
    },
    getTopicIndex: function (id) {
      return TOPICS.findIndex(function (t) { return t.id === id; });
    }
  };
})(window);
