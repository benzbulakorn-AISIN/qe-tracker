/* today-motion-v244: "วันนี้" page → Control Room look. Add-on only (no core change).
   - Greeting + one-line summary under the title (from the page's own numbers)
   - KPI numbers count up once when the page is opened, and animate when a value really changes
   - 5th KPI: progress ring "งานเสร็จแล้ว" = Done ÷ all items of the Tracker (global `data`, read only)
   - "เลย N วัน" badges get 3 severity levels (≤7 / ≤30 / >30 days)
   - Entrance (cards rise in, rows stagger) + a soft fade when switching between the main views — all CSS, ≤0.5 s, once
   - Off automatically when the OS asks for reduced motion; switch "✨ อนิเมชัน" saves ux_motion (device-local, not synced)
   Rollback: remove the <script> line from index.html. */
(function () {
  'use strict';
  if (window.__qeTodayMotion244) return; window.__qeTodayMotion244 = true;
  var D = document, W = window, KEY = 'ux_motion', root = D.documentElement;
  var mq = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function pref() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function motionOn() { return pref() !== 'off' && !(mq && mq.matches); }
  function applyMotion() { root.classList.toggle('tm-off', !motionOn()); }
  applyMotion(); if (mq && mq.addEventListener) mq.addEventListener('change', applyMotion);

  function q(s, r) { return (r || D).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function view() { return D.getElementById('viewToday'); }
  function shown(v) { return !!v && v.getClientRects().length > 0; }
  function setText(el, t) { if (el && el.textContent !== t) el.textContent = t; }
  function num(s) { var m = /^\s*(\d+)\s*$/.exec(s || ''); return m ? +m[1] : null; }

  /* ---- counting (setTimeout, not rAF: rAF stops when the tab/panel is hidden) ---- */
  var busy = 0;
  function count(el, from, to, ms) {
    if (!motionOn() || from === to) { setText(el, String(to)); return; }
    var steps = Math.max(6, Math.round(ms / 40)), i = 0;
    busy++;
    (function tick() {
      i++; var v = i >= steps ? to : Math.round(from + (to - from) * (1 - Math.pow(1 - i / steps, 3)));
      if (el.isConnected) setText(el, String(v));
      if (i < steps && el.isConnected) setTimeout(tick, 40); else { if (el.isConnected) setText(el, String(to)); setTimeout(function () { busy--; }, 120); }
    })();
  }

  /* ---- greeting + summary ---- */
  function greeting() { var h = new Date().getHours(); return h < 12 ? 'สวัสดีตอนเช้า' : h < 17 ? 'สวัสดีตอนบ่าย' : 'สวัสดีตอนเย็น'; }
  function summary(v) {
    var bar = q('.tx-bar', v); if (!bar) return;
    var total = num((q('.tx-main .tx-n', v) || {}).textContent), late = num((q('.tx-k.late b', v) || {}).textContent) || 0, mx = 0;
    qa('.tx-list .td-dt.late', v).forEach(function (d) { var m = /(\d+)/.exec(d.textContent || ''); if (m) mx = Math.max(mx, +m[1]); });
    var t = total == null ? '' : total === 0 ? 'วันนี้ไม่มีงานค้าง 🎉' : 'ต้องจัดการ ' + total + ' งาน' + (late ? ' · เลยกำหนด ' + late + (mx ? ' (นานสุด ' + mx + ' วัน)' : '') : '');
    var el = q('.tm-sum', v);
    if (!el) { el = D.createElement('div'); el.className = 'tm-sum'; bar.parentNode.insertBefore(el, bar.nextSibling); }
    var html = '<b>' + greeting() + '</b>' + (t ? ' · ' + t : '');
    if (el.getAttribute('data-k') !== html) { el.setAttribute('data-k', html); el.innerHTML = html.replace(/&/g, '&amp;'); }
  }

  /* ---- progress ring (Done ÷ all Tracker items) ---- */
  function ring(v) {
    var k = q('.tx-kpis', v); if (!k) return;
    var all = 0, done = 0;
    try { if (typeof data !== 'undefined' && Array.isArray(data)) { var own = data.filter(function (x) { return x && !x.qpk; }); all = own.length; done = own.filter(function (x) { return W.QEData && W.QEData.isDone ? W.QEData.isDone(x) : x.status === 'Done'; }).length; }   /* same scope as the Today page: no Q-patrol items */ } catch (e) { all = 0; }
    var el = q('.tm-ring', k);
    if (!all) { if (el) el.remove(); return; }
    var pct = Math.round(done / all * 100), C = 2 * Math.PI * 17, off = C * (1 - pct / 100);
    if (!el) { el = D.createElement('div'); el.className = 'tm-ring'; el.setAttribute('role', 'img'); k.appendChild(el); }
    var sig = pct + '|' + done + '|' + all;
    if (el.getAttribute('data-k') === sig) return;
    var first = !el.getAttribute('data-k'); el.setAttribute('data-k', sig);
    el.setAttribute('aria-label', 'งานใน Tracker เสร็จแล้ว ' + pct + ' เปอร์เซ็นต์ (' + done + ' จาก ' + all + ')');
    el.innerHTML = '<svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><circle cx="22" cy="22" r="17" class="tm-r0"/><circle cx="22" cy="22" r="17" class="tm-r1" stroke-dasharray="' + C.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '" style="--tm-c:' + C.toFixed(2) + '"/></svg>' +
      '<span><b>' + pct + '%</b>งานเสร็จแล้ว<small>' + done + ' / ' + all + ' · Tracker</small></span>';
    if (!first) { var r1 = q('.tm-r1', el); if (r1 && motionOn()) { r1.style.strokeDashoffset = String(C); r1.getBoundingClientRect(); r1.style.transition = 'stroke-dashoffset .7s ease'; r1.style.strokeDashoffset = String(off); } }
  }

  /* ---- severity of "เลย N วัน" ---- */
  function severity(v) {
    qa('.td-dt.late', v).forEach(function (d) { var m = /(\d+)/.exec(d.textContent || ''); if (!m) return; var n = +m[1], s = n > 30 ? '3' : n > 7 ? '2' : '1'; if (d.getAttribute('data-sev') !== s) d.setAttribute('data-sev', s); });
  }

  /* ---- KPI counters: entrance + real changes ---- */
  var prev = {}, armed = true;
  function kpis(v, entering) {
    qa('.tx-k', v).forEach(function (k) {
      var b = q('b', k); if (!b || b.getAttribute('data-tm')) return;
      var key = (k.className.match(/\b(late|today|soon|leave)\b/) || [''])[0], to = num(b.textContent);
      if (to == null || !key) return;
      if (entering) { prev[key] = to; setText(b, '0'); count(b, 0, to, 600); }
      else if (prev[key] != null && prev[key] !== to) { var from = prev[key]; prev[key] = to; setText(b, String(from)); count(b, from, to, 450); }
      else prev[key] = to;
    });
  }

  /* ---- switch ---- */
  function sw(v) {
    var bar = q('.tx-bar', v); if (!bar) return;
    var b = q('.tm-sw', bar), on = pref() !== 'off', forced = !!(mq && mq.matches);
    if (!b) {
      b = D.createElement('button'); b.type = 'button'; b.className = 'btn-g tm-sw';
      var menu = q('.tx-menu', bar); bar.insertBefore(b, menu || null);
      b.addEventListener('click', function () { try { localStorage.setItem(KEY, pref() === 'off' ? 'on' : 'off'); } catch (e) { /* ignore */ } applyMotion(); sw(view()); });
    }
    var label = forced ? '✨ อนิเมชัน: ปิด (ตามเครื่อง)' : on ? '✨ อนิเมชัน: เปิด' : '✨ อนิเมชัน: ปิด';
    if (b.textContent !== label) { b.textContent = label; b.setAttribute('aria-pressed', String(on && !forced)); b.title = forced ? 'เครื่องนี้ตั้งค่า "ลดการเคลื่อนไหว" ไว้' : 'เปิด/ปิดอนิเมชันของหน้านี้ (จำไว้เฉพาะเครื่องนี้)'; b.disabled = forced; }
  }

  function run() {
    var v = view();
    if (!shown(v)) { armed = true; return; }
    var entering = armed && motionOn(); 
    if (busy && !armed) return;
    summary(v); ring(v); severity(v); sw(v);
    if (armed) {
      armed = false; prev = {};
      if (motionOn()) { v.classList.add('tm-in'); setTimeout(function () { v.classList.remove('tm-in'); }, 1300); }
      kpis(v, entering);
    } else kpis(v, false);
  }
  var tm = 0;
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; try { run(); } catch (e) { /* ignore */ } }, 150); }
  function start() { new MutationObserver(sched).observe(D.body, { childList: true, subtree: true }); sched(); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
