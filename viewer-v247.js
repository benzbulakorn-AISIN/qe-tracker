/* viewer-v247: read-only accounts (P'Jay, P'Pik, Guest → body.qe84-role-viewer) get a quieter page.
   - save / conflict / unsaved controls are hidden by CSS; the long yellow note is replaced by a small "👁 ดูอย่างเดียว" tag
     that lives in the bottom status pill (#cbPill) and is also put in front of the browser-tab title
   - the long bottom-right toast shown when a write is blocked is shortened (window.__QE_ROblock is wrapped, same 2.5 s throttle)
   Editors / admins are not affected. Rollback: remove the <script> line from index.html. */
(function () {
  'use strict';
  if (window.__qeViewer247) return; window.__qeViewer247 = true;
  var D = document, TAG = '👁 ดูอย่างเดียว', tm = 0;
  function isViewer() { return !!D.body && D.body.classList.contains('qe84-role-viewer'); }
  function pill() {
    var p = D.getElementById('cbPill'); if (!p) return;
    var t = p.querySelector('.vw-tag');
    if (isViewer()) {
      if (!t) { t = D.createElement('span'); t.className = 'vw-tag'; t.textContent = TAG; t.title = 'โหมดดูอย่างเดียว — ค้นหา กรอง ดูรายละเอียด และบันทึกรูปได้ แต่เพิ่ม แก้ไข ลบ นำเข้า หรือส่งข้อความไม่ได้'; p.appendChild(t); }
    } else if (t) t.remove();
  }
  function title() {
    var t = D.title || '', pre = TAG + ' · ';
    if (isViewer()) { if (t.indexOf(pre) !== 0) D.title = pre + t; }
    else if (t.indexOf(pre) === 0) D.title = t.slice(pre.length);
  }
  var last = 0;
  function hook() {
    var f = window.__QE_ROblock;
    if (typeof f !== 'function' || f.__vw) return;
    var g = function () {
      var now = Date.now(); if (now - last <= 2500) return; last = now;
      try { if (typeof toast === 'function') toast('👁 ดูอย่างเดียว · แก้ไขไม่ได้'); } catch (e) { /* ignore */ }
    };
    g.__vw = true; window.__QE_ROblock = g;
  }
  function run() { pill(); title(); hook(); }
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; try { run(); } catch (e) { /* ignore */ } }, 200); }
  function start() {
    new MutationObserver(sched).observe(D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    if (D.head) new MutationObserver(sched).observe(D.head, { childList: true, subtree: true, characterData: true });
    sched();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
