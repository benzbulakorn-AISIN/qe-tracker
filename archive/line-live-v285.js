/* line-live-v285: hourly production numbers of the ABS lines, on every page.
   - One PC reads the files a Power Automate flow leaves in a OneDrive folder ("QE-Line", one AS0xxx.json per line), keeps only numbers,
     model codes and the stop reasons chosen from the MFG list, and shares that small summary with the team.
     People's names, remarks and links in the files are never read into the summary.
   - Cloud: one row, countermeasure-voline:all, overwritten (at most every 30 minutes, only when something changed).
   - The Virtual Office shows it through window.QELineLive. */
(function () {
  'use strict';
  if (window.QELineLive) return;
  var W = window, D = document, KEY = 'countermeasure-voline:all', SHARE_MS = 30 * 60000, READ_MS = 60000, PULL_MS = 120000, HOUR = 3600000;
  var canDir = typeof W.showDirectoryPicker === 'function' && !!W.indexedDB;
  var lines = {}, own = {}, seen = {}, subs = [], dir = null, dirState = canDir ? 'none' : 'off', dirErr = '', reading = false, pulling = false, lastPull = 0, lastCloud = '', lastSent = '', sentAt = 0, sharedAt = 0;
  var api = W.QELineLive = { get: get, all: function () { return lines; }, on: function (f) { subs.push(f); }, pick: pick, connect: connect, refresh: refresh, status: status, parse: parse, slotEnd: slotEnd };

  function num(v) { var n = parseFloat(v); return isFinite(n) ? n : 0; }
  function r1(n) { return Math.round(n * 10) / 10; }
  function val(v) { return v && typeof v === 'object' ? (v.Value == null ? '' : String(v.Value)) : v == null ? '' : String(v); }
  function code(s) { var m = /AS[-\s]*0*(\d{2,4})/i.exec(String(s || '')); return m ? 'AS' + m[1] : ''; }
  function clean(s, n) { return String(s || '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n); }
  function isViewer() { var c = D.body.classList; return !!(c.contains('qe-ro') || c.contains('qe84-role-viewer') || W.__QE_RO); }

  /* The production day starts at 07:40: a night slot after midnight belongs to the date before */
  function slotEnd(date, night, hm) {
    var m = /^(\d{1,2}):(\d\d)$/.exec(hm), d = /^(\d{4})-(\d\d)-(\d\d)$/.exec(date); if (!m || !d) return 0;
    return new Date(+d[1], +d[2] - 1, +d[3] + (night && +m[1] < 12 ? 1 : 0), +m[1], +m[2]).getTime();
  }
  /* rows of the MFG list -> { d: date, at: last entry, s: [[night, from, to, plan, fg, ng, model, stop minutes]], p: [[night, from, type, process, problem, minutes]] } */
  function parse(rows) {
    if (!Array.isArray(rows)) return null;
    var day = ''; rows.forEach(function (r) { var d = String((r && r.Date) || '').slice(0, 10); if (/^\d{4}-\d\d-\d\d$/.test(d) && d > day) day = d; });
    if (!day) return null;
    var slots = {}, probs = [], at = 0;
    rows.forEach(function (r) {
      if (!r || String(r.Date || '').slice(0, 10) !== day) return;
      var t = Date.parse(r.Modified || r.Created || ''); if (t > at) at = t;
      var m = /\[\s*(\d{1,2})[:.](\d\d)\s*-\s*(\d{1,2})[:.](\d\d)\s*\]/.exec(val(r.DayNight)); if (!m) return;
      var night = /night/i.test(val(r.DayNight_x003a_Shift)) ? 1 : 0, from = ('0' + m[1]).slice(-2) + ':' + m[2], to = ('0' + m[3]).slice(-2) + ':' + m[4], k = night + from + to;
      var s = slots[k] || (slots[k] = { n: night, from: from, to: to, plan: 0, fg: 0, ng: 0, id: 0, mod: '', stop: 0 });
      var plan = num(r.PlanPcs), fg = num(r.FGPcs), ng = num(r.NGPcs), stop = num(r.StopTimeCal), type = clean(val(r.Item_x003a_OEEType), 12);
      s.plan += plan; s.fg += fg; s.ng += ng;
      if (plan > 0 && num(r.ID) >= s.id) { s.id = num(r.ID); s.mod = clean(val(r.PartID_x003a_FG) || val(r.PartID).replace(/^\d{1,5}\s+(?=\S)/, ''), 24); } /* some lists fill only PartID: "7324 135824-20520" */
      if (stop > 0 && type !== 'Policy') { s.stop += stop; probs.push([night, from, type, clean(val(r.Process), 10), clean(val(r.Problem) || val(r.Item), 48), r1(stop), to]); }
    });
    var end = function (n, to) { return slotEnd(day, n, to); };
    var list = Object.keys(slots).map(function (k) { return slots[k]; }).filter(function (s) { return s.plan > 0 || s.stop > 0; }).sort(function (a, b) { return end(a.n, a.to) - end(b.n, b.to); });
    probs.sort(function (a, b) { return end(b[0], b[6]) - end(a[0], a[6]) || b[5] - a[5]; });
    return { d: day, at: at, s: list.map(function (s) { return [s.n, s.from, s.to, Math.round(s.plan), Math.round(s.fg), Math.round(s.ng), s.mod, r1(s.stop)]; }), p: probs.slice(0, 14) };
  }
  /* What the screens need. %OEE = good pieces / plan: the MFG formula AE x PE x QE gives the same (checked with their daily sheet) */
  function get(no) {
    var L = lines[code(no)]; if (!L) return null;
    /* the shop floor often fills coming hours in advance with good = plan: an hour counts only once it is over */
    var now = Date.now(), done = L.s.filter(function (s) { return slotEnd(L.d, s[0], s[2]) <= now; }), ahead = L.s.filter(function (s) { return s[3] > 0; }).length - done.filter(function (s) { return s[3] > 0; }).length;
    var sum = function (n) { var o = { plan: 0, fg: 0, ng: 0 }; done.forEach(function (s) { if (n == null || s[0] === n) { o.plan += s[3]; o.fg += s[4]; o.ng += s[5]; } }); o.oee = o.plan ? r1(o.fg / o.plan * 100) : null; o.pct = o.fg + o.ng ? Math.round(o.ng / (o.fg + o.ng) * 10000) / 100 : null; return o; };
    var made = done.filter(function (s) { return s[3] > 0; }), last = made[made.length - 1] || null, begun = L.s.filter(function (s) { return slotEnd(L.d, s[0], s[2]) <= now || (s[7] > 0 && slotEnd(L.d, s[0], s[1]) <= now); }), tail = begun[begun.length - 1], end = tail ? slotEnd(L.d, tail[0], tail[2]) : 0;
    var bd = tail && now - end < 2 * HOUR ? L.p.filter(function (p) { return p[2] === 'AEBD' && p[0] === tail[0] && p[1] === tail[1] && p[6] === tail[2]; })[0] : null;
    return { date: L.d, at: L.at, slots: begun, ahead: ahead, probs: L.p, day: sum(0), night: sum(1), total: sum(), model: last ? last[6] : '', last: last, bd: bd || null, fresh: now - L.at < 26 * HOUR, live: now - L.at < 3 * HOUR };
  }
  function status() { var n = 0, at = 0; Object.keys(lines).forEach(function (k) { n++; at = Math.max(at, lines[k].at); }); return { dir: isViewer() ? 'off' : dirState, name: dir ? dir.name : '', err: dirErr, lines: n, at: at }; }
  function tell() { subs.forEach(function (f) { try { f(); } catch (e) {} }); }
  function valid(L) {
    return !!(L && typeof L === 'object' && /^\d{4}-\d\d-\d\d$/.test(L.d) && isFinite(L.at) && Array.isArray(L.s) && Array.isArray(L.p) && L.s.length < 60 &&
      L.s.every(function (s) { return Array.isArray(s) && /^\d\d:\d\d$/.test(s[1]) && /^\d\d:\d\d$/.test(s[2]) && isFinite(s[3]) && isFinite(s[4]) && isFinite(s[5]) && isFinite(s[7]); }) &&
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
      return idb('readwrite', function (st) { return st.put(h, 'dir'); }).catch(function () {}).then(function () { /* cannot remember it here: good until the page closes */ dir = h; dirState = 'ok'; seen = {}; return readDir(); });
    }).catch(function (e) { if (e && e.name !== 'AbortError') { dirErr = 'เลือกโฟลเดอร์นี้ไม่ได้'; tell(); } return false; });
  }
  function connect() {
    if (!dir) return pick();
    return dir.requestPermission({ mode: 'read' }).then(function (p) { dirState = p === 'granted' ? 'ok' : 'ask'; tell(); return dirState === 'ok' ? readDir() : false; }).catch(function () { return false; });
  }
  async function readDir() {
    if (!dir || dirState !== 'ok' || reading) return false; reading = true;
    try {
      var best = {}, it = dir.values(), n = 0, x;
      while (!(x = await it.next()).done && ++n < 500) {
        var h = x.value, c = h.kind === 'file' && /^AS[-\s]*\d+.*\.json$/i.test(h.name) ? code(h.name) : ''; if (!c) continue;
        var f = await h.getFile(); if (f.size < 6e6) (best[c] = best[c] || []).push(f); /* a copy such as "AS0219 1.json" may lie beside it */
      }
      var map = {}, bad = [], ks = Object.keys(best);
      for (var i = 0; i < ks.length; i++) {
        var fs = best[ks[i]].sort(function (a, b) { return b.lastModified - a.lastModified; }), id = fs.map(function (f) { return f.name + f.lastModified + f.size; }).join(), got = null, broken = false;
        if (seen[ks[i]] === id) continue;
        for (var j = 0; j < fs.length && j < 4 && !got; j++) try { got = parse(JSON.parse((await fs[j].text()).replace(/^\ufeff/, ''))); } catch (e) { broken = true; } /* half-written: again in a minute */
        if (got) { map[ks[i]] = got; own[ks[i]] = 1; } else if (broken) bad.push(ks[i]);
        if (!broken) seen[ks[i]] = id;
      }
      var was = dirErr; dirErr = !ks.length ? 'ไม่พบไฟล์ AS0xxx.json ในโฟลเดอร์นี้' : bad.length ? 'อ่านไฟล์ไม่ได้: ' + bad.join(', ') : '';
      if (!take(map, true) && was !== dirErr) tell();
      reading = false; await share(); return true;
    } catch (e) {
      reading = false; if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) dirState = 'ask'; else dirErr = 'เปิดโฟลเดอร์ไม่ได้ ตรวจว่า OneDrive ทำงานอยู่';
      tell(); return false;
    }
  }

  /* ---------- sharing ---------- */
  async function call(method, query, body) {
    var c = W.COUNTERMEASURE_CLOUD_DEFAULTS, a = W.QEAuth, t = ''; if (!c || !c.supabaseUrl || !c.supabaseKey || !c.tableName || navigator.onLine === false) return null;
    try {
      if (a) t = typeof a.getAccessToken === 'function' ? await a.getAccessToken() : typeof a.accessToken === 'function' ? a.accessToken() : '';
      if (!t) return null;
      var h = { apikey: c.supabaseKey, Authorization: 'Bearer ' + t }; if (body) { h['Content-Type'] = 'application/json'; h.Prefer = 'resolution=merge-duplicates,return=minimal'; }
      var r = await fetch(c.supabaseUrl + '/rest/v1/' + encodeURIComponent(c.tableName) + query, { method: method, mode: 'cors', cache: 'no-store', headers: h, body: body ? JSON.stringify(body) : undefined });
      return !r || !r.ok ? null : body ? true : await r.json();
    } catch (e) { return null; }
  }
  /* Downloads the row only when it changed after the last look */
  async function pull() {
    if (pulling) return false; pulling = true;
    var rows = await call('GET', '?select=payload,updated_at&record_key=eq.' + encodeURIComponent(KEY) + (lastCloud ? '&updated_at=gt.' + encodeURIComponent(lastCloud) : '') + '&limit=1');
    pulling = false; if (!Array.isArray(rows)) return false;
    lastPull = Date.now(); var r = rows[0], p = r && r.payload;
    if (r) { lastCloud = String(r.updated_at || ''); sharedAt = Date.parse(lastCloud) || 0; if (p && p.kind === 'lines' && p.v === 1) { take(p.l); lastSent = JSON.stringify(p.l); } }
    return true;
  }
  async function share() {
    if (isViewer() || !Object.keys(own).length || !lastPull || Date.now() - Math.max(sentAt, sharedAt) < SHARE_MS) return;
    if (!await pull()) return; /* somebody else's newer lines are kept */
    if (Date.now() - Math.max(sentAt, sharedAt) < SHARE_MS) return;
    var out = {}, old = Date.now() - 4 * 24 * HOUR; Object.keys(lines).sort().forEach(function (k) { if (lines[k].at > old) out[k] = lines[k]; });
    var j = JSON.stringify(out); if (j === lastSent || j === '{}') return;
    var iso = new Date().toISOString(); sentAt = Date.now();
    if (await call('POST', '?on_conflict=record_key', [{ record_key: KEY, entity_type: 'AppConfig', payload: { kind: 'lines', v: 1, l: out }, record_date: null, updated_at: iso }])) { lastSent = j; lastCloud = iso; sharedAt = sentAt; }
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
