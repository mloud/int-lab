/* ==========================================================================
   Centrální katalog učebnice Scratch
   Jediné místo pro správu bloků, témat, časových dotací a pomůcek.
   ========================================================================== */

(function (global) {
  'use strict';

  var BLOCKS = [
    {
      id: 'tvorba',
      num: '1',
      shortTitle: 'Pero a kreslení',
      title: '1. Grafika, pero a interaktivní nástroje',
      desc: 'Rozšíření Pero, práce s kostýmy, komunikace postav přes zprávy a ovládání myší.',
      color: '#ea580c',
      colorDark: '#c2410c',
      softBg: '#fff7ed'
    },
    {
      id: 'hry',
      num: '2',
      shortTitle: 'Hry a pohyb',
      title: '2. Arkádové hry a ovládání postav',
      desc: 'Ovládání klávesami, detekce barev a kolizí, fyzika prostředí a hry pro 2 hráče.',
      color: '#2563eb',
      colorDark: '#1d4ed8',
      softBg: '#eff6ff'
    }
  ];

  var TOPICS = [
    {
      id: '01-kreslici-program',
      num: '01',
      block: 'tvorba',
      title: 'Kreslící program ve Scratchi',
      desc: 'Vlastní malování s tužkou za myší, tlačítkem SMAŽ, paletou barev přes zprávy, tloušťkou čáry (+ / − / R) a gumou.',
      slides: 10,
      duration: '1–2 vyučovací hodiny',
      tags: ['rozšíření Pero', 'zprávy mezi postavami', 'kostýmy Tužka & Guma'],
      icon: 'pencil-palette'
    },
    {
      id: '02-zavody-aut',
      num: '02',
      block: 'hry',
      title: 'Závody aut ve Scratchi',
      desc: 'Závodní okruh pro 2 hráče (šipky × W, A, D) se zpomalením na trávě, cílovou čárou, červenými překážkami a žlutým zrychlovačem.',
      slides: 10,
      duration: '1–2 vyučovací hodiny',
      tags: ['ovládání 2 hráčů', 'dotyk barev', 'překážky & turbo'],
      icon: 'race-car'
    }
  ];

  var AIDS = [];

  global.ScratchCatalog = {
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
