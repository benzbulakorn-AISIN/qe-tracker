/* a11y-v203: expose the Tracker "Progress" bar (#cBar) to screen readers.
   Adds role=progressbar + aria values on its parent .bar and keeps
   aria-valuenow in sync with the bar width / #cPct text. No data changes. */
(function () {
  if (window.__qeA11y203) return; window.__qeA11y203 = true;
  function pct(bar, txt) {
    var w = (bar.style.width || '').trim();
    var m = /^(\d+(?:\.\d+)?)%$/.exec(w);
    if (m) return Math.round(parseFloat(m[1]));
    var t = txt && /(\d+(?:\.\d+)?)/.exec(txt.textContent || '');
    return t ? Math.round(parseFloat(t[1])) : null;
  }
  function sync() {
    var bar = document.getElementById('cBar');
    if (!bar || !bar.parentElement) return false;
    var box = bar.parentElement, txt = document.getElementById('cPct');
    if (!box.hasAttribute('role')) {
      box.setAttribute('role', 'progressbar');
      box.setAttribute('aria-label', 'Progress');
      box.setAttribute('aria-valuemin', '0');
      box.setAttribute('aria-valuemax', '100');
    }
    var v = pct(bar, txt);
    if (v === null) { box.removeAttribute('aria-valuenow'); box.setAttribute('aria-valuetext', '–'); }
    else {
      v = Math.max(0, Math.min(100, v));
      if (box.getAttribute('aria-valuenow') !== String(v)) {
        box.setAttribute('aria-valuenow', String(v));
        box.setAttribute('aria-valuetext', v + '%');
      }
    }
    return true;
  }
  function start() {
    if (!sync()) return;
    var bar = document.getElementById('cBar'), txt = document.getElementById('cPct');
    var mo = new MutationObserver(sync);
    mo.observe(bar, { attributes: true, attributeFilter: ['style'] });
    if (txt) mo.observe(txt, { childList: true, characterData: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
