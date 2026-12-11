// Page selector: turns the unit/chapter eyebrow on each chapter page into a
// jump-to-page dropdown. The label stays as written; a transparent native
// <select> sits over it, so phones get the system picker and keyboards work.
// Canonical live copy: technical-ai-safety-field-map/nav.js.
(function () {
  // [group label, [[path from site root, option label], ...]]; the first group is the home page.
  var PAGES = [["Field map", [["index.html", "Home · all chapters"]]], ["Arc 1 · Compassion", [["parts/ch01.html", "I Cultivating Compassion"], ["parts/ch02.html", "II Compassion Contextualized"], ["parts/ch03.html", "III Maturing Compassion"]]], ["Arc 2 · Emptiness", [["parts/ch04.html", "IV Empty Matter"], ["parts/ch05.html", "V Empty Mind"], ["parts/ch06.html", "VI Empty of Self"]]], ["Arc 3 · Practice and sources", [["parts/ch07.html", "VII Practical Instructions"], ["parts/ch08.html", "VIII Translations"]]], ["Boundless · Love (mettā)", [["parts/bv-love-01.html", "Love 1 · What love is"], ["parts/bv-love-02.html", "Love 2 · Ways to practise love"], ["parts/bv-love-03.html", "Love 3 · Love for yourself"], ["parts/bv-love-04.html", "Love 4 · The Mettā Sutta"], ["parts/bv-love-05.html", "Love 5 · Unconditional love: Ayya Khema's talk"], ["parts/bv-love-06.html", "Love 6 · Love in the discourses"]]], ["Boundless · Compassion (karuṇā)", [["parts/bv-compassion-01.html", "Compassion 1 · What compassion is"], ["parts/bv-compassion-02.html", "Compassion 2 · Ways to practise compassion"], ["parts/bv-compassion-03.html", "Compassion 3 · The Banyan Deer"], ["parts/bv-compassion-04.html", "Compassion 4 · Compassion in the discourses"]]], ["Boundless · Appreciative joy (muditā)", [["parts/bv-joy-01.html", "Joy 1 · What appreciative joy is"], ["parts/bv-joy-02.html", "Joy 2 · Ways to practise joy"], ["parts/bv-joy-03.html", "Joy 3 · Joy for yourself"], ["parts/bv-joy-04.html", "Joy 4 · Joy in the discourses"]]], ["Boundless · Equanimity (upekkhā)", [["parts/bv-equanimity-01.html", "Equanimity 1 · What equanimity is"], ["parts/bv-equanimity-02.html", "Equanimity 2 · Ways to practise equanimity"], ["parts/bv-equanimity-03.html", "Equanimity 3 · Equanimity in the discourses"], ["parts/bv-equanimity-04.html", "Equanimity 4 · The ladder of equanimity"]]], ["Boundless · The four together", [["parts/bv-four-01.html", "The four 1 · One practice, four states"], ["parts/bv-four-02.html", "The four 2 · What each one frees you from"], ["parts/bv-four-03.html", "The four 3 · The road to Brahmā"], ["parts/bv-four-04.html", "The four 4 · The formula, word by word"], ["parts/bv-four-05.html", "The four 5 · Discourses that teach all four"], ["parts/bv-four-06.html", "The four 6 · More discourses with all four"], ["parts/bv-four-07.html", "The four 7 · Where the practice leads"], ["parts/bv-four-08.html", "The four 8 · The Dancer and the King"]]]];

  var root = new URL('.', document.currentScript.src);
  function init() {
    var box = document.querySelector('main .eyebrow .box');
    if (!box) return;
    var here = location.pathname.replace(/\/$/, '/index.html');
    var sel = document.createElement('select');
    sel.className = 'page-select';
    sel.setAttribute('aria-label', 'Jump to page');
    var current = null;
    PAGES.forEach(function (g) {
      var og = document.createElement('optgroup');
      og.label = g[0];
      g[1].forEach(function (p) {
        var o = new Option(p[1], new URL(p[0], root).href);
        if (new URL(p[0], root).pathname === here) { o.selected = true; current = o.value; }
        og.appendChild(o);
      });
      sel.appendChild(og);
    });
    if (!current) return; // page not in the list: leave the eyebrow alone
    sel.addEventListener('change', function () { if (sel.value !== current) location.href = sel.value; });
    // Back/forward restores the changed value from the bfcache; put it back.
    addEventListener('pageshow', function () { sel.value = current; });
    box.classList.add('page-pick');
    // Comments mode (annotate.js) comments on selected text, so there only the caret opens the
    // list and the label stays selectable. ponytail: read once at load; toggling comments
    // mid-page keeps the old hit area until reload.
    var annot = /[?&]annotate=(1|true|on)\b/.test(location.search);
    try { annot = annot || (localStorage.getItem('blogAnnotate') === '1' && !/[?&]annotate=(0|false|off)\b/.test(location.search)); } catch (e) {}
    if (annot) box.classList.add('page-pick-caret');
    box.appendChild(sel);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
