/*! QE Elec. Daily Job Tracker — ai-fullscreen-v192.js (3-Dec-2026)
 *  Helper for the full-screen, Claude-like QE AI layout in ui-system-v192.css.
 *  Adds class "qeai-empty" on #qeAiOv .qeai-md while there is no conversation yet
 *  (welcome text + quick-action cards in the middle of the screen).
 *  No changes to AI logic, data or localStorage. Roll back: remove the <script> line in index.html.
 */
(function () {
  'use strict';
  if (window.__qeAiFull192) return;
  window.__qeAiFull192 = true;
  function init() {
    var md = document.querySelector('#qeAiOv .qeai-md'), log = document.getElementById('qeAiLog');
    if (!md || !log || md.__v192) return;
    md.__v192 = true;
    var update = function () { md.classList.toggle('qeai-empty', !log.querySelector('.qeai-m')); };
    update();
    new MutationObserver(update).observe(log, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', init);
})();
