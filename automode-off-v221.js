/* automode-off-v221: undo v220. In "อัตโนมัติ" mode a browser holding an older copy of 7 Mission / Hoshin tried to delete
   records from the shared database (only core's confirm dialog stopped it). Every browser goes back to "ต้องกดบันทึก" ONCE,
   before core can send anything (this script runs first). A user may still choose "อัตโนมัติ" again afterwards.
   Writes only core's own mode key "ux_savemode"; no data / database / core changes. */
(function () {
  if (window.__qeAutoOff221) return; window.__qeAutoOff221 = true;
  try {
    if (localStorage.getItem('ux_automode_off_v221') === '1') return;
    if (localStorage.getItem('ux_savemode') === 'auto') localStorage.setItem('ux_savemode', 'manual');
    localStorage.setItem('ux_automode_off_v221', '1');
  } catch (e) { /* storage unavailable: nothing to undo */ }
})();
