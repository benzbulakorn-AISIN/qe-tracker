/* autosave-default-v220: switch each editor's browser to the existing "อัตโนมัติ" save mode ONCE, so edits are not held back
   for a long time (long-held edits are what collide). The mode is stored per browser, so nobody can do it for another person.
   Safety: only admin / editor; only after the page has been open a while with NOTHING pending (switching would send pending edits);
   done a single time per browser (marker "ux_automode_v220") - if the user switches back, it is respected.
   Uses core's own API (window.SPDB.collab); no core / database changes. */
(function () {
  if (window.__qeAutoMode220) return; window.__qeAutoMode220 = true;
  var MARK = 'ux_automode_v220', NEED = 45000, STEP = 5000, since = 0, timer = 0;
  function done() { try { localStorage.setItem(MARK, '1'); } catch (e) { /* ignore */ } if (timer) clearInterval(timer); timer = 0; }
  function ready() {
    var c = window.SPDB && window.SPDB.collab, A = window.QEAuth;
    if (!c || !c.mode || !c.setMode || !c.dirty || !A || !A.role) return null;
    var r = A.role(); if (r !== 'admin' && r !== 'editor') return null;
    return c;
  }
  function tick() {
    var c = ready();
    if (!c || document.hidden || navigator.onLine === false) { since = 0; return; }
    if (c.mode() === 'auto') return done();
    if (c.refresh) c.refresh();
    var d = c.dirty();
    if (d && d.n) { since = 0; return; } /* something is waiting to be saved: leave the mode alone */
    if (!since) { since = Date.now(); return; }
    if (Date.now() - since < NEED) return;
    c.setMode('auto'); done();
    if (typeof window.toast === 'function') window.toast('⚡ ตั้งเป็นบันทึกอัตโนมัติแล้ว — แก้แล้วขึ้น Cloud ทันที (เปลี่ยนกลับได้ที่การ์ดชื่อ)');
  }
  var seen = false; try { seen = localStorage.getItem(MARK) === '1'; } catch (e) { return; }
  if (!seen) timer = setInterval(function () { try { tick(); } catch (e) { since = 0; } }, STEP);
})();
