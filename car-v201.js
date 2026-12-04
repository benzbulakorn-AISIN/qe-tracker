/*! QE Elec. Daily Job Tracker — car-v201.js (5-Dec-2026) — replaces car-v200.js
 *  v201: the car is now called "QE Navi" (was น้องดุ๊กดิ๊ก / รถ QE). The name is applied the moment the core
 *  redraws the greeting bubble (MutationObserver), so the old name no longer flashes.
 *  v200: the car stays on a "road" along the top edge (no free dragging around the page). It parks to the left
 *  of the round buttons at the top-right. After "✓ เสร็จ" it drives right → left, disappears under the blue
 *  sidebar, then comes back in from the right edge and parks again.
 *  (v199 header)
 *  The floating mascot (น้องดุ๊กดิ๊ก, #qe89Mascot) becomes a side-view cut-away concept car with the
 *  company logo under it (aisin-logo-v199.png).
 *  - Roof gauge: green = no urgent work · orange = due today / within 3 days · red = overdue
 *    (same numbers as "☀️ วันนี้": window.__TODAY.text()). Red also blinks the hazard lights.
 *  - After a "✓ เสร็จ" button is pressed, the car drives forward a little with spinning wheels.
 *  - Hover shows the counts. Drag / hide (×) / restore / greeting keep working (core code untouched):
 *    only the picture inside the existing buttons is replaced.
 *  - prefers-reduced-motion: no blinking, no driving.
 *  No change to core-v125.min.js, data, storage keys, Supabase or the AI.
 *  Roll back: remove the <script> line of this file (and the CSS section v199) in index.html.
 */
(function () {
  'use strict';
  if (window.__qeCar199) return;
  window.__qeCar199 = true; // same guard: v201 replaces v200/v199 (never both)

  var NAME = 'QE Navi', OLD = /น้องดุ๊กดิ๊ก|รถ QE/g;
  var LOGO = 'aisin-logo-v199.png';
  function spokes() {
    var s = '';
    for (var a = 0; a < 360; a += 36) s += '<line x1="0" y1="-7" x2="0" y2="-22" stroke="#64748b" stroke-width="3" transform="rotate(' + a + ')"/>';
    return s;
  }
  function wheel(x) {
    return '<g transform="translate(' + x + ',206)"><circle r="34" fill="#111827"/><circle r="24" fill="#e2e8f0"/>' +
      '<g class="qc-spin">' + spokes() + '</g><circle r="7" fill="#475569"/><circle r="3" fill="#e2e8f0"/></g>';
  }
  var CAR =
    '<svg class="qc-svg" viewBox="105 42 475 200" aria-hidden="true" focusable="false" data-qc="1">' +
    '<rect x="175" y="184" width="320" height="9" rx="3" fill="#94a3b8"/>' +
    '<rect x="132" y="148" width="62" height="36" rx="5" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>' +
    '<rect x="140" y="155" width="14" height="11" fill="#94a3b8"/><rect x="160" y="155" width="14" height="11" fill="#94a3b8"/>' +
    '<rect x="180" y="155" width="8" height="22" fill="#64748b"/><circle cx="150" cy="176" r="5" fill="#64748b"/>' +
    '<rect x="505" y="150" width="44" height="32" rx="5" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>' +
    '<rect x="512" y="157" width="30" height="8" fill="#94a3b8"/>' +
    '<line x1="248" y1="132" x2="272" y2="190" stroke="#334155" stroke-width="5" stroke-linecap="round"/>' +
    '<line x1="372" y1="88" x2="372" y2="190" stroke="#334155" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="290" cy="146" r="10" fill="none" stroke="#475569" stroke-width="3"/>' +
    '<line x1="290" y1="156" x2="300" y2="182" stroke="#475569" stroke-width="2.5"/>' +
    '<path d="M318 184 L322 132 Q325 118 338 121 L342 184 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>' +
    '<path d="M342 170 L372 170" stroke="#64748b" stroke-width="4"/>' +
    '<path d="M418 184 L422 134 Q425 120 438 123 L442 184 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>' +
    '<path d="M442 170 L470 170" stroke="#64748b" stroke-width="4"/>' +
    wheel(195) + wheel(488) +
    '<path d="M118 190 Q124 152 205 140 Q300 70 432 84 Q530 94 566 160 L568 192" fill="none" stroke="#1e40af" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M215 140 Q320 86 446 100" fill="none" stroke="#1e3a8a" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M152 196 A43 43 0 0 1 238 196" fill="none" stroke="#1e40af" stroke-width="8" stroke-linecap="round"/>' +
    '<path d="M445 196 A43 43 0 0 1 531 196" fill="none" stroke="#1e40af" stroke-width="8" stroke-linecap="round"/>' +
    '<line x1="246" y1="200" x2="437" y2="200" stroke="#1e40af" stroke-width="12" stroke-linecap="round"/>' +
    '<path d="M118 190 L116 204 L150 206" fill="none" stroke="#1e40af" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M568 192 L568 204 L534 204" fill="none" stroke="#1e40af" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<line x1="124" y1="164" x2="142" y2="158" stroke="#bfdbfe" stroke-width="4" stroke-linecap="round"/>' +
    '<circle class="qc-haz" cx="126" cy="176" r="7" fill="#f59e0b"/><circle class="qc-haz" cx="563" cy="150" r="7" fill="#f59e0b"/>' +
    '<line x1="320" y1="70" x2="320" y2="88" stroke="#1e3a8a" stroke-width="3"/>' +
    '<path d="M300 70 A20 20 0 0 1 310 52.7" fill="none" stroke="#16a34a" stroke-width="7"/>' +
    '<path d="M310 52.7 A20 20 0 0 1 330 52.7" fill="none" stroke="#f59e0b" stroke-width="7"/>' +
    '<path d="M330 52.7 A20 20 0 0 1 340 70" fill="none" stroke="#dc2626" stroke-width="7"/>' +
    '<line class="qc-needle" x1="320" y1="70" x2="320" y2="54" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>' +
    '<circle cx="320" cy="70" r="4" fill="#0f172a"/>' +
    '</svg>';
  // small icon for the round "show" button (top-right): side-view car outline, 24×24
  var MINI = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" data-qc="1">' +
    '<path d="M2.5 15.5 Q3 12.4 6.2 11.8 L9.4 8.6 Q14 7.2 17.6 9.4 L20.4 12 Q21.6 12.6 21.6 15.5" fill="none" stroke="#93c5fd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M2.5 15.5 H5 M10.2 15.5 H14 M19.2 15.5 H21.6" stroke="#93c5fd" stroke-width="2" stroke-linecap="round"/>' +
    '<circle cx="7.6" cy="15.8" r="2.4" fill="#e2e8f0" stroke="#111827" stroke-width="1.6"/>' +
    '<circle cx="16.6" cy="15.8" r="2.4" fill="#e2e8f0" stroke="#111827" stroke-width="1.6"/></svg>';

  var state = { late: 0, today: 0, soon: 0, lvl: 'ok' };
  function readCounts() {
    var t = '';
    try { t = window.__TODAY && typeof window.__TODAY.text === 'function' ? String(window.__TODAY.text() || '') : ''; } catch (_) { t = ''; }
    var head = t.split('\n').slice(0, 3).join(' ');
    function num(re) { var m = re.exec(head); return m ? +m[1] : 0; }
    state.late = num(/เลยกำหนด\s*(\d+)/);
    state.today = num(/ครบวันนี้\s*(\d+)/);
    state.soon = num(/ภายใน\s*3\s*วัน\s*(\d+)/);
    state.lvl = state.late > 0 ? 'late' : (state.today + state.soon > 0 ? 'warn' : 'ok');
    state.ok = !!t;
  }
  var ANG = { ok: -60, warn: 0, late: 60 };
  function label() {
    if (!state.ok) return NAME;
    return NAME + ' · 🔴 เลยกำหนด ' + state.late + ' · 🟠 ครบวันนี้ ' + state.today + ' · 🟡 ภายใน 3 วัน ' + state.soon;
  }

  function paint(btn, mini) {
    if (!btn) return;
    if (mini) {                                   // round "show" button: swap only its small icon
      var ic = btn.querySelector('.fx-ic');
      if (ic && !ic.querySelector('[data-qc]')) ic.innerHTML = MINI;
      btn.classList.add('qc-rbtn');
      return;
    }
    var svg = btn.querySelector('svg');
    if (!svg || !svg.getAttribute('data-qc')) {
      btn.innerHTML = CAR + '<img class="qc-logo" src="' + LOGO + '" alt="" decoding="async">';
      btn.classList.add('qc-btn');
    }
    var n = btn.querySelector('.qc-needle');
    if (n) n.setAttribute('transform', 'rotate(' + ANG[state.lvl] + ' 320 70)');
    btn.classList.toggle('qc-late', state.lvl === 'late');
  }
  /* swap the old name in every text node / title of the mascot (only touches nodes that still hold the old name) */
  function rename(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) if (OLD.test(n.nodeValue)) { OLD.lastIndex = 0; list.push(n); } else OLD.lastIndex = 0;
    list.forEach(function (t) { t.nodeValue = t.nodeValue.replace(OLD, NAME); });
    ['title', 'aria-label'].forEach(function (a) {
      if (root.nodeType === 1 && OLD.test(root.getAttribute(a) || '')) root.setAttribute(a, root.getAttribute(a).replace(OLD, NAME));
      OLD.lastIndex = 0;
    });
  }
  var watched = [];
  function watch(el) {
    if (!el || watched.indexOf(el) > -1 || !window.MutationObserver) return;
    watched.push(el);
    new MutationObserver(function () { rename(el); }).observe(el, { childList: true, subtree: true, characterData: true });
  }
  function update() {
    readCounts();
    var box = document.getElementById('qe89Mascot');
    var btn = box && box.querySelector('.qe89-mascot-btn');
    if (btn) {
      paint(btn, false);
      box.classList.add('qc-on');
      btn.title = label() + ' · ลากเพื่อย้าย';
      btn.setAttribute('aria-label', label() + ' — กดเพื่อทักทาย หรือลากเพื่อย้ายตำแหน่ง');
      rename(box); watch(box);
    }
    var r = document.getElementById('qe89MascotRestore');
    if (r) { paint(r, true); r.title = 'แสดง ' + NAME; r.setAttribute('aria-label', 'แสดง ' + NAME); watch(r); }
  }

  /* ---------- the road: park at the top-right, left of the round buttons ---------- */
  function park() {
    var box = document.getElementById('qe89Mascot'); if (!box || !box.classList.contains('qc-on')) return;
    var right = window.innerWidth - 8;
    ['qe89MascotRestore', 'qeAiFab', 'qeChatHubFab'].forEach(function (id) {
      var e = document.getElementById(id); if (!e || e.hidden) return;
      var r = e.getBoundingClientRect(); if (r.width && r.top < 80 && r.left < right) right = r.left;
    });
    var btn = box.querySelector('.qe89-mascot-btn'), w = btn ? btn.getBoundingClientRect().width || 104 : 104;
    box.style.setProperty('--qc-x', Math.max(0, Math.round(right - 12 - w)) + 'px');
  }

  /* ---------- drive after "✓ เสร็จ": right → left, under the sidebar, back in from the right edge ---------- */
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (_) {}
  var anim = null;
  function drive() {
    var box = document.getElementById('qe89Mascot');
    if (reduce || !box || box.hidden || anim || typeof box.animate !== 'function') return;
    park();
    var r = box.querySelector('.qe89-mascot-btn').getBoundingClientRect();
    var sb = document.getElementById('qe105Sb'), sbR = 0;
    if (sb) { var q = sb.getBoundingClientRect(); if (q.right > 0 && q.width) sbR = q.right; }
    var d1 = Math.round(r.right - sbR + 6);                 // until fully under the sidebar (or off the left edge)
    var d2 = Math.round(window.innerWidth - r.left + 6);    // start just outside the right edge
    var v = 420, t1 = d1 / v, t2 = d2 / v, total = t1 + t2, cut = t1 / total;
    box.classList.add('qc-driving');
    anim = box.animate([
      { translate: '0px 0px', offset: 0 },
      { translate: (-d1) + 'px 0px', offset: cut },
      { translate: d2 + 'px 0px', offset: Math.min(0.999, cut + 0.0005) },
      { translate: '0px 0px', offset: 1, easing: 'ease-out' }
    ], { duration: Math.round(total * 1000), easing: 'linear' });
    anim.onfinish = anim.oncancel = function () { anim = null; box.classList.remove('qc-driving'); update(); };
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('button');
    if (!b) return;
    if (b.matches('[data-td="done"],[data-mwx-done]') || /^\s*✓\s*เสร็จ/.test(b.textContent || '')) setTimeout(drive, 400);
  }, true);

  function start() {
    update(); park();
    setInterval(function () { update(); park(); }, 4000);
    window.addEventListener('resize', park);
    document.addEventListener('pointerup', function () { setTimeout(park, 0); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.addEventListener('load', update);
})();
