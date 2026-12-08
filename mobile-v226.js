/* mobile-v226: phone helpers, part 2 (screens up to 600px only; tablets and PC are untouched).
   - Tracker cards: most overdue first, then due soon, then later, finished jobs last (CSS "order" only; rows are not moved).
   - Meeting page: each meeting gets a number (1, 2, 3 ...) shown on its card and on the timeline instead of the long title.
   Layout is in ui-system-v226.css. View only: no data, storage or core changes. */
(function () {
  if (window.__qeMob226) return; window.__qeMob226 = true;
  var D = document, mq = window.matchMedia('(max-width: 600px)'), timer = 0;
  var MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  /* "27-Oct-26" -> days since 1970 (or null) */
  function days(s) {
    var m = /(\d{1,2})-([A-Za-z]{3})-(\d{2,4})/.exec(s || ''); if (!m) return null;
    var mo = MON[m[2].toLowerCase()]; if (mo == null) return null;
    var y = +m[3]; if (y < 100) y += 2000;
    return Math.round(Date.UTC(y, mo, +m[1]) / 864e5);
  }
  function setAttr(el, k, v) { if (el.getAttribute(k) !== v) el.setAttribute(k, v); }
  function sortTracker() {
    var v = D.getElementById('viewTracker'); if (!v) return;
    var rows = v.querySelectorAll('tbody tr[data-id]'), i;
    for (i = 0; i < rows.length; i++) {
      /* use the current due date: skip the crossed-out old dates of revised jobs (.tk-old) */
      var tr = rows[i], due = tr.querySelector('.tk-due'), cur = due ? due.cloneNode(true) : null;
      if (cur) Array.prototype.forEach.call(cur.querySelectorAll('.tk-old'), function (x) { x.remove(); });
      var d = days(cur ? cur.textContent : '');
      var o = d == null ? 40000 : d - 10000;            /* earlier due date = higher up */
      if (tr.classList.contains('done')) o += 60000;     /* finished jobs at the bottom */
      o = String(o);
      if (tr.style.order !== o) tr.style.order = o;
    }
  }
  function numberMeetings() {
    var V = D.getElementById('viewMeet'); if (!V) return;
    var rows = V.querySelectorAll('.mg-list .mg-row[data-m]'), map = {}, i;
    for (i = 0; i < rows.length; i++) {
      var n = String(i + 1), t = rows[i].querySelector('.mg-t');
      map[rows[i].getAttribute('data-m')] = n;
      if (t) setAttr(t, 'data-qe226-n', n);
    }
    var bars = V.querySelectorAll('.mg-tl-b[data-tl]');
    for (i = 0; i < bars.length; i++) {
      var k = map[bars[i].getAttribute('data-tl')];
      if (k) setAttr(bars[i], 'data-qe226-n', k);
    }
  }
  function apply() {
    timer = 0;
    if (!mq.matches) return;
    sortTracker(); numberMeetings();
  }
  function sched() { if (!timer) timer = setTimeout(apply, 30); }
  function start() {
    new MutationObserver(sched).observe(D.body, { childList: true, subtree: true });
    if (mq.addEventListener) mq.addEventListener('change', sched);
    sched();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
