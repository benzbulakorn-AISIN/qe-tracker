/* scroll-stable-v212: Main QE Jobs — the page must not jump when a button is pressed.
   1) Sub-tab chips (1 · PCR Status … 7 · Organization): core's click handler ends with window.scrollTo(0,0), which threw the page to the top and
      moved the chip bar away from the cursor. While that one click is handled we ignore scrollTo(0,0); core has already restored the previous
      scroll position itself, so the chip bar stays where it was.
   2) Any button in #viewMainJobs ([data-mje] / chips): for 0.8 s after the click, if the window scrolls although the user did not scroll
      (no wheel / touch-move / key press), put it back to the position it had at the click (limited to the new page height).
   Only window scrolling is touched. No data / storage / Supabase changes; core and mainjobs files untouched. */
(function () {
  if (window.__qeScroll212) return; window.__qeScroll212 = true;
  var D = document, H = D.documentElement, orig = window.scrollTo, hold = false, tm = 0, guard = null, userAt = 0;
  window.scrollTo = function (x, y) {
    if (hold && x === 0 && y === 0) return;
    return orig.apply(window, arguments);
  };
  function end() { hold = false; if (tm) { clearTimeout(tm); tm = 0; } }
  function userInput() { userAt = Date.now(); }
  ['wheel', 'touchmove', 'keydown'].forEach(function (t) { D.addEventListener(t, userInput, { capture: true, passive: true }); });
  D.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    if (t.closest('#viewMainJobs [data-mj-tab]')) { hold = true; tm = setTimeout(end, 0); }
    if (t.closest('#viewMainJobs [data-mj-tab], #viewMainJobs [data-mje]')) guard = { y: window.scrollY, until: Date.now() + 800 };
  }, true);
  D.addEventListener('click', end, false); /* bubble phase on document runs after core's handler on the view */
  window.addEventListener('scroll', function () {
    if (!guard) return;
    if (Date.now() > guard.until) { guard = null; return; }
    if (Date.now() - userAt < 250) return;
    var y = window.scrollY; if (Math.abs(y - guard.y) <= 1) return;
    var max = Math.max(0, H.scrollHeight - window.innerHeight), to = Math.min(guard.y, max);
    if (Math.abs(to - y) > 1) orig.call(window, 0, to);
  }, { passive: true });
})();
