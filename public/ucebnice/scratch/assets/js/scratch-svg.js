/* ==========================================================================
   Vektorová knihovna scén, kostýmů a schémat Scratch 3.0 (100 % offline SVG)
   Použití: <div data-sc='{"scene":"stage-complete","width":460}'></div>
   ========================================================================== */

(function (global) {
  'use strict';

  var uid = 0;
  function nextId(prefix) {
    uid += 1;
    return prefix + '-' + uid;
  }

  /* Vektorová Scratch tužka (hrot je vždy přesně v bodě 0,0 pro snadné polohování) */
  function pencilGroup(transform) {
    return (
      '<g transform="' + transform + '">' +
        /* tělo tužky směřuje doprava nahoru pod úhlem -45° od hrotu (0,0) */
        '<g transform="rotate(-45)">' +
          /* grafitová špička přesně v (0,0) */
          '<polygon points="0,0 13,-4.5 13,4.5" fill="#1e293b"/>' +
          /* dřevěný kužel */
          '<polygon points="10,-3.5 26,-9 26,9 10,3.5" fill="#fde68a" stroke="#92400e" stroke-width="1.3" stroke-linejoin="round"/>' +
          /* žluté tělo (3 podélné plošky) */
          '<rect x="26" y="-9" width="66" height="18" fill="#facc15" stroke="#a16207" stroke-width="1.4"/>' +
          '<rect x="26" y="-3" width="66" height="6" fill="#eab308" opacity="0.55"/>' +
          /* kovová objímka */
          '<rect x="92" y="-9" width="11" height="18" fill="#cbd5e1" stroke="#475569" stroke-width="1.3"/>' +
          '<line x1="96" y1="-9" x2="96" y2="9" stroke="#64748b" stroke-width="1"/>' +
          '<line x1="99" y1="-9" x2="99" y2="9" stroke="#64748b" stroke-width="1"/>' +
          /* růžová guma */
          '<rect x="103" y="-8.5" width="14" height="17" rx="4" fill="#fb7185" stroke="#be123c" stroke-width="1.3"/>' +
        '</g>' +
      '</g>'
    );
  }

  /* Kreslený veselý myšák (ukázka hotové kresby z předlohy) */
  function cartoonMouseGroup(transform) {
    return (
      '<g transform="' + transform + '">' +
        /* levé a pravé ucho */
        '<circle cx="-54" cy="-54" r="34" fill="#0f172a"/>' +
        '<circle cx="54" cy="-54" r="34" fill="#0f172a"/>' +
        /* hlava černý základ */
        '<circle cx="0" cy="4" r="56" fill="#0f172a"/>' +
        /* světlá maska obličeje */
        '<ellipse cx="-16" cy="-6" rx="22" ry="30" fill="#fbbf24"/>' +
        '<ellipse cx="16" cy="-6" rx="22" ry="30" fill="#fbbf24"/>' +
        '<ellipse cx="0" cy="24" rx="46" ry="30" fill="#fbbf24"/>' +
        '<ellipse cx="0" cy="40" rx="28" ry="18" fill="#fbbf24"/>' +
        /* oči */
        '<ellipse cx="-12" cy="-10" rx="9" ry="16" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>' +
        '<ellipse cx="12" cy="-10" rx="9" ry="16" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>' +
        '<ellipse cx="-10" cy="-5" rx="4.5" ry="8" fill="#0f172a"/>' +
        '<ellipse cx="10" cy="-5" rx="4.5" ry="8" fill="#0f172a"/>' +
        '<circle cx="-11.5" cy="-8" r="1.8" fill="#ffffff"/>' +
        '<circle cx="8.5" cy="-8" r="1.8" fill="#ffffff"/>' +
        /* nos */
        '<ellipse cx="0" cy="12" rx="13" ry="8" fill="#0f172a"/>' +
        '<ellipse cx="-4" cy="9.5" rx="3.5" ry="1.8" fill="#ffffff" opacity="0.5"/>' +
        /* úsměv */
        '<path d="M-26,22 Q0,40 26,22" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M-18,28 Q0,52 18,28 Q0,35 -18,28 Z" fill="#0f172a"/>' +
        '<ellipse cx="0" cy="41" rx="9" ry="4.5" fill="#fb7185"/>' +
      '</g>'
    );
  }

  /* Rámeček scény Scratch 3.0 (horní lišta se zelenou vlajkou a červeným stopem) */
  function stageChrome(innerSvg, w, h) {
    return (
      '<rect x="4" y="4" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<path d="M4,22 Q4,4 22,4 L' + (w - 22) + ',4 Q' + (w - 4) + ',4 ' + (w - 4) + ',22 L' + (w - 4) + ',38 L4,38 Z" fill="#f1f5f9"/>' +
      '<line x1="4" y1="38" x2="' + (w - 4) + '" y2="38" stroke="#e2e8f0" stroke-width="1.5"/>' +
      /* zelená vlajka */
      '<g transform="translate(20,12)">' +
        '<line x1="2" y1="2" x2="2" y2="18" stroke="#16a34a" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M3,3 Q9,0 14,3 Q18,5 21,3 L21,12 Q18,14 14,12 Q9,9 3,12 Z" fill="#22c55e"/>' +
      '</g>' +
      /* červený stop osmiúhelník */
      '<polygon points="55,14 61,14 65,18 65,24 61,28 55,28 51,24 51,18" fill="#f87171" stroke="#dc2626" stroke-width="1.2"/>' +
      /* titulek scény */
      '<text x="' + (w - 18) + '" y="25" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">Scratch 3.0 · Scéna</text>' +
      innerSvg
    );
  }

  /* Šachovnicové pozadí editoru kostýmů */
  function checkerDefs(id) {
    return (
      '<defs>' +
        '<pattern id="' + id + '" width="16" height="16" patternUnits="userSpaceOnUse">' +
          '<rect width="16" height="16" fill="#ffffff"/>' +
          '<rect width="8" height="8" fill="#e2e8f0"/>' +
          '<rect x="8" y="8" width="8" height="8" fill="#e2e8f0"/>' +
        '</pattern>' +
      '</defs>'
    );
  }

  /* Terčík středu kostýmu Scratch (⊕) */
  function crosshair(cx, cy, color) {
    var c = color || '#2563eb';
    return (
      '<g>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="' + c + '" fill-opacity="0.14" stroke="' + c + '" stroke-width="2"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="none" stroke="' + c + '" stroke-width="2"/>' +
        '<line x1="' + (cx - 18) + '" y1="' + cy + '" x2="' + (cx + 18) + '" y2="' + cy + '" stroke="' + c + '" stroke-width="1.8"/>' +
        '<line x1="' + cx + '" y1="' + (cy - 18) + '" x2="' + cx + '" y2="' + (cy + 18) + '" stroke="' + c + '" stroke-width="1.8"/>' +
      '</g>'
    );
  }

  /* Paleta 6 barev + volitelná tlačítka dole na plátně */
  function paletteRow(showGuma, showSmaz) {
    var colors = ['#f87171', '#60a5fa', '#facc15', '#0f172a', '#22c55e', '#f59e0b'];
    var out = '';
    for (var i = 0; i < colors.length; i++) {
      out += '<circle cx="' + (38 + i * 38) + '" cy="306" r="15" fill="' + colors[i] + '" stroke="#ffffff" stroke-width="2"/>';
    }
    if (showGuma) {
      out +=
        '<rect x="282" y="291" width="76" height="30" rx="8" fill="#cbd5e1" stroke="#64748b" stroke-width="1.8"/>' +
        '<text x="320" y="311" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#ffffff">GUMA</text>';
    }
    if (showSmaz) {
      out +=
        '<rect x="368" y="291" width="76" height="30" rx="8" fill="#cbd5e1" stroke="#64748b" stroke-width="1.8"/>' +
        '<text x="406" y="311" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#ffffff">SMAŽ</text>';
    }
    return out;
  }

  /* Modrá tlačítka tloušťky pera (+, R, -) vpravo nahoře */
  function thicknessButtons() {
    var labels = ['+', 'R', '−'];
    var out = '';
    for (var i = 0; i < 3; i++) {
      var y = 52 + i * 32;
      out +=
        '<rect x="404" y="' + y + '" width="40" height="26" rx="6" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.6"/>' +
        '<text x="424" y="' + (y + 18) + '" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800" fill="#ffffff">' + labels[i] + '</text>';
    }
    return out;
  }

  /* Vektorové závodní autíčko (střed přesně v 0,0, předek směřuje doprava = 90°) */
  function raceCarGroup(transform, bodyColor, darkColor) {
    var body = bodyColor || '#ec4899';
    var dark = darkColor || '#be185d';
    return (
      '<g transform="' + transform + '">' +
        /* 4 tmavá kola */
        '<rect x="-15" y="-13" width="10" height="5" rx="2" fill="#0f172a"/>' +
        '<rect x="6" y="-13" width="10" height="5" rx="2" fill="#0f172a"/>' +
        '<rect x="-15" y="8" width="10" height="5" rx="2" fill="#0f172a"/>' +
        '<rect x="6" y="8" width="10" height="5" rx="2" fill="#0f172a"/>' +
        /* karoserie */
        '<rect x="-18" y="-10" width="36" height="20" rx="5" fill="' + body + '" stroke="' + dark + '" stroke-width="1.6"/>' +
        /* čelní sklo (vpředu vpravo) + zadní okno */
        '<rect x="3" y="-6.5" width="8" height="13" rx="2" fill="#38bdf8" stroke="#0369a1" stroke-width="1"/>' +
        '<rect x="-11" y="-6" width="5" height="12" rx="1.5" fill="#bae6fd" opacity="0.85"/>' +
        /* přední světla vpravo */
        '<rect x="16" y="-7.5" width="3" height="4" rx="1" fill="#fef08a"/>' +
        '<rect x="16" y="3.5" width="3" height="4" rx="1" fill="#fef08a"/>' +
      '</g>'
    );
  }

  /* Uzavřená černá závodní dráha na zelené trávě (přesný motiv z předlohy) */
  function raceTrackBase(opts) {
    var o = opts || {};
    var trackPath = 'M 184,96 C 254,116 320,76 382,92 C 424,104 426,158 378,176 C 330,192 328,214 378,242 C 414,264 404,312 344,310 C 282,308 262,254 226,254 C 190,254 182,306 122,300 C 66,294 64,234 94,198 C 122,164 44,162 56,112 C 66,72 132,80 184,96 Z';
    var out =
      /* zelená tráva přes celou plochu scény */
      '<rect x="6" y="39" width="452" height="297" rx="14" fill="#65e642"/>' +
      /* černý asfalt (tloušťka štětce ~48 v měřítku) */
      '<path d="' + trackPath + '" fill="none" stroke="#0f172a" stroke-width="48" stroke-linecap="round" stroke-linejoin="round"/>';

    if (o.finishLine !== false) {
      out +=
        '<line x1="210" y1="68" x2="210" y2="122" stroke="#ffffff" stroke-width="7"/>';
    }
    if (o.bumpers) {
      out +=
        '<circle cx="152" cy="96" r="7.5" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>' +
        '<circle cx="372" cy="84" r="7.5" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>' +
        '<circle cx="72" cy="156" r="7.5" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>' +
        '<circle cx="236" cy="296" r="7.5" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>';
    }
    if (o.boost) {
      out +=
        '<rect x="210" y="274" width="34" height="14" rx="3" fill="#facc15" stroke="#a16207" stroke-width="1.4"/>';
    }
    if (o.timer) {
      out +=
        '<rect x="18" y="48" width="84" height="22" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>' +
        '<text x="38" y="63" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="800" fill="#1e293b">Čas</text>' +
        '<rect x="62" y="51" width="36" height="16" rx="4" fill="#f97316"/>' +
        '<text x="80" y="63" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">' + (o.timerVal || '0') + '</text>';
    }
    if (o.cars) {
      out +=
        raceCarGroup('translate(234,86) scale(0.56)', '#f59e0b', '#b45309') +
        raceCarGroup('translate(234,104) scale(0.56)', '#ec4899', '#be185d');
    }
    return out;
  }

  /* Klávesová krytka pro vizuál ovládání */
  function keyCap(x, y, label, accent) {
    var bg = accent || '#1e293b';
    return (
      '<g transform="translate(' + x + ',' + y + ')">' +
        '<rect x="0" y="0" width="38" height="36" rx="8" fill="' + bg + '" stroke="#0f172a" stroke-width="1.8"/>' +
        '<rect x="3" y="3" width="32" height="26" rx="5" fill="rgba(255,255,255,0.12)"/>' +
        '<text x="19" y="23" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800" fill="#ffffff">' + label + '</text>' +
      '</g>'
    );
  }

  /* Miska Bowl ze Scratch knihovny (střed v 0,0) */
  function bowlGroup(transform) {
    return (
      '<g transform="' + transform + '">' +
        '<path d="M-28,-4 C-28,17 -16,22 0,22 C16,22 28,17 28,-4 Z" fill="#c2590a" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<ellipse cx="0" cy="-4" rx="28" ry="8" fill="#7c2d12" stroke="#1e293b" stroke-width="2.2"/>' +
        '<ellipse cx="0" cy="-3" rx="21" ry="4.5" fill="#431407" opacity="0.55"/>' +
      '</g>'
    );
  }

  /* Červené jablko Apple ze Scratch knihovny (střed v 0,0) */
  function appleGroup(transform) {
    return (
      '<g transform="' + transform + '">' +
        '<path d="M0,-14 C-11,-20 -22,-10 -20,4 C-18,16 -8,22 0,18 C8,22 18,16 20,4 C22,-10 11,-20 0,-14 Z" fill="#ef4444" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<ellipse cx="-7" cy="-3" rx="4" ry="7" fill="#fca5a5" opacity="0.55" transform="rotate(-18 -7 -3)"/>' +
        '<path d="M0,-14 Q2,-24 6,-26" fill="none" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M2,-20 Q12,-27 16,-19 Q10,-13 2,-20 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.5"/>' +
      '</g>'
    );
  }

  /* Nebezpečný padající předmět – kámen s bleskem (střed v 0,0) */
  function hazardRockGroup(transform) {
    return (
      '<g transform="' + transform + '">' +
        '<polygon points="-18,-8 -6,-20 12,-16 22,-2 16,16 -8,18 -21,6" fill="#475569" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<polygon points="-6,-10 8,-8 13,4 -2,8 -10,0" fill="#64748b" opacity="0.7"/>' +
        '<polygon points="2,-11 -6,1 1,1 -3,12 9,-2 2,-2" fill="#facc15" stroke="#a16207" stroke-width="1"/>' +
      '</g>'
    );
  }

  /* Pozadí louky z předlohy Chytání jablka (obloha, zelené keře, hnědá zem + volitelné skóre) */
  function meadowBase(opts) {
    var o = opts || {};
    var out =
      '<rect x="6" y="39" width="452" height="297" rx="14" fill="#99f6ff"/>' +
      '<path d="M6,232 Q58,188 112,232 Q170,174 234,228 Q298,176 356,226 Q408,186 458,224 L458,318 L6,318 Z" fill="#16c60c"/>' +
      '<rect x="6" y="308" width="452" height="28" rx="6" fill="#7c4200"/>';
    if (o.score !== undefined) {
      out +=
        '<rect x="18" y="48" width="102" height="24" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<text x="45" y="64" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" fill="#1e293b">skóre</text>' +
        '<rect x="74" y="51" width="42" height="18" rx="5" fill="#f97316"/>' +
        '<text x="95" y="64" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">' + o.score + '</text>';
    }
    return out;
  }

  function renderScene(scene, width, aria) {
    var w = 464;
    var h = 342;
    var content = '';

    if (scene === 'hero-scratch') {
      w = 240;
      h = 176;
      content =
        '<rect x="8" y="10" width="224" height="156" rx="22" fill="#ffffff" fill-opacity="0.96" stroke="#fed7aa" stroke-width="2.5"/>' +
        /* mini barevné bloky vlevo */
        '<rect x="22" y="26" width="84" height="22" rx="11" fill="#f2b400"/>' +
        '<rect x="22" y="53" width="96" height="22" rx="7" fill="#0fbd8c"/>' +
        '<rect x="22" y="80" width="74" height="22" rx="7" fill="#4c97ff"/>' +
        '<rect x="22" y="107" width="88" height="22" rx="7" fill="#9966ff"/>' +
        /* nakreslená vlnovka a tužka vpravo */
        '<path d="M126,128 C142,88 156,120 174,84 C184,65 196,68 202,58" fill="none" stroke="#ea580c" stroke-width="6" stroke-linecap="round"/>' +
        pencilGroup('translate(198,60) scale(0.55)') +
        /* 4 barevné tečky dole */
        '<circle cx="42" cy="146" r="8" fill="#ef4444"/>' +
        '<circle cx="64" cy="146" r="8" fill="#3b82f6"/>' +
        '<circle cx="86" cy="146" r="8" fill="#22c55e"/>' +
        '<circle cx="108" cy="146" r="8" fill="#f59e0b"/>';
    } else if (scene === 'stage-complete') {
      content = stageChrome(
        cartoonMouseGroup('translate(205,174) scale(1.06)') +
        pencilGroup('translate(310,248) scale(0.76)') +
        thicknessButtons() +
        paletteRow(true, true),
        w, h
      );
    } else if (scene === 'costume-pencil') {
      var chk1 = nextId('chk');
      content =
        checkerDefs(chk1) +
        /* horní banner: Rozšíření Pero */
        '<rect x="8" y="6" width="448" height="62" rx="16" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="2"/>' +
        '<rect x="22" y="17" width="48" height="40" rx="10" fill="#7c3aed"/>' +
        '<path d="M35,43 L48,30 L52,34 L39,47 L34,48 Z" fill="#ffffff"/>' +
        '<text x="58" y="29" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#ffffff">+</text>' +
        '<text x="84" y="34" font-family="Plus Jakarta Sans, sans-serif" font-size="14.5" font-weight="800" fill="#4c1d95">1. Klikni vlevo dole na Přidat rozšíření (+)</text>' +
        '<text x="84" y="54" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700" fill="#0f766e">→ Vyber zelenou kategorii Pero</text>' +
        /* dolní panel: editor kostýmu se šachovnicí */
        '<rect x="8" y="82" width="448" height="252" rx="18" fill="url(#' + chk1 + ')" stroke="#cbd5e1" stroke-width="2.5"/>' +
        '<rect x="20" y="94" width="214" height="30" rx="9" fill="#0f172a" fill-opacity="0.88"/>' +
        '<text x="32" y="114" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#ffffff">2. Editor kostýmu · Tužka</text>' +
        /* hrot přesně na středu (218, 242) */
        crosshair(218, 242, '#16a34a') +
        pencilGroup('translate(218,242) scale(1.18)') +
        /* zelený štítek OK */
        '<rect x="24" y="274" width="222" height="44" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>' +
        '<text x="38" y="293" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#065f46">✓ Hrot leží přesně na středu ⊕</text>' +
        '<text x="38" y="310" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600" fill="#047857">Čára pak vede přímo ze špičky tužky</text>';
    } else if (scene === 'stage-draw') {
      content = stageChrome(
        /* první kreslená čára (myš stisknuta) */
        '<path d="M52,216 C88,124 146,120 182,196 C202,238 226,232 246,184" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round"/>' +
        /* přerušovaný přesun (myš puštěna) */
        '<path d="M246,184 Q282,126 316,158" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round"/>' +
        /* druhá kreslená čára */
        '<path d="M316,158 C346,188 364,228 398,176" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round"/>' +
        pencilGroup('translate(398,176) scale(0.75)') +
        /* štítky chování */
        '<rect x="34" y="56" width="194" height="44" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>' +
        '<text x="48" y="75" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#065f46">Myš stisknuta → kreslí</text>' +
        '<text x="48" y="92" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#047857">pero zapni (plná čára)</text>' +
        '<rect x="242" y="56" width="196" height="44" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8"/>' +
        '<text x="256" y="75" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#334155">Myš puštěna → přesun</text>' +
        '<text x="256" y="92" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">pero vypni (bez stopy)</text>',
        w, h
      );
    } else if (scene === 'stage-clear') {
      var chk2 = nextId('chk');
      content =
        checkerDefs(chk2) +
        stageChrome(
          /* jemné jiskřičky čistého plátna */
          '<path d="M126,112 L131,124 L143,129 L131,134 L126,146 L121,134 L109,129 L121,124 Z" fill="#f59e0b" opacity="0.8"/>' +
          '<path d="M312,92 L315,100 L323,103 L315,106 L312,114 L309,106 L301,103 L309,100 Z" fill="#0d9488" opacity="0.75"/>' +
          '<text x="232" y="154" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="800" fill="#94a3b8">Čisté prázdné plátno</text>' +
          /* zvětšený náhled kostýmu tlačítka vlevo dole */
          '<rect x="26" y="198" width="194" height="118" rx="14" fill="url(#' + chk2 + ')" stroke="#94a3b8" stroke-width="2"/>' +
          '<rect x="52" y="232" width="142" height="54" rx="13" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' +
          '<text x="123" y="267" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="800" fill="#ffffff">SMAŽ</text>' +
          '<text x="123" y="218" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="800" fill="#334155">Kostým tlačítka Button</text>' +
          /* šipka na tlačítko v pravém dolním rohu */
          '<path d="M232,262 Q296,262 356,300" fill="none" stroke="#ea580c" stroke-width="3" stroke-dasharray="6 5"/>' +
          '<polygon points="362,304 350,304 356,294" fill="#ea580c"/>' +
          '<rect x="368" y="291" width="76" height="30" rx="8" fill="#cbd5e1" stroke="#ea580c" stroke-width="2.5"/>' +
          '<text x="406" y="311" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#ffffff">SMAŽ</text>',
          w, h
        );
    } else if (scene === 'stage-broadcast') {
      content =
        /* čistý diagram komunikace dvou postav přes Zprávu */
        '<rect x="4" y="4" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="20" fill="#ffffff" stroke="#e2e8f0" stroke-width="2.5"/>' +
        '<text x="232" y="36" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#64748b">KOMUNIKACE POSTAV VE SCRATCHI (ZPRÁVY)</text>' +
        /* levá karta: Červená */
        '<rect x="22" y="56" width="166" height="222" rx="18" fill="#fff1f2" stroke="#fda4af" stroke-width="2"/>' +
        '<text x="105" y="84" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#be123c">1. Postava Červená</text>' +
        '<circle cx="105" cy="154" r="42" fill="#f87171" stroke="#dc2626" stroke-width="3"/>' +
        '<circle cx="105" cy="154" r="52" fill="none" stroke="#f87171" stroke-width="2" stroke-dasharray="5 5"/>' +
        '<text x="105" y="232" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#881337">Kliknutí myší</text>' +
        '<text x="105" y="252" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#9f1239">→ vyšle zprávu</text>' +
        /* pravá karta: Tužka */
        '<rect x="276" y="56" width="166" height="222" rx="18" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/>' +
        '<text x="359" y="84" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#065f46">2. Postava Tužka</text>' +
        '<path d="M298,196 Q330,152 356,184" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>' +
        pencilGroup('translate(356,184) scale(0.7)') +
        '<text x="359" y="232" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#064e3b">Zprávu přijme</text>' +
        '<text x="359" y="252" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#047857">→ kreslí červeně</text>' +
        /* střední šipka zprávy */
        '<rect x="176" y="138" width="112" height="36" rx="18" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>' +
        '<text x="232" y="161" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#ffffff">„červená“ →</text>' +
        /* spodní lišta */
        '<text x="232" y="312" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#475569">Zpráva spojí libovolné tlačítko s postavou Tužka</text>';
    } else if (scene === 'stage-palette') {
      content = stageChrome(
        '<path d="M52,130 Q110,80 168,132" fill="none" stroke="#f87171" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M84,166 Q146,118 206,166" fill="none" stroke="#60a5fa" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M120,202 Q184,154 244,202" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M168,236 Q230,190 296,232" fill="none" stroke="#f59e0b" stroke-width="7" stroke-linecap="round"/>' +
        pencilGroup('translate(296,232) scale(0.76)') +
        /* zvýrazněný rámeček kolem palety */
        '<rect x="14" y="282" width="246" height="48" rx="24" fill="#fff7ed" stroke="#ea580c" stroke-width="2" stroke-dasharray="5 4"/>' +
        paletteRow(false, true),
        w, h
      );
    } else if (scene === 'stage-thickness') {
      content = stageChrome(
        /* 3 ukázkové tloušťky čáry */
        '<line x1="42" y1="106" x2="320" y2="106" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>' +
        '<text x="42" y="92" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#334155">Tloušťka 1 (výchozí · tlačítko R)</text>' +
        '<line x1="42" y1="168" x2="320" y2="168" stroke="#2563eb" stroke-width="8" stroke-linecap="round"/>' +
        '<text x="42" y="150" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#334155">Střední čára (pár kliknutí na +)</text>' +
        '<line x1="42" y1="234" x2="320" y2="234" stroke="#2563eb" stroke-width="18" stroke-linecap="round"/>' +
        '<text x="42" y="210" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#334155">Silná čára (zvětšování přes +)</text>' +
        /* rámeček kolem +, R, - */
        '<rect x="394" y="44" width="60" height="108" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 4"/>' +
        thicknessButtons() +
        paletteRow(false, true),
        w, h
      );
    } else if (scene === 'costume-eraser') {
      var chk3 = nextId('chk');
      content =
        checkerDefs(chk3) +
        '<rect x="4" y="4" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="20" fill="#ffffff" stroke="#e2e8f0" stroke-width="2.5"/>' +
        '<text x="232" y="34" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#64748b">DVA KOSTÝMY POSTAVY TUŽKA</text>' +
        /* levý kostým: Tužka */
        '<rect x="20" y="48" width="202" height="206" rx="16" fill="url(#' + chk3 + ')" stroke="#cbd5e1" stroke-width="2"/>' +
        '<rect x="30" y="58" width="96" height="26" rx="8" fill="#0f172a"/>' +
        '<text x="78" y="75" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="800" fill="#ffffff">1 · Tužka</text>' +
        crosshair(86, 204, '#2563eb') +
        pencilGroup('translate(86,204) scale(0.95)') +
        '<text x="121" y="242" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" fill="#1e293b">Hrot na středu ⊕</text>' +
        /* pravý kostým: Guma (otočená o 180°, guma na středu) */
        '<rect x="242" y="48" width="202" height="206" rx="16" fill="url(#' + chk3 + ')" stroke="#ec4899" stroke-width="2.5"/>' +
        '<rect x="252" y="58" width="96" height="26" rx="8" fill="#db2777"/>' +
        '<text x="300" y="75" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="800" fill="#ffffff">2 · Guma</text>' +
        crosshair(312, 204, '#db2777') +
        /* posun tak, aby konec růžové gumy seděl přímo na středu (312, 204) */
        pencilGroup('translate(394,122) rotate(180) scale(0.95)') +
        '<text x="343" y="242" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" fill="#be185d">Guma na středu ⊕</text>' +
        /* spodní řádek s tlačítkem GUMA */
        '<rect x="20" y="268" width="424" height="56" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.8"/>' +
        '<rect x="36" y="281" width="84" height="30" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' +
        '<text x="78" y="301" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#ffffff">GUMA</text>' +
        '<text x="136" y="294" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#0f172a">Bílá barva pera = mazání</text>' +
        '<text x="136" y="312" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600" fill="#64748b">Po výběru barvy nezapomeň vrátit kostým „Tužka“</text>';
    } else if (scene === 'draw-challenge') {
      content = stageChrome(
        cartoonMouseGroup('translate(232,178) scale(1.18)') +
        pencilGroup('translate(342,248) scale(0.75)') +
        '<rect x="18" y="52" width="142" height="30" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.5"/>' +
        '<text x="89" y="72" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#c2410c">Zkuste nakreslit!</text>',
        w, h
      );
    } else if (scene === 'race-complete') {
      content = stageChrome(
        raceTrackBase({ finishLine: true, bumpers: true, boost: true, timer: true, timerVal: '12.4', cars: true }),
        w, h
      );
    } else if (scene === 'race-track') {
      content = stageChrome(
        raceTrackBase({ finishLine: true, bumpers: false, boost: false, timer: false, cars: false }) +
        /* 3 čisté popisky nástrojů kreslení pozadí */
        '<rect x="16" y="48" width="136" height="28" rx="9" fill="#ffffff" fill-opacity="0.94" stroke="#16a34a" stroke-width="1.6"/>' +
        '<text x="84" y="66" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="800" fill="#15803d">1. Obdélník · tráva</text>' +
        '<rect x="162" y="48" width="146" height="28" rx="9" fill="#ffffff" fill-opacity="0.94" stroke="#0f172a" stroke-width="1.6"/>' +
        '<text x="235" y="66" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">2. Štětec 100 · trať</text>' +
        '<rect x="318" y="48" width="130" height="28" rx="9" fill="#ffffff" fill-opacity="0.94" stroke="#2563eb" stroke-width="1.6"/>' +
        '<text x="383" y="66" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">3. Úsečka · start</text>',
        w, h
      );
    } else if (scene === 'race-car-costume') {
      var chk4 = nextId('chk');
      content =
        checkerDefs(chk4) +
        /* horní panel: editor kostýmů s vycentrovaným fialovým autem */
        '<rect x="6" y="6" width="452" height="178" rx="18" fill="url(#' + chk4 + ')" stroke="#cbd5e1" stroke-width="2.5"/>' +
        '<rect x="18" y="18" width="228" height="28" rx="9" fill="#0f172a" fill-opacity="0.88"/>' +
        '<text x="30" y="36" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700" fill="#ffffff">Editor kostýmů · Fialové auto</text>' +
        crosshair(210, 108, '#2563eb') +
        raceCarGroup('translate(210,108) scale(2.1)', '#ec4899', '#be185d') +
        /* šipka směr 90° doprava */
        '<line x1="266" y1="108" x2="338" y2="108" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>' +
        '<polygon points="350,108 334,99 334,117" fill="#16a34a"/>' +
        '<text x="356" y="103" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#15803d">Předek</text>' +
        '<text x="356" y="121" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">směr 90°</text>' +
        /* dolní detail: pozice za bílou čárou bez dotyku */
        '<rect x="6" y="198" width="452" height="138" rx="18" fill="#65e642" stroke="#cbd5e1" stroke-width="2.5"/>' +
        '<rect x="6" y="222" width="452" height="90" fill="#0f172a"/>' +
        '<line x1="158" y1="222" x2="158" y2="312" stroke="#ffffff" stroke-width="10"/>' +
        raceCarGroup('translate(226,267) scale(1.45)', '#ec4899', '#be185d') +
        '<rect x="276" y="242" width="166" height="50" rx="12" fill="#ffffff" fill-opacity="0.95" stroke="#16a34a" stroke-width="2"/>' +
        '<text x="359" y="263" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="800" fill="#065f46">✓ Vpravo od čáry</text>' +
        '<text x="359" y="281" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#047857">(nesmí se jí dotýkat!)</text>';
    } else if (scene === 'race-controls') {
      content = stageChrome(
        '<rect x="6" y="39" width="452" height="297" rx="14" fill="#65e642"/>' +
        '<path d="M 48,286 C 96,174 206,120 388,136" fill="none" stroke="#0f172a" stroke-width="88" stroke-linecap="round"/>' +
        '<path d="M 78,242 C 132,164 216,128 320,132" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="9 8" stroke-linecap="round"/>' +
        raceCarGroup('translate(256,134) rotate(-6) scale(1.55)', '#ec4899', '#be185d') +
        /* klávesový panel vpravo dole */
        '<rect x="256" y="206" width="188" height="118" rx="16" fill="#ffffff" fill-opacity="0.95" stroke="#cbd5e1" stroke-width="2"/>' +
        '<text x="350" y="226" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="800" fill="#475569">OVLÁDÁNÍ ŠIPKAMI</text>' +
        keyCap(331, 234, '↑', '#2563eb') +
        keyCap(288, 276, '←', '#475569') +
        keyCap(331, 276, '↓', '#cbd5e1') +
        keyCap(374, 276, '→', '#475569') +
        /* popisky hodnot vlevo nahoře */
        '<rect x="18" y="50" width="176" height="44" rx="12" fill="#ffffff" fill-opacity="0.94" stroke="#2563eb" stroke-width="1.8"/>' +
        '<text x="30" y="69" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">↑ vpřed o 3 kroky</text>' +
        '<text x="30" y="85" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#475569">← / → otočení o 15°</text>',
        w, h
      );
    } else if (scene === 'race-grass-finish') {
      content =
        /* 2 srovnávací karty vedle sebe */
        '<rect x="4" y="4" width="222" height="334" rx="18" fill="#65e642" stroke="#16a34a" stroke-width="2.5"/>' +
        '<rect x="18" y="18" width="194" height="34" rx="10" fill="#ffffff" fill-opacity="0.95"/>' +
        '<text x="115" y="40" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800" fill="#15803d">1. Zpomalení na trávě</text>' +
        /* kus asfaltu dole + tráva nahoře */
        '<rect x="6" y="196" width="218" height="106" fill="#0f172a"/>' +
        raceCarGroup('translate(116,120) rotate(-10) scale(1.4)', '#ec4899', '#be185d') +
        '<rect x="30" y="152" width="170" height="28" rx="9" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>' +
        '<text x="115" y="170" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" fill="#b91c1c">Tráva: jen 1 krok</text>' +
        raceCarGroup('translate(116,248) scale(1.4)', '#ec4899', '#be185d') +
        '<rect x="30" y="294" width="170" height="28" rx="9" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>' +
        '<text x="115" y="312" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" fill="#047857">Asfalt: plné 3 kroky</text>' +
        /* pravá karta: cílová čára */
        '<rect x="238" y="4" width="222" height="334" rx="18" fill="#0f172a" stroke="#475569" stroke-width="2.5"/>' +
        '<rect x="252" y="18" width="194" height="34" rx="10" fill="#ffffff" fill-opacity="0.95"/>' +
        '<text x="349" y="40" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800" fill="#0f172a">2. Cílová čára</text>' +
        '<line x1="396" y1="74" x2="396" y2="274" stroke="#ffffff" stroke-width="12"/>' +
        raceCarGroup('translate(348,174) scale(1.7)', '#ec4899', '#be185d') +
        '<rect x="258" y="286" width="182" height="36" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/>' +
        '<text x="349" y="309" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="800" fill="#92400e">Dotyk bílé → zastav vše!</text>';
    } else if (scene === 'race-bumper') {
      content = stageChrome(
        '<rect x="6" y="39" width="452" height="297" rx="14" fill="#65e642"/>' +
        '<path d="M 46,272 C 92,140 238,108 394,148" fill="none" stroke="#0f172a" stroke-width="96" stroke-linecap="round"/>' +
        /* červený bumper puntík na kraji zatáčky */
        '<circle cx="298" cy="134" r="24" fill="#ef4444" stroke="#ffffff" stroke-width="3"/>' +
        '<circle cx="298" cy="134" r="34" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="6 5"/>' +
        /* auto odražené zpět */
        raceCarGroup('translate(212,148) rotate(-10) scale(1.5)', '#ec4899', '#be185d') +
        /* výrazná zpětná šipka odrazu */
        '<line x1="258" y1="142" x2="122" y2="168" stroke="#facc15" stroke-width="5" stroke-linecap="round"/>' +
        '<polygon points="108,171 128,158 131,176" fill="#facc15"/>' +
        '<rect x="22" y="254" width="276" height="64" rx="14" fill="#ffffff" fill-opacity="0.95" stroke="#ef4444" stroke-width="2"/>' +
        '<text x="38" y="279" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800" fill="#be123c">Náraz do červené překážky</text>' +
        '<text x="38" y="301" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700" fill="#475569">Auto couvne: 5× dopředu o −4 kroky</text>',
        w, h
      );
    } else if (scene === 'race-boost') {
      content = stageChrome(
        '<rect x="6" y="39" width="452" height="297" rx="14" fill="#65e642"/>' +
        '<rect x="6" y="114" width="452" height="120" fill="#0f172a"/>' +
        /* žlutý zrychlovač obdélník */
        '<rect x="136" y="148" width="96" height="52" rx="8" fill="#facc15" stroke="#ffffff" stroke-width="2.5"/>' +
        '<text x="184" y="180" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800" fill="#713f12">TURBO »</text>' +
        /* pohybové čáry rychlosti */
        '<line x1="242" y1="158" x2="296" y2="158" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="250" y1="174" x2="298" y2="174" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>' +
        '<line x1="242" y1="190" x2="296" y2="190" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>' +
        raceCarGroup('translate(342,174) scale(1.65)', '#ec4899', '#be185d') +
        '<rect x="22" y="254" width="286" height="64" rx="14" fill="#ffffff" fill-opacity="0.95" stroke="#eab308" stroke-width="2"/>' +
        '<text x="38" y="279" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800" fill="#a16207">Průjezd žlutým zrychlovačem</text>' +
        '<text x="38" y="301" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700" fill="#475569">Auto vystřelí vpřed: 10× o +4 kroky</text>',
        w, h
      );
    } else if (scene === 'race-opponent') {
      content =
        '<rect x="4" y="4" width="456" height="334" rx="20" fill="#ffffff" stroke="#e2e8f0" stroke-width="2.5"/>' +
        /* horní startovní rošt se dvěma auty */
        '<rect x="20" y="18" width="424" height="148" rx="16" fill="#65e642" stroke="#cbd5e1" stroke-width="2"/>' +
        '<rect x="20" y="42" width="424" height="100" fill="#0f172a"/>' +
        '<line x1="154" y1="42" x2="154" y2="142" stroke="#ffffff" stroke-width="9"/>' +
        raceCarGroup('translate(216,72) scale(1.25)', '#ec4899', '#be185d') +
        raceCarGroup('translate(216,112) scale(1.25)', '#f59e0b', '#b45309') +
        '<text x="272" y="77" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#f9a8d4">Fialové auto (y: 158)</text>' +
        '<text x="272" y="117" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#fde047">Žluté auto (y: 140)</text>' +
        /* dolní 2 karty kláves */
        '<rect x="20" y="182" width="204" height="140" rx="16" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="2"/>' +
        '<text x="122" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#be185d">Hráč 1 · Fialové auto</text>' +
        keyCap(103, 218, '↑', '#db2777') +
        keyCap(60, 260, '←', '#475569') +
        keyCap(103, 260, '↓', '#cbd5e1') +
        keyCap(146, 260, '→', '#475569') +
        '<rect x="240" y="182" width="204" height="140" rx="16" fill="#fffbeb" stroke="#fcd34d" stroke-width="2"/>' +
        '<text x="342" y="206" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#b45309">Hráč 2 · Žluté auto</text>' +
        keyCap(323, 218, 'W', '#d97706') +
        keyCap(280, 260, 'A', '#475569') +
        keyCap(323, 260, 'S', '#cbd5e1') +
        keyCap(366, 260, 'D', '#475569');
    } else if (scene === 'race-podium') {
      content = stageChrome(
        raceTrackBase({ finishLine: true, bumpers: true, boost: true, timer: true, timerVal: '9.8', cars: true }) +
        '<rect x="116" y="138" width="232" height="58" rx="16" fill="#0f172a" fill-opacity="0.92" stroke="#fbbf24" stroke-width="2.5"/>' +
        '<text x="232" y="164" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800" fill="#fde047">🏁 A můžeme hrát!</text>' +
        '<text x="232" y="184" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#e2e8f0">Šipky vs. W, A, D · Kdo bude rychlejší?</text>',
        w, h
      );
    } else if (scene === 'catch-complete') {
      content = stageChrome(
        meadowBase({ score: '2' }) +
        '<line x1="334" y1="74" x2="334" y2="180" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 6" opacity="0.65"/>' +
        appleGroup('translate(334,208) scale(1.12)') +
        bowlGroup('translate(194,292) scale(1.18)'),
        w, h
      );
    } else if (scene === 'catch-bowl') {
      content = stageChrome(
        meadowBase({}) +
        /* vodorovné šipky pohybu vlevo a vpravo */
        '<line x1="170" y1="292" x2="88" y2="292" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>' +
        '<polygon points="74,292 92,282 92,302" fill="#0f172a"/>' +
        '<line x1="294" y1="292" x2="376" y2="292" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>' +
        '<polygon points="390,292 372,282 372,302" fill="#0f172a"/>' +
        bowlGroup('translate(232,292) scale(1.22)') +
        /* klávesy šipek nahoře */
        '<rect x="148" y="66" width="168" height="72" rx="14" fill="#ffffff" fill-opacity="0.94" stroke="#cbd5e1" stroke-width="2"/>' +
        '<text x="232" y="86" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="800" fill="#475569">POHYB MISKY (X)</text>' +
        keyCap(178, 94, '←', '#0d9488') +
        keyCap(248, 94, '→', '#0d9488'),
        w, h
      );
    } else if (scene === 'catch-fall') {
      content = stageChrome(
        meadowBase({}) +
        /* pád svisle dolů */
        '<line x1="232" y1="96" x2="232" y2="274" stroke="#ef4444" stroke-width="4" stroke-dasharray="7 6" stroke-linecap="round"/>' +
        '<polygon points="232,290 222,272 242,272" fill="#ef4444"/>' +
        /* zpětný oblouk nahoru */
        '<path d="M262,296 C348,274 348,108 264,86" fill="none" stroke="#0d9488" stroke-width="4" stroke-linecap="round"/>' +
        '<polygon points="254,84 272,77 269,95" fill="#0d9488"/>' +
        appleGroup('translate(232,90) scale(1.05)') +
        '<g opacity="0.45">' + appleGroup('translate(232,202) scale(1.05)') + '</g>' +
        '<rect x="316" y="168" width="128" height="44" rx="12" fill="#ffffff" fill-opacity="0.94" stroke="#0d9488" stroke-width="2"/>' +
        '<text x="380" y="187" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" fill="#0f766e">Dotek dna</text>' +
        '<text x="380" y="204" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#475569">→ skok nahoru</text>',
        w, h
      );
    } else if (scene === 'catch-random') {
      content = stageChrome(
        meadowBase({}) +
        /* horní pás náhodných pozic x */
        '<rect x="32" y="56" width="400" height="58" rx="14" fill="#ffffff" fill-opacity="0.82" stroke="#0d9488" stroke-width="2.2" stroke-dasharray="7 5"/>' +
        '<text x="232" y="132" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="800" fill="#0f766e">x = náhodně vlevo až vpravo (−200 .. 200)</text>' +
        '<g opacity="0.32">' + appleGroup('translate(76,86) scale(0.9)') + '</g>' +
        '<g opacity="0.32">' + appleGroup('translate(178,86) scale(0.9)') + '</g>' +
        appleGroup('translate(292,86) scale(1.04)') +
        '<g opacity="0.32">' + appleGroup('translate(388,86) scale(0.9)') + '</g>' +
        '<line x1="292" y1="116" x2="292" y2="234" stroke="#ef4444" stroke-width="3.5" stroke-dasharray="6 6"/>' +
        '<polygon points="292,248 283,232 301,232" fill="#ef4444"/>' +
        bowlGroup('translate(152,292) scale(1.12)'),
        w, h
      );
    } else if (scene === 'catch-touch') {
      content = stageChrome(
        meadowBase({}) +
        bowlGroup('translate(210,292) scale(1.22)') +
        appleGroup('translate(210,260) scale(1.05)') +
        /* kroužek doteku */
        '<circle cx="210" cy="276" r="36" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-dasharray="6 5"/>' +
        /* oblouk zpět nahoru na náhodné x */
        '<path d="M236,246 C276,178 308,136 350,94" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>' +
        '<polygon points="360,84 342,90 354,102" fill="#16a34a"/>' +
        '<g opacity="0.65">' + appleGroup('translate(372,82) scale(0.85)') + '</g>' +
        '<rect x="24" y="64" width="214" height="46" rx="12" fill="#ffffff" fill-opacity="0.95" stroke="#16a34a" stroke-width="2"/>' +
        '<text x="131" y="84" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#15803d">Dotek s miskou (Bowl)</text>' +
        '<text x="131" y="101" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#475569">→ okamžitý skok zpět nahoru</text>',
        w, h
      );
    } else if (scene === 'catch-score') {
      content = stageChrome(
        meadowBase({ score: '5' }) +
        /* zvýrazněný rámeček kolem skóre */
        '<rect x="13" y="43" width="112" height="34" rx="10" fill="none" stroke="#f97316" stroke-width="3" stroke-dasharray="5 4"/>' +
        /* 2 jasné štítky +1 / -1 */
        '<rect x="148" y="62" width="144" height="58" rx="14" fill="#ecfdf5" stroke="#10b981" stroke-width="2.2"/>' +
        '<text x="220" y="87" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#065f46">Chyceno: +1</text>' +
        '<text x="220" y="107" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#047857">dotek s miskou</text>' +
        '<rect x="304" y="62" width="142" height="58" rx="14" fill="#fff1f2" stroke="#f43f5e" stroke-width="2.2"/>' +
        '<text x="375" y="87" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" fill="#be123c">Minuto: −1</text>' +
        '<text x="375" y="107" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#9f1239">dopad na okraj</text>' +
        bowlGroup('translate(198,292) scale(1.18)') +
        appleGroup('translate(198,256) scale(1.02)') +
        '<g opacity="0.72">' + appleGroup('translate(366,294) scale(0.95)') + '</g>',
        w, h
      );
    } else if (scene === 'catch-hazard') {
      content = stageChrome(
        meadowBase({ score: '7' }) +
        /* bezpečné jablko vlevo */
        '<line x1="126" y1="86" x2="126" y2="174" stroke="#16a34a" stroke-width="3" stroke-dasharray="6 6"/>' +
        appleGroup('translate(126,196) scale(1.05)') +
        /* nebezpečný kámen vpravo */
        '<line x1="312" y1="86" x2="312" y2="212" stroke="#e11d48" stroke-width="3.5" stroke-dasharray="6 5"/>' +
        hazardRockGroup('translate(312,232) scale(1.15)') +
        '<circle cx="312" cy="232" r="32" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-dasharray="6 4"/>' +
        bowlGroup('translate(154,292) scale(1.18)') +
        '<rect x="220" y="54" width="224" height="52" rx="13" fill="#fff1f2" stroke="#e11d48" stroke-width="2.2"/>' +
        '<text x="332" y="76" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="800" fill="#be123c">⚠ Pozor na padající překážku!</text>' +
        '<text x="332" y="96" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#881337">Dotek s miskou = zastav vše</text>',
        w, h
      );
    }

    var safeAria = String(aria || 'Ukázka ve Scratchi').replace(/"/g, '&quot;');
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + (width || w) + '" role="img" aria-label="' + safeAria + '" style="display:block;max-width:100%;height:auto;">' +
        content +
      '</svg>'
    );
  }

  function getTopicIcon(iconId) {
    if (iconId === 'apple-bowl') {
      return (
        '<svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">' +
          '<path d="M18,7 C14,4 10,8 11,13 C12,17 15,19 18,18 C21,19 24,17 25,13 C26,8 22,4 18,7 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.3"/>' +
          '<path d="M18,7 Q19,3 22,3" fill="none" stroke="#78350f" stroke-width="1.6" stroke-linecap="round"/>' +
          '<path d="M7,23 C7,31 12,33 18,33 C24,33 29,31 29,23 Z" fill="#c2590a" stroke="#7c2d12" stroke-width="1.4"/>' +
          '<ellipse cx="18" cy="23" rx="11" ry="3" fill="#7c2d12"/>' +
        '</svg>'
      );
    }
    if (iconId === 'race-car') {
      return (
        '<svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">' +
          '<rect x="3" y="25" width="30" height="5" rx="2.5" fill="#cbd5e1"/>' +
          '<g transform="translate(18,17) scale(0.76)">' +
            '<rect x="-15" y="-12" width="9" height="4.5" rx="1.5" fill="#0f172a"/>' +
            '<rect x="6" y="-12" width="9" height="4.5" rx="1.5" fill="#0f172a"/>' +
            '<rect x="-15" y="7.5" width="9" height="4.5" rx="1.5" fill="#0f172a"/>' +
            '<rect x="6" y="7.5" width="9" height="4.5" rx="1.5" fill="#0f172a"/>' +
            '<rect x="-17" y="-9" width="34" height="18" rx="4.5" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.6"/>' +
            '<rect x="3" y="-6" width="7" height="12" rx="1.8" fill="#bae6fd"/>' +
          '</g>' +
        '</svg>'
      );
    }
    if (iconId === 'pencil-palette') {
      return (
        '<svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">' +
          '<circle cx="11" cy="27" r="4" fill="#ef4444"/>' +
          '<circle cx="21" cy="28" r="4" fill="#3b82f6"/>' +
          '<circle cx="29" cy="24" r="3.5" fill="#22c55e"/>' +
          '<g transform="translate(8,22) rotate(-45)">' +
            '<polygon points="0,0 5,-2.5 5,2.5" fill="#1e293b"/>' +
            '<rect x="5" y="-3.5" width="16" height="7" rx="1" fill="#facc15" stroke="#a16207" stroke-width="1.2"/>' +
            '<rect x="21" y="-3.5" width="4.5" height="7" rx="1.5" fill="#fb7185" stroke="#be123c" stroke-width="1"/>' +
          '</g>' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">' +
        '<rect x="6" y="7" width="24" height="9" rx="4.5" fill="#f59e0b"/>' +
        '<rect x="6" y="19" width="18" height="9" rx="4.5" fill="#4c97ff"/>' +
      '</svg>'
    );
  }

  function mountAll() {
    var nodes = document.querySelectorAll('[data-sc]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      try {
        var cfg = JSON.parse(el.getAttribute('data-sc'));
        el.innerHTML = renderScene(cfg.scene, cfg.width, cfg.aria);
      } catch (e) {
        /* ignorovat neplatnou definici */
      }
    }
  }

  global.ScratchSvg = {
    renderScene: renderScene,
    getTopicIcon: getTopicIcon,
    mountAll: mountAll
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll);
  } else {
    mountAll();
  }
})(window);
