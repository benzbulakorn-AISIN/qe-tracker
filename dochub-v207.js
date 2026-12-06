/* dochub-v207: shortcut to QE DocHub (Procedure / Standard) in the "เครื่องมือ" menu.
   - 📂 เอกสาร QE DocHub  -> SharePoint folder (company login required)
   - 💬 ถาม QE DocHub      -> M365 Copilot agent  (company login required)
   Links only: no document content, no data / storage / Supabase changes.
   The menu (#nvMenu) is re-rendered by core on every open, so the section is re-added. */
(function () {
  if (window.__qeDocHub207) return; window.__qeDocHub207 = true;
  var D = document;
  var LINKS = [
    { ic: '📂', t: 'เอกสาร QE DocHub', s: 'Procedure / Standard ใน SharePoint · ดาวน์โหลด · ค้นหา',
      u: 'https://aisingroupap01.sharepoint.com/:f:/s/SAQAElectricsPowertrainChassis/QAElectronics/IgC3JQ1ZqfC8QpIFPK0owmITAelnaD0NBVZvj31nKf-qwdQ' },
    { ic: '💬', t: 'ถาม QE DocHub (Copilot)', s: 'ถามคำถามจากเอกสาร ตอบพร้อมเลขข้อและหน้า',
      u: 'https://m365.cloud.microsoft/chat/?titleId=T_1739e70c-bf18-1be8-8005-d58d93be723d' }
  ];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function add(menu) {
    if (!menu || menu.querySelector('.qe207-doc')) return;
    var box = D.createElement('div'); box.className = 'qe207-doc';
    var h = '<div class="nv-ms">เอกสาร QE</div>';
    LINKS.forEach(function (l) {
      h += '<a class="nv-mi" role="menuitem" href="' + esc(l.u) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(l.t) + ' (เปิดแท็บใหม่)">' +
        '<span class="mi-ic" aria-hidden="true">' + l.ic + '</span><span>' + esc(l.t) + ' <span aria-hidden="true">↗</span><small>' + esc(l.s) + '</small></span></a>';
    });
    box.innerHTML = h;
    var seps = menu.querySelectorAll('.nv-ms'), anchor = null;
    for (var i = 1; i < seps.length; i++) { if (!(seps[i].textContent || '').trim()) { anchor = seps[i]; break; } }
    if (anchor) menu.insertBefore(box, anchor); else menu.appendChild(box);
    box.addEventListener('click', function (e) {
      if (!e.target.closest('a.nv-mi')) return;
      setTimeout(function () { if (!menu.hidden) D.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }, 0);
    });
  }
  function start() {
    var m = D.getElementById('nvMenu');
    if (!m) { setTimeout(start, 500); return; }
    add(m);
    new MutationObserver(function () { add(m); }).observe(m, { childList: true });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
