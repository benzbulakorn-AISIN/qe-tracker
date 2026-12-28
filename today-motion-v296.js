/* today-motion-v296: "วันนี้" Control Room — smooth 60fps choreography, gradient ring, cursor spotlight.
   Add-on only (replaces today-motion-v244.js in index.html; no core change, nothing written to Cloud).
   - Zero-flash entrance (armed in-frame before paint) with spring-like expo-out stagger for KPI 5 cards, main card, and all 6 Bento cards
   - True 60fps requestAnimationFrame counters (with hidden-tab timeout fallback) + tabular-nums for KPI, ring %, and Bento numbers
   - Gradient SVG progress ring with subtle glow, synced with the % counter
   - Subtle cursor spotlight glow on KPI / Ring / Bento / Main cards (desktop pointer only, rAF-throttled)
   - One-shot progress-bar shimmer sweep + live status dot in greeting line; overdue pulse only when overdue > 0
   - Respects prefers-reduced-motion and the device-local switch "✨ อนิเมชัน" (ux_motion); toggling ON replays once
   Rollback: swap today-motion-v296.js back to today-motion-v244.js in index.html. */
(function () {
  'use strict';
  if (window.__qeTodayMotion252) return;
  window.__qeTodayMotion252 = true;
  window.__qeTodayMotion244 = true;

  var D = document, W = window, KEY = 'ux_motion', root = D.documentElement;
  var mq = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var rAF = W.requestAnimationFrame ? W.requestAnimationFrame.bind(W) : function (fn) { return setTimeout(function () { fn(Date.now()); }, 16); };
  var cAF = W.cancelAnimationFrame ? W.cancelAnimationFrame.bind(W) : clearTimeout;

  function pref() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function motionOn() { return pref() !== 'off' && !(mq && mq.matches); }
  function applyMotion() { root.classList.toggle('tm-off', !motionOn()); }
  applyMotion();
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { applyMotion(); sw(view()); });

  function q(s, r) { return (r || D).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function view() { return D.getElementById('viewToday'); }
  function authOpen() {
    var a = D.getElementById('qe78Auth');
    if (!a || !a.getClientRects().length) return false;
    var cs = getComputedStyle(a);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0';
  }
  function shown(v) { return !!v && v.getClientRects().length > 0 && !authOpen(); }
  function setText(el, t) { if (el && el.textContent !== t) el.textContent = t; }
  function num(s) { var m = /^\s*(\d+)\s*%?\s*$/.exec(s || ''); return m ? +m[1] : null; }
  function easeOutQuart(p) { return 1 - Math.pow(1 - p, 4); }

  /* ---- 60fps counter (rAF + hidden-tab fallback) ---- */
  var activeCounts = [];
  function stopCount(el, snap) {
    if (!el || !el.__tmAnim) return;
    var a = el.__tmAnim;
    cAF(a.raf); clearTimeout(a.fb);
    el.__tmAnim = null;
    var idx = activeCounts.indexOf(el); if (idx >= 0) activeCounts.splice(idx, 1);
    if (snap && el.isConnected) setText(el, a.to + a.suf);
  }
  function stopAllCounts() {
    while (activeCounts.length) stopCount(activeCounts[0], true);
  }
  function count(el, from, to, ms, suf, delay) {
    if (!el) return;
    suf = suf || '';
    stopCount(el, false);
    el.setAttribute('data-tm-to', String(to));
    if (!motionOn() || from === to) { setText(el, to + suf); return; }
    var d0 = delay || 0, tStart = 0;
    var state = { raf: 0, fb: 0, to: to, suf: suf };
    el.__tmAnim = state;
    activeCounts.push(el);
    setText(el, from + suf);
    function done() {
      if (el.__tmAnim !== state) return;
      stopCount(el, true);
    }
    function step(now) {
      if (el.__tmAnim !== state || !el.isConnected) { stopCount(el, false); return; }
      if (!tStart) tStart = now + d0;
      if (now < tStart) { state.raf = rAF(step); return; }
      var p = Math.min(1, (now - tStart) / Math.max(120, ms));
      var v = p >= 1 ? to : Math.round(from + (to - from) * easeOutQuart(p));
      setText(el, v + suf);
      if (p < 1) state.raf = rAF(step);
      else done();
    }
    state.raf = rAF(step);
    state.fb = setTimeout(done, d0 + ms + 180);
  }

  /* ---- greeting + live telemetry dot ---- */
  function greeting() { var h = new Date().getHours(); return h < 12 ? 'สวัสดีตอนเช้า' : h < 17 ? 'สวัสดีตอนบ่าย' : 'สวัสดีตอนเย็น'; }
  function summary(v) {
    var bar = q('.tx-bar', v); if (!bar) return;
    var total = num((q('.tx-main .tx-n', v) || {}).textContent);
    var lateEl = q('.tx-k.late b', v);
    var late = lateEl ? num(lateEl.getAttribute('data-tm-to') || lateEl.textContent) || 0 : 0;
    var mx = 0;
    qa('.tx-list .td-dt.late', v).forEach(function (d) { var m = /(\d+)/.exec(d.textContent || ''); if (m) mx = Math.max(mx, +m[1]); });
    var t = total == null ? '' : total === 0 ? 'วันนี้ไม่มีงานค้าง 🎉' : 'ต้องจัดการ ' + total + ' งาน' + (late ? ' · เลยกำหนด ' + late + (mx ? ' (นานสุด ' + mx + ' วัน)' : '') : '');
    /* v296: the counts are on the cards right below, so the line only says what they do not */
    if (total) t = late ? (mx ? 'งานที่ค้างนานสุดเลยมา ' + mx + ' วัน' : '') : 'ไม่มีงานเลยกำหนด';
    var st = late > 0 ? 'late' : (total && total > 0 ? 'warn' : 'ok');
    var el = q('.tm-sum', v);
    if (!el) { el = D.createElement('div'); el.className = 'tm-sum'; bar.parentNode.insertBefore(el, bar.nextSibling); }
    var html = '<i class="tm-dot ' + st + '" aria-hidden="true"></i><b>' + greeting() + '</b>' + (t ? ' · ' + t : '');
    if (el.getAttribute('data-k') !== html) { el.setAttribute('data-k', html); el.innerHTML = html.replace(/&/g, '&amp;'); }
    var lateCard = q('.tx-k.late', v);
    if (lateCard) lateCard.classList.toggle('tm-has-late', late > 0);
  }

  /* ---- gradient progress ring + synced % counter ---- */
  var prevPct = null;
  function ring(v, entering) {
    var k = q('.tx-kpis', v); if (!k) return;
    var all = 0, done = 0;
    try {
      if (typeof data !== 'undefined' && Array.isArray(data)) {
        var own = data.filter(function (x) { return x && !x.qpk; });
        all = own.length;
        done = own.filter(function (x) { return W.QEData && W.QEData.isDone ? W.QEData.isDone(x) : x.status === 'Done'; }).length;
      }
    } catch (e) { all = 0; }
    var el = q('.tm-ring', k);
    if (!all) { if (el) el.remove(); return; }
    var pct = Math.round(done / all * 100), R = 18.5, C = 2 * Math.PI * R, off = C * (1 - pct / 100);
    if (!el) { el = D.createElement('div'); el.className = 'tm-ring'; el.setAttribute('role', 'img'); k.appendChild(el); }
    var sig = pct + '|' + done + '|' + all;
    var changed = el.getAttribute('data-k') !== sig;
    if (changed) {
      el.setAttribute('data-k', sig);
      el.setAttribute('aria-label', 'งานใน Tracker เสร็จแล้ว ' + pct + ' เปอร์เซ็นต์ (' + done + ' จาก ' + all + ')');
      el.innerHTML =
        '<svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">' +
          '<defs><linearGradient id="tmRingGrad252" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#6366f1"/><stop offset="55%" stop-color="#8b5cf6"/><stop offset="100%" stop-color="#06b6d4"/>' +
          '</linearGradient></defs>' +
          '<circle cx="24" cy="24" r="' + R + '" class="tm-r0"/>' +
          '<circle cx="24" cy="24" r="' + R + '" class="tm-r1" stroke-dasharray="' + C.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '" style="--tm-c:' + C.toFixed(2) + '"/>' +
        '</svg>' +
        '<span><b>' + pct + '%</b>งานเสร็จแล้ว<small>' + done + ' / ' + all + ' · Tracker</small></span>';
    }
    var r1 = q('.tm-r1', el), b = q('span b', el);
    if (entering && motionOn()) {
      if (r1) {
        r1.style.transition = 'none';
        r1.style.strokeDashoffset = C.toFixed(2);
        rAF(function () {
          rAF(function () {
            if (!r1.isConnected) return;
            r1.style.transition = 'stroke-dashoffset .95s cubic-bezier(.16,1,.3,1) .18s';
            r1.style.strokeDashoffset = off.toFixed(2);
          });
        });
      }
      if (b) count(b, 0, pct, 900, '%', 180);
      prevPct = pct;
    } else if (changed && prevPct != null && prevPct !== pct && motionOn()) {
      var oldOff = C * (1 - prevPct / 100);
      if (r1) {
        r1.style.transition = 'none';
        r1.style.strokeDashoffset = oldOff.toFixed(2);
        r1.getBoundingClientRect();
        r1.style.transition = 'stroke-dashoffset .75s cubic-bezier(.16,1,.3,1)';
        r1.style.strokeDashoffset = off.toFixed(2);
      }
      if (b) count(b, prevPct, pct, 650, '%', 0);
      prevPct = pct;
    } else {
      if (r1 && (!motionOn() || changed)) { r1.style.transition = 'none'; r1.style.strokeDashoffset = off.toFixed(2); }
      prevPct = pct;
    }
  }

  /* ---- severity of "เลย N วัน" ---- */
  function severity(v) {
    /* v296: only the oldest one(s) of the main list are solid red (data-top) */
    var top = 0, days = function (d) { var m = /(\d+)/.exec(d.textContent || ''); return m ? +m[1] : 0; };
    qa('.tx-main .td-dt.late', v).forEach(function (d) { top = Math.max(top, days(d)); });
    qa('.td-dt.late', v).forEach(function (d) { var t = top > 0 && days(d) >= top ? '1' : '0'; if (d.getAttribute('data-top') !== t) d.setAttribute('data-top', t); });
    qa('.td-dt.late', v).forEach(function (d) {
      var m = /(\d+)/.exec(d.textContent || ''); if (!m) return;
      var n = +m[1], s = n > 30 ? '3' : n > 7 ? '2' : '1';
      if (d.getAttribute('data-sev') !== s) d.setAttribute('data-sev', s);
    });
  }

  /* ---- KPI counters ---- */
  var prev = {};
  function kpis(v, entering) {
    qa('.tx-k', v).forEach(function (k, idx) {
      var b = q('b', k); if (!b) return;
      var key = (k.className.match(/\b(late|today|soon|leave)\b/) || [''])[0];
      if (!key) return;
      var to = num(b.textContent);
      if (b.__tmAnim) return;
      if (to == null) return;
      if (entering) {
        prev[key] = to;
        count(b, 0, to, 680, '', 60 + idx * 45);
      } else if (prev[key] != null && prev[key] !== to) {
        var from = prev[key]; prev[key] = to;
        count(b, from, to, 520, '', 0);
      } else {
        prev[key] = to;
        b.setAttribute('data-tm-to', String(to));
      }
    });
  }

  /* ---- Bento entrance + 60fps numbers (runs once per view entry) ---- */
  var bnArmed = true, bnTimer = 0;
  function animateBento(v) {
    if (!bnArmed) return;
    var sec = q('.bn-sec', v);
    if (!sec || !q('.bn-c', sec)) return;
    bnArmed = false;
    if (!motionOn()) return;
    clearTimeout(bnTimer);
    sec.classList.remove('tm-bn-in');
    sec.getBoundingClientRect();
    sec.classList.add('tm-bn-in');
    qa('.bn-c', sec).forEach(function (card, idx) {
      var n = q('.bn-n', card); if (!n) return;
      var to = num(n.textContent);
      if (to != null && to > 0) count(n, 0, to, 720, '', 140 + idx * 55);
    });
    bnTimer = setTimeout(function () { sec.classList.remove('tm-bn-in'); }, 1550);
  }

  /* ---- delegated cursor spotlight (60fps, desktop pointer only) ---- */
  function bindSpotlight(v) {
    if (!v || v.getAttribute('data-tm-ptr')) return;
    v.setAttribute('data-tm-ptr', '1');
    var pending = 0, lastEv = null, lastCard = null;
    function flush() {
      pending = 0;
      if (!lastEv || !motionOn()) return;
      var card = lastEv.target && lastEv.target.closest ? lastEv.target.closest('.tx-k,.tm-ring,.bn-c,.tx-main') : null;
      if (lastCard && lastCard !== card) { lastCard.classList.remove('tm-hot'); lastCard = null; }
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (lastEv.clientX - r.left).toFixed(1) + 'px');
      card.style.setProperty('--my', (lastEv.clientY - r.top).toFixed(1) + 'px');
      if (!card.classList.contains('tm-hot')) card.classList.add('tm-hot');
      lastCard = card;
    }
    v.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' || !motionOn()) return;
      lastEv = e;
      if (!pending) pending = rAF(flush);
    }, { passive: true });
    v.addEventListener('pointerleave', function () {
      if (pending) { cAF(pending); pending = 0; }
      if (lastCard) { lastCard.classList.remove('tm-hot'); lastCard = null; }
    }, { passive: true });
  }

  /* ---- switch ---- */
  function sw(v) {
    if (!v) return;
    var bar = q('.tx-bar', v); if (!bar) return;
    var b = q('.tm-sw', bar), on = pref() !== 'off', forced = !!(mq && mq.matches);
    if (!b) {
      b = D.createElement('button'); b.type = 'button'; b.className = 'btn-g tm-sw';
      var menu = q('.tx-menu', bar); bar.insertBefore(b, menu || null);
      b.addEventListener('click', function () {
        var nextOn = pref() === 'off';
        try { localStorage.setItem(KEY, nextOn ? 'on' : 'off'); } catch (e) { /* ignore */ }
        applyMotion();
        sw(view());
        if (nextOn && motionOn()) {
          replay(view());
        } else {
          stopAllCounts();
          var cur = view();
          if (cur) {
            cur.classList.remove('tm-in');
            var sec = q('.bn-sec', cur); if (sec) sec.classList.remove('tm-bn-in');
          }
        }
      });
    }
    var active = on && !forced;
    var label = forced ? '✨ อนิเมชัน: ปิด (ตามเครื่อง)' : on ? '✨ อนิเมชัน: เปิด' : '✨ อนิเมชัน: ปิด';
    if (b.textContent !== label) {
      b.textContent = label;
      b.setAttribute('aria-pressed', String(active));
      b.title = forced ? 'เครื่องนี้ตั้งค่า "ลดการเคลื่อนไหว" ไว้' : 'เปิด/ปิดอนิเมชันของหน้านี้ (จำไว้เฉพาะเครื่องนี้)';
      b.disabled = forced;
    }
    b.classList.toggle('tm-sw-on', active);
  }

  /* ---- entrance coordinator ---- */
  var armed = true, inTimer = 0;
  function triggerEntrance(v) {
    armed = false; bnArmed = true; prev = {};
    clearTimeout(inTimer);
    if (motionOn()) {
      v.classList.remove('tm-in');
      v.getBoundingClientRect();
      v.classList.add('tm-in');
      inTimer = setTimeout(function () { v.classList.remove('tm-in'); }, 1700);
    }
    summary(v); ring(v, true); severity(v); sw(v); kpis(v, true); bindSpotlight(v); animateBento(v);
  }
  function replay(v) {
    if (!v || !shown(v)) return;
    stopAllCounts();
    triggerEntrance(v);
  }

  function run() {
    var v = view();
    if (!shown(v)) { armed = true; bnArmed = true; return; }
    if (armed && q('.tx-kpis', v)) { triggerEntrance(v); return; }
    summary(v); ring(v, false); severity(v); sw(v); bindSpotlight(v);
    if (!activeCounts.length) kpis(v, false);
    animateBento(v);
  }

  var tm = 0, viewObs = null, obsTarget = null, authObs = null, authTarget = null;
  function watchView(v) {
    if (v && obsTarget !== v) {
      if (viewObs) viewObs.disconnect();
      obsTarget = v;
      viewObs = new MutationObserver(onMut);
      viewObs.observe(v, { attributes: true, attributeFilter: ['style', 'hidden'] });
    }
    var a = D.getElementById('qe78Auth');
    if (a && authTarget !== a) {
      if (authObs) authObs.disconnect();
      authTarget = a;
      authObs = new MutationObserver(onMut);
      authObs.observe(a, { attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
    }
  }
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; try { run(); } catch (e) { /* ignore */ } }, 60); }
  function onMut() {
    var v = view();
    watchView(v);
    if (!shown(v)) { armed = true; bnArmed = true; return; }
    /* Immediate zero-flash trigger when Today view first mounts */
    if (armed && q('.tx-kpis', v)) { try { triggerEntrance(v); } catch (e) { /* ignore */ } return; }
    if (bnArmed && q('.bn-sec .bn-c', v)) { try { animateBento(v); } catch (e) { /* ignore */ } }
    sched();
  }

  function start() {
    new MutationObserver(onMut).observe(D.body, { childList: true, subtree: true });
    onMut();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
