/* stale-v232: help the team see and decide on forgotten Tracker jobs. View-only add-on, no data change by itself.
   1) Badge "⏳ ไม่อัปเดต N วัน" under the Due date of open jobs (status != Done) that nobody touched for more than 7 days.
      Last touch = newest of updAt (set by the app on every change), the last Rev. time, and the report date.
   2) In the v231 "อัปเดตงาน" panel, a job overdue more than 30 days gets a red "เลือก 1 อย่าง" note:
      ✓ ปิดงาน / 📅 เลื่อน + เหตุผล / ⛔ แจ้งติดปัญหา. The ⛔ button opens the app's edit form at the existing
      "ติดปัญหา (Blocked)" checkbox (#qeBlocked); the user ticks it and saves as usual.
   3) Usage count: when the panel is opened from a LINE link (#job / #who) or a panel button is pressed, one small record
      goes through the app's own audit (SPDB.collab.audit('quick', {a, src})) - same table and format as the v229 merge
      audit, only when logged in. No job text or personal data in it. */
(function () {
  if (window.__qe232) return; window.__qe232 = true;
  var D = document, STALE = 7, LATE = 30, timer = 0;

  function items() { try { return (typeof data !== 'undefined' && Array.isArray(data)) ? data : []; } catch (e) { return []; } }
  function find(id) { var a = items(), i; for (i = 0; i < a.length; i++) if (String(a[i].id) === String(id)) return a[i]; return null; }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function today() { return Date.parse(iso(new Date()) + 'T00:00:00Z'); }
  function lastTouch(it) {
    var t = 0, r = it.revs || [], x;
    x = Date.parse(it.updAt || ''); if (isFinite(x) && x > t) t = x;
    if (r.length) { x = Date.parse(r[r.length - 1].at || ''); if (isFinite(x) && x > t) t = x; }
    x = Date.parse((it.date || '') + 'T00:00:00'); if (isFinite(x) && x > t) t = x;
    return t;
  }
  function idle(it) { var t = lastTouch(it); return t ? Math.floor((Date.now() - t) / 864e5) : null; }
  function late(it) {
    var r = it.revs || [], d = (r.length && r[r.length - 1].date) || it.due || '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return null;
    return Math.round((today() - Date.parse(d + 'T00:00:00Z')) / 864e5);
  }
  function audit(a, src) {
    try { if (window.SPDB && SPDB.collab && SPDB.collab.audit) SPDB.collab.audit('quick', { a: a, src: src || '' }); } catch (e) { /* ignore */ }
  }

  /* ---------- 1) badges ---------- */
  function badges() {
    timer = 0;
    var rows = D.querySelectorAll('#viewTracker tr[data-id]'), i;
    for (i = 0; i < rows.length; i++) {
      var tr = rows[i], it = find(tr.getAttribute('data-id')), due = tr.querySelector('.tk-due');
      if (!due) continue;
      var b = due.querySelector('.qe232-stale'), n = it && it.status !== 'Done' ? idle(it) : null;
      if (n === null || n <= STALE) { if (b) b.remove(); continue; }
      var txt = '⏳ ไม่อัปเดต ' + n + ' วัน';
      if (!b) {
        b = D.createElement('span'); b.className = 'qe232-stale';
        b.title = 'ไม่มีใครแก้งานนี้มา ' + n + ' วัน — กดอัปเดตความคืบหน้า หรือเลื่อน Due พร้อมเหตุผล';
        due.appendChild(b);
      }
      if (b.textContent !== txt) { b.textContent = txt; b.title = 'ไม่มีใครแก้งานนี้มา ' + n + ' วัน — กดอัปเดตความคืบหน้า หรือเลื่อน Due พร้อมเหตุผล'; }
    }
  }
  function later() { if (!timer) timer = setTimeout(badges, 250); }
  new MutationObserver(function (list) {
    for (var i = 0; i < list.length; i++) {
      var t = list[i].target;
      if (t.nodeType === 1 && t.closest && t.closest('#viewTracker') && !(t.classList && t.classList.contains('qe232-stale'))) { later(); return; }
    }
  }).observe(D.documentElement, { childList: true, subtree: true });
  setInterval(later, 60000); /* day change, data from cloud without DOM change */
  later();

  /* ---------- 2) overdue > 30 days: decide one thing ---------- */
  function blockedForm() {
    var n = 0, t = setInterval(function () {
      var c = D.getElementById('qeBlocked');
      if (++n > 20) return clearInterval(t);
      if (!c || !c.offsetParent && !(c.closest('details'))) return;
      var det = c.closest('details'); if (det && !det.open) det.open = true;
      if (!c.offsetParent) return;
      clearInterval(t);
      c.scrollIntoView({ block: 'center' }); c.focus();
      var lab = c.closest('label'); if (lab) { lab.classList.add('qe232-flash'); setTimeout(function () { lab.classList.remove('qe232-flash'); }, 2500); }
    }, 150);
  }
  D.addEventListener('qe231-open', function (e) {
    var d = e.detail || {}, box = D.querySelector('.qe231-box'), it = find(d.id);
    if (d.src === 'link' || d.src === 'who') audit('open', d.src);
    if (!box || !it || it.status === 'Done' || box.querySelector('.qe232-decide')) return;
    var n = late(it); if (n === null || n <= LATE) return;
    var acts = box.querySelector('.qe231-acts'); if (!acts) return;
    var w = D.createElement('div'); w.className = 'qe232-decide'; w.setAttribute('role', 'note');
    w.innerHTML = '<b>⚠️ เลยกำหนดมา ' + n + ' วัน — เลือก 1 อย่าง</b>' +
      '<span>✓ ปิดงาน · 📅 เลื่อน Due พร้อมเหตุผล · หรือแจ้งว่าติดปัญหา ให้ทีมช่วย</span>' +
      '<button type="button" class="qe232-blk">⛔ แจ้งติดปัญหา</button>';
    acts.parentNode.insertBefore(w, acts);
    w.querySelector('.qe232-blk').addEventListener('click', function () {
      var b = box.querySelector('[data-q="edit"]'); if (!b) return;
      audit('blocked', 'panel');
      b.click(); blockedForm();
    });
  });
  /* ---------- 3) usage count ---------- */
  D.addEventListener('qe231-act', function (e) { var d = e.detail || {}; if (d.q) audit(d.q, 'panel'); });

  window.QEStale232 = { idle: idle, late: late, refresh: badges };
})();
