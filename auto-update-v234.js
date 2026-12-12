/* auto-update-v234: a new version installs by itself - no "อัปเดตตอนนี้" button to press.
   The app's own banner (#qe98NetStatus.update, from bootstrap) keeps its hidden button; we press it as soon as it is safe:
   no form / dialog open and nobody typed in a field during the last 20 seconds. Unsaved items are kept in this browser
   and survive the reload (v230 / v233). One reload per 30 s at most. */
(function () {
  if (window.__qe234u) return; window.__qe234u = true;
  var D = document, typedAt = 0, WAIT = 'มีเวอร์ชันใหม่ — จะอัปเดตให้เองเมื่อพิมพ์หรือปิดฟอร์มเสร็จ';
  D.addEventListener('input', function () { typedAt = Date.now(); }, true);
  D.addEventListener('keydown', function () { typedAt = Date.now(); }, true);

  function shown(el) { return !!(el.offsetParent || el.getClientRects().length) && getComputedStyle(el).visibility !== 'hidden'; }
  function busy() {
    var a = D.activeElement;
    if (a && (/^(INPUT|TEXTAREA)$/.test(a.tagName) || a.isContentEditable) && Date.now() - typedAt < 20000) return true;
    if (Date.now() - typedAt < 5000) return true;
    var f = D.querySelectorAll('#mgF, #viewTracker.tk-form, .ov.on, dialog[open], [role="dialog"], [role="alertdialog"]'), i;
    for (i = 0; i < f.length; i++) {
      if (f[i].id === 'qe78Auth' || f[i].closest('#qe78Auth')) continue; /* login screen: updating before entering is fine */
      if (shown(f[i])) return true;
    }
    return false;
  }
  function tick() {
    var box = D.getElementById('qe98NetStatus');
    if (!box || box.hidden || !box.classList.contains('update')) return;
    var btn = box.querySelector('button'), txt = box.querySelector('span');
    if (txt && txt.textContent !== WAIT) txt.textContent = WAIT;
    if (!btn || busy()) return;
    try {
      if (Date.now() - (+sessionStorage.getItem('qe234_reload') || 0) < 30000) return;
      sessionStorage.setItem('qe234_reload', String(Date.now()));
    } catch (e) { /* ignore */ }
    if (txt) txt.textContent = 'กำลังอัปเดตเป็นเวอร์ชันใหม่…';
    btn.click();
  }
  setInterval(tick, 3000);
})();
