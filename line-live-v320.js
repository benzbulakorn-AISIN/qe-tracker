/* line-live-v320 (from v312): an hour with more than one part also carries its parts, s[9] = [[part, plan, good, NG (-1 = not known)]]. Older pages ignore it */
/* line-live-v294 (from v293): hardens parseBook() with flexible header-scanning on rows 4-10, resilient night-shift detection, and optional Scrap_AS0xxx.json %NG passthrough into build(days, true, scrap).
   v293 (from v288): matches the Power Automate Top 200 cutoff (>= 200 rows) and uses production Date (falling back to Created) for the scrap cutoff boundary.
   v288 (from v287): %NG comes from the MFG scrap lists (Scrap_AS0xxx.json, second flow): pieces of type In-Process Defect / (good + NG), the formula of the MFG quality sheet.
     A production day with no scrap row of any type counts as "not entered", never as 0%.
   v287: gaps() tells which lines have no numbers and why; a file may also be {"value":[...]}. hourly production numbers of the ABS lines, on every page.
   - One PC reads the files a Power Automate flow leaves in a OneDrive folder ("QE-Line", one AS0xxx.json per line), keeps only numbers,
     model codes and the stop reasons chosen from the MFG list, and shares that small summary with the team.
     People's names, remarks and links in the files are never read into the summary.
   - Lines without a list (hand-filled workbook): AS0xxx_yyyy-MM.xlsx in the same folder, sheets 01-31; only numbers and part codes are read.
   - Every hour carries a mark: entered or corrected after the hour was over (1) or not (0). Closed shifts are kept for comparison.
   - Cloud: one row, countermeasure-voline:all, overwritten (at most every 30 minutes, only when something changed).
   - The Virtual Office shows it through window.QELineLive. */
(function () {
  'use strict';
  if (window.QELineLive) return;
  var W = window, D = document, KEY = 'countermeasure-voline:all', SHARE_MS = 30 * 60000, READ_MS = 60000, PULL_MS = 120000, HOUR = 3600000, KEEP = 40 * 24 * HOUR;
  var canDir = !W.QEGuest && typeof W.showDirectoryPicker === 'function' && !!W.indexedDB;
  var lines = {}, own = {}, seen = {}, info = {}, looked = false, subs = [], dir = null, dirState = canDir ? 'none' : 'off', dirErr = '', reading = false, pulling = false, lastPull = 0, lastCloud = '', lastSent = '', sentAt = 0, sharedAt = 0;
  var api = W.QELineLive = { get: get, all: function () { return lines; }, on: function (f) { subs.push(f); }, pick: pick, connect: connect, refresh: refresh, status: status, parse: parse, parseBook: parseBook, slotEnd: slotEnd, gaps: gaps, parseScrap: parseScrap };

  function num(v) { var n = parseFloat(v); return isFinite(n) ? n : 0; }
  function r1(n) { return Math.round(n * 10) / 10; }
  function val(v) { return v && typeof v === 'object' ? (v.Value == null ? '' : String(v.Value)) : v == null ? '' : String(v); }
  function code(s) { var m = /AS[-\s]*0*(\d{2,4})/i.exec(String(s || '')); return m ? 'AS' + m[1] : ''; }
  function clean(s, n) { return String(s || '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n); }
  function isViewer() { if (W.QEGuest) return true; var c = D.body.classList; return !!(c.contains('qe-ro') || c.contains('qe84-role-viewer') || W.__QE_RO); }

  /* The production day starts at 07:40: a night slot after midnight belongs to the date before */
  function slotEnd(date, night, hm) {
    var m = /^(\d{1,2}):(\d\d)$/.exec(hm), d = /^(\d{4})-(\d\d)-(\d\d)$/.exec(date); if (!m || !d) return 0;
    return new Date(+d[1], +d[2] - 1, +d[3] + (night && +m[1] < 12 ? 1 : 0), +m[1], +m[2]).getTime();
  }
  /* The date of the production day that is running now */
  function prodDay(t) { var d = new Date((t || Date.now()) - 7 * HOUR - 40 * 60000); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  /* MFG corrects the numbers until the shift ends, with overtime at the latest 19:20 / 07:20 */
  function shiftLimit(date, night) { return slotEnd(date, night, night ? '07:20' : '19:20'); }
  function newSlot(n, from, to) { return { n: n, from: from, to: to, plan: 0, fg: 0, ng: 0, id: 0, mod: '', stop: 0, t: 0, by: Object.create(null) }; }
  /* the parts of one hour; pieces without a part number go to the only part there is */
  function addPart(s, name, plan, fg, ng) { var b = s.by[name] || (s.by[name] = [0, 0, 0]); b[0] += plan; b[1] += fg; if (ng < 0) b[2] = -1; else b[2] += ng; }
  function partsOf(s) {
    var k = Object.keys(s.by), e = s.by['']; if (e && k.length === 2) return []; if (k.length < 2) return [];
    return [k.slice(0, 11).map(function (n) { var b = s.by[n]; return [n, Math.round(b[0]), Math.round(b[1]), Math.round(b[2])]; })];
  }
  /* days: { date: { s: { key: slot }, p: [problem], at: last entry } } -> { d: date, at: last entry,
     s: [[night, from, to, plan, fg, ng, model, stop minutes, entered after the hour (1/0, -1 = not known)]],
     p: [[night, from, type, process, problem, minutes, to]], c: newest shifts [[date, night, plan, fg, ng, hours, hours not updated (-1 = not known)]], z: 1 = no NG anywhere, x: 1 = workbook } */
  function build(days, book, scrap) {
    var made = function (d) { var S = days[d].s; return Object.keys(S).some(function (k) { return S[k].plan > 0; }); }, today = prodDay();
    /* rows dated ahead (a machine to prepare next month) must not hide the day that is running */
    var ds = Object.keys(days).filter(function (d) { return d <= today && made(d); }).sort().reverse(); if (!ds.length) return null;
    var day = ds[0], ng = 0, end = function (n, to) { return slotEnd(day, n, to); }, shifts = [];
    ds.forEach(function (d) {
      [1, 0].forEach(function (n) {
        var c = [d, n, 0, 0, 0, 0, 0];
        Object.keys(days[d].s).forEach(function (k) { var x = days[d].s[k]; if (x.n !== n || !(x.plan > 0)) return; c[2] += x.plan; c[3] += x.fg; c[4] += x.ng; c[5]++; if (x.t < slotEnd(d, n, x.to)) c[6]++; ng += x.ng; });
        if (book) c[6] = -1; if (c[5] && !days[d].part) shifts.push(c.map(function (v) { return typeof v === 'number' ? Math.round(v) : v; }));
      });
    });
    var S = days[day].s, probs = days[day].p.slice();
    var list = Object.keys(S).map(function (k) { return S[k]; }).filter(function (s) { return s.plan > 0 || s.stop > 0; }).sort(function (a, b) { return end(a.n, a.to) - end(b.n, b.to); });
    probs.sort(function (a, b) { return end(b[0], b[6]) - end(a[0], a[6]) || b[5] - a[5]; });
    var o = { d: day, at: days[day].at, s: list.map(function (s) { return [s.n, s.from, s.to, Math.round(s.plan), Math.round(s.fg), Math.round(s.ng), s.mod, r1(s.stop), book ? -1 : s.t >= end(s.n, s.to) ? 1 : 0].concat(partsOf(s)); }), p: probs.slice(0, 14), c: shifts.slice(0, 3) };
    if (!ng) o.z = 1; if (book) o.x = 1; if (scrap) o.n = scrapDays(days, scrap); return o;
  }
  function dayOf(r) { var d = String((r && r.Date) || '').slice(0, 10); return /^\d{4}-\d\d-\d\d$/.test(d) ? d : ''; }
  /* The flow may save only the rows, or the whole answer of "Get items" */
  function rowsOf(x) { return Array.isArray(x) ? x : x && Array.isArray(x.value) ? x.value : x && x.body && Array.isArray(x.body.value) ? x.body.value : null; }
  /* What one file holds, for the list of gaps */
  function look(x) {
    var rows = rowsOf(x); if (!rows) return { st: 'shape' };
    var now = prodDay(), n = 0, max = '', real = 0; rows.forEach(function (r) { var d = dayOf(r); if (d > now) { n++; if (d > max) max = d; } else if (d) real++; });
    return { st: real ? 'ok' : n ? 'future' : 'empty', n: n, max: max };
  }
  /* Lines without numbers: [{ no, why, day, n }]. why: nofile | bad | shape | empty | future | none (no reason known on this PC) | hours | old; "ahead" = numbers are there, but some rows carry a future date */
  function gaps(nos) {
    var feed = dirState === 'ok' && looked && !isViewer(); if (!feed && !lastPull) return null;
    /* the day most lines have: early in the morning, one line with today's first hour must not make all others "old" */
    var cnt = {}, top = ''; nos.forEach(function (no) { var L = lines[code(no)]; if (L) cnt[L.d] = (cnt[L.d] || 0) + 1; });
    Object.keys(cnt).sort().forEach(function (d) { if (!top || cnt[d] > cnt[top]) top = d; });
    var out = [];
    nos.forEach(function (no) {
      var c = code(no), L = lines[c], f = feed ? info[c] : null, o = { no: no, why: '', day: (L && L.d) || '', n: 0 };
      if (!L) o.why = !feed ? 'none' : !f ? 'nofile' : f.st === 'ok' ? 'none' : f.st;
      else if (f && f.st !== 'ok') o.why = f.st;
      else if (L.d < top) o.why = 'old';
      else if (!L.s.length) o.why = 'hours';
      if (o.why === 'future') { o.day = f.max; o.n = f.n; }
      if (o.why) out.push(o);
      if (f && f.st === 'ok' && f.n) out.push({ no: no, why: 'ahead', day: f.max, n: f.n });
    });
    return out;
  }
  /* rows of the MFG list, newest first */
  /* The scrap list of one line -> { from: only days after this one are complete, m: { 'date|night': [NG pieces, rows] } }. Only date, shift, type and pieces are read */
  function parseScrap(rows) {
    rows = rowsOf(rows); if (!rows) return null;
    var m = {}, from = '';
    rows.forEach(function (r) {
      var date = dayOf(r);
      var t = Date.parse((r && r.Created) || ''), c = t ? new Date(t) : null, createdDay = c ? c.getFullYear() + '-' + ('0' + (c.getMonth() + 1)).slice(-2) + '-' + ('0' + c.getDate()).slice(-2) : '';
      var d = date || createdDay;
      if (d && (!from || d < from)) from = d;
      if (!date) return;
      var k = date + '|' + (/night/i.test(val(r.DayNight_x003a_Shift)) ? 1 : 0), a = m[k] || (m[k] = [0, 0]);
      a[1]++; if (/^\s*in-?\s*process defect\s*$/i.test(val(r.TypeScrap))) a[0] += Math.max(0, num(r.Pcs));
    });
    return { from: rows.length >= 200 ? from : '', m: m }; /* the flow takes the newest Top 200 rows: a day may be cut up to the oldest production Date */
  }
  /* newest production shifts with their NG: [[date, night, NG, good, scrap rows]] */
  function scrapDays(days, S) {
    var out = [], today = prodDay();
    Object.keys(days).filter(function (d) { return d <= today && d > S.from && !days[d].part; }).sort().reverse().slice(0, 6).forEach(function (d) {
      [1, 0].forEach(function (n) {
        var fg = 0, plan = 0, a = S.m[d + '|' + n] || [0, 0]; Object.keys(days[d].s).forEach(function (k) { var x = days[d].s[k]; if (x.n === n) { fg += x.fg; plan += x.plan; } });
        if (plan > 0 || a[1]) out.push([d, n, Math.round(a[0]), Math.round(fg), a[1]]);
      });
    });
    return out;
  }
  function parse(rows, scrap) {
    rows = rowsOf(rows); if (!rows) return null;
    var days = {}, oldest = '';
    rows.forEach(function (r) {
      var date = String((r && r.Date) || '').slice(0, 10); if (!/^\d{4}-\d\d-\d\d$/.test(date)) return;
      if (!oldest || date < oldest) oldest = date;
      var Y = days[date] || (days[date] = { s: {}, p: [], at: 0 }), t = Date.parse(r.Modified || r.Created || '') || 0; if (t > Y.at) Y.at = t;
      var m = /\[\s*(\d{1,2})[:.](\d\d)\s*-\s*(\d{1,2})[:.](\d\d)\s*\]/.exec(val(r.DayNight)); if (!m) return;
      var night = /night/i.test(val(r.DayNight_x003a_Shift)) ? 1 : 0, from = ('0' + m[1]).slice(-2) + ':' + m[2], to = ('0' + m[3]).slice(-2) + ':' + m[4], k = night + from + to;
      var s = Y.s[k] || (Y.s[k] = newSlot(night, from, to));
      var plan = num(r.PlanPcs), fg = num(r.FGPcs), ng = num(r.NGPcs), stop = num(r.StopTimeCal), type = clean(val(r.Item_x003a_OEEType), 12);
      s.plan += plan; s.fg += fg; s.ng += ng; if (t > s.t) s.t = t;
      var part = clean(val(r.PartID_x003a_FG) || val(r.PartID).replace(/^\d{1,5}\s+(?=\S)/, ''), 24); if (plan > 0 || fg > 0 || ng > 0) addPart(s, part, plan, fg, ng);
      if (plan > 0 && num(r.ID) >= s.id) { s.id = num(r.ID); s.mod = part; } /* some lists fill only PartID: "7324 135824-20520" */
      if (stop > 0 && type !== 'Policy') { s.stop += stop; Y.p.push([night, from, type, clean(val(r.Process), 10), clean(val(r.Problem) || val(r.Item), 48), r1(stop), to]); }
    });
    if (rows.length >= 200 && days[oldest]) days[oldest].part = 1; /* the flow takes the newest Top 200 rows: the oldest day may be cut */
    return build(days, false, scrap);
  }

  /* ---------- hand-filled workbook (ZIP + DecompressionStream, no library) ---------- */
  function col(c) { for (var n = 0, i = 0; i < c.length; i++) n = n * 26 + c.charCodeAt(i) - 64; return n; }
  function unxml(t) { return t.replace(/&#(x?)([0-9a-f]+);/gi, function (m, x, n) { return String.fromCodePoint(parseInt(n, x ? 16 : 10)); }).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&'); }
  function openZip(buf) {
    var v = new DataView(buf), u = new Uint8Array(buf), e = u.length - 22, files = {}, td = new TextDecoder();
    while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('zip');
    for (var i = 0, n = v.getUint16(e + 10, true), p = v.getUint32(e + 16, true); i < n; i++) {
      if (v.getUint32(p, true) !== 0x02014b50) throw new Error('zip');
      var nl = v.getUint16(p + 28, true); files[td.decode(u.subarray(p + 46, p + 46 + nl))] = { m: v.getUint16(p + 10, true), n: v.getUint32(p + 20, true), at: v.getUint32(p + 42, true) };
      p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
    }
    return function (name) {
      var f = files[name]; if (!f) return Promise.reject(new Error('zip: ' + name));
      var s = f.at + 30 + v.getUint16(f.at + 26, true) + v.getUint16(f.at + 28, true), raw = u.subarray(s, s + f.n);
      return f.m ? new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : Promise.resolve(td.decode(raw));
    };
  }
  /* The stop columns DT..EL of the form, with the same groups as the list */
  function stopType(t) { return /Alarm/i.test(t) ? 'PEAlarm' : /ซ่อมเครื่อง|ปรับตั้งเครื่อง/.test(t) ? 'AEBD' : /เปลี่ยน|Purge/i.test(t) ? 'AESetup' : /แกว่ง/.test(t) ? 'PEOperate' : /คุณภาพ/.test(t) ? 'PEQuality' : /หมด|รองาน/.test(t) ? 'PESupply' : 'Other'; }
  /* ym = "2026-12" (from the file name: the date inside the form is not reliable); scrap = optional parseScrap() result */
  async function parseBook(buf, ym, scrap) {
    var read = openZip(buf), wb = await read('xl/workbook.xml'), rel = await read('xl/_rels/workbook.xml.rels'), core = await read('docProps/core.xml').catch(function () { return ''; }), ss = null, tg = {}, sh = {}, days = {}, got = 0;
    rel.replace(/<Relationship [^>]*>/g, function (t) { var a = /Id="([^"]+)"/.exec(t), b = /Target="([^"]+)"/.exec(t); if (a && b) tg[a[1]] = b[1].charAt(0) === '/' ? b[1].slice(1) : 'xl/' + b[1]; });
    wb.replace(/<sheet [^>]*>/g, function (t) { var a = /name="(\d\d)"/.exec(t), b = /r:id="([^"]+)"/.exec(t); if (a && b && tg[b[1]]) sh[a[1]] = tg[b[1]]; });
    var saved = Date.parse((/<dcterms:modified[^>]*>([^<]+)</.exec(core) || [])[1] || '') || 0, today = prodDay(), dd = Object.keys(sh).sort().reverse();
    if (!dd.length) throw new Error('form');
    for (var i = 0; i < dd.length && got < 2; i++) {
      var date = ym + '-' + dd[i]; if (date > today) continue;
      var xml = await read(sh[dd[i]]), C = {}, re = /<c r="([A-Z]+)(\d+)"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g, m;
      while ((m = re.exec(xml))) { if (+m[2] > 65) break; var x = m[4] && /<v>([^<]*)<\/v>/.exec(m[4]); if (x && +m[2] >= 4) (C[m[2]] = C[m[2]] || {})[m[1]] = / t="s"/.test(m[3]) ? { s: +x[1] } : / t="(?:str|e|b)"/.test(m[3]) ? unxml(x[1]) : +x[1]; }
      if (!ss) ss = (await read('xl/sharedStrings.xml')).split('<si>').slice(1);
      var txt = function (r, c) { var q = C[r] && C[r][c]; if (q && typeof q === 'object') { q = ''; (ss[C[r][c].s] || '').replace(/<rPh[\s\S]*?<\/rPh>/g, '').replace(/<t[^>]*>([^<]*)<\/t>/g, function (a, b) { q += b; }); q = unxml(q); } return q == null || q === 0 ? '' : String(q); };
      var stdOk = /แผน/.test(txt(5, 'F')) && /งานดี/.test(txt(7, 'BG')) && (!txt(7, 'BI') || /เสีย/.test(txt(7, 'BI'))) && !!txt(8, 'DT');
      var cfg = { p1: 6, p2: 55, f1: 64, f2: 113, ng: 61, s1: 124, s2: 142, sRow: 8, d1: 11, tCol: 'C' };
      if (!stdOk) {
        var planC = 0, fgC = 0, ngC = 0, stopC = 0, stopRow = 8, hdrRow = 0;
        for (var hr = 4; hr <= 10; hr++) {
          if (!C[hr]) continue;
          Object.keys(C[hr]).forEach(function (c) {
            var k = col(c), t = txt(hr, c); if (!t) return;
            if (!planC && /แผน/.test(t)) { planC = k; if (!hdrRow) hdrRow = hr; }
            else if (!fgC && /งานดี/.test(t)) fgC = k;
            else if (!ngC && k > (planC || 0) && /เสีย|\bNG\b/i.test(t)) ngC = k;
            else if (!stopC && k > (fgC || planC || 0) && /Alarm|ซ่อมเครื่อง|ปรับตั้งเครื่อง|เปลี่ยน.*รุ่น|Purge|หยุด/i.test(t)) { stopC = k; stopRow = hr; }
          });
        }
        if (!planC || !fgC || (!stopC && !txt(8, 'DT'))) throw new Error('form');
        var st1 = stopC || 124, st2 = st1;
        if (stopC && C[stopRow]) {
          Object.keys(C[stopRow]).forEach(function (c) { var k = col(c); if (k >= st1 && k <= st1 + 25 && txt(stopRow, c)) st2 = Math.max(st2, k); });
        } else st2 = st1 + 18;
        var fg1 = (fgC === 59 && !txt(7, 'BL')) ? 64 : fgC;
        cfg = { p1: planC, p2: Math.min(planC + 49, fgC - 1), f1: fg1, f2: Math.min(fg1 + 49, st1 - 1), ng: ngC || 0, s1: st1, s2: st2, sRow: stopC ? stopRow : 8, d1: Math.max(hdrRow + 1, stopRow + 1, 9), tCol: 'C' };
      }
      var maxRow = 57, nightRow = 0;
      Object.keys(C).forEach(function (rk) { var rn = +rk; if (rn >= cfg.d1 && rn > maxRow) maxRow = rn; });
      if (maxRow > 65) maxRow = 65;
      var slotRe = /^\s*(\d{1,2})[.:](\d\d)\s*-\s*(\d{1,2})[.:](\d\d)/;
      for (var sr = cfg.d1; sr <= maxRow; sr++) {
        if (!C[sr]) continue;
        if (!nightRow) {
          ['A', 'B', 'C', 'D', 'E', 'F'].some(function (cc) {
            var tv = txt(sr, cc);
            if (tv && !slotRe.test(tv) && /กะดึก|กลางคืน|night/i.test(tv)) { nightRow = sr; return true; }
            return false;
          });
        }
        if (stdOk) continue;
        if (slotRe.test(txt(sr, cfg.tCol))) continue;
        ['A', 'B', 'C', 'D', 'E'].some(function (cc) { if (slotRe.test(txt(sr, cc))) { cfg.tCol = cc; return true; } return false; });
      }
      var Y = { s: {}, p: [], at: 0 }, any = false;
      for (var r = cfg.d1; r <= maxRow; r++) {
        var h = slotRe.exec(C[r] ? txt(r, cfg.tCol) : ''); if (!h) continue;
        var n = nightRow ? (r >= nightRow ? 1 : 0) : (r >= 40 ? 1 : 0), from = ('0' + h[1]).slice(-2) + ':' + h[2], to = ('0' + h[3]).slice(-2) + ':' + h[4], s = newSlot(n, from, to), top = 0, best = '', bad = [], pb = {}, fb = {};
        Object.keys(C[r]).forEach(function (c) {
          var v = C[r][c], k = col(c); if (typeof v !== 'number' || !(v > 0)) return;
          if (k >= cfg.p1 && k <= cfg.p2) { s.plan += v; pb[k - cfg.p1] = [c, v]; if (v > top) { top = v; best = c; } } else if (k >= cfg.f1 && k <= cfg.f2) { s.fg += v; fb[k - cfg.f1] = v; } else if (cfg.ng && k === cfg.ng) s.ng += v; else if (k >= cfg.s1 && k <= cfg.s2) { s.stop += v; bad.push([c, v]); }
        });
        if (!s.plan && !s.stop) continue; any = any || s.plan > 0;
        var partName = function (c) { var nm = clean([txt(cfg.sRow, c), txt(cfg.sRow + 1, c), txt(cfg.sRow + 2, c)].join(' '), 60), pn = /\d{5,6}-\d{4,5}(?:-\d{2})?/.exec(nm); return pn ? pn[0] : nm.slice(0, 24); };
        if (best) s.mod = partName(best);
        if (Object.keys(pb).length > 1 && Object.keys(fb).every(function (i) { return pb[i]; })) Object.keys(pb).forEach(function (i) { addPart(s, partName(pb[i][0]), pb[i][1], fb[i] || 0, s.ng ? -1 : 0); }); /* only when the two blocks of the form fit together */
        bad.forEach(function (b) { var t = clean(txt(cfg.sRow, b[0]), 48); Y.p.push([n, from, stopType(t), '', t, r1(b[1]), to]); });
        Y.s[n + from + to] = s;
      }
      if (any) { got++; Y.at = Math.min(saved || Infinity, slotEnd(date, 1, '07:40')); days[date] = Y; }
    }
    return build(days, true, scrap);
  }
  /* What the screens need. %OEE = good pieces / plan: the MFG formula AE x PE x QE gives the same (checked with their daily sheet) */
  function get(no) {
    var L = lines[code(no)]; if (!L) return null;
    /* the shop floor often fills coming hours in advance with good = plan: an hour counts only once it is over */
    var now = Date.now(), done = L.s.filter(function (s) { return slotEnd(L.d, s[0], s[2]) <= now; }), ahead = L.s.filter(function (s) { return s[3] > 0; }).length - done.filter(function (s) { return s[3] > 0; }).length;
    var sum = function (n) { var o = { plan: 0, fg: 0, ng: 0 }; done.forEach(function (s) { if (n == null || s[0] === n) { o.plan += s[3]; o.fg += s[4]; o.ng += s[5]; } }); o.oee = o.plan ? r1(o.fg / o.plan * 100) : null; o.pct = L.z ? null : o.fg + o.ng ? Math.round(o.ng / (o.fg + o.ng) * 10000) / 100 : null; return o; };
    var made = done.filter(function (s) { return s[3] > 0; }), last = made[made.length - 1] || null, begun = L.s.filter(function (s) { return slotEnd(L.d, s[0], s[2]) <= now || (s[7] > 0 && slotEnd(L.d, s[0], s[1]) <= now); }), tail = begun[begun.length - 1], end = tail ? slotEnd(L.d, tail[0], tail[2]) : 0;
    var bd = tail && now - end < 2 * HOUR ? L.p.filter(function (p) { return p[2] === 'AEBD' && p[0] === tail[0] && p[1] === tail[1] && p[6] === tail[2]; })[0] : null;
    var all = L.s.filter(function (s) { return s[3] > 0; }), nw = all[all.length - 1], cur = nw ? { night: nw[0], open: now < shiftLimit(L.d, nw[0]) } : null, cl = (L.c || []).filter(function (c) { return shiftLimit(c[0], c[1]) <= now; })[0];
    var shut = cl ? { date: cl[0], night: cl[1], plan: cl[2], fg: cl[3], ng: cl[4], hours: cl[5], miss: cl[6], oee: cl[2] ? r1(cl[3] / cl[2] * 100) : null, pct: L.z || !(cl[3] + cl[4]) ? null : Math.round(cl[4] / (cl[3] + cl[4]) * 10000) / 100 } : null;
    var tot = sum(), dn = [sum(0), sum(1)], noNg = !!L.z, ngDay = null;
    if (L.n) { /* the scrap list counts whole shifts; NG typed in the production list is used only when the scrap list has nothing for that day */
      var at = function (d, n) { return L.n.filter(function (x) { return x[0] === d && (n == null || x[1] === n) && x[4] > 0; }); }, ngs = function (a) { return a.reduce(function (t, x) { return t + x[2]; }, 0); }, pct = function (ng, fg) { return fg + ng ? Math.round(ng / (fg + ng) * 10000) / 100 : null; };
      if (at(L.d).length || !tot.ng) {
        noNg = !at(L.d).length; [[tot, null], [dn[0], 0], [dn[1], 1]].forEach(function (q) { var a = at(L.d, q[1]); q[0].ng = ngs(a); q[0].pct = a.length ? pct(q[0].ng, q[0].fg) : null; });
      }
      if (shut) { var sa = at(shut.date, shut.night); if (sa.length || !shut.ng) { shut.ng = ngs(sa); shut.pct = sa.length ? pct(shut.ng, shut.fg) : null; } }
      L.n.some(function (x) { var a = at(x[0]), g = L.n.filter(function (y) { return y[0] === x[0]; }).reduce(function (t, y) { return t + y[3]; }, 0); if (!a.length || !g) return false; if (x[0] === L.d) g = tot.fg; ngDay = { date: x[0], ng: ngs(a), fg: g, pct: pct(ngs(a), g), miss: L.n.filter(function (y) { return y[0] === x[0] && y[3] > 0 && !y[4]; }).map(function (y) { return y[1]; }) }; return ngDay.pct != null; });
    }
    return { scrap: !!L.n, ngDay: ngDay, cur: cur, shut: shut, noNg: noNg, book: !!L.x, date: L.d, at: L.at, slots: begun, ahead: ahead, probs: L.p, day: dn[0], night: dn[1], total: tot, model: last ? last[6] : '', last: last, bd: bd || null, fresh: now - L.at < 26 * HOUR, live: now - L.at < 3 * HOUR };
  }
  function status() { var n = 0, at = 0, sc = 0; Object.keys(lines).forEach(function (k) { n++; if (lines[k].n) sc++; at = Math.max(at, lines[k].at); }); return { dir: isViewer() ? 'off' : dirState, name: dir ? dir.name : '', err: dirErr, lines: n, scrap: sc, at: at }; }
  function tell() { subs.forEach(function (f) { try { f(); } catch (e) {} }); }
  function valid(L) {
    return !!(L && typeof L === 'object' && /^\d{4}-\d\d-\d\d$/.test(L.d) && L.d <= prodDay() && (L.c === undefined || (Array.isArray(L.c) && L.c.length < 9 && L.c.every(function (c) { return Array.isArray(c) && /^\d{4}-\d\d-\d\d$/.test(c[0]) && c.slice(1).every(isFinite); }))) && isFinite(L.at) && (L.n === undefined || (Array.isArray(L.n) && L.n.length < 20 && L.n.every(function (c) { return Array.isArray(c) && /^\d{4}-\d\d-\d\d$/.test(c[0]) && c.length === 5 && c.slice(1).every(isFinite); }))) && Array.isArray(L.s) && Array.isArray(L.p) && L.s.length < 60 &&
      L.s.every(function (s) { return Array.isArray(s) && /^\d\d:\d\d$/.test(s[1]) && /^\d\d:\d\d$/.test(s[2]) && isFinite(s[3]) && isFinite(s[4]) && isFinite(s[5]) && isFinite(s[7]) && (s[9] === undefined || (Array.isArray(s[9]) && s[9].length < 12 && s[9].every(function (b) { return Array.isArray(b) && typeof b[0] === 'string' && b.length === 4 && b.slice(1).every(function (x) { return typeof x === 'number' && isFinite(x); }); }))); }) &&
      L.p.every(function (p) { return Array.isArray(p) && /^\d\d:\d\d$/.test(p[1]) && isFinite(p[5]); }));
  }
  /* newer entries win, whichever way they came */
  function take(map, mine) {
    var ch = false;
    Object.keys(map || {}).slice(0, 60).forEach(function (k) { var L = map[k], c = lines[k]; if (code(k) !== k || !valid(L) || (c && (c.at > L.at || (c.at === L.at && own[k] && !mine) || JSON.stringify(c) === JSON.stringify(L)))) return; lines[k] = L; ch = true; });
    if (ch) tell(); return ch;
  }

  /* ---------- the folder on this PC ---------- */
  function idb(mode, fn) {
    return new Promise(function (res, rej) {
      var o = indexedDB.open('ux-qe-line', 1);
      o.onupgradeneeded = function () { o.result.createObjectStore('kv'); };
      o.onerror = function () { rej(o.error); };
      o.onsuccess = function () { var t = o.result.transaction('kv', mode), q = fn(t.objectStore('kv')); t.oncomplete = function () { res(q && q.result); o.result.close(); }; t.onerror = function () { rej(t.error); }; };
    });
  }
  function pick() {
    if (!canDir || isViewer()) return Promise.resolve(false);
    return W.showDirectoryPicker({ id: 'qe-line', mode: 'read' }).then(function (h) {
      return idb('readwrite', function (st) { return st.put(h, 'dir'); }).catch(function () {}).then(function () { /* cannot remember it here: good until the page closes */ dir = h; dirState = 'ok'; seen = {}; info = {}; looked = false; return readDir(); });
    }).catch(function (e) { if (e && e.name !== 'AbortError') { dirErr = 'เลือกโฟลเดอร์นี้ไม่ได้'; tell(); } return false; });
  }
  function connect() {
    if (!dir) return pick();
    return dir.requestPermission({ mode: 'read' }).then(function (p) { dirState = p === 'granted' ? 'ok' : 'ask'; tell(); return dirState === 'ok' ? readDir() : false; }).catch(function () { return false; });
  }
  var SC = /^Scrap_AS[-\s]*\d+.*\.json$/i;
  var XL = /^AS[-\s]*\d+_(\d{4}-\d\d)\.xlsx$/i;
  async function readDir() {
    if (!dir || dirState !== 'ok' || reading) return false; reading = true;
    try {
      var best = {}, sf = {}, it = dir.values(), n = 0, x;
      while (!(x = await it.next()).done && ++n < 500) {
        var h = x.value; if (h.kind === 'file' && SC.test(h.name)) { var g = await h.getFile(), gc = code(h.name); if (gc && g.size < 6e6 && (!sf[gc] || g.lastModified > sf[gc].lastModified)) sf[gc] = g; continue; }
        var c = h.kind === 'file' && (/^AS[-\s]*\d+.*\.json$/i.test(h.name) || (XL.test(h.name) && typeof DecompressionStream === 'function')) ? code(h.name) : ''; if (!c) continue;
        var f = await h.getFile(); if (f.size < 6e6) (best[c] = best[c] || []).push(f); /* a copy such as "AS0219 1.json" may lie beside it */
      }
      var map = {}, bad = [], ks = Object.keys(best), before = JSON.stringify(info), first = !looked;
      Object.keys(info).forEach(function (k) { if (!best[k]) { delete info[k]; delete seen[k]; } });
      for (var i = 0; i < ks.length; i++) {
        var fs = best[ks[i]].sort(function (a, b) { var p = XL.exec(a.name), q = XL.exec(b.name); return p && q ? (p[1] < q[1] ? 1 : -1) : p ? 1 : q ? -1 : b.lastModified - a.lastModified; }) /* the list first, then the newest month */, id = fs.map(function (f) { return f.name + f.lastModified + f.size; }).join() + prodDay() + (sf[ks[i]] ? '|' + sf[ks[i]].lastModified + '.' + sf[ks[i]].size : ''), got = null, broken = false, scr = null, inf = null; /* a new day: rows dated ahead may count now */
        if (seen[ks[i]] === id) continue;
        if (sf[ks[i]]) try { scr = parseScrap(JSON.parse((await sf[ks[i]].text()).replace(/^\ufeff/, ''))); } catch (e) { bad.push('Scrap ' + ks[i]); continue; } /* half-written: the numbers shown now stay */
        for (var j = 0; j < fs.length && j < 6 && !got; j++) try { var xl = XL.exec(fs[j].name); if (xl) { got = await parseBook(await fs[j].arrayBuffer(), xl[1], scr); if (got || !inf) inf = { st: got ? 'ok' : 'empty', n: 0, max: '' }; } else { var js = JSON.parse((await fs[j].text()).replace(/^\ufeff/, '')), lk = look(js); got = parse(js, scr); if (got || !inf) inf = lk; } } catch (e) { broken = true; } /* half-written: again in a minute */
        if (got) { map[ks[i]] = got; own[ks[i]] = 1; } else if (broken) bad.push(ks[i]);
        info[ks[i]] = inf || { st: 'bad' };
        if (!broken) seen[ks[i]] = id;
      }
      var was = dirErr; dirErr = !ks.length ? 'ไม่พบไฟล์ AS0xxx.json ในโฟลเดอร์นี้' : bad.length ? 'อ่านไฟล์ไม่ได้: ' + bad.join(', ') : '';
      looked = true;
      if (!take(map, true) && (was !== dirErr || first || before !== JSON.stringify(info))) tell();
      reading = false; await share(); return true;
    } catch (e) {
      reading = false; if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) dirState = 'ask'; else dirErr = 'เปิดโฟลเดอร์ไม่ได้ ตรวจว่า OneDrive ทำงานอยู่';
      tell(); return false;
    }
  }

  /* ---------- sharing ---------- */
  async function call(method, query, body) {
    if (W.QEGuest) return body ? null : W.QEGuest.lines(); /* v312: guest.html */
    var c = W.COUNTERMEASURE_CLOUD_DEFAULTS, a = W.QEAuth, t = ''; if (!c || !c.supabaseUrl || !c.supabaseKey || !c.tableName || navigator.onLine === false) return null;
    try {
      if (a) t = typeof a.getAccessToken === 'function' ? await a.getAccessToken() : typeof a.accessToken === 'function' ? a.accessToken() : '';
      if (!t) return null;
      var h = { apikey: c.supabaseKey, Authorization: 'Bearer ' + t }; if (body) { h['Content-Type'] = 'application/json'; h.Prefer = 'resolution=merge-duplicates,return=minimal'; }
      var r = await fetch(c.supabaseUrl + '/rest/v1/' + encodeURIComponent(c.tableName) + query, { method: method, mode: 'cors', cache: 'no-store', headers: h, body: body ? JSON.stringify(body) : undefined });
      return !r || !r.ok ? null : body ? true : await r.json();
    } catch (e) { return null; }
  }
  /* 24 lines are about 20 KB, 5 KB when packed: the change log of the database keeps every version */
  async function pack(t) { var u = new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()), b = ''; for (var i = 0; i < u.length; i++) b += String.fromCharCode(u[i]); return btoa(b); }
  function unpack(g) { var b = atob(g), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text(); }
  /* Downloads the row only when it changed after the last look */
  async function pull() {
    if (pulling) return false; pulling = true;
    var rows = await call('GET', '?select=payload,updated_at&record_key=eq.' + encodeURIComponent(KEY) + (lastCloud ? '&updated_at=gt.' + encodeURIComponent(lastCloud) : '') + '&limit=1');
    pulling = false; if (!Array.isArray(rows)) return false;
    var one = !lastPull; lastPull = Date.now(); if (one) setTimeout(tell, 0); var r = rows[0], p = r && r.payload;
    if (r) {
      lastCloud = String(r.updated_at || ''); sharedAt = Date.parse(lastCloud) || 0;
      try { var got = p && p.kind === 'lines' ? (p.v === 2 && typeof p.g === 'string' && p.g.length < 4e5 ? JSON.parse(await unpack(p.g)) : p.v === 1 ? p.l : null) : null; if (got && typeof got === 'object') { take(got); lastSent = JSON.stringify(got); } } catch (e) {}
    }
    return true;
  }
  async function share() {
    if (isViewer() || !Object.keys(own).length || !lastPull || Date.now() - Math.max(sentAt, sharedAt) < SHARE_MS) return;
    if (!await pull()) return; /* somebody else's newer lines are kept */
    if (Date.now() - Math.max(sentAt, sharedAt) < SHARE_MS) return;
    var out = {}, old = Date.now() - KEEP; Object.keys(lines).sort().forEach(function (k) { if (lines[k].at > old) out[k] = lines[k]; });
    var j = JSON.stringify(out); if (j === lastSent || j === '{}') return;
    var body = { kind: 'lines', v: 1, l: out }; sentAt = Date.now(); try { body = { kind: 'lines', v: 2, g: await pack(j) }; } catch (e) {} /* an old browser sends it as it is */
    var iso = new Date().toISOString();
    if (await call('POST', '?on_conflict=record_key', [{ record_key: KEY, entity_type: 'AppConfig', payload: body, record_date: null, updated_at: iso }])) { lastSent = j; lastCloud = iso; sharedAt = sentAt; }
    else sentAt = Date.now() - SHARE_MS + 5 * 60000; /* again in 5 minutes */
  }
  async function refresh() { if (dirState === 'ok') await readDir(); await pull(); }

  var nextRead = 0, nextPull = 0;
  function tick() {
    var now = Date.now();
    if (dirState === 'ok' && !isViewer() && now >= nextRead) { nextRead = now + READ_MS; readDir(); } /* also with the tab in the background: this PC feeds the team */
    if (!D.hidden && now >= nextPull) { nextPull = now + (lastPull ? PULL_MS : 10000); pull(); }
  }
  if (canDir) idb('readonly', function (st) { return st.get('dir'); }).then(function (h) {
    if (!h) return; dir = h;
    return h.queryPermission({ mode: 'read' }).then(function (p) { dirState = p === 'granted' ? 'ok' : 'ask'; tell(); });
  }).catch(function () {});
  setInterval(tick, 5000);
  D.addEventListener('visibilitychange', function () { if (!D.hidden) tick(); });
})();
