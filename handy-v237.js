/* handy-v237: small conveniences (view only — no data, storage or core changes).
   1) Guide / menu map (🧭 คู่มือ):
      - the card of the page you are on is marked "📍 คุณอยู่ที่นี่" (aria-current)
      - card titles are announced as level 3 (they follow the h2 title; no h3 in between)
      - Alt+1..7 / Alt+D / Alt+R while the guide is open closes it, so the new page is not hidden behind it
      (sticky ✕ header and phone width fixes are CSS in ui-system-v237.css)
   2) "?" (Shift + /) opens the guide at its "⌨ คีย์ลัด" section (not while typing in a field).
   3) Phone bottom bar (mobile-tracker-v225): a "＋ เพิ่มงาน" button that opens the Tracker add form
      (the app's own ＋ เพิ่มงาน button is pressed; nothing is saved until the user presses บันทึก). */
(function () {
  if (window.__qeHandy237) return; window.__qeHandy237 = true;
  var D = document;
  function $(id) { return D.getElementById(id); }
  function typing(t) { return !!t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable); }

  /* ---------- 1) guide ---------- */
  function guide() { return D.querySelector('.nv-ov.gd'); }
  function markGuide() {
    var g = guide(); if (!g) return;
    var on = D.querySelector('.nv-tab.on'), id = on && on.id;
    var cards = g.querySelectorAll('.nv-card[data-t]'), i;
    for (i = 0; i < cards.length; i++) {
      var c = cards[i], here = c.getAttribute('data-t') === id;
      if (c.classList.contains('lk-here') !== here) c.classList.toggle('lk-here', here);
      var h = c.querySelector('h4');
      if (h && h.getAttribute('aria-level') !== '3') { h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '3'); }
      var badge = h && h.querySelector('.lk-hereb');
      if (here && h && !badge) { badge = D.createElement('span'); badge.className = 'lk-hereb'; badge.textContent = '📍 คุณอยู่ที่นี่'; h.appendChild(badge); }
      if (!here && badge) badge.remove();
      if (here) { if (c.getAttribute('aria-current') !== 'page') c.setAttribute('aria-current', 'page'); }
      else if (c.hasAttribute('aria-current')) c.removeAttribute('aria-current');
    }
  }
  function closeGuide() { var g = guide(), x = g && g.querySelector('[data-g="close"]'); if (x) x.click(); }
  window.addEventListener('keydown', function (e) {
    if (e.altKey && !e.ctrlKey && !e.metaKey && guide() && (/^Digit[1-7]$/.test(e.code) || /^[rRdD]$/.test(e.key))) closeGuide();
  }, true);

  /* ---------- 2) "?" opens the shortcut list ---------- */
  D.addEventListener('keydown', function (e) {
    if (e.key !== '?' || e.ctrlKey || e.altKey || e.metaKey || typing(e.target)) return;
    if (!guide() && Array.prototype.some.call(D.querySelectorAll('.lk-ov,.qe134-ov,.ov.on,[aria-modal="true"],#viewTracker.tk-form #f'),
      function (n) { return n.getClientRects().length > 0; })) return;      /* a dialog or the add/edit form is open */
    var help = $('nvHelp'); if (!help) return;
    e.preventDefault();
    if (!guide()) help.click();
    setTimeout(function () {
      var g = guide(); if (!g) return;
      var secs = g.querySelectorAll('.nv-sec'), i;
      for (i = 0; i < secs.length; i++) if (/คีย์ลัด/.test(secs[i].textContent || '')) {
        secs[i].setAttribute('tabindex', '-1'); secs[i].scrollIntoView({ block: 'start' });
        try { secs[i].focus({ preventScroll: true }); } catch (_) {}
        break;
      }
    }, 120);
  });

  /* ---------- 3) phone: ＋ เพิ่มงาน in the bottom bar ---------- */
  function addQuick() {
    var nav = D.querySelector('.qe225-nav'); if (!nav || nav.querySelector('.lk-add')) return;
    var b = D.createElement('button'); b.type = 'button'; b.className = 'qe225-nb lk-add';
    b.setAttribute('aria-label', 'เพิ่มงานใหม่ใน Tracker');
    b.innerHTML = '<span aria-hidden="true">＋</span><small>เพิ่มงาน</small>';
    var kids = nav.children; nav.insertBefore(b, kids[2] || null);
  }
  /* window-capture: runs before mobile-tracker-v225's document handler for .qe225-nb */
  window.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.lk-add'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var tab = $('tabT');
    if (tab && !tab.classList.contains('on')) tab.click();
    setTimeout(function () {
      var add = $('tkAdd');
      if (add && add.getClientRects().length) { add.click(); window.scrollTo(0, 0); }
    }, 250);
  }, true);

  var tm = 0;
  function sched() { if (!tm) tm = setTimeout(function () { tm = 0; markGuide(); addQuick(); }, 40); }
  function start() {
    new MutationObserver(sched).observe(D.body, { childList: true });
    var nv = $('nvNav'); if (nv) new MutationObserver(sched).observe(nv, { subtree: true, attributes: true, attributeFilter: ['class'] });
    sched();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
