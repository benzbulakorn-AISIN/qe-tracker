/* tab-key-v281b: the Tab key works again (no data, storage or core changes).
   Why it was dead: bootstrap-v98 and core-v125 keep Tab inside "the last open dialog", but they look only at the style of
   the dialog itself. Most dialogs of this app sit in an overlay and it is the overlay that is display:none, so a dozen
   closed dialogs counted as open and Tab was cancelled: on the sign-in page, on the pages and between the fields of a form.
   1) While those two handlers run, every dialog answers "hidden", so they do nothing. The answer lasts for that one key
      press only; nothing in the page is changed.
   2) One rule instead of two: with a window open, Tab goes round inside the topmost one; otherwise the browser moves on by
      itself. Fields and windows that use Tab themselves (Checklist indent, notes, confirm boxes) come first.
   3) The buttons of the old top menu, which the sidebar keeps off the screen, are skipped. */
(function () {
  'use strict';
  if (window.__qeTab281) return; window.__qeTab281 = true;
  var W = window, D = document, marked = [], own = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'hidden');
  /* second line: windows that were never marked as a dialog (meeting, QE Follow-up and its forms, Hoshin, double edits) and the open menu on a small screen */
  var MODAL = '[role="dialog"][aria-modal="true"],[role="alertdialog"],' +
    '.mg-ov,.nf-ov,.nf-mo,.hsx-ov,.ux-ov,html.qe105-m.qe105-open #qe105Sb';
  var STOPS = 'a[href],button,input:not([type="hidden"]),select,textarea,summary,[contenteditable="true"],[tabindex]';
  function qa(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
  function seen(e) { return e.checkVisibility ? e.checkVisibility({ checkVisibilityCSS: true, visibilityProperty: true }) : e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden'; }

  /* 1) */
  function unmark() { while (marked.length) delete marked.pop().hidden; }
  function mark(e) {
    Object.defineProperty(e, 'hidden', { configurable: true, get: function () { return true; }, set: function (v) { own.set.call(e, v); } });
    marked.push(e);
  }
  W.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    unmark(); skipOldMenu(); qa('[role="dialog"],[role="alertdialog"]').forEach(mark); setTimeout(unmark, 0);
  }, true);
  D.addEventListener('keydown', function (e) { if (e.key === 'Tab') unmark(); }, true); /* registered after those two, so it runs right after them */

  /* 2) */
  function part(e) { /* the piece of it that is on the screen */
    var r = e.getBoundingClientRect(), p = { l: Math.max(0, r.left), r: Math.min(W.innerWidth, r.right), t: Math.max(0, r.top), b: Math.min(W.innerHeight, r.bottom) };
    return p.r > p.l && p.b > p.t ? p : null;
  }
  function onTop(e) { var p = part(e), h = D.elementFromPoint((p.l + p.r) / 2, (p.t + p.b) / 2); return !!h && e.contains(h); } /* nothing lies over its middle */
  function openWindow() {
    var o = qa(MODAL).filter(function (d) { return d.getAttribute('aria-hidden') !== 'true' && seen(d) && part(d); });
    return o.filter(onTop).pop() || o.pop();
  }
  function same(a, b) { return a === b || (a.type === 'radio' && b.type === 'radio' && !!a.name && a.name === b.name && a.form === b.form); } /* a group of radio buttons is one stop */
  function go(e) { if (e.type === 'radio') e = qa('input[type="radio"]').filter(function (r) { return same(r, e) && r.checked; })[0] || e; e.focus(); }
  W.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey) return;
    var box = openWindow(), a = D.activeElement, back = e.shiftKey; if (!box) return;
    var f = qa(STOPS, box).filter(function (x) { return x.tabIndex >= 0 && !x.matches(':disabled') && !x.closest('[inert]') && seen(x); });
    if (a && a !== box && box.contains(a) && f.some(function (x) { return !same(a, x) && (a.compareDocumentPosition(x) & (back ? 2 : 4)); })) return; /* there is a next one: the browser goes there */
    e.preventDefault();
    if (f.length) go(back ? f[f.length - 1] : f[0]); else { if (!box.hasAttribute('tabindex')) box.tabIndex = -1; box.focus(); }
  });

  /* 3) */
  function skipOldMenu() {
    qa('#nvNav button,#nvNav a[href],#nvNav [tabindex]').forEach(function (b) { if (b.tabIndex >= 0 && b.getBoundingClientRect().right <= 0) b.tabIndex = -1; });
  }
})();
