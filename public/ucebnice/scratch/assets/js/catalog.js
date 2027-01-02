/* ==========================================================================
   Centrální katalog učebnice Scratch
   Jediné místo pro správu bloků, témat, časových dotací a pomůcek.
   ========================================================================== */

(function (global) {
  'use strict';

  var BLOCKS = [
    {
      id: 'projekty',
      num: '1',
      shortTitle: 'Projekty',
      title: '1. Projekty',
      desc: 'Komplexní hry a interaktivní nástroje — rozšíření Pero, zprávy mezi postavami, detekce barev a ovládání 2 hráčů.',
      color: '#ea580c',
      colorDark: '#c2410c',
      softBg: '#fff7ed'
    },
    {
      id: 'udalosti',
      num: '2',
      shortTitle: 'Události, vstupy',
      title: '2. Události a vstupy',
      desc: 'Reakce na klávesy, doteky postav, náhodná poloha a počítání skóre.',
      color: '#0d9488',
      colorDark: '#0f766e',
      softBg: '#f0fdfa'
    }
  ];

  var TOPICS = [
    {
      id: '01-kreslici-program',
      num: '01',
      block: 'projekty',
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
      block: 'projekty',
      title: 'Závody aut ve Scratchi',
      desc: 'Závodní okruh pro 2 hráče (šipky × W, A, D) se zpomalením na trávě, cílovou čárou, červenými překážkami a žlutým zrychlovačem.',
      slides: 10,
      duration: '1–2 vyučovací hodiny',
      tags: ['ovládání 2 hráčů', 'dotyk barev', 'překážky & turbo'],
      icon: 'race-car'
    },
    {
      id: '03-chytani-jablka',
      num: '03',
      block: 'udalosti',
      title: 'Chytání jablka',
      desc: 'Ovládání misky šipkami, padající jablko z náhodné pozice, dotek s miskou, proměnná skóre a nebezpečná padající postava.',
      slides: 9,
      duration: '1 vyučovací hodina',
      tags: ['události kláves', 'náhodná pozice x', 'proměnná skóre'],
      icon: 'apple-bowl'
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
