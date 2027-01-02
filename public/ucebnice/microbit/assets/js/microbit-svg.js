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

    /* Pomocník pro kompaktní vykreslení mini micro:bitu uvnitř síťových diagramů */
    function miniBoard(x, y, opts) {
      var o = opts || {};
      var accent = o.accent || '#ec4899';
      var border = o.dark ? '#cbd5e1' : '#0f172a';
      var labelColor = o.dark ? '#e2e8f0' : '#0f172a';
      var subColor = o.dark ? '#94a3b8' : '#64748b';
      var dispText = o.text || '';
      var fontSize = dispText.length <= 1 ? 26 : (dispText.length <= 2 ? 22 : (dispText.length <= 4 ? 15 : 12));
      var pA = o.press === 'A' || o.press === 'AB';
      var pB = o.press === 'B' || o.press === 'AB';
      var html = '<g transform="translate(' + x + ',' + y + ')">';
      html += '<rect x="0" y="0" width="132" height="106" rx="14" fill="#1e293b" stroke="' + border + '" stroke-width="3"/>';
      html += '<path d="M14 2 L36 2 L24 15 L14 15 Z" fill="' + accent + '" opacity="0.9"/>';
      /* Logo */
      html += '<ellipse cx="66" cy="13" rx="11" ry="5" fill="#eab308" stroke="#0f172a" stroke-width="1.5"/>';
      /* Tlačítko A */
      html += '<rect x="8" y="42" width="18" height="18" rx="4" fill="#334155" stroke="#0f172a" stroke-width="1.8"/>';
      html += '<circle cx="17" cy="51" r="4.8" fill="' + (pA ? '#2dd4bf' : '#0f172a') + '"/>';
      if (pA) html += '<circle cx="17" cy="51" r="12" fill="none" stroke="#2dd4bf" stroke-width="2.5" stroke-dasharray="3.5 2.5"/>';
      html += '<text x="17" y="71" text-anchor="middle" fill="#cbd5e1" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="800">A</text>';
      /* Tlačítko B */
      html += '<rect x="106" y="42" width="18" height="18" rx="4" fill="#334155" stroke="#0f172a" stroke-width="1.8"/>';
      html += '<circle cx="115" cy="51" r="4.8" fill="' + (pB ? '#2dd4bf' : '#0f172a') + '"/>';
      if (pB) html += '<circle cx="115" cy="51" r="12" fill="none" stroke="#2dd4bf" stroke-width="2.5" stroke-dasharray="3.5 2.5"/>';
      html += '<text x="115" y="71" text-anchor="middle" fill="#cbd5e1" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="800">B</text>';
      /* LED obrazovka */
      html += '<rect x="34" y="25" width="64" height="58" rx="8" fill="#0f172a" stroke="#334155" stroke-width="1.8"/>';
      if (dispText) {
        html += '<text x="66" y="' + (dispText.length <= 2 ? 63 : 59) + '" text-anchor="middle" fill="' + (o.textColor || '#fb7185') + '" font-family="JetBrains Mono, Consolas, monospace" font-size="' + fontSize + '" font-weight="800">' + escapeXml(dispText) + '</text>';
      } else {
        for (var ry = 0; ry < 5; ry++) {
          for (var rx = 0; rx < 5; rx++) {
            html += '<rect x="' + (41 + rx * 11) + '" y="' + (31 + ry * 10) + '" width="4.5" height="6.5" rx="2" fill="#334155"/>';
          }
        }
      }
      /* Spodní piny */
      for (var pi = 0; pi < 5; pi++) {
        html += '<rect x="' + (14 + pi * 23) + '" y="94" width="12" height="12" rx="3" fill="#eab308"/>';
      }
      if (o.title) {
        html += '<text x="66" y="126" text-anchor="middle" fill="' + labelColor + '" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800">' + escapeXml(o.title) + '</text>';
      }
      if (o.sub) {
        html += '<text x="66" y="143" text-anchor="middle" fill="' + subColor + '" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">' + escapeXml(o.sub) + '</text>';
      }
      html += '</g>';
      return html;
    }

    if (type === 'radio-hero') {
      return (
        '<svg viewBox="0 0 430 270" width="420" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Dva micro:bity propojené rádiovým signálem">' +
          miniBoard(14, 72, { dark: true, accent: '#ec4899', press: 'A', text: '0', textColor: '#38bdf8', title: 'micro:bit 1', sub: 'Skupina 7' }) +
          miniBoard(284, 72, { dark: true, accent: '#2dd4bf', text: 'A', textColor: '#fb7185', title: 'micro:bit 2', sub: 'Skupina 7' }) +
          /* Rádiové vlny uprostřed */
          '<g fill="none" stroke-linecap="round">' +
            '<path d="M168 104 Q182 125 168 146" stroke="#ec4899" stroke-width="4" opacity="0.95"/>' +
            '<path d="M182 94 Q202 125 182 156" stroke="#f472b6" stroke-width="3.5" opacity="0.78"/>' +
            '<path d="M262 104 Q248 125 262 146" stroke="#2dd4bf" stroke-width="4" opacity="0.95"/>' +
            '<path d="M248 94 Q228 125 248 156" stroke="#5eead4" stroke-width="3.5" opacity="0.78"/>' +
          '</g>' +
          '<circle cx="215" cy="125" r="14" fill="rgba(236,72,153,0.18)" stroke="#f472b6" stroke-width="2.5"/>' +
          '<circle cx="215" cy="125" r="5" fill="#f472b6"/>' +
          /* Horní štítek kanálu */
          '<rect x="115" y="18" width="200" height="32" rx="16" fill="rgba(236,72,153,0.18)" stroke="#f472b6" stroke-width="2"/>' +
          '<text x="215" y="39" text-anchor="middle" fill="#fbcfe8" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">RÁDIO · SKUPINA 7</text>' +
          /* Spodní štítek */
          '<rect x="98" y="230" width="234" height="28" rx="14" fill="#1e293b" stroke="#2dd4bf" stroke-width="1.8"/>' +
          '<text x="215" y="249" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">Čísla (0 / 1) · Text ("AHOJ")</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-oneway') {
      return (
        '<svg viewBox="0 0 430 245" width="420" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Jednosměrný přenos z vysílače do přijímače">' +
          /* Štítek společné skupiny */
          '<rect x="118" y="10" width="194" height="30" rx="15" fill="#fdf2f8" stroke="#ec4899" stroke-width="2"/>' +
          '<text x="215" y="30" text-anchor="middle" fill="#be185d" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">Stejná skupina rádia</text>' +
          miniBoard(12, 62, { accent: '#db2777', press: 'A', text: '', title: 'Vysílač', sub: 'Stisk A → odešli 0' }) +
          miniBoard(286, 62, { accent: '#0d9488', text: 'A', title: 'Přijímač', sub: 'Příjem → zobraz "A"' }) +
          /* Šipka přenosu vpravo */
          '<line x1="156" y1="115" x2="262" y2="115" stroke="#db2777" stroke-width="4.5" stroke-dasharray="7 5" stroke-linecap="round"/>' +
          '<polygon points="274,115 256,105 256,125" fill="#db2777"/>' +
          '<rect x="174" y="84" width="82" height="24" rx="12" fill="#db2777"/>' +
          '<text x="215" y="100" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">číslo 0</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-twoway') {
      return (
        '<svg viewBox="0 0 430 258" width="420" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Obousměrná komunikace dvou micro:bitů a mazání zatřesením">' +
          '<rect x="104" y="8" width="222" height="30" rx="15" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>' +
          '<text x="215" y="28" text-anchor="middle" fill="#0f766e" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800">Stejný program v obou deskách</text>' +
          miniBoard(12, 56, { accent: '#db2777', press: 'A', text: 'A', title: 'micro:bit 1', sub: 'Vysílá i přijímá' }) +
          miniBoard(286, 56, { accent: '#db2777', press: 'A', text: 'A', title: 'micro:bit 2', sub: 'Vysílá i přijímá' }) +
          /* Horní šipka doprava */
          '<line x1="156" y1="95" x2="262" y2="95" stroke="#db2777" stroke-width="4" stroke-linecap="round"/>' +
          '<polygon points="274,95 258,86 258,104" fill="#db2777"/>' +
          '<text x="215" y="85" text-anchor="middle" fill="#be185d" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">A → 0</text>' +
          /* Spodní šipka doleva */
          '<line x1="274" y1="126" x2="168" y2="126" stroke="#0d9488" stroke-width="4" stroke-linecap="round"/>' +
          '<polygon points="156,126 172,117 172,135" fill="#0d9488"/>' +
          '<text x="215" y="145" text-anchor="middle" fill="#0f766e" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">0 ← A</text>' +
          /* Spodní lišta zatřesení */
          '<rect x="74" y="218" width="282" height="30" rx="15" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>' +
          '<text x="215" y="238" text-anchor="middle" fill="#b45309" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800">↔ Zatřesení na desce = vymaž displej</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-ab-num') {
      return (
        '<svg viewBox="0 0 430 250" width="420" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Odesílání dvou různých čísel a zobrazení proměnné receivedNumber">' +
          miniBoard(12, 54, { accent: '#db2777', press: 'AB', text: '0/1', textColor: '#38bdf8', title: 'Vysílač', sub: 'A → 0   |   B → 1' }) +
          miniBoard(286, 54, { accent: '#2563eb', text: '1', textColor: '#fb7185', title: 'Přijímač', sub: 'zobraz číslo' }) +
          /* Dvě větve přenosu */
          '<path d="M154 90 Q215 72 266 92" fill="none" stroke="#db2777" stroke-width="3.5" stroke-dasharray="6 4"/>' +
          '<polygon points="276,95 260,85 262,102" fill="#db2777"/>' +
          '<rect x="180" y="55" width="70" height="22" rx="11" fill="#db2777"/>' +
          '<text x="215" y="70" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">A → 0</text>' +
          '<path d="M154 126 Q215 144 266 124" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-dasharray="6 4"/>' +
          '<polygon points="276,121 262,114 260,131" fill="#2563eb"/>' +
          '<rect x="180" y="138" width="70" height="22" rx="11" fill="#2563eb"/>' +
          '<text x="215" y="153" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">B → 1</text>' +
          /* Pilulka receivedNumber */
          '<rect x="108" y="212" width="214" height="30" rx="15" fill="#dc1f46" stroke="#ffffff" stroke-width="2"/>' +
          '<text x="215" y="232" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">receivedNumber = 0 / 1</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-ab-letter') {
      return (
        '<svg viewBox="0 0 420 264" width="410" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Překlad přijatého čísla 0 na písmeno A a čísla 1 na písmeno B">' +
          /* Řádek A -> 0 -> A */
          '<rect x="10" y="12" width="400" height="110" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>' +
          '<rect x="28" y="42" width="84" height="50" rx="12" fill="#1e293b" stroke="#db2777" stroke-width="2.5"/>' +
          '<text x="70" y="63" text-anchor="middle" fill="#94a3b8" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700">STISK</text>' +
          '<text x="70" y="83" text-anchor="middle" fill="#2dd4bf" font-family="JetBrains Mono, monospace" font-size="20" font-weight="800">A</text>' +
          '<line x1="118" y1="67" x2="176" y2="67" stroke="#db2777" stroke-width="3.5" stroke-dasharray="5 4"/>' +
          '<polygon points="185,67 172,60 172,74" fill="#db2777"/>' +
          '<rect x="190" y="45" width="76" height="44" rx="22" fill="#fdf2f8" stroke="#db2777" stroke-width="2.5"/>' +
          '<text x="228" y="73" text-anchor="middle" fill="#be185d" font-family="JetBrains Mono, monospace" font-size="18" font-weight="800">0</text>' +
          '<line x1="272" y1="67" x2="314" y2="67" stroke="#0d9488" stroke-width="3.5"/>' +
          '<polygon points="323,67 310,60 310,74" fill="#0d9488"/>' +
          '<rect x="328" y="34" width="66" height="66" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2.5"/>' +
          '<text x="361" y="79" text-anchor="middle" fill="#fb7185" font-family="JetBrains Mono, monospace" font-size="34" font-weight="800">A</text>' +
          /* Řádek B -> 1 -> B */
          '<rect x="10" y="140" width="400" height="110" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>' +
          '<rect x="28" y="170" width="84" height="50" rx="12" fill="#1e293b" stroke="#2563eb" stroke-width="2.5"/>' +
          '<text x="70" y="191" text-anchor="middle" fill="#94a3b8" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700">STISK</text>' +
          '<text x="70" y="211" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="20" font-weight="800">B</text>' +
          '<line x1="118" y1="195" x2="176" y2="195" stroke="#2563eb" stroke-width="3.5" stroke-dasharray="5 4"/>' +
          '<polygon points="185,195 172,188 172,202" fill="#2563eb"/>' +
          '<rect x="190" y="173" width="76" height="44" rx="22" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>' +
          '<text x="228" y="201" text-anchor="middle" fill="#1d4ed8" font-family="JetBrains Mono, monospace" font-size="18" font-weight="800">1</text>' +
          '<line x1="272" y1="195" x2="314" y2="195" stroke="#0d9488" stroke-width="3.5"/>' +
          '<polygon points="323,195 310,188 310,202" fill="#0d9488"/>' +
          '<rect x="328" y="162" width="66" height="66" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2.5"/>' +
          '<text x="361" y="207" text-anchor="middle" fill="#fb7185" font-family="JetBrains Mono, monospace" font-size="34" font-weight="800">B</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-string') {
      return (
        '<svg viewBox="0 0 430 252" width="420" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Posílání textové zprávy po stisku A+B">' +
          '<rect x="108" y="8" width="214" height="30" rx="15" fill="#fdf2f8" stroke="#db2777" stroke-width="2"/>' +
          '<text x="215" y="28" text-anchor="middle" fill="#be185d" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800">Přenos textového řetězce</text>' +
          miniBoard(12, 56, { accent: '#db2777', press: 'AB', text: 'A+B', textColor: '#2dd4bf', title: 'Odesílatel', sub: 'Stisk A+B současně' }) +
          miniBoard(286, 56, { accent: '#0d9488', text: 'AHOJ', textColor: '#fb7185', title: 'Příjemce', sub: 'Vypíše text na LED' }) +
          /* Textový paket */
          '<line x1="154" y1="112" x2="264" y2="112" stroke="#db2777" stroke-width="4" stroke-dasharray="6 4"/>' +
          '<polygon points="276,112 259,103 259,121" fill="#db2777"/>' +
          '<rect x="166" y="75" width="98" height="28" rx="14" fill="#db2777"/>' +
          '<text x="215" y="94" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">"AHOJ"</text>' +
          /* Limit paketu */
          '<rect x="52" y="214" width="326" height="30" rx="15" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
          '<text x="215" y="234" text-anchor="middle" fill="#334155" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">Max. 19 znaků · Bez háčků a čárek</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-channel0') {
      return (
        '<svg viewBox="0 0 420 278" width="405" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Tři micro:bity na společném kanálu 0 zachytávají cizí zprávy">' +
          /* Horní vysílač */
          '<rect x="148" y="8" width="124" height="72" rx="14" fill="#1e293b" stroke="#db2777" stroke-width="3"/>' +
          '<rect x="182" y="20" width="56" height="34" rx="6" fill="#0f172a"/>' +
          '<text x="210" y="42" text-anchor="middle" fill="#fb7185" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">AHOJ</text>' +
          '<text x="210" y="70" text-anchor="middle" fill="#fbcfe8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">Skupina 0</text>' +
          /* Šíření vln do všech směrů */
          '<path d="M180 86 L92 154" stroke="#db2777" stroke-width="3.5" stroke-dasharray="6 4"/>' +
          '<polygon points="84,160 100,157 91,146" fill="#db2777"/>' +
          '<path d="M240 86 L328 154" stroke="#e11d48" stroke-width="3.5" stroke-dasharray="6 4"/>' +
          '<polygon points="336,160 329,146 320,157" fill="#e11d48"/>' +
          '<rect x="150" y="102" width="120" height="24" rx="12" fill="#fff1f2" stroke="#fda4af" stroke-width="1.8"/>' +
          '<text x="210" y="118" text-anchor="middle" fill="#be123c" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800">Všichni na kanálu 0</text>' +
          /* Spodní levý (spolužák) */
          '<rect x="20" y="166" width="150" height="78" rx="14" fill="#1e293b" stroke="#0d9488" stroke-width="3"/>' +
          '<rect x="64" y="178" width="62" height="34" rx="6" fill="#0f172a"/>' +
          '<text x="95" y="200" text-anchor="middle" fill="#2dd4bf" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">AHOJ</text>' +
          '<text x="95" y="232" text-anchor="middle" fill="#cbd5e1" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">Tvůj parťák (Sk. 0)</text>' +
          /* Spodní pravý (cizí lavice - odposlech!) */
          '<rect x="250" y="166" width="150" height="78" rx="14" fill="#1e293b" stroke="#e11d48" stroke-width="3"/>' +
          '<rect x="294" y="178" width="62" height="34" rx="6" fill="#0f172a"/>' +
          '<text x="325" y="200" text-anchor="middle" fill="#fb7185" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">AHOJ</text>' +
          '<text x="325" y="232" text-anchor="middle" fill="#fda4af" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">Cizí lavice (Sk. 0!)</text>' +
          '<text x="210" y="268" text-anchor="middle" fill="#475569" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="800">Rádiový signál zachytí každý na stejném kanálu</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-counter-hero') {
      return (
        '<svg viewBox="0 0 430 270" width="420" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Dálkový ovladač posílá +1 a -1 na vzdálené počítadlo">' +
          miniBoard(14, 72, { dark: true, accent: '#ec4899', press: 'AB', text: '±1', textColor: '#38bdf8', title: 'Ovladač', sub: 'A: +1 · B: −1' }) +
          miniBoard(284, 72, { dark: true, accent: '#2dd4bf', text: '5', textColor: '#fb7185', title: 'Tabule', sub: 'počet = 5' }) +
          /* Vlny a šipka */
          '<line x1="158" y1="125" x2="260" y2="125" stroke="#f472b6" stroke-width="4.5" stroke-dasharray="7 5" stroke-linecap="round"/>' +
          '<polygon points="274,125 256,115 256,135" fill="#f472b6"/>' +
          '<rect x="172" y="88" width="86" height="26" rx="13" fill="rgba(236,72,153,0.22)" stroke="#f472b6" stroke-width="2"/>' +
          '<text x="215" y="106" text-anchor="middle" fill="#fbcfe8" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">+1 / −1</text>' +
          '<rect x="108" y="18" width="214" height="32" rx="16" fill="rgba(45,212,191,0.16)" stroke="#2dd4bf" stroke-width="2"/>' +
          '<text x="215" y="39" text-anchor="middle" fill="#99f6e4" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">VZDÁLENÉ POČÍTADLO</text>' +
          '<rect x="92" y="230" width="246" height="28" rx="14" fill="#1e293b" stroke="#f472b6" stroke-width="1.8"/>' +
          '<text x="215" y="249" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">A: přičti · B: odečti · A+B: reset</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-counter-plus') {
      return (
        '<svg viewBox="0 0 430 250" width="420" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Ovladač přičítá jedničku na vzdálené tabuli">' +
          '<rect x="112" y="8" width="206" height="30" rx="15" fill="#fdf2f8" stroke="#ec4899" stroke-width="2"/>' +
          '<text x="215" y="28" text-anchor="middle" fill="#be185d" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800">1. krok · Přičítání na dálku</text>' +
          miniBoard(12, 56, { accent: '#db2777', press: 'A', text: '+1', textColor: '#2dd4bf', title: 'Ovladač (vysílač)', sub: 'Stisk A → odešli' }) +
          miniBoard(286, 56, { accent: '#0d9488', text: '3', textColor: '#fb7185', title: 'Tabule (přijímač)', sub: 'počet: 0 → 1 → 2 → 3' }) +
          '<line x1="156" y1="110" x2="262" y2="110" stroke="#db2777" stroke-width="4.5" stroke-dasharray="7 5" stroke-linecap="round"/>' +
          '<polygon points="274,110 256,100 256,120" fill="#db2777"/>' +
          '<rect x="174" y="78" width="82" height="24" rx="12" fill="#db2777"/>' +
          '<text x="215" y="94" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">číslo 1</text>' +
          '<rect x="108" y="212" width="214" height="30" rx="15" fill="#dc1f46" stroke="#ffffff" stroke-width="2"/>' +
          '<text x="215" y="232" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">proměnná počet = 3</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-counter-ab') {
      return (
        '<svg viewBox="0 0 430 256" width="420" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Tlačítko A přičítá jedničku a tlačítko B odečítá jedničku">' +
          miniBoard(12, 54, { accent: '#db2777', press: 'AB', text: '±1', textColor: '#38bdf8', title: 'Ovladač', sub: 'A (+1)   |   B (−1)' }) +
          miniBoard(286, 54, { accent: '#0d9488', text: '4', textColor: '#fb7185', title: 'Tabule', sub: 'Okamžitá aktualizace' }) +
          /* Horní větev A -> +1 */
          '<path d="M154 90 Q215 68 266 90" fill="none" stroke="#16a34a" stroke-width="3.8" stroke-dasharray="6 4"/>' +
          '<polygon points="276,94 260,84 262,101" fill="#16a34a"/>' +
          '<rect x="172" y="50" width="86" height="24" rx="12" fill="#16a34a"/>' +
          '<text x="215" y="66" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">A → +1</text>' +
          /* Spodní větev B -> -1 */
          '<path d="M154 128 Q215 150 266 128" fill="none" stroke="#e11d48" stroke-width="3.8" stroke-dasharray="6 4"/>' +
          '<polygon points="276,124 262,117 260,134" fill="#e11d48"/>' +
          '<rect x="172" y="142" width="86" height="24" rx="12" fill="#e11d48"/>' +
          '<text x="215" y="158" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">B → −1</text>' +
          '<rect x="64" y="216" width="302" height="30" rx="15" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
          '<text x="215" y="236" text-anchor="middle" fill="#334155" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800">Přičítání i oprava ukliknutí na dálku</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-counter-protocol') {
      return (
        '<svg viewBox="0 0 420 268" width="410" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Srovnání protokolu kódů 0/1 s přímou změnou +1 a -1">' +
          /* Box 1: Kódy tlačítek */
          '<rect x="10" y="10" width="400" height="114" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>' +
          '<rect x="24" y="22" width="166" height="24" rx="12" fill="#f1f5f9"/>' +
          '<text x="107" y="38" text-anchor="middle" fill="#475569" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800">1. KÓDY TLAČÍTEK (0 / 1)</text>' +
          '<text x="28" y="72" fill="#0f172a" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">A→0, B→1</text>' +
          '<line x1="112" y1="68" x2="148" y2="68" stroke="#64748b" stroke-width="3"/>' +
          '<polygon points="156,68 144,62 144,74" fill="#64748b"/>' +
          '<rect x="162" y="50" width="234" height="58" rx="12" fill="#f0fdfa" stroke="#99f6e4" stroke-width="1.8"/>' +
          '<text x="279" y="72" text-anchor="middle" fill="#0f766e" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">když = 0 → změň o +1</text>' +
          '<text x="279" y="94" text-anchor="middle" fill="#0f766e" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">jinak když = 1 → změň o −1</text>' +
          /* Box 2: Přímá změna */
          '<rect x="10" y="142" width="400" height="114" rx="18" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="2.2"/>' +
          '<rect x="24" y="154" width="212" height="24" rx="12" fill="#db2777"/>' +
          '<text x="130" y="170" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800">2. PŘÍMÁ ZMĚNA (+1 / −1)</text>' +
          '<text x="28" y="206" fill="#be185d" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">A→1, B→−1</text>' +
          '<line x1="118" y1="202" x2="148" y2="202" stroke="#db2777" stroke-width="3"/>' +
          '<polygon points="156,202 144,196 144,208" fill="#db2777"/>' +
          '<rect x="162" y="186" width="234" height="52" rx="12" fill="#ffffff" stroke="#ec4899" stroke-width="2"/>' +
          '<text x="279" y="208" text-anchor="middle" fill="#9d174d" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="800">změň počet o receivedNumber</text>' +
          '<text x="279" y="227" text-anchor="middle" fill="#64748b" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700">Funguje i pro +5 nebo −2 bez úprav!</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-counter-guard') {
      return (
        '<svg viewBox="0 0 420 264" width="410" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Ochrana počítadla proti záporným číslům a reset přes A+B">' +
          /* Horní karta: Ochrana >= 0 */
          '<rect x="10" y="12" width="400" height="110" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>' +
          '<rect x="26" y="34" width="66" height="66" rx="14" fill="#fff1f2" stroke="#fda4af" stroke-width="2.5"/>' +
          '<text x="59" y="75" text-anchor="middle" fill="#e11d48" font-family="JetBrains Mono, monospace" font-size="24" font-weight="800">−1</text>' +
          '<line x1="36" y1="88" x2="82" y2="44" stroke="#e11d48" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="102" y1="67" x2="146" y2="67" stroke="#0d9488" stroke-width="3.5"/>' +
          '<polygon points="156,67 143,60 143,74" fill="#0d9488"/>' +
          '<rect x="164" y="32" width="228" height="70" rx="14" fill="#f0fdfa" stroke="#5eead4" stroke-width="2"/>' +
          '<text x="278" y="61" text-anchor="middle" fill="#0f766e" font-family="Plus Jakarta Sans, sans-serif" font-size="15.5" font-weight="800">Minimální hodnota je 0</text>' +
          '<text x="278" y="84" text-anchor="middle" fill="#334155" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">když počet &lt; 0 → nastav 0</text>' +
          /* Spodní karta: Reset A+B */
          '<rect x="10" y="140" width="400" height="110" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>' +
          '<rect x="26" y="170" width="84" height="50" rx="12" fill="#1e293b" stroke="#db2777" stroke-width="2.5"/>' +
          '<text x="68" y="191" text-anchor="middle" fill="#94a3b8" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700">OVLADAČ</text>' +
          '<text x="68" y="211" text-anchor="middle" fill="#2dd4bf" font-family="JetBrains Mono, monospace" font-size="18" font-weight="800">A+B</text>' +
          '<line x1="118" y1="195" x2="176" y2="195" stroke="#db2777" stroke-width="3.5" stroke-dasharray="5 4"/>' +
          '<polygon points="186,195 173,188 173,202" fill="#db2777"/>' +
          '<rect x="192" y="173" width="90" height="44" rx="22" fill="#fdf2f8" stroke="#db2777" stroke-width="2.2"/>' +
          '<text x="237" y="200" text-anchor="middle" fill="#be185d" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">0 / RESET</text>' +
          '<line x1="288" y1="195" x2="320" y2="195" stroke="#0d9488" stroke-width="3.5"/>' +
          '<polygon points="329,195 316,188 316,202" fill="#0d9488"/>' +
          '<rect x="334" y="164" width="60" height="62" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2.5"/>' +
          '<text x="364" y="206" text-anchor="middle" fill="#fb7185" font-family="JetBrains Mono, monospace" font-size="32" font-weight="800">0</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-counter-feedback') {
      return (
        '<svg viewBox="0 0 430 250" width="420" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Okamžitá odezva na ovladači a zvukové potvrzení na tabuli">' +
          miniBoard(12, 54, { accent: '#db2777', press: 'A', text: '+', textColor: '#2dd4bf', title: 'Ovladač', sub: 'Blikne "+" a zhasne' }) +
          miniBoard(286, 54, { accent: '#0d9488', text: '6', textColor: '#fb7185', title: 'Tabule', sub: 'Pípne a ukáže 6' }) +
          /* Zvukové vlny u tabule */
          '<g stroke="#0d9488" fill="none" stroke-width="3.2" stroke-linecap="round">' +
            '<path d="M402 22 Q414 34 402 46"/>' +
            '<path d="M410 14 Q426 34 410 54"/>' +
          '</g>' +
          '<text x="384" y="38" fill="#0d9488" font-size="22" font-weight="800">♪</text>' +
          '<line x1="156" y1="108" x2="262" y2="108" stroke="#db2777" stroke-width="4" stroke-dasharray="6 4"/>' +
          '<polygon points="274,108 258,99 258,117" fill="#db2777"/>' +
          '<rect x="174" y="76" width="82" height="24" rx="12" fill="#db2777"/>' +
          '<text x="215" y="92" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">číslo 1</text>' +
          '<rect x="66" y="212" width="298" height="30" rx="15" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>' +
          '<text x="215" y="232" text-anchor="middle" fill="#b45309" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800">Jasná zpětná vazba pro uživatele ovladače</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-morse-hero') {
      return (
        '<svg viewBox="0 0 430 270" width="420" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Dva micro:bity vysílající Morseovu abecedu rádiem">' +
          miniBoard(14, 72, { dark: true, accent: '#ec4899', press: 'A', text: '• —', textColor: '#38bdf8', title: 'Vysílač', sub: 'A: tečka · B: čárka' }) +
          miniBoard(284, 72, { dark: true, accent: '#2dd4bf', text: 'SOS', textColor: '#fb7185', title: 'Přijímač', sub: 'LED + zvuk ♪' }) +
          /* Morseovy signály ve vzduchu */
          '<circle cx="172" cy="124" r="7" fill="#f472b6"/>' +
          '<rect x="190" y="118" width="32" height="12" rx="6" fill="#2dd4bf"/>' +
          '<circle cx="236" cy="124" r="7" fill="#f472b6"/>' +
          '<polygon points="270,124 254,115 254,133" fill="#2dd4bf"/>' +
          /* Zvuková nota */
          '<text x="394" y="64" fill="#2dd4bf" font-size="24" font-weight="800">♪</text>' +
          '<rect x="98" y="18" width="234" height="32" rx="16" fill="rgba(236,72,153,0.18)" stroke="#f472b6" stroke-width="2"/>' +
          '<text x="215" y="39" text-anchor="middle" fill="#fbcfe8" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">BEZDRÁTOVÝ TELEGRAF</text>' +
          '<rect x="78" y="230" width="274" height="28" rx="14" fill="#1e293b" stroke="#2dd4bf" stroke-width="1.8"/>' +
          '<text x="215" y="249" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">0: tečka · 1: čárka · 2: / · 3: ✓</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-morse-basic') {
      return (
        '<svg viewBox="0 0 420 264" width="410" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Tlačítko A posílá tečku a tlačítko B posílá čárku na 5x5 displej">' +
          /* Řádek A -> 0 -> Tečka */
          '<rect x="10" y="12" width="400" height="110" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>' +
          '<rect x="26" y="42" width="84" height="50" rx="12" fill="#1e293b" stroke="#db2777" stroke-width="2.5"/>' +
          '<text x="68" y="62" text-anchor="middle" fill="#94a3b8" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700">TEČKA</text>' +
          '<text x="68" y="83" text-anchor="middle" fill="#2dd4bf" font-family="JetBrains Mono, monospace" font-size="20" font-weight="800">A</text>' +
          '<line x1="118" y1="67" x2="174" y2="67" stroke="#db2777" stroke-width="3.5" stroke-dasharray="5 4"/>' +
          '<polygon points="184,67 170,60 170,74" fill="#db2777"/>' +
          '<rect x="190" y="45" width="76" height="44" rx="22" fill="#fdf2f8" stroke="#db2777" stroke-width="2.2"/>' +
          '<text x="228" y="73" text-anchor="middle" fill="#be185d" font-family="JetBrains Mono, monospace" font-size="18" font-weight="800">0</text>' +
          '<line x1="272" y1="67" x2="312" y2="67" stroke="#0d9488" stroke-width="3.5"/>' +
          '<polygon points="322,67 308,60 308,74" fill="#0d9488"/>' +
          /* Mini 5x5 matice tečka */
          '<rect x="328" y="34" width="66" height="66" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2.5"/>' +
          '<circle cx="361" cy="67" r="10" fill="#ef4444"/>' +
          '<circle cx="361" cy="67" r="4.5" fill="#fecaca"/>' +
          /* Řádek B -> 1 -> Čárka */
          '<rect x="10" y="140" width="400" height="110" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>' +
          '<rect x="26" y="170" width="84" height="50" rx="12" fill="#1e293b" stroke="#2563eb" stroke-width="2.5"/>' +
          '<text x="68" y="190" text-anchor="middle" fill="#94a3b8" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700">ČÁRKA</text>' +
          '<text x="68" y="211" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="20" font-weight="800">B</text>' +
          '<line x1="118" y1="195" x2="174" y2="195" stroke="#2563eb" stroke-width="3.5" stroke-dasharray="5 4"/>' +
          '<polygon points="184,195 170,188 170,202" fill="#2563eb"/>' +
          '<rect x="190" y="173" width="76" height="44" rx="22" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>' +
          '<text x="228" y="201" text-anchor="middle" fill="#1d4ed8" font-family="JetBrains Mono, monospace" font-size="18" font-weight="800">1</text>' +
          '<line x1="272" y1="195" x2="312" y2="195" stroke="#0d9488" stroke-width="3.5"/>' +
          '<polygon points="322,195 308,188 308,202" fill="#0d9488"/>' +
          /* Mini 5x5 matice čárka */
          '<rect x="328" y="162" width="66" height="66" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2.5"/>' +
          '<rect x="339" y="189" width="44" height="12" rx="6" fill="#ef4444"/>' +
          '<rect x="344" y="192" width="34" height="6" rx="3" fill="#fecaca"/>' +
        '</svg>'
      );
    }

    if (type === 'radio-morse-bug1') {
      return (
        '<svg viewBox="0 0 420 268" width="410" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Chyba splývání dvou teček za sebou u písmene D a oprava časováním">' +
          /* Box 1: Problém */
          '<rect x="10" y="10" width="400" height="114" rx="18" fill="#fff1f2" stroke="#fda4af" stroke-width="2.2"/>' +
          '<rect x="24" y="22" width="166" height="24" rx="12" fill="#e11d48"/>' +
          '<text x="107" y="38" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800">CHYBA BEZ ZHASÍNÁNÍ</text>' +
          '<text x="28" y="75" fill="#0f172a" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800">Pošleš D:</text>' +
          '<rect x="106" y="64" width="28" height="10" rx="5" fill="#0f172a"/>' +
          '<circle cx="148" cy="69" r="5.5" fill="#0f172a"/>' +
          '<circle cx="166" cy="69" r="5.5" fill="#0f172a"/>' +
          '<text x="200" y="75" text-anchor="middle" fill="#e11d48" font-family="JetBrains Mono, monospace" font-size="18" font-weight="800">→</text>' +
          '<text x="226" y="75" fill="#be123c" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800">Vidíš N:</text>' +
          '<rect x="296" y="64" width="28" height="10" rx="5" fill="#e11d48"/>' +
          '<circle cx="338" cy="69" r="5.5" fill="#e11d48"/>' +
          '<text x="210" y="106" text-anchor="middle" fill="#9f1239" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700">Dvě stejné tečky za sebou splynou v jednu!</text>' +
          /* Box 2: Řešení */
          '<rect x="10" y="142" width="400" height="114" rx="18" fill="#f0fdfa" stroke="#5eead4" stroke-width="2.2"/>' +
          '<rect x="24" y="154" width="212" height="24" rx="12" fill="#0d9488"/>' +
          '<text x="130" y="170" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800">OPRAVA · ZHASÍNEJ + TEMPO</text>' +
          '<rect x="24" y="190" width="176" height="52" rx="12" fill="#ffffff" stroke="#99f6e4" stroke-width="1.8"/>' +
          '<text x="112" y="211" text-anchor="middle" fill="#0f766e" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="800">Přijímač (rychlejší)</text>' +
          '<text x="112" y="230" text-anchor="middle" fill="#334155" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">500 ms + vymaž + ♪</text>' +
          '<rect x="218" y="190" width="178" height="52" rx="12" fill="#ffffff" stroke="#f9a8d4" stroke-width="1.8"/>' +
          '<text x="307" y="211" text-anchor="middle" fill="#be185d" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="800">Vysílač (hlídá tempo)</text>' +
          '<text x="307" y="230" text-anchor="middle" fill="#334155" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">700 ms tvar + vymaž</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-morse-bug2') {
      return (
        '<svg viewBox="0 0 420 268" width="410" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Rozpad slova TIE bez oddělovače a oprava znakem lomítko a fajfka">' +
          /* Box 1: Problém TIE -> B */
          '<rect x="10" y="10" width="400" height="106" rx="18" fill="#fff1f2" stroke="#fda4af" stroke-width="2.2"/>' +
          '<rect x="24" y="22" width="176" height="24" rx="12" fill="#e11d48"/>' +
          '<text x="112" y="38" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800">BEZ ODDĚLOVAČE PÍSMEN</text>' +
          '<text x="28" y="74" fill="#0f172a" font-family="JetBrains Mono, monospace" font-size="15" font-weight="800">TIE: —  • •  •</text>' +
          '<text x="196" y="74" text-anchor="middle" fill="#e11d48" font-family="JetBrains Mono, monospace" font-size="18" font-weight="800">→</text>' +
          '<text x="220" y="74" fill="#be123c" font-family="JetBrains Mono, monospace" font-size="15" font-weight="800">— • • • = B (!)</text>' +
          '<text x="210" y="100" text-anchor="middle" fill="#9f1239" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700">Příjemce nepozná, kde končí jedno písmeno a začíná další!</text>' +
          /* Box 2: Řídicí znaky */
          '<rect x="10" y="134" width="400" height="124" rx="18" fill="#f0fdfa" stroke="#5eead4" stroke-width="2.2"/>' +
          '<rect x="24" y="146" width="212" height="24" rx="12" fill="#0d9488"/>' +
          '<text x="130" y="162" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800">PŘIDÁME ŘÍDICÍ SIGNÁLY</text>' +
          '<rect x="24" y="182" width="178" height="60" rx="12" fill="#ffffff" stroke="#99f6e4" stroke-width="1.8"/>' +
          '<text x="113" y="205" text-anchor="middle" fill="#0f766e" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="800">A+B → kód 2 → "/"</text>' +
          '<text x="113" y="226" text-anchor="middle" fill="#475569" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">Konec písmene (// = slovo)</text>' +
          '<rect x="218" y="182" width="178" height="60" rx="12" fill="#ffffff" stroke="#f9a8d4" stroke-width="1.8"/>' +
          '<text x="307" y="205" text-anchor="middle" fill="#be185d" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="800">Zatřesení → 3 → ✓</text>' +
          '<text x="307" y="226" text-anchor="middle" fill="#475569" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">Konec celé zprávy</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-morse-mission') {
      return (
        '<svg viewBox="0 0 430 258" width="420" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Tajná šifrovací mise ve dvojici bez mluvení">' +
          '<rect x="86" y="8" width="258" height="30" rx="15" fill="#fdf2f8" stroke="#ec4899" stroke-width="2"/>' +
          '<text x="215" y="28" text-anchor="middle" fill="#be185d" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800">Tajná zpráva bez jediného slova</text>' +
          miniBoard(12, 54, { accent: '#db2777', press: 'AB', text: 'TIE', textColor: '#38bdf8', title: 'Šifrant (vysílač)', sub: 'Kartička + tabulka' }) +
          miniBoard(286, 54, { accent: '#0d9488', text: '/', textColor: '#2dd4bf', title: 'Luštitel (přijímač)', sub: 'Zapisuje a luští' }) +
          '<line x1="156" y1="108" x2="262" y2="108" stroke="#db2777" stroke-width="4" stroke-dasharray="6 4"/>' +
          '<polygon points="274,108 258,99 258,117" fill="#db2777"/>' +
          '<rect x="160" y="72" width="110" height="26" rx="13" fill="#0f172a"/>' +
          '<text x="215" y="90" text-anchor="middle" fill="#5eead4" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">— / •• / • ✓</text>' +
          '<rect x="34" y="216" width="362" height="32" rx="16" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>' +
          '<text x="215" y="237" text-anchor="middle" fill="#b45309" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800">Mezera mezi slovy: stiskni A+B dvakrát za sebou (//)</text>' +
        '</svg>'
      );
    }

    if (type === 'radio-morse-layers') {
      return (
        '<svg viewBox="0 0 420 264" width="410" style="max-width:100%;height:auto;display:block;" role="img" aria-label="Tři stavební vrstvy vlastního síťového protokolu">' +
          '<rect x="16" y="14" width="388" height="72" rx="16" fill="#fdf2f8" stroke="#ec4899" stroke-width="2.2"/>' +
          '<circle cx="48" cy="50" r="18" fill="#db2777"/>' +
          '<text x="48" y="56" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">1</text>' +
          '<text x="80" y="44" fill="#9d174d" font-family="Plus Jakarta Sans, sans-serif" font-size="15.5" font-weight="800">Kódování (Abeceda → 0 / 1)</text>' +
          '<text x="80" y="66" fill="#475569" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700">Jakékoli písmeno převedeš na dva základní stavy.</text>' +
          '<rect x="16" y="96" width="388" height="72" rx="16" fill="#eff6ff" stroke="#3b82f6" stroke-width="2.2"/>' +
          '<circle cx="48" cy="132" r="18" fill="#2563eb"/>' +
          '<text x="48" y="138" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">2</text>' +
          '<text x="80" y="126" fill="#1d4ed8" font-family="Plus Jakarta Sans, sans-serif" font-size="15.5" font-weight="800">Synchronizace tempa (500 × 700 ms)</text>' +
          '<text x="80" y="148" fill="#475569" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700">Přijímač stíhá čistit a nic nezanikne ani nesplyne.</text>' +
          '<rect x="16" y="178" width="388" height="72" rx="16" fill="#f0fdfa" stroke="#0d9488" stroke-width="2.2"/>' +
          '<circle cx="48" cy="214" r="18" fill="#0d9488"/>' +
          '<text x="48" y="220" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800">3</text>' +
          '<text x="80" y="208" fill="#0f766e" font-family="Plus Jakarta Sans, sans-serif" font-size="15.5" font-weight="800">Řídicí znaky (/ a ✓ — framing)</text>' +
          '<text x="80" y="230" fill="#475569" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700">Značky oddělují písmena, slova i konec zprávy.</text>' +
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
