/* newproj-hide-v211: Main QE Jobs > New project > "PV result update" table.
   - checkbox "ซ่อน" on each model row (td.mn) hides that model's row and its summary card
   - button "👁 แสดงทั้งหมด (ซ่อนอยู่ N)" restores everything
   Only a per-browser view preference (localStorage key qe_mj_hide_v1: array of model ids). Does not touch the data model
   (qe_mainjobs_data_v2), Supabase, or core/mainjobs files. Re-applies itself whenever core re-renders #viewMainJobs
   (root is looked up again on every pass, so a replaced view element is not a problem). */
(function () {
  if (window.__qeHide211) return; window.__qeHide211 = true;
  var KEY = 'qe_mj_hide_v1', D = document, timer = 0;
  function load() { try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a.filter(function (x) { return typeof x === 'string'; }) : []; } catch (e) { return []; } }
  function save(a) { try { if (a.length) localStorage.setItem(KEY, JSON.stringify(a)); else localStorage.removeItem(KEY); } catch (e) { /* ignore */ } }
  function nameOf(td) { var s = td.querySelector(':scope > span:not(.pv-ord):not(.npf-open)'); return s ? s.textContent.trim() : ''; }
  function apply() {
    timer = 0;
    var root = D.getElementById('viewMainJobs'); if (!root) return;
    var tbl = root.querySelector('.mj-pv'); if (!tbl) return;
    var hid = load(), rows = tbl.querySelectorAll('tbody tr[data-pvid]'), names = {}, count = 0, i;
    for (i = 0; i < rows.length; i++) {
      var tr = rows[i], id = tr.getAttribute('data-pvid'), td = tr.querySelector('td.mn'); if (!td) continue;
      var nm = nameOf(td), on = hid.indexOf(id) >= 0;
      if (!td.querySelector('.qe211-hide')) {
        var lb = D.createElement('label'); lb.className = 'qe211-hide'; lb.title = 'ซ่อนรุ่นนี้ (ไม่ลบข้อมูล · กด "แสดงทั้งหมด" เพื่อเปิดกลับ)';
        var cb = D.createElement('input'); cb.type = 'checkbox'; cb.setAttribute('data-qe211', id); cb.setAttribute('aria-label', 'ซ่อน ' + nm);
        var sp = D.createElement('span'); sp.textContent = 'ซ่อน';
        lb.appendChild(cb); lb.appendChild(sp);
        /* wrapped in .pv-ord: core's window-capture click handler skips (and stops) clicks inside .pv-ord, so ticking the box does not open QE Follow-up */
        var wr = D.createElement('span'); wr.className = 'pv-ord qe211-ord'; wr.appendChild(lb); td.appendChild(wr);
      }
      if (tr.classList.contains('qe211-hid') !== on) tr.classList.toggle('qe211-hid', on);
      if (on) { count++; names[nm] = 1; }
    }
    var cards = root.querySelectorAll('.mj-card .mj-md .hs-sc');
    for (i = 0; i < cards.length; i++) {
      var d = cards[i].querySelector('div'), t = d && d.firstChild ? d.firstChild.textContent : '', m = t.split(' · ')[0].trim(), hide = !!names[m];
      if (cards[i].classList.contains('qe211-hid') !== hide) cards[i].classList.toggle('qe211-hid', hide);
    }
    var bar = tbl.closest('.mj-card'); bar = bar && bar.querySelector('.mje-addrow'); if (!bar) return;
    var btn = bar.querySelector('.qe211-showall');
    if (!btn) { btn = D.createElement('button'); btn.type = 'button'; btn.className = 'btn-g qe211-showall'; bar.appendChild(btn); }
    var txt = '👁 แสดงทั้งหมด (ซ่อนอยู่ ' + count + ')';
    if (btn.hidden !== !count) btn.hidden = !count;
    if (btn.textContent !== txt) btn.textContent = txt; /* only when changed: avoids re-triggering the observer */
    btn.setAttribute('aria-label', 'แสดงทุกรุ่นที่ซ่อนไว้ ซ่อนอยู่ ' + count + ' รุ่น');
  }
  /* v212: apply inside the observer callback (microtask, before paint) — a timer made the checkboxes pop in one frame after the table */
  function sched() { apply(); }
  function onClickCapture(e) {
    var t = e.target; if (!t || !t.closest) return;
    if (t.closest('.qe211-hide')) { e.stopPropagation(); return; } /* keep the model cell's own click (opens QE Follow-up) from firing */
    if (t.closest('.qe211-showall')) { e.stopPropagation(); save([]); apply(); }
  }
  function onChange(e) {
    var t = e.target; if (!t || !t.getAttribute || !t.getAttribute('data-qe211')) return;
    var id = t.getAttribute('data-qe211'), a = load(), k = a.indexOf(id);
    if (t.checked && k < 0) a.push(id); else if (!t.checked && k >= 0) a.splice(k, 1);
    save(a); apply();
  }
  function start() {
    D.addEventListener('click', onClickCapture, true);
    D.addEventListener('change', onChange);
    new MutationObserver(sched).observe(D.body, { childList: true, subtree: true });
    apply();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
