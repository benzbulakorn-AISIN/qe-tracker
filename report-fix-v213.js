/* report-fix-v213: Executive report dialog (#xrMod).
   1) Clicking the dark backdrop closes the dialog immediately in core. If you drag-select text in a field and release the mouse outside
      the box, that "click" lands on the backdrop and closes it (To / CC typed but not saved are lost). We ignore a backdrop click when the
      press did not start on the backdrop.
   2) If To / CC / Test-To were edited since the dialog was opened, a backdrop click does not close it either (a hint says to use ✕ / Esc).
   No data / storage / Supabase changes; executive-report-v98.min.js untouched. */
(function () {
  if (window.__qeReport213) return; window.__qeReport213 = true;
  var D = document, downOnBackdrop = false, dirty = false, wasOpen = false;
  function mod() { return D.getElementById('xrMod'); }
  function open() { var m = mod(); return !!m && !m.hidden; }
  function track() { var o = open(); if (o && !wasOpen) dirty = false; wasOpen = o; }
  D.addEventListener('mousedown', function (e) { track(); downOnBackdrop = open() && e.target === mod(); }, true);
  D.addEventListener('input', function (e) {
    track(); var t = e.target;
    if (open() && t && /^xr(To|Cc|TestTo)$/.test(t.id || '')) dirty = true;
  }, true);
  D.addEventListener('click', function (e) {
    track(); var m = mod();
    if (!m || m.hidden || e.target !== m) return;
    if (!downOnBackdrop) { e.stopPropagation(); return; }
    if (dirty) {
      e.stopPropagation();
      try { if (typeof window.toast === 'function') window.toast('มี To / CC ที่ยังไม่ได้บันทึก — กด ✕ หรือ Esc เพื่อปิด', true); } catch (er) { /* ignore */ }
    }
  }, true);
})();
