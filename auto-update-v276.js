/* auto-update-v276: a new version installs by itself, and the page reloads by itself only ONCE per version (from v234).
   Before: when the new version could not take over (slow computer, several tabs), v234 and sync-guard each reloaded the page
   again and again. Now both use this file, and one mark per tab: sessionStorage "qe276_reload" (list of versions).
   - Safe moment only: no form / dialog open and nobody typed during the last 20 seconds (same rule as v234).
     Unsaved items are kept in this browser and survive the reload (v230 / v233).
   - If the new version is still not in place after that one reload: no more reloads; the app's own banner
     (#qe98NetStatus.update, from bootstrap) shows its button and the page can be used as normal.
   - Another tab did the update: this tab also reloads once, instead of showing an old banner for ever. */
(function () {
  if (window.__qeUpdate276 || window.__qe234u) return;
  var D = document, SW = navigator.serviceWorker, KEY = 'qe276_reload', TAKE = 4000, QUIET = 30000;
  var typedAt = 0, opened = Date.now(), reg = null, had = !!(SW && SW.controller), changed = false;
  var askedAt = 0, force = false, going = false, running = false;
  var WAIT = 'มีเวอร์ชันใหม่ — จะอัปเดตให้เองเมื่อพิมพ์หรือปิดฟอร์มเสร็จ',
    GO = 'กำลังอัปเดตเป็นเวอร์ชันใหม่…',
    STUCK = 'อัปเดตเวอร์ชันใหม่ยังไม่สมบูรณ์ ใช้งานต่อได้ตามปกติ';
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

  /* ---------- the mark: which versions this tab has already reloaded for ---------- */
  function list() { try { var a = JSON.parse(sessionStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function done(v) { return list().indexOf(v) >= 0; }
  function mark(v) { /* false = this browser cannot remember it, so the page must not reload by itself */
    try { sessionStorage.setItem(KEY, JSON.stringify(list().concat(v).slice(-20))); return done(v); } catch (e) { return false; }
  }
  /* newest version on this device = highest number in the cache names of the service worker */
  async function newest() {
    var m = 0;
    try {
      (await caches.keys()).forEach(function (n) { var r = /^qe-elec-tracker-v(\d+)-shell-(\d+)$/.exec(n); if (r) m = Math.max(m, r[1] * 1000 + (+r[2])); });
    } catch (e) { /* unknown version: counts as one */ }
    return String(m);
  }

  /* ---------- the app's own banner ---------- */
  function banner(text, button) {
    var box = D.getElementById('qe98NetStatus');
    if (!box || !box.classList.contains('update')) return;
    if (box.hidden !== !text) box.hidden = !text;
    if (!text) return;
    var t = box.querySelector('span'), b = box.querySelector('button');
    if (t && t.textContent !== text) t.textContent = text;
    if (!b) return;
    if (button && !b.dataset.qe276) { /* ui-system hides this button; show it only when it is needed */
      b.dataset.qe276 = '1'; b.style.setProperty('display', 'inline-block', 'important'); b.style.whiteSpace = 'nowrap'; b.style.flex = '0 0 auto';
      b.addEventListener('click', function () { b.disabled = true; b.textContent = 'กำลังอัปเดต…'; });
    }
  }

  function ask() { try { if (reg && reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' }); } catch (e) { /* ignore */ } askedAt = Date.now(); }

  async function step() {
    if (going) return;
    if (!reg) { try { reg = await SW.getRegistration(); } catch (e) { /* ignore */ } }
    var waiting = !!(reg && reg.waiting);
    if (!waiting && !changed) { banner(''); return; }
    var v = await newest();
    if (done(v)) {                                             /* this tab already runs the new files */
      if (!waiting) { changed = false; banner(''); return; }
      if (!askedAt) ask();                                     /* let it take over quietly, without a reload */
      if (Date.now() - opened < QUIET) banner(''); else banner(STUCK, true);
      return;
    }
    if (!force && busy()) { askedAt = 0; banner(WAIT); return; }
    banner(GO);
    if (waiting && !changed) {
      if (!askedAt) { ask(); setTimeout(tick, TAKE + 50); return; }
      if (Date.now() - askedAt < TAKE) return;
    }
    if (!mark(v)) { force = false; banner(STUCK, true); return; }
    going = true; location.reload();
  }
  async function tick() {
    if (running) return; running = true;
    try { await step(); } catch (e) { /* next round */ } finally { running = false; }
  }

  /* for sync-guard (back to the tab): true = the page will reload within a few seconds, keep the cover */
  async function start() {
    if (!SW) return false;
    if (going) return true;
    try { reg = await SW.getRegistration(); } catch (e) { return false; }
    if (!reg || !reg.waiting) return false;
    var v = await newest(); if (done(v)) return false;
    try { sessionStorage.setItem(KEY + '_t', '1'); sessionStorage.removeItem(KEY + '_t'); } catch (e) { return false; }
    force = true; tick();
    return true;
  }
  window.__qeUpdate276 = { start: start };
  if (!SW) return;

  /* an older worker is already installed (also after Ctrl+Shift+R, when the page has no controller): its change is an update */
  SW.getRegistration().then(function (r) { reg = r || null; if (r && r.active) had = true; }).catch(function () { /* ignore */ });
  SW.addEventListener('controllerchange', function () { if (had) { changed = true; tick(); } had = true; });
  D.addEventListener('visibilitychange', function () { if (!D.hidden) tick(); }); /* back to the tab: update now, not in the middle of the next job */
  setInterval(tick, 3000);
})();
