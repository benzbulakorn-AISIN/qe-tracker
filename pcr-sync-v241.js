/* pcr-sync-v241 (replaces v240; v241: ✎ and 📋 sit at the right edge of the name cell) — v240 replaced pcr-sync-v239: the "PCR Status แยกตามผู้รับผิดชอบ (I/C)" table follows the latest SharePoint files
   for all three PCR types — no more typing.
     Customer  ← 2026_PCR Log Sheet (Customer).xlsx  sheet with "PCR No." + "SA_QA In-charge" + "Status"
     In-house  ← PCR_Internal.csv (SharePoint list PCR_Internal → ส่งออก → CSV)  "PCR_No" + "QA_InCharge" + "Status_PCR"
     Supplier  ← Y2026-PCR Log Sheet (Supplier).xlsx  sheet with "PCR No." + "QE / SA" + "Status"
   The file type is recognised from its columns, not its name.
   - 📄 เลือกไฟล์ (one or more) / drag files onto the table / 📁 ตั้งโฟลเดอร์ (Chrome/Edge File System Access, like Auto-backup):
     the newest file of each type is read when the PCR page opens and every 3 minutes; new numbers go in at once (no question).
   - 👥 ชื่อเรียกอื่น: extra names per person (e.g. Thai names) kept in localStorage ux_pcr_alias on this device only.
   - Counting: rows of the year in the table header (PCR No. "SAE26-…", "SAI26-…", "PQ26SA-…" → 2026); the in-charge cell is
     matched to each row's person (full name, first name or nickname from the app's people list QEPeople — e.g. "P'Natcha");
     Closed → Done · Delay … → Delay · Cancelled / Reject / blank → not counted · everything else active → On-plan.
   - Boxes of a type that has a file become read-only; click a number (or 📋 next to the name) to see that person's PCR list
     by type and status. The header note "On-plan N Items" is corrected automatically (core's own "ปรับหัวตาราง" link).
   - Numbers are written like typing (input + change) → saved by the app, listed in "ประวัติการแก้ไข", ↩ ย้อนกลับ works.
   Files are read in this browser only; PCR details stay in memory. Local settings: localStorage ux_pcr_seen2 / ux_pcr_last2,
   IndexedDB "ux-qe-pcr" (folder handle, shared with v239). Never qe_ / issue_tracker_ names (core syncs those). */
(function () {
  if (window.__qePcr240 || window.__qePcr241) return; window.__qePcr241 = true;
  var D = document, W = window, K = ['Done', 'On-plan', 'Delay'];
  function say(t) { try { if (typeof toast === 'function') toast(t); } catch (e) { /* ignore */ } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  function when(ms) { try { return new Date(ms).toLocaleString('th-TH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }
  function sp(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function up(s) { return sp(s).toUpperCase(); }
  function ymdFmt(d) { var s = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); try { if (typeof fmt === 'function') return fmt(s); } catch (e) { /* ignore */ } return s; }
  function dt(v) {   /* Excel serial, M/D/YYYY or free text */
    v = sp(v); if (!v || v === '-') return '';
    if (/^\d{5}(\.\d+)?$/.test(v) && +v > 30000 && +v < 80000) { var d = new Date(Date.UTC(1899, 11, 30) + Math.round(+v) * 864e5); return ymdFmt(new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())); }
    var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(v); if (m) return ymdFmt(new Date(+m[3], +m[1] - 1, +m[2]));
    return v;
  }
  function dtSort(v) {
    v = sp(v); if (/^\d{5}/.test(v)) return +v;
    var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(v); if (m) return (Date.UTC(+m[3], +m[1] - 1, +m[2]) - Date.UTC(1899, 11, 30)) / 864e5;
    return 9e9;
  }

  /* ---------- small readers: CSV and XLSX (ZIP + DecompressionStream, no library) ---------- */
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
  function inflate(u8) {
    var st = new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Response(st).arrayBuffer().then(function (b) { return new Uint8Array(b); });
  }
  function unzip(buf) {
    var u = new Uint8Array(buf), dv = new DataView(buf), e = -1, i;
    for (i = u.length - 22; i >= Math.max(0, u.length - 65600); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) return Promise.reject(new Error('ไม่ใช่ไฟล์ Excel (.xlsx)'));
    var n = dv.getUint16(e + 10, true), p = dv.getUint32(e + 16, true), files = {}, dec = new TextDecoder();
    for (i = 0; i < n; i++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      var method = dv.getUint16(p + 10, true), size = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
      var name = dec.decode(u.subarray(p + 46, p + 46 + nl));
      var start = off + 30 + dv.getUint16(off + 26, true) + dv.getUint16(off + 28, true);
      files[name] = { m: method, d: u.subarray(start, start + size) };
      p += 46 + nl + xl + cl;
    }
    return Promise.resolve(function (name) {
      var f = files[name]; if (!f) return Promise.resolve('');
      return (f.m === 8 ? inflate(f.d) : Promise.resolve(f.d)).then(function (b) { return dec.decode(b); });
    });
  }
  function xml(s) { return new DOMParser().parseFromString(s, 'application/xml'); }
  function tags(n, t) { return Array.prototype.slice.call(n.getElementsByTagNameNS('*', t)); }
  function colIdx(ref) { var m = /^[A-Z]+/.exec(ref || ''), c = 0, i; if (!m) return 0; for (i = 0; i < m[0].length; i++) c = c * 26 + m[0].charCodeAt(i) - 64; return c - 1; }
  function readXlsx(buf) {
    return unzip(buf).then(function (get) {
      return Promise.all([get('xl/workbook.xml'), get('xl/_rels/workbook.xml.rels'), get('xl/sharedStrings.xml')]).then(function (a) {
        var ss = a[2] ? tags(xml(a[2]), 'si').map(function (si) { return tags(si, 't').filter(function (t) { return t.parentNode.localName !== 'rPh'; }).map(function (t) { return t.textContent; }).join(''); }) : [];
        var rel = {}; tags(xml(a[1]), 'Relationship').forEach(function (r) { rel[r.getAttribute('Id')] = r.getAttribute('Target'); });
        var sheets = tags(xml(a[0]), 'sheet').map(function (s) {
          var t = rel[s.getAttribute('r:id') || s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id')] || '';
          t = t.replace(/^\//, ''); if (t.indexOf('xl/') !== 0) t = 'xl/' + t;
          return { name: s.getAttribute('name'), path: t };
        });
        return Promise.all(sheets.map(function (s) {
          return get(s.path).then(function (x) {
            var rows = [];
            if (x) tags(xml(x), 'row').forEach(function (r) {
              var row = [];
              tags(r, 'c').forEach(function (c) {
                var t = c.getAttribute('t'), v = tags(c, 'v')[0], val = '';
                if (t === 's' && v) val = ss[+v.textContent] || '';
                else if (t === 'inlineStr') val = tags(c, 't').map(function (z) { return z.textContent; }).join('');
                else if (v) val = v.textContent;
                row[colIdx(c.getAttribute('r'))] = val;
              });
              rows.push(Array.prototype.map.call(row, function (z) { return z == null ? '' : z; }));
            });
            return { name: s.name, rows: rows };
          });
        }));
      });
    });
  }

  /* ---------- the three sources ---------- */
  function headerAt(rows, need) {   /* first row (within 12) that holds every needed header */
    for (var i = 0; i < Math.min(12, rows.length); i++) {
      var H = (rows[i] || []).map(sp);
      if (need.every(function (n) { return H.indexOf(n) >= 0; })) return { i: i, H: H };
    }
    return null;
  }
  function stdStatus(s) { s = sp(s); return /^closed/i.test(s) ? 0 : /^on\s*plan/i.test(s) ? 1 : /^delay/i.test(s) ? 2 : -1; }
  function supStatus(s) { s = sp(s); if (!s || /cancel|reject/i.test(s)) return -1; return /^closed/i.test(s) ? 0 : /delay/i.test(s) ? 2 : 1; }
  var SRC = {
    cus: { label: 'Customer', re: /Customer/i, need: ['PCR No.', 'SA_QA In-charge', 'Status'], who: ['SA_QA In-charge'], st: 'Status', k: stdStatus,
      item: function (g) { return { part: g('Part name'), sub: [g('Customer_name'), g('Product'), g('Model'), g('Line') && 'ไลน์ ' + g('Line')], meta: [g('Change categories'), g('Section_In-charge') && 'Section ' + g('Section_In-charge'), g('Registeration date') && 'ลงทะเบียน ' + dt(g('Registeration date'))],
        due: [['Plan approve', dt(g('Plan_approve plan'))], ['Part approve', dt(g('Plan_approve part'))], ['Part approved', dt(g('Actual_approved part'))], ['SOP', dt(g('SOP_Implement date'))]], sort: g('Plan_approve part') || g('SOP_Implement date'), note: [g('QE_Note')] }; } },
    inh: { label: 'In-house', re: /In-house/i, need: ['PCR_No', 'QA_InCharge'], who: ['QA_InCharge', 'QA_InCharge_Person'], st: 'Status_PCR', st2: 'Cal_Status_PCR', k: stdStatus,
      item: function (g) { return { part: g('Part_Name'), sub: [g('Product'), g('Model'), g('Location_Line_Change') && 'ไลน์ ' + g('Location_Line_Change')], meta: [g('Change_Categories'), 'แจ้งโดย ' + (g('Issue_Dept') || '-') + (g('Issue_Incharge') ? ' / ' + g('Issue_Incharge') : ''), g('PCR_Issue_Date') && 'ออก ' + dt(g('PCR_Issue_Date'))],
        due: [['Due Implement', dt(g('Due_Implement'))], ['ทำแล้ว', dt(g('Actual_Implement'))], ['Follow', dt(g('Cal_Due_Follow_Schedule'))]], sort: g('Due_Implement'), note: [g('Next_Action'), g('Remark_Comment').length > 1 ? g('Remark_Comment') : ''] }; } },
    sup: { label: 'Supplier', re: /Supplier/i, need: ['PCR No.', 'QE / SA', 'Status'], who: ['QE / SA'], st: 'Status', k: supStatus,
      item: function (g) { return { part: g('PART NAME'), sub: [g('SUPPLIER NAME'), g('PRODUCT'), g('MODEL')], meta: [g('TYPE OF CHANGE'), g('EXPECTED CHANGE')],
        due: [['Plan approved', dt(g('Act. Plan approved'))], ['Part approve plan', dt(g('Master plan'))], ['Part approved', dt(g('Act. Part approved'))], ['Due', dt(g('Due date'))]], sort: g('Due date') || g('Master plan'), note: [g('Action'), g('Details update')] }; } }
  };
  var ORDER = ['cus', 'inh', 'sup'];
  /* turn a table of rows into plain records for one source */
  function records(key, rows) {
    var s = SRC[key], h = headerAt(rows, s.need); if (!h) return null;
    var H = h.H, ix = function (n) { return H.indexOf(n); }, iNo = ix(s.need[0]);
    return rows.slice(h.i + 1).filter(function (r) { return r && /^[A-Z]/i.test(sp(r[iNo])); }).map(function (r) {
      var g = function (n) { var i = ix(n); return i < 0 ? '' : sp(r[i]); };
      var st = g(s.st) || (s.st2 ? g(s.st2) : '');
      var rec = s.item(g);
      rec.no = g(s.need[0]); rec.st = st; rec.k = s.k(st);
      rec.who = s.who.map(g).join(' | ');
      if (key === 'inh' && g('PCR_Type') && !/in\s*house/i.test(g('PCR_Type'))) rec.k = -9;
      return rec;
    });
  }
  /* recognise a file and return {key, recs} list (an .xlsx can only be one type here) */
  function readAny(file) {
    if (/\.csv$/i.test(file.name)) return file.text().then(function (t) { var r = records('inh', parseCsv(t)); return r ? [{ key: 'inh', recs: r }] : []; });
    if (/\.xlsx$/i.test(file.name)) return file.arrayBuffer().then(readXlsx).then(function (sheets) {
      var out = [];
      ['cus', 'sup'].forEach(function (key) {
        if (out.length) return;
        sheets.some(function (sh) { var r = records(key, sh.rows); if (r && r.length) { out.push({ key: key, recs: r }); return true; } return false; });
      });
      return out;
    });
    return Promise.resolve([]);
  }

  /* ---------- the I/C table ---------- */
  function table() {
    var t = D.querySelectorAll('#viewMainJobs table.mj-tbl'), i;
    for (i = 0; i < t.length; i++) if (t[i].querySelector('input.mje-num') && /In-house/i.test(t[i].textContent || '')) return t[i];
    return null;
  }
  function groupOf(tb, key) {   /* data-gi + year of a PCR type's columns */
    var ins = tb ? tb.querySelectorAll('input.mje-num[data-k="0"]') : [], i;
    for (i = 0; i < ins.length; i++) {
      var l = ins[i].getAttribute('aria-label') || '', part = l.split('·')[1] || '';
      if (SRC[key].re.test(part)) { var y = /(20\d\d)/.exec(part); return { gi: ins[i].getAttribute('data-gi'), year: y ? y[1] : '' }; }
    }
    return null;
  }
  function people(tb) {
    var out = [], seen = {};
    Array.prototype.forEach.call(tb.querySelectorAll('input.mje-num[data-k="0"]'), function (inp) {
      var pi = inp.getAttribute('data-pi'); if (seen[pi]) return; seen[pi] = 1;
      var nick = sp(String(inp.getAttribute('aria-label') || '').split('·')[0]), full = '';
      try { full = (W.QEPeople && W.QEPeople.full && W.QEPeople.full(nick)) || ''; } catch (e) { full = ''; }
      full = up(full || nick);
      var al = (lsGet('ux_pcr_alias', {}) || {})[nick] || '';
      var names = [full, up(nick)].concat(String(al).split(/[,;\n]/).map(clean));
      var phrases = names.filter(function (k) { return k.indexOf(' ') > 0; });
      var keys = [full.split(' ')[0]].concat(names.filter(function (k) { return k && k.indexOf(' ') < 0; })).filter(function (k) { return k && k.length > 1; });
      out.push({ pi: pi, nick: nick, full: full, phrases: phrases, keys: keys });
    });
    return out;
  }
  /* "P'Mana", "N'Pak", "คุณมานะ", "พี่เอิร์น" → plain name; Thai letters and marks are kept */
  function clean(s) { return up(s).replace(/^(P|N|K|KHUN)['’.]\s*/, '').replace(/^(คุณ|พี่|น้อง)/, '').trim(); }
  function owner(ppl, cell) {
    var c = up(cell), toks = c.split(/[^\p{L}\p{M}\p{N}'’]+/u).map(clean).filter(Boolean), i, j;
    for (i = 0; i < ppl.length; i++) for (j = 0; j < ppl[i].phrases.length; j++) if (ppl[i].phrases[j] && c.indexOf(ppl[i].phrases[j]) >= 0) return ppl[i];
    for (i = 0; i < ppl.length; i++) for (j = 0; j < ppl[i].keys.length; j++) if (toks.indexOf(ppl[i].keys[j]) >= 0) return ppl[i];
    return null;
  }
  function box(pi, gi, k) { return D.querySelector('#viewMainJobs input.mje-num[data-pi="' + pi + '"][data-gi="' + gi + '"][data-k="' + k + '"]'); }
  function count(key, tb) {
    var d = DATA[key], g = groupOf(tb, key); if (!d || !g) return null;
    var yy = g.year.slice(2), ppl = people(tb), res = {}, list = {}, stat = { year: 0, team: 0, other: 0, skipped: 0 };
    ppl.forEach(function (p) { res[p.pi] = [0, 0, 0]; list[p.pi] = []; });
    d.recs.forEach(function (r) {
      if (r.k === -9) return;
      var m = /^\D*(\d{2})/.exec(r.no); if (!m || m[1] !== yy) return;
      stat.year++;
      var p = owner(ppl, r.who); if (!p) { stat.other++; return; }
      list[p.pi].push(r);
      if (r.k < 0) { stat.skipped++; return; }
      stat.team++; res[p.pi][r.k]++;
    });
    return { key: key, gi: g.gi, year: g.year, people: ppl, res: res, list: list, stat: stat };
  }

  /* ---------- apply (no question) ---------- */
  var DATA = {};
  function apply(key) {
    var tb = table(); if (!tb) return 0;
    var c = count(key, tb); if (!c) return 0;
    var changed = 0;
    c.people.forEach(function (p) {
      [0, 1, 2].forEach(function (k) {
        var b = box(p.pi, c.gi, k); if (!b || b.disabled) return;
        var v = String(c.res[p.pi][k]); if (String(+b.value || 0) === v) return;
        b.readOnly = false; b.value = v;
        b.dispatchEvent(new Event('input', { bubbles: true }));
        b.dispatchEvent(new Event('change', { bubbles: true }));
        changed++;
      });
    });
    var last = lsGet('ux_pcr_last2', {}) || {};
    last[key] = { at: Date.now(), file: DATA[key].name, mtime: DATA[key].mtime || 0, changed: changed, team: c.stat.team };
    lsSet('ux_pcr_last2', last);
    if (changed) setTimeout(fixNotes, 250);
    return changed;
  }
  function applyAll(keys, quiet) {
    var msg = [];
    keys.forEach(function (k) { var n = apply(k); if (n || !quiet) msg.push(SRC[k].label + (n ? ' เปลี่ยน ' + n + ' ช่อง' : ' ตรงแล้ว')); });
    if (msg.length) say('📥 PCR จาก SharePoint · ' + msg.join(' · ') + (msg.join('').indexOf('เปลี่ยน') >= 0 ? ' — อย่าลืม 💾 บันทึก ถ้าอยู่โหมดบันทึกเอง' : ''));
    lock(); paintBar();
  }
  /* core shows "หัวตารางเขียน On-plan N Items แต่…" with a fix link: press it */
  var fixing = 0;
  function fixNotes() {
    if (Date.now() - fixing < 800) return;
    var a = D.querySelector('#viewMainJobs a[data-mje="fixnote"]'); if (!a) return;
    fixing = Date.now(); a.click(); setTimeout(fixNotes, 400);
  }
  function load(files, quiet) {
    var got = [];
    return files.reduce(function (pr, f) {
      return pr.then(function () {
        return readAny(f).then(function (list) {
          list.forEach(function (x) { DATA[x.key] = { recs: x.recs, name: f.name, mtime: f.lastModified }; if (got.indexOf(x.key) < 0) got.push(x.key); });
          if (!list.length && !quiet) say('⚠ ไม่รู้จักไฟล์ “' + f.name + '” (ต้องเป็น PCR Log Sheet Customer/Supplier .xlsx หรือ PCR_Internal .csv)');
        }).catch(function (e) { if (!quiet) say('⚠ อ่านไฟล์ “' + f.name + '” ไม่ได้: ' + (e && e.message || e)); });
      });
    }, Promise.resolve()).then(function () { if (got.length) applyAll(got, quiet); return got; });
  }

  /* ---------- read-only boxes + click to see the list ---------- */
  function lock() {
    var tb = table(); if (!tb) return;
    ORDER.forEach(function (key) {
      var g = groupOf(tb, key); if (!g) return;
      var on = !!DATA[key] || !!(lsGet('ux_pcr_last2', {}) || {})[key];
      Array.prototype.forEach.call(tb.querySelectorAll('input.mje-num[data-gi="' + g.gi + '"]'), function (b) {
        if (on && !b.readOnly) { b.readOnly = true; b.classList.add('pc-lock'); b.title = 'ตัวเลขจากไฟล์ SharePoint ล่าสุด — กดเพื่อดูรายการ PCR'; }
      });
    });
  }
  D.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    var b = t.closest('#viewMainJobs input.mje-num.pc-lock'), d = t.closest('#viewMainJobs .pc-det');
    if (!b && !d) return;
    e.preventDefault(); e.stopPropagation();
    if (d) { details(d.getAttribute('data-pi'), null, '', d); return; }
    var key = null, tb = table(); ORDER.forEach(function (k) { var g = groupOf(tb, k); if (g && g.gi === b.getAttribute('data-gi')) key = k; });
    details(b.getAttribute('data-pi'), key, b.getAttribute('data-k'), b);
  }, true);
  /* the card hint under "PCR Status แยกตามผู้รับผิดชอบ" said "type numbers / use ▲▼": say what is true now */
  var HINT = "📥 ตัวเลขมาจากไฟล์ SharePoint ล่าสุด (ไม่ต้องกรอกเอง) · กดตัวเลขหรือ 📋 เพื่อดูรายการ PCR · ผลรวม สถานะ กราฟ และการ์ดด้านบนอัปเดตให้เอง";
  function fixHint() {
    var tb = table(); if (!tb || !tb.querySelector("input.pc-lock")) return;
    var ps = D.querySelectorAll("#viewMainJobs p"), i;
    for (i = 0; i < ps.length; i++) if (/พิมพ์ตัวเลขทับในช่อง/.test(ps[i].textContent || "") && ps[i].textContent !== HINT) ps[i].textContent = HINT;
  }
  /* no text selection on a read-only number: focus it (highlight) instead */
  D.addEventListener('mousedown', function (e) {
    var b = e.target && e.target.closest && e.target.closest('#viewMainJobs input.mje-num.pc-lock'); if (!b) return;
    e.preventDefault(); try { b.focus({ preventScroll: true }); } catch (_) { /* ignore */ }
  }, true);
  D.addEventListener('keydown', function (e) {
    var b = e.target; if (!b || !b.classList || !b.classList.contains('pc-lock') || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault(); b.click();
  });

  /* ---------- per-person list ---------- */
  var ov = null, from = null;
  function closeOv() { if (!ov) return; ov.remove(); ov = null; D.removeEventListener('keydown', onKey, true); if (from && from.isConnected) try { from.focus({ preventScroll: true }); } catch (_) { /* ignore */ } }
  function onKey(e) { if (ov && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeOv(); } }
  var KCLS = ['pc-k0', 'pc-k1', 'pc-k2'];
  function itemHtml(x) {
    var due = (x.due || []).filter(function (d) { return d[1]; }).map(function (d) { return esc(d[0]) + ' <b>' + esc(d[1]) + '</b>'; }).join(' · ');
    var notes = (x.note || []).filter(Boolean).map(function (n) { return '<div class="pc-r4">➡ ' + esc(n) + '</div>'; }).join('');
    return '<li class="pc-it" data-k="' + x.k + '"><div class="pc-r1"><b>' + esc(x.no) + '</b><span class="pc-st2 ' + (KCLS[x.k] || 'pc-kx') + '">' + esc(x.st || '—') + '</span></div>' +
      '<div class="pc-r2">' + esc([x.part].concat(x.sub || []).filter(Boolean).join(' · ')) + '</div>' +
      ((x.meta || []).filter(Boolean).length ? '<div class="pc-r3">' + esc(x.meta.filter(Boolean).join(' · ')) + '</div>' : '') +
      (due ? '<div class="pc-r3">' + due + '</div>' : '') + notes + '</li>';
  }
  function details(pi, key, k, opener) {
    var tb = table(); if (!tb) return;
    var have = ORDER.filter(function (x) { return DATA[x]; });
    if (!have.length) { say(dirName ? 'กด 🔐 อนุญาตอ่านโฟลเดอร์ก่อน' : 'เลือกไฟล์จาก SharePoint ก่อน (📄 เลือกไฟล์ หรือ 📁 ตั้งโฟลเดอร์)'); return; }
    if (!key || !DATA[key]) key = have[0];
    var cs = {}; have.forEach(function (x) { cs[x] = count(x, tb); });
    var p = people(tb).filter(function (x) { return x.pi === String(pi); })[0]; if (!p) return;
    closeOv(); from = opener || null;
    ov = D.createElement('div'); ov.className = 'pc-ov';
    ov.innerHTML = '<section class="pc-md pc-wide" role="dialog" aria-modal="true" aria-labelledby="pcT">' +
      '<header class="pc-hd"><h2 id="pcT">📋 PCR ' + esc(cs[key] ? cs[key].year : '') + ' · ' + esc(p.nick) + '</h2><button type="button" class="pc-x" data-pc="x" aria-label="ปิด">✕</button></header>' +
      '<div class="pc-tabs" role="tablist" aria-label="ประเภท PCR">' + have.map(function (x) {
        var n = cs[x] ? cs[x].list[pi].filter(function (r) { return r.k >= 0; }).length : 0;
        return '<button type="button" role="tab" class="pc-tab" data-t="' + x + '" aria-selected="' + (x === key) + '">' + SRC[x].label + ' <span>' + n + '</span></button>';
      }).join('') + '</div><div class="pc-body"></div>' +
      '<p class="pc-src"></p><footer class="pc-ft"><button type="button" class="btn-g" data-pc="x">ปิด</button></footer></section>';
    D.body.appendChild(ov);
    function show(x, kk) {
      Array.prototype.forEach.call(ov.querySelectorAll('.pc-tab'), function (t) { t.setAttribute('aria-selected', String(t.getAttribute('data-t') === x)); });
      var c = cs[x], items = (c ? c.list[pi] : []).slice().sort(function (a, b) { var o = [2, 1, 0, -1]; return o.indexOf(a.k) - o.indexOf(b.k) || dtSort(a.sort) - dtSort(b.sort); });
      var n = [0, 0, 0], cancelled = 0; items.forEach(function (r) { if (r.k >= 0) n[r.k]++; else cancelled++; });
      var act = items.filter(function (r) { return r.k >= 0; });
      ov.querySelector('.pc-body').innerHTML = '<div class="pc-fl" role="group" aria-label="กรองตามสถานะ"><button type="button" class="pc-f" data-f="" aria-pressed="' + (kk === '' || kk == null) + '">ทั้งหมด ' + act.length + '</button>' +
        [2, 1, 0].map(function (z) { return '<button type="button" class="pc-f" data-f="' + z + '" aria-pressed="' + (String(kk) === String(z)) + '">' + K[z] + ' ' + n[z] + '</button>'; }).join('') +
        (cancelled ? '<button type="button" class="pc-f" data-f="-1" aria-pressed="false">Cancelled ' + cancelled + '</button>' : '') + '</div>' +
        '<ol class="pc-list">' + (items.length ? items.map(itemHtml).join('') : '<li class="pc-empty">ไม่มี PCR ' + esc(SRC[x].label) + ' ปี ' + esc(c ? c.year : '') + ' ของ ' + esc(p.nick) + ' ในไฟล์ล่าสุด</li>') + '</ol>';
      ov.querySelector('.pc-src').textContent = 'จากไฟล์ ' + DATA[x].name + (DATA[x].mtime ? ' · ' + when(DATA[x].mtime) : '') + ' · อ่านในเครื่องนี้เท่านั้น';
      filter(kk == null ? '' : String(kk));
    }
    function filter(f) {
      Array.prototype.forEach.call(ov.querySelectorAll('.pc-f'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-f') === f)); });
      Array.prototype.forEach.call(ov.querySelectorAll('.pc-it'), function (li) { var k2 = li.getAttribute('data-k'); li.style.display = f === '' ? (+k2 >= 0 ? '' : 'none') : (f === '-1' ? (+k2 < 0 ? '' : 'none') : (k2 === f ? '' : 'none')); });
    }
    ov.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-pc],[data-f],[data-t]');
      if (e.target === ov || (b && b.getAttribute('data-pc') === 'x')) { closeOv(); return; }
      if (b && b.hasAttribute('data-t')) show(b.getAttribute('data-t'), '');
      else if (b && b.hasAttribute('data-f')) filter(b.getAttribute('data-f'));
    });
    D.addEventListener('keydown', onKey, true);
    show(key, k);
    setTimeout(function () { var x = ov && ov.querySelector('.pc-tab[aria-selected="true"]'); if (x) x.focus(); }, 30);
  }

  /* ---------- watched folder ---------- */
  var canDir = typeof W.showDirectoryPicker === 'function' && !!W.indexedDB && typeof DecompressionStream === 'function';
  function idb(mode, fn) {
    return new Promise(function (res, rej) {
      var o = indexedDB.open('ux-qe-pcr', 1);
      o.onupgradeneeded = function () { o.result.createObjectStore('kv'); };
      o.onerror = function () { rej(o.error); };
      o.onsuccess = function () { var t = o.result.transaction('kv', mode), s = t.objectStore('kv'), q = fn(s); t.oncomplete = function () { res(q && q.result); o.result.close(); }; t.onerror = function () { rej(t.error); }; };
    });
  }
  function getDir() { return canDir ? idb('readonly', function (s) { return s.get('dir'); }).catch(function () { return null; }) : Promise.resolve(null); }
  var dirState = '', dirName = '', scanning = false;
  function guess(name) { return /\.csv$/i.test(name) ? 'inh' : /customer/i.test(name) ? 'cus' : /supplier/i.test(name) ? 'sup' : ''; }
  function pickDir() {
    W.showDirectoryPicker({ id: 'qe-pcr', mode: 'read' }).then(function (h) {
      return idb('readwrite', function (s) { return s.put(h, 'dir'); }).then(function () { dirName = h.name; lsSet('ux_pcr_seen2', {}); say('📁 ตั้งโฟลเดอร์ “' + h.name + '” แล้ว'); scan(true); });
    }).catch(function (e) { if (e && e.name !== 'AbortError') say('⚠ เลือกโฟลเดอร์นี้ไม่ได้ ลองสร้างโฟลเดอร์ใหม่'); });
  }
  function scan(userAsked) {
    if (scanning) return Promise.resolve(); scanning = true;
    return getDir().then(function (h) {
      if (!h) { dirState = ''; return; }
      dirName = h.name;
      return h.queryPermission({ mode: 'read' }).then(function (p) {
        if (p === 'granted') return p;
        return userAsked ? h.requestPermission({ mode: 'read' }) : p;
      }).then(function (p) {
        if (p !== 'granted') { dirState = 'ask'; return; }
        dirState = 'ok';
        var it = h.values(), files = [];
        function next() { return it.next().then(function (r) { if (r.done) return; if (r.value.kind === 'file' && /\.(csv|xlsx)$/i.test(r.value.name) && !/^~\$/.test(r.value.name) && guess(r.value.name)) files.push(r.value); return next(); }); }
        return next().then(function () { return Promise.all(files.map(function (f) { return f.getFile(); })); }).then(function (list) {
          var best = {}; list.forEach(function (f) { var k = guess(f.name); if (!best[k] || f.lastModified > best[k].lastModified) best[k] = f; });
          var seen = lsGet('ux_pcr_seen2', {}) || {}, todo = [];
          Object.keys(best).forEach(function (k) {
            var f = best[k], s = seen[k];
            if (userAsked || !DATA[k] || !s || s.name !== f.name || s.mtime !== f.lastModified) { todo.push(f); seen[k] = { name: f.name, mtime: f.lastModified }; }
          });
          lsSet('ux_pcr_seen2', seen);
          if (!todo.length) { if (userAsked) say('ไม่มีไฟล์ใหม่ในโฟลเดอร์ “' + h.name + '”'); return; }
          return load(todo, !userAsked);
        });
      });
    }).catch(function () { dirState = 'ask'; }).then(function () { scanning = false; paintBar(); lock(); });
  }

  /* ---------- bar above the table ---------- */
  function paintBar() {
    var bar = D.querySelector('.pc-bar'); if (!bar) return;
    var last = lsGet('ux_pcr_last2', {}) || {};
    var t = ORDER.map(function (k) { var l = last[k]; return SRC[k].label + (DATA[k] ? ' ✓' : l ? ' ✓' : ' —') + (l ? ' ' + when(l.at) : ''); }).join(' · ');
    if (dirName) t += ' · โฟลเดอร์ “' + dirName + '”' + (dirState === 'ok' ? ' (เช็คทุก 3 นาที)' : '');
    var st = bar.querySelector('.pc-st'); if (st && st.textContent !== t) st.textContent = t;
    var ask = bar.querySelector('[data-pc="perm"]'); if (ask) ask.style.display = dirState === 'ask' ? '' : 'none';
    var dir = bar.querySelector('[data-pc="dir"]'); if (dir) dir.textContent = dirName ? '📁 เปลี่ยนโฟลเดอร์' : '📁 ตั้งโฟลเดอร์ (เช็คอัตโนมัติ)';
  }
  function addBar() {
    var tb = table(); if (!tb) return;
    var host = tb.closest('.mj-tw') || tb; if (!host.parentNode || host.parentNode.querySelector(':scope > .pc-bar')) return;
    var bar = D.createElement('div'); bar.className = 'pc-bar'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'PCR จาก SharePoint');
    bar.innerHTML = '<b class="pc-tt">📥 PCR จาก SharePoint</b>' +
      '<button type="button" class="btn-g pc-b" data-pc="file" title="เลือกได้หลายไฟล์: PCR Log Sheet (Customer).xlsx · PCR_Internal.csv · PCR Log Sheet (Supplier).xlsx (หรือลากไฟล์มาวางที่ตาราง)">📄 เลือกไฟล์</button>' +
      (canDir ? '<button type="button" class="btn-g pc-b" data-pc="dir" title="เลือกโฟลเดอร์ที่เก็บไฟล์ทั้ง 3 ครั้งเดียว ระบบจะอ่านไฟล์ใหม่ให้เองขณะเปิดหน้านี้"></button>' +
        '<button type="button" class="btn-g pc-b pc-warn" data-pc="perm" style="display:none">🔐 อนุญาตอ่านโฟลเดอร์</button>' : '') +
      '<button type="button" class="btn-g pc-b" data-pc="alias" title="ชื่อเล่น / ชื่อไทย ที่ใช้ในไฟล์ Excel เช่น P\'Mana, มานะ (เก็บในเครื่องนี้เท่านั้น)">👥 ชื่อเรียกอื่น</button>' +
      '<span class="pc-st" aria-live="polite"></span><input type="file" accept=".csv,.xlsx" multiple class="pc-file" hidden>';
    host.parentNode.insertBefore(bar, host);
    paintBar();
  }
  function addDetailButtons() {
    var tb = table(); if (!tb) return;
    people(tb).forEach(function (p) {
      var inp = tb.querySelector('input.mje-num[data-pi="' + p.pi + '"]'), td = inp && inp.closest('tr') && inp.closest('tr').querySelector('td.nm');
      if (!td) return;
      var box2 = td.querySelector(':scope > .pc-acts'), pen = td.querySelector('.mje-ic');
      if (box2 && pen && pen.parentNode !== box2) box2.insertBefore(pen, box2.firstChild);
      if (box2) return;
      var b = D.createElement('button'); b.type = 'button'; b.className = 'pc-det'; b.setAttribute('data-pi', p.pi);
      b.textContent = '📋'; b.title = 'ดูรายการ PCR ของ ' + p.nick + ' (Customer · In-house · Supplier)'; b.setAttribute('aria-label', b.title);
      /* ✎ (core) and 📋 together in one box at the right edge of the name cell */
      box2 = D.createElement('span'); box2.className = 'pc-acts';
      if (pen) box2.appendChild(pen);
      box2.appendChild(b);
      td.insertBefore(box2, td.firstChild);
    });
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.pc-bar [data-pc]'); if (!b) return;
    var k = b.getAttribute('data-pc');
    if (k === 'file') b.closest('.pc-bar').querySelector('.pc-file').click();
    else if (k === 'dir') pickDir();
    else if (k === 'perm') scan(true);
    else if (k === 'alias') aliasBox(b);
  });
  D.addEventListener('change', function (e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains('pc-file')) { load(Array.prototype.slice.call(t.files || []), false); t.value = ''; }
  });
  function dropZone(e) { var t = e.target; return t && t.closest && (t.closest('.pc-bar') || t.closest('#viewMainJobs .mj-tw')); }
  function hasFile(e) { var dt2 = e.dataTransfer; return dt2 && Array.prototype.indexOf.call(dt2.types || [], 'Files') >= 0; }
  D.addEventListener('dragover', function (e) { if (!dropZone(e) || !hasFile(e) || !table()) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; var bar = D.querySelector('.pc-bar'); if (bar) bar.classList.add('pc-drop'); });
  D.addEventListener('dragleave', function (e) { if (!dropZone(e)) return; var bar = D.querySelector('.pc-bar'); if (bar) bar.classList.remove('pc-drop'); });
  D.addEventListener('drop', function (e) {
    if (!dropZone(e) || !hasFile(e) || !table()) return;
    e.preventDefault(); e.stopPropagation();
    var bar = D.querySelector('.pc-bar'); if (bar) bar.classList.remove('pc-drop');
    load(Array.prototype.slice.call(e.dataTransfer.files || []), false);
  }, true);

  /* ---------- 👥 other names used in the files (this device only) ---------- */
  function aliasBox(opener) {
    var tb = table(); if (!tb) return;
    var al = lsGet('ux_pcr_alias', {}) || {}, ppl = people(tb);
    closeOv(); from = opener || null;
    ov = D.createElement('div'); ov.className = 'pc-ov';
    ov.innerHTML = '<section class="pc-md" role="dialog" aria-modal="true" aria-labelledby="pcT"><header class="pc-hd"><h2 id="pcT">👥 ชื่อเรียกอื่นในไฟล์</h2><button type="button" class="pc-x" data-pc="x" aria-label="ปิด">✕</button></header>' +
      '<p class="pc-src">ระบบรู้จักชื่อจริง ชื่อเล่น และคำนำหน้า P\' / N\' / คุณ / พี่ / น้อง อยู่แล้ว ใส่เพิ่มเฉพาะชื่อที่ต่างออกไป คั่นด้วยจุลภาค · เก็บในเครื่องนี้เท่านั้น</p>' +
      ppl.map(function (p) { return '<label class="pc-al"><b>' + esc(p.nick) + '</b><small>' + esc(p.full) + '</small><input type="text" data-nick="' + esc(p.nick) + '" value="' + esc(al[p.nick] || '') + '" placeholder="เช่น ' + esc(p.nick) + ', ชื่อภาษาไทย"></label>'; }).join('') +
      '<footer class="pc-ft"><button type="button" class="btn-g" data-pc="x">ยกเลิก</button><button type="button" class="btn-p" data-pc="save">บันทึกชื่อ</button></footer></section>';
    D.body.appendChild(ov);
    ov.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-pc]');
      if (e.target === ov || (b && b.getAttribute('data-pc') === 'x')) { closeOv(); return; }
      if (b && b.getAttribute('data-pc') === 'save') {
        var nw = {}; Array.prototype.forEach.call(ov.querySelectorAll('input[data-nick]'), function (i) { var v = sp(i.value); if (v) nw[i.getAttribute('data-nick')] = v; });
        lsSet('ux_pcr_alias', nw); closeOv();
        var have = ORDER.filter(function (k) { return DATA[k]; });
        if (have.length) applyAll(have, false); else say('บันทึกชื่อแล้ว');
      }
    });
    D.addEventListener('keydown', onKey, true);
    setTimeout(function () { var i = ov && ov.querySelector('input[data-nick]'); if (i) i.focus(); }, 30);
  }

  /* ---------- wiring ---------- */
  var tm = 0, wasShown = false;
  function sched() {
    if (tm) return;
    tm = setTimeout(function () {
      tm = 0; addBar(); addDetailButtons(); lock(); fixHint();
      if (D.querySelector('#viewMainJobs a[data-mje="fixnote"]') && ORDER.some(function (k) { return DATA[k]; })) fixNotes();
      var tb = table(), shown = !!(tb && tb.getClientRects().length);
      if (shown && !wasShown && canDir) scan(false);
      wasShown = shown;
    }, 120);
  }
  setInterval(function () { var tb = table(); if (canDir && !D.hidden && tb && tb.getClientRects().length) scan(false); }, 180000);
  function start() { new MutationObserver(sched).observe(D.body, { childList: true, subtree: true }); sched(); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
  W.QEPcrSync = { load: load, data: function () { return DATA; }, count: function (k) { return count(k, table()); } };
})();
