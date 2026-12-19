/* ==========================================================================
   Modulární generátor SVG grafiky pro micro:bit v2, bloky zobraz LED a diagramy
   Plně offline bez externích závislostí.
   ========================================================================== */

(function (global) {
  'use strict';

  var svgCounter = 0;

  /* Předdefinované 5×5 LED vzory */
  var PRESETS = {
    off:       ['00000', '00000', '00000', '00000', '00000'],
    all:       ['11111', '11111', '11111', '11111', '11111'],
    heart:     ['01010', '11111', '11111', '01110', '00100'],
    happy:     ['00000', '01010', '00000', '10001', '01110'],
    sad:       ['00000', '01010', '00000', '01110', '10001'],
    cross:     ['10001', '01010', '00100', '01010', '10001'],
    check:     ['00000', '00001', '00010', '10100', '01000'],
    level:     ['11111', '10001', '10201', '10001', '11111'],
    border:    ['11111', '10001', '10001', '10001', '11111'],
    square:    ['11111', '10001', '10001', '10001', '11111'],
    smallSq:   ['00000', '01110', '01110', '01110', '00000'],
    scissors:  ['11001', '11010', '00100', '11010', '11001'],
    diamond:   ['00100', '01110', '11111', '01110', '00100'],
    diamondInv:['11011', '10001', '00000', '10001', '11011'],
    arrowW:    ['00100', '01000', '11111', '01000', '00100'],
    arrowE:    ['00100', '00010', '11111', '00010', '00100'],
    arrowN:    ['00100', '01110', '10101', '00100', '00100'],
    arrowS:    ['00100', '00100', '10101', '01110', '00100'],
    midRow:    ['00000', '00000', '11111', '00000', '00000'],
    topRow:    ['11111', '00000', '00000', '00000', '00000'],
    centerDot: ['00000', '00000', '00200', '00000', '00000'],
    crosshair: ['00000', '00300', '03230', '00300', '00000'],
    dot02:     ['00000', '00000', '20000', '00000', '00000'],
    dotMove:   ['00000', '00000', '33200', '00000', '00000'],
    dotFall:   ['00300', '00300', '00200', '00000', '00000'],
    dotBottom: ['00000', '00000', '00000', '00300', '00200'],
    corner00:  ['20000', '00000', '00000', '00000', '00000'],
    letterM:   ['10001', '11011', '10101', '10001', '10001'],
    letterK:   ['10010', '10100', '11000', '10100', '10010'],
    letterN:   ['10001', '11001', '10101', '10011', '10001'],
    letterP:   ['11110', '10001', '11110', '10000', '10000'],
    letterA:   ['01110', '10001', '11111', '10001', '10001'],
    letterB:   ['11110', '10001', '11110', '10001', '11110'],
    letterS:   ['01111', '10000', '01110', '00001', '11110'],
    letterV:   ['10001', '10001', '10001', '01010', '00100'],
    letterJ:   ['00001', '00001', '00001', '10001', '01110'],
    letterZ:   ['11111', '00010', '00100', '01000', '11111'],
    eq:        ['00000', '11111', '00000', '11111', '00000'],
    num0:      ['01110', '10001', '10001', '10001', '01110'],
    num2:      ['11110', '00001', '01110', '10000', '11111'],
    num3:      ['11110', '00001', '01110', '00001', '11110'],
    num4:      ['10010', '10010', '11111', '00010', '00010'],
    num5:      ['11111', '10000', '11110', '00001', '11110'],
    qmark:     ['01110', '10001', '00110', '00000', '00100'],
    duelScore: ['00000', '00000', '10000', '10001', '10001']
  };

  function resolveGrid(leds) {
    if (Array.isArray(leds) && leds.length === 5) return leds;
    if (typeof leds === 'string' && PRESETS[leds]) return PRESETS[leds];
    return PRESETS.off;
  }

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildMicrobitSvg(cfg) {
    var glowId = 'mbGlow_' + (++svgCounter);
    var theme = cfg.theme || 'light';
    var w = cfg.width || 330;
    var grid = resolveGrid(cfg.leds);
    var accent = cfg.accent || '#2dd4bf';
    var rotateDeg = 0;
    if (cfg.tilt === 'left') rotateDeg = -11;
    else if (cfg.tilt === 'right') rotateDeg = 11;
    else if (cfg.tilt === 'shake') rotateDeg = -6;

    var boardStroke = theme === 'dark' ? '#cbd5e1' : '#0f172a';
    var pressA = cfg.press === 'A' || cfg.press === 'AB';
    var pressB = cfg.press === 'B' || cfg.press === 'AB';
    var pressLogo = cfg.press === 'logo';

    var ledsMarkup = '';
    if (cfg.text) {
      /* Číselný nebo textový výpis místo jednotlivých teček (např. "Ahoj", "90", "185") */
      var fontSize = String(cfg.text).length <= 2 ? 52 : (String(cfg.text).length === 3 ? 40 : 32);
      ledsMarkup += '<g opacity="0.22">';
      for (var ry = 0; ry < 5; ry++) {
        for (var rx = 0; rx < 5; rx++) {
          ledsMarkup += '<rect x="' + (125.5 + rx * 25) + '" y="' + (92.5 + ry * 25) + '" width="9" height="15" rx="4.5" fill="#475569"/>';
        }
      }
      ledsMarkup += '</g>';
      ledsMarkup += '<text x="180" y="164" text-anchor="middle" fill="#fb7185" font-family="JetBrains Mono, Consolas, monospace" font-size="' + fontSize + '" font-weight="800" filter="url(#' + glowId + ')">' + escapeXml(cfg.text) + '</text>';
    } else {
      for (var y = 0; y < 5; y++) {
        var row = grid[y] || '00000';
        for (var x = 0; x < 5; x++) {
          var ch = row[x] || '0';
          var cx = 125.5 + x * 25;
          var cy = 92.5 + y * 25;
          if (ch === '1') {
            ledsMarkup += '<rect x="' + cx + '" y="' + cy + '" width="9" height="15" rx="4.5" fill="#ef4444" filter="url(#' + glowId + ')"/>';
            ledsMarkup += '<rect x="' + (cx + 2.2) + '" y="' + (cy + 3) + '" width="4.6" height="9" rx="2.3" fill="#fecaca" opacity="0.7"/>';
          } else if (ch === '2') {
            ledsMarkup += '<circle cx="' + (cx + 4.5) + '" cy="' + (cy + 7.5) + '" r="11" fill="#fb7185" opacity="0.32"/>';
            ledsMarkup += '<rect x="' + cx + '" y="' + cy + '" width="9" height="15" rx="4.5" fill="#ff2e4c" filter="url(#' + glowId + ')"/>';
            ledsMarkup += '<rect x="' + (cx + 2) + '" y="' + (cy + 2.5) + '" width="5" height="10" rx="2.5" fill="#ffffff" opacity="0.88"/>';
          } else if (ch === '3') {
            ledsMarkup += '<rect x="' + cx + '" y="' + cy + '" width="9" height="15" rx="4.5" fill="#991b1b" opacity="0.85"/>';
          } else {
            ledsMarkup += '<rect x="' + cx + '" y="' + cy + '" width="9" height="15" rx="4.5" fill="#334155"/>';
          }
        }
      }
    }

    var coordsMarkup = '';
    if (cfg.coords) {
      coordsMarkup += '<g font-family="JetBrains Mono, Consolas, monospace" font-size="11" font-weight="700" fill="#94a3b8">';
      for (var ci = 0; ci < 5; ci++) {
        coordsMarkup += '<text x="' + (130 + ci * 25) + '" y="84" text-anchor="middle">' + ci + '</text>';
        coordsMarkup += '<text x="112" y="' + (104 + ci * 25) + '" text-anchor="end">' + ci + '</text>';
      }
      coordsMarkup += '<text x="252" y="84" fill="#2dd4bf">x</text>';
      coordsMarkup += '<text x="110" y="220" text-anchor="end" fill="#2dd4bf">y</text>';
      coordsMarkup += '</g>';
    }

    /* Zvýraznění stisku tlačítka nebo loga */
    var pressMarkup = '';
    if (pressA) {
      pressMarkup += '<circle cx="76" cy="144" r="24" fill="none" stroke="#2dd4bf" stroke-width="4" stroke-dasharray="6 4"/>';
    }
    if (pressB) {
      pressMarkup += '<circle cx="284" cy="144" r="24" fill="none" stroke="#2dd4bf" stroke-width="4" stroke-dasharray="6 4"/>';
    }
    if (pressLogo) {
      pressMarkup += '<ellipse cx="180" cy="58" rx="34" ry="18" fill="none" stroke="#fbbf24" stroke-width="4" stroke-dasharray="6 4"/>';
    }

    /* Piny na spodní hraně */
    var pins = [
      { x: 64, label: '0' },
      { x: 118, label: '1' },
      { x: 172, label: '2' },
      { x: 226, label: '3V' },
      { x: 280, label: 'GND' }
    ];
    var pinsMarkup = '';
    for (var pi = 0; pi < pins.length; pi++) {
      var p = pins[pi];
      pinsMarkup += '<rect x="' + (p.x - 12) + '" y="230" width="24" height="24" rx="5" fill="#eab308"/>';
      pinsMarkup += '<circle cx="' + p.x + '" cy="242" r="7" fill="#1e293b" stroke="#fde047" stroke-width="2"/>';
      pinsMarkup += '<text x="' + p.x + '" y="225" text-anchor="middle" fill="#eab308" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">' + p.label + '</text>';
    }

    /* Doprovodné efekty mimo tělo desky (náklon, zatřesení, zvuk, světlo) */
    var fxMarkup = '';
    if (cfg.tilt === 'left') {
      fxMarkup += '<path d="M26 112 Q14 144 26 176" fill="none" stroke="#0d9488" stroke-width="5" stroke-linecap="round"/>';
      fxMarkup += '<polygon points="26,184 16,166 35,168" fill="#0d9488"/>';
    } else if (cfg.tilt === 'right') {
      fxMarkup += '<path d="M334 112 Q346 144 334 176" fill="none" stroke="#0d9488" stroke-width="5" stroke-linecap="round"/>';
      fxMarkup += '<polygon points="334,184 325,168 344,166" fill="#0d9488"/>';
    } else if (cfg.tilt === 'shake') {
      fxMarkup += '<path d="M22 104 Q12 140 22 176 M10 116 Q2 140 10 164" fill="none" stroke="#0d9488" stroke-width="4.5" stroke-linecap="round"/>';
      fxMarkup += '<path d="M338 104 Q348 140 338 176 M350 116 Q358 140 350 164" fill="none" stroke="#0d9488" stroke-width="4.5" stroke-linecap="round"/>';
    } else if (cfg.tilt === 'updown') {
      fxMarkup += '<path d="M20 96 L20 192" stroke="#0d9488" stroke-width="5" stroke-linecap="round"/>';
      fxMarkup += '<polygon points="20,84 12,100 28,100" fill="#0d9488"/>';
      fxMarkup += '<polygon points="20,204 12,188 28,188" fill="#0d9488"/>';
      fxMarkup += '<path d="M340 96 L340 192" stroke="#0d9488" stroke-width="5" stroke-linecap="round"/>';
      fxMarkup += '<polygon points="340,84 332,100 348,100" fill="#0d9488"/>';
      fxMarkup += '<polygon points="340,204 332,188 348,188" fill="#0d9488"/>';
    }

    if (cfg.sound) {
      var sColor = cfg.sound === 'low' ? '#ef4444' : '#0d9488';
      fxMarkup += '<g stroke="' + sColor + '" fill="none" stroke-width="4" stroke-linecap="round">';
      fxMarkup += '<path d="M326 62 Q340 76 326 90"/>';
      fxMarkup += '<path d="M336 52 Q356 76 336 100"/>';
      fxMarkup += '</g>';
      fxMarkup += '<text x="334" y="42" fill="' + sColor + '" font-size="24" font-weight="700">♪</text>';
    }

    if (cfg.light) {
      fxMarkup += '<g stroke="#f59e0b" stroke-width="4" stroke-linecap="round">';
      fxMarkup += '<circle cx="44" cy="36" r="14" fill="#fbbf24" stroke="#d97706" stroke-width="3"/>';
      fxMarkup += '<line x1="62" y1="48" x2="108" y2="82"/>';
      fxMarkup += '<line x1="68" y1="34" x2="114" y2="54"/>';
      fxMarkup += '<line x1="50" y1="56" x2="88" y2="104"/>';
      fxMarkup += '</g>';
    }

    var badgeMarkup = '';
    if (cfg.badge) {
      badgeMarkup =
        '<g transform="translate(180, 276)">' +
          '<rect x="-78" y="-14" width="156" height="28" rx="14" fill="' + (theme === 'dark' ? '#1e293b' : '#0f172a') + '" stroke="' + accent + '" stroke-width="2"/>' +
          '<text x="0" y="5" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, Consolas, monospace" font-size="14" font-weight="700">' + escapeXml(cfg.badge) + '</text>' +
        '</g>';
    }

    var transformAttr = rotateDeg ? ' transform="rotate(' + rotateDeg + ' 180 146)"' : '';

    return (
      '<svg viewBox="0 0 360 296" width="' + w + '" style="max-width:100%;height:auto;display:block;" role="img" aria-label="' + escapeXml(cfg.aria || 'Ukázka micro:bitu') + '">' +
        '<defs>' +
          '<filter id="' + glowId + '" x="-30%" y="-30%" width="160%" height="160%">' +
            '<feGaussianBlur stdDeviation="2.5" result="blur"/>' +
            '<feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>' +
          '</filter>' +
        '</defs>' +
        '<g' + transformAttr + '>' +
          /* Tělo desky */
          '<rect x="40" y="34" width="280" height="222" rx="28" fill="#1e293b" stroke="' + boardStroke + '" stroke-width="5"/>' +
          /* Dekorativní barevný roh micro:bitu */
          '<path d="M68 37 L108 37 L84 62 L66 62 Z" fill="' + accent + '" opacity="0.88"/>' +
          '<path d="M43 68 L68 37 L68 68 Z" fill="' + accent + '" opacity="0.55"/>' +
          /* Zlaté dotykové logo v2 */
          '<ellipse cx="180" cy="58" rx="24" ry="11" fill="#eab308" stroke="#0f172a" stroke-width="3"/>' +
          '<circle cx="171" cy="58" r="3.2" fill="#0f172a"/>' +
          '<circle cx="189" cy="58" r="3.2" fill="#0f172a"/>' +
          /* Tlačítko A */
          '<rect x="58" y="126" width="36" height="36" rx="8" fill="#334155" stroke="#0f172a" stroke-width="3"/>' +
          '<circle cx="76" cy="144" r="10" fill="' + (pressA ? '#2dd4bf' : '#0f172a') + '"/>' +
          '<text x="76" y="180" text-anchor="middle" fill="#cbd5e1" font-family="Space Grotesk, sans-serif" font-size="14" font-weight="700">A</text>' +
          /* Tlačítko B */
          '<rect x="266" y="126" width="36" height="36" rx="8" fill="#334155" stroke="#0f172a" stroke-width="3"/>' +
          '<circle cx="284" cy="144" r="10" fill="' + (pressB ? '#2dd4bf' : '#0f172a') + '"/>' +
          '<text x="284" y="180" text-anchor="middle" fill="#cbd5e1" font-family="Space Grotesk, sans-serif" font-size="14" font-weight="700">B</text>' +
          /* Rámeček LED displeje */
          '<rect x="114" y="85" width="132" height="130" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2.5"/>' +
          ledsMarkup +
          coordsMarkup +
          pressMarkup +
          pinsMarkup +
        '</g>' +
        fxMarkup +
        badgeMarkup +
      '</svg>'
    );
  }

  /* Doplňkové vektorové diagramy (směrová růžice, graf světla, měření, proměnná) */
  function buildDiagramSvg(type) {
    if (type === 'compass-vz') {
      return (
        '<svg viewBox="0 0 320 300" width="290" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Rozdělení kruhu na východ a západ">' +
          '<circle cx="160" cy="150" r="102" fill="#ffffff" stroke="#0f172a" stroke-width="3.5"/>' +
          '<path d="M160 48 A102 102 0 0 1 160 252 Z" fill="#ccfbf1"/>' +
          '<path d="M160 48 A102 102 0 0 0 160 252 Z" fill="#fef3c7"/>' +
          '<line x1="160" y1="44" x2="160" y2="256" stroke="#0f172a" stroke-width="3" stroke-dasharray="6 5"/>' +
          '<circle cx="160" cy="150" r="102" fill="none" stroke="#0f172a" stroke-width="3.5"/>' +
          '<text x="208" y="160" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="38" font-weight="700" fill="#0f766e">V</text>' +
          '<text x="208" y="182" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#0f766e">0°–179°</text>' +
          '<text x="112" y="160" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="38" font-weight="700" fill="#b45309">Z</text>' +
          '<text x="112" y="182" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#b45309">180°–359°</text>' +
          '<text x="160" y="32" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="15" font-weight="700" fill="#0f172a">0° / 360° (S)</text>' +
          '<text x="160" y="280" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="15" font-weight="700" fill="#0f172a">180° (J)</text>' +
          '<text x="286" y="155" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#475569">90°</text>' +
          '<text x="32" y="155" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#475569">270°</text>' +
        '</svg>'
      );
    }

    if (type === 'compass-4' || type === 'compass-8') {
      var show8 = type === 'compass-8';
      return (
        '<svg viewBox="0 0 340 310" width="315" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Směrová růžice 0 až 360 stupňů">' +
          '<circle cx="170" cy="155" r="108" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>' +
          '<line x1="94" y1="79" x2="246" y2="231" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 4"/>' +
          '<line x1="246" y1="79" x2="94" y2="231" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 4"/>' +
          /* Hvězda růžice */
          '<polygon points="170,58 186,139 170,155 154,139" fill="#ef4444"/>' +
          '<polygon points="170,252 186,171 170,155 154,171" fill="#334155"/>' +
          '<polygon points="267,155 186,171 170,155 186,139" fill="#0d9488"/>' +
          '<polygon points="73,155 154,171 170,155 154,139" fill="#64748b"/>' +
          '<circle cx="170" cy="155" r="10" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>' +
          /* Hlavní směry */
          '<text x="170" y="24" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="22" font-weight="700" fill="#ef4444">S · 0°/360°</text>' +
          '<text x="170" y="294" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="20" font-weight="700" fill="#0f172a">J · 180°</text>' +
          '<text x="312" y="162" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="20" font-weight="700" fill="#0d9488">V 90°</text>' +
          '<text x="28" y="162" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="20" font-weight="700" fill="#0f172a">270° Z</text>' +
          /* Hranice 45° / 135° / 225° / 315° */
          '<text x="268" y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700" fill="#475569">' + (show8 ? 'SV 45°' : '45°') + '</text>' +
          '<text x="268" y="250" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700" fill="#475569">' + (show8 ? 'JV 135°' : '135°') + '</text>' +
          '<text x="72" y="250" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700" fill="#475569">' + (show8 ? 'JZ 225°' : '225°') + '</text>' +
          '<text x="72" y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700" fill="#475569">' + (show8 ? 'SZ 315°' : '315°') + '</text>' +
        '</svg>'
      );
    }

    if (type === 'light-chart') {
      return (
        '<svg viewBox="0 0 360 270" width="340" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Graf poklesu intenzity světla se vzdáleností">' +
          '<rect x="10" y="10" width="340" height="250" rx="16" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>' +
          /* Mřížka */
          '<g stroke="#e2e8f0" stroke-width="1.5">' +
            '<line x1="60" y1="60" x2="325" y2="60"/>' +
            '<line x1="60" y1="110" x2="325" y2="110"/>' +
            '<line x1="60" y1="160" x2="325" y2="160"/>' +
            '<line x1="60" y1="210" x2="325" y2="210"/>' +
          '</g>' +
          /* Osy */
          '<line x1="60" y1="36" x2="60" y2="214" stroke="#0f172a" stroke-width="3"/>' +
          '<line x1="56" y1="210" x2="328" y2="210" stroke="#0f172a" stroke-width="3"/>' +
          '<polygon points="60,28 54,40 66,40" fill="#0f172a"/>' +
          '<polygon points="335,210 323,204 323,216" fill="#0f172a"/>' +
          /* Křivka poklesu */
          '<path d="M76 52 Q125 148 210 182 T312 198" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>' +
          /* Naměřené body */
          '<g fill="#ef4444" stroke="#ffffff" stroke-width="2">' +
            '<circle cx="76" cy="52" r="6"/>' +
            '<circle cx="114" cy="112" r="6"/>' +
            '<circle cx="152" cy="152" r="6"/>' +
            '<circle cx="190" cy="174" r="6"/>' +
            '<circle cx="228" cy="186" r="6"/>' +
            '<circle cx="266" cy="193" r="6"/>' +
            '<circle cx="304" cy="198" r="6"/>' +
          '</g>' +
          /* Popisky os */
          '<text x="48" y="42" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#475569">255</text>' +
          '<text x="48" y="214" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#475569">0</text>' +
          '<text x="20" y="130" transform="rotate(-90 20 130)" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="#0f172a">Úroveň světla</text>' +
          '<text x="195" y="244" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="#0f172a">Vzdálenost (cm)</text>' +
          '<g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">' +
            '<text x="76" y="227">5</text><text x="114" y="227">10</text><text x="152" y="227">15</text><text x="190" y="227">20</text><text x="228" y="227">25</text><text x="266" y="227">30</text><text x="304" y="227">35</text>' +
          '</g>' +
        '</svg>'
      );
    }

    if (type === 'light-measure') {
      return (
        '<svg viewBox="0 0 380 230" width="360" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Schéma měření svítilnou podle pravítka">' +
          /* Kužel světla */
          '<polygon points="92,72 256,42 256,128 92,98" fill="#fef08a" opacity="0.65"/>' +
          /* Mobil / svítilna */
          '<rect x="20" y="42" width="54" height="92" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>' +
          '<rect x="27" y="52" width="40" height="68" rx="4" fill="#334155"/>' +
          '<rect x="74" y="74" width="18" height="22" rx="4" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>' +
          '<text x="47" y="154" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="#475569">Svítilna</text>' +
          /* Micro:bit naproti svítilně */
          '<rect x="252" y="46" width="96" height="78" rx="12" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>' +
          '<rect x="278" y="64" width="44" height="42" rx="5" fill="#0f172a"/>' +
          '<text x="300" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="20" font-weight="700" fill="#fb7185">142</text>' +
          '<text x="300" y="144" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="700" fill="#475569">micro:bit</text>' +
          /* Pravítko dole */
          '<rect x="76" y="168" width="240" height="36" rx="5" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' +
          '<g stroke="#92400e" stroke-width="2">' +
            '<line x1="92" y1="168" x2="92" y2="184"/><line x1="132" y1="168" x2="132" y2="184"/>' +
            '<line x1="172" y1="168" x2="172" y2="184"/><line x1="212" y1="168" x2="212" y2="184"/>' +
            '<line x1="252" y1="168" x2="252" y2="184"/><line x1="292" y1="168" x2="292" y2="184"/>' +
          '</g>' +
          '<g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#78350f" text-anchor="middle">' +
            '<text x="92" y="198">0</text><text x="132" y="198">5</text><text x="172" y="198">10</text>' +
            '<text x="212" y="198">15</text><text x="252" y="198">20</text><text x="292" y="198">25 cm</text>' +
          '</g>' +
        '</svg>'
      );
    }

    if (type === 'var-box') {
      return (
        '<svg viewBox="0 0 320 260" width="290" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Proměnná jako krabička na hodnotu">' +
          /* Šipky hodnot 0, 1, 2 do krabičky */
          '<text x="160" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="26" font-weight="700" fill="#7c3aed">0 · 1 · 2</text>' +
          '<path d="M160 50 L160 92" stroke="#0d9488" stroke-width="5" stroke-linecap="round"/>' +
          '<polygon points="160,104 150,86 170,86" fill="#0d9488"/>' +
          /* Krabička */
          '<polygon points="64,122 104,98 256,98 216,122" fill="#fde68a" stroke="#92400e" stroke-width="3"/>' +
          '<rect x="64" y="122" width="152" height="104" rx="6" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>' +
          '<polygon points="216,122 256,98 256,202 216,226" fill="#d97706" stroke="#92400e" stroke-width="3"/>' +
          /* Štítek proměnné */
          '<rect x="86" y="150" width="108" height="44" rx="10" fill="#dc143c" stroke="#ffffff" stroke-width="2.5"/>' +
          '<text x="140" y="179" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="22" font-weight="700" fill="#ffffff">volba</text>' +
        '</svg>'
      );
    }

    return '';
  }

  /* Hydratace mini 5×5 LED matice uvnitř bloků zobraz LED */
  function hydrateLedBlocks(root) {
    var nodes = (root || document).querySelectorAll('[data-led]');
    nodes.forEach(function (el) {
      var rows = el.getAttribute('data-led').split(',');
      var html = '';
      for (var y = 0; y < 5; y++) {
        var r = (rows[y] || '00000').trim();
        for (var x = 0; x < 5; x++) {
          html += '<span class="led-cell' + (r[x] === '1' ? ' on' : '') + '"></span>';
        }
      }
      el.innerHTML = html;
    });
  }

  function hydrateAll(root) {
    var scope = root || document;

    scope.querySelectorAll('[data-mb]').forEach(function (el) {
      try {
        var cfg = JSON.parse(el.getAttribute('data-mb'));
        el.innerHTML = buildMicrobitSvg(cfg);
      } catch (err) {
        console.error('Chyba při vykreslení micro:bit SVG:', err);
      }
    });

    scope.querySelectorAll('[data-diag]').forEach(function (el) {
      var type = el.getAttribute('data-diag');
      el.innerHTML = buildDiagramSvg(type);
    });

    hydrateLedBlocks(scope);
  }

  global.MicrobitSvg = {
    hydrateAll: hydrateAll,
    buildMicrobitSvg: buildMicrobitSvg
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { hydrateAll(document); });
  } else {
    hydrateAll(document);
  }
})(window);
