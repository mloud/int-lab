/* ==========================================================================
   Učitelský PIN zámek (OS2026) pro metodické listy učebnice Scratch
   - Synchronně skryje obsah ještě před vykreslením (nulový problik řešení)
   - Blokuje tisk (Ctrl+P), dokud není stránka odemčena
   - Ověřuje SHA-256 hash (včetně čistě JS fallbacku pro HTTP v lokální síti)
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'intlab_sc_teacher_unlocked_v1';
  var EXPECTED_HASH = '1315e5df74ae234ea7d73028d852847e6ef87634f0189016e86e1f23deb5034f';

  function isUnlocked() {
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function setUnlocked(val) {
    try {
      if (val) window.sessionStorage.setItem(STORAGE_KEY, '1');
      else window.sessionStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      /* ignorovat chyby sessionStorage */
    }
  }

  function sha256Fallback(ascii) {
    function rightRotate(v, amt) { return (v >>> amt) | (v << (32 - amt)); }
    var maxWord = Math.pow(2, 32);
    var result = '';
    var words = [];
    var asciiBitLength = ascii.length * 8;
    var hash = [];
    var k = [];
    var primeCounter = 0;
    var isComposite = {};
    for (var candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (var i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += '\x80';
    while ((ascii.length % 64) - 56) ascii += '\x00';
    for (var idx = 0; idx < ascii.length; idx++) {
      var code = ascii.charCodeAt(idx);
      words[idx >> 2] |= code << (((3 - idx) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (var j = 0; j < words.length;) {
      var w = words.slice(j, (j += 16));
      var oldHash = hash.slice(0);
      hash = hash.slice(0, 8);
      for (var t = 0; t < 64; t++) {
        var w15 = w[t - 15], w2 = w[t - 2];
        var a = hash[0], e = hash[4];
        var temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[t] +
          (w[t] =
            t < 16
              ? w[t]
              : (w[t - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[t - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        var temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (var m = 0; m < 8; m++) hash[m] = (hash[m] + oldHash[m]) | 0;
    }
    for (var n = 0; n < 8; n++) {
      for (var s = 3; s + 1; s--) {
        var b = (hash[n] >> (s * 8)) & 255;
        result += (b < 16 ? '0' : '') + b.toString(16);
      }
    }
    return result;
  }

  function hashPin(pin) {
    var normalized = String(pin || '').trim().toUpperCase();
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      var bytes = new window.TextEncoder().encode(normalized);
      return window.crypto.subtle.digest('SHA-256', bytes).then(function (buf) {
        return Array.from(new Uint8Array(buf))
          .map(function (b) { return b.toString(16).padStart(2, '0'); })
          .join('');
      });
    }
    return Promise.resolve(sha256Fallback(normalized));
  }

  function injectLockStyles() {
    var style = document.createElement('style');
    style.id = 'scTeacherLockStyle';
    style.textContent =
      'html.sc-locked body > *:not(#scTeacherLockOverlay) { visibility: hidden !important; }' +
      '@media print { html.sc-locked * { display: none !important; } }' +
      '#scTeacherLockOverlay {' +
      '  position: fixed; inset: 0; z-index: 99999;' +
      '  background: rgba(15, 23, 42, 0.72); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);' +
      '  display: flex; align-items: center; justify-content: center; padding: 20px;' +
      '  font-family: var(--font-sans, Quicksand, system-ui, -apple-system, Segoe UI, sans-serif);' +
      '}' +
      '.sc-lock-card {' +
      '  width: 100%; max-width: 410px; background: rgba(255, 255, 255, 0.96); color: #0f172a;' +
      '  border-radius: 28px; padding: 32px 28px; box-shadow: 0 28px 65px -15px rgba(2, 6, 23, 0.45);' +
      '  text-align: center; border: 3px solid rgba(255, 255, 255, 0.95);' +
      '}' +
      '.sc-lock-badge {' +
      '  display: inline-flex; align-items: center; justify-content: center;' +
      '  width: 58px; height: 58px; border-radius: 18px; margin-bottom: 14px;' +
      '  background: linear-gradient(135deg, #fff7ed, #ffedd5); border: 1.5px solid #fed7aa; font-size: 26px;' +
      '}' +
      '.sc-lock-card h2 { margin: 0 0 8px; font-size: 21px; font-weight: 700; color: #0f172a; letter-spacing: -0.02em; }' +
      '.sc-lock-card p { margin: 0 0 20px; font-size: 14px; font-weight: 600; color: #64748b; line-height: 1.55; }' +
      '.sc-lock-form { display: flex; flex-direction: column; gap: 10px; }' +
      '.sc-lock-input {' +
      '  width: 100%; box-sizing: border-box; padding: 12px 14px; font-size: 16px;' +
      '  font-family: var(--font-mono, ui-monospace, Consolas, monospace); font-weight: 700; text-align: center;' +
      '  letter-spacing: 0.14em; border-radius: 14px; border: 1.5px solid #cbd5e1; background: #f8fafc; outline: none;' +
      '  transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;' +
      '}' +
      '.sc-lock-input:focus { border-color: #ea580c; background: #ffffff; box-shadow: 0 0 0 4px rgba(234, 88, 12, 0.14); }' +
      '.sc-lock-submit {' +
      '  width: 100%; padding: 12px 16px; border-radius: 14px; border: none;' +
      '  background: linear-gradient(135deg, #ea580c, #c2410c); color: #ffffff; font-size: 14.5px; font-weight: 700;' +
      '  font-family: inherit; cursor: pointer; box-shadow: 0 8px 18px -6px rgba(234, 88, 12, 0.5);' +
      '  transition: filter 0.15s ease, transform 0.12s ease;' +
      '}' +
      '.sc-lock-submit:hover { filter: brightness(1.07); transform: translateY(-1px); }' +
      '.sc-lock-error { min-height: 18px; font-size: 12.5px; font-weight: 700; color: #e11d48; margin: 2px 0 0; }' +
      '.sc-lock-back {' +
      '  display: inline-block; margin-top: 12px; font-size: 13px; font-weight: 700;' +
      '  color: #64748b; text-decoration: none;' +
      '}' +
      '.sc-lock-back:hover { color: #0f172a; text-decoration: underline; }';
    document.head.appendChild(style);
  }

  function getStudentBackHref() {
    var path = window.location.pathname || '';
    if (path.indexOf('/temata/') !== -1) return 'index.html';
    return '../index.html';
  }

  function addRelockButton() {
    var bar = document.querySelector('.teacher-topbar-right, .hub-top-actions');
    if (!bar || document.getElementById('scRelockBtn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'scRelockBtn';
    btn.className = bar.classList.contains('teacher-topbar-right') ? 't-btn' : 'hub-top-btn';
    btn.title = 'Zamknout učitelskou sekci';
    btn.textContent = 'Zamknout';
    btn.addEventListener('click', function () {
      setUnlocked(false);
      window.location.reload();
    });
    bar.appendChild(btn);
  }

  function mountLockOverlay() {
    if (document.getElementById('scTeacherLockOverlay')) return;
    var overlay = document.createElement('div');
    overlay.id = 'scTeacherLockOverlay';
    overlay.innerHTML =
      '<div class="sc-lock-card">' +
      '  <div class="sc-lock-badge" aria-hidden="true">&#128274;</div>' +
      '  <h2>Sekce pro učitele</h2>' +
      '  <p>Metodické listy obsahují vzorová řešení úloh ve Scratchi. Pro zobrazení zadejte učitelský PIN.</p>' +
      '  <form class="sc-lock-form" id="scLockForm">' +
      '    <input class="sc-lock-input" id="scPinInput" type="password" autocomplete="off" placeholder="Zadejte PIN" required />' +
      '    <button class="sc-lock-submit" type="submit">Odemknout metodiku</button>' +
      '    <div class="sc-lock-error" id="scPinError" role="alert"></div>' +
      '  </form>' +
      '  <a class="sc-lock-back" href="' + getStudentBackHref() + '">← Zpět na žákovskou verzi</a>' +
      '</div>';
    document.body.appendChild(overlay);

    var form = document.getElementById('scLockForm');
    var input = document.getElementById('scPinInput');
    var errorEl = document.getElementById('scPinError');

    if (input) input.focus();

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var val = input ? input.value : '';
        hashPin(val).then(function (digest) {
          if (digest === EXPECTED_HASH) {
            setUnlocked(true);
            document.documentElement.classList.remove('sc-locked');
            overlay.remove();
            addRelockButton();
          } else {
            if (errorEl) errorEl.textContent = 'Nesprávný PIN. Zkuste to znovu.';
            if (input) {
              input.value = '';
              input.focus();
            }
          }
        });
      });
    }
  }

  if (isUnlocked()) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', addRelockButton);
    } else {
      addRelockButton();
    }
    return;
  }

  document.documentElement.classList.add('sc-locked');
  injectLockStyles();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountLockOverlay);
  } else {
    mountLockOverlay();
  }
})();
