/* mobile-tracker-v225: phone layout helpers (screens up to 600px only; tablets and PC are untouched).
   - Tracker: "⚙ ค้นหา / กรอง" button folds the search + filter tools away; each card is short, "ดูต่อ" opens the rest.
   - A bottom bar (วันนี้ / Tracker / ประชุม / เมนู) that presses the app's own buttons.
   - The floating AI / chat buttons step aside while you scroll down.
   Layout is in ui-system-v225.css. View only: no data, storage or core changes. */
(function () {
  if (window.__qeMob225) return; window.__qeMob225 = true;
  var D = document, mq = window.matchMedia('(max-width: 600px)'), open = {}, timer = 0, nav = null;
  var NAV = [['tabD', '☀️', 'วันนี้'], ['tabT', '📊', 'Tracker'], ['tabG', '🗓️', 'ประชุม'], ['menu', '☰', 'เมนู']];
  function btn(cls, text) { var b = D.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = text; return b; }
  function buildNav() {
    nav = D.createElement('nav'); nav.className = 'qe225-nav'; nav.setAttribute('aria-label', 'เมนูลัดบนมือถือ');
    NAV.forEach(function (n) {
      var b = btn('qe225-nb', ''); b.setAttribute('data-go', n[0]);
      var i = D.createElement('span'); i.textContent = n[1]; i.setAttribute('aria-hidden', 'true');
      var t = D.createElement('small'); t.textContent = n[2]; b.appendChild(i); b.appendChild(t); nav.appendChild(b);
    });
    D.body.appendChild(nav);
  }
  function apply() {
    timer = 0;
    var on = mq.matches, de = D.documentElement;
    if (de.classList.contains('qe225-m') !== on) de.classList.toggle('qe225-m', on);
    if (!on) return;
    if (!nav) buildNav();
    var kids = nav.children, i;
    for (i = 0; i < kids.length; i++) {
      var go = kids[i].getAttribute('data-go'), src = D.getElementById(go);
      kids[i].classList.toggle('on', !!src && src.classList.contains('on'));
    }
    var v = D.getElementById('viewTracker'); if (!v) return;
    var fb = v.querySelector('.tk-fb');
    if (fb && !v.querySelector('.qe225-f')) {
      var f = btn('qe225-f', '⚙ ค้นหา / กรอง'); f.setAttribute('aria-expanded', 'false'); fb.parentNode.insertBefore(f, fb.nextSibling);
    }
    var rows = v.querySelectorAll('tbody tr[data-id]');
    for (i = 0; i < rows.length; i++) {
      var tr = rows[i], id = tr.getAttribute('data-id'), bar = tr.querySelector('.tk-row'); if (!bar) continue;
      var m = bar.querySelector('.qe225-more'), x = !!open[id];
      if (!m) { m = btn('btn-g qe225-more', ''); bar.appendChild(m); }
      if (tr.classList.contains('qe225-x') !== x) tr.classList.toggle('qe225-x', x);
      var label = x ? 'ย่อ ▴' : 'ดูต่อ ▾';
      if (m.textContent !== label) { m.textContent = label; m.setAttribute('aria-expanded', String(x)); }
    }
  }
  function sched() { if (!timer) timer = setTimeout(apply, 30); }
  D.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('.qe225-more,.qe225-f,.qe225-nb') : null;
    if (!t) { sched(); return; }
    e.stopPropagation(); e.preventDefault();
    if (t.classList.contains('qe225-more')) {
      var tr = t.closest('tr[data-id]'); if (tr) { var id = tr.getAttribute('data-id'); open[id] = !open[id]; apply(); }
    } else if (t.classList.contains('qe225-f')) {
      var v = D.getElementById('viewTracker'), o = !v.classList.contains('qe225-open');
      v.classList.toggle('qe225-open', o); t.setAttribute('aria-expanded', String(o)); t.textContent = o ? '✕ ปิดตัวกรอง' : '⚙ ค้นหา / กรอง';
    } else {
      var go = t.getAttribute('data-go'), el = D.getElementById(go === 'menu' ? 'qe105Burger' : go);
      if (el) { el.click(); if (go !== 'menu') window.scrollTo(0, 0); }
      sched();
    }
  }, true);
  var last = 0;
  window.addEventListener('scroll', function () {
    if (!mq.matches) return;
    var y = window.scrollY, away = y > 160 && y > last - 4; last = y;
    if (D.documentElement.classList.contains('qe225-away') !== away) D.documentElement.classList.toggle('qe225-away', away);
  }, { passive: true });
  function start() {
    new MutationObserver(sched).observe(D.body, { childList: true, subtree: true });
    if (mq.addEventListener) mq.addEventListener('change', sched);
    sched();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
