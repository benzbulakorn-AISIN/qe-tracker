/* a11y-v205: forms & dialogs.
   1) .ov dialogs and the Tracker add/edit form (#f) get role="dialog" + aria-modal
      ONLY while open (a role set by older scripts is kept), so the existing global
      Tab trap (core) keeps focus inside them.
      Focus moves into a dialog when it opens and returns to the opener when it closes.
   2) "🧹 ล้าง" asks before clearing a form that has typed text or is in edit mode.
   3) Edit dialog subtitle (#qe134Sub) gets a title with its text.
   No data / storage / Supabase changes. */
(function () {
  if (window.__qeA11y205) return; window.__qeA11y205 = true;
  var D = document, uid = 0;
  var FOC = 'button:not([disabled]),[href],input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  function shown(e) { if (!e) return false; var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; }
  function label(box) {
    if (box.getAttribute('aria-labelledby') || box.getAttribute('aria-label')) return;
    var h = box.querySelector('h1,h2,h3,h4,.mtitle,.ttl');
    if (h && (h.textContent || '').trim()) { if (!h.id) h.id = 'qe205h' + (++uid); box.setAttribute('aria-labelledby', h.id); }
  }
  function focusIn(box, first) {
    setTimeout(function () {
      if (!shown(box) || box.contains(D.activeElement)) return;
      var t = (first && D.getElementById(first)) || [].slice.call(box.querySelectorAll(FOC)).filter(shown)[0];
      if (t) try { t.focus({ preventScroll: true }); } catch (_) {}
    }, 120);
  }
  function setOpen(box, open, first) {
    var was = box.getAttribute('data-qe205') === '1';
    if (open && !was) {
      box.__qe205From = D.activeElement;
      box.__qe205Had = box.hasAttribute('role');
      if (!box.__qe205Had) { box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); }
      box.setAttribute('data-qe205', '1');
      label(box); focusIn(box, first);
    } else if (!open && was) {
      if (!box.__qe205Had) { box.removeAttribute('role'); box.removeAttribute('aria-modal'); }
      box.removeAttribute('data-qe205');
      var from = box.__qe205From; box.__qe205From = null;
      setTimeout(function () {
        var a = D.activeElement;
        if ((!a || a === D.body || !shown(a)) && from && from.isConnected && shown(from)) try { from.focus({ preventScroll: true }); } catch (_) {}
      }, 60);
    }
  }
  /* .ov overlays: open = class "on" */
  function syncOv(ov) { var m = ov.querySelector(':scope > .mod') || ov; setOpen(m, ov.classList.contains('on') && shown(ov)); }
  /* Tracker form: open while #viewTracker has class tk-form */
  function syncForm() {
    var f = D.getElementById('f'), v = D.getElementById('viewTracker'); if (!f || !v) return;
    var open = v.classList.contains('tk-form') && shown(f);
    var edit = /แก้ไข/.test((D.getElementById('submitBtn') || {}).textContent || '');
    setOpen(f, open, edit ? 'issue' : null);
  }
  function syncAll() { [].forEach.call(D.querySelectorAll('.ov'), syncOv); syncForm(); }
  /* 2) confirm before clearing typed text */
  function hasText() {
    var ids = ['issue', 'cm', 'qeHelper', 'qeBlocker', 'qiCust', 'qiModel', 'qiRemark'];
    for (var i = 0; i < ids.length; i++) { var e = D.getElementById(ids[i]); if (e && String(e.value || '').trim()) return true; }
    return /แก้ไข/.test((D.getElementById('submitBtn') || {}).textContent || '');
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest && ev.target.closest('#formClearBtn');
    if (!b || !hasText()) return;
    if (!window.confirm('ล้างข้อมูลที่พิมพ์ในฟอร์มทั้งหมด?\nข้อมูลที่ยังไม่บันทึกจะหายไป')) { ev.preventDefault(); ev.stopImmediatePropagation(); }
  }, true);
  /* 3) subtitle title */
  function syncSub() { var s = D.getElementById('qe134Sub'); if (s) { var t = (s.textContent || '').trim(); if (t && s.title !== t) s.title = t; } }
  var pend = false;
  function later() { if (pend) return; pend = true; requestAnimationFrame(function () { pend = false; syncAll(); syncSub(); }); }
  function start() {
    syncAll(); syncSub();
    new MutationObserver(later).observe(D.body, { subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'style'], childList: true, characterData: true });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
