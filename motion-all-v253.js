/* motion-all-v253: Extends the v252 "วันนี้" 60fps Control-Room concept across every other view and Dashboard.
   Add-on only (no core change, nothing written to Cloud).
   Views: #viewMyWork · #viewMeet · #viewSheet · #viewTracker · #viewMainJobs · #viewMission · #viewHoshin · #qeDash
   - Zero-flash spring entrance (.ma-in) when switching views or sub-tabs (never triggers while #qe78Auth is open)
   - True 60fps requestAnimationFrame KPI number count-up (with hidden-tab fallback + tabular-nums)
   - Delegated desktop-only cursor spotlight (.ma-hot, --mx/--my, rAF-throttled) without subtree attribute observers
   - Respects html.tm-off ("✨ อนิเมชัน" switch, ux_motion) and prefers-reduced-motion
   Rollback: remove the <script src="motion-all-v253.js"> line from index.html. */
(function () {
  'use strict';
  if (window.__qeMotionAll253) return;
  window.__qeMotionAll253 = true;

  var D = document, W = window, root = D.documentElement;
  var mq = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var rAF = W.requestAnimationFrame ? W.requestAnimationFrame.bind(W) : function (fn) { return setTimeout(function () { fn(Date.now()); }, 16); };
  var cAF = W.cancelAnimationFrame ? W.cancelAnimationFrame.bind(W) : clearTimeout;

  function motionOn() { return !root.classList.contains('tm-off') && !(mq && mq.matches); }
  function q(s, r) { return (r || D).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function easeOutQuart(p) { return 1 - Math.pow(1 - p, 4); }

  function authOpen() {
    var a = D.getElementById('qe78Auth');
    if (!a || !a.getClientRects().length) return false;
    var cs = getComputedStyle(a);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0';
  }
  function isVisible(el) {
    if (!el || !el.isConnected || authOpen()) return false;
    if (el.id === 'qeDash') return el.classList.contains('open');
    return el.style.display !== 'none' && el.getClientRects().length > 0;
  }

  /* ---- 60fps counter (integers, percentages, decimals; skips dates/ratios/text) ---- */
  var active = [];
  function parseNum(txt) {
    var s = String(txt || '').trim();
    var m = /^(\d+(?:\.\d+)?)(%?)$/.exec(s);
    if (!m) return null;
    var dec = m[1].indexOf('.') >= 0 ? m[1].split('.')[1].length : 0;
    return { val: parseFloat(m[1]), dec: dec, suf: m[2] || '', raw: s };
  }
  function fmtNum(v, dec, suf) { return (dec ? v.toFixed(dec) : String(Math.round(v))) + suf; }
  function stopCount(el, snap) {
    if (!el || !el.__maAnim) return;
    var a = el.__maAnim;
    cAF(a.raf); clearTimeout(a.fb);
    el.__maAnim = null;
    var i = active.indexOf(el); if (i >= 0) active.splice(i, 1);
    if (snap && el.isConnected && el.textContent !== a.raw) el.textContent = a.raw;
  }
  function stopAll() { while (active.length) stopCount(active[0], true); }
  function countEl(el, delay) {
    if (!el || !motionOn() || el.__maAnim) return;
    if (el.children && el.children.length) return;
    var p = parseNum(el.textContent);
    if (!p || p.val <= 0) return;
    var ms = p.val > 50 ? 680 : 540, d0 = delay || 0, t0 = 0;
    var st = { raf: 0, fb: 0, raw: p.raw };
    el.__maAnim = st;
    active.push(el);
    el.textContent = fmtNum(0, p.dec, p.suf);
    function finish() { if (el.__maAnim === st) stopCount(el, true); }
    function step(now) {
      if (el.__maAnim !== st || !el.isConnected) { stopCount(el, false); return; }
      if (!t0) t0 = now + d0;
      if (now < t0) { st.raf = rAF(step); return; }
      var t = Math.min(1, (now - t0) / ms);
      var cur = t >= 1 ? p.val : p.val * easeOutQuart(t);
      var txt = t >= 1 ? p.raw : fmtNum(cur, p.dec, p.suf);
      if (el.textContent !== txt) el.textContent = txt;
      if (t < 1) st.raf = rAF(step);
      else finish();
    }
    st.raf = rAF(step);
    st.fb = setTimeout(finish, d0 + ms + 180);
  }

  /* ---- view registry ---- */
  var VIEWS = {
    viewMyWork: {
      spot: '.mw-card,.mw-kpi',
      nums: '.mw-kpi b'
    },
    viewMeet: {
      spot: '.mg-tl,.mg-list',
      nums: ''
    },
    viewSheet: {
      spot: '.sh-owner-tab',
      nums: ''
    },
    viewTracker: {
      spot: '.tk-fb',
      nums: ''
    },
    viewMainJobs: {
      spot: '.m179-card,.ic-k,.ic-card',
      nums: '.m179-donut b,.ic-k b',
      subBtn: '[data-mj-tab],.ic-tab'
    },
    viewMission: {
      spot: '.ms-hero,.ms-kpi,.ms-card,.ms-ovc,.ot-card,.ot-hero,.lv-hero,.lv-pc',
      nums: '.ms-kpi b,.ms-bigp,.ot-sum b,.lv-big',
      subBtn: '.ms-views button,.ot-nav button,.ms-years button'
    },
    viewHoshin: {
      spot: '.ms-hero,.ms-kpi,.hs-card,.hs-tile,.ov-card,.hs-fc>*',
      nums: '.ms-kpi b,.ms-bigp,.hs-tile b,.ov-n',
      subBtn: '.ms-views button,.ot-nav button,.ms-years button,.ov-mode button'
    },
    qeDash: {
      spot: '.qd-kpi,.qd-module',
      nums: '#qdKpis .qd-kpi b'
    }
  };
  var IDS = Object.keys(VIEWS);
  var state = {};

  function bindSpotlight(el, sel) {
    if (!el || !sel || el.getAttribute('data-ma-ptr')) return;
    el.setAttribute('data-ma-ptr', '1');
    var pending = 0, lastEv = null, lastCard = null;
    function flush() {
      pending = 0;
      if (!lastEv || !motionOn()) return;
      var card = lastEv.target && lastEv.target.closest ? lastEv.target.closest(sel) : null;
      if (card && !el.contains(card)) card = null;
      if (lastCard && lastCard !== card) { lastCard.classList.remove('ma-hot'); lastCard = null; }
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (lastEv.clientX - r.left).toFixed(1) + 'px');
      card.style.setProperty('--my', (lastEv.clientY - r.top).toFixed(1) + 'px');
      if (!card.classList.contains('ma-hot')) card.classList.add('ma-hot');
      lastCard = card;
    }
    el.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' || !motionOn()) return;
      lastEv = e;
      if (!pending) pending = rAF(flush);
    }, { passive: true });
    el.addEventListener('pointerleave', function () {
      if (pending) { cAF(pending); pending = 0; }
      if (lastCard) { lastCard.classList.remove('ma-hot'); lastCard = null; }
    }, { passive: true });
  }

  function triggerView(id, el) {
    var cfg = VIEWS[id], st = state[id] || (state[id] = { armed: true, hadContent: false, timer: 0 });
    st.armed = false;
    st.hadContent = el.children.length > 0;
    if (!motionOn()) return;
    clearTimeout(st.timer);
    el.classList.remove('ma-in');
    el.getBoundingClientRect();
    el.classList.add('ma-in');
    if (cfg.nums) {
      qa(cfg.nums, el).slice(0, 14).forEach(function (n, idx) {
        if (n.getClientRects().length) countEl(n, 70 + idx * 45);
      });
    }
    st.timer = setTimeout(function () { el.classList.remove('ma-in'); }, 1450);
  }

  /* ---- per-view attribute observers (zero subtree overhead) ---- */
  var obsMap = {}, authObs = null, authTarget = null;
  function watch(id, el) {
    if (!el || obsMap[id] === el) return;
    obsMap[id] = el;
    var filter = id === 'qeDash' ? ['class'] : ['style', 'hidden'];
    new MutationObserver(function () { checkOne(id); }).observe(el, { attributes: true, attributeFilter: filter });
    bindSpotlight(el, VIEWS[id].spot);
  }
  function watchAuth() {
    var a = D.getElementById('qe78Auth');
    if (!a || authTarget === a) return;
    authTarget = a;
    if (authObs) authObs.disconnect();
    authObs = new MutationObserver(checkAll);
    authObs.observe(a, { attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
  }

  function checkOne(id) {
    var el = D.getElementById(id);
    if (!el) return;
    watch(id, el);
    var st = state[id] || (state[id] = { armed: true, hadContent: false, timer: 0 });
    if (!isVisible(el)) {
      st.armed = true;
      return;
    }
    var hasContent = el.children.length > 0;
    if (!hasContent) return;
    if (st.armed || !st.hadContent) {
      triggerView(id, el);
    }
  }
  function checkAll() {
    watchAuth();
    IDS.forEach(checkOne);
  }

  /* Re-trigger clean entrance on sub-tab switches inside Main QE Jobs / 7 Mission / Hoshin */
  D.addEventListener('click', function (e) {
    if (!motionOn()) return;
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    IDS.forEach(function (id) {
      var cfg = VIEWS[id];
      if (!cfg.subBtn) return;
      var el = D.getElementById(id);
      if (!el || !isVisible(el) || !el.contains(t)) return;
      if (!t.closest(cfg.subBtn)) return;
      setTimeout(function () {
        if (isVisible(el) && el.children.length) triggerView(id, el);
      }, 45);
    });
  }, true);

  /* Clean stop when user toggles the global "✨ อนิเมชัน" switch off */
  new MutationObserver(function () {
    if (!motionOn()) {
      stopAll();
      IDS.forEach(function (id) {
        var el = D.getElementById(id);
        if (el) el.classList.remove('ma-in');
      });
    }
  }).observe(root, { attributes: true, attributeFilter: ['class'] });

  var tm = 0;
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; try { checkAll(); } catch (e) { /* ignore */ } }, 50); }
  function start() {
    new MutationObserver(sched).observe(D.body, { childList: true, subtree: true });
    checkAll();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
