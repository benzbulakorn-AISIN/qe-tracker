/* search-fix-v209: Ctrl+K palette can find the meeting page ("ประชุม").
   Cause: core-v125 hides the #tabG button (display:none) and builds the "ไปที่แท็บ" list
   from visible tab buttons only, so the meeting page was unreachable by search.
   Fix: when core shows its empty state ("ไม่พบ ...") and the query is a meeting keyword,
   add one result row that clicks the hidden #tabG (same handler the app already uses).
   Keyboard: Enter on the row, mouse click. Arrow keys keep working (core toggles .on by data-i).
   No data / storage / Supabase changes; core-v125.min.js untouched. */
(function () {
  if (window.__qeSearch209) return; window.__qeSearch209 = true;
  var D = document, pal = null, listObs = null;
  var RX = /ประชุม|meeting|mtg/i;
  function tabG() { return D.getElementById('tabG'); }
  function rowEl() { var l = D.getElementById('nvPl'); return l ? l.querySelector('.qe209-row') : null; }
  function openMeeting() {
    var b = tabG(); if (!b) return;
    D.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    setTimeout(function () { try { b.click(); } catch (e) { /* ignore */ } }, 60);
  }
  function sync() {
    if (!pal) return;
    var q = D.getElementById('nvPq'), l = D.getElementById('nvPl'); if (!q || !l) return;
    var empty = l.querySelector('.nv-pe'), mine = l.querySelector('.qe209-row');
    var want = !!tabG() && RX.test(String(q.value || ''));
    if (empty && want && !mine) {
      l.innerHTML = '<div class="nv-pg">ไปที่แท็บ</div>' +
        '<div class="nv-pr on qe209-row" role="option" data-i="0" aria-selected="true"><span class="p-ic">🗓️</span>' +
        '<div><b>ประชุม</b><small>ลงว่าใครเข้าประชุมไหน และสร้างข้อความ Schedule ไว้วางใน Teams</small></div></div>';
    }
  }
  function setup(ov) {
    pal = ov;
    var q = D.getElementById('nvPq'), l = D.getElementById('nvPl');
    ov.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && rowEl()) { e.preventDefault(); e.stopImmediatePropagation(); openMeeting(); }
    }, true);
    ov.addEventListener('click', function (e) {
      var r = e.target.closest ? e.target.closest('.qe209-row') : null;
      if (r) { e.stopPropagation(); openMeeting(); }
    }, true);
    if (listObs) listObs.disconnect();
    if (l) { listObs = new MutationObserver(sync); listObs.observe(l, { childList: true }); }
    if (q) q.addEventListener('input', function () { setTimeout(sync, 0); });
    sync();
  }
  function teardown() { pal = null; if (listObs) { listObs.disconnect(); listObs = null; } }
  function check() {
    var ov = D.querySelector('body > .nv-ov.pal');
    if (ov && ov !== pal) setup(ov);
    else if (!ov && pal) teardown();
  }
  function start() { check(); new MutationObserver(check).observe(D.body, { childList: true }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
