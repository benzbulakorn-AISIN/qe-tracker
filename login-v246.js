/* login-v246: the Guest button on the login page loses its 👀 (also from the accessible name). CSS hides the icon;
   this only cleans aria-label so screen readers do not read the emoji. Rollback: remove the <script> line from index.html. */
(function () {
  'use strict';
  if (window.__qeLogin246) return; window.__qeLogin246 = true;
  var D = document, tm = 0;
  function fix() {
    var b = D.querySelector('#qe78Auth .qg-guest'); if (!b) return;
    var l = b.getAttribute('aria-label') || '', n = l.replace(/^\s*\uD83D\uDC40\s*/, '');
    if (n !== l) b.setAttribute('aria-label', n);
  }
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; try { fix(); } catch (e) { /* ignore */ } }, 150); }
  function start() { new MutationObserver(sched).observe(D.body, { childList: true, subtree: true }); sched(); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
