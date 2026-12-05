/* search-a11y-v206: search palette (Ctrl+K / "/") built by core-v125 (.nv-ov.pal).
   1) input = combobox with aria-activedescendant -> screen readers announce the chosen result
   2) ✕ close button (touch screens have no Esc); it sends the same Escape the palette already handles
   3) result count line ("พบ N รายการ"), polite live region
   4) page behind does not scroll while the palette is open
   No data / storage / Supabase changes; core-v125.min.js untouched. */
(function () {
  if (window.__qeSearch206) return; window.__qeSearch206 = true;
  var D = document, pal = null, prevOverflow = null, listObs = null;
  function sync() {
    if (!pal) return;
    var q = D.getElementById('nvPq'), l = D.getElementById('nvPl'); if (!q || !l) return;
    var rows = l.querySelectorAll('.nv-pr'), act = null;
    for (var i = 0; i < rows.length; i++) { if (!rows[i].id) rows[i].id = 'nvPo' + i; if (rows[i].classList.contains('on')) act = rows[i]; }
    if (act) q.setAttribute('aria-activedescendant', act.id); else q.removeAttribute('aria-activedescendant');
    var st = pal.querySelector('.qe206-cnt'); if (!st) return;
    var n = rows.length, empty = !String(q.value || '').trim(), msg;
    if (!n) msg = 'ไม่พบผลลัพธ์';
    else if (empty) msg = 'เมนูแนะนำ ' + n + ' รายการ';
    else if (n >= 40) msg = 'แสดง 40 รายการแรก — พิมพ์เพิ่มเพื่อกรอง';
    else msg = 'พบ ' + n + ' รายการ';
    if (st.textContent !== msg) st.textContent = msg;
  }
  function setup(ov) {
    pal = ov;
    var q = D.getElementById('nvPq'), l = D.getElementById('nvPl'), pi = ov.querySelector('.nv-pi'), pf = ov.querySelector('.nv-pf');
    if (q) {
      q.setAttribute('role', 'combobox'); q.setAttribute('aria-expanded', 'true'); q.setAttribute('aria-haspopup', 'listbox');
      q.setAttribute('aria-autocomplete', 'list'); q.setAttribute('aria-controls', 'nvPl');
    }
    if (l) l.setAttribute('aria-label', 'ผลการค้นหา');
    if (pi && !pi.querySelector('.qe206-x')) {
      var x = D.createElement('button'); x.type = 'button'; x.className = 'qe206-x'; x.textContent = '✕';
      x.setAttribute('aria-label', 'ปิดหน้าต่างค้นหา'); x.title = 'ปิด (Esc)';
      x.addEventListener('click', function () { D.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })); });
      pi.appendChild(x);
    }
    if (pf && !ov.querySelector('.qe206-cnt')) {
      var c = D.createElement('div'); c.className = 'qe206-cnt'; c.setAttribute('role', 'status'); c.setAttribute('aria-live', 'polite');
      pf.parentNode.insertBefore(c, pf);
    }
    if (prevOverflow === null) { prevOverflow = D.body.style.overflow || ''; D.body.style.overflow = 'hidden'; }
    if (listObs) listObs.disconnect();
    if (l) { listObs = new MutationObserver(sync); listObs.observe(l, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); }
    if (q) q.addEventListener('input', function () { setTimeout(sync, 0); });
    sync();
  }
  function teardown() {
    pal = null; if (listObs) { listObs.disconnect(); listObs = null; }
    if (prevOverflow !== null) { if (D.body.style.overflow === 'hidden') D.body.style.overflow = prevOverflow; prevOverflow = null; }
  }
  function check() {
    var ov = D.querySelector('body > .nv-ov.pal');
    if (ov && ov !== pal) setup(ov);
    else if (!ov && pal) teardown();
  }
  function start() { check(); new MutationObserver(check).observe(D.body, { childList: true }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
