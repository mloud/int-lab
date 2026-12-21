/* ==========================================================================
   Sdílený prezentační engine (16:9, přesné škálování, progress bar, přehled, PDF)
   ========================================================================== */

(function () {
  'use strict';

  var SLIDE_W = 1280;
  var SLIDE_H = 720;

  function initPresentation() {
    var stageWrapper = document.getElementById('stageWrapper');
    var stageViewport = document.getElementById('stageViewport');
    var stageScaler = document.getElementById('stageScaler');
    var slides = Array.prototype.slice.call(document.querySelectorAll('.slide-container'));
    if (!slides.length || !stageWrapper || !stageViewport || !stageScaler) return;

    var topbar = document.querySelector('.topbar');
    var counterBtn = document.getElementById('slideCounterBtn');
    var prevBtn = document.getElementById('prevSlideBtn');
    var nextBtn = document.getElementById('nextSlideBtn');
    var overviewBtn = document.getElementById('overviewBtn');
    var fullscreenBtn = document.getElementById('fullscreenBtn');
    var printBtn = document.getElementById('printPdfBtn');

    var topicNumEl = document.querySelector('.topbar-num');
    var topicTitleEl = document.querySelector('.topbar-title');
    var topicMetaLabel = (topicNumEl ? topicNumEl.textContent.trim() + ' · ' : '') +
      (topicTitleEl ? topicTitleEl.textContent.trim() : '');

    /* Jemný ukazatel průběhu v horní liště */
    var topbarFill = null;
    if (topbar && !topbar.querySelector('.topbar-progress')) {
      var bar = document.createElement('div');
      bar.className = 'topbar-progress';
      topbarFill = document.createElement('div');
      topbarFill.className = 'topbar-progress-fill';
      bar.appendChild(topbarFill);
      topbar.appendChild(bar);
    }

    var currentIndex = 0;

    /* Automatické vložení patičky (název tématu, číslo snímku, progress linka) */
    slides.forEach(function (slide, idx) {
      if (topicMetaLabel && !slide.querySelector('.slide-footer-meta')) {
        var meta = document.createElement('div');
        meta.className = 'slide-footer-meta';
        meta.textContent = topicMetaLabel;
        slide.appendChild(meta);
      }
      if (!slide.querySelector('.slide-footer-num')) {
        var foot = document.createElement('div');
        foot.className = 'slide-footer-num';
        foot.textContent = (idx + 1) + ' / ' + slides.length;
        slide.appendChild(foot);
      }
      if (!slide.querySelector('.slide-progress-bar')) {
        var prog = document.createElement('div');
        prog.className = 'slide-progress-bar';
        prog.style.width = (((idx + 1) / slides.length) * 100).toFixed(2) + '%';
        slide.appendChild(prog);
      }
    });

    /* Vložení jemných postranních šipek pro celoobrazovkový režim na tabuli */
    var fsPrev = document.createElement('button');
    fsPrev.type = 'button';
    fsPrev.className = 'fs-edge-btn fs-edge-prev';
    fsPrev.setAttribute('aria-label', 'Předchozí snímek');
    fsPrev.innerHTML = '&#8592;';
    fsPrev.addEventListener('click', function () { goTo(currentIndex - 1); });

    var fsNext = document.createElement('button');
    fsNext.type = 'button';
    fsNext.className = 'fs-edge-btn fs-edge-next';
    fsNext.setAttribute('aria-label', 'Další snímek');
    fsNext.innerHTML = '&#8594;';
    fsNext.addEventListener('click', function () { goTo(currentIndex + 1); });

    document.body.appendChild(fsPrev);
    document.body.appendChild(fsNext);

    /* Modální přehled všech snímků (klávesa G nebo tlačítko Přehled) */
    var modal = document.createElement('div');
    modal.className = 'overview-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Přehled snímků');
    modal.innerHTML =
      '<div class="overview-head">' +
        '<h2>Přehled snímků</h2>' +
        '<button type="button" class="nav-btn" id="closeOverviewBtn">Zavřít (Esc)</button>' +
      '</div>' +
      '<div class="overview-grid" id="overviewGrid"></div>';
    document.body.appendChild(modal);

    var overviewGrid = modal.querySelector('#overviewGrid');
    var closeOverviewBtn = modal.querySelector('#closeOverviewBtn');

    function buildOverview() {
      overviewGrid.innerHTML = '';
      slides.forEach(function (slide, idx) {
        var h = slide.querySelector('h1, h2');
        var ey = slide.querySelector('.eyebrow');
        var item = document.createElement('button');
        item.type = 'button';
        item.className = 'overview-item' + (idx === currentIndex ? ' current' : '');
        item.innerHTML =
          '<span class="overview-item-num">Snímek ' + (idx + 1) + ' / ' + slides.length + '</span>' +
          '<span class="overview-item-title">' + (h ? h.textContent.trim() : 'Snímek ' + (idx + 1)) + '</span>' +
          (ey ? '<span class="overview-item-sub">' + ey.textContent.trim() + '</span>' : '');
        item.addEventListener('click', function () {
          closeOverview();
          goTo(idx);
        });
        overviewGrid.appendChild(item);
      });
    }

    function openOverview() {
      buildOverview();
      modal.classList.add('open');
    }

    function closeOverview() {
      modal.classList.remove('open');
    }

    closeOverviewBtn.addEventListener('click', closeOverview);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeOverview();
    });

    /* Přesné škálování 1280×720 do dostupného prostoru okna (nikdy nepřeteče!) */
    function resizeStage() {
      var style = window.getComputedStyle(stageWrapper);
      var padX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
      var padY = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      var availW = Math.max(stageWrapper.clientWidth - padX, 120);
      var availH = Math.max(stageWrapper.clientHeight - padY, 120);
      var scale = Math.min(availW / SLIDE_W, availH / SLIDE_H);

      stageViewport.style.width = Math.floor(SLIDE_W * scale) + 'px';
      stageViewport.style.height = Math.floor(SLIDE_H * scale) + 'px';
      stageScaler.style.transform = 'scale(' + scale + ')';
    }

    function goTo(index, skipHash) {
      currentIndex = ((index % slides.length) + slides.length) % slides.length;
      slides.forEach(function (slide, idx) {
        slide.classList.toggle('active', idx === currentIndex);
      });
      if (counterBtn) {
        counterBtn.textContent = (currentIndex + 1) + ' / ' + slides.length;
      }
      if (topbarFill) {
        topbarFill.style.width = (((currentIndex + 1) / slides.length) * 100).toFixed(2) + '%';
      }
      if (!skipHash && window.history && window.history.replaceState) {
        try {
          window.history.replaceState(null, '', '#s=' + (currentIndex + 1));
        } catch (e) { /* file:// prohlížeče bez podpory */ }
      }
      resizeStage();
    }

    /* Načtení počátečního snímku z hashe #s=3 */
    var initialIdx = 0;
    var hashMatch = window.location.hash.match(/s=(\d+)/);
    if (hashMatch) {
      var parsed = parseInt(hashMatch[1], 10) - 1;
      if (!isNaN(parsed) && parsed >= 0 && parsed < slides.length) {
        initialIdx = parsed;
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(currentIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(currentIndex + 1); });
    if (counterBtn) counterBtn.addEventListener('click', openOverview);
    if (overviewBtn) overviewBtn.addEventListener('click', openOverview);
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

    /* Celá obrazovka + odhalení lišty najetím myši k hornímu okraji */
    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(function () {
            document.body.classList.toggle('fullscreen-mode');
            resizeStage();
          });
        } else {
          document.body.classList.toggle('fullscreen-mode');
          resizeStage();
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }

    if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);

    document.addEventListener('fullscreenchange', function () {
      var isFs = Boolean(document.fullscreenElement);
      document.body.classList.toggle('fullscreen-mode', isFs);
      if (!isFs) document.body.classList.remove('topbar-revealed');
      setTimeout(resizeStage, 40);
    });

    document.addEventListener('mousemove', function (e) {
      if (!document.body.classList.contains('fullscreen-mode')) return;
      if (e.clientY <= 18) {
        document.body.classList.add('topbar-revealed');
      } else if (e.clientY > 74) {
        document.body.classList.remove('topbar-revealed');
      }
    });

    /* Klávesové zkratky pro prezentování */
    document.addEventListener('keydown', function (e) {
      var tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea') return;

      if (e.key === 'Escape') {
        if (modal.classList.contains('open')) {
          closeOverview();
        } else if (document.body.classList.contains('fullscreen-mode') && !document.fullscreenElement) {
          document.body.classList.remove('fullscreen-mode');
          resizeStage();
        }
        return;
      }

      if (modal.classList.contains('open')) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goTo(currentIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goTo(currentIndex - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(slides.length - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        openOverview();
      }
    });

    /* Podpora gesta swipu pro dotykové tabule a tablety */
    var touchStartX = null;
    stageWrapper.addEventListener('pointerdown', function (e) {
      if (e.target && e.target.closest && e.target.closest('.reveal-btn')) return;
      touchStartX = e.clientX;
    });
    stageWrapper.addEventListener('pointerup', function (e) {
      if (touchStartX === null) return;
      var dx = e.clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 60) {
        goTo(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    });

    /* Stupňovaná rozbalovací nápověda a bloky na snímcích (data-reveal-target) */
    var revealButtons = Array.prototype.slice.call(document.querySelectorAll('.reveal-btn[data-reveal-target]'));
    revealButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var targetId = btn.getAttribute('data-reveal-target');
        var panel = targetId ? document.getElementById(targetId) : null;
        if (!panel) return;

        var isOpening = panel.hasAttribute('hidden');
        if (isOpening) {
          panel.removeAttribute('hidden');
        } else {
          panel.setAttribute('hidden', '');
        }
        btn.classList.toggle('is-open', isOpening);
        btn.setAttribute('aria-expanded', String(isOpening));

        var labelEl = btn.querySelector('.reveal-label');
        var nextLabel = isOpening
          ? btn.getAttribute('data-label-open')
          : btn.getAttribute('data-label-closed');
        if (labelEl && nextLabel) {
          labelEl.textContent = nextLabel;
        }

        /* Po kliknutí myší uvolní fokus, aby klávesa Mezerník dál posouvala snímky */
        if (e.detail > 0) btn.blur();
      });
    });

    window.addEventListener('resize', resizeStage);
    window.addEventListener('load', resizeStage);

    goTo(initialIdx, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPresentation);
  } else {
    initPresentation();
  }
})();
