/* ==========================================================================
   Interaktivní engine vertikálního rozhodovacího stromu (4 patra ve skleněných oknech)
   Oddělená prezentační a navigační logika — data se načítají z AiTvorbaRegistry.
   ========================================================================== */

(function () {
  'use strict';

  function initTreeApp() {
    var registry = window.AiTvorbaRegistry;
    var icons = window.AiTvorbaIcons;
    if (!registry || !icons) return;

    var methods = registry.getMethods();
    if (!methods.length) return;

    var state = {
      selectedMethodId: null,
      selectedAppId: null,
      selectedExportIdx: null,
      unlockedStep: 1,
      currentStep: 1,
      currentTemplateRaw: '',
      currentSampleRaw: '',
      currentSamples: [],
      activeSampleIdx: 0,
      currentTemplates: [],
      activeTemplateIdx: 0,
      sampleSwitcherLabel: 'Vzorová ukázka:',
      templateSwitcherLabel: 'Krok šablony:',
      currentAppBaseSubtitle: '',
      activePromptTab: 'sample',
      isAutoScrolling: false,
      autoScrollTimer: null
    };

    var el = {
      slide1: document.getElementById('slide-1'),
      slide2: document.getElementById('slide-2'),
      slide3: document.getElementById('slide-3'),
      slide4: document.getElementById('slide-4'),
      toolsGrid: document.getElementById('toolsGrid'),

      navSteps: [
        document.getElementById('navStep1'),
        document.getElementById('navStep2'),
        document.getElementById('navStep3'),
        document.getElementById('navStep4')
      ],
      navStep1Label: document.getElementById('navStep1Label'),
      navStep2Label: document.getElementById('navStep2Label'),

      // Patro 2
      slide2Pill: document.getElementById('slide2-pill'),
      slide2Title: document.getElementById('slide2-title'),
      slide2Subtitle: document.getElementById('slide2-subtitle'),
      slide2Pros: document.getElementById('slide2-pros'),
      slide2Cons: document.getElementById('slide2-cons'),
      slide2TypesHeading: document.getElementById('slide2-types-heading'),
      slide2Types: document.getElementById('slide2-types'),

      // Patro 3
      slide3Pill: document.getElementById('slide3-pill'),
      slide3SubjectWrap: document.getElementById('slide3-subject-wrap'),
      slide3Title: document.getElementById('slide3-title'),
      slide3Subtitle: document.getElementById('slide3-subtitle'),
      slide3DemoBtn: document.getElementById('slide3-demo-btn'),
      slide3DemoLabel: document.getElementById('slide3-demo-label'),
      slide3PrepBar: document.getElementById('slide3-prep-bar'),
      tabSampleBtn: document.getElementById('tabSampleBtn'),
      tabTemplateBtn: document.getElementById('tabTemplateBtn'),
      promptTabPanel: document.getElementById('promptTabPanel'),
      slide3SampleBar: document.getElementById('slide3-sample-bar'),
      slide3SampleLabel: document.getElementById('slide3-sample-label'),
      slide3SamplePills: document.getElementById('slide3-sample-pills'),
      slide3PromptHint: document.getElementById('slide3-prompt-hint'),
      slide3PromptCode: document.getElementById('slide3-prompt-code'),
      copyActivePromptBtn: document.getElementById('copyActivePromptBtn'),
      slide3IterateBar: document.getElementById('slide3-iterate-bar'),
      slide3IterateChips: document.getElementById('slide3-iterate-chips'),

      // Patro 4
      slide4Pill: document.getElementById('slide4-pill'),
      slide4Title: document.getElementById('slide4-title'),
      slide4Subtitle: document.getElementById('slide4-subtitle'),
      slide4Alert: document.getElementById('slide4-alert'),
      slide4Methods: document.getElementById('slide4-methods'),
      slide4Detail: document.getElementById('slide4-detail'),

      // Navigace
      brandResetBtn: document.getElementById('brandResetBtn'),
      backToSlide1: document.getElementById('backToSlide1'),
      backToSlide2: document.getElementById('backToSlide2'),
      backToSlide3: document.getElementById('backToSlide3'),
      goToSlide4Btn: document.getElementById('goToSlide4Btn'),
      changeTypeBtn: document.getElementById('changeTypeBtn'),
      restartTopBtn: document.getElementById('restartTopBtn'),

      // Toast
      toast: document.getElementById('toast'),
      toastText: document.getElementById('toastText')
    };

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function formatPromptHtml(rawText, highlightPlaceholders) {
      var html = escapeHtml(rawText);
      if (highlightPlaceholders) {
        html = html.replace(/\[([^\]]+)\]/g, '<span class="placeholder-tag">[$1]</span>');
      }
      html = html.replace(/^=== (.+?) ===$/gm, '<span class="prompt-section-tag">$1</span>');
      return html;
    }

    function formatLeadBold(rawText) {
      var safe = escapeHtml(rawText);
      var idx = safe.indexOf(':');
      if (idx > 0 && idx < 38) {
        return '<span><strong>' + safe.slice(0, idx + 1) + '</strong>' + safe.slice(idx + 1) + '</span>';
      }
      return '<span>' + safe + '</span>';
    }

    function formatStepHtml(rawStep) {
      return escapeHtml(rawStep).replace(/\[\[([^\]]+)\]\]/g, '<span class="ui-btn-chip">$1</span>');
    }

    function applyMethodTheme(theme) {
      if (!theme) return;
      var root = document.documentElement.style;
      root.setProperty('--accent-main', theme.main);
      root.setProperty('--accent-dark', theme.dark);
      root.setProperty('--accent-soft', theme.soft);
      root.setProperty('--accent-border', theme.border);
      if (theme.glow) root.setProperty('--accent-glow', theme.glow);
    }

    var toastTimer = null;
    function showToast(message) {
      el.toastText.textContent = message;
      el.toast.classList.add('visible');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        el.toast.classList.remove('visible');
      }, 2400);
    }

    function markCopied(btn, message) {
      showToast(message || 'Zkopírováno do schránky');
      if (!btn) return;
      var labelSpan = btn.querySelector('span');
      var originalText = labelSpan ? labelSpan.textContent : btn.textContent;
      btn.classList.add('copied');
      if (labelSpan) labelSpan.textContent = 'Zkopírováno ✓';
      setTimeout(function () {
        btn.classList.remove('copied');
        if (labelSpan) labelSpan.textContent = originalText;
      }, 1800);
    }

    function copyToClipboard(text, triggerButton, toastMessage) {
      var success = false;
      try {
        var textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.top = '-9999px';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        textarea.setSelectionRange(0, textarea.value.length);
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch (err) {
        success = false;
      }

      if (!success && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          markCopied(triggerButton, toastMessage);
        }).catch(function () {
          showToast('Text označte myší a zkopírujte pomocí Ctrl+C.');
        });
        return;
      }

      if (success) {
        markCopied(triggerButton, toastMessage);
      } else {
        showToast('Text označte myší a zkopírujte pomocí Ctrl+C.');
      }
    }

    function updateStepper(activeStep) {
      state.currentStep = activeStep;
      el.navSteps.forEach(function (btn, idx) {
        if (!btn) return;
        var stepNum = idx + 1;
        var isUnlocked = stepNum <= state.unlockedStep;
        btn.disabled = !isUnlocked;
        btn.classList.toggle('unlocked', isUnlocked);
        btn.classList.toggle('active', stepNum === activeStep);
      });
    }

    function scrollToSlide(stepNum) {
      var map = { 1: el.slide1, 2: el.slide2, 3: el.slide3, 4: el.slide4 };
      var target = map[stepNum];
      if (!target || target.classList.contains('is-hidden')) return;

      state.isAutoScrolling = true;
      if (state.autoScrollTimer) clearTimeout(state.autoScrollTimer);
      state.autoScrollTimer = setTimeout(function () {
        state.isAutoScrolling = false;
      }, 700);

      updateStepper(stepNum);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /* ---------- Vykreslení karet metod v 1. patře z registru ---------- */
    function renderMethodCards() {
      if (!el.toolsGrid) return;
      el.toolsGrid.innerHTML = methods.map(function (method) {
        var meta = method.meta;
        var theme = meta.theme;
        var styleVars =
          '--card-main:' + theme.main + ';' +
          '--card-dark:' + theme.dark + ';' +
          '--card-soft:' + theme.soft + ';' +
          '--card-border:' + theme.border + ';';

        var highlightsHtml = (meta.cardHighlights || []).map(function (h) {
          return '<li>' + h + '</li>';
        }).join('');

        return (
          '<button type="button" class="tool-card" data-tool="' + escapeHtml(method.id) + '" role="listitem" style="' + styleVars + '">' +
            '<div>' +
              '<div class="tool-card-top">' +
                '<div class="tool-icon" aria-hidden="true">' + icons.getToolIcon(meta.icon || method.id) + '</div>' +
                '<span class="difficulty-badge">' + escapeHtml(meta.badge) + '</span>' +
              '</div>' +
              '<h2>' + escapeHtml(meta.cardTitle || meta.name) + '</h2>' +
              '<p class="tool-desc">' + escapeHtml(meta.cardDesc) + '</p>' +
              '<ul class="tool-highlights">' + highlightsHtml + '</ul>' +
            '</div>' +
            '<div class="tool-cta">' +
              '<span>' + escapeHtml(meta.ctaLabel || ('Vybrat ' + meta.name)) + '</span>' +
              '<span aria-hidden="true">↓</span>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      el.toolsGrid.querySelectorAll('.tool-card').forEach(function (card) {
        card.addEventListener('click', function () {
          selectMethod(card.getAttribute('data-tool'));
        });
      });
    }

    /* ---------- Krok 1 -> 2: Detail vybrané metody ---------- */
    function selectMethod(methodId) {
      var method = registry.getMethod(methodId);
      if (!method || !method.meta) return;

      var meta = method.meta;
      state.selectedMethodId = methodId;
      state.selectedAppId = null;
      state.unlockedStep = 2;

      if (el.navStep1Label) el.navStep1Label.textContent = meta.shortName || meta.cardTitle || 'Metoda';
      if (el.navStep2Label) el.navStep2Label.textContent = 'Šablona';

      applyMethodTheme(meta.theme);

      el.toolsGrid.querySelectorAll('.tool-card').forEach(function (card) {
        card.classList.toggle('selected', card.getAttribute('data-tool') === methodId);
      });

      el.slide2Pill.textContent = 'Krok 2 / 4 • ' + meta.name;
      el.slide2Title.textContent = meta.name;
      el.slide2Subtitle.textContent = meta.subtitle;

      el.slide2Pros.innerHTML = (meta.pros || [])
        .map(function (item) { return '<li>' + formatLeadBold(item) + '</li>'; })
        .join('');

      el.slide2Cons.innerHTML = (meta.cons || [])
        .map(function (item) { return '<li>' + formatLeadBold(item) + '</li>'; })
        .join('');

      var hasCustom = Boolean(method.customProject);
      var totalCards = (method.apps || []).length + (hasCustom ? 1 : 0);
      el.slide2Types.classList.toggle('has-1', totalCards === 1);
      el.slide2Types.classList.toggle('has-2', totalCards === 2);
      el.slide2Types.classList.toggle('has-4', totalCards === 4);
      el.slide2Types.classList.toggle('has-5', totalCards === 5);
      el.slide2TypesHeading.textContent = hasCustom
        ? 'Šablony podle tématu + vlastní projekt'
        : 'Šablony podle tématu';

      var typesHtml = (method.apps || []).map(function (app) {
        var demoPill = app.demoUrl
          ? '<span class="demo-chip-badge">Živá ukázka ↗</span>'
          : '';
        return (
          '<button type="button" class="type-card" data-app-id="' + escapeHtml(app.id) + '">' +
            '<div>' +
              '<div class="type-card-badges">' +
                '<span class="subject-badge ' + escapeHtml(app.subjectClass) + '">' +
                  icons.getSubjectIcon(app.subjectClass) +
                  '<span>' + escapeHtml(app.subject) + '</span>' +
                '</span>' +
                demoPill +
              '</div>' +
              '<h4>' + escapeHtml(app.typeTitle) + '</h4>' +
              '<div class="type-card-example">' + escapeHtml(app.shortExample) + '</div>' +
            '</div>' +
            '<div class="type-card-foot">' +
              '<span>Otevřít šablonu</span>' +
              '<span aria-hidden="true">↓</span>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      if (hasCustom) {
        var custom = method.customProject;
        typesHtml +=
          '<button type="button" class="type-card is-custom" data-app-id="custom">' +
            '<div>' +
              '<span class="subject-badge custom">' +
                icons.getSubjectIcon('custom') +
                '<span>' + escapeHtml(custom.subject) + '</span>' +
              '</span>' +
              '<h4>Vytvořit vlastní projekt</h4>' +
              '<div class="type-card-example">' + escapeHtml(custom.shortExample) + '</div>' +
            '</div>' +
            '<div class="type-card-foot">' +
              '<span>Vytvořit projekt</span>' +
              '<span aria-hidden="true">↓</span>' +
            '</div>' +
          '</button>';
      }

      el.slide2Types.innerHTML = typesHtml;

      el.slide2.classList.remove('is-hidden');
      el.slide3.classList.add('is-hidden');
      el.slide4.classList.add('is-hidden');

      el.slide2Types.querySelectorAll('.type-card').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectAppType(btn.getAttribute('data-app-id'));
        });
      });

      requestAnimationFrame(function () {
        scrollToSlide(2);
      });
    }

    function renderPrepSteps(app) {
      if (!el.slide3PrepBar) return;
      if (!app || !Array.isArray(app.prepSteps) || !app.prepSteps.length) {
        el.slide3PrepBar.classList.add('is-hidden');
        el.slide3PrepBar.innerHTML = '';
        return;
      }
      var title = app.prepTitle || 'Příprava před 1. promptem:';
      var arrowHtml =
        '<div class="prep-step-arrow" aria-hidden="true">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
            '<line x1="5" y1="12" x2="19" y2="12"></line>' +
            '<polyline points="12 5 19 12 12 19"></polyline>' +
          '</svg>' +
        '</div>';

      var flowHtml = app.prepSteps.map(function (entry, idx) {
        var stepTitle = typeof entry === 'string' ? ('Krok ' + (idx + 1)) : (entry.title || ('Krok ' + (idx + 1)));
        var stepText = typeof entry === 'string' ? entry : (entry.text || '');
        var cardHtml =
          '<div class="prep-step-card" role="listitem">' +
            '<div class="prep-step-head">' +
              '<span class="prep-step-num" aria-hidden="true">' + (idx + 1) + '</span>' +
              '<span class="prep-step-title">' + escapeHtml(stepTitle) + '</span>' +
            '</div>' +
            '<div class="prep-step-body">' + formatStepHtml(stepText) + '</div>' +
          '</div>';
        return idx < app.prepSteps.length - 1 ? (cardHtml + arrowHtml) : cardHtml;
      }).join('');

      el.slide3PrepBar.innerHTML =
        '<div class="prep-steps-title">' + escapeHtml(title) + '</div>' +
        '<div class="prep-steps-flow" role="list">' + flowHtml + '</div>';
      el.slide3PrepBar.classList.remove('is-hidden');
    }

    function renderSamplePills() {
      if (!el.slide3SamplePills) return;
      var isTemplate = state.activePromptTab === 'template';
      var items = isTemplate ? state.currentTemplates : state.currentSamples;
      var activeIdx = isTemplate ? state.activeTemplateIdx : state.activeSampleIdx;

      if (items.length <= 1) {
        el.slide3SamplePills.innerHTML = '';
        return;
      }
      if (el.slide3SampleLabel) {
        el.slide3SampleLabel.textContent = isTemplate ? state.templateSwitcherLabel : state.sampleSwitcherLabel;
      }
      el.slide3SamplePills.innerHTML = items.map(function (item, idx) {
        var isActive = idx === activeIdx;
        return (
          '<button type="button" class="prompt-sample-pill' + (isActive ? ' active' : '') + '" data-sample-idx="' + idx + '" aria-pressed="' + String(isActive) + '">' +
            '<span>' + escapeHtml(item.label) + '</span>' +
          '</button>'
        );
      }).join('');

      el.slide3SamplePills.querySelectorAll('.prompt-sample-pill').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = Number(btn.getAttribute('data-sample-idx'));
          if (idx >= 0 && idx < items.length) {
            if (isTemplate) {
              state.activeTemplateIdx = idx;
              if (state.currentSamples.length === items.length) state.activeSampleIdx = idx;
            } else {
              state.activeSampleIdx = idx;
              if (state.currentTemplates.length === items.length) state.activeTemplateIdx = idx;
            }
            renderSamplePills();
            renderActivePrompt();
          }
        });
      });
    }

    function renderActivePrompt() {
      var isTemplate = state.activePromptTab === 'template';
      var items = isTemplate ? state.currentTemplates : state.currentSamples;
      var showSampleBar = items.length > 1;

      el.tabSampleBtn.classList.toggle('active', !isTemplate);
      el.tabSampleBtn.setAttribute('aria-selected', String(!isTemplate));
      el.tabTemplateBtn.classList.toggle('active', isTemplate);
      el.tabTemplateBtn.setAttribute('aria-selected', String(isTemplate));
      el.promptTabPanel.setAttribute('aria-labelledby', isTemplate ? 'tabTemplateBtn' : 'tabSampleBtn');
      el.promptTabPanel.classList.toggle('has-sample-bar', showSampleBar);

      if (el.slide3SampleBar) {
        el.slide3SampleBar.classList.toggle('is-hidden', !showSampleBar);
      }

      renderSamplePills();

      if (isTemplate) {
        var activeTemplate = state.currentTemplates[state.activeTemplateIdx] || { prompt: state.currentTemplateRaw };
        state.currentTemplateRaw = activeTemplate.prompt || '';
        var highlightPh = activeTemplate.highlightPlaceholders !== false;
        el.slide3Subtitle.textContent = activeTemplate.subtitle || state.currentAppBaseSubtitle;
        el.slide3PromptHint.textContent = activeTemplate.hint || (highlightPh ? 'Přepište zvýrazněná pole v [závorkách]' : 'Ihned ke vložení do AI bez úprav');
        el.slide3PromptCode.innerHTML = formatPromptHtml(state.currentTemplateRaw, highlightPh);
      } else {
        var activeSample = state.currentSamples[state.activeSampleIdx] || { prompt: state.currentSampleRaw };
        state.currentSampleRaw = activeSample.prompt || '';
        el.slide3Subtitle.textContent = activeSample.subtitle || state.currentAppBaseSubtitle;
        el.slide3PromptHint.textContent = activeSample.hint || 'Ihned ke vložení do AI bez úprav';
        el.slide3PromptCode.innerHTML = formatPromptHtml(state.currentSampleRaw, false);
      }
      el.slide3PromptCode.scrollTop = 0;
    }

    function renderIterateTips(tips) {
      if (!el.slide3IterateBar || !el.slide3IterateChips) return;
      if (!tips || !tips.length) {
        el.slide3IterateBar.classList.add('is-hidden');
        return;
      }
      el.slide3IterateBar.classList.remove('is-hidden');
      el.slide3IterateChips.innerHTML = tips.map(function (tip, idx) {
        var label = typeof tip === 'string' ? tip : tip.label;
        var fullPrompt = typeof tip === 'string' ? tip : tip.prompt;
        return (
          '<button type="button" class="iterate-chip" data-tip-idx="' + idx + '" title="' + escapeHtml(fullPrompt) + '">' +
            '<span>' + escapeHtml(label) + '</span>' +
          '</button>'
        );
      }).join('');

      el.slide3IterateChips.querySelectorAll('.iterate-chip').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = Number(btn.getAttribute('data-tip-idx'));
          var entry = tips[idx];
          var text = typeof entry === 'string' ? entry : (entry ? entry.prompt : '');
          copyToClipboard(text, null, 'Opravná věta zkopírována — stačí ji vložit do chatu');
          btn.classList.add('copied');
          setTimeout(function () { btn.classList.remove('copied'); }, 1400);
        });
      });
    }

    /* ---------- Krok 2 -> 3: Scénář a prompty ---------- */
    function selectAppType(appId) {
      var method = registry.getMethod(state.selectedMethodId);
      if (!method) return;
      var app = (appId === 'custom' && method.customProject)
        ? method.customProject
        : (method.apps || []).find(function (item) { return item.id === appId; });
      if (!app) return;

      state.selectedAppId = appId;
      state.unlockedStep = 4;
      if (el.navStep2Label) el.navStep2Label.textContent = app.subject || 'Šablona';

      el.slide2Types.querySelectorAll('.type-card').forEach(function (card) {
        card.classList.toggle('selected', card.getAttribute('data-app-id') === appId);
      });

      el.slide3Pill.textContent = 'Krok 3 / 4 • ' + method.meta.name + ' / ' + app.subject;
      el.slide3SubjectWrap.innerHTML =
        '<span class="subject-badge ' + escapeHtml(app.subjectClass) + '" style="margin-bottom:0;">' +
          icons.getSubjectIcon(app.subjectClass) +
          '<span>' + escapeHtml(app.subject) + '</span>' +
        '</span>';

      el.slide3Title.textContent = app.typeTitle;
      state.currentAppBaseSubtitle = app.shortExample || '';
      el.slide3Subtitle.textContent = state.currentAppBaseSubtitle;

      if (el.slide3DemoBtn) {
        if (app.demoUrl) {
          el.slide3DemoBtn.href = app.demoUrl;
          if (el.slide3DemoLabel) {
            el.slide3DemoLabel.textContent = app.demoLabel || 'Spustit živou ukázku';
          }
          el.slide3DemoBtn.classList.remove('is-hidden');
        } else {
          el.slide3DemoBtn.removeAttribute('href');
          el.slide3DemoBtn.classList.add('is-hidden');
        }
      }

      renderPrepSteps(app);

      if (Array.isArray(app.templatePrompts) && app.templatePrompts.length > 0) {
        state.currentTemplates = app.templatePrompts;
      } else {
        state.currentTemplates = [
          {
            label: 'Šablona promptu',
            subtitle: app.shortExample || '',
            prompt: app.metaprompt || ''
          }
        ];
      }
      state.activeTemplateIdx = 0;
      state.currentTemplateRaw = state.currentTemplates[0].prompt;

      if (Array.isArray(app.samplePrompts) && app.samplePrompts.length > 0) {
        state.currentSamples = app.samplePrompts;
      } else {
        state.currentSamples = [
          {
            label: 'Vzorový prompt',
            subtitle: app.shortExample || '',
            prompt: app.samplePrompt || ''
          }
        ];
      }
      state.activeSampleIdx = 0;
      state.currentSampleRaw = state.currentSamples[0].prompt;
      state.activePromptTab = appId === 'custom' ? 'template' : 'sample';

      state.sampleSwitcherLabel = app.sampleSwitcherLabel || 'Vzorová ukázka:';
      state.templateSwitcherLabel = app.templateSwitcherLabel || app.sampleSwitcherLabel || 'Krok šablony:';

      el.tabSampleBtn.textContent = app.sampleTabLabel || (
        state.currentSamples.length > 1
          ? ('Vzorové prompty (' + state.currentSamples.length + ')')
          : 'Vzorový prompt'
      );

      el.tabTemplateBtn.textContent = app.templateTabLabel || (
        state.currentTemplates.length > 1
          ? ('Šablona pro vlastní téma (' + state.currentTemplates.length + ')')
          : 'Šablona pro vlastní téma'
      );

      renderActivePrompt();
      renderIterateTips(app.iterateTips || method.meta.iterateTips);
      renderExportSlide(method);

      el.slide3.classList.remove('is-hidden');
      el.slide4.classList.remove('is-hidden');

      requestAnimationFrame(function () {
        scrollToSlide(3);
      });
    }

    /* ---------- Krok 4: Export a distribuce (výběr volby -> rozbalení postupu) ---------- */
    function renderExportDetail(method, idx) {
      var guide = method.exportGuide;
      var item = guide && guide.methods ? guide.methods[idx] : null;
      if (!item || !el.slide4Detail) return;

      state.selectedExportIdx = idx;

      el.slide4Methods.querySelectorAll('.export-choice-card').forEach(function (card) {
        var isSelected = Number(card.getAttribute('data-export-idx')) === idx;
        card.classList.toggle('selected', isSelected);
        card.setAttribute('aria-expanded', String(isSelected));
      });

      var stepsHtml = (item.steps || [])
        .map(function (st, stepIdx) {
          return (
            '<li>' +
              '<span class="export-step-num" aria-hidden="true">' + (stepIdx + 1) + '</span>' +
              '<span class="export-step-text">' + formatStepHtml(st) + '</span>' +
            '</li>'
          );
        })
        .join('');

      var snippetEntries = [];
      if (Array.isArray(item.snippets) && item.snippets.length) {
        snippetEntries = item.snippets;
      } else if (item.snippet) {
        snippetEntries = [
          {
            title: item.snippetTitle || 'Poznámka',
            code: item.snippet,
            copyable: item.copyable !== false,
            isUrl: Boolean(item.isUrl)
          }
        ];
      }

      var snippetBlockHtml = snippetEntries.length
        ? (
            '<div class="export-snippets-stack">' +
              snippetEntries.map(function (entry, sIdx) {
                var isCopyable = entry.copyable !== false;
                var copyBtnHtml = isCopyable
                  ? '<button type="button" class="copy-btn export-copy-btn" data-snippet-idx="' + sIdx + '" style="padding:0.34rem 0.78rem;font-size:0.78rem;"><span>Kopírovat</span></button>'
                  : '';
                var snippetBodyHtml = (!isCopyable && !entry.isUrl)
                  ? '<p class="export-note-text">' + escapeHtml(entry.code || '') + '</p>'
                  : '<pre class="export-snippet-code">' + escapeHtml(entry.code || '') + '</pre>';
                return (
                  '<div class="export-snippet-wrap">' +
                    '<div class="export-snippet-head">' +
                      '<span>' + escapeHtml(entry.title || 'Poznámka') + '</span>' +
                      copyBtnHtml +
                    '</div>' +
                    snippetBodyHtml +
                  '</div>'
                );
              }).join('') +
            '</div>'
          )
        : '';

      el.slide4Detail.innerHTML =
        '<div class="export-detail-head">' +
          '<div>' +
            '<span class="' + (item.recommended ? 'rec-badge' : 'alt-badge') + '">' + escapeHtml(item.badge) + '</span>' +
            '<h3>' + escapeHtml(item.title) + '</h3>' +
            '<p class="export-detail-meta">' + escapeHtml(item.meta) + '</p>' +
          '</div>' +
        '</div>' +
        '<ol class="export-detail-steps">' + stepsHtml + '</ol>' +
        snippetBlockHtml;

      el.slide4Detail.classList.remove('is-hidden');

      el.slide4Detail.querySelectorAll('.export-copy-btn').forEach(function (copyBtn) {
        copyBtn.addEventListener('click', function () {
          var sIdx = Number(copyBtn.getAttribute('data-snippet-idx'));
          var entry = snippetEntries[sIdx];
          copyToClipboard((entry && entry.code) || '', copyBtn, 'Text pro export zkopírován do schránky');
        });
      });

      requestAnimationFrame(function () {
        el.slide4Detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }

    function renderExportSlide(method) {
      var guide = method.exportGuide;
      if (!guide) return;

      state.selectedExportIdx = null;
      if (el.slide4Detail) {
        el.slide4Detail.classList.add('is-hidden');
        el.slide4Detail.innerHTML = '';
      }

      el.slide4Pill.textContent = 'Krok 4 / 4 • Export (' + method.meta.name + ')';
      el.slide4Title.textContent = guide.title;
      el.slide4Subtitle.textContent = guide.subtitle;

      if (guide.alertTitle) {
        el.slide4Alert.className = 'alert-box ' + (guide.alertType === 'tip' ? 'tip' : 'warn');
        var alertIcon = guide.alertType === 'tip'
          ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:2px;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>'
          : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:2px;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>';

        el.slide4Alert.innerHTML =
          alertIcon +
          '<div><strong>' + escapeHtml(guide.alertTitle) + '</strong>' + escapeHtml(guide.alertText || '') + '</div>';
      } else {
        el.slide4Alert.className = 'alert-box is-hidden';
        el.slide4Alert.innerHTML = '';
      }

      var exportMethods = guide.methods || [];
      el.slide4Methods.className = 'export-grid count-' + exportMethods.length;
      el.slide4Methods.innerHTML = exportMethods.map(function (item, idx) {
        return (
          '<button type="button" class="export-choice-card' + (item.recommended ? ' recommended' : '') + '" data-export-idx="' + idx + '" aria-expanded="false">' +
            '<div>' +
              '<span class="' + (item.recommended ? 'rec-badge' : 'alt-badge') + '">' + escapeHtml(item.badge) + '</span>' +
              '<h3>' + escapeHtml(item.title) + '</h3>' +
              '<p class="export-meta">' + escapeHtml(item.meta) + '</p>' +
            '</div>' +
            '<div class="export-choice-foot">' +
              '<span>Zobrazit postup</span>' +
              '<span aria-hidden="true">↓</span>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      el.slide4Methods.querySelectorAll('.export-choice-card').forEach(function (card) {
        card.addEventListener('click', function () {
          var idx = Number(card.getAttribute('data-export-idx'));
          renderExportDetail(method, idx);
        });
      });
    }

    /* ---------- Inicializace a události ---------- */
    renderMethodCards();

    el.navSteps.forEach(function (btn) {
      if (!btn) return;
      btn.addEventListener('click', function () {
        var step = Number(btn.getAttribute('data-step'));
        if (step <= state.unlockedStep) scrollToSlide(step);
      });
    });

    el.brandResetBtn.addEventListener('click', function () { scrollToSlide(1); });
    el.backToSlide1.addEventListener('click', function () { scrollToSlide(1); });
    el.backToSlide2.addEventListener('click', function () { scrollToSlide(2); });
    el.backToSlide3.addEventListener('click', function () { scrollToSlide(3); });
    el.goToSlide4Btn.addEventListener('click', function () { scrollToSlide(4); });
    el.changeTypeBtn.addEventListener('click', function () { scrollToSlide(2); });
    el.restartTopBtn.addEventListener('click', function () { scrollToSlide(1); });

    el.tabSampleBtn.addEventListener('click', function () {
      state.activePromptTab = 'sample';
      renderActivePrompt();
    });

    el.tabTemplateBtn.addEventListener('click', function () {
      state.activePromptTab = 'template';
      renderActivePrompt();
    });

    el.copyActivePromptBtn.addEventListener('click', function () {
      var isTemplate = state.activePromptTab === 'template';
      var activeTpl = isTemplate ? state.currentTemplates[state.activeTemplateIdx] : null;
      var hasPlaceholders = isTemplate && (!activeTpl || activeTpl.highlightPlaceholders !== false);
      copyToClipboard(
        isTemplate ? state.currentTemplateRaw : state.currentSampleRaw,
        el.copyActivePromptBtn,
        hasPlaceholders
          ? 'Šablona promptu zkopírována — doplňte pole v [závorkách]'
          : 'Prompt zkopírován — můžete ho rovnou vložit do AI'
      );
    });

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          if (state.isAutoScrolling) return;
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !entry.target.classList.contains('is-hidden')) {
              var num = Number(entry.target.id.replace('slide-', ''));
              if (num >= 1 && num <= 4 && num <= state.unlockedStep) {
                updateStepper(num);
              }
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );

      [el.slide1, el.slide2, el.slide3, el.slide4].forEach(function (sec) {
        if (sec) observer.observe(sec);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTreeApp);
  } else {
    initTreeApp();
  }
})();
