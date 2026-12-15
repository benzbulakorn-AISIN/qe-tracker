/* connect-v238: work with the company tools — Outlook (mail + calendar), Excel, phone share.
   Nothing is sent or saved by this file: it opens the company app with the text filled in (the user presses send),
   copies to the clipboard, or downloads a calendar file.
   1) The app's own "📤 แชร์งาน → LINE / Microsoft Teams" dialog (row ⋯ → 📤) gets 3 more destinations:
      ✉️ ส่งอีเมล (Outlook) · 📅 เพิ่มลงปฏิทิน Outlook (.ics, due date) · 🔗 คัดลอกลิงก์งาน.
      (An Outlook-on-the-web calendar link was tried and dropped: the company tenant answered error 440.)
      They use the message in that dialog (#shTxt), so edits made there are kept.
      Task links use the app's own format .../qe-tracker/#job=<id> (core opens the task; quick-update-v231 shows "อัปเดตงาน").
   2) Tracker ••• เพิ่มเติม → แชร์ → "📋 คัดลอกตาราง (วางใน Excel / อีเมล)": the rows shown now, as a formatted table + links.
   3) Today ⋯ → "✉️ ส่งสรุปวันนี้ทางอีเมล" / "📲 แชร์สรุปวันนี้" (phones) — text of the app's own 📋 คัดลอกสรุป.
   Reads the Tracker list (global `data`) only. No data / storage / Supabase changes. Rollback: remove the <script> line from index.html. */
(function () {
  if (window.__qeConnect238) return; window.__qeConnect238 = true;
  var D = document, W = window;
  function items() { try { return (typeof data !== 'undefined' && Array.isArray(data)) ? data : []; } catch (e) { return []; } }
  function find(id) { var a = items(), n = Number(id), i; for (i = 0; i < a.length; i++) if (Number(a[i].id) === n) return a[i]; return null; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '')); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function today() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function fmtD(s) { try { if (typeof fmt === 'function') return fmt(s); } catch (e) { /* ignore */ } return s || '—'; }
  function curDue(it) {
    try { if (W.QEData && W.QEData.currentDue) return W.QEData.currentDue(it) || ''; } catch (e) { /* ignore */ }
    var r = it && Array.isArray(it.revs) ? it.revs : [];
    return (r.length && r[r.length - 1] && r[r.length - 1].date) || (it && it.due) || '';
  }
  function first(s, n) { s = (String(s || '').split(/\r?\n/).filter(function (x) { return x.trim(); })[0] || '').trim(); return n && s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function say(t) { try { if (typeof toast === 'function') toast(t); } catch (e) { /* ignore */ } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* same link format as core (#job=<id>) */
  function link(id) { return location.origin + location.pathname + '#job=' + encodeURIComponent(id); }
  function done(it) { return /done/i.test(String(it && it.status || '')); }
  function dueState(it) {
    var d = parse(curDue(it)); if (!d || done(it)) return '';
    var n = Math.round((d - today()) / 864e5);
    return n < 0 ? 'เลยกำหนด ' + (-n) + ' วัน' : n === 0 ? 'ครบวันนี้' : 'อีก ' + n + ' วัน';
  }

  /* ---------- clipboard / open helpers ---------- */
  function legacyCopy(t) {
    var a = D.createElement('textarea'); a.value = t; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    D.body.appendChild(a); a.select(); var ok = false; try { ok = D.execCommand('copy'); } catch (e) { ok = false; } a.remove();
    if (!ok) W.prompt('คัดลอก (Ctrl+C):', t);
    return ok;
  }
  function copyText(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(function () { return true; }, function () { return legacyCopy(t); });
    return Promise.resolve(legacyCopy(t));
  }
  /* new tab, like core's own mailto links: a same-tab mailto fires beforeunload, and core asks "leave page?" when edits are unsaved */
  function go(url) { var a = D.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; D.body.appendChild(a); a.click(); a.remove(); }
  function openTab(url) { var w = W.open(url, '_blank', 'noopener'); if (!w) go(url); }
  function openMail(subject, body) {
    var crlf = function (s) { return String(s).replace(/\r?\n/g, '\r\n'); };
    var url = 'mailto:?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(crlf(body));
    if (url.length > 1900) {   /* long Thai text can be cut by the mail app: put it on the clipboard instead */
      return copyText(body).then(function () {
        go('mailto:?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(crlf('(กด Ctrl+V เพื่อวางรายละเอียดที่คัดลอกไว้)\n\n')));
        say('📋 ข้อความยาว — คัดลอกไว้แล้ว กด Ctrl+V ในอีเมล');
        return 'clip';
      });
    }
    go(url); return Promise.resolve('ok');
  }
  function download(name, text, type) {
    var b = new Blob([text], { type: type }), u = URL.createObjectURL(b), a = D.createElement('a');
    a.href = u; a.download = name; D.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
  }

  /* ---------- calendar ---------- */
  function icsEsc(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function fold(line) {   /* RFC 5545: max 75 octets per line, never split a UTF-8 character */
    var out = [], cur = '', bytes = 0, limit = 73;
    for (var i = 0; i < line.length; i++) {
      var ch = line[i], code = line.charCodeAt(i);
      if (code >= 0xD800 && code <= 0xDBFF && i + 1 < line.length) ch += line[++i];
      var b = unescape(encodeURIComponent(ch)).length;
      if (bytes + b > limit) { out.push(cur); cur = ''; bytes = 0; limit = 72; }
      cur += ch; bytes += b;
    }
    out.push(cur);
    return out.join('\r\n ');
  }
  function dueDates(it) { var d = parse(curDue(it)) || today(); return [d, new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)]; }
  function ics(it, text) {
    var dd = dueDates(it), dt = function (x) { return ymd(x).replace(/-/g, ''); };
    var now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//QE Electronics//QE Tracker//TH', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT', 'UID:qe-job-' + it.id + '-' + dt(dd[0]) + '@qe-tracker', 'DTSTAMP:' + now,
      'DTSTART;VALUE=DATE:' + dt(dd[0]), 'DTEND;VALUE=DATE:' + dt(dd[1]),
      fold('SUMMARY:' + icsEsc('[QE] ครบกำหนด: ' + first(it.issue, 90))), fold('DESCRIPTION:' + icsEsc(text)), fold('URL:' + link(it.id)),
      'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc('QE: ครบกำหนดพรุ่งนี้'), 'TRIGGER:-PT15H', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n') + '\r\n';
  }

  /* ---------- 1) more destinations in the app's own "📤 แชร์งาน" dialog ---------- */
  var lastId = '';
  D.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('[data-v63="share"]');
    if (b && b.getAttribute('data-id')) lastId = b.getAttribute('data-id');
  }, true);
  var EXTRA = [
    ['mail', '✉️ ส่งอีเมล (Outlook)', 'เปิด Outlook พร้อมข้อความนี้ · ใส่ผู้รับเอง'],
    ['ics', '📅 เพิ่มลงปฏิทิน Outlook', 'ไฟล์ .ics วันครบกำหนด · เปิดแล้วกดบันทึก'],
    ['link', '🔗 คัดลอกลิงก์งาน', 'คนที่กดลิงก์จะเปิดงานนี้ได้ทันที']
  ];
  function enhanceShare() {
    var mds = D.querySelectorAll('.v63-md'), i;
    for (i = 0; i < mds.length; i++) {
      var box = mds[i].querySelector('.v63-sbtn');
      if (!box || !mds[i].querySelector('#shTxt') || box.querySelector('.cn-s')) continue;
      EXTRA.forEach(function (x) {
        var b = D.createElement('button'); b.type = 'button'; b.className = 'cn-s'; b.setAttribute('data-cn', x[0]);
        b.appendChild(D.createTextNode(x[1]));
        var s = D.createElement('small'); s.textContent = x[2]; b.appendChild(s);
        box.appendChild(b);
      });
    }
  }
  D.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.v63-md .cn-s'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var md = b.closest('.v63-md'), ta = md.querySelector('#shTxt'), text = ta ? ta.value : '';
    var m = /#job=(\d{5,20})/.exec(text), it = find((m && m[1]) || lastId), out = md.querySelector('#shMsg');
    var note = function (t) { if (out) out.textContent = t; else say(t); };
    if (!it) { note('ไม่พบงานนี้ในรายการ'); return; }
    var k = b.getAttribute('data-cn'), title = first(it.issue, 90);
    if (k === 'mail') openMail('[QE Tracker] ' + title, text).then(function (r) { note(r === 'clip' ? '✉️ เปิดอีเมลแล้ว · ข้อความยาวจึงคัดลอกไว้ — กด Ctrl+V' : '✉️ เปิดอีเมลแล้ว — ใส่ผู้รับแล้วกดส่ง'); });
    else if (k === 'ics') { download('qe-job-' + it.id + '.ics', ics(it, text), 'text/calendar;charset=utf-8'); note('📅 ดาวน์โหลดไฟล์ปฏิทินแล้ว — เปิดไฟล์ (มุมขวาบน) แล้วกด Save ใน Outlook'); }
    else if (k === 'link') copyText(link(it.id)).then(function () { note('🔗 คัดลอกลิงก์งานแล้ว — วางใน Teams / LINE / อีเมลได้เลย'); });
  }, true);

  /* ---------- 2) copy the visible table ---------- */
  function copyTable() {
    var rows = Array.prototype.filter.call(D.querySelectorAll('#tb tr[data-id]'), function (tr) { return tr.getClientRects().length > 0; });
    var list = rows.map(function (tr) { return find(tr.getAttribute('data-id')); }).filter(Boolean);
    if (!list.length) { say('ไม่มีรายการให้คัดลอก'); return; }
    var head = ['#', 'วันที่แจ้ง', 'ผู้รับผิดชอบ', 'ประเภท', 'ปัญหา', 'มาตรการ', 'Due Date', 'สถานะกำหนด', 'สถานะ', '%', 'ลิงก์'];
    var body = list.map(function (it, i) {
      return [i + 1, fmtD(it.date), it.owner || '', it.pri || '', String(it.issue || '').trim(), String(it.cm || '').trim(), fmtD(curDue(it)),
        dueState(it), done(it) ? 'Done' : (it.status || ''), (it.progress === '' || it.progress == null) ? '' : it.progress, link(it.id)];
    });
    var tsv = [head].concat(body).map(function (r) { return r.map(function (c) { return String(c).replace(/\t/g, ' ').replace(/\r?\n/g, ' / '); }).join('\t'); }).join('\r\n');
    var td = 'border:1px solid #cbd5e1;padding:4px 6px;vertical-align:top;font-family:Tahoma,Arial,sans-serif;font-size:10pt';
    var html = '<table style="border-collapse:collapse"><thead><tr>' + head.map(function (h) { return '<th style="' + td + ';background:#4f46e5;color:#fff">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      body.map(function (r) {
        return '<tr>' + r.map(function (c, j) {
          var s = td + (j === 7 && /เลย/.test(c) ? ';color:#b91c1c;font-weight:bold' : j === 7 && /วันนี้/.test(c) ? ';color:#b45309;font-weight:bold' : '');
          var v = j === 10 ? '<a href="' + esc(c) + '">เปิดงาน</a>' : esc(c).replace(/\r?\n/g, '<br>');
          return '<td style="' + s + '">' + v + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table>';
    var ok = function () { say('📋 คัดลอก ' + list.length + ' รายการแล้ว — วางใน Excel / อีเมล / Teams ได้เลย'); };
    try {
      if (W.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
        navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([tsv], { type: 'text/plain' }) })])
          .then(ok, function () { copyText(tsv).then(ok); });
        return;
      }
    } catch (e) { /* fall back */ }
    copyText(tsv).then(ok);
  }
  function addTableItem() {
    var grp = D.querySelector('#qe126MorePop .qe126-grp[aria-label="แชร์"]');
    if (!grp || grp.querySelector('.cn-tbl')) return;
    var b = D.createElement('button'); b.type = 'button'; b.className = 'qe126-item cn-tbl';
    b.textContent = '📋 คัดลอกตาราง (วางใน Excel / อีเมล)';
    b.title = 'คัดลอกรายการที่แสดงอยู่ตอนนี้ พร้อมลิงก์เปิดแต่ละงาน';
    b.addEventListener('click', function () { try { if (W.QE126Toolbar) W.QE126Toolbar.closeMenus(); } catch (e) { /* ignore */ } copyTable(); });
    grp.appendChild(b);
  }

  /* ---------- 3) Today: summary by e-mail / share ---------- */
  function summary() { try { return String(W.QEDailySummary.build() || '').replace(/\r\n/g, '\n'); } catch (e) { return ''; } }
  function addTodayItems() {
    var pop = D.querySelector('#viewToday .tx-pop'); if (!pop || pop.querySelector('.cn-td')) return;
    var hr = pop.querySelector('hr');
    var mk = function (k, t) { var b = D.createElement('button'); b.type = 'button'; b.className = 'cn-td'; b.setAttribute('data-cn-td', k); b.textContent = t; pop.insertBefore(b, hr || null); };
    mk('mail', '✉️ ส่งสรุปวันนี้ทางอีเมล');
    if (navigator.share) mk('share', '📲 แชร์สรุปวันนี้ (LINE / แอปอื่น)');
  }
  D.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.cn-td'); if (!b) return;
    var t = summary(); if (!t) { say('ยังไม่มีสรุป ลองกด ↻ รีเฟรช'); return; }
    var m = b.closest('.tx-menu'); if (m) setTimeout(function () { m.open = false; }, 0);
    if (b.getAttribute('data-cn-td') === 'share') navigator.share({ title: 'สรุปงาน QE', text: t }).catch(function () { /* cancelled */ });
    else openMail('[QE Tracker] ' + (first(t, 80) || 'สรุปงานวันนี้'), t);
  });

  /* ---------- wiring ---------- */
  var tm = 0;
  function sched() { if (!tm) tm = setTimeout(function () { tm = 0; try { enhanceShare(); addTableItem(); addTodayItems(); } catch (e) { /* ignore */ } }, 60); }
  function start() { new MutationObserver(sched).observe(D.body, { childList: true, subtree: true }); sched(); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
  W.QEConnect = { copyTable: copyTable, link: link };
})();
