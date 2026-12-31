/* vo-notify-v316: from v283, plus one place for all alerts (openInbox), announcements that ask for "I have read it", and @name from the campus chat.
   Rows: countermeasure-voshare:ann_<author> (only the author writes it), countermeasure-voshare:annack_<person> (only that person writes it),
   countermeasure-presence:mn_<from>__<to> (the core removes it after 3 days). What has been read stays on this computer (ux_vo_inbox_v1).
   vo-notify-v283: from v274, plus "a hand, please" from a teammate (countermeasure-voshare:help_*), seen on every page; the answer travels as a knock.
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
  var api = W.QEVNotify = { reminded: reminded, knock: knock, tick: tick, onKnock: null, onMention: null, onChat: null, openInbox: openInbox, bell: bell, mention: mention };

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
    var bx = box(), old; while (bx.children.length >= 4 && (old = bx.querySelector('.vn-card:not(.keep)'))) old.remove(); /* an announcement waits for its answer */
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
    logKnock(p);
    if (typeof api.onKnock === 'function') { try { api.onKnock(); } catch (e) {} }
    chime('knock');
    if (p.m === 'help') { card('🙌', p.from + ' กำลังไปช่วยคุณ', ago(now - p.t), [['📹 เปิด Teams', openTeams]], 0); return; }
    var acts = isViewer() ? [] : [['👋 โบกมือกลับ', function () { knock(p.from).then(function (r) { if (r !== 'ok') card('⚠️', 'ส่งไม่สำเร็จ', 'ตรวจอินเทอร์เน็ตแล้วลองใหม่', [], 8000); }); }]];
    acts.push(['📹 เปิด Teams', openTeams]);
    card('👋', p.from + ' เคาะโต๊ะเรียกคุณ', ago(now - p.t), acts, 0);
  }
  function logKnock(p) { log('kn|' + norm(p.from) + '|' + p.t, p.m === 'help' ? 'help' : 'knock', p.m === 'help' ? p.from + ' กำลังไปช่วยคุณ' : p.from + ' เคาะโต๊ะเรียกคุณ', '', p.t, p.from); }
  async function pollKnocks() {
    var me = norm(myNick()); if (!me) return;
    var rows = await call('GET', '?select=payload&record_key=like.' + encodeURIComponent(KN.replace(/_/g, '\\_') + '*') + '&updated_at=gt.' + encodeURIComponent(new Date(Date.now() - FRESH).toISOString()) + '&limit=40');
    if (!Array.isArray(rows)) return;
    var now = Date.now(), dnd = isDnd();
    rows.forEach(function (r) {
      var p = r && r.payload; if (!p || p.kind !== 'knock' || !p.from || !p.to || !p.t) return;
      var k = norm(p.from) + '|' + p.t, w = waiting[norm(p.to)];
      if (samePerson(p.to, me) && !p.seen && dnd && now - p.t < FRESH) logKnock(p);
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
    var arr = readJson('qe_mtg_d_' + ymd()), keys = arr && Array.isArray(arr) ? myKeys() : null; if (!keys) return;
    var d = new Date(), now = d.getHours() * 60 + d.getMinutes();
    arr.forEach(function (m) {
      if (!m) return; var s = hm(m.s || m.start), diff = s - now; if (s < 0 || diff < -2 || diff > 6) return;
      var who = [].concat(m.who || []), inv = Array.isArray(m.inv) ? m.inv : [];
      if (!who.some(function (x) { return /^all$/i.test(String(x).trim()); }) && !who.concat(inv).some(function (x) { return keys[norm(x)] || keys[norm(disp(x))]; })) return;
      var title = String(m.t || m.title || 'ประชุม'), rk = ymd() + '|' + s + '|' + title; log('mt|' + rk, 'meet', title, pad(Math.floor(s / 60)) + ':' + pad(s % 60) + ' น. ' + String(m.room || m.loc || ''), Date.now());
      if (officeOpen() || reminded[rk]) return; reminded[rk] = 1; /* the office has its own card */
      chime('meet');
      card('🗓️', (diff <= 0 ? 'ถึงเวลาประชุม: ' : 'อีก ' + diff + ' นาที: ') + title, String(m.room || m.loc || ''), [['🏢 เปิด Virtual Office', openOffice], ['📹 เปิด Teams', openTeams]], 120000);
    });
  }

  async function pollAckAlerts() {
    var me = norm(myNick()); if (!me) return;
    var rows = await call('GET', '?select=record_key,payload,updated_at&record_key=like.' + encodeURIComponent(ACK + '*') + '&updated_at=gt.' + encodeURIComponent(ackSince) + '&order=updated_at.asc&limit=30');
    if (!Array.isArray(rows) || !rows.length) return;
    var now = Date.now(), dnd = isDnd();
    rows.forEach(function (r) {
      var u = String((r && r.updated_at) || ''); if (u && u > ackSince) ackSince = u;
      var p = r && r.payload; if (!p || p.kind !== 'ack' || p.off || !p.no || !p.by || !p.at) return;
      var k = String(p.no) + '|' + norm(p.by) + '|' + p.at;
      if (samePerson(p.by, me)) return; log('ak|' + k, 'andon', p.by + ' รับเรื่องไลน์ ' + p.no + ' แล้ว', '', +p.at || now);
      if (ackSeen[k] || dnd || officeOpen()) return;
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
      if (p.off || left <= 0 || samePerson(by, me)) return; log('hp|' + id + '|' + p.at, 'help', by + ' ขอแรงช่วย', HELP_TX[p.m] || HELP_TX.look, p.at, by); if (dnd) return;
      chime('knock'); if (officeOpen() && typeof api.onKnock === 'function') { try { api.onKnock(); } catch (e) {} }
      var acts = isViewer() ? [] : [['🙌 ไปช่วย', function () { knock(by, 'help').then(function (x) { card(x === 'ok' ? '✅' : '⚠️', x === 'ok' ? 'บอก ' + by + ' แล้วว่าคุณกำลังไป' : 'ส่งไม่สำเร็จ', x === 'ok' ? '' : 'ตรวจอินเทอร์เน็ตแล้วลองใหม่', [], 8000); }); }]];
      if (!officeOpen()) acts.push(['🏢 เปิด Virtual Office', openOffice]);
      helpCards[id] = card('🆘', by + ' ขอแรงช่วย', (HELP_TX[p.m] || HELP_TX.look) + ' · ' + ago(now - p.at), acts, left);
    });
  }

  /* ---------- v316: what has been told to me, on this computer only ---------- */
  var BOX = 'ux_vo_inbox_v1', KEEP = 7 * 86400000, ICO = { ann: '📢', at: '💬', knock: '👋', help: '🆘', andon: '🙋', meet: '🗓️' }, dlg = null, view = 'list', tab = 'all', sure = '', note = '', working = false, draft = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function clean(s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n); }
  function keyOf(n) { return norm(n).replace(/["\\,()*%]/g, ''); }
  function boxAll() { var a = readJson(BOX); return a && typeof a === 'object' && !Array.isArray(a) ? a : {}; }
  function mine() { var l = boxAll()[keyOf(myNick())], t = Date.now(); return Array.isArray(l) ? l.filter(function (x) { return x && x.id && t - x.t < KEEP; }) : []; }
  function store(l) { var k = keyOf(myNick()), a = boxAll(); if (!k) return; a[k] = l.sort(function (x, y) { return y.t - x.t; }).slice(0, 50); try { localStorage.setItem(BOX, JSON.stringify(a)); } catch (e) {} bell(); if (dlg && dlg.open && view === 'list') draw(); }
  function log(id, k, ti, tx, t, who) { /* true when it is new */
    var l = mine(); t = Math.min(+t || Date.now(), Date.now()); if (!keyOf(myNick()) || Date.now() - t > KEEP || l.some(function (x) { return x.id === id; })) return false;
    l.push({ id: id, k: k, ti: clean(ti, 80), tx: clean(tx, 240), t: t, who: clean(who, 24), r: 0 }); store(l); return true;
  }
  function read(id) { var l = mine(), ch = false; l.forEach(function (x) { if ((id === '*' || x.id === id) && !x.r) { x.r = 1; ch = true; } }); if (ch) store(l); }
  function bell() {
    var sb = D.querySelector('#qe105Sb .qe105-mid'), mb = D.querySelector('.qe225-nav [data-go="menu"]'), n = mine().filter(function (x) { return !x.r; }).length, tx = n > 9 ? '9+' : String(n);
if (sb && !D.getElementById('vnBell')) { /* the side menu; on a phone it opens with ☰, so ☰ carries the number too */
      var b = D.createElement('button'), at = [].filter.call(sb.querySelectorAll('.qe105-it'), function (x) { return /งานของฉัน/.test(x.textContent); })[0]; b.type = 'button'; b.id = 'vnBell'; b.className = 'qe105-it qe105-tl'; b.setAttribute('data-vn-bell', ''); b.setAttribute('data-qe84-role-skip', '1'); b.title = 'แจ้งเตือนและประกาศ';
      b.innerHTML = '<span class="qe105-ic">🔔</span><span class="qe105-tx">แจ้งเตือน</span><em class="qe105-bd" hidden>0</em>'; if (at) at.parentNode.insertBefore(b, at.nextSibling); else sb.appendChild(b);
    }
    if (mb && !mb.querySelector('.vn-mb')) { var d = D.createElement('em'); d.className = 'vn-mb'; d.hidden = true; mb.appendChild(d); }
    D.querySelectorAll('[data-vn-bell],.qe225-nav [data-go="menu"]').forEach(function (b) {
      var e = b.querySelector('em'); if (!e) return; if (e.textContent !== tx) e.textContent = tx; if (e.hidden !== !n) e.hidden = !n;
      if (b === mb) return; var l = n ? 'แจ้งเตือน ยังไม่อ่าน ' + n + ' รายการ' : 'แจ้งเตือน'; if (b.getAttribute('aria-label') !== l) b.setAttribute('aria-label', l);
    });
  }
  D.addEventListener('click', function (e) { var b = e.target && e.target.closest && e.target.closest('[data-vn-bell]'); if (!b) return; if (b.id === 'vnBell' && D.documentElement.classList.contains('qe105-open')) { var k = D.getElementById('qe105Back'); if (k) k.click(); } openInbox(); });

  /* ---------- v316: announcements and @name ---------- */
  var ANN = 'countermeasure-voshare:ann_', ANK = 'countermeasure-voshare:annack_', MN = 'countermeasure-presence:mn_', DAY = 86400000, news = {}, newsVer = {}, annCards = {}, later = {}, MAXANN = 5;
  function team() { var s = {}; return (W.QE_PEOPLE || []).filter(function (p) { var k = p && p.nickname && keyOf(p.nickname); if (!k || s[k] || !/^(admin|editor)$/.test(p.role || '')) return false; s[k] = 1; return true; }).map(function (p) { return p.nickname; }); }
  function write(key, p) { return call('POST', '?on_conflict=record_key', [{ record_key: key, entity_type: 'AppConfig', payload: p, record_date: null, updated_at: new Date().toISOString() }]); }
  async function row(key) { var r = await call('GET', '?select=payload&record_key=eq.' + encodeURIComponent(key)); return Array.isArray(r) ? (r[0] && r[0].payload) || {} : null; } /* null: could not be read, so nothing may be written over it */
  function items(p, k) { return (p && p.kind === 'ann' && Array.isArray(p.items) ? p.items : []).filter(function (x) { return x && x.id && x.txt && x.by && +x.from && +x.to && Array.isArray(x.who) && (!k || keyOf(x.by) === k); }).map(function (x) { return { id: clean(x.id, 60), by: clean(x.by, 24), txt: clean(x.txt, 240), at: +x.at || +x.from, from: +x.from, to: +x.to, off: x.off ? 1 : 0, who: x.who.slice(0, 20).map(function (w) { return clean(w, 24); }) }; }); }
  function anns() { var o = []; Object.keys(news).forEach(function (k) { if (k.indexOf(ANN) === 0) o = o.concat(items(news[k], k.slice(ANN.length))); }); return o.sort(function (a, b) { return b.from - a.from; }); }
  function live(a, t) { return !a.off && a.from <= t && t < a.to; }
  function acked(a, who) { var p = news[ANK + keyOf(who)]; return p && p.kind === 'annack' && p.ids && +p.ids[a.id] || 0; }
  function asks(a) { var me = myNick(); return !isViewer() && !samePerson(a.by, me) && a.who.some(function (w) { return samePerson(w, me); }); }
  function when(t) { var d = new Date(t), s = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ' น.', n = new Date(); return d.toDateString() === n.toDateString() ? s : d.getDate() + '/' + (d.getMonth() + 1) + ' ' + s; }
  async function pollNews() {
    if (!norm(myNick())) return;
    var meta = await call('GET', '?select=record_key,updated_at&or=(record_key.like.' + encodeURIComponent('countermeasure-voshare:ann*') + ',record_key.like.' + encodeURIComponent('countermeasure-presence:mn*') + ')&limit=300'); if (!Array.isArray(meta)) return;
    var have = {}, get = []; meta.forEach(function (r) { var k = String((r && r.record_key) || ''); if (![ANN, ANK, MN].some(function (p) { return k.indexOf(p) === 0; })) return; if (k.indexOf(MN) === 0 && Date.now() - Date.parse(r.updated_at) > 3 * DAY) return; have[k] = String(r.updated_at); if (newsVer[k] !== have[k]) get.push(k); });
    Object.keys(news).forEach(function (k) { if (!have[k] && newsVer[k]) { delete news[k]; delete newsVer[k]; } });
    if (get.length) {
      var rows = await call('GET', '?select=record_key,payload,updated_at&record_key=in.(' + encodeURIComponent(get.slice(0, 60).map(function (k) { return '"' + k + '"'; }).join(',')) + ')'); if (!Array.isArray(rows)) return;
      rows.forEach(function (r) { if (r && r.record_key) { news[r.record_key] = r.payload || {}; newsVer[r.record_key] = String(r.updated_at); } });
    }
    showNews(); showAts(); if (get.length && dlg && dlg.open && view === 'list') draw();
  }
  function offCard(id) { if (annCards[id]) { annCards[id].remove(); delete annCards[id]; } }
  function showNews() {
    var t = Date.now(), dnd = isDnd(), me = myNick(), on = {};
    anns().forEach(function (a) {
      if (!live(a, t)) return; var id = 'an|' + a.id;
      if (samePerson(a.by, me)) { if (a.who.length && a.who.every(function (w) { return acked(a, w); }) && log('al|' + a.id, 'ann', 'ทุกคนรับทราบประกาศของคุณแล้ว', a.txt, t) && !dnd) card('✅', 'ทุกคนรับทราบประกาศของคุณแล้ว', a.txt, [], 12000); return; }
      var isNew = log(id, 'ann', 'ประกาศจาก ' + a.by, a.txt, a.from);
      if (!asks(a)) { if (isNew && !dnd) { chime('knock'); card('📢', 'ประกาศจาก ' + a.by, a.txt, [], 30000); } return; }
      if (acked(a, me)) { read(id); return; }
      on[a.id] = 1; if (dnd || later[a.id] > t || (annCards[a.id] && annCards[a.id].isConnected)) return;
      chime('knock'); if (officeOpen() && typeof api.onKnock === 'function') { try { api.onKnock(); } catch (e) {} }
      var c = card('📢', 'ประกาศจาก ' + a.by, a.txt, [['✔ รับทราบ', function () { doAck(a, c); return true; }], ['ไว้ก่อน 15 นาที', function () { later[a.id] = Date.now() + 15 * 60000; }]], 0);
      c.classList.add('keep'); c.querySelector('.vn-x').remove(); annCards[a.id] = c;
    });
    Object.keys(annCards).forEach(function (k) { if (!on[k] || dnd) offCard(k); });
  }
  async function doAck(a, c) {
    if (working) return false; working = true; if (c) c.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
    var me = myNick(), key = ANK + keyOf(me), p = await row(key), ok = false;
    if (p) { var ids = {}, o = p.kind === 'annack' && p.ids || {}; Object.keys(o).filter(function (k) { return +o[k]; }).sort(function (x, y) { return o[y] - o[x]; }).slice(0, 39).forEach(function (k) { ids[k] = +o[k]; }); if (!ids[a.id]) ids[a.id] = Date.now(); p = { kind: 'annack', by: me, ids: ids }; ok = !!await write(key, p); }
    working = false;
    if (ok) { news[key] = p; offCard(a.id); read('an|' + a.id); note = ''; }
    else { note = 'บันทึกไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่'; if (c) { c.querySelectorAll('button').forEach(function (b) { b.disabled = false; }); var s = c.querySelector('.vn-err') || c.querySelector('.vn-tx').appendChild(D.createElement('small')); s.className = 'vn-err'; s.textContent = '⚠️ ' + note; } }
    if (dlg && dlg.open && view === 'list') draw(); return ok;
  }
  /* fn gets the list of my announcements as it is in the cloud and gives the new one, or a text why not */
  async function editMine(fn) {
    if (isViewer()) return 'บัญชีดูอย่างเดียวสร้างประกาศไม่ได้'; var me = myNick(), key = ANN + keyOf(me), p = await row(key), t = Date.now(); if (!keyOf(me) || !p) return 'อ่านข้อมูลไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่';
    var l = fn(items(p, keyOf(me)).filter(function (x) { return t - x.to < KEEP; })); if (typeof l === 'string') return l;
    p = { kind: 'ann', by: me, items: l.slice(-20) }; if (!await write(key, p)) return 'บันทึกไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่'; news[key] = p; return '';
  }
  async function mention(names, txt, id) {
    var me = myNick(), bad = []; if (!me || isViewer()) return names;
    for (var i = 0; i < names.length; i++) {
      var to = names[i], key = MN + keyOf(me) + '__' + keyOf(to), p; if (samePerson(to, me)) continue; p = await row(key); if (!p) { bad.push(to); continue; }
      var l = (p.kind === 'mn' && Array.isArray(p.list) ? p.list : []).filter(function (x) { return x && x.id && Date.now() - x.t < 3 * DAY; }).slice(-4); l.push({ id: String(id), t: Date.now(), txt: clean(txt, 120) });
      if (!await write(key, { kind: 'mn', from: me, to: to, list: l })) bad.push(to);
    }
    return bad; /* who will not be told */
  }
  function showAts() {
    var me = myNick(), l = []; Object.keys(news).forEach(function (k) {
      var p = news[k]; if (k.indexOf(MN) !== 0 || !p || p.kind !== 'mn' || !p.from || !samePerson(p.to, me) || samePerson(p.from, me)) return; var from = clean(p.from, 24);
      (Array.isArray(p.list) ? p.list : []).forEach(function (m) { if (m && m.id && m.txt && Date.now() - m.t < 3 * DAY && log('at|' + m.id, 'at', from + ' เรียกคุณในแชต', m.txt, m.t, from)) l.push({ id: 'at|' + m.id, from: from, txt: clean(m.txt, 120), t: +m.t }); });
    });
    if (!l.length || isDnd()) return; if (officeOpen() && typeof api.onMention === 'function') { if (api.onMention() === 'read') l.forEach(function (x) { read(x.id); }); return; }
    chime('knock'); if (l.length > 1) { card('💬', 'มีคนเรียกคุณในแชต ' + l.length + ' ข้อความ', '', [['เปิดดู', openInbox]], 30000); return; }
    card('💬', l[0].from + ' เรียกคุณในแชต', l[0].txt + ' · ' + ago(Math.max(0, Date.now() - l[0].t)), [['💬 ตอบ', function () { read(l[0].id); reply(l[0].from); }]], 30000);
  }
  function reply(who) { /* the office may still have to load */
    var n = 0; openOffice(); (function go() { if (officeOpen() && typeof api.onChat === 'function') { api.onChat(who); return; } if (++n < 60) setTimeout(go, 400); })();
  }

  /* ---------- v316: the window ---------- */
  function btn(a, v, t, c, x) { return '<button type="button" data-vb="' + a + '"' + (v ? ' data-v="' + esc(v) + '"' : '') + (c ? ' class="' + c + '"' : '') + ' data-qe84-role-skip="1"' + (x || '') + '>' + t + '</button>'; }
  function openInbox() {
    if (!dlg) {
      dlg = D.createElement('dialog'); dlg.id = 'voInbox'; dlg.tabIndex = -1; dlg.setAttribute('aria-labelledby', 'voInboxT'); D.body.appendChild(dlg);
      ['keydown', 'keyup'].forEach(function (k) { dlg.addEventListener(k, function (e) { e.stopPropagation(); }); }); /* the avatar does not walk while somebody types here */
      dlg.addEventListener('click', onBox); dlg.addEventListener('submit', onSend); dlg.addEventListener('close', function () { view = 'list'; sure = note = ''; });
      dlg.addEventListener('input', function (e) { if (e.target.name === 'txt') dlg.querySelector('.vb-n').textContent = e.target.value.length + '/240'; });
    }
    view = 'list'; tab = 'all'; sure = note = ''; draw(); if (!dlg.open) dlg.showModal(); dlg.focus(); dlg.scrollTop = 0; tick(true);
  }
  function annHtml(a, t) {
    var own = samePerson(a.by, myNick()), done = a.who.filter(function (w) { return acked(a, w); }), wait = a.who.filter(function (w) { return !acked(a, w); }), ok = acked(a, myNick()), h = '';
    if (own) h = '<small>รับทราบ ' + done.length + '/' + a.who.length + (wait.length ? ' · รอ ' + esc(wait.join(', ')) : ' · ครบแล้ว ✅') + '</small>' + (sure === a.id ? '<div class="vb-r"><small>ปิดประกาศนี้เลยไหม</small>' + btn('off', a.id, 'ปิดประกาศ', 'bad') + btn('keep', '', 'ไม่ปิด') + '</div>' : '<div class="vb-r">' + btn('sure', a.id, 'ปิดก่อนเวลา') + '</div>');
    else if (asks(a)) h = ok ? '<small>✅ รับทราบแล้ว ' + when(ok) + '</small>' : '<div class="vb-r">' + btn('ack', a.id, '✔ รับทราบ', 'pri') + '</div>';
    return '<li class="vb-an"><b>' + esc(own ? 'ประกาศของคุณ' : a.by) + '</b><p>' + esc(a.txt) + '</p><small>' + (a.from > t ? 'เริ่ม ' + when(a.from) + ' · ' : '') + 'ถึง ' + when(a.to) + '</small>' + h + '</li>';
  }
  function draw() {
    var t = Date.now(), l = mine(), nw = l.filter(function (x) { return !x.r; }), an = anns().filter(function (a) { return !a.off && t < a.to && (a.from <= t || samePerson(a.by, myNick())); }), had = dlg.contains(D.activeElement) && D.activeElement !== dlg ? D.activeElement : null, k = had && [had.getAttribute('data-vb'), had.getAttribute('data-v')];
    var head = '<header><h2 id="voInboxT">' + (view === 'new' ? '📢 สร้างประกาศ' : '🔔 แจ้งเตือน') + '</h2>' + btn('x', '', '✕', 'vb-x', ' aria-label="ปิด"') + '</header>', err = '<p class="vb-err" role="alert">' + (note ? '⚠️ ' + esc(note) : '') + '</p>';
    if (view === 'new') {
      var d = draft; dlg.innerHTML = head + '<form><label>ข้อความ <span class="vb-n">' + d.txt.length + '/240</span><textarea name="txt" rows="3" maxlength="240" required placeholder="เช่น วันนี้ 15:00 ประชุมทีมที่ห้องใหญ่">' + esc(d.txt) + '</textarea></label>' +
        '<div class="vb-2"><label>เริ่ม<input type="datetime-local" name="from" required value="' + d.from + '"></label><label>จบ<input type="datetime-local" name="to" required value="' + d.to + '"></label></div>' +
        '<fieldset><legend>ต้องกดรับทราบ</legend>' + team().filter(function (n) { return !samePerson(n, myNick()); }).map(function (n) { return '<label class="vb-c"><input type="checkbox" name="who" value="' + esc(n) + '"' + (d.who.indexOf(n) >= 0 ? ' checked' : '') + '> ' + esc(n) + '</label>'; }).join('') + '</fieldset>' +
        '<p class="vb-warn">ห้ามใส่ข้อมูลลูกค้าหรือความลับ ข้อความและการรับทราบจะเก็บในประวัติของระบบ แม้ปิดประกาศแล้ว</p>' + err + '<div class="vb-r"><button type="submit" class="pri" data-qe84-role-skip="1">📢 ส่งประกาศ</button>' + btn('back', '', 'ยกเลิก') + '</div></form>';
      return;
    }
    var sh = tab === 'new' ? nw : l;
    dlg.innerHTML = head + err + (an.length ? '<h3>ประกาศที่ยังมีผล</h3><ul>' + an.map(function (a) { return annHtml(a, t); }).join('') + '</ul>' : '') + (isViewer() ? '' : '<div class="vb-r">' + btn('new', '', '📢 สร้างประกาศ') + '</div>') +
      '<div class="vb-tabs" role="group" aria-label="แสดง">' + btn('tab', 'all', 'ทั้งหมด', '', ' aria-pressed="' + (tab === 'all') + '"') + btn('tab', 'new', 'ยังไม่อ่าน ' + nw.length, '', ' aria-pressed="' + (tab === 'new') + '"') + (nw.length ? btn('all', '', 'อ่านทั้งหมดแล้ว', 'vb-all') : '') + '</div>' +
      (sh.length ? '<ul>' + sh.map(function (x) { return '<li class="' + (x.r ? '' : 'nw') + '">' + btn('it', x.id, '<i aria-hidden="true">' + (ICO[x.k] || '🔔') + '</i><span><b>' + esc(x.ti) + '</b>' + (x.tx ? '<em>' + esc(x.tx) + '</em>' : '') + '<small>' + when(x.t) + (x.r ? '' : ' · ยังไม่อ่าน') + '</small></span>', 'vb-it') + (x.k === 'at' && x.who && !isViewer() ? btn('re', x.id, '💬 ตอบ') : '') + '</li>'; }).join('') + '</ul>' : '<p class="vb-0">' + (tab === 'new' ? 'อ่านครบแล้ว' : 'ยังไม่มีแจ้งเตือนใน 7 วันที่ผ่านมา') + '</p>');
    if (had) { var f = [].filter.call(dlg.querySelectorAll('button'), function (b) { return b.getAttribute('data-vb') === k[0] && b.getAttribute('data-v') === k[1]; })[0]; (f || dlg).focus({ preventScroll: true }); }
  }
  function loc(t) { var d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  async function onBox(e) {
    if (e.target === dlg) { var r = dlg.getBoundingClientRect(); if (view === 'list' && e.detail && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dlg.close(); return; }
    var b = e.target.closest('[data-vb]'); if (!b) return; var k = b.getAttribute('data-vb'), v = b.getAttribute('data-v'), x;
    if (k === 'x') dlg.close();
    else if (k === 'tab') { tab = v; draw(); }
    else if (k === 'all') read('*');
    else if (k === 'it') read(v);
    else if (k === 're') { x = mine().filter(function (i) { return i.id === v; })[0]; read(v); dlg.close(); if (x) reply(x.who); }
    else if (k === 'new') { var t = Date.now(); draft = { txt: '', from: loc(t), to: loc(t + DAY), who: team().filter(function (n) { return !samePerson(n, myNick()); }) }; view = 'new'; note = ''; draw(); dlg.querySelector('textarea').focus(); }
    else if (k === 'back') { view = 'list'; note = ''; draw(); dlg.focus(); }
    else if (k === 'sure' || k === 'keep') { sure = k === 'sure' ? v : ''; draw(); }
    else if (k === 'ack') { b.disabled = true; x = anns().filter(function (a) { return a.id === v; })[0]; if (x) await doAck(x, annCards[v]); else draw(); }
    else if (k === 'off' && !working) { working = true; b.disabled = true; note = await editMine(function (l) { l.forEach(function (a) { if (a.id === v) a.off = 1; }); return l; }); working = false; sure = ''; draw(); }
  }
  async function onSend(e) {
    e.preventDefault(); if (working) return; var f = e.target, t = Date.now(), a = { id: keyOf(myNick()) + '_' + t, by: myNick(), txt: clean(f.elements.txt.value, 240), at: t, from: Date.parse(f.elements.from.value), to: Date.parse(f.elements.to.value), who: [].filter.call(f.querySelectorAll('[name=who]'), function (c) { return c.checked; }).map(function (c) { return c.value; }) };
    draft = { txt: f.elements.txt.value, from: f.elements.from.value, to: f.elements.to.value, who: a.who };
    note = !a.txt ? 'ใส่ข้อความก่อน' : !a.from || !a.to ? 'เลือกเวลาเริ่มและจบ' : a.to <= Math.max(a.from, t) ? 'เวลาจบต้องอยู่หลังเวลาเริ่มและหลังเวลานี้' : a.from > t + 7 * DAY || a.to - a.from > 7 * DAY + 60000 ? 'ตั้งล่วงหน้าและให้มีผลได้ไม่เกิน 7 วัน' : !a.who.length ? 'เลือกคนที่ต้องรับทราบอย่างน้อย 1 คน' : '';
    if (!note) {
      working = true; f.querySelector('[type=submit]').disabled = true;
      note = await editMine(function (l) { return l.filter(function (x) { return !x.off && x.to > t; }).length >= MAXANN ? 'มีประกาศที่ยังมีผลครบ ' + MAXANN + ' เรื่องแล้ว ปิดบางเรื่องก่อน' : l.concat([a]); }); working = false;
    }
    if (!note) { view = 'list'; draft = null; draw(); dlg.focus(); dlg.scrollTop = 0; } else { draw(); var er = dlg.querySelector('.vb-err'); if (er) er.scrollIntoView({ block: 'nearest' }); }
  }

  async function tick(force) {
    if (busy || D.hidden || (!force && Date.now() < nextAt)) return; busy = true;
    try {
      if (W.QEAuth && await token()) { checkMeetings(); await pollKnocks(); await pollAckAlerts(); await pollHelp(); await pollNews(); }
    } catch (e) {}
    nextAt = Date.now() + (officeOpen() || Object.keys(waiting).length ? FAST : SLOW); busy = false;
  }
  bell(); setInterval(function () { bell(); tick(false); }, 5000);
  D.addEventListener('visibilitychange', function () { if (!D.hidden && Date.now() > nextAt - SLOW + FAST) tick(true); });
})();
