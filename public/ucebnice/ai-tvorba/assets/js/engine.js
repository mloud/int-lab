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
      isPromptExpanded: false,
      isDialogExpanded: false,
      cameFromDialog: false,
      dialogReturnOrigin: 'dialog',
      inDialogView: false,
      isAutoScrolling: false,
      autoScrollTimer: null
    };

    var el = {
      slide1: document.getElementById('slide-1'),
      slideDialog: document.getElementById('slide-dialog'),
      slide2: document.getElementById('slide-2'),
      slide3: document.getElementById('slide-3'),
      slide4: document.getElementById('slide-4'),
      toolsGrid: document.getElementById('toolsGrid'),
      openAiDialogBtn: document.getElementById('openAiDialogBtn'),
      backToSlide1FromDialog: document.getElementById('backToSlide1FromDialog'),
      dialogPill: document.getElementById('dialogPill'),
      dialogSlideTitle: document.getElementById('dialogSlideTitle'),
      dialogSlideGoal: document.getElementById('dialogSlideGoal'),
      dialogFlowSteps: document.getElementById('dialogFlowSteps'),
      dialogPromptCard: document.getElementById('dialogPromptCard'),
      dialogPromptTitle: document.getElementById('dialogPromptTitle'),
      dialogPromptHint: document.getElementById('dialogPromptHint'),
      dialogExpandBtn: document.getElementById('dialogExpandBtn'),
      dialogCopyBtn: document.getElementById('dialogCopyBtn'),
      dialogPromptCode: document.getElementById('dialogPromptCode'),
      dialogNextTitle: document.getElementById('dialogNextTitle'),
      dialogNextSubtitle: document.getElementById('dialogNextSubtitle'),
      dialogToolShortcuts: document.getElementById('dialogToolShortcuts'),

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
      slide2ToolBtn: document.getElementById('slide2-tool-btn'),
      slide2ToolLabel: document.getElementById('slide2-tool-label'),
      slide2Pros: document.getElementById('slide2-pros'),
      slide2Cons: document.getElementById('slide2-cons'),
      slide2TypesHeading: document.getElementById('slide2-types-heading'),
      slide2Types: document.getElementById('slide2-types'),
      toggleProsConsBtn: document.getElementById('toggleProsConsBtn'),
      prosConsWrap: document.getElementById('prosConsWrap'),
      prosConsStateLabel: document.getElementById('prosConsStateLabel'),

      // Patro 3
      slide3Pill: document.getElementById('slide3-pill'),
      slide3SubjectWrap: document.getElementById('slide3-subject-wrap'),
      slide3Title: document.getElementById('slide3-title'),
      slide3Subtitle: document.getElementById('slide3-subtitle'),
      slide3ToolBtn: document.getElementById('slide3-tool-btn'),
      slide3ToolLabel: document.getElementById('slide3-tool-label'),
      slide3DemoBtn: document.getElementById('slide3-demo-btn'),
      slide3DemoLabel: document.getElementById('slide3-demo-label'),
      slide3PrepBar: document.getElementById('slide3-prep-bar'),
      tabSampleBtn: document.getElementById('tabSampleBtn'),
      tabTemplateBtn: document.getElementById('tabTemplateBtn'),
      promptTabPanel: document.getElementById('promptTabPanel'),
      slide3SampleBar: document.getElementById('slide3-sample-bar'),
      slide3SampleLabel: document.getElementById('slide3-sample-label'),
      slide3SamplePills: document.getElementById('slide3-sample-pills'),
      nextSampleStepBtn: document.getElementById('nextSampleStepBtn'),
      slide3StepNote: document.getElementById('slide3-step-note'),
      slide3TemplateBanner: document.getElementById('slide3-template-banner'),
      slide3PromptHint: document.getElementById('slide3-prompt-hint'),
      toggleExpandPromptBtn: document.getElementById('toggleExpandPromptBtn'),
      slide3PromptCode: document.getElementById('slide3-prompt-code'),
      copyActivePromptBtn: document.getElementById('copyActivePromptBtn'),
      slide3IterateBar: document.getElementById('slide3-iterate-bar'),
      slide3IterateChips: document.getElementById('slide3-iterate-chips'),

      // Slovníček
      glossaryOpenBtn: document.getElementById('glossaryOpenBtn'),
      glossaryModal: document.getElementById('glossaryModal'),
      glossaryCloseBtn: document.getElementById('glossaryCloseBtn'),

      // Patro 4
      slide4Pill: document.getElementById('slide4-pill'),
      slide4Title: document.getElementById('slide4-title'),
      slide4Subtitle: document.getElementById('slide4-subtitle'),
      slide4ToolBtn: document.getElementById('slide4-tool-btn'),
      slide4ToolLabel: document.getElementById('slide4-tool-label'),
      slide4PrepBar: document.getElementById('slide4-prep-bar'),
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
        if (state.cameFromDialog && stepNum === 3) isUnlocked = false;
        var isCompleted = isUnlocked && stepNum < activeStep;
        btn.disabled = !isUnlocked;
        btn.classList.toggle('unlocked', isUnlocked);
        btn.classList.toggle('completed', isCompleted);
        btn.classList.toggle('active', stepNum === activeStep);
        var numEl = btn.querySelector('.step-num');
        if (numEl) {
          numEl.textContent = isCompleted ? '✓' : String(stepNum);
        }
      });
    }

    function shortNavLabel(subject) {
      if (!subject) return 'Šablona';
      var part = String(subject).split('·')[0].trim();
      return part.length > 16 ? part.slice(0, 15) + '…' : part;
    }

    function applyToolLink(btnEl, labelEl, meta) {
      if (!btnEl) return;
      if (meta && meta.toolUrl) {
        btnEl.href = meta.toolUrl;
        if (labelEl) labelEl.textContent = meta.toolLabel || 'Otevřít nástroj';
        btnEl.classList.remove('is-hidden');
      } else {
        btnEl.removeAttribute('href');
        btnEl.classList.add('is-hidden');
      }
    }

    function setPromptExpanded(expanded) {
      state.isPromptExpanded = Boolean(expanded);
      if (el.promptTabPanel) {
        el.promptTabPanel.classList.toggle('is-expanded', state.isPromptExpanded);
      }
      if (el.toggleExpandPromptBtn) {
        el.toggleExpandPromptBtn.setAttribute('aria-expanded', String(state.isPromptExpanded));
        var span = el.toggleExpandPromptBtn.querySelector('span');
        if (span) span.textContent = state.isPromptExpanded ? 'Sbalit text' : 'Rozbalit celý';
      }
    }

    function showSlide(stepNum) {
      var map = { 1: el.slide1, 2: el.slide2, 3: el.slide3, 4: el.slide4 };
      var target = map[stepNum];
      if (!target) return;

      state.inDialogView = false;
      if (el.slideDialog) el.slideDialog.classList.add('is-hidden');
      [el.slide1, el.slide2, el.slide3, el.slide4].forEach(function (sec, idx) {
        if (!sec) return;
        sec.classList.toggle('is-hidden', idx + 1 !== stepNum);
      });

      updateStepper(stepNum);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderPrepStepsInto(containerEl, steps, title) {
      if (!containerEl) return;
      if (!steps || !steps.length) {
        containerEl.classList.add('is-hidden');
        containerEl.innerHTML = '';
        return;
      }
      var arrowHtml =
        '<div class="prep-step-arrow" aria-hidden="true">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
            '<line x1="5" y1="12" x2="19" y2="12"></line>' +
            '<polyline points="12 5 19 12 12 19"></polyline>' +
          '</svg>' +
        '</div>';

      var flowHtml = steps.map(function (entry, idx) {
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
        return idx < steps.length - 1 ? (cardHtml + arrowHtml) : cardHtml;
      }).join('');

      containerEl.innerHTML =
        '<div class="prep-steps-title">' + escapeHtml(title || 'Krok 0 · Příprava před vložením promptu') + '</div>' +
        '<div class="prep-steps-flow" role="list">' + flowHtml + '</div>';
      containerEl.classList.remove('is-hidden');
    }

    function openDialog() {
      var d = window.AiTvorbaDialogData;
      if (!d || !el.slideDialog) return;

      state.inDialogView = true;
      state.cameFromDialog = false;
      state.unlockedStep = 1;
      state.isDialogExpanded = false;

      if (el.navStep1Label) el.navStep1Label.textContent = 'Dialog s AI';
      if (el.navStep2Label) el.navStep2Label.textContent = 'Šablona';
      if (el.dialogPill) el.dialogPill.textContent = d.pill;
      if (el.dialogSlideTitle) el.dialogSlideTitle.textContent = d.title;
      if (el.dialogSlideGoal) el.dialogSlideGoal.textContent = d.goal;
      if (el.dialogPromptTitle) el.dialogPromptTitle.textContent = d.promptTitle;
      if (el.dialogPromptHint) el.dialogPromptHint.textContent = d.promptHint;
      if (el.dialogPromptCode) el.dialogPromptCode.innerHTML = formatPromptHtml(d.promptTemplate, true);
      if (el.dialogPromptCard) el.dialogPromptCard.classList.remove('is-expanded');
      if (el.dialogExpandBtn) {
        el.dialogExpandBtn.setAttribute('aria-expanded', 'false');
        var esp = el.dialogExpandBtn.querySelector('span');
        if (esp) esp.textContent = 'Rozbalit celý';
      }

      if (el.dialogFlowSteps) {
        var arrowSvg =
          '<div class="prep-step-arrow" aria-hidden="true">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
              '<line x1="5" y1="12" x2="19" y2="12"></line>' +
              '<polyline points="12 5 19 12 12 19"></polyline>' +
            '</svg>' +
          '</div>';
        el.dialogFlowSteps.innerHTML = (d.flowSteps || []).map(function (st, idx) {
          var card =
            '<div class="prep-step-card" role="listitem">' +
              '<div class="prep-step-head">' +
                '<span class="prep-step-num" aria-hidden="true">' + (idx + 1) + '</span>' +
                '<span class="prep-step-title">' + escapeHtml(st.title) + '</span>' +
              '</div>' +
              '<div class="prep-step-body">' + escapeHtml(st.text) + '</div>' +
            '</div>';
          return idx < d.flowSteps.length - 1 ? (card + arrowSvg) : card;
        }).join('');
      }

      if (el.dialogNextTitle) el.dialogNextTitle.textContent = d.nextTitle;
      if (el.dialogNextSubtitle) el.dialogNextSubtitle.textContent = d.nextSubtitle;

      if (el.dialogToolShortcuts) {
        el.dialogToolShortcuts.innerHTML = (d.toolShortcuts || []).map(function (item) {
          var m = registry.getMethod(item.methodId);
          var th = (m && m.meta && m.meta.theme) ? m.meta.theme : { main: '#2563eb', dark: '#1d4ed8', soft: '#eff6ff', border: '#bfdbfe' };
          var styleVars =
            '--card-main:' + th.main + ';' +
            '--card-dark:' + th.dark + ';' +
            '--card-soft:' + th.soft + ';' +
            '--card-border:' + th.border + ';';
          return (
            '<button type="button" class="dialog-shortcut-card" data-dialog-tool="' + escapeHtml(item.methodId) + '" style="' + styleVars + '">' +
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

        el.dialogToolShortcuts.querySelectorAll('[data-dialog-tool]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            openToolExportFromDialog(btn.getAttribute('data-dialog-tool'));
          });
        });
      }

      [el.slide1, el.slide2, el.slide3, el.slide4].forEach(function (sec) {
        if (sec) sec.classList.add('is-hidden');
      });
      el.slideDialog.classList.remove('is-hidden');
      updateStepper(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openToolExportFromDialog(methodId, returnOrigin) {
      var method = registry.getMethod(methodId);
      if (!method || !method.meta) return;

      state.cameFromDialog = true;
      state.dialogReturnOrigin = returnOrigin || 'dialog';
      state.inDialogView = false;
      state.selectedMethodId = methodId;
      state.selectedAppId = null;
      state.unlockedStep = 4;

      applyMethodTheme(method.meta.theme);
      if (el.navStep1Label) el.navStep1Label.textContent = method.meta.shortName || method.meta.name;
      if (el.navStep2Label) el.navStep2Label.textContent = 'Vlastní projekt';

      renderExportSlide(method, null);
      applyToolLink(el.slide4ToolBtn, el.slide4ToolLabel, method.meta);
      renderPrepStepsInto(
        el.slide4PrepBar,
        method.meta.prepSteps,
        'Krok 0 · Kam vložit svůj konečný prompt z Dialogu s AI (' + method.meta.name + ')'
      );

      var backSpan = el.backToSlide3 ? el.backToSlide3.querySelector('span:last-child') : null;
      if (backSpan) {
        backSpan.textContent = state.dialogReturnOrigin === 'prep4'
          ? 'Zpět na Krok 4: Konečný prompt'
          : 'Zpět na Dialog s AI';
      }

      showSlide(4);
    }

    function setProsConsOpen(open) {
      if (!el.prosConsWrap || !el.toggleProsConsBtn) return;
      var show = Boolean(open);
      el.prosConsWrap.classList.toggle('is-hidden', !show);
      el.toggleProsConsBtn.setAttribute('aria-expanded', String(show));
      if (el.prosConsStateLabel) {
        el.prosConsStateLabel.textContent = show ? 'Skrýt přehled ▴' : 'Zobrazit přehled ▾';
      }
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
              '<span aria-hidden="true">→</span>' +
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
      state.cameFromDialog = false;
      state.inDialogView = false;
      state.selectedMethodId = methodId;
      state.selectedAppId = null;
      state.unlockedStep = 2;

      if (el.navStep1Label) el.navStep1Label.textContent = meta.shortName || meta.cardTitle || 'Nástroj';
      if (el.navStep2Label) el.navStep2Label.textContent = 'Šablona';

      applyMethodTheme(meta.theme);
      setProsConsOpen(false);

      el.toolsGrid.querySelectorAll('.tool-card').forEach(function (card) {
        card.classList.toggle('selected', card.getAttribute('data-tool') === methodId);
      });

      el.slide2Pill.textContent = 'Část 2 · Krok 2 ze 4 · ' + meta.name;
      el.slide2Title.textContent = meta.name + ': vyberte ukázku nebo šablonu';
      el.slide2Subtitle.textContent = meta.subtitle;
      applyToolLink(el.slide2ToolBtn, el.slide2ToolLabel, meta);

      el.slide2Pros.innerHTML = (meta.pros || [])
        .map(function (item) { return '<li>' + formatLeadBold(item) + '</li>'; })
        .join('');

      el.slide2Cons.innerHTML = (meta.cons || [])
        .map(function (item) { return '<li>' + formatLeadBold(item) + '</li>'; })
        .join('');

      var totalCards = (method.apps || []).length;
      el.slide2Types.classList.toggle('has-1', totalCards === 1);
      el.slide2Types.classList.toggle('has-2', totalCards === 2);
      el.slide2Types.classList.toggle('has-4', totalCards === 4);
      el.slide2Types.classList.toggle('has-5', totalCards === 5);
      el.slide2TypesHeading.textContent = 'Vyberte ukázku a šablonu';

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
              '<span>Otevřít prompty</span>' +
              '<span aria-hidden="true">→</span>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      el.slide2Types.innerHTML = typesHtml;

      el.slide2Types.querySelectorAll('.type-card').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectAppType(btn.getAttribute('data-app-id'));
        });
      });

      showSlide(2);
    }

    function renderPrepSteps(app, meta) {
      var steps = (app && Array.isArray(app.prepSteps) && app.prepSteps.length)
        ? app.prepSteps
        : (meta && Array.isArray(meta.prepSteps) ? meta.prepSteps : null);
      var title = (app && app.prepTitle) || (meta && meta.prepTitle) || 'Krok 0 · Příprava před vložením promptu';
      renderPrepStepsInto(el.slide3PrepBar, steps, title);
    }

    function renderSamplePills() {
      if (!el.slide3SamplePills) return;
      var isTemplate = state.activePromptTab === 'template';
      var items = isTemplate ? state.currentTemplates : state.currentSamples;
      var activeIdx = isTemplate ? state.activeTemplateIdx : state.activeSampleIdx;

      if (items.length <= 1) {
        el.slide3SamplePills.innerHTML = '';
        if (el.nextSampleStepBtn) el.nextSampleStepBtn.classList.add('is-hidden');
        if (el.slide3StepNote) {
          el.slide3StepNote.classList.add('is-hidden');
          el.slide3StepNote.textContent = '';
        }
        return;
      }
      if (el.slide3SampleLabel) {
        el.slide3SampleLabel.textContent = isTemplate ? state.templateSwitcherLabel : state.sampleSwitcherLabel;
      }
      el.slide3SamplePills.innerHTML = items.map(function (item, idx) {
        var isActive = idx === activeIdx;
        var pillHtml =
          '<button type="button" class="prompt-sample-pill' + (isActive ? ' active' : '') + '" data-sample-idx="' + idx + '" aria-pressed="' + String(isActive) + '">' +
            '<span>' + escapeHtml(item.label) + '</span>' +
          '</button>';
        return idx < items.length - 1
          ? (pillHtml + '<span class="prompt-sample-arrow" aria-hidden="true">→</span>')
          : pillHtml;
      }).join('');

      if (el.nextSampleStepBtn) {
        var hasNext = activeIdx < items.length - 1;
        el.nextSampleStepBtn.classList.toggle('is-hidden', !hasNext);
        if (hasNext) {
          var nextSpan = el.nextSampleStepBtn.querySelector('span');
          if (nextSpan) nextSpan.textContent = 'Další krok (' + (activeIdx + 2) + '/' + items.length + ')';
        }
      }

      if (el.slide3StepNote) {
        var activeItem = items[activeIdx];
        if (activeItem && activeItem.subtitle) {
          el.slide3StepNote.textContent = activeItem.subtitle;
          el.slide3StepNote.classList.remove('is-hidden');
        } else {
          el.slide3StepNote.textContent = '';
          el.slide3StepNote.classList.add('is-hidden');
        }
      }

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

      var showTemplateBanner = false;
      if (isTemplate) {
        var activeTemplate = state.currentTemplates[state.activeTemplateIdx] || { prompt: state.currentTemplateRaw };
        state.currentTemplateRaw = activeTemplate.prompt || '';
        var highlightPh = activeTemplate.highlightPlaceholders !== false;
        showTemplateBanner = highlightPh;
        el.slide3Subtitle.textContent = showSampleBar
          ? state.currentAppBaseSubtitle
          : (activeTemplate.subtitle || state.currentAppBaseSubtitle);
        el.slide3PromptHint.textContent = activeTemplate.hint || (highlightPh ? 'Přepište pole v [závorkách]' : 'Ihned ke vložení do AI bez úprav');
        el.slide3PromptCode.innerHTML = formatPromptHtml(state.currentTemplateRaw, highlightPh);
      } else {
        var activeSample = state.currentSamples[state.activeSampleIdx] || { prompt: state.currentSampleRaw };
        state.currentSampleRaw = activeSample.prompt || '';
        el.slide3Subtitle.textContent = showSampleBar
          ? state.currentAppBaseSubtitle
          : (activeSample.subtitle || state.currentAppBaseSubtitle);
        el.slide3PromptHint.textContent = activeSample.hint || 'Ihned ke vložení do AI bez úprav';
        el.slide3PromptCode.innerHTML = formatPromptHtml(state.currentSampleRaw, false);
      }

      if (el.slide3TemplateBanner) {
        el.slide3TemplateBanner.classList.toggle('is-hidden', !showTemplateBanner);
      }
      el.slide3PromptCode.scrollTop = 0;
    }

    function renderIterateTips(tips) {
      if (!el.slide3IterateBar || !el.slide3IterateChips) return;
      if (!tips || !tips.length) {
        el.slide3IterateBar.classList.add('is-hidden');
        return;
      }
      var copyIconSvg =
        '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;opacity:0.7;">' +
          '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>' +
          '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>' +
        '</svg>';
      el.slide3IterateBar.classList.remove('is-hidden');
      el.slide3IterateChips.innerHTML = tips.map(function (tip, idx) {
        var label = typeof tip === 'string' ? tip : tip.label;
        var fullPrompt = typeof tip === 'string' ? tip : tip.prompt;
        return (
          '<button type="button" class="iterate-chip" data-tip-idx="' + idx + '" title="' + escapeHtml(fullPrompt) + '">' +
            copyIconSvg +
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

      state.cameFromDialog = false;
      state.selectedAppId = appId;
      state.unlockedStep = 4;
      setPromptExpanded(false);
      if (el.navStep2Label) el.navStep2Label.textContent = shortNavLabel(app.subject);
      var backSpan3 = el.backToSlide3 ? el.backToSlide3.querySelector('span:last-child') : null;
      if (backSpan3) backSpan3.textContent = 'Zpět na prompty';
      if (el.slide4ToolBtn) el.slide4ToolBtn.classList.add('is-hidden');
      if (el.slide4PrepBar) {
        el.slide4PrepBar.classList.add('is-hidden');
        el.slide4PrepBar.innerHTML = '';
      }

      el.slide2Types.querySelectorAll('.type-card').forEach(function (card) {
        card.classList.toggle('selected', card.getAttribute('data-app-id') === appId);
      });

      el.slide3Pill.textContent = 'Část 2 · Krok 3 ze 4 · ' + method.meta.name;
      el.slide3SubjectWrap.innerHTML =
        '<span class="subject-badge ' + escapeHtml(app.subjectClass) + '" style="margin-bottom:0;">' +
          icons.getSubjectIcon(app.subjectClass) +
          '<span>' + escapeHtml(app.subject) + '</span>' +
        '</span>';

      el.slide3Title.textContent = app.typeTitle;
      state.currentAppBaseSubtitle = app.shortExample || '';
      el.slide3Subtitle.textContent = state.currentAppBaseSubtitle;
      applyToolLink(el.slide3ToolBtn, el.slide3ToolLabel, method.meta);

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

      renderPrepSteps(app, method.meta);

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
      renderExportSlide(method, app);

      showSlide(3);
    }

    /* ---------- Krok 4: Export a distribuce (výběr volby -> rozbalení postupu) ---------- */
    function renderExportDetail(exportMethods, idx, shouldScroll) {
      var item = exportMethods ? exportMethods[idx] : null;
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

      if (shouldScroll !== false) {
        requestAnimationFrame(function () {
          el.slide4Detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
    }

    function renderExportSlide(method, app) {
      var guide = method.exportGuide;
      if (!guide) return;

      state.selectedExportIdx = null;
      if (el.slide4Detail) {
        el.slide4Detail.classList.add('is-hidden');
        el.slide4Detail.innerHTML = '';
      }

      el.slide4Pill.textContent = 'Část 2 · Krok 4 ze 4 · Export (' + method.meta.name + ')';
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

      var exportMethods = (guide.methods || []).filter(function (item) {
        if (app && Array.isArray(item.onlyForApps) && item.onlyForApps.length) {
          return item.onlyForApps.indexOf(app.id) !== -1;
        }
        return true;
      });
      var showChoiceCards = exportMethods.length > 1;
      el.slide4Methods.className = 'export-grid count-' + exportMethods.length + (showChoiceCards ? '' : ' is-hidden');
      el.slide4Methods.innerHTML = showChoiceCards
        ? exportMethods.map(function (item, idx) {
            return (
              '<button type="button" class="export-choice-card' + (item.recommended ? ' recommended' : '') + '" data-export-idx="' + idx + '" aria-expanded="false">' +
                '<div>' +
                  '<span class="' + (item.recommended ? 'rec-badge' : 'alt-badge') + '">' + escapeHtml(item.badge) + '</span>' +
                  '<h3>' + escapeHtml(item.title) + '</h3>' +
                  '<p class="export-meta">' + escapeHtml(item.meta) + '</p>' +
                '</div>' +
                '<div class="export-choice-foot">' +
                  '<span>Zobrazit postup</span>' +
                  '<span aria-hidden="true">→</span>' +
                '</div>' +
              '</button>'
            );
          }).join('')
        : '';

      el.slide4Methods.querySelectorAll('.export-choice-card').forEach(function (card) {
        card.addEventListener('click', function () {
          var idx = Number(card.getAttribute('data-export-idx'));
          renderExportDetail(exportMethods, idx, true);
        });
      });

      if (exportMethods.length > 0) {
        var preferredIdx = (app && typeof app.defaultExportIdx === 'number' && app.defaultExportIdx >= 0 && app.defaultExportIdx < exportMethods.length)
          ? app.defaultExportIdx
          : exportMethods.findIndex(function (item) { return Boolean(item.recommended); });
        if (preferredIdx < 0) preferredIdx = 0;
        renderExportDetail(exportMethods, preferredIdx, false);
      }
    }

    /* ---------- Inicializace a události ---------- */
    renderMethodCards();
    showSlide(1);

    el.navSteps.forEach(function (btn) {
      if (!btn) return;
      btn.addEventListener('click', function () {
        var step = Number(btn.getAttribute('data-step'));
        if (state.cameFromDialog && step === 2 && state.selectedMethodId) {
          selectMethod(state.selectedMethodId);
          return;
        }
        if (step <= state.unlockedStep) showSlide(step);
      });
    });

    if (el.openAiDialogBtn) {
      el.openAiDialogBtn.addEventListener('click', openDialog);
    }
    if (el.backToSlide1FromDialog) {
      el.backToSlide1FromDialog.addEventListener('click', function () {
        if (el.navStep1Label) el.navStep1Label.textContent = 'Nástroj';
        showSlide(1);
      });
    }
    if (el.dialogExpandBtn) {
      el.dialogExpandBtn.addEventListener('click', function () {
        state.isDialogExpanded = !state.isDialogExpanded;
        if (el.dialogPromptCard) el.dialogPromptCard.classList.toggle('is-expanded', state.isDialogExpanded);
        el.dialogExpandBtn.setAttribute('aria-expanded', String(state.isDialogExpanded));
        var sp = el.dialogExpandBtn.querySelector('span');
        if (sp) sp.textContent = state.isDialogExpanded ? 'Sbalit text' : 'Rozbalit celý';
      });
    }
    if (el.dialogCopyBtn) {
      el.dialogCopyBtn.addEventListener('click', function () {
        var d = window.AiTvorbaDialogData;
        if (d) {
          copyToClipboard(
            d.promptTemplate,
            el.dialogCopyBtn,
            'Dialogový prompt zkopírován — přilep Výstup z Části 1 a vlož do běžného chatu'
          );
        }
      });
    }

    if (el.toggleProsConsBtn) {
      el.toggleProsConsBtn.addEventListener('click', function () {
        var isHidden = el.prosConsWrap && el.prosConsWrap.classList.contains('is-hidden');
        setProsConsOpen(isHidden);
      });
    }

    el.backToSlide1.addEventListener('click', function () { showSlide(1); });
    el.backToSlide2.addEventListener('click', function () { showSlide(2); });
    el.backToSlide3.addEventListener('click', function () {
      if (state.cameFromDialog) {
        if (state.dialogReturnOrigin === 'prep4' && window.AiTvorbaPhase && typeof window.AiTvorbaPhase.switchView === 'function') {
          window.AiTvorbaPhase.switchView('prep', { stepIdx: 4 });
        } else {
          openDialog();
        }
      } else {
        showSlide(3);
      }
    });
    el.goToSlide4Btn.addEventListener('click', function () { showSlide(4); });
    el.changeTypeBtn.addEventListener('click', function () {
      if (state.cameFromDialog && state.selectedMethodId) {
        selectMethod(state.selectedMethodId);
      } else {
        showSlide(2);
      }
    });
    el.restartTopBtn.addEventListener('click', function () {
      if (window.AiTvorbaPhase && typeof window.AiTvorbaPhase.switchView === 'function') {
        window.AiTvorbaPhase.switchView('home');
      } else {
        showSlide(1);
      }
    });

    el.tabSampleBtn.addEventListener('click', function () {
      state.activePromptTab = 'sample';
      renderActivePrompt();
    });

    el.tabTemplateBtn.addEventListener('click', function () {
      state.activePromptTab = 'template';
      renderActivePrompt();
    });

    if (el.toggleExpandPromptBtn) {
      el.toggleExpandPromptBtn.addEventListener('click', function () {
        setPromptExpanded(!state.isPromptExpanded);
      });
    }

    if (el.nextSampleStepBtn) {
      el.nextSampleStepBtn.addEventListener('click', function () {
        var isTemplate = state.activePromptTab === 'template';
        var items = isTemplate ? state.currentTemplates : state.currentSamples;
        var activeIdx = isTemplate ? state.activeTemplateIdx : state.activeSampleIdx;
        if (activeIdx < items.length - 1) {
          var nextIdx = activeIdx + 1;
          if (isTemplate) {
            state.activeTemplateIdx = nextIdx;
            if (state.currentSamples.length === items.length) state.activeSampleIdx = nextIdx;
          } else {
            state.activeSampleIdx = nextIdx;
            if (state.currentTemplates.length === items.length) state.activeTemplateIdx = nextIdx;
          }
          renderActivePrompt();
        }
      });
    }

    function openGlossary() {
      if (!el.glossaryModal) return;
      el.glossaryModal.classList.remove('is-hidden');
      if (el.glossaryCloseBtn) el.glossaryCloseBtn.focus();
    }

    function closeGlossary() {
      if (!el.glossaryModal) return;
      el.glossaryModal.classList.add('is-hidden');
    }

    if (el.glossaryOpenBtn) {
      el.glossaryOpenBtn.addEventListener('click', openGlossary);
    }
    if (el.glossaryCloseBtn) {
      el.glossaryCloseBtn.addEventListener('click', closeGlossary);
    }
    if (el.glossaryModal) {
      el.glossaryModal.addEventListener('click', function (e) {
        if (e.target === el.glossaryModal) closeGlossary();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && el.glossaryModal && !el.glossaryModal.classList.contains('is-hidden')) {
        closeGlossary();
      }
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

    window.AiTvorbaEngine = {
      selectMethod: selectMethod,
      showSlide: showSlide,
      openDialog: openDialog,
      openToolExportFromDialog: openToolExportFromDialog,
      showCurrentSlide: function () {
        if (state.inDialogView) {
          openDialog();
        } else {
          showSlide(state.currentStep || 1);
        }
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTreeApp);
  } else {
    initTreeApp();
  }
})();
