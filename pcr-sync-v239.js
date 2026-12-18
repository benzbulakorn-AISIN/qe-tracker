/* pcr-sync-v239: fill "PCR Status แยกตามผู้รับผิดชอบ (I/C)" → PCR In-house from the SharePoint list PCR_Internal
   (the list behind the Power Apps "PCR_Internal_Register"), instead of typing the numbers.
   Two ways, both read the CSV that SharePoint gives with ส่งออก → CSV:
   1) 📄 เลือกไฟล์ CSV / drag the file onto the PCR table.
   2) 📁 ตั้งโฟลเดอร์: pick a folder once (Chrome / Edge File System Access, like Auto-backup). While the PCR page is open the
      newest *PCR*.csv in it is checked every 3 minutes; a newer file shows the numbers to confirm (or applies them at once
      when "ใช้ทันที" is ticked). After the browser restarts it asks once for read permission (browser rule).
   3) 📋 next to each name: that person's PCR In-house list (status, part, line, due, next action) from the last CSV read in
      this page (or the newest file in the folder). The list is kept in memory only.
   Counting: rows of the In-house year shown in the table (PCR_No "SAI26-…" for 2026), QA_InCharge (or QA_InCharge_Person)
   matched to each row's full name from the app's own people list (QEPeople.full); Status_PCR: Closed → Done,
   On Plan → On-plan, Delay … → Delay; Cancelled / Reject / blank are not counted. Other teams' rows are skipped.
   The numbers go into the existing boxes exactly like typing (input + change events), so the app saves them, logs them in
   "ประวัติการแก้ไข" and ↩ ย้อนกลับ works. The CSV is read in this browser only; nothing from it is stored except the
   counts written into the boxes. Local settings: localStorage ux_pcr_seen / ux_pcr_auto / ux_pcr_last, IndexedDB "ux-qe-pcr"
   (folder handle). Names must not start with qe_ / issue_tracker_ (core syncs those). Rollback: remove the <script> line. */
(function () {
  if (window.__qePcr239) return; window.__qePcr239 = true;
  var D = document, W = window, K = ['Done', 'On-plan', 'Delay'];
  function say(t) { try { if (typeof toast === 'function') toast(t); } catch (e) { /* ignore */ } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  function when(ms) { try { return new Date(ms).toLocaleString('th-TH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }

  /* ---------- the I/C table ---------- */
  function table() {
    var t = D.querySelectorAll('#viewMainJobs table.mj-tbl'), i;
    for (i = 0; i < t.length; i++) if (t[i].querySelector('input.mje-num') && /In-house/i.test(t[i].textContent || '')) return t[i];
    return null;
  }
  function group(tb) {   /* data-gi + year of the "PCR In-house YYYY" columns */
    var inp = tb && tb.querySelector('input.mje-num[aria-label*="In-house"]'); if (!inp) return null;
    var y = /(20\d\d)/.exec(inp.getAttribute('aria-label') || '');
    return { gi: inp.getAttribute('data-gi'), year: y ? y[1] : '' };
  }
  function people(tb, gi) {
    var out = [], seen = {};
    Array.prototype.forEach.call(tb.querySelectorAll('input.mje-num[data-gi="' + gi + '"][data-k="0"]'), function (inp) {
      var pi = inp.getAttribute('data-pi'); if (seen[pi]) return; seen[pi] = 1;
      var nick = String(inp.getAttribute('aria-label') || '').split('·')[0].trim(), full = '';
      try { full = (W.QEPeople && W.QEPeople.full && W.QEPeople.full(nick)) || ''; } catch (e) { full = ''; }
      out.push({ pi: pi, nick: nick, full: String(full || nick).trim() });
    });
    return out;
  }
  function box(pi, gi, k) { return D.querySelector('#viewMainJobs input.mje-num[data-pi="' + pi + '"][data-gi="' + gi + '"][data-k="' + k + '"]'); }

  /* ---------- CSV ---------- */
  function parseCsv(s) {
    s = String(s || '').replace(/^﻿/, '');
    var rows = [], row = [], f = '', q = false, i, c;
    for (i = 0; i < s.length; i++) {
      c = s[i];
      if (q) { if (c === '"') { if (s[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(f); f = ''; }
      else if (c === '\n') { row.push(f.replace(/\r$/, '')); rows.push(row); row = []; f = ''; }
      else f += c;
    }
    if (f || row.length) { row.push(f.replace(/\r$/, '')); rows.push(row); }
    return rows;
  }
  function norm(s) { return String(s || '').toUpperCase().replace(/\s+/g, ' ').trim(); }
  function bucket(s) { s = String(s || '').trim(); return /^closed/i.test(s) ? 0 : /^on\s*plan/i.test(s) ? 1 : /^delay/i.test(s) ? 2 : -1; }
  function count(text, tb) {
    var g = group(tb); if (!g) throw new Error('ไม่พบตาราง PCR In-house');
    var rows = parseCsv(text), H = (rows[0] || []).map(function (h) { return String(h).trim(); });
    var col = function (n) { return H.indexOf(n); };
    var iNo = col('PCR_No'), iQa = col('QA_InCharge'), iQp = col('QA_InCharge_Person'), iSt = col('Status_PCR'), iSt2 = col('Cal_Status_PCR'), iTy = col('PCR_Type');
    if (iNo < 0 || iQa < 0 || (iSt < 0 && iSt2 < 0)) throw new Error('ไฟล์นี้ไม่ใช่ CSV ที่ส่งออกจาก SharePoint “PCR_Internal”');
    var yy = g.year.slice(2), ppl = people(tb, g.gi), res = {}, list = {}, stat = { year: 0, team: 0, other: 0, skipped: 0 };
    var v = function (r, n) { var i = col(n); return i < 0 ? '' : String(r[i] || '').trim(); };
    ppl.forEach(function (p) { res[p.pi] = [0, 0, 0]; list[p.pi] = []; });
    rows.slice(1).forEach(function (r) {
      if (!r || r.length < 3) return;
      if (iTy >= 0 && r[iTy] && !/in\s*house/i.test(r[iTy])) return;
      var m = /^\D*(\d{2})-/.exec(String(r[iNo] || '').trim()); if (!m || m[1] !== yy) return;
      stat.year++;
      var a = norm(r[iQa]), b = iQp >= 0 ? norm(r[iQp]) : '', who = null;
      ppl.forEach(function (p) { var f = norm(p.full); if (!who && f && (a.indexOf(f) === 0 || b.indexOf(f) === 0)) who = p; });
      if (!who) { stat.other++; return; }
      var k = bucket(iSt >= 0 && String(r[iSt] || '').trim() ? r[iSt] : (iSt2 >= 0 ? r[iSt2] : ''));
      if (k < 0) { stat.skipped++; return; }
      stat.team++; res[who.pi][k]++;
      list[who.pi].push({ no: v(r, 'PCR_No'), st: v(r, 'Status_PCR') || v(r, 'Cal_Status_PCR'), k: k, part: v(r, 'Part_Name'), product: v(r, 'Product'), model: v(r, 'Model'),
        line: v(r, 'Location_Line_Change'), cat: v(r, 'Change_Categories'), dept: v(r, 'Issue_Dept'), by: v(r, 'Issue_Incharge'), issued: v(r, 'PCR_Issue_Date'),
        due: v(r, 'Due_Implement'), done: v(r, 'Actual_Implement'), follow: v(r, 'Cal_Due_Follow_Schedule'), next: v(r, 'Next_Action'), remark: v(r, 'Remark_Comment') });
    });
    return { gi: g.gi, year: g.year, people: ppl, res: res, list: list, stat: stat };
  }

  /* ---------- confirm + apply ---------- */
  var ov = null;
  function closeOv() { if (ov) { ov.remove(); ov = null; D.removeEventListener('keydown', onKey, true); } }
  function onKey(e) { if (ov && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeOv(); } }
  function diffs(c) {
    var n = 0;
    c.people.forEach(function (p) { [0, 1, 2].forEach(function (k) { var b = box(p.pi, c.gi, k); if (b && String(+b.value || 0) !== String(c.res[p.pi][k])) n++; }); });
    return n;
  }
  function apply(c, src) {
    var changed = 0, locked = 0;
    c.people.forEach(function (p) {
      [0, 1, 2].forEach(function (k) {
        var b = box(p.pi, c.gi, k); if (!b) return;
        if (b.disabled || b.readOnly) { locked++; return; }
        var v = String(c.res[p.pi][k]); if (String(+b.value || 0) === v) return;
        b.value = v;
        b.dispatchEvent(new Event('input', { bubbles: true }));
        b.dispatchEvent(new Event('change', { bubbles: true }));
        changed++;
      });
    });
    lsSet('ux_pcr_last', { at: Date.now(), file: src.name, mtime: src.mtime || 0, changed: changed });
    say(locked ? 'บัญชีนี้แก้ตัวเลขไม่ได้ (ดูอย่างเดียว)' : changed ? '📥 อัปเดต PCR In-house แล้ว ' + changed + ' ช่อง — ↩ ย้อนกลับได้' : '📥 ตัวเลขตรงกับ SharePoint อยู่แล้ว');
    paintBar();
  }
  function confirmBox(c, src) {
    closeOv();
    var n = diffs(c);
    var rowsH = c.people.map(function (p) {
      return '<tr><th scope="row">' + esc(p.nick) + '</th>' + [0, 1, 2].map(function (k) {
        var b = box(p.pi, c.gi, k), old = b ? String(+b.value || 0) : '–', nw = String(c.res[p.pi][k]);
        return '<td' + (old !== nw ? ' class="pc-ch"' : '') + '>' + (old !== nw ? '<s>' + esc(old) + '</s> → <b>' + esc(nw) + '</b>' : esc(nw)) + '</td>';
      }).join('') + '</tr>';
    }).join('');
    ov = D.createElement('div'); ov.className = 'pc-ov';
    ov.innerHTML = '<section class="pc-md" role="dialog" aria-modal="true" aria-labelledby="pcT">' +
      '<header class="pc-hd"><h2 id="pcT">📥 PCR In-house ' + esc(c.year) + ' จาก SharePoint</h2><button type="button" class="pc-x" data-pc="x" aria-label="ปิด">✕</button></header>' +
      '<p class="pc-src">ไฟล์ ' + esc(src.name) + (src.mtime ? ' · ' + esc(when(src.mtime)) : '') + '</p>' +
      '<table class="pc-tb"><thead><tr><th scope="col">I/C</th>' + K.map(function (k) { return '<th scope="col">' + k + '</th>'; }).join('') + '</tr></thead><tbody>' + rowsH + '</tbody></table>' +
      '<p class="pc-note">นับ ' + c.stat.team + ' รายการของทีม (ปี ' + esc(c.year) + ' ทั้งหมด ' + c.stat.year + ' · ทีมอื่น ' + c.stat.other + ' · Cancelled/Reject ' + c.stat.skipped + ' ไม่นับ)' +
      (n ? ' · จะเปลี่ยน <b>' + n + '</b> ช่อง' : ' · ตัวเลขตรงกันอยู่แล้ว') + '</p>' +
      '<footer class="pc-ft"><button type="button" class="btn-g" data-pc="x">ยกเลิก</button>' +
      (n ? '<button type="button" class="btn-p" data-pc="ok">ใช้ตัวเลขนี้</button>' : '') + '</footer></section>';
    D.body.appendChild(ov);
    ov.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-pc]');
      if (e.target === ov || (b && b.getAttribute('data-pc') === 'x')) { closeOv(); return; }
      if (b && b.getAttribute('data-pc') === 'ok') { closeOv(); apply(c, src); }
    });
    D.addEventListener('keydown', onKey, true);
    setTimeout(function () { var f = ov && (ov.querySelector('[data-pc="ok"]') || ov.querySelector('.pc-x')); if (f) f.focus(); }, 30);
  }
  function handle(text, src, auto) {
    var tb = table(); if (!tb) { say('เปิดหน้า Main QE Jobs → 1 · PCR Status ก่อน'); return; }
    var c; try { c = count(text, tb); } catch (e) { say('⚠ ' + e.message); return; }
    if (auto && lsGet('ux_pcr_auto', false)) { if (diffs(c)) apply(c, src); return; }
    if (auto && !diffs(c)) { lsSet('ux_pcr_last', { at: Date.now(), file: src.name, mtime: src.mtime || 0, changed: 0 }); paintBar(); return; }
    confirmBox(c, src);
  }
  function readFile(f, auto) {
    if (!f || !/\.csv$/i.test(f.name)) { say('เลือกไฟล์ .csv ที่ส่งออกจาก SharePoint'); return; }
    var r = new FileReader();
    r.onload = function () { lastCsv = { text: String(r.result || ''), name: f.name, mtime: f.lastModified }; handle(lastCsv.text, lastCsv, auto); };
    r.readAsText(f, 'utf-8');
  }

  /* ---------- watched folder (File System Access) ---------- */
  var canDir = typeof W.showDirectoryPicker === 'function' && !!W.indexedDB;
  function idb(mode, fn) {
    return new Promise(function (res, rej) {
      var o = indexedDB.open('ux-qe-pcr', 1);
      o.onupgradeneeded = function () { o.result.createObjectStore('kv'); };
      o.onerror = function () { rej(o.error); };
      o.onsuccess = function () { var t = o.result.transaction('kv', mode), s = t.objectStore('kv'), q = fn(s); t.oncomplete = function () { res(q && q.result); o.result.close(); }; t.onerror = function () { rej(t.error); }; };
    });
  }
  function getDir() { return canDir ? idb('readonly', function (s) { return s.get('dir'); }).catch(function () { return null; }) : Promise.resolve(null); }
  var dirState = '', dirName = '';
  function pickDir() {
    W.showDirectoryPicker({ id: 'qe-pcr', mode: 'read' }).then(function (h) {
      return idb('readwrite', function (s) { return s.put(h, 'dir'); }).then(function () { dirName = h.name; lsSet('ux_pcr_seen', null); say('📁 ตั้งโฟลเดอร์ “' + h.name + '” แล้ว'); scan(true); });
    }).catch(function (e) { if (e && e.name !== 'AbortError') say('⚠ เลือกโฟลเดอร์นี้ไม่ได้ (ลองสร้างโฟลเดอร์ใหม่ เช่น Documents\\QE-PCR)'); });
  }
  function scan(userAsked) {
    return getDir().then(function (h) {
      if (!h) { dirState = ''; paintBar(); return; }
      dirName = h.name;
      return h.queryPermission({ mode: 'read' }).then(function (p) {
        if (p !== 'granted') {
          if (!userAsked) { dirState = 'ask'; paintBar(); return; }
          return h.requestPermission({ mode: 'read' }).then(function (p2) { dirState = p2 === 'granted' ? 'ok' : 'ask'; paintBar(); if (p2 === 'granted') return scan(false); });
        }
        dirState = 'ok';
        var best = null, it = h.values(), files = [];
        function next() {
          return it.next().then(function (r) {
            if (r.done) return;
            if (r.value.kind === 'file' && /\.csv$/i.test(r.value.name) && /pcr/i.test(r.value.name)) files.push(r.value);
            return next();
          });
        }
        return next().then(function () {
          return Promise.all(files.map(function (f) { return f.getFile(); }));
        }).then(function (list) {
          list.forEach(function (f) { if (!best || f.lastModified > best.lastModified) best = f; });
          paintBar();
          if (!best) { if (userAsked) say('ยังไม่พบไฟล์ *PCR*.csv ในโฟลเดอร์ “' + h.name + '”'); return; }
          var seen = lsGet('ux_pcr_seen', null);
          if (!userAsked && seen && seen.name === best.name && seen.mtime === best.lastModified) return;
          lsSet('ux_pcr_seen', { name: best.name, mtime: best.lastModified });
          readFile(best, true);
        });
      });
    }).catch(function () { dirState = 'ask'; paintBar(); });
  }

  /* ---------- bar above the table ---------- */
  function paintBar() {
    var bar = D.querySelector('.pc-bar'); if (!bar) return;
    var last = lsGet('ux_pcr_last', null), st = bar.querySelector('.pc-st'), ask = bar.querySelector('[data-pc="perm"]'), dir = bar.querySelector('[data-pc="dir"]');
    var t = last ? 'อัปเดตล่าสุด ' + when(last.at) + ' จาก ' + last.file : 'ยังไม่เคยอัปเดตจาก SharePoint';
    if (dirName) t += ' · โฟลเดอร์ “' + dirName + '”' + (dirState === 'ok' ? ' (เช็คทุก 3 นาที)' : '');
    if (st && st.textContent !== t) st.textContent = t;
    if (ask) ask.style.display = dirState === 'ask' ? '' : 'none';   /* btn-g forces display, so [hidden] alone is not enough */
    if (dir) dir.textContent = dirName ? '📁 เปลี่ยนโฟลเดอร์' : '📁 ตั้งโฟลเดอร์ (เช็คอัตโนมัติ)';
  }
  function addBar() {
    var tb = table(); if (!tb) return;
    var host = tb.closest('.mj-tw') || tb; if (!host.parentNode || host.parentNode.querySelector(':scope > .pc-bar')) return;
    var bar = D.createElement('div'); bar.className = 'pc-bar'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'อัปเดต PCR In-house จาก SharePoint');
    bar.innerHTML = '<b class="pc-tt">📥 PCR In-house จาก SharePoint</b>' +
      '<button type="button" class="btn-g pc-b" data-pc="file" title="SharePoint → list PCR_Internal → ส่งออก → CSV แล้วเลือกไฟล์นั้น (หรือลากไฟล์มาวางที่ตาราง)">📄 เลือกไฟล์ CSV</button>' +
      (canDir ? '<button type="button" class="btn-g pc-b" data-pc="dir" title="เลือกโฟลเดอร์ที่เก็บไฟล์ CSV ครั้งเดียว ระบบจะเช็คไฟล์ใหม่ให้ขณะเปิดหน้านี้"></button>' +
        '<button type="button" class="btn-g pc-b pc-warn" data-pc="perm" hidden>🔐 อนุญาตอ่านโฟลเดอร์</button>' +
        '<label class="pc-auto" title="เมื่อพบไฟล์ใหม่ในโฟลเดอร์ ใส่ตัวเลขให้เลยโดยไม่ถาม (↩ ย้อนกลับได้)"><input type="checkbox" data-pc="auto"> ใช้ทันที</label>' : '') +
      '<span class="pc-st" aria-live="polite"></span><input type="file" accept=".csv,text/csv" class="pc-file" hidden>';
    host.parentNode.insertBefore(bar, host);
    var chk = bar.querySelector('[data-pc="auto"]'); if (chk) chk.checked = !!lsGet('ux_pcr_auto', false);
    paintBar();
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.pc-bar [data-pc]'); if (!b) return;
    var k = b.getAttribute('data-pc'), bar = b.closest('.pc-bar');
    if (k === 'file') bar.querySelector('.pc-file').click();
    else if (k === 'dir') pickDir();
    else if (k === 'perm') scan(true);
  });
  D.addEventListener('change', function (e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains('pc-file')) { readFile(t.files && t.files[0], false); t.value = ''; }
    else if (t && t.getAttribute && t.getAttribute('data-pc') === 'auto') lsSet('ux_pcr_auto', !!t.checked);
  });
  /* drag a CSV onto the bar or the PCR table */
  function dropZone(e) { var t = e.target; return t && t.closest && (t.closest('.pc-bar') || t.closest('#viewMainJobs .mj-tw')); }
  function hasFile(e) { var dt = e.dataTransfer; return dt && Array.prototype.indexOf.call(dt.types || [], 'Files') >= 0; }
  D.addEventListener('dragover', function (e) { var z = dropZone(e); if (!z || !hasFile(e) || !table()) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; var bar = D.querySelector('.pc-bar'); if (bar) bar.classList.add('pc-drop'); });
  D.addEventListener('dragleave', function (e) { if (!dropZone(e)) return; var bar = D.querySelector('.pc-bar'); if (bar) bar.classList.remove('pc-drop'); });
  D.addEventListener('drop', function (e) {
    var z = dropZone(e); if (!z || !hasFile(e) || !table()) return;
    e.preventDefault(); e.stopPropagation();
    var bar = D.querySelector('.pc-bar'); if (bar) bar.classList.remove('pc-drop');
    readFile(e.dataTransfer.files && e.dataTransfer.files[0], false);
  }, true);

  /* ---------- wiring ---------- */
  /* ---------- 3) per-person PCR list ---------- */
  var lastCsv = null;
  function mdy(s) {   /* SharePoint CSV dates are M/D/YYYY */
    var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(String(s || '')); if (!m) return s || '';
    var d = new Date(+m[3], +m[1] - 1, +m[2]);
    try { if (typeof fmt === 'function') return fmt(d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2)); } catch (e) { /* ignore */ }
    return m[2] + '/' + m[1] + '/' + m[3];
  }
  function mdyTime(s) { var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(String(s || '')); return m ? new Date(+m[3], +m[1] - 1, +m[2]).getTime() : 9e15; }
  function csvForDetails() {
    if (lastCsv) return Promise.resolve(lastCsv);
    return getDir().then(function (h) {
      if (!h) return null;
      return h.queryPermission({ mode: 'read' }).then(function (p) { return p === 'granted' ? p : h.requestPermission({ mode: 'read' }); }).then(function (p) {
        if (p !== 'granted') return null;
        var it = h.values(), files = [];
        function next() { return it.next().then(function (r) { if (r.done) return; if (r.value.kind === 'file' && /\.csv$/i.test(r.value.name) && /pcr/i.test(r.value.name)) files.push(r.value); return next(); }); }
        return next().then(function () { return Promise.all(files.map(function (f) { return f.getFile(); })); }).then(function (list) {
          var best = null; list.forEach(function (f) { if (!best || f.lastModified > best.lastModified) best = f; });
          if (!best) return null;
          return best.text().then(function (t) { lastCsv = { text: t, name: best.name, mtime: best.lastModified }; return lastCsv; });
        });
      });
    }).catch(function () { return null; });
  }
  var KCLS = ['pc-k0', 'pc-k1', 'pc-k2'];
  function details(pi, from) {
    csvForDetails().then(function (src) {
      if (!src) { say('เลือกไฟล์ CSV จาก SharePoint ก่อน (📄 เลือกไฟล์ CSV) หรือตั้งโฟลเดอร์'); return; }
      var c; try { c = count(src.text, table()); } catch (e) { say('⚠ ' + e.message); return; }
      var p = c.people.filter(function (x) { return x.pi === String(pi); })[0]; if (!p) return;
      var items = (c.list[pi] || []).slice().sort(function (a, b) { var o = [2, 1, 0]; return o.indexOf(a.k) - o.indexOf(b.k) || mdyTime(a.due) - mdyTime(b.due); });
      var n = [0, 0, 0]; items.forEach(function (x) { n[x.k]++; });
      var pa = D.querySelector('#viewMainJobs a[href*="apps.powerapps.com"]');
      closeOv();
      ov = D.createElement('div'); ov.className = 'pc-ov';
      ov.innerHTML = '<section class="pc-md pc-wide" role="dialog" aria-modal="true" aria-labelledby="pcT">' +
        '<header class="pc-hd"><h2 id="pcT">📋 PCR In-house ' + esc(c.year) + ' · ' + esc(p.nick) + ' (' + items.length + ')</h2><button type="button" class="pc-x" data-pc="x" aria-label="ปิด">✕</button></header>' +
        '<div class="pc-fl" role="group" aria-label="กรองตามสถานะ"><button type="button" class="pc-f" data-f="" aria-pressed="true">ทั้งหมด ' + items.length + '</button>' +
        [2, 1, 0].map(function (k) { return '<button type="button" class="pc-f ' + KCLS[k] + '" data-f="' + k + '" aria-pressed="false">' + K[k] + ' ' + n[k] + '</button>'; }).join('') + '</div>' +
        '<ol class="pc-list">' + (items.length ? items.map(function (x) {
          return '<li class="pc-it" data-k="' + x.k + '"><div class="pc-r1"><b>' + esc(x.no) + '</b><span class="pc-st2 ' + KCLS[x.k] + '">' + esc(x.st) + '</span></div>' +
            '<div class="pc-r2">' + esc([x.part, x.product, x.model].filter(Boolean).join(' · ')) + (x.line ? ' · ไลน์ ' + esc(x.line) : '') + '</div>' +
            '<div class="pc-r3">' + (x.cat ? esc(x.cat) + ' · ' : '') + 'แจ้งโดย ' + esc(x.dept || '-') + (x.by ? ' / ' + esc(x.by) : '') + (x.issued ? ' · ออก ' + esc(mdy(x.issued)) : '') + '</div>' +
            '<div class="pc-r3">Due Implement <b>' + esc(mdy(x.due) || '-') + '</b>' + (x.done ? ' · ทำแล้ว ' + esc(mdy(x.done)) : '') + (x.follow && x.k !== 0 ? ' · Follow ' + esc(mdy(x.follow)) : '') + '</div>' +
            (x.next ? '<div class="pc-r4">➡ ' + esc(x.next) + '</div>' : '') + (x.remark && x.remark.length > 1 ? '<div class="pc-r3">📝 ' + esc(x.remark) + '</div>' : '') + '</li>';
        }).join('') : '<li class="pc-empty">ไม่มี PCR In-house ปี ' + esc(c.year) + ' ของ ' + esc(p.nick) + ' ในไฟล์นี้</li>') + '</ol>' +
        '<p class="pc-src">จากไฟล์ ' + esc(src.name) + (src.mtime ? ' · ' + esc(when(src.mtime)) : '') + ' · อ่านในเครื่องนี้เท่านั้น</p>' +
        '<footer class="pc-ft">' + (pa ? '<a class="btn-g pc-pa" href="' + esc(pa.href) + '" target="_blank" rel="noopener">↗ เปิดใน Power Apps</a>' : '') + '<button type="button" class="btn-g" data-pc="x">ปิด</button></footer></section>';
      D.body.appendChild(ov);
      ov.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('[data-pc],[data-f]');
        if (e.target === ov || (b && b.getAttribute('data-pc') === 'x')) { closeOv(); if (from && from.isConnected) try { from.focus(); } catch (_) { /* ignore */ } return; }
        if (b && b.hasAttribute('data-f')) {
          var f = b.getAttribute('data-f');
          Array.prototype.forEach.call(ov.querySelectorAll('.pc-f'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          Array.prototype.forEach.call(ov.querySelectorAll('.pc-it'), function (li) { li.style.display = !f || li.getAttribute('data-k') === f ? '' : 'none'; });
        }
      });
      D.addEventListener('keydown', onKey, true);
      setTimeout(function () { var x = ov && ov.querySelector('.pc-x'); if (x) x.focus(); }, 30);
    });
  }
  function addDetailButtons() {
    var tb = table(), g = tb && group(tb); if (!g) return;
    people(tb, g.gi).forEach(function (p) {
      var inp = box(p.pi, g.gi, 0), td = inp && inp.closest('tr') && inp.closest('tr').querySelector('td.nm');
      if (!td || td.querySelector('.pc-det')) return;
      var b = D.createElement('button'); b.type = 'button'; b.className = 'pc-det'; b.setAttribute('data-pi', p.pi);
      b.textContent = '📋'; b.title = 'ดูรายการ PCR In-house ของ ' + p.nick + ' (จาก SharePoint)'; b.setAttribute('aria-label', b.title);
      td.appendChild(b);
    });
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#viewMainJobs .pc-det'); if (!b) return;
    e.preventDefault(); e.stopPropagation(); details(b.getAttribute('data-pi'), b);
  }, true);

  var tm = 0, wasShown = false;
  function sched() {
    if (tm) return;
    tm = setTimeout(function () {
      tm = 0; addBar(); addDetailButtons();
      var shown = !!(table() && table().getClientRects().length);
      if (shown && !wasShown && canDir) scan(false);   /* PCR page just opened */
      wasShown = shown;
    }, 120);
  }
  setInterval(function () { if (canDir && !D.hidden && table() && table().getClientRects().length) scan(false); }, 180000);
  function start() { new MutationObserver(sched).observe(D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] }); sched(); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
  W.QEPcrSync = { count: function (text) { return count(text, table()); } };
})();
