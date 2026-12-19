/* ==========================================================================
   Vykreslení hlavní stránky učebnice (žáci) i učitelského rozcestníku
   Kompaktní pilulkový filtr kapitol a čisté moderní karty ve stylu IntLab.
   ========================================================================== */

(function () {
  'use strict';

  function buildMiniLedBadge(rows) {
    var html = '<div class="topic-led-badge" aria-hidden="true">';
    for (var y = 0; y < 5; y++) {
      var r = (rows && rows[y]) ? rows[y] : '00000';
      for (var x = 0; x < 5; x++) {
        html += '<span class="topic-led-dot' + (r[x] === '1' ? ' on' : '') + '"></span>';
      }
    }
    html += '</div>';
    return html;
  }

  function renderHub() {
    var cat = window.MicrobitCatalog;
    var rootEl = document.getElementById('catalogRoot');
    var filterBar = document.getElementById('filterBar');
    var aidsGrid = document.getElementById('aidsGrid');
    if (!cat || !rootEl) return;

    var mode = document.body.getAttribute('data-hub-mode') || 'student';
    var basePrefix = document.body.getAttribute('data-base-prefix') || '';

    /* Kompaktní pilulkový filtr kapitol */
    if (filterBar) {
      var filterHtml =
        '<button type="button" class="filter-btn active" role="tab" aria-selected="true" data-filter="all" style="--btn-color:#0f172a;--btn-color-dark:#020617;">' +
          '<span class="filter-btn-dot" aria-hidden="true"></span>' +
          '<span class="filter-btn-title">Všechna témata</span>' +
          '<span class="filter-btn-count">' + cat.TOPICS.length + '</span>' +
        '</button>';

      cat.BLOCKS.forEach(function (blk) {
        var count = cat.TOPICS.filter(function (t) { return t.block === blk.id; }).length;
        filterHtml +=
          '<button type="button" class="filter-btn" role="tab" aria-selected="false" data-filter="' + blk.id + '" style="--btn-color:' + blk.color + ';--btn-color-dark:' + blk.colorDark + ';">' +
            '<span class="filter-btn-dot" aria-hidden="true"></span>' +
            '<span class="filter-btn-title">' + blk.num + '. ' + blk.shortTitle + '</span>' +
            '<span class="filter-btn-count">' + count + '</span>' +
          '</button>';
      });
      filterBar.innerHTML = filterHtml;

      filterBar.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-btn');
        if (!btn) return;
        var selected = btn.getAttribute('data-filter');
        filterBar.querySelectorAll('.filter-btn').forEach(function (b) {
          var isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
        rootEl.querySelectorAll('.block-section').forEach(function (sec) {
          var match = selected === 'all' || sec.getAttribute('data-block') === selected;
          sec.classList.toggle('hidden', !match);
        });
      });
    }

    /* Vykreslení kapitol a moderních karet úkolů */
    var sectionsHtml = '';
    cat.BLOCKS.forEach(function (blk) {
      var items = cat.TOPICS.filter(function (t) { return t.block === blk.id; });
      if (!items.length) return;

      var cardsHtml = items.map(function (t) {
        var slideUrl = basePrefix + 'temata/' + t.id + '/index.html';
        var teacherUrl = basePrefix + 'temata/' + t.id + '/ucitel.html';
        var primaryUrl = mode === 'teacher' ? teacherUrl : slideUrl;
        var tagsHtml = t.tags.map(function (tag) {
          return '<span class="topic-tag">' + tag + '</span>';
        }).join('');

        var styleVars = '--card-accent:' + blk.color + ';--card-accent-dark:' + blk.colorDark + ';--card-soft:' + blk.softBg + ';';
        var metaText = mode === 'teacher' ? t.duration : (t.slides + ' snímků');

        var actionsHtml = '';
        if (mode === 'teacher') {
          actionsHtml =
            '<a class="topic-cta topic-cta-teacher" href="' + teacherUrl + '">Metodický list →</a>' +
            '<a class="topic-secondary-btn" href="' + slideUrl + '">Slajdy</a>';
        } else {
          var extraAid = '';
          if (t.aid) {
            var aidPath = basePrefix + t.aid.path.replace(/^\.\.\/\.\.\//, '');
            var targetAttr = t.aid.external ? ' target="_blank" rel="noopener"' : '';
            extraAid = '<a class="topic-secondary-btn" href="' + aidPath + '"' + targetAttr + '>' + t.aid.label + '</a>';
          }
          actionsHtml =
            '<a class="topic-cta" href="' + slideUrl + '">Spustit slajdy →</a>' +
            extraAid;
        }

        return (
          '<article class="topic-card" style="' + styleVars + '">' +
            '<div class="topic-card-head">' +
              '<div class="topic-head-left">' +
                '<span class="topic-num">' + t.num + '</span>' +
                '<span class="topic-meta">' + metaText + '</span>' +
              '</div>' +
              buildMiniLedBadge(t.led) +
            '</div>' +
            '<a class="topic-card-body" href="' + primaryUrl + '">' +
              '<h3>' + t.title + '</h3>' +
              '<p>' + t.desc + '</p>' +
              '<div class="topic-tags">' + tagsHtml + '</div>' +
            '</a>' +
            '<div class="topic-actions">' + actionsHtml + '</div>' +
          '</article>'
        );
      }).join('');

      sectionsHtml +=
        '<section class="block-section" data-block="' + blk.id + '">' +
          '<div class="block-header">' +
            '<div class="block-title-wrap">' +
              '<span class="block-pill" style="background:' + blk.color + ';" aria-hidden="true"></span>' +
              '<h2 class="block-title">' + blk.title + '</h2>' +
            '</div>' +
            '<span class="block-desc">' + blk.desc + '</span>' +
          '</div>' +
          '<div class="topics-grid">' + cardsHtml + '</div>' +
        '</section>';
    });

    rootEl.innerHTML = sectionsHtml;

    /* Karty tiskových pomůcek */
    if (aidsGrid) {
      aidsGrid.innerHTML = cat.AIDS.map(function (aid) {
        var href = basePrefix + aid.path;
        var targetAttr = aid.external ? ' target="_blank" rel="noopener"' : '';
        return (
          '<article class="aid-card">' +
            '<div>' +
              '<span class="topic-meta" style="margin-bottom:8px;">' + aid.topicRef + '</span>' +
              '<h3>' + aid.title + '</h3>' +
              '<p>' + aid.desc + '</p>' +
            '</div>' +
            '<a class="aid-btn" href="' + href + '"' + targetAttr + '>' + aid.btnLabel + '</a>' +
          '</article>'
        );
      }).join('');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderHub);
  } else {
    renderHub();
  }
})();
