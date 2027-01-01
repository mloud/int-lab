/* ==========================================================================
   Úvodní rozcestník + Část 1: Příprava projektu (4 čisté kroky)
   Žádné formuláře, žádný Krok 5 — čistý řetězec statických šablonových
   promptů (1. Rozbor → 2. Rešerše → 3. Návrh → 4. Lidé → Část 2: Dialog s AI).
   ========================================================================== */

(function (global) {
  'use strict';

  var COPY_ICON_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>' +
      '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>' +
    '</svg>';

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPromptHtml(rawText) {
    var html = escapeHtml(rawText);
    html = html.replace(/\[([^\]]+)\]/g, '<span class="placeholder-tag">[$1]</span>');
    html = html.replace(/^=== (.+?) ===$/gm, '<span class="prompt-section-tag">$1</span>');
    return html;
  }

  function showToast(message) {
    var toast = document.getElementById('toast');
    var toastText = document.getElementById('toastText');
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add('visible');
    if (showToast._timer) clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.classList.remove('visible');
    }, 2500);
  }

  function copyToClipboard(text, btn, toastMsg) {
    var ok = false;
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      ok = document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) {
      ok = false;
    }

    function flashCopied() {
      showToast(toastMsg || 'Zkopírováno do schránky');
      if (!btn) return;
      var span = btn.querySelector('span');
      var prev = span ? span.textContent : btn.textContent;
      btn.classList.add('copied');
      if (span) span.textContent = 'Zkopírováno ✓';
      setTimeout(function () {
        btn.classList.remove('copied');
        if (span) span.textContent = prev;
      }, 1800);
    }

    if (!ok && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(flashCopied).catch(function () {
        showToast('Text označte myší a zkopírujte pomocí Ctrl+C.');
      });
      return;
    }

    if (ok) {
      flashCopied();
    } else {
      showToast('Text označte myší a zkopírujte pomocí Ctrl+C.');
    }
  }

  function initPrepApp() {
    var data = global.AiTvorbaPrepData;
    var root = document.getElementById('prepRoot');
    if (!data || !root) return;

    var currentView = 'home'; // 'home' | 'prep' | 'build'
    var activePrepIdx = 0;    // 0=Přehled, 1..4=Kroky 1–4
    var activeStepTab = {};   // pro krok 4 (0=A, 1=B)
    var tipsOpen = {};        // sbalitelná podrobnější nápověda
    var promptExpanded = {};  // rozbalení celé výšky promptu

    var dom = {
      homeMain: document.getElementById('homeMain'),
      prepMain: document.getElementById('prepMain'),
      appMain: document.getElementById('appMain'),
      homeNavTag: document.getElementById('homeNavTag'),
      prepStepper: document.getElementById('prepStepper'),
      buildStepper: document.getElementById('buildStepper'),
      quickSwitchBtn: document.getElementById('quickSwitchBtn'),
      quickSwitchLabel: document.getElementById('quickSwitchLabel'),
      brandResetBtn: document.getElementById('brandResetBtn'),
      homeBtnPrep: document.getElementById('homeBtnPrep'),
      homeBtnBuild: document.getElementById('homeBtnBuild'),
      backToHomeFromBuild: document.getElementById('backToHomeFromBuild')
    };

    function updatePrepStepper() {
      if (!dom.prepStepper) return;
      var defaultLabels = { 0: '★', 1: '1', 2: '2', 3: '3', 4: '4' };
      dom.prepStepper.querySelectorAll('[data-prep-idx]').forEach(function (btn) {
        var idx = Number(btn.getAttribute('data-prep-idx'));
        var isActive = idx === activePrepIdx;
        var isDone = idx > 0 && idx < activePrepIdx;
        btn.classList.toggle('active', isActive);
        btn.classList.toggle('is-filled', isDone);
        var numEl = btn.querySelector('.step-num');
        if (numEl) {
          numEl.textContent = isDone ? '✓' : defaultLabels[idx];
        }
      });
    }

    function renderPage0() {
      var cardsHtml = data.steps.map(function (st) {
        return (
          '<button type="button" class="prep-map-card" data-go-prep="' + st.num + '">' +
            '<div class="prep-map-card-head">' +
              '<span class="prep-map-num">' + st.num + '</span>' +
              '<span class="prep-env-badge ' + escapeHtml(st.envType) + '">' + escapeHtml(st.envBadge) + '</span>' +
            '</div>' +
            '<div>' +
              '<h4>' + escapeHtml(st.title) + '</h4>' +
              '<p>' + escapeHtml(st.mapDesc) + '</p>' +
            '</div>' +
            '<div class="prep-map-cta">' +
              '<span>Otevřít Krok ' + st.num + '</span>' +
              '<span aria-hidden="true">→</span>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      return (
        '<section class="prep-glass-card" aria-labelledby="prepHeroTitle">' +
          '<div class="prep-compact-top">' +
            '<span class="info-tag">' + escapeHtml(data.hero.pill) + '</span>' +
          '</div>' +

          '<div class="prep-step-header">' +
            '<div>' +
              '<h1 id="prepHeroTitle" class="prep-step-title">' + escapeHtml(data.hero.title) + '</h1>' +
              '<p class="prep-goal-callout"><strong>Jak postupovat:</strong> ' + escapeHtml(data.hero.subtitle) + '</p>' +
            '</div>' +
          '</div>' +

          '<div class="prep-map-grid-4">' + cardsHtml + '</div>' +

          '<div class="prep-step-footer">' +
            '<button type="button" class="secondary-btn" data-nav-action="home">← Úvodní rozcestník</button>' +
            '<button type="button" class="primary-btn" data-go-prep="1">' +
              '<span>Začít Krokem 1: Rozbor zadání</span>' +
              '<span aria-hidden="true">→</span>' +
            '</button>' +
          '</div>' +
        '</section>'
      );
    }

    function getStepPromptText(st) {
      if (st && st.isFinalDialog && global.AiTvorbaDialogData) {
        return global.AiTvorbaDialogData.promptTemplate || '';
      }
      if (st && Array.isArray(st.promptTabs) && st.promptTabs.length) {
        return st.promptTabs[activeStepTab[st.id] || 0].prompt;
      }
      return (st && st.promptTemplate) || '';
    }

    function renderFinalToolShortcuts() {
      var dlg = global.AiTvorbaDialogData;
      var reg = global.AiTvorbaRegistry;
      if (!dlg || !Array.isArray(dlg.toolShortcuts)) return '';
      var cards = dlg.toolShortcuts.map(function (item) {
        var m = reg ? reg.getMethod(item.methodId) : null;
        var th = (m && m.meta && m.meta.theme)
          ? m.meta.theme
          : { main: '#2563eb', dark: '#1d4ed8', soft: '#eff6ff', border: '#bfdbfe' };
        var styleVars =
          '--card-main:' + th.main + ';' +
          '--card-dark:' + th.dark + ';' +
          '--card-soft:' + th.soft + ';' +
          '--card-border:' + th.border + ';';
        return (
          '<button type="button" class="dialog-shortcut-card" data-open-export="' + escapeHtml(item.methodId) + '" style="' + styleVars + '">' +
            '<div>' +
              '<span class="dialog-shortcut-tag">' + escapeHtml(item.tag) + '</span>' +
              '<h4>' + escapeHtml(item.name) + '</h4>' +
              '<p>' + escapeHtml(item.desc) + '</p>' +
            '</div>' +
            '<div class="dialog-shortcut-cta">' +
              '<span>Postup a export</span>' +
              '<span aria-hidden="true">→</span>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="dialog-next-box" style="margin-top:0.9rem;">' +
          '<div class="dialog-next-head">' +
            '<h3>' + escapeHtml(dlg.nextTitle) + '</h3>' +
            '<p>' + escapeHtml(dlg.nextSubtitle) + '</p>' +
          '</div>' +
          '<div class="dialog-shortcuts-grid">' + cards + '</div>' +
        '</div>'
      );
    }

    function renderStepPage(stepIdx) {
      var st = data.steps[stepIdx - 1];
      if (!st) return '';

      var hasTabs = Array.isArray(st.promptTabs) && st.promptTabs.length > 0;
      var curTabIdx = hasTabs ? (activeStepTab[st.id] || 0) : 0;
      var activePromptText = getStepPromptText(st);
      var activeBanner = hasTabs ? st.promptTabs[curTabIdx].banner : st.promptBanner;
      var isExp = Boolean(promptExpanded[st.id]);
      var isTipsOpen = Boolean(tipsOpen[st.id]);

      var recipeHtml = (st.quickSteps || []).map(function (txt, idx) {
        var stepHtml =
          '<div class="prep-recipe-item">' +
            '<span class="prep-recipe-num" aria-hidden="true">' + (idx + 1) + '</span>' +
            '<span>' + escapeHtml(txt) + '</span>' +
          '</div>';
        return idx < st.quickSteps.length - 1
          ? (stepHtml + '<span class="prep-recipe-arrow" aria-hidden="true">→</span>')
          : stepHtml;
      }).join('');

      var tabsHtml = '';
      if (hasTabs) {
        var tabBtns = st.promptTabs.map(function (t, i) {
          var isAct = i === curTabIdx;
          return (
            '<button type="button" class="prompt-seg-btn' + (isAct ? ' active' : '') + '" data-step-tab="' + escapeHtml(st.id) + ':' + i + '" aria-pressed="' + String(isAct) + '">' +
              escapeHtml(t.label) +
            '</button>'
          );
        }).join('');
        tabsHtml =
          '<div class="prep-prompt-tabs-row">' +
            '<div class="prompt-seg-tabs" role="tablist">' + tabBtns + '</div>' +
          '</div>';
      }

      var thinkList = (st.thinkQuestions || []).map(function (q) {
        return '<li>' + escapeHtml(q) + '</li>';
      }).join('');
      var rulesList = (st.extraRules || []).map(function (r) {
        return '<li>' + escapeHtml(r) + '</li>';
      }).join('');

      var prevLabel = stepIdx === 1
        ? 'Zpět na Přehled'
        : ('Zpět na Krok ' + (stepIdx - 1));

      var rightFooterHtml = stepIdx < 4
        ? (
            '<button type="button" class="primary-btn" data-go-prep="' + (stepIdx + 1) + '">' +
              '<span>Pokračovat na Krok ' + (stepIdx + 1) + ': ' + escapeHtml(data.steps[stepIdx].shortLabel) + '</span>' +
              '<span aria-hidden="true">→</span>' +
            '</button>'
          )
        : (
            '<button type="button" class="primary-btn" data-nav-action="build">' +
              '<span>Otevřít celý přehled Části 2</span>' +
              '<span aria-hidden="true">→</span>' +
            '</button>'
          );

      var extraBottomHtml = st.isFinalDialog ? renderFinalToolShortcuts() : '';

      return (
        '<section class="prep-glass-card" aria-labelledby="prepStepTitle">' +
          '<div class="prep-compact-top">' +
            '<span class="info-tag">Část 1 · Krok ' + st.num + ' ze 4</span>' +
            '<span class="prep-env-badge ' + escapeHtml(st.envType || 'chat') + '">' + escapeHtml(st.envBadge) + '</span>' +
          '</div>' +

          '<div class="prep-step-header">' +
            '<div>' +
              '<h1 id="prepStepTitle" class="prep-step-title">' + escapeHtml(st.title) + '</h1>' +
              '<p class="prep-goal-callout"><strong>Co tady uděláš:</strong> ' + escapeHtml(st.goal) + '</p>' +
            '</div>' +
          '</div>' +

          '<div class="prep-recipe-strip" role="note">' + recipeHtml + '</div>' +

          '<div class="prep-key-rule" role="note">' +
            '<span aria-hidden="true">🛡</span>' +
            '<span><strong>Důležité pravidlo:</strong> ' + escapeHtml(st.keyRule) + '</span>' +
          '</div>' +

          '<div class="prep-prompt-card' + (isExp ? ' is-expanded' : '') + '" id="prepPromptCard_' + escapeHtml(st.id) + '">' +
            '<div class="prep-prompt-head">' +
              '<div class="prep-prompt-title-wrap">' +
                '<strong>' + escapeHtml(st.promptTitle) + '</strong>' +
              '</div>' +
              '<div class="prep-ai-head-actions">' +
                '<a class="prep-mini-link" href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer">Otevřít běžný Gemini chat ↗</a>' +
                '<button type="button" class="expand-btn" data-toggle-expand="' + escapeHtml(st.id) + '">' +
                  '<span>' + (isExp ? 'Sbalit text' : 'Rozbalit celý') + '</span>' +
                '</button>' +
                '<button type="button" class="copy-btn copy-btn-prominent" data-copy-prompt="' + (stepIdx - 1) + '">' +
                  COPY_ICON_SVG +
                  '<span>Kopírovat prompt</span>' +
                '</button>' +
              '</div>' +
            '</div>' +
            tabsHtml +
            '<div class="prompt-template-banner">' +
              '<span aria-hidden="true">✎</span>' +
              '<span>' + escapeHtml(activeBanner) + '</span>' +
            '</div>' +
            '<pre class="prep-prompt-code">' + formatPromptHtml(activePromptText) + '</pre>' +
          '</div>' +

          '<div class="prep-tips-drawer">' +
            '<button type="button" class="prep-tips-toggle" data-tips-toggle="' + escapeHtml(st.id) + '" aria-expanded="' + String(isTipsOpen) + '">' +
              '<span>💡 Podrobnější otázky a tipy k tomuto kroku</span>' +
              '<span class="drawer-state-pill">' + (isTipsOpen ? 'Skrýt tipy ▴' : 'Zobrazit tipy ▾') + '</span>' +
            '</button>' +
            '<div class="prep-tips-body' + (isTipsOpen ? '' : ' is-hidden') + '" id="prepTipsBody_' + escapeHtml(st.id) + '">' +
              '<div class="prep-guidance-grid">' +
                '<div class="prep-box think">' +
                  '<h3><span aria-hidden="true">💭</span> Na co se v rozhovoru zaměřit</h3>' +
                  '<ul>' + thinkList + '</ul>' +
                '</div>' +
                '<div class="prep-box rules">' +
                  '<h3><span aria-hidden="true">✓</span> Praktické tipy</h3>' +
                  '<ul>' + rulesList + '</ul>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          extraBottomHtml +

          '<div class="prep-step-footer">' +
            '<button type="button" class="secondary-btn" data-go-prep="' + (stepIdx - 1) + '">← ' + escapeHtml(prevLabel) + '</button>' +
            rightFooterHtml +
          '</div>' +
        '</section>'
      );
    }

    function renderActivePrepPage() {
      root.innerHTML = activePrepIdx === 0 ? renderPage0() : renderStepPage(activePrepIdx);
      updatePrepStepper();
    }

    function goToPrepStep(idx) {
      activePrepIdx = Math.max(0, Math.min(4, Number(idx) || 0));
      renderActivePrepPage();
      global.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function switchView(view, opts) {
      opts = opts || {};
      currentView = (view === 'prep' || view === 'build') ? view : 'home';

      var isHome = currentView === 'home';
      var isPrep = currentView === 'prep';
      var isBuild = currentView === 'build';

      if (dom.homeMain) dom.homeMain.classList.toggle('is-hidden', !isHome);
      if (dom.prepMain) dom.prepMain.classList.toggle('is-hidden', !isPrep);
      if (dom.appMain) dom.appMain.classList.toggle('is-hidden', !isBuild);

      if (dom.homeNavTag) dom.homeNavTag.classList.toggle('is-hidden', !isHome);
      if (dom.prepStepper) dom.prepStepper.classList.toggle('is-hidden', !isPrep);
      if (dom.buildStepper) dom.buildStepper.classList.toggle('is-hidden', !isBuild);

      if (dom.quickSwitchBtn && dom.quickSwitchLabel) {
        dom.quickSwitchBtn.classList.toggle('is-hidden', isHome);
        if (isPrep) dom.quickSwitchLabel.textContent = '2. Tvorba →';
        if (isBuild) dom.quickSwitchLabel.textContent = '← 1. Příprava';
      }

      try {
        var targetHash = isHome ? '#uvod' : (isPrep ? '#priprava' : '#tvorba');
        if (global.location.hash !== targetHash && global.history && global.history.replaceState) {
          global.history.replaceState(null, '', targetHash);
        }
      } catch (e) {
        // Ignorujeme v omezeném file:// prostředí
      }

      if (isHome) {
        global.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (isPrep) {
        if (typeof opts.stepIdx === 'number') {
          activePrepIdx = Math.max(0, Math.min(4, opts.stepIdx));
        }
        renderActivePrepPage();
        global.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (isBuild) {
        if (opts.exportMethodId && global.AiTvorbaEngine && typeof global.AiTvorbaEngine.openToolExportFromDialog === 'function') {
          requestAnimationFrame(function () {
            global.AiTvorbaEngine.openToolExportFromDialog(opts.exportMethodId, opts.returnOrigin || 'prep4');
          });
        } else if (opts.openDialog && global.AiTvorbaEngine && typeof global.AiTvorbaEngine.openDialog === 'function') {
          requestAnimationFrame(function () {
            global.AiTvorbaEngine.openDialog();
          });
        } else if (opts.methodId && global.AiTvorbaEngine && typeof global.AiTvorbaEngine.selectMethod === 'function') {
          requestAnimationFrame(function () {
            global.AiTvorbaEngine.selectMethod(opts.methodId);
          });
        } else if (global.AiTvorbaEngine && typeof global.AiTvorbaEngine.showCurrentSlide === 'function') {
          global.AiTvorbaEngine.showCurrentSlide();
        } else {
          global.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    }

    function bindDelegatedPrepEvents() {
      root.addEventListener('click', function (e) {
        var btn = e.target.closest('button');
        if (!btn) return;

        if (btn.hasAttribute('data-go-prep')) {
          goToPrepStep(Number(btn.getAttribute('data-go-prep')));
          return;
        }

        if (btn.hasAttribute('data-open-dialog')) {
          switchView('build', { openDialog: true });
          return;
        }

        if (btn.hasAttribute('data-open-export')) {
          switchView('build', {
            exportMethodId: btn.getAttribute('data-open-export'),
            returnOrigin: 'prep4'
          });
          return;
        }

        if (btn.hasAttribute('data-nav-action')) {
          var act = btn.getAttribute('data-nav-action');
          if (act === 'home') {
            switchView('home');
          } else if (act === 'build') {
            switchView('build');
          }
          return;
        }

        if (btn.hasAttribute('data-step-tab')) {
          var parts = btn.getAttribute('data-step-tab').split(':');
          activeStepTab[parts[0]] = Number(parts[1]) || 0;
          renderActivePrepPage();
          return;
        }

        if (btn.hasAttribute('data-toggle-expand')) {
          var pid = btn.getAttribute('data-toggle-expand');
          promptExpanded[pid] = !promptExpanded[pid];
          var card = document.getElementById('prepPromptCard_' + pid);
          if (card) card.classList.toggle('is-expanded', promptExpanded[pid]);
          var sp = btn.querySelector('span');
          if (sp) sp.textContent = promptExpanded[pid] ? 'Sbalit text' : 'Rozbalit celý';
          return;
        }

        if (btn.hasAttribute('data-tips-toggle')) {
          var tid = btn.getAttribute('data-tips-toggle');
          tipsOpen[tid] = !tipsOpen[tid];
          var body = document.getElementById('prepTipsBody_' + tid);
          if (body) body.classList.toggle('is-hidden', !tipsOpen[tid]);
          btn.setAttribute('aria-expanded', String(tipsOpen[tid]));
          var pill = btn.querySelector('.drawer-state-pill');
          if (pill) pill.textContent = tipsOpen[tid] ? 'Skrýt tipy ▴' : 'Zobrazit tipy ▾';
          return;
        }

        if (btn.hasAttribute('data-copy-prompt')) {
          var sIdx = Number(btn.getAttribute('data-copy-prompt'));
          var st = data.steps[sIdx];
          if (st) {
            copyToClipboard(
              getStepPromptText(st),
              btn,
              st.isFinalDialog
                ? 'Dialogový prompt zkopírován — přilep Výstup Kroku 3 a vlož do běžného chatu'
                : 'Šablonový prompt zkopírován — doplň pole v [závorkách] a vlož do běžného chatu'
            );
          }
        }
      });
    }

    function bindGlobalNavEvents() {
      if (dom.homeBtnPrep) {
        dom.homeBtnPrep.addEventListener('click', function () { switchView('prep'); });
      }
      if (dom.homeBtnBuild) {
        dom.homeBtnBuild.addEventListener('click', function () { switchView('build'); });
      }
      if (dom.brandResetBtn) {
        dom.brandResetBtn.addEventListener('click', function () { switchView('home'); });
      }
      if (dom.quickSwitchBtn) {
        dom.quickSwitchBtn.addEventListener('click', function () {
          switchView(currentView === 'prep' ? 'build' : 'prep');
        });
      }
      if (dom.prepStepper) {
        dom.prepStepper.querySelectorAll('[data-prep-idx]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            goToPrepStep(Number(btn.getAttribute('data-prep-idx')));
          });
        });
      }
      if (dom.backToHomeFromBuild) {
        dom.backToHomeFromBuild.addEventListener('click', function () { switchView('home'); });
      }
    }

    bindDelegatedPrepEvents();
    bindGlobalNavEvents();

    global.AiTvorbaPhase = {
      switchView: switchView,
      switchPhase: function (phase, methodId) {
        switchView(phase, methodId ? { methodId: methodId } : {});
      },
      getView: function () { return currentView; }
    };

    if (global.location.hash === '#tvorba') {
      switchView('build');
    } else if (global.location.hash === '#priprava') {
      switchView('prep');
    } else {
      switchView('home');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPrepApp);
  } else {
    initPrepApp();
  }
})(window);
