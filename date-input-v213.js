/* date-input-v213: replaces the day / month / year dropdown triples (.dsel: วันที่แจ้ง dd/mm/yy, Revise Due Date rd/rm/ry,
   เสร็จเมื่อ ad/am/ay, Action plan ถัดไป ad2/am2/ay2) with ONE <input type="date">.
   The three <select>s stay in the DOM (hidden) and remain the source of truth: core still reads/writes them exactly as before;
   this script only copies the value both ways and fires the same 'change' events. Values stay CE (2026), labels stay BE (2569).
   Core sets the dropdowns from code without firing events, so each select's .value / .selectedIndex setter is wrapped to refresh the input.
   The Due Date triple (.tk-hid / .tk-duebox) is skipped: the app already shows a calendar field for it.
   No data / storage / Supabase changes; core files untouched. */
(function () {
  if (window.__qeDate213) return; window.__qeDate213 = true;
  var D = document, all = [];
  var VAL = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
  var IDX = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'selectedIndex');
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function label(ds) {
    var s = ds.querySelector('select'), a = s && s.getAttribute('aria-label');
    if (a) return a.split(':')[0].trim() + ' (เลือกจากปฏิทิน)';
    var p = ds.parentElement, l = p && p.querySelector('label,.lbl,b,small');
    var t = l ? (l.textContent || '').trim() : '';
    return (t && t.length < 40 ? t : 'วันที่') + ' (เลือกจากปฏิทิน)';
  }
  function fromSel(rec) {
    if (rec.busy || D.activeElement === rec.i) return;
    var d = rec.s[0].value, m = rec.s[1].value, y = rec.s[2].value, v = '';
    if (d && m && y) v = y + '-' + pad(+m) + '-' + pad(+d);
    if (rec.i.value !== v) rec.i.value = v;
  }
  function setVal(sel, v) {
    if (sel.value === v) return;
    var has = false, i;
    for (i = 0; i < sel.options.length; i++) if (sel.options[i].value === v) { has = true; break; }
    if (!has) sel.add(new Option(String(+v > 2200 ? v : +v + 543), v)); /* year outside the list: add it (label in BE like the others) */
    sel.value = v;
  }
  function toSel(rec) {
    var v = rec.i.value, hasBlank = rec.s[0].options.length && rec.s[0].options[0].value === '';
    rec.busy = true;
    try {
      if (!v) { if (!hasBlank) return; rec.s.forEach(function (s) { setVal(s, ''); }); }
      else {
        var p = v.split('-'); if (p.length !== 3) return;
        setVal(rec.s[2], String(+p[0])); setVal(rec.s[1], String(+p[1])); setVal(rec.s[0], String(+p[2]));
      }
      rec.s.forEach(function (s) { s.dispatchEvent(new Event('change', { bubbles: true })); });
    } finally { rec.busy = false; }
    if (!v && !hasBlank) { rec.i.value = ''; fromSel(rec); }
  }
  function wrap(sel, rec) {
    try {
      Object.defineProperty(sel, 'value', { configurable: true, get: function () { return VAL.get.call(this); }, set: function (x) { VAL.set.call(this, x); fromSel(rec); } });
      Object.defineProperty(sel, 'selectedIndex', { configurable: true, get: function () { return IDX.get.call(this); }, set: function (x) { IDX.set.call(this, x); fromSel(rec); } });
    } catch (e) { /* ignore: the periodic refresh still keeps it in sync */ }
  }
  function setup(ds) {
    ds.setAttribute('data-qe213', '1');
    if (ds.classList.contains('tk-hid') || ds.closest('.tk-duebox')) return;
    var s = ds.querySelectorAll('select'); if (s.length !== 3) return;
    var i = D.createElement('input'); i.type = 'date'; i.className = 'qe213-date'; i.setAttribute('aria-label', label(ds));
    var rec = { ds: ds, s: [s[0], s[1], s[2]], i: i, busy: false };
    ds.parentNode.insertBefore(i, ds); ds.classList.add('qe213-hid');
    i.addEventListener('change', function () { toSel(rec); });
    rec.s.forEach(function (x) { x.addEventListener('change', function () { fromSel(rec); }); wrap(x, rec); });
    all.push(rec); fromSel(rec);
  }
  function scan() {
    var n = D.querySelectorAll('.dsel:not([data-qe213])'), k;
    for (k = 0; k < n.length; k++) setup(n[k]);
    all = all.filter(function (r) { return r.ds.isConnected; });
  }
  function refresh() { for (var k = 0; k < all.length; k++) if (all[k].ds.isConnected) fromSel(all[k]); }
  function start() {
    scan();
    new MutationObserver(scan).observe(D.body, { childList: true, subtree: true });
    D.addEventListener('focusin', refresh, true); D.addEventListener('pointerdown', refresh, true);
    setInterval(function () { if (!D.hidden && all.length) refresh(); }, 400); /* safety net for anything that changes the dropdowns without our wrapped setters */
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
