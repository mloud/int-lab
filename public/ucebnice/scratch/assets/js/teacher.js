/* ==========================================================================
   Sdílená navigace a tisk pro samostatné učitelské metodické listy Scratch
   ========================================================================== */

(function () {
  'use strict';

  function initTeacherSheet() {
    var printBtn = document.getElementById('teacherPrintBtn');
    if (printBtn) {
      printBtn.addEventListener('click', function () { window.print(); });
    }

    var topicId = document.body.getAttribute('data-topic-id');
    var navEl = document.getElementById('teacherBottomNav');
    var cat = window.ScratchCatalog;
    if (!topicId || !navEl || !cat) return;

    var idx = cat.getTopicIndex(topicId);
    if (idx < 0) return;

    var prev = idx > 0 ? cat.TOPICS[idx - 1] : null;
    var next = idx < cat.TOPICS.length - 1 ? cat.TOPICS[idx + 1] : null;

    var html = '';
    if (prev) {
      html += '<a class="t-btn" href="../' + prev.id + '/ucitel.html">← ' + prev.num + ' · ' + prev.title + '</a>';
    } else {
      html += '<a class="t-btn" href="../../ucitel/index.html">← Přehled všech metodik</a>';
    }
    if (next) {
      html += '<a class="t-btn t-btn-primary" href="../' + next.id + '/ucitel.html">' + next.num + ' · ' + next.title + ' →</a>';
    } else {
      html += '<a class="t-btn t-btn-primary" href="../../ucitel/index.html">Zpět na přehled metodik</a>';
    }

    navEl.innerHTML = html;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTeacherSheet);
  } else {
    initTeacherSheet();
  }
})();
