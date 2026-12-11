/* quick-update-v231: links like .../qe-tracker/#job=<id> (tap a job on the LINE daily card) open a small "อัปเดตงาน" panel
   for that one Tracker job, after the login screen is gone.
   The panel buttons only press the app's own buttons in that job's row (✓ เสร็จ = toggle, 📅 เลื่อน = openRev, ✎ แก้ไข = edit,
   % = the row's progress <select> + change event), so saving, Rev. history, sync guard (v228) and auto-merge (v229) work as usual.
   No data model, storage key or core file is touched. The job id is kept in sessionStorage "qe231_job" for this tab only, so it
   survives the reload after login.
   Also: after a #who=<name> link (v216) a "✏️ อัปเดตทีละงาน (N)" button appears above the Tracker list and opens the panel on
   that person's most urgent job; "งานถัดไป ▶" walks through the rest. */
(function () {
  if (window.__qe231) return; window.__qe231 = true;
  var D = document, KEY = 'qe231_job', jobId = '', started = 0, timer = 0, who = '', whoTimer = 0, box = null, back = null;

  function items() { try { return (typeof data !== 'undefined' && Array.isArray(data)) ? data : []; } catch (e) { return []; } }
  function find(id) { var a = items(), i; for (i = 0; i < a.length; i++) if (String(a[i].id) === String(id)) return a[i]; return null; }
  function row(id) { return D.querySelector('#viewTracker tr[data-id="' + String(id).replace(/[^\w-]/g, '') + '"]'); }
  function loginOpen() { var a = D.getElementById('qe78Auth'); return !!a && getComputedStyle(a).display !== 'none'; }
  function toast(t) { try { if (typeof window.toast === 'function') window.toast(t); } catch (e) { /* ignore */ } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function due(it) { var r = it.revs || [], d = (r.length && r[r.length - 1].date) || it.due || ''; return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : ''; }
  function days(it) {
    var d = due(it); if (!d) return null;
    return Math.round((Date.parse(d + 'T00:00:00Z') - Date.parse(iso(new Date()) + 'T00:00:00Z')) / 864e5);
  }
  function fmt(d) {
    if (!d) return '-';
    var m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], p = d.split('-');
    return (+p[2]) + '-' + m[+p[1] - 1] + '-' + p[0].slice(2);
  }
  function same(a, b) { return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase(); }
  /* open jobs of one person, most overdue first (same order idea as the LINE card / v226 sort) */
  function queue(owner) {
    return items().filter(function (it) { return it && it.status !== 'Done' && same(it.owner, owner); })
      .sort(function (a, b) {
        var x = days(a), y = days(b);
        if (x === null) return 1; if (y === null) return -1; return x - y;
      });
  }
  function urgent(owner) { return queue(owner).filter(function (it) { var d = days(it); return d !== null && d <= 3; }); }
  function tracker() { var t = D.getElementById('tabT'); if (t && !t.classList.contains('on')) t.click(); }

  /* ---------- panel ---------- */
  function close() {
    if (back) back.remove(); back = null; box = null;
    D.removeEventListener('keydown', onKey, true);
  }
  function onKey(e) {
    if (!box) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {
      var f = box.querySelectorAll('button, select'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && D.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && D.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
  function press(id, fn) {
    var r = row(id), b = r && r.querySelector('[data-qe-fn="' + fn + '"]');
    if (!b) { toast('ไม่พบปุ่มของงานนี้ในรายการ — ลองกด "ล้างทั้งหมด" แล้วเปิดลิงก์อีกครั้ง'); return false; }
    close(); b.click(); return true;
  }
  function setProgress(id, v) {
    var r = row(id), s = r && r.querySelector('select.qe-pg');
    if (!s) { toast('ไม่พบช่อง % ของงานนี้'); return; }
    if (s.value === v) return;
    s.value = v; s.dispatchEvent(new Event('change', { bubbles: true }));
    setTimeout(function () { open(id, true); }, 300); /* the app re-renders: show the new value */
  }
  function emit(name, detail) { try { D.dispatchEvent(new CustomEvent(name, { detail: detail })); } catch (e) { /* ignore */ } }
  function open(id, keepFocus, src) {
    var it = find(id);
    if (!it) { toast('ไม่พบงานนี้ใน Tracker (อาจถูกลบไปแล้ว)'); return; }
    var focusKey = keepFocus && box && D.activeElement && D.activeElement.getAttribute('data-q');
    close(); tracker();
    var d = days(it), done = it.status === 'Done';
    var tag = done ? '<span class="qe231-tag ok">✓ เสร็จแล้ว</span>'
      : d === null ? '' : d < 0 ? '<span class="qe231-tag late">เลย ' + (-d) + ' วัน</span>'
      : d === 0 ? '<span class="qe231-tag today">ครบกำหนดวันนี้</span>' : '<span class="qe231-tag soon">อีก ' + d + ' วัน</span>';
    var pg = it.progress === '' || it.progress == null ? '' : String(it.progress), opts = ['', '0', '25', '50', '75', '100'];
    var next = queue(it.owner).filter(function (x) { return String(x.id) !== String(id); });
    back = D.createElement('div'); back.className = 'qe231-back';
    box = D.createElement('div'); box.className = 'qe231-box';
    box.setAttribute('data-id', String(id)); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'qe231T');
    box.innerHTML =
      '<div class="qe231-hd"><h2 id="qe231T">✏️ อัปเดตงาน</h2><button type="button" class="qe231-x" data-q="x" aria-label="ปิด">✕</button></div>' +
      '<div class="qe231-meta">' + esc(it.owner || '-') + ' · Due ' + esc(fmt(due(it))) + ' ' + tag + '</div>' +
      '<div class="qe231-issue">' + esc(it.issue || '-') + '</div>' +
      (it.cm ? '<div class="qe231-cm"><b>Countermeasure:</b> ' + esc(it.cm) + '</div>' : '') +
      '<div class="qe231-acts">' +
        (done ? '' : '<button type="button" class="qe231-b done" data-q="toggle">✓ เสร็จ</button>') +
        '<button type="button" class="qe231-b rev" data-q="openRev">📅 เลื่อน Due</button>' +
        '<label class="qe231-pg"><span>ความคืบหน้า</span><select data-q="pg" aria-label="ความคืบหน้า">' +
          opts.map(function (o) { return '<option value="' + o + '"' + (o === pg ? ' selected' : '') + '>' + (o === '' ? '– %' : o + '%') + '</option>'; }).join('') +
        '</select></label>' +
        '<button type="button" class="qe231-b edit" data-q="edit">✎ แก้ไข / หมายเหตุ</button>' +
      '</div>' +
      (next.length ? '<button type="button" class="qe231-next" data-q="next">งานถัดไปของ ' + esc(it.owner) + ' (' + next.length + ') ▶</button>' : '');
    back.appendChild(box); D.body.appendChild(back);
    back.addEventListener('click', function (e) {
      if (e.target === back) return close();
      var b = e.target.closest && e.target.closest('[data-q]'); if (!b) return;
      var q = b.getAttribute('data-q');
      if (q === 'x') close();
      else if (q === 'next') open(next[0].id, false, 'next');
      else if (q === 'toggle' || q === 'openRev' || q === 'edit') { emit('qe231-act', { id: String(id), q: q }); press(id, q); }
    });
    box.querySelector('select').addEventListener('change', function (e) { emit('qe231-act', { id: String(id), q: 'pg' }); setProgress(id, e.target.value); });
    D.addEventListener('keydown', onKey, true);
    var r = row(id); if (r && r.style.display !== 'none') r.scrollIntoView({ block: 'center' });
    var f = (focusKey && box.querySelector('[data-q="' + focusKey + '"]')) || box.querySelector('.qe231-b') || box.querySelector('select');
    if (f) f.focus();
    emit('qe231-open', { id: String(id), src: src || (keepFocus ? 'refresh' : '') });
  }

  /* ---------- #job=<id> ---------- */
  function fromHash(name) {
    var m = new RegExp('[#&]' + name + '=([^&]+)').exec(location.hash); if (!m) return '';
    try { return decodeURIComponent(m[1]).slice(0, 40); } catch (e) { return ''; }
  }
  function stopJob() {
    if (timer) clearInterval(timer); timer = 0; jobId = '';
    try { sessionStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  }
  function tick() {
    if (Date.now() - started > 120000) { toast('ไม่พบงานที่ลิงก์ส่งมา'); return stopJob(); }
    if (loginOpen() || !D.getElementById('tabT')) return;
    var id = jobId;
    if (!find(id) || !row(id)) { tracker(); return; } /* wait for cloud data and the list */
    stopJob(); setTimeout(function () { open(id, false, 'link'); }, 400);
  }
  function startJob(id) {
    jobId = String(id).replace(/[^\w-]/g, ''); if (!jobId) return;
    started = Date.now();
    try { sessionStorage.setItem(KEY, jobId); } catch (e) { /* ignore */ }
    if (history.replaceState && fromHash('job')) history.replaceState(null, '', location.pathname + location.search);
    if (!timer) timer = setInterval(tick, 700);
  }

  /* ---------- #who=<name>: "อัปเดตทีละงาน" button ---------- */
  function whoBar() {
    if (!who || loginOpen()) return;
    var view = D.getElementById('viewTracker'); if (!view || view.offsetParent === null) return;
    var list = urgent(who); if (!list.length) list = queue(who);
    var bar = D.getElementById('qe231Who');
    if (!list.length) { if (bar) bar.remove(); return; }
    var txt = '✏️ อัปเดตทีละงาน (' + list.length + ')';
    if (!bar) {
      bar = D.createElement('div'); bar.id = 'qe231Who'; bar.className = 'qe231-who';
      bar.innerHTML = '<button type="button" class="qe231-go"></button><button type="button" class="qe231-wx" aria-label="ซ่อนปุ่มอัปเดตทีละงาน">✕</button>';
      bar.querySelector('.qe231-go').addEventListener('click', function () {
        var l = urgent(who); if (!l.length) l = queue(who); if (l.length) open(l[0].id, false, 'who');
      });
      bar.querySelector('.qe231-wx').addEventListener('click', function () { who = ''; if (whoTimer) clearInterval(whoTimer); bar.remove(); });
      var tbl = view.querySelector('table'), host = tbl && tbl.closest('.tw, .table-wrap, div') || null;
      if (host && host.parentNode) host.parentNode.insertBefore(bar, host); else view.insertBefore(bar, view.firstChild);
    }
    var go = bar.querySelector('.qe231-go'); if (go.textContent !== txt) go.textContent = txt;
  }
  function startWho(name) {
    who = name;
    if (!whoTimer) whoTimer = setInterval(whoBar, 1500);
    setTimeout(function () { if (whoTimer) { clearInterval(whoTimer); whoTimer = 0; } }, 30 * 60000);
  }

  window.addEventListener('hashchange', function () {
    var j = fromHash('job'); if (j) startJob(j);
    var w = fromHash('who'); if (w) startWho(w);
  });
  var j = fromHash('job');
  if (!j) { try { j = sessionStorage.getItem(KEY) || ''; } catch (e) { j = ''; } }
  if (j) startJob(j);
  var w = fromHash('who');
  if (!w) { try { w = sessionStorage.getItem('ux_who') || ''; } catch (e) { w = ''; } } /* v216 keeps the name across the login reload */
  if (w) startWho(w);

  /* v232: panel fires 'qe231-open' {id, src} and 'qe231-act' {id, q} on document (used by stale-v232.js) */
  window.QEQuickUpdate231 = { open: open };
})();
