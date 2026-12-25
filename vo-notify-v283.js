/* vo-notify-v283: from v274, plus "a hand, please" from a teammate (countermeasure-voshare:help_*), seen on every page; the answer travels as a knock.
   v274: desk knocks, "meeting in 5 minutes", and teammate Andon Ack alerts on every page (from v273):
   - Polls countermeasure-voack:* for updates newer than page open so teammates on other tabs get a lightweight alert when someone takes an Andon line. */
(function () {
  'use strict';
  if (window.QEVNotify) return;
  var W = window, D = document, KN = 'countermeasure-presence:kn_', ACK = 'countermeasure-voack:', FRESH = 10 * 60000, SLOW = 60000, FAST = 15000, GIVEUP = 3 * 60000;
  var TH_ALIAS = { 'มานะ': 'mana', 'ณัฐชา': 'natcha', 'ชลกานต์': 'earn', 'บุลากร': 'benz', 'mana': 'มานะ', 'natcha': 'ณัฐชา', 'earn': 'ชลกานต์', 'benz': 'บุลากร' };
  var HELP = 'countermeasure-voshare:help_', HELP_MS = 15 * 60000, helpSince = new Date(Date.now() - HELP_MS).toISOString(), helpCards = {};
  var HELP_TX = { look: 'ช่วยดูงานด้วยกัน', line: 'ช่วยที่หน้าไลน์', gauge: 'ช่วยวัดชิ้นงาน', doc: 'ช่วยเรื่องเอกสาร' };
  var shown = {}, waiting = {}, reminded = {}, ackSeen = {}, ackSince = new Date().toISOString(), nextAt = 0, busy = false, actx = null;
  var api = W.QEVNotify = { reminded: reminded, knock: knock, tick: tick, onKnock: null };

  function norm(s) { return String(s || '').toLowerCase().replace(/^(p['’]?|พี่|คุณ|mr\.?|ms\.?|mrs\.?)\s*/i, '').replace(/\s+/g, ' ').trim(); }
  function samePerson(a, b) {
    var x = norm(a), y = norm(b); if (!x || !y) return false;
    if (x === y) return true;
    var x1 = x.split(/[ @.(]/)[0], y1 = y.split(/[ @.(]/)[0];
    return x1 === y1 || (TH_ALIAS[x1] && TH_ALIAS[x1] === y1) || (TH_ALIAS[y1] && TH_ALIAS[y1] === x1);
  }
  function isTargetViewer(name) {
    try {
      var list = W.QE_PEOPLE || [];
      return list.some(function (p) { return p && p.role === 'viewer' && (samePerson(p.nickname, name) || samePerson(p.fullName, name)); });
    } catch (e) { return false; }
  }
  function soundEnabled() { var p = readJson('ux_voffice_v1'); return !p || p.sound !== false; }
  function chime(kind) {
    if (officeOpen() || D.hidden || !soundEnabled()) return;
    try {
      var AC = W.AudioContext || W.webkitAudioContext; if (!AC) return;
      if (!actx) actx = new AC();
      if (actx.state === 'suspended') actx.resume();
      var t0 = actx.currentTime;
      function tone(f, off, dur, vol) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(f, t0 + off);
        g.gain.setValueAtTime(0.0001, t0 + off);
        g.gain.exponentialRampToValueAtTime(vol, t0 + off + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + off + dur);
        o.connect(g); g.connect(actx.destination); o.start(t0 + off); o.stop(t0 + off + dur + 0.02);
      }
      if (kind === 'meet') { tone(523.25, 0, 0.14, 0.05); tone(659.25, 0.12, 0.14, 0.05); tone(783.99, 0.24, 0.26, 0.06); }
      else { tone(523.25, 0, 0.12, 0.05); tone(659.25, 0.1, 0.2, 0.055); }
    } catch (e) {}
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function readJson(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function disp(w) { try { return (W.QEPeople && W.QEPeople.display && W.QEPeople.display(w)) || w; } catch (e) { return w; } }
  function myNick() {
    try { var c = W.SPDB && W.SPDB.collab, w = c && c.who && c.who(); if (w) return disp(w); } catch (e) {}
    try { return localStorage.getItem('ux_me') || ''; } catch (e) { return ''; }
  }
  function isViewer() { var c = D.body.classList; return !!(c.contains('qe-ro') || c.contains('qe84-role-viewer') || W.__QE_RO); }
  function isDnd() { var p = readJson('ux_voffice_v1'); return !!(p && p.status === 'dnd' && p.manual && p.day === ymd()); }
  function officeOpen() { return D.body.classList.contains('vo-on'); }
  function cfg() { var c = W.COUNTERMEASURE_CLOUD_DEFAULTS; return c && c.supabaseUrl && c.supabaseKey && c.tableName ? c : null; }
  async function token() {
    try {
      var a = W.QEAuth; if (!a) return '';
      if (typeof a.getAccessToken === 'function') return (await a.getAccessToken()) || '';
      if (typeof a.accessToken === 'function') return a.accessToken() || '';
    } catch (e) {}
    return '';
  }
  async function call(method, query, body) {
    var c = cfg(), t = c && navigator.onLine !== false ? await token() : ''; if (!t) return null;
    var h = { apikey: c.supabaseKey, Authorization: 'Bearer ' + t };
    if (body) { h['Content-Type'] = 'application/json'; h.Prefer = 'resolution=merge-duplicates,return=minimal'; }
    try {
      var r = await fetch(c.supabaseUrl + '/rest/v1/' + encodeURIComponent(c.tableName) + query, { method: method, mode: 'cors', cache: 'no-store', headers: h, body: body ? JSON.stringify(body) : undefined });
      if (!r || !r.ok) return null;
      return body ? true : await r.json();
    } catch (e) { return null; }
  }
  function put(p) {
    return call('POST', '?on_conflict=record_key', [{ record_key: KN + norm(p.from) + '__' + norm(p.to), entity_type: 'AppConfig', payload: p, record_date: null, updated_at: new Date().toISOString() }]);
  }

  /* ---------- cards ---------- */
  function box() {
    var b = D.getElementById('voNotify');
    if (!b) { b = D.createElement('div'); b.id = 'voNotify'; b.setAttribute('role', 'status'); b.setAttribute('aria-live', 'polite'); D.body.appendChild(b); }
    return b;
  }
  /* btns: [label, handler]; a handler that returns true keeps the card open */
  function card(ico, title, text, btns, ms) {
    var el = D.createElement('div'), b, tx, bt; el.className = 'vn-card';
    b = D.createElement('span'); b.className = 'vn-ico'; b.textContent = ico; b.setAttribute('aria-hidden', 'true');
    tx = D.createElement('div'); tx.className = 'vn-tx';
    var h = D.createElement('b'); h.textContent = title; tx.appendChild(h);
    if (text) { var s = D.createElement('small'); s.textContent = text; tx.appendChild(s); }
    bt = D.createElement('div'); bt.className = 'vn-bt';
    (btns || []).forEach(function (x, i) { var k = D.createElement('button'); k.type = 'button'; k.className = i ? '' : 'pri'; k.textContent = x[0]; k.addEventListener('click', function () { if (!x[1]()) el.remove(); }); bt.appendChild(k); });
    var c = D.createElement('button'); c.type = 'button'; c.className = 'vn-x'; c.setAttribute('aria-label', 'ปิด'); c.textContent = '✕'; c.addEventListener('click', function () { el.remove(); });
    if (bt.firstChild) tx.appendChild(bt);
    el.appendChild(b); el.appendChild(tx); el.appendChild(c);
    var bx = box(); while (bx.children.length >= 4) bx.removeChild(bx.firstChild);
    bx.appendChild(el);
    if (ms) setTimeout(function () { el.remove(); }, ms);
    return el;
  }
  function openTeams() { W.open('https://teams.microsoft.com/', '_blank', 'noopener'); }
  function ago(ms) { var m = Math.round(ms / 60000); return m < 1 ? 'เมื่อสักครู่' : 'เมื่อ ' + m + ' นาทีก่อน'; }

  /* ---------- knocks ---------- */
  /* result: 'ok' | 'viewer' | 'fail' */
  async function knock(to, why) {
    var from = myNick(); if (!from || !to) return 'fail';
    if (isViewer()) return 'viewer';
    var p = { kind: 'knock', from: from, to: to, t: Date.now(), seen: 0 }; if (why === 'help') p.m = 'help';
    if (!await put(p)) return 'fail';
    if (!isTargetViewer(to)) { waiting[norm(to)] = { to: to, t: p.t }; nextAt = Math.min(nextAt, Date.now() + FAST); }
    return 'ok';
  }
  function showKnock(p, now) {
    if (typeof api.onKnock === 'function') { try { api.onKnock(); } catch (e) {} }
    chime('knock');
    if (p.m === 'help') { card('🙌', p.from + ' กำลังไปช่วยคุณ', ago(now - p.t), [['📹 เปิด Teams', openTeams]], 0); return; }
    var acts = isViewer() ? [] : [['👋 โบกมือกลับ', function () { knock(p.from).then(function (r) { if (r !== 'ok') card('⚠️', 'ส่งไม่สำเร็จ', 'ตรวจอินเทอร์เน็ตแล้วลองใหม่', [], 8000); }); }]];
    acts.push(['📹 เปิด Teams', openTeams]);
    card('👋', p.from + ' เคาะโต๊ะเรียกคุณ', ago(now - p.t), acts, 0);
  }
  async function pollKnocks() {
    var me = norm(myNick()); if (!me) return;
    var rows = await call('GET', '?select=payload&record_key=like.' + encodeURIComponent(KN.replace(/_/g, '\\_') + '*') + '&updated_at=gt.' + encodeURIComponent(new Date(Date.now() - FRESH).toISOString()) + '&limit=40');
    if (!Array.isArray(rows)) return;
    var now = Date.now(), dnd = isDnd();
    rows.forEach(function (r) {
      var p = r && r.payload; if (!p || p.kind !== 'knock' || !p.from || !p.to || !p.t) return;
      var k = norm(p.from) + '|' + p.t, w = waiting[norm(p.to)];
      if (samePerson(p.to, me) && !p.seen && !shown[k] && !dnd && now - p.t < FRESH) {
        shown[k] = 1; showKnock(p, now);
        if (!isViewer()) put({ kind: 'knock', from: p.from, to: p.to, t: p.t, seen: now });
      }
      if (samePerson(p.from, me) && w && w.t === p.t && p.seen) { delete waiting[norm(p.to)]; card('✅', 'ขึ้นหน้าจอของ ' + p.to + ' แล้ว', 'การเคาะโต๊ะของคุณ', [], 8000); }
    });
    Object.keys(waiting).forEach(function (k) {
      var w = waiting[k]; if (now - w.t < GIVEUP) return;
      delete waiting[k]; card('⏳', w.to + ' ยังไม่เห็นการเคาะ', 'อาจไม่ได้เปิด QE Tracker อยู่ ลองทักทาง Teams', [['📹 เปิด Teams', openTeams]], 30000);
    });
  }

  /* ---------- my meetings, 5 minutes before (the office has its own card with a walk button) ---------- */
  function hm(s) { var m = /^(\d{1,2})[:.](\d{2})/.exec(String(s || '')); return m ? +m[1] * 60 + +m[2] : -1; }
  function openOffice() { if (W.QEVOffice && typeof W.QEVOffice.open === 'function') W.QEVOffice.open(); }
  function myKeys() {
    var me = norm(myNick()), out = {}, c = readJson('qe_mtg_cfg'); if (!me) return null; out[me] = 1;
    ((c && Array.isArray(c.people) && c.people) || []).forEach(function (p) {
      if (!p) return;
      var a = [p.id, p.name, p.mail].concat(Array.isArray(p.alias) ? p.alias : []).filter(Boolean);
      if (a.some(function (x) { return norm(x) === me || norm(disp(x)) === me || norm(x).split(/[ @.(]/)[0] === me; })) a.forEach(function (x) { out[norm(x)] = 1; });
    });
    return out;
  }
  function checkMeetings() {
    if (officeOpen()) return;
    var arr = readJson('qe_mtg_d_' + ymd()), keys = arr && Array.isArray(arr) ? myKeys() : null; if (!keys) return;
    var d = new Date(), now = d.getHours() * 60 + d.getMinutes();
    arr.forEach(function (m) {
      if (!m) return; var s = hm(m.s || m.start), diff = s - now; if (s < 0 || diff < -2 || diff > 6) return;
      var who = [].concat(m.who || []), inv = Array.isArray(m.inv) ? m.inv : [];
      if (!who.some(function (x) { return /^all$/i.test(String(x).trim()); }) && !who.concat(inv).some(function (x) { return keys[norm(x)] || keys[norm(disp(x))]; })) return;
      var title = String(m.t || m.title || 'ประชุม'), rk = ymd() + '|' + s + '|' + title; if (reminded[rk]) return; reminded[rk] = 1;
      chime('meet');
      card('🗓️', (diff <= 0 ? 'ถึงเวลาประชุม: ' : 'อีก ' + diff + ' นาที: ') + title, String(m.room || m.loc || ''), [['🏢 เปิด Virtual Office', openOffice], ['📹 เปิด Teams', openTeams]], 120000);
    });
  }

  async function pollAckAlerts() {
    if (officeOpen()) return;
    var me = norm(myNick()); if (!me) return;
    var rows = await call('GET', '?select=record_key,payload,updated_at&record_key=like.' + encodeURIComponent(ACK + '*') + '&updated_at=gt.' + encodeURIComponent(ackSince) + '&order=updated_at.asc&limit=30');
    if (!Array.isArray(rows) || !rows.length) return;
    var now = Date.now(), dnd = isDnd();
    rows.forEach(function (r) {
      var u = String((r && r.updated_at) || ''); if (u && u > ackSince) ackSince = u;
      var p = r && r.payload; if (!p || p.kind !== 'ack' || p.off || !p.no || !p.by || !p.at) return;
      var k = String(p.no) + '|' + norm(p.by) + '|' + p.at;
      if (ackSeen[k] || samePerson(p.by, me) || dnd) return;
      ackSeen[k] = 1;
      chime('knock');
      card('🙋', p.by + ' รับเรื่องไลน์ ' + p.no + ' แล้ว', ago(now - p.at), [['🏢 เปิด Virtual Office', openOffice]], 15000);
    });
  }

  /* ---------- a teammate asks for a hand ---------- */
  async function pollHelp() {
    var me = norm(myNick()); if (!me) return;
    var rows = await call('GET', '?select=payload,updated_at&record_key=like.' + encodeURIComponent(HELP.replace(/_/g, '\\_') + '*') + '&updated_at=gt.' + encodeURIComponent(helpSince) + '&order=updated_at.asc&limit=30');
    if (!Array.isArray(rows)) return;
    var now = Date.now(), dnd = isDnd();
    rows.forEach(function (r) {
      var u = String((r && r.updated_at) || ''); if (u > helpSince) helpSince = u;
      var p = r && r.payload; if (!p || p.kind !== 'help' || !p.by || !p.at) return;
      var by = String(p.by).slice(0, 24), id = norm(by), left = p.at + HELP_MS - now;
      if (helpCards[id]) { helpCards[id].remove(); delete helpCards[id]; }
      if (p.off || left <= 0 || samePerson(by, me) || dnd) return;
      chime('knock'); if (officeOpen() && typeof api.onKnock === 'function') { try { api.onKnock(); } catch (e) {} }
      var acts = isViewer() ? [] : [['🙌 ไปช่วย', function () { knock(by, 'help').then(function (x) { card(x === 'ok' ? '✅' : '⚠️', x === 'ok' ? 'บอก ' + by + ' แล้วว่าคุณกำลังไป' : 'ส่งไม่สำเร็จ', x === 'ok' ? '' : 'ตรวจอินเทอร์เน็ตแล้วลองใหม่', [], 8000); }); }]];
      if (!officeOpen()) acts.push(['🏢 เปิด Virtual Office', openOffice]);
      helpCards[id] = card('🆘', by + ' ขอแรงช่วย', (HELP_TX[p.m] || HELP_TX.look) + ' · ' + ago(now - p.at), acts, left);
    });
  }

  async function tick(force) {
    if (busy || D.hidden || (!force && Date.now() < nextAt)) return; busy = true;
    try {
      if (W.QEAuth && await token()) { checkMeetings(); await pollKnocks(); await pollAckAlerts(); await pollHelp(); }
    } catch (e) {}
    nextAt = Date.now() + (officeOpen() || Object.keys(waiting).length ? FAST : SLOW); busy = false;
  }
  setInterval(function () { tick(false); }, 5000);
  D.addEventListener('visibilitychange', function () { if (!D.hidden && Date.now() > nextAt - SLOW + FAST) tick(true); });
})();
