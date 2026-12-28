/* bento-v296 (from v245, progress on every card): "วันนี้" → การ์ดสถานะภาพรวมแบบ Bento (Tracker · Q-patrol · Hoshin · Initial control). Add-on only.
   Reads only what the page already has (global `data`, the page's own filter chips, qe_initctl_v1) — nothing is written.
   Click = open the same place as the existing buttons. Bars grow once when the page opens (CSS, skipped by .tm-off).
   Rollback: remove the <script> line from index.html. */
(function () {
  'use strict';
  if (window.__qeBento245) return; window.__qeBento245 = true;
  var D = document, W = window;
  function q(s, r) { return (r || D).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function addDays(s, n) { var d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return ymd(d); }
  function view() { return D.getElementById('viewToday'); }
  function shown(v) { return !!v && v.getClientRects().length > 0; }

  /* ---- sources (read only) ---- */
  function tracker() {   /* same rules as the Today page itself: core's currentDue (postponements), Done, and no items that come from Q-patrol */
    var all = null; try { if (typeof data !== 'undefined' && Array.isArray(data)) all = data; } catch (e) { all = null; }
    if (!all) return null;
    var QD = W.QEData || {}, t = ymd(new Date()), s3 = addDays(t, 3), r = { late: 0, today: 0, soon: 0, ok: 0, nodue: 0, done: 0, open: 0 };
    all.forEach(function (x) {
      if (!x || x.qpk) return;
      if (QD.isDone ? QD.isDone(x) : x.status === 'Done') { r.done++; return; }
      r.open++;
      var due = String((QD.currentDue ? QD.currentDue(x) : x.due) || '').slice(0, 10);
      if (!due) r.nodue++; else if (due < t) r.late++; else if (due === t) r.today++; else if (due <= s3) r.soon++; else r.ok++;
    });
    return r;
  }
  function chip(v, re) {   /* the page's own (unfiltered, hidden) source cards: "<h3>… Q-patrol <span class=td-n>9</span>" */
    var cards = qa('.td-card', v);
    for (var i = 0; i < cards.length; i++) {
      var h = q('h3', cards[i]); if (!h || !re.test(h.textContent || '')) continue;
      var n = q('.td-n', h), m = n && /(\d+)/.exec(n.textContent || ''); return m ? +m[1] : 0;
    }
    return null;
  }
  function initctl() {
    var s = null; try { s = JSON.parse(localStorage.getItem('qe_initctl_v1') || 'null'); } catch (e) { s = null; }
    if (!s || !Array.isArray(s.lines) || !s.lines.length) return { lines: [], open: 0 };
    var t = ymd(new Date()), open = 0, out = [];
    s.lines.forEach(function (L) {
      var days = (s.days && s.days[L.id]) || {}, ks = Object.keys(days).filter(function (d) { return d <= t && days[d] && days[d].oee != null && days[d].oee !== ''; }).sort(), last = ks.length ? ks[ks.length - 1] : '';
      var oee = last ? parseFloat(days[last].oee) : null, tg = L.tOee != null && L.tOee !== '' ? parseFloat(L.tOee) : null;
      out.push({ name: L.name, oee: isFinite(oee) ? oee : null, ok: oee == null || tg == null ? null : oee >= tg, day: last });
      ((s.issues && s.issues[L.id]) || []).forEach(function (it) {
        var a = Array.isArray(it.actions) ? it.actions : null, done = a && a.length ? a.every(function (x) { return x.done; }) : !!it.done;
        if (!done) open++;
      });
    });
    return { lines: out, open: open };
  }

  /* Main QE Jobs data (same rules as the tab dots in mainjobs: PCR = Done/On-plan/Delay totals, Claim = plan events past due / within 14 days) */
  function mjData() { try { var s = JSON.parse(localStorage.getItem('qe_mainjobs_data_v2') || 'null'); return s && typeof s === 'object' ? s : null; } catch (e) { return null; } }
  function pcrSum() {
    var s = mjData(), P = s && s.pcr && Array.isArray(s.pcr.people) ? s.pcr.people : null; if (!P || !P.length) return null;
    var r = { d: 0, p: 0, l: 0 };
    P.forEach(function (p) { (p.v || []).forEach(function (g) { r.d += +g[0] || 0; r.p += +g[1] || 0; r.l += +g[2] || 0; }); });
    return r.d + r.p + r.l ? r : null;
  }
  function claimSum() {
    var s = mjData(), cp = s && s.claimPlan && Array.isArray(s.claimPlan.items) ? s.claimPlan : null; if (!cp) return null;
    var t = ymd(new Date()), t14 = addDays(t, 14), late = 0, soon = 0, n = 0;
    cp.items.forEach(function (it) { (it.evs || []).forEach(function (e) { n++; if (e.st === 'plan' && e.pd) { if (e.pd < t) late++; else if (e.pd <= t14) soon++; } }); });
    return n ? { late: late, soon: soon, n: n } : null;
  }

  /* v296: progress of the whole team, read only */
  function qpProg() {
    var s = mjData(), it = s && s.claimPlan && Array.isArray(s.claimPlan.items) ? s.claimPlan.items : [], d = 0, p = 0;
    it.forEach(function (x) { (x.evs || []).forEach(function (e) { if (e.st === 'done') d++; else if (e.st === 'plan') p++; }); });
    return d + p ? { d: d, n: d + p } : null;
  }
  function hsProg() {
    var h = null; try { h = W.HS && W.HS.get ? W.HS.get() : null; } catch (e) { h = null; }
    if (!h || !h.years) return null;
    var ks = Object.keys(h.years).sort(), y = String(new Date().getFullYear()), Y = h.years[ks.indexOf(y) >= 0 ? y : ks[ks.length - 1]], d = 0, n = 0;
    ((Y && Y.topics) || []).forEach(function (t) { (t.lines || []).forEach(function (l) { n++; if (l.st === 'ok') d++; }); });
    return n ? { d: d, n: n } : null;
  }
  function progBar(p) { return p ? '<span class="bn-bar" aria-hidden="true"><i class="done" style="width:' + (p.d / p.n * 100).toFixed(1) + '%"></i></span>' : ''; }
  function big(n, unit) { return n + ' <small>' + unit + '</small>'; }

  /* ---- cards ---- */
  function card(key, ico, title, big, bigCls, mid, sub, aria) {
    return '<button type="button" class="bn-c bn-' + key + '" data-bn="' + key + '" aria-label="' + esc(aria) + '"><span class="bn-t">' + ico + ' ' + esc(title) + '</span>' +
      '<span class="bn-n ' + bigCls + '">' + big + '</span>' + (mid || '') + '<span class="bn-s">' + sub + '</span><span class="bn-go" aria-hidden="true">เปิด ›</span></button>';
  }
  function html(v) {
    var h = '', t = tracker(), qp = chip(v, /Q-patrol/i), hs = chip(v, /Hoshin/i), ic = initctl();
    if (t) {
      var tot = Math.max(1, t.done + t.late + t.today + t.soon + t.ok + t.nodue), seg = function (c, n) { return n ? '<i class="' + c + '" style="width:' + (n / tot * 100).toFixed(1) + '%"></i>' : ''; };
      h += card('tr', '📊', 'Tracker', big(t.open, 'งานยังไม่เสร็จ'), t.late ? 'late' : 'ok',
        '<span class="bn-bar" aria-hidden="true">' + seg('done', t.done) + seg('late', t.late) + seg('today', t.today) + seg('soon', t.soon) + seg('ok', t.ok) + seg('nodue', t.nodue) + '</span>',
        (t.late ? '<b class="late">เลย ' + t.late + '</b>' : 'ไม่มีงานเลยกำหนด') + ' · ภายใน 3 วัน ' + (t.today + t.soon) + (t.nodue ? ' · ไม่ระบุ Due ' + t.nodue : '') + ' · เสร็จ ' + t.done,
        'Tracker ยังไม่เสร็จ ' + t.open + ' งาน เลยกำหนด ' + t.late + ' เสร็จแล้ว ' + t.done);
    }
    var qpr = qpProg(), hpr = hsProg();
    if (qp == null) qp = 0; if (hs == null) hs = 0;
    if (qp != null) h += card('qp', '🔎', 'Q-patrol', big(qp, 'เลยหรือใกล้ครบ'), qp ? 'late' : 'ok', progBar(qpr), qpr ? 'ทำแล้ว ' + qpr.d + ' จาก ' + qpr.n + ' ครั้งตามแผน' : (qp ? 'กดเพื่อดูแผน' : 'ไม่มีรายการค้าง'), 'Q-patrol เลยกำหนดหรือใกล้ครบ ' + qp + ' รายการ');
    if (hs != null) h += card('hs', '🧭', 'Hoshin', big(hs, 'เลยหรือใกล้ครบ'), hs ? 'late' : 'ok', progBar(hpr), hpr ? 'เสร็จ ' + hpr.d + ' จาก ' + hpr.n + ' ไลน์ในแผนปีนี้' : (hs ? 'กดเพื่อดูแผน' : 'ไม่มีรายการค้าง'), 'Hoshin เลยกำหนดหรือใกล้ครบ ' + hs + ' รายการ');
    var pc = pcrSum(), cl = claimSum();
    var dots = ic.lines.map(function (l) { return '<span class="bn-dot ' + (l.ok == null ? 'na' : l.ok ? 'ok' : 'ng') + '" title="' + esc(l.name + (l.oee != null ? ' · %OEE ' + l.oee : '')) + '"><i></i>' + esc(l.name) + (l.oee != null ? ' <b>' + Math.round(l.oee) + '</b>' : '') + '</span>'; }).join('');
    if (pc) {
      var pt = Math.max(1, pc.d + pc.p + pc.l), ps = function (c, n) { return n ? '<i class="' + c + '" style="width:' + (n / pt * 100).toFixed(1) + '%"></i>' : ''; };
      h += card('pcr', '📌', 'PCR Status', big(pc.l, 'Delay'), pc.l ? 'late' : 'ok', '<span class="bn-bar" aria-hidden="true">' + ps('ok', pc.d) + ps('plan', pc.p) + ps('late', pc.l) + '</span>',
        'Done ' + pc.d + ' · On-plan ' + pc.p, 'PCR Delay ' + pc.l + ' Done ' + pc.d + ' On-plan ' + pc.p);
    }
    if (cl) h += card('claim', '📣', 'Claim & Complaint', big(cl.late, 'เลยกำหนด'), cl.late ? 'late' : 'ok', '', 'ครบภายใน 14 วัน ' + cl.soon + ' กิจกรรม', 'Claim เลยกำหนด ' + cl.late + ' ภายใน 14 วัน ' + cl.soon);
    h += card('ic', '🧪', 'Initial control', ic.lines.length ? big(ic.open, 'ปัญหายังไม่ปิด') : '–', ic.open ? 'late' : 'ok',
      ic.lines.length ? '<span class="bn-dots">' + dots + '</span>' : '',
      ic.lines.length ? '%OEE: เขียว = ถึงเป้า · แดง = ไม่ถึง' : 'ยังไม่มีข้อมูล — กดเพื่อเริ่มบันทึก',
      'Initial control ' + ic.lines.length + ' ไลน์ ปัญหายังไม่ปิด ' + ic.open);
    return h;
  }
  function paint() {
    var v = view(); if (!shown(v)) return;
    var main = q('.tx-main', v); if (!main) return;
    var sec = q('.bn-sec', v);
    if (!sec || sec.previousElementSibling !== main) {
      if (sec) sec.remove();
      sec = D.createElement('section'); sec.className = 'bn-sec'; sec.setAttribute('aria-label', 'ภาพรวมสถานะ');
      main.parentNode.insertBefore(sec, main.nextSibling);
    }
    var h = '<h3 class="bn-h">ภาพรวมสถานะ</h3><div class="bn-grid">' + html(v) + '</div>';
    if (sec.getAttribute('data-k') !== h) { sec.setAttribute('data-k', h); sec.innerHTML = h; }
  }

  /* ---- go ---- */
  function go(key) {
    var v = view(), btn;
    function byText(re, root) { return qa('button', root || D).filter(function (b) { return re.test((b.textContent || '').trim()); })[0]; }
    if (key === 'tr') { btn = byText(/^.{0,3}\s*เปิด Tracker/, v) || q('#tabT'); }
    else if (key === 'hs') { btn = byText(/เปิด Hoshin/, v) || q('#tabH'); }
    else if (key === 'qp') { btn = byText(/แผน Q-patrol/, v); }
    else if (key === 'pcr' || key === 'claim') {
      var j2 = q('#tabJ'); if (j2) j2.click();
      var n2 = 0; (function wait2() { var b2 = q('#viewMainJobs [data-mj-tab="' + key + '"]'); if (b2) b2.click(); else if (++n2 < 20) setTimeout(wait2, 150); })();
      return;
    }
    else if (key === 'ic') {
      var j = q('#tabJ'); if (j) j.click();
      var n = 0; (function wait() { var b = byText(/^4\s*·\s*Initial control/, q('#viewMainJobs')); if (b) b.click(); else if (++n < 20) setTimeout(wait, 150); })();
      return;
    }
    if (btn) btn.click();
  }
  D.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.bn-c'); if (b) go(b.getAttribute('data-bn')); });

  var tm = 0;
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; try { paint(); } catch (e) { /* ignore */ } }, 200); }
  setInterval(function () { try { paint(); } catch (e) { /* ignore */ } }, 5000);   /* picks up changes that arrive from the Cloud */
  function start() { new MutationObserver(sched).observe(D.body, { childList: true, subtree: true }); sched(); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
