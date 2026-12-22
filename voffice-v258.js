/* voffice-v258: QE Electronics Interactive 3D Virtual Campus (supersedes voffice-v257.js).
   - Sidebar tidy: hides standalone "คู่มือ" from left sidebar and moves it cleanly inside "⚙️ เครื่องมือ" (#nvMenu).
   - Clean 2-strip header OUTSIDE the 3D canvas (zero floating bar covering the map):
       Row 1: Title + online count · Move-Me pills (💻 Office · 🎧 โฟกัส · 🏭 หน้าไลน์ · 🔬 QC ABS · 🗓️ ประชุม · 🍽️ โรงอาหาร/ลา) · 📋 รายละเอียด · ⛶ เต็มจอ
       Row 2: Camera Zone Jump pills (🗺️ ภาพรวม · 💻 Office · 🗓️ ห้องประชุม · 🏭 ไลน์ Gemba · 🔬 QC ABS · 🍽️ โรงอาหาร/ลา) + 15 Rooms & 24 Lines dropdowns
   - 24 real ABS Production Lines with full details (Line No., Line Name/Type, Part/Model, SEMI 1/2 — NO person names),
     all GREEN (Normal Production) with built-in state:'normal'|'breakdown' ready for future real-time Breakdown (red).
   - Clicking 💻 Office ALWAYS walks your character back to your QE Office desk.
   Rollback: swap voffice-v258.js back to voffice-v257.js in index.html & service-worker-v98.js. */
(function () {
  'use strict';
  if (window.__qeVOffice257 || window.__qeVOffice258) return;
  window.__qeVOffice257 = true;
  window.__qeVOffice258 = true;

  var D = document, W = window, LS_KEY = 'ux_voffice_v1', PFX = 'qe_org_photo_';
  var PHOTO_OK = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/;
  var VIEW_IDS = ['viewToday', 'viewMyWork', 'viewMeet', 'viewSheet', 'viewTracker', 'viewMainJobs', 'viewMission', 'viewHoshin'];
  var rAF = W.requestAnimationFrame ? W.requestAnimationFrame.bind(W) : function (fn) { return setTimeout(function () { fn(Date.now()); }, 16); };
  var cAF = W.cancelAnimationFrame ? W.cancelAnimationFrame.bind(W) : clearTimeout;

  function q(s, r) { return (r || D).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayYmd() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function nowMin() { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
  function isBreakTime() { var m = nowMin(); return m >= 750 && m < 810; } /* 12:30 - 13:30 */
  function norm(s) { return String(s || '').toLowerCase().replace(/^(p['’]?|พี่|คุณ|mr\.?|ms\.?|mrs\.?)\s*/i, '').replace(/\s+/g, ' ').trim(); }
  function motionOn() { return !D.documentElement.classList.contains('tm-off') && !(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches); }

  var TH_ALIAS = {
    'มานะ': 'mana', 'ณัฐชา': 'natcha', 'ชลกานต์': 'earn', 'บุลากร': 'benz',
    'mana': 'มานะ', 'natcha': 'ณัฐชา', 'earn': 'ชลกานต์', 'benz': 'บุลากร'
  };

  /* ---------- Campus World Geometry (1760 x 1080 3D Diorama Space) ---------- */
  var WW = 1760, WH = 1080;
  var ZONES = [
    { id: 'office',  name: '💻 QE Electronics Office', sub: 'โซนโต๊ะทำงานทีม QE',                                  x: 28,   y: 28,  w: 612,  h: 410, bg: '#f8faff', bd: '#c7d2fe', acc: '#4f46e5', darkBg: '#172033' },
    { id: 'meeting', name: '🗓️ ห้องประชุม (Siam Aisin)', sub: '15 ห้อง · เชื่อมปฏิทินหน้าประชุม',                     x: 668,  y: 28,  w: 1064, h: 410, bg: '#f6f3ff', bd: '#ddd6fe', acc: '#7c3aed', darkBg: '#1c1833' },
    { id: 'gemba',   name: '🏭 Gemba · ABS Production Lines', sub: '24 ไลน์ · 🟢 Normal Production (รอเชื่อม Real-time)', x: 28,   y: 468, w: 1034, h: 584, bg: '#f0fdf4', bd: '#bbf7d0', acc: '#16a34a', darkBg: '#102418' },
    { id: 'qc',      name: '🔬 QC ABS Zone',           sub: 'QC Inspection & ชิ้นงาน Trial',                        x: 1090, y: 468, w: 320,  h: 584, bg: '#effeff', bd: '#a5f3fc', acc: '#0891b2', darkBg: '#11252c' },
    { id: 'rest',    name: '🍽️ โรงอาหาร / 🌴 ลาพักร้อน', sub: 'พักเที่ยง 12:30–13:30 & ลางาน',                        x: 1438, y: 468, w: 294,  h: 584, bg: '#f0fdf5', bd: '#bbf7d0', acc: '#15803d', darkBg: '#12261c' }
  ];

  /* 15 Real Meeting Rooms */
  var ROOM_DEFS = [
    { id: 'mr1',  name: 'SA-Meeting Room 1',                    short: 'Room 1',                          rx: /\bmeeting\s*room\s*0?1\b(?!\d)/i },
    { id: 'mr2',  name: 'SA-Meeting Room 2',                    short: 'Room 2',                          rx: /\bmeeting\s*room\s*0?2\b/i },
    { id: 'mr3',  name: 'SA-Meeting Room 3',                    short: 'Room 3',                          rx: /\bmeeting\s*room\s*0?3\b/i },
    { id: 'mr4',  name: 'SA-Meeting Room 4',                    short: 'Room 4',                          rx: /\bmeeting\s*room\s*0?4\b/i },
    { id: 'mr5',  name: 'SA-Meeting Room 5',                    short: 'Room 5',                          rx: /\bmeeting\s*room\s*0?5\b/i },
    { id: 'mr6',  name: 'SA-Meeting Room 6',                    short: 'Room 6',                          rx: /\bmeeting\s*room\s*0?6\b/i },
    { id: 'mr7',  name: 'SA-Meeting Room 7',                    short: 'Room 7',                          rx: /\bmeeting\s*room\s*0?7\b/i },
    { id: 'mr8',  name: 'SA-Meeting Room 8',                    short: 'Room 8',                          rx: /\bmeeting\s*room\s*0?8\b/i },
    { id: 'mr9',  name: 'SA-Meeting Room 9',                    short: 'Room 9',                          rx: /\bmeeting\s*room\s*0?9\b/i },
    { id: 'mr10', name: 'SA-Meeting Room 10',                   short: 'Room 10',                         rx: /\bmeeting\s*room\s*10\b/i },
    { id: 'mr11', name: 'SA-Meeting Room 11',                   short: 'Room 11',                         rx: /\bmeeting\s*room\s*11\b/i },
    { id: 'mr12', name: 'SA-Meeting Room 12',                   short: 'Room 12',                         rx: /\bmeeting\s*room\s*12\b/i },
    { id: 'plh',  name: 'SA-PL HALL',                           short: 'SA-PL HALL',                      rx: /\bpl\s*hall\b/i },
    { id: 'absz', name: 'ABS Rest zone',                        short: 'ABS Rest zone',                   rx: /abs|rest|team|online/i },
    { id: 'cowk', name: 'Co-working room (ห้องถ่ายเอกสารเก่า)', short: 'Co-working (ห้องถ่ายเอกสารเก่า)', rx: /co-?work|ถ่ายเอกสาร|copy/i }
  ];
  var ROOMS = [];
  (function layoutRooms() {
    var x0 = 688, y0 = 84, gap = 12;
    for (var i = 0; i < 6; i++) {
      var rw = 160, rh = 98;
      ROOMS.push(Object.assign({}, ROOM_DEFS[i], { x: x0 + i * (rw + gap), y: y0, w: rw, h: rh, cx: x0 + i * (rw + gap) + rw / 2, cy: y0 + rh / 2 + 8 }));
    }
    for (var j = 0; j < 6; j++) {
      var rw2 = 160, rh2 = 98, yy2 = y0 + 112;
      ROOMS.push(Object.assign({}, ROOM_DEFS[6 + j], { x: x0 + j * (rw2 + gap), y: yy2, w: rw2, h: rh2, cx: x0 + j * (rw2 + gap) + rw2 / 2, cy: yy2 + rh2 / 2 + 8 }));
    }
    var rw3 = 332, rh3 = 104, gap3 = 14, yy3 = y0 + 224;
    for (var k = 0; k < 3; k++) {
      var rx3 = x0 + k * (rw3 + gap3);
      ROOMS.push(Object.assign({}, ROOM_DEFS[12 + k], { x: rx3, y: yy3, w: rw3, h: rh3, cx: rx3 + rw3 / 2, cy: yy3 + rh3 / 2 + 8 }));
    }
  })();

  /* 24 Real ABS Production Lines (full detail, NO person names; all green Normal Production, ready for future Breakdown) */
  var BASE_LINES = [
    { no: 'AS-186', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'Harness Sub-Assy',  grp: 'SEMI 1' },
    { no: 'AS-270', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'Clamp (F/G)',       grp: 'SEMI 1' },
    { no: 'AS-272', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'Clamp (F/G)',       grp: 'SEMI 1' },
    { no: 'AS-144', part: 'Hub type / All model',          shortPart: 'Hub type',     name: 'Detector Sub-Assy', grp: 'SEMI 2' },
    { no: 'AS-232', part: 'Hub type / All model',          shortPart: 'Hub type',     name: 'Detector Sub-Assy', grp: 'SEMI 2' },
    { no: 'AS-142', part: 'Hub type / All model',          shortPart: 'Hub type',     name: 'Hub (F/G)',         grp: 'SEMI 2' },
    { no: 'AS-248', part: 'Hub type / All model',          shortPart: 'Hub type',     name: 'Hub (F/G)',         grp: 'SEMI 2' },
    { no: 'AS-187', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'Harness Sub-Assy',  grp: 'SEMI 1' },
    { no: 'AS-252', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'Clamp (F/G)',       grp: 'SEMI 1' },
    { no: 'AS-254', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'Clamp (F/G)',       grp: 'SEMI 1' },
    { no: 'AS-271', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'Clamp (F/G)',       grp: 'SEMI 1' },
    { no: 'AS-273', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'Clamp (F/G)',       grp: 'SEMI 1' },
    { no: 'AS-286', part: 'Direct type / All model',       shortPart: 'Direct type',  name: 'Holder Sub-Assy',   grp: 'SEMI 2' },
    { no: 'AS-285', part: 'Direct type / All model',       shortPart: 'Direct type',  name: 'Direct (F/G)',      grp: 'SEMI 1' },
    { no: 'AS-181', part: 'Wire, Direct type / All model', shortPart: 'Wire/Direct',  name: 'Injection',         grp: 'SEMI 1' },
    { no: 'AS-219', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'Harness Sub-Assy',  grp: 'SEMI 1' },
    { no: 'AS-131', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'Clamp (F/G)',       grp: 'SEMI 1' },
    { no: 'AS-251', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'Clamp (F/G)',       grp: 'SEMI 1' },
    { no: 'AS-253', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'Clamp (F/G)',       grp: 'SEMI 1' },
    { no: 'AS-185', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'IC forming',        grp: 'SEMI 2' },
    { no: 'AS-151', part: 'Wire type / All model',         shortPart: 'Wire type',    name: 'Clamp (F/G)',       grp: 'SEMI 2' },
    { no: 'AS-99',  part: 'Direct (MPU) Service part',     shortPart: 'Service part', name: 'Sub-Assy',          grp: 'SEMI 1' },
    { no: 'AS-108', part: 'Direct (MPU) Service part',     shortPart: 'Service part', name: 'Direct (F/G)',      grp: 'SEMI 1' },
    { no: 'AS-110', part: 'Direct (MPU) Service part',     shortPart: 'Service part', name: 'Direct (F/G)',      grp: 'SEMI 1' }
  ];
  var lineStateMap = {}; /* future real-time feed: { 'AS-248': 'breakdown' | 'normal' } */
  var LINE_BAYS = [];
  function buildLineBays() {
    var list = BASE_LINES.map(function (x) {
      return {
        no: x.no, part: x.part, shortPart: x.shortPart, name: x.name, grp: x.grp,
        state: lineStateMap[x.no] || 'normal'
      };
    });
    var seen = {};
    list.forEach(function (x) { seen[x.no.replace(/[^a-z0-9]/gi, '').toUpperCase()] = x; });
    try {
      var mj = JSON.parse(localStorage.getItem('qe_mainjobs_data_v2') || 'null');
      var org = mj && (mj.org || (mj.data && mj.data.org));
      if (org && Array.isArray(org.lines)) {
        org.lines.forEach(function (l) {
          var no = String(l.line || '').trim();
          if (!no) return;
          var key = no.replace(/[^a-z0-9]/gi, '').toUpperCase();
          if (seen[key]) {
            if (!seen[key].part && l.part) seen[key].part = l.part;
            if (!seen[key].name && l.name) seen[key].name = l.name;
            if (!seen[key].grp && l.grp) seen[key].grp = l.grp;
          } else if (list.length < 32) {
            var sp = /service/i.test(l.part || '') ? 'Service part' : String(l.part || '').split('/')[0].trim();
            var item = { no: no, part: l.part || '', shortPart: sp || 'ABS Line', name: l.name || '', grp: l.grp || '', state: lineStateMap[no] || 'normal' };
            seen[key] = item; list.push(item);
          }
        });
      }
    } catch (e) { /* ignore */ }

    var cols = 8, rows = Math.ceil(list.length / cols);
    var x0 = 46, y0 = 528, gw = 116, gapX = 10, gh = rows > 3 ? 116 : 158, gapY = rows > 3 ? 14 : 20;
    LINE_BAYS = list.map(function (ln, idx) {
      var c = idx % cols, r = Math.floor(idx / cols);
      var bx = x0 + c * (gw + gapX), by = y0 + r * (gh + gapY);
      return Object.assign({}, ln, { x: bx, y: by, w: gw, h: gh, cx: bx + gw / 2, cy: by + gh - 20 });
    });
  }

  var STATUS_MODES = [
    { id: 'office',  zone: 'office',  ico: '💻', label: 'Office',        col: '#16a34a' },
    { id: 'focus',   zone: 'office',  ico: '🎧', label: 'โฟกัส',         col: '#6366f1' },
    { id: 'gemba',   zone: 'gemba',   ico: '🏭', label: 'หน้าไลน์',      col: '#15803d' },
    { id: 'qc',      zone: 'qc',      ico: '🔬', label: 'QC ABS',        col: '#0891b2' },
    { id: 'meeting', zone: 'meeting', ico: '🗓️', label: 'ประชุม',        col: '#7c3aed' },
    { id: 'rest',    zone: 'rest',    ico: '🍽️', label: 'โรงอาหาร/ลา',   col: '#0f766e' }
  ];

  /* Device-local state for own character */
  var myPref = { status: 'office', manual: false, roomId: '', lineNo: '', x: null, y: null, customPos: false };
  try {
    var saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      if (saved.status) myPref.status = (saved.status === 'avail' ? 'office' : saved.status === 'break' ? 'rest' : saved.status);
      if (saved.manual) myPref.manual = true;
      if (saved.roomId) myPref.roomId = String(saved.roomId);
      if (saved.lineNo) myPref.lineNo = String(saved.lineNo);
      if (isFinite(saved.x) && isFinite(saved.y)) { myPref.x = +saved.x; myPref.y = +saved.y; myPref.customPos = !!saved.customPos; }
    }
  } catch (e) { /* ignore */ }
  function savePref() { try { localStorage.setItem(LS_KEY, JSON.stringify(myPref)); } catch (e) { /* ignore */ } }

  /* ---------- Live Data Readers (100% read-only) ---------- */
  function photoSrc(key) {
    try {
      var k = PFX + String(key).toLowerCase().replace(/[^a-z0-9_-]+/g, '_');
      var v = localStorage.getItem(k);
      return typeof v === 'string' && v.length < 130000 && PHOTO_OK.test(v) ? v : '';
    } catch (e) { return ''; }
  }
  function currentUserNick() {
    try {
      var c = W.SPDB && W.SPDB.collab;
      if (c && c.who) {
        var w = c.who();
        if (w) return (W.QEPeople && W.QEPeople.display ? W.QEPeople.display(w) : w);
      }
    } catch (e) { /* ignore */ }
    try { var m = localStorage.getItem('ux_me'); if (m) return m; } catch (e) { /* ignore */ }
    var sb = q('#qe105Sb .qe105-ac b');
    return sb ? (sb.textContent || '').trim() : '';
  }
  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.abs(h);
  }
  function charAppearance(nick, color) {
    var nk = norm(nick), h = hashStr(nk || 'qe');
    var isFem = /natcha|earn|ณัฐชา|ชลกานต์|จูน|ปุ้ย|แนน|ฝ้าย|แพรว|น้ำ|เมย์|ตาล/i.test(nk);
    var hairs = ['#1e293b', '#3b2416', '#292524', '#451a03', '#1f2937'];
    var skins = ['#fde0c4', '#f8d2b0', '#f3c69f', '#fad6b8'];
    return {
      shirt: color || '#4f46e5', pants: '#1e293b',
      hairCol: hairs[h % hairs.length], skin: skins[(h >> 3) % skins.length],
      hairStyle: isFem ? (h % 2 === 0 ? 'bob' : 'pony') : (h % 3 === 0 ? 'part' : h % 3 === 1 ? 'spiky' : 'neat'),
      glasses: (h % 5 === 0)
    };
  }

  function loadPeople() {
    var list = [], seen = {};
    var PALETTE = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4', '#ef4444'];
    function add(p) {
      var nk = norm(p.nick || p.short || p.name);
      if (!nk || seen[nk] || nk === 'qe all' || nk === 'guest') return;
      seen[nk] = true;
      p.look = charAppearance(p.nick, p.color);
      list.push(p);
    }
    try {
      var mj = JSON.parse(localStorage.getItem('qe_mainjobs_data_v2') || 'null');
      var org = mj && (mj.org || (mj.data && mj.data.org));
      if (org && Array.isArray(org.members)) {
        org.members.forEach(function (m, idx) {
          var nick = m.nick || m.short || m.name || ('Member ' + (idx + 1));
          add({
            id: m.id || ('m' + idx), key: 'm:' + (m.id || idx),
            nick: nick, name: m.name || nick, mail: m.mail || '',
            color: m.color || PALETTE[idx % PALETTE.length],
            photo: photoSrc('m:' + (m.id || idx))
          });
        });
      }
      if (org && org.chart && org.chart.sect && (org.chart.sect.rep || org.chart.sect.name)) {
        var s = org.chart.sect, nm = s.rep || s.name;
        var mNick = /\(([^)]+)\)\s*$/.exec(nm);
        add({
          id: 'sect', key: 'sect', nick: mNick ? mNick[1].trim() : nm, name: nm,
          mail: s.mail || '', color: '#0ea5e9', photo: photoSrc('sect')
        });
      }
    } catch (e) { /* ignore */ }
    if (!list.length) {
      ['Benz', 'Earn', 'Mana', 'Natcha'].forEach(function (n, idx) {
        add({ id: 'd' + idx, key: 'd' + idx, nick: n, name: n, mail: '', color: PALETTE[idx], photo: '' });
      });
    }
    return list;
  }

  function matchPerson(person, label) {
    if (!label) return false;
    var a = norm(label);
    if (!a) return false;
    var disp = (W.QEPeople && W.QEPeople.display) ? norm(W.QEPeople.display(label)) : '';
    var cands = [norm(person.nick), norm(person.name), norm((person.mail || '').split('@')[0]), norm(person.id)];
    var firstWord = a.split(' ')[0];
    var aliasA = TH_ALIAS[firstWord] || TH_ALIAS[a] || '';
    for (var i = 0; i < cands.length; i++) {
      var c = cands[i];
      if (!c) continue;
      if (c === a || (disp && c === disp)) return true;
      if (aliasA && (c === aliasA || c.indexOf(aliasA) >= 0)) return true;
      if (c.length >= 3 && (a.indexOf(c) >= 0 || (c.indexOf(firstWord) >= 0 && firstWord.length >= 3))) return true;
    }
    return false;
  }

  function loadOnlineMap(people) {
    var map = {};
    try {
      var arr = W.SPDB && W.SPDB.collab && W.SPDB.collab.online ? W.SPDB.collab.online() : [];
      if (Array.isArray(arr)) {
        arr.forEach(function (o) {
          var who = (o && (o.who || o.name || o.email)) || '';
          var disp = (W.QEPeople && W.QEPeople.display) ? W.QEPeople.display(who) : who;
          people.forEach(function (p) {
            if (matchPerson(p, who) || matchPerson(p, disp)) {
              map[p.id] = { tab: o.tab || 'ออนไลน์', mine: !!o.mine };
            }
          });
        });
      }
    } catch (e) { /* ignore */ }
    return map;
  }

  function parseHm(s) {
    var m = /(\d{1,2})[:.](\d{2})/.exec(String(s || ''));
    return m ? (+m[1] * 60 + +m[2]) : -1;
  }
  function matchRoomId(roomStr) {
    var rs = String(roomStr || '').trim();
    if (!rs) return 'absz';
    for (var i = 0; i < ROOMS.length; i++) {
      if (ROOMS[i].rx.test(rs)) return ROOMS[i].id;
    }
    return 'absz';
  }

  function loadMeetingsToday(people) {
    var byPerson = {}, byRoom = {}, liveRooms = {}, allToday = [];
    var now = nowMin();
    var cfgPeople = [];
    try {
      var cfg = JSON.parse(localStorage.getItem('qe_mtg_cfg') || 'null');
      if (cfg && Array.isArray(cfg.people)) cfgPeople = cfg.people;
    } catch (e) { /* ignore */ }
    var idToNames = {};
    cfgPeople.forEach(function (cp) {
      if (!cp || !cp.id) return;
      idToNames[String(cp.id).toLowerCase()] = [cp.id, cp.name, cp.mail].concat(Array.isArray(cp.alias) ? cp.alias : []).filter(Boolean);
    });
    function resolveWhoList(arr) {
      var out = [];
      (arr || []).forEach(function (tok) {
        var s = String(tok || '').trim();
        if (!s) return;
        out.push(s);
        var mapped = idToNames[s.toLowerCase()];
        if (mapped) out = out.concat(mapped);
      });
      return out;
    }
    try {
      var raw = localStorage.getItem('qe_mtg_d_' + todayYmd());
      var arr = raw ? JSON.parse(raw) : [];
      if (Array.isArray(arr)) {
        var dedup = {};
        arr.forEach(function (m) {
          if (!m || typeof m !== 'object') return;
          var sStr = String(m.s || m.start || ''), eStr = String(m.e || m.end || '');
          var title = String(m.t || m.title || 'ประชุม'), roomRaw = String(m.room || m.loc || '');
          var key = sStr + '|' + eStr + '|' + title + '|' + roomRaw;
          if (dedup[key]) return;
          dedup[key] = true;

          var s = parseHm(sStr), e = parseHm(eStr);
          if (s >= 0 && (e < 0 || e <= s)) e = s + 60;
          var isNow = s >= 0 && now >= s && now <= e;
          var leftMin = isNow ? Math.max(1, e - now) : 0;
          var roomId = matchRoomId(roomRaw);
          var whoTokens = resolveWhoList(Array.isArray(m.who) ? m.who : (m.who ? [m.who] : []));
          var invTokens = resolveWhoList(Array.isArray(m.inv) ? m.inv : []);
          var isAll = whoTokens.some(function (x) { return /^all$/i.test(x); });

          var info = {
            title: title, time: (sStr && eStr) ? (sStr + '–' + eStr) : sStr,
            s: s, e: e, isNow: isNow, leftMin: leftMin,
            roomRaw: roomRaw || 'ABS Rest zone', roomId: roomId, attendees: []
          };
          people.forEach(function (p) {
            var hit = isAll || whoTokens.some(function (x) { return matchPerson(p, x); }) || invTokens.some(function (x) { return matchPerson(p, x); });
            if (hit) {
              info.attendees.push(p.nick);
              (byPerson[p.id] = byPerson[p.id] || []).push(info);
            }
          });
          allToday.push(info);
          (byRoom[roomId] = byRoom[roomId] || []).push(info);
          if (isNow && !liveRooms[roomId]) liveRooms[roomId] = info;
        });
      }
    } catch (e) { /* ignore */ }
    return { byPerson: byPerson, byRoom: byRoom, liveRooms: liveRooms, allToday: allToday };
  }

  function loadLeaveToday(people) {
    var map = {};
    try {
      var ms = JSON.parse(localStorage.getItem('qe_missions_v1') || 'null');
      var d = new Date(), yr = String(d.getFullYear()), mo = String(d.getMonth() + 1), day = String(d.getDate());
      var lv = ms && ms.years && ms.years[yr] && ms.years[yr].lv;
      var cells = lv && lv.months && lv.months[mo] && lv.months[mo].c;
      var LBL = { L: '🌴 ลาพักร้อน', T: '🎓 อบรม/ข้างนอก', H: '🌴 หยุดชดเชย (H)', P: '🕒 ลาไม่เต็มวัน' };
      if (lv && Array.isArray(lv.people) && cells) {
        lv.people.forEach(function (lp) {
          var v = cells[lp.id + ':' + day];
          if (!v || !v.k) return;
          if (v.k === 'L' || v.k === 'T' || v.k === 'H' || v.k === 'P') {
            var lbl = LBL[v.k] || '🌴 ไม่อยู่';
            if (v.k === 'P' && Array.isArray(v.p) && v.p.length) {
              lbl = '🌴 ' + v.p.map(function (x) { return (x.k === 'L' ? 'ลา ' : 'อบรม ') + x.h + ' ชม.'; }).join('+');
            }
            people.forEach(function (p) {
              if (matchPerson(p, lp.name) || matchPerson(p, lp.nick) || matchPerson(p, lp.short)) map[p.id] = lbl;
            });
          }
        });
      }
    } catch (e) { /* ignore */ }
    return map;
  }

  function loadTasksByPerson(people) {
    var map = {};
    people.forEach(function (p) { map[p.id] = { open: 0, late: 0, items: [] }; });
    try {
      var list = typeof data !== 'undefined' && Array.isArray(data) ? data : (Array.isArray(W.data) ? W.data : []);
      var td = todayYmd();
      list.forEach(function (it) {
        if (!it || (W.QEData && W.QEData.isDone ? W.QEData.isDone(it) : it.status === 'Done')) return;
        var due = W.QEData && W.QEData.currentDue ? (W.QEData.currentDue(it) || '') : (it.due || '');
        var late = !!(due && due < td);
        people.forEach(function (p) {
          if (matchPerson(p, it.owner)) {
            map[p.id].open++;
            if (late) map[p.id].late++;
            map[p.id].items.push({ issue: it.issue || it.cm || '(ไม่ระบุ)', due: due, late: late });
          }
        });
      });
    } catch (e) { /* ignore */ }
    return map;
  }

  /* ---------- Positioning Helpers ---------- */
  function deskPos(idx, total) {
    var cols = Math.min(3, Math.max(2, Math.ceil(total / 2)));
    var col = idx % cols, row = Math.floor(idx / cols);
    var gapX = Math.min(182, 540 / cols);
    var startX = 28 + (612 - (cols - 1) * gapX) / 2;
    var startY = total <= cols ? 255 : 178;
    return { x: startX + col * gapX, y: startY + row * 145 };
  }
  function roomSeat(roomId, slotIdx) {
    var r = ROOMS.filter(function (x) { return x.id === roomId; })[0] || ROOMS[0];
    var big = r.w > 250;
    var off = big
      ? [[-108, 8], [-36, 8], [36, 8], [108, 8], [-72, -14], [72, -14]]
      : [[-38, 6], [38, 6], [-38, -14], [38, -14], [0, 12], [0, -16]];
    var o = off[slotIdx % off.length];
    return { x: r.cx + o[0], y: r.cy + o[1] };
  }
  function restSeat(slotIdx) {
    var pts = [[1520, 620], [1645, 620], [1520, 740], [1645, 740], [1520, 865], [1645, 865], [1585, 955]];
    var pt = pts[slotIdx % pts.length];
    return { x: pt[0], y: pt[1] };
  }
  function qcSeat(slotIdx) {
    var pts = [[1178, 668], [1315, 668], [1185, 845], [1315, 845], [1250, 955]];
    var pt = pts[slotIdx % pts.length];
    return { x: pt[0], y: pt[1] };
  }
  function lineSeat(lineNo, slotIdx) {
    var bay = LINE_BAYS.filter(function (b) { return b.no === lineNo; })[0] || LINE_BAYS[slotIdx % Math.max(1, LINE_BAYS.length)];
    return bay ? { x: bay.cx, y: bay.cy } : { x: 240, y: 660 };
  }
  function zoneAt(x, y) {
    for (var i = 0; i < ZONES.length; i++) {
      var z = ZONES[i];
      if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) return z;
    }
    return ZONES[0];
  }
  function roomAt(x, y) {
    for (var i = 0; i < ROOMS.length; i++) {
      var r = ROOMS[i];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r;
    }
    return null;
  }
  function lineAt(x, y) {
    for (var i = 0; i < LINE_BAYS.length; i++) {
      var b = LINE_BAYS[i];
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b;
    }
    return null;
  }

  /* ---------- Camera & Runtime State ---------- */
  var active = false, isFs = false, showSide = false, rafId = 0, lastTs = 0, tickN = 0, prevViewId = '';
  var actors = [], mtgData = { byPerson: {}, byRoom: {}, liveRooms: {}, allToday: [] };
  var selectedId = '', selectedRoomId = '', selectedLineNo = '', hoverId = '', hoverRoomId = '', hoverLineNo = '';
  var ripple = null, dusts = [];
  var keys = { up: 0, down: 0, left: 0, right: 0 };
  var cam = { x: 640, y: 260, zoom: 1.15, tx: 640, ty: 260, tzoom: 1.15, follow: true };
  var drag = { down: false, moved: false, sx: 0, sy: 0, cx: 0, cy: 0 };
  var VIEW_W = 1280, VIEW_H = 740, ro = null;

  function syncCanvasSize() {
    var cv = q('#viewVOffice canvas.vo-cv');
    if (!cv) return;
    var r = cv.getBoundingClientRect();
    if (r.width < 120 || r.height < 120) return;
    var dpr = Math.min(2, W.devicePixelRatio || 1);
    VIEW_W = Math.round(r.width);
    VIEW_H = Math.round(r.height);
    var pw = Math.round(VIEW_W * dpr), ph = Math.round(VIEW_H * dpr);
    if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
    clampCam();
  }

  function fitZoom() { return Math.min(VIEW_W / WW, VIEW_H / WH) * 0.97; }
  function clampCam() {
    cam.tzoom = Math.max(fitZoom() * 0.92, Math.min(2.2, cam.tzoom));
    var hw = (VIEW_W / cam.tzoom) / 2, hh = (VIEW_H / cam.tzoom) / 2;
    if (hw * 2 >= WW) cam.tx = WW / 2;
    else cam.tx = Math.max(hw - 30, Math.min(WW - hw + 30, cam.tx));
    if (hh * 2 >= WH) cam.ty = WH / 2;
    else cam.ty = Math.max(hh - 30, Math.min(WH - hh + 30, cam.ty));
  }
  function focusZone(zid) {
    cam.follow = false;
    updateCamButtons();
    if (zid === 'all') { cam.tx = WW / 2; cam.ty = WH / 2; cam.tzoom = fitZoom(); clampCam(); return; }
    var z = ZONES.filter(function (x) { return x.id === zid; })[0];
    if (!z) return;
    cam.tx = z.x + z.w / 2;
    cam.ty = z.y + z.h / 2;
    cam.tzoom = Math.min(1.55, Math.max(0.95, Math.min(VIEW_W / (z.w + 48), VIEW_H / (z.h + 48))));
    clampCam();
  }
  function screenToWorld(sx, sy) {
    return { x: (sx - VIEW_W / 2) / cam.zoom + cam.x, y: (sy - VIEW_H / 2) / cam.zoom + cam.y };
  }

  function syncWorld() {
    buildLineBays();
    var people = loadPeople();
    var myNick = currentUserNick();
    var onlineMap = loadOnlineMap(people);
    mtgData = loadMeetingsToday(people);
    var leaveMap = loadLeaveToday(people);
    var taskMap = loadTasksByPerson(people);
    var lunchNow = isBreakTime();

    var prevMap = {};
    actors.forEach(function (a) { prevMap[a.id] = a; });
    var roomSlot = {}, restCnt = 0, qcCnt = 0, gembaCnt = 0;

    actors = people.map(function (p, idx) {
      var desk = deskPos(idx, people.length);
      var onl = onlineMap[p.id] || null;
      var isMe = !!(onl && onl.mine) || (myNick && matchPerson(p, myNick));
      var leaveTxt = leaveMap[p.id] || '';
      var mtgs = mtgData.byPerson[p.id] || [];
      var curMtg = mtgs.filter(function (m) { return m.isNow; })[0] || null;
      var tasks = taskMap[p.id] || { open: 0, late: 0, items: [] };

      var zone = 'office', roomId = '', lineNo = '', statusTxt = onl ? ('💻 ' + onl.tab) : 'ออฟไลน์', statusCol = onl ? '#16a34a' : '#94a3b8';
      var tx = desk.x, ty = desk.y;

      if (isMe) {
        if (!myPref.manual && !myPref.customPos && leaveTxt) {
          zone = 'rest'; statusTxt = leaveTxt; statusCol = '#14b8a6';
          var rsM = restSeat(restCnt++); tx = rsM.x; ty = rsM.y;
        } else if (!myPref.manual && !myPref.customPos && lunchNow) {
          zone = 'rest'; statusTxt = '🍱 พักเที่ยง 12:30–13:30'; statusCol = '#16a34a';
          var rsL = restSeat(restCnt++); tx = rsL.x; ty = rsL.y;
        } else if (!myPref.manual && !myPref.customPos && curMtg) {
          zone = 'meeting'; roomId = curMtg.roomId;
          var rObjM = ROOMS.filter(function (r) { return r.id === roomId; })[0];
          statusTxt = '🗓️ ' + (rObjM ? rObjM.short : 'ประชุม') + ' · ' + curMtg.leftMin + 'น.';
          statusCol = '#7c3aed';
          var msM = roomSeat(roomId, roomSlot[roomId] = (roomSlot[roomId] || 0)); roomSlot[roomId]++;
          tx = msM.x; ty = msM.y;
        } else {
          var sm = STATUS_MODES.filter(function (m) { return m.id === myPref.status; })[0] || STATUS_MODES[0];
          zone = sm.zone; statusTxt = sm.ico + ' ' + sm.label; statusCol = sm.col;
          if (myPref.customPos && myPref.x != null && myPref.y != null) {
            tx = myPref.x; ty = myPref.y;
            zone = zoneAt(tx, ty).id;
            var rmHit = roomAt(tx, ty), lnHit = lineAt(tx, ty);
            if (rmHit) { roomId = rmHit.id; statusTxt = '🗓️ ' + rmHit.short; statusCol = '#7c3aed'; }
            else if (lnHit) { lineNo = lnHit.no; statusTxt = '🏭 ' + lnHit.no; statusCol = '#15803d'; }
          } else if (zone === 'meeting') {
            roomId = myPref.roomId || (curMtg ? curMtg.roomId : 'mr7');
            var rObj2 = ROOMS.filter(function (r) { return r.id === roomId; })[0];
            if (rObj2) statusTxt = '🗓️ ' + rObj2.short;
            var ms2 = roomSeat(roomId, roomSlot[roomId] = (roomSlot[roomId] || 0)); roomSlot[roomId]++;
            tx = ms2.x; ty = ms2.y;
          } else if (zone === 'gemba') {
            lineNo = myPref.lineNo || (LINE_BAYS[0] ? LINE_BAYS[0].no : 'AS-186');
            statusTxt = '🏭 ' + lineNo;
            var ls2 = lineSeat(lineNo, gembaCnt++); tx = ls2.x; ty = ls2.y;
          } else if (zone === 'qc') {
            var qs2 = qcSeat(qcCnt++); tx = qs2.x; ty = qs2.y;
          } else if (zone === 'rest') {
            var rs2 = restSeat(restCnt++); tx = rs2.x; ty = rs2.y;
          }
          /* office / focus: stays right at desk (tx = desk.x, ty = desk.y)! */
        }
      } else if (leaveTxt) {
        zone = 'rest'; statusTxt = leaveTxt; statusCol = '#14b8a6';
        var rsO = restSeat(restCnt++); tx = rsO.x; ty = rsO.y;
      } else if (lunchNow) {
        zone = 'rest'; statusTxt = '🍱 พักเที่ยง'; statusCol = '#16a34a';
        var rsB = restSeat(restCnt++); tx = rsB.x; ty = rsB.y;
      } else if (curMtg) {
        zone = 'meeting'; roomId = curMtg.roomId;
        var rObj = ROOMS.filter(function (r) { return r.id === roomId; })[0];
        statusTxt = '🗓️ ' + (rObj ? rObj.short : 'ประชุม') + ' · ' + curMtg.leftMin + 'น.';
        statusCol = '#7c3aed';
        var ms = roomSeat(roomId, roomSlot[roomId] = (roomSlot[roomId] || 0)); roomSlot[roomId]++;
        tx = ms.x; ty = ms.y;
      } else if (tasks.late > 0) {
        statusTxt = '🔥 งานด่วน ' + tasks.late; statusCol = '#dc2626';
      }

      var old = prevMap[p.id];
      return {
        id: p.id, nick: p.nick, name: p.name, color: p.color, photo: p.photo, look: p.look,
        desk: desk, isMe: isMe, online: !!onl || isMe, tab: onl ? onl.tab : '',
        leave: leaveTxt, mtgs: mtgs, curMtg: curMtg, tasks: tasks,
        zone: zone, roomId: roomId, lineNo: lineNo, statusTxt: statusTxt, statusCol: statusCol,
        x: old ? old.x : tx, y: old ? old.y : ty, tx: tx, ty: ty,
        facing: old ? old.facing : 'down',
        walkPhase: old ? old.walkPhase : (idx * 1.4),
        blinkT: old ? old.blinkT : (2000 + idx * 900)
      };
    });

    updateSummaryPills();
    populateSelectors();
    if (selectedId || selectedRoomId || selectedLineNo) renderInspector();
  }

  /* ---------- 3D Drawing Primitives ---------- */
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function box3D(c, x, y, w, h, depth, topCol, frontCol, sideCol, strokeCol) {
    c.fillStyle = 'rgba(15,23,42,0.16)';
    rr(c, x + 3, y + 4, w + 2, h + 2, 5); c.fill();
    c.fillStyle = frontCol;
    c.fillRect(x, y + h - depth, w, depth);
    if (sideCol) {
      c.fillStyle = sideCol;
      c.beginPath();
      c.moveTo(x + w, y - depth); c.lineTo(x + w + 5, y - depth + 3);
      c.lineTo(x + w + 5, y + h + 3); c.lineTo(x + w, y + h);
      c.closePath(); c.fill();
    }
    c.fillStyle = topCol;
    rr(c, x, y - depth, w, h, 5); c.fill();
    if (strokeCol) { c.strokeStyle = strokeCol; c.lineWidth = 1.2; c.stroke(); }
  }
  function isDark() { return D.body.classList.contains('neo') && !D.body.classList.contains('holo'); }
  function shade(hex, amt) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex || '#4f46e5');
    if (!m) return hex;
    var n = parseInt(m[1], 16);
    var r = Math.max(0, Math.min(255, ((n >> 16) & 255) + amt));
    var g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    var b = Math.max(0, Math.min(255, (n & 255) + amt));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  /* ---------- True 3D Chibi Articulated Character Renderer ---------- */
  function draw3DCharacter(c, a, now, dark) {
    var FONT = '"Segoe UI","Leelawadee UI","Noto Sans Thai",Tahoma,sans-serif';
    var lk = a.look, moving = a._moving, anim = motionOn();
    var phase = anim ? a.walkPhase : 0;
    var stride = moving ? Math.sin(phase) : 0;
    var bob = moving ? Math.abs(Math.cos(phase)) * 3.8 : (anim ? Math.sin(now / 650 + a.x * 0.03) * 1.2 : 0);
    var ax = a.x, ay = a.y;
    var isSel = a.id === selectedId, isHov = a.id === hoverId;
    var sc = a.isMe ? 1.32 : 1.24;

    c.save();
    c.translate(ax, ay);
    c.scale(sc, sc);
    if (a.leave && !a.isMe) c.globalAlpha = 0.82;

    if (isSel || isHov || a.isMe) {
      c.strokeStyle = isSel ? '#4f46e5' : isHov ? '#8b5cf6' : 'rgba(79,70,229,0.52)';
      c.lineWidth = isSel ? 2.6 : 1.8;
      c.beginPath(); c.ellipse(0, 3, 19, 8, 0, 0, Math.PI * 2); c.stroke();
      if (isSel) {
        c.fillStyle = 'rgba(79,70,229,0.14)';
        c.beginPath(); c.ellipse(0, 3, 19, 8, 0, 0, Math.PI * 2); c.fill();
      }
    }

    c.fillStyle = dark ? 'rgba(0,0,0,0.5)' : 'rgba(15,23,42,0.2)';
    c.beginPath(); c.ellipse(0, 3, 14 - bob * 0.35, 5.6 - bob * 0.12, 0, 0, Math.PI * 2); c.fill();

    c.translate(0, -bob);

    var legL = stride * 5.0, legR = -stride * 5.0;
    var liftL = moving ? Math.max(0, -Math.cos(phase)) * 2.8 : 0;
    var liftR = moving ? Math.max(0, Math.cos(phase)) * 2.8 : 0;
    var sideView = (a.facing === 'left' || a.facing === 'right');
    var dir = a.facing === 'left' ? -1 : 1;

    function drawLeg(ox, lift) {
      c.fillStyle = '#1e293b';
      rr(c, ox - 3.3, -13 - lift, 6.6, 12, 3); c.fill();
      c.fillStyle = '#334155';
      rr(c, ox - 4 + (sideView ? dir * 1.4 : 0), -3.2 - lift, 8.2, 4.8, 2.4); c.fill();
      c.fillStyle = '#f8fafc';
      c.fillRect(ox - 3.4 + (sideView ? dir * 1.4 : 0), 0.2 - lift, 7, 1.3);
    }
    if (sideView) { drawLeg(legL * 0.85, liftL); drawLeg(legR * 0.85, liftR); }
    else { drawLeg(-4.2, liftL + Math.max(0, legL * 0.35)); drawLeg(4.2, liftR + Math.max(0, legR * 0.35)); }

    var armSwing = moving ? -stride * 6.0 : (a.zone === 'office' && anim ? Math.sin(now / 150) * 1.3 : 0);
    var bodyGrad = c.createLinearGradient(-10, -31, 10, -11);
    bodyGrad.addColorStop(0, shade(lk.shirt, 30));
    bodyGrad.addColorStop(0.55, lk.shirt);
    bodyGrad.addColorStop(1, shade(lk.shirt, -30));
    c.fillStyle = bodyGrad;
    rr(c, -10, -31, 20, 19.5, 7); c.fill();
    c.strokeStyle = shade(lk.shirt, -44); c.lineWidth = 0.9; c.stroke();

    if (a.facing !== 'up') {
      c.fillStyle = '#ffffff';
      c.beginPath(); c.moveTo(-4.8, -31); c.lineTo(0, -25.8); c.lineTo(4.8, -31); c.closePath(); c.fill();
      c.strokeStyle = '#38bdf8'; c.lineWidth = 1.1;
      c.beginPath(); c.moveTo(-2.2, -30); c.lineTo(0, -21.5); c.lineTo(2.2, -30); c.stroke();
      c.fillStyle = '#ffffff'; rr(c, -2.4, -21.8, 4.8, 5.2, 1.1); c.fill();
    }

    function drawArm(x, swing, hasProp) {
      c.save();
      c.translate(x, -27.5);
      c.rotate(swing * 0.08);
      c.fillStyle = shade(lk.shirt, 12);
      rr(c, -2.9, 0, 5.8, 11.5, 2.9); c.fill();
      c.fillStyle = lk.skin;
      c.beginPath(); c.arc(0, 12, 2.9, 0, Math.PI * 2); c.fill();
      if (hasProp === 'clip') {
        c.fillStyle = '#b45309'; rr(c, -2, 8, 8.5, 10.5, 1.5); c.fill();
        c.fillStyle = '#f8fafc'; c.fillRect(-0.5, 9.5, 5.5, 7);
        c.fillStyle = '#38bdf8'; c.fillRect(0.4, 11, 3.8, 1.1); c.fillRect(0.4, 13.3, 3, 1.1);
      } else if (hasProp === 'mug') {
        c.fillStyle = '#ffffff'; rr(c, -1.5, 8.8, 6.5, 6.5, 1.6); c.fill();
        c.strokeStyle = '#cbd5e1'; c.lineWidth = 1; c.stroke();
        c.fillStyle = '#78350f'; c.fillRect(-0.5, 9.4, 4.5, 1.8);
        if (anim) {
          var st = ((now / 480) % 1);
          c.strokeStyle = 'rgba(255,255,255,' + (0.72 - st * 0.68).toFixed(2) + ')';
          c.lineWidth = 1.1;
          c.beginPath(); c.moveTo(1.8, 7.5 - st * 7); c.quadraticCurveTo(3.5, 4 - st * 7, 1.4, 1 - st * 7); c.stroke();
        }
      }
      c.restore();
    }
    var rProp = (a.zone === 'gemba' || a.zone === 'qc') ? 'clip' : (a.zone === 'rest' ? 'mug' : '');
    drawArm(-11.6, armSwing, '');
    drawArm(11.6, -armSwing, rProp);

    c.fillStyle = shade(lk.skin, -16);
    rr(c, -3.2, -35, 6.4, 5.2, 2); c.fill();

    var hx = sideView ? dir * 1.0 : 0, hy = -45.5;
    c.fillStyle = shade(lk.hairCol, -8);
    if (lk.hairStyle === 'pony') {
      var pxSide = sideView ? -dir * 11 : 10.5;
      c.beginPath();
      c.moveTo(hx + pxSide * 0.7, hy - 5);
      c.quadraticCurveTo(hx + pxSide * 1.6, hy - 3, hx + pxSide * 1.35, hy + 8);
      c.quadraticCurveTo(hx + pxSide * 0.7, hy + 10, hx + pxSide * 0.55, hy + 2);
      c.closePath(); c.fill();
      c.fillStyle = lk.shirt;
      c.beginPath(); c.arc(hx + pxSide * 0.85, hy - 4, 2.3, 0, Math.PI * 2); c.fill();
      c.fillStyle = lk.hairCol;
      c.beginPath(); c.arc(hx, hy - 1.5, 13.8, 0, Math.PI * 2); c.fill();
    } else if (lk.hairStyle === 'bob') {
      c.beginPath(); c.ellipse(hx, hy + 1.5, 14.6, 13.5, 0, 0, Math.PI * 2); c.fill();
      rr(c, hx - 14.2, hy - 2, 28.4, 14.5, 7); c.fill();
    } else {
      c.beginPath(); c.arc(hx, hy - 2, 13.6, Math.PI * 0.85, Math.PI * 2.15); c.fill();
    }

    c.fillStyle = shade(lk.skin, -8);
    c.beginPath(); c.arc(hx - 12.2, hy + 1.5, 2.5, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(hx + 12.2, hy + 1.5, 2.5, 0, Math.PI * 2); c.fill();

    var headGrad = c.createRadialGradient(hx - 4, hy - 5, 2, hx, hy, 14.5);
    headGrad.addColorStop(0, '#fff7f0');
    headGrad.addColorStop(0.6, lk.skin);
    headGrad.addColorStop(1, shade(lk.skin, -18));
    c.fillStyle = headGrad;
    c.beginPath(); c.ellipse(hx, hy + 0.5, 12.6, 12.0, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(148,100,72,0.2)'; c.lineWidth = 0.9; c.stroke();

    if (a.facing !== 'up') {
      var eyeOffX = a.facing === 'left' ? -2.8 : (a.facing === 'right' ? 2.8 : 0);
      var blinking = anim && ((now + a.blinkT) % 4400 < 130);
      var ey = hy + 1.5;

      c.strokeStyle = shade(lk.hairCol, 15); c.lineWidth = 1.05; c.lineCap = 'round';
      c.beginPath(); c.moveTo(hx - 6.0 + eyeOffX, ey - 4.2); c.quadraticCurveTo(hx - 4.2 + eyeOffX, ey - 5.0, hx - 2.3 + eyeOffX, ey - 4.2); c.stroke();
      c.beginPath(); c.moveTo(hx + 2.3 + eyeOffX, ey - 4.2); c.quadraticCurveTo(hx + 4.2 + eyeOffX, ey - 5.0, hx + 6.0 + eyeOffX, ey - 4.2); c.stroke();

      if (blinking) {
        c.strokeStyle = '#1e1b4b'; c.lineWidth = 1.4;
        c.beginPath(); c.arc(hx - 4.2 + eyeOffX, ey + 0.4, 2.2, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
        c.beginPath(); c.arc(hx + 4.2 + eyeOffX, ey + 0.4, 2.2, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
      } else {
        [-4.2, 4.2].forEach(function (exOff) {
          var ex = hx + exOff + eyeOffX;
          c.fillStyle = '#1e1b4b';
          c.beginPath(); c.ellipse(ex, ey, 2.0, 2.5, 0, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#4338ca';
          c.beginPath(); c.arc(ex, ey + 1.0, 1.1, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#ffffff';
          c.beginPath(); c.arc(ex - 0.7, ey - 0.9, 0.85, 0, Math.PI * 2); c.fill();
          c.beginPath(); c.arc(ex + 0.6, ey + 0.8, 0.42, 0, Math.PI * 2); c.fill();
        });
      }

      c.fillStyle = 'rgba(251,113,133,0.28)';
      c.beginPath(); c.ellipse(hx - 7.0 + eyeOffX * 0.7, ey + 3.0, 2.4, 1.2, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(hx + 7.0 + eyeOffX * 0.7, ey + 3.0, 2.4, 1.2, 0, 0, Math.PI * 2); c.fill();

      c.strokeStyle = '#9a5b4a'; c.lineWidth = 1.15; c.lineCap = 'round';
      c.beginPath(); c.arc(hx + eyeOffX * 0.75, ey + 3.2, 2.3, 0.35, Math.PI - 0.35); c.stroke();

      if (lk.glasses) {
        c.strokeStyle = '#475569'; c.lineWidth = 1.0;
        rr(c, hx - 7.1 + eyeOffX, ey - 2.9, 5.8, 5.2, 1.8); c.stroke();
        rr(c, hx + 1.3 + eyeOffX, ey - 2.9, 5.8, 5.2, 1.8); c.stroke();
        c.beginPath(); c.moveTo(hx - 1.3 + eyeOffX, ey - 0.4); c.lineTo(hx + 1.3 + eyeOffX, ey - 0.4); c.stroke();
      }
    }

    c.fillStyle = lk.hairCol;
    if (a.facing === 'up') {
      c.beginPath(); c.ellipse(hx, hy, 13.4, 12.6, 0, 0, Math.PI * 2); c.fill();
    } else {
      c.beginPath();
      c.arc(hx, hy - 2.2, 13.2, Math.PI * 1.04, Math.PI * 1.96);
      if (lk.hairStyle === 'bob') {
        c.quadraticCurveTo(hx + 6, hy - 4.2, hx, hy - 4.5);
        c.quadraticCurveTo(hx - 6, hy - 4.2, hx - 13.0, hy - 3.6);
      } else if (lk.hairStyle === 'pony') {
        c.quadraticCurveTo(hx + 5, hy - 4.5, hx - 2, hy - 6.8);
        c.quadraticCurveTo(hx - 8, hy - 4.2, hx - 13.0, hy - 3.6);
      } else {
        c.quadraticCurveTo(hx + 7, hy - 5.2, hx + 1, hy - 6.5);
        c.quadraticCurveTo(hx - 6, hy - 4.4, hx - 13.0, hy - 3.8);
      }
      c.closePath(); c.fill();

      if (lk.hairStyle === 'bob' || lk.hairStyle === 'pony') {
        c.fillRect(hx - 13.2, hy - 4.2, 2.4, 8.0);
        c.fillRect(hx + 10.8, hy - 4.2, 2.4, 8.0);
      }
      c.strokeStyle = 'rgba(255,255,255,0.26)'; c.lineWidth = 2.0; c.lineCap = 'round';
      c.beginPath(); c.arc(hx, hy - 3.5, 9.6, Math.PI * 1.18, Math.PI * 1.56); c.stroke();
    }

    var bTxt = a.statusTxt;
    c.font = '700 8.8px ' + FONT;
    var bw = Math.min(118, Math.max(38, c.measureText(bTxt).width + 12)), bx = -bw / 2, by = -76;
    c.fillStyle = dark ? 'rgba(15,23,42,0.88)' : 'rgba(255,255,255,0.94)';
    rr(c, bx, by, bw, 15.5, 8); c.fill();
    c.strokeStyle = a.statusCol; c.lineWidth = 1.2; c.stroke();
    c.fillStyle = dark ? '#f1f5f9' : '#1e293b'; c.textAlign = 'center';
    c.fillText(bTxt, 0, by + 10.8);

    c.restore();

    var nTxt = a.isMe ? (a.nick + ' (คุณ)') : a.nick;
    c.font = '800 10px ' + FONT;
    var nw = c.measureText(nTxt).width + 16;
    c.fillStyle = a.isMe ? '#4f46e5' : (dark ? 'rgba(15,23,42,0.86)' : 'rgba(255,255,255,0.92)');
    rr(c, ax - nw / 2, ay + 9, nw, 16.5, 8.5); c.fill();
    c.strokeStyle = a.isMe ? '#4338ca' : (dark ? 'rgba(148,163,184,0.35)' : 'rgba(148,163,184,0.45)');
    c.lineWidth = 1; c.stroke();
    c.fillStyle = a.online ? '#22c55e' : '#94a3b8';
    c.beginPath(); c.arc(ax - nw / 2 + 7.5, ay + 17.2, 2.8, 0, Math.PI * 2); c.fill();
    c.fillStyle = a.isMe ? '#ffffff' : (dark ? '#f1f5f9' : '#1e1b4b');
    c.textAlign = 'center';
    c.fillText(nTxt, ax + 3, ay + 20.5);
  }

  /* ---------- Full 3D Diorama Campus Scene ---------- */
  function drawScene(c, now) {
    var dark = isDark();
    var FONT = '"Segoe UI","Leelawadee UI","Noto Sans Thai",Tahoma,sans-serif';

    c.fillStyle = dark ? '#0b1120' : '#e8eefc';
    c.fillRect(0, 0, VIEW_W, VIEW_H);

    c.save();
    c.translate(VIEW_W / 2, VIEW_H / 2);
    c.scale(cam.zoom, cam.zoom);
    c.translate(-cam.x, -cam.y);

    c.fillStyle = dark ? '#060a14' : '#cbd5e1';
    rr(c, 4, 14, WW - 8, WH - 8, 26); c.fill();
    c.fillStyle = dark ? '#111827' : '#f1f5f9';
    rr(c, 4, 4, WW - 8, WH - 12, 26); c.fill();

    c.strokeStyle = dark ? 'rgba(148,163,184,0.06)' : 'rgba(99,102,241,0.06)';
    c.lineWidth = 1;
    for (var gx = 32; gx < WW; gx += 40) { c.beginPath(); c.moveTo(gx, 10); c.lineTo(gx, WH - 10); c.stroke(); }
    for (var gy = 32; gy < WH; gy += 40) { c.beginPath(); c.moveTo(10, gy); c.lineTo(WW - 10, gy); c.stroke(); }

    c.fillStyle = dark ? 'rgba(99,102,241,0.08)' : 'rgba(255,255,255,0.6)';
    c.fillRect(28, 442, WW - 56, 22);
    c.fillRect(644, 28, 20, 412);

    /* 5 Architectural Wings */
    ZONES.forEach(function (z) {
      c.fillStyle = dark ? 'rgba(0,0,0,0.45)' : 'rgba(30,27,75,0.09)';
      rr(c, z.x, z.y + 8, z.w, z.h, 20); c.fill();
      c.fillStyle = dark ? z.darkBg : z.bg;
      rr(c, z.x, z.y, z.w, z.h, 20); c.fill();
      c.strokeStyle = dark ? 'rgba(148,163,184,0.24)' : z.bd;
      c.lineWidth = 2.2; c.stroke();

      var narrow = z.w < 460;
      var hh = narrow ? 48 : 38;
      c.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.88)';
      rr(c, z.x + 10, z.y + 10, z.w - 20, hh, 12); c.fill();
      c.fillStyle = z.acc;
      rr(c, z.x + 10, z.y + 10, 6, hh, 3); c.fill();
      if (narrow) {
        c.font = '800 13.5px ' + FONT; c.fillStyle = dark ? '#f1f5f9' : '#1e1b4b'; c.textAlign = 'left';
        c.fillText(z.name, z.x + 24, z.y + 28);
        c.font = '600 11px ' + FONT; c.fillStyle = dark ? '#94a3b8' : '#64748b'; c.textAlign = 'left';
        c.fillText(z.sub, z.x + 24, z.y + 46);
      } else {
        c.font = '800 15px ' + FONT; c.fillStyle = dark ? '#f1f5f9' : '#1e1b4b'; c.textAlign = 'left';
        c.fillText(z.name, z.x + 26, z.y + 34);
        c.font = '600 12px ' + FONT; c.fillStyle = dark ? '#94a3b8' : '#64748b'; c.textAlign = 'right';
        c.fillText(z.sub, z.x + z.w - 22, z.y + 34);
      }
    });

    /* 1) QE Office Desks */
    actors.forEach(function (a) {
      var dx = a.desk.x, dy = a.desk.y;
      box3D(c, dx - 52, dy - 42, 104, 34, 10, dark ? '#334155' : '#ffffff', dark ? '#1e293b' : '#cbd5e1', dark ? '#0f172a' : '#94a3b8', dark ? '#475569' : '#cbd5e1');
      box3D(c, dx - 26, dy - 46, 52, 16, 12, a.online ? '#0284c7' : (dark ? '#334155' : '#94a3b8'), '#0f172a', '#020617', a.online ? '#38bdf8' : '#64748b');
      if (a.online) { c.fillStyle = 'rgba(56,189,248,0.22)'; c.fillRect(dx - 23, dy - 56, 46, 11); }
      c.font = '700 10.5px ' + FONT; c.fillStyle = dark ? '#cbd5e1' : '#475569'; c.textAlign = 'center';
      c.fillText(a.nick, dx, dy - 16);
    });

    /* 2) 15 Real Meeting Rooms */
    ROOMS.forEach(function (r) {
      var live = mtgData.liveRooms[r.id];
      var todayList = mtgData.byRoom[r.id] || [];
      var isHov = hoverRoomId === r.id, isSel = selectedRoomId === r.id;

      c.fillStyle = live ? (dark ? 'rgba(124,58,237,0.28)' : '#ede9fe')
        : (isHov || isSel ? (dark ? 'rgba(99,102,241,0.22)' : '#e0e7ff') : (dark ? '#252142' : '#ffffff'));
      rr(c, r.x, r.y, r.w, r.h, 10); c.fill();
      c.strokeStyle = live ? '#ef4444' : (isHov || isSel ? '#4f46e5' : (dark ? 'rgba(167,139,250,0.3)' : '#c4b5fd'));
      c.lineWidth = live || isSel ? 2.4 : 1.4; c.stroke();

      var tw = r.w * 0.54, th = 26;
      box3D(c, r.cx - tw / 2, r.cy - 10, tw, th, 7,
        dark ? '#3b3663' : '#f5f3ff', dark ? '#262146' : '#c4b5fd', dark ? '#1a1633' : '#a78bfa',
        live ? '#8b5cf6' : (dark ? '#4c4678' : '#ddd6fe'));

      c.font = '800 11px ' + FONT; c.fillStyle = dark ? '#e2e8f0' : '#312e81'; c.textAlign = 'left';
      c.fillText(r.short, r.x + 8, r.y + 16);

      var dotCol = live ? '#ef4444' : (todayList.length ? '#f59e0b' : '#22c55e');
      c.fillStyle = dotCol;
      c.beginPath(); c.arc(r.x + r.w - 11, r.y + 12, live && motionOn() ? (4.5 + Math.sin(now / 220) * 1.1) : 4, 0, Math.PI * 2); c.fill();

      if (live) {
        c.fillStyle = '#dc2626';
        rr(c, r.x + 6, r.y + r.h - 20, r.w - 12, 16, 5); c.fill();
        c.font = '700 9.5px ' + FONT; c.fillStyle = '#ffffff'; c.textAlign = 'center';
        var maxLen = r.w > 250 ? 44 : 18;
        var shortT = live.title.length > maxLen ? live.title.slice(0, maxLen - 1) + '…' : live.title;
        c.fillText('🔴 ' + shortT, r.cx, r.y + r.h - 9);
      } else if (todayList.length) {
        c.font = '700 9.5px ' + FONT; c.fillStyle = dark ? '#c4b5fd' : '#6d28d9'; c.textAlign = 'right';
        c.fillText(todayList.length + ' รอบวันนี้', r.x + r.w - 8, r.y + r.h - 8);
      }
    });

    /* 3) 24+ Real ABS Production Lines — ALL GREEN (Normal Production), ready for Red Breakdown */
    c.save(); c.setLineDash([10, 7]); c.strokeStyle = 'rgba(22,163,74,0.45)'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(46, 514); c.lineTo(1042, 514); c.stroke(); c.restore();

    LINE_BAYS.forEach(function (b, idx) {
      var isHov = hoverLineNo === b.no, isSel = selectedLineNo === b.no;
      var isBrk = b.state === 'breakdown';

      /* Floor bay pad (Green = Normal Production, Red = future Breakdown) */
      c.fillStyle = isBrk ? (dark ? 'rgba(220,38,38,0.22)' : '#fef2f2')
        : (isHov || isSel ? (dark ? 'rgba(34,197,94,0.24)' : '#bbf7d0') : (dark ? 'rgba(22,163,74,0.12)' : '#ecfdf5'));
      rr(c, b.x, b.y, b.w, b.h, 10); c.fill();
      c.strokeStyle = isBrk ? '#ef4444' : (isHov || isSel ? '#15803d' : (dark ? 'rgba(74,222,128,0.34)' : '#4ade80'));
      c.lineWidth = (isHov || isSel || isBrk) ? 2.4 : 1.4; c.stroke();

      /* SEMI 1 / SEMI 2 tiny group pill top-left */
      if (b.grp) {
        c.fillStyle = b.grp === 'SEMI 2' ? (dark ? 'rgba(14,165,233,0.25)' : '#e0f2fe') : (dark ? 'rgba(22,163,74,0.28)' : '#dcfce7');
        rr(c, b.x + 6, b.y + 6, 44, 14, 4); c.fill();
        c.font = '800 8.5px ' + FONT; c.fillStyle = b.grp === 'SEMI 2' ? (dark ? '#7dd3fc' : '#0369a1') : (dark ? '#86efac' : '#166534');
        c.textAlign = 'center';
        c.fillText(b.grp, b.x + 28, b.y + 16);
      }

      /* 3D Extruded ABS Assembly Machine (Green Normal / Red Breakdown) */
      var mx = b.x + 12, my = b.y + 42, mw = b.w - 24, mh = 30;
      box3D(c, mx, my, mw, mh, 12,
        isBrk ? (dark ? '#991b1b' : '#fecaca') : (dark ? '#166534' : '#bbf7d0'),
        isBrk ? (dark ? '#7f1d1d' : '#fca5a5') : (dark ? '#14532d' : '#86efac'),
        isBrk ? '#450a0a' : '#052e16',
        isBrk ? '#ef4444' : '#22c55e');

      /* Conveyor belt track + moving sensor indicators */
      c.fillStyle = dark ? '#0f172a' : '#334155';
      rr(c, mx + 6, my - 5, mw - 12, 9, 3); c.fill();
      var shift = (!isBrk && motionOn()) ? ((now / 70 + idx * 9) % 18) : 4;
      c.fillStyle = isBrk ? '#f87171' : '#38bdf8';
      for (var px = mx + 8 + shift; px < mx + mw - 10; px += 18) {
        c.fillRect(px, my - 3.5, 5.5, 5.5);
      }

      /* 3D Andon Tower Light (Green running / pulsing Red breakdown) */
      c.fillStyle = '#475569'; c.fillRect(mx + mw - 10, my - 23, 3, 12);
      c.fillStyle = isBrk ? '#ef4444' : '#22c55e';
      c.beginPath(); c.arc(mx + mw - 8.5, my - 24, isBrk && motionOn() ? (4.2 + Math.sin(now / 180) * 1.2) : 3.8, 0, Math.PI * 2); c.fill();

      /* Line Details (NO person names!): Line No. + Line Name/Type + Part Type */
      c.font = '800 13px ' + FONT; c.fillStyle = isBrk ? (dark ? '#fca5a5' : '#991b1b') : (dark ? '#86efac' : '#14532d');
      c.textAlign = 'center';
      c.fillText(b.no, b.cx, b.y + 92);

      var nmShort = b.name.length > 16 ? b.name.slice(0, 15) + '…' : b.name;
      c.font = '700 9.8px ' + FONT; c.fillStyle = dark ? '#e2e8f0' : '#1e293b';
      c.fillText(nmShort, b.cx, b.y + 108);

      c.font = '600 9px ' + FONT; c.fillStyle = dark ? '#94a3b8' : '#475569';
      c.fillText(b.shortPart || '', b.cx, b.y + 122);
    });

    /* 4) QC ABS Zone */
    box3D(c, 1114, 578, 272, 68, 16, dark ? '#164e63' : '#ffffff', dark ? '#0e3746' : '#a5f3fc', dark ? '#082630' : '#22d3ee', '#06b6d4');
    c.fillStyle = '#10b981'; rr(c, 1134, 574, 118, 40, 5); c.fill();
    box3D(c, 1286, 588, 62, 26, 22, dark ? '#334155' : '#e2e8f0', '#64748b', '#475569', '#0891b2');
    c.font = '800 13px ' + FONT; c.fillStyle = dark ? '#cffafe' : '#155e75'; c.textAlign = 'center';
    c.fillText('🔍 QC Inspection Bench', 1250, 668);

    box3D(c, 1114, 738, 272, 74, 18, dark ? '#1e293b' : '#ffffff', dark ? '#0f172a' : '#bae6fd', dark ? '#020617' : '#38bdf8', '#0284c7');
    var trayCols = ['#38bdf8', '#818cf8', '#34d399', '#fbbf24', '#f472b6', '#22d3ee'];
    for (var ti = 0; ti < 6; ti++) {
      var tx = 1128 + (ti % 3) * 84, ty = 730 + Math.floor(ti / 3) * 32;
      box3D(c, tx, ty, 68, 22, 6, trayCols[ti], shade(trayCols[ti], -28), shade(trayCols[ti], -45), '#ffffff');
    }
    c.font = '800 13px ' + FONT; c.fillStyle = dark ? '#e0f2fe' : '#0369a1'; c.textAlign = 'center';
    c.fillText('📦 ชั้นวางชิ้นงาน Trial & Limit Sample', 1250, 836);

    /* 5) โรงอาหาร / ลาพักร้อน */
    box3D(c, 1462, 548, 246, 44, 16, dark ? '#14532d' : '#dcfce7', dark ? '#052e16' : '#86efac', '#052e16', '#22c55e');
    c.font = '800 12.5px ' + FONT; c.fillStyle = dark ? '#bbf7d0' : '#166534'; c.textAlign = 'center';
    c.fillText('🍜 โรงอาหาร · Canteen Counter', 1585, 560);

    box3D(c, 1468, 650, 96, 46, 12, dark ? '#334155' : '#fef3c7', dark ? '#1e293b' : '#fde68a', '#b45309', '#f59e0b');
    box3D(c, 1606, 650, 96, 46, 12, dark ? '#334155' : '#fef3c7', dark ? '#1e293b' : '#fde68a', '#b45309', '#f59e0b');

    c.fillStyle = dark ? 'rgba(20,184,166,0.16)' : '#ecfeff';
    rr(c, 1462, 748, 246, 214, 14); c.fill();
    c.strokeStyle = '#14b8a6'; c.lineWidth = 1.5; c.stroke();
    c.font = '800 12px ' + FONT; c.fillStyle = dark ? '#99f6e4' : '#0f766e'; c.textAlign = 'center';
    c.fillText('🌴 มุมลาพักร้อน / อบรม', 1585, 772);
    c.fillStyle = '#0ea5e9';
    c.beginPath(); c.arc(1585, 845, 34, Math.PI, Math.PI * 2); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.moveTo(1585, 811); c.lineTo(1570, 845); c.lineTo(1600, 845); c.closePath(); c.fill();
    c.strokeStyle = '#92400e'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(1585, 845); c.lineTo(1585, 882); c.stroke();

    var lunchNow = isBreakTime();
    c.fillStyle = lunchNow ? '#16a34a' : (dark ? 'rgba(34,197,94,0.18)' : '#dcfce7');
    rr(c, 1462, 984, 246, 46, 12); c.fill();
    c.strokeStyle = '#22c55e'; c.lineWidth = 1.5; c.stroke();
    c.font = '800 12px ' + FONT; c.fillStyle = lunchNow ? '#ffffff' : (dark ? '#bbf7d0' : '#166534');
    c.fillText(lunchNow ? '🍱 พักเที่ยงที่โรงอาหาร (12:30–13:30)' : '⏰ พักเที่ยงอัตโนมัติ 12:30–13:30', 1585, 1005);
    c.font = '600 10.5px ' + FONT;
    c.fillText('+ สมาชิกที่ลาพักร้อน / อบรมวันนี้', 1585, 1022);

    /* Footstep Dust Particles */
    for (var di = dusts.length - 1; di >= 0; di--) {
      var du = dusts[di], ageD = (now - du.t) / 420;
      if (ageD >= 1) { dusts.splice(di, 1); continue; }
      c.fillStyle = 'rgba(148,163,184,' + ((1 - ageD) * 0.45).toFixed(2) + ')';
      c.beginPath(); c.arc(du.x, du.y, 3 + ageD * 5, 0, Math.PI * 2); c.fill();
    }

    if (ripple && motionOn()) {
      var ageR = (now - ripple.t) / 560;
      if (ageR < 1) {
        c.strokeStyle = 'rgba(79,70,229,' + (1 - ageR).toFixed(2) + ')';
        c.lineWidth = 3;
        c.beginPath(); c.ellipse(ripple.x, ripple.y, 10 + ageR * 28, 5 + ageR * 13, 0, 0, Math.PI * 2); c.stroke();
      } else ripple = null;
    }

    var sorted = actors.slice().sort(function (a, b) { return a.y - b.y; });
    sorted.forEach(function (a) { draw3DCharacter(c, a, now, dark); });

    c.restore();
  }

  /* ---------- 60fps Animation, Walking & Camera Loop ---------- */
  function stepLoop(now) {
    if (!active) return;
    var dt = lastTs ? Math.min(0.05, (now - lastTs) / 1000) : 0.016;
    lastTs = now;

    var me = actors.filter(function (a) { return a.isMe; })[0];
    if (me && (keys.up || keys.down || keys.left || keys.right)) {
      var spd = 290 * dt, vx = (keys.right - keys.left), vy = (keys.down - keys.up);
      var len = Math.hypot(vx, vy) || 1;
      me.x = Math.max(48, Math.min(WW - 48, me.x + (vx / len) * spd));
      me.y = Math.max(76, Math.min(WH - 40, me.y + (vy / len) * spd));
      me.tx = me.x; me.ty = me.y;
      me._moving = true;
      me.walkPhase += dt * 15;
      me.facing = Math.abs(vx) > Math.abs(vy) ? (vx > 0 ? 'right' : 'left') : (vy > 0 ? 'down' : 'up');
      if (motionOn() && tickN % 8 === 0) dusts.push({ x: me.x, y: me.y + 4, t: now });
      updateMyZoneFromPos(me);
      myPref.x = Math.round(me.x); myPref.y = Math.round(me.y); myPref.customPos = true; myPref.manual = true;
    }

    actors.forEach(function (a) {
      var dx = a.tx - a.x, dy = a.ty - a.y, dist = Math.hypot(dx, dy);
      if (dist > 1.8) {
        a._moving = true;
        a.facing = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
        if (!motionOn()) { a.x = a.tx; a.y = a.ty; a._moving = false; }
        else {
          var step = Math.min(dist, Math.max(160 * dt, dist * dt * 6.5));
          a.x += (dx / dist) * step;
          a.y += (dy / dist) * step;
          a.walkPhase += dt * 14.5;
          if (tickN % 9 === 0) dusts.push({ x: a.x, y: a.y + 4, t: now });
        }
      } else if (!(a.isMe && (keys.up || keys.down || keys.left || keys.right))) {
        a._moving = false;
      }
    });

    if (cam.follow && me) { cam.tx = me.x; cam.ty = me.y - 20; clampCam(); }
    var ck = motionOn() ? Math.min(1, dt * 9) : 1;
    cam.x += (cam.tx - cam.x) * ck;
    cam.y += (cam.ty - cam.y) * ck;
    cam.zoom += (cam.tzoom - cam.zoom) * ck;

    var cv = q('#viewVOffice canvas.vo-cv');
    if (cv) {
      var dpr = cv.width / Math.max(1, VIEW_W);
      var ctx = cv.getContext('2d');
      ctx.save(); ctx.scale(dpr, dpr);
      drawScene(ctx, now);
      ctx.restore();
    }
    if (++tickN % 180 === 0) syncWorld();
    rafId = rAF(stepLoop);
  }

  function updateMyZoneFromPos(me) {
    var z = zoneAt(me.x, me.y);
    var rm = roomAt(me.x, me.y), ln = lineAt(me.x, me.y);
    me.zone = z.id;
    me.roomId = rm ? rm.id : '';
    me.lineNo = ln ? ln.no : '';
    if (rm) { myPref.status = 'meeting'; myPref.roomId = rm.id; me.statusTxt = '🗓️ ' + rm.short; me.statusCol = '#7c3aed'; }
    else if (ln) { myPref.status = 'gemba'; myPref.lineNo = ln.no; me.statusTxt = '🏭 ' + ln.no; me.statusCol = '#15803d'; }
    else if (z.id === 'gemba') { myPref.status = 'gemba'; me.statusTxt = '🏭 หน้าไลน์'; me.statusCol = '#15803d'; }
    else if (z.id === 'qc') { myPref.status = 'qc'; me.statusTxt = '🔬 QC ABS'; me.statusCol = '#0891b2'; }
    else if (z.id === 'meeting') { myPref.status = 'meeting'; me.statusTxt = '🗓️ ประชุม'; me.statusCol = '#7c3aed'; }
    else if (z.id === 'rest') { myPref.status = 'rest'; me.statusTxt = '🍽️ โรงอาหาร/ลา'; me.statusCol = '#0f766e'; }
    else if (myPref.status !== 'focus') { myPref.status = 'office'; me.statusTxt = '💻 Office'; me.statusCol = '#16a34a'; }
    qa('#viewVOffice .vo-qbtn[data-vo-st]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-vo-st') === myPref.status); });
  }

  /* ---------- UI Shell, Selectors & Inspector ---------- */
  function updateSummaryPills() {
    var el = q('#viewVOffice .vo-stats');
    if (!el) return;
    var onl = actors.filter(function (a) { return a.online; }).length;
    var lunch = isBreakTime();
    var h = '<span class="vo-st" title="ออนไลน์ตอนนี้">🟢 <b>' + onl + '</b></span>' +
      (lunch ? '<span class="vo-st vo-lunch">🍱 พักเที่ยง</span>' : '');
    if (el.getAttribute('data-k') !== h) { el.setAttribute('data-k', h); el.innerHTML = h; }
    var sbBadge = q('#qe105Sb .vo-sbb .qe105-bd');
    if (sbBadge) { sbBadge.textContent = String(onl); sbBadge.hidden = !onl; }
    var infoBtn = q('#viewVOffice .vo-infobtn');
    if (infoBtn) {
      var liveN = Object.keys(mtgData.liveRooms).length;
      infoBtn.innerHTML = liveN ? ('🔴 ประชุม ' + liveN) : '📋 รายละเอียด';
      infoBtn.classList.toggle('live', liveN > 0);
    }
  }

  function updateCamButtons() {
    var fb = q('#viewVOffice [data-vo-cam="follow"]');
    if (fb) fb.classList.toggle('on', cam.follow);
    var fsb = q('#viewVOffice [data-vo-cam="fs"]');
    if (fsb) fsb.classList.toggle('on', isFs);
    var topFs = q('#viewVOffice .vo-fsbtn');
    if (topFs) { topFs.classList.toggle('on', isFs); topFs.textContent = isFs ? '✕ ออกเต็มจอ' : '⛶ เต็มจอ'; }
  }

  var homeParent = null, homeNext = null;
  function setFullscreen(on) {
    isFs = !!on;
    var vw = D.getElementById('viewVOffice');
    if (vw) {
      if (isFs) {
        if (vw.parentNode && vw.parentNode !== D.body) {
          homeParent = vw.parentNode; homeNext = vw.nextSibling;
          D.body.appendChild(vw);
        }
      } else if (homeParent && vw.parentNode === D.body) {
        if (homeNext && homeNext.parentNode === homeParent) homeParent.insertBefore(vw, homeNext);
        else homeParent.appendChild(vw);
      }
    }
    D.body.classList.toggle('vo-fs', isFs);
    updateCamButtons();
    rAF(function () {
      syncCanvasSize();
      if (isFs && !cam.follow) { cam.tzoom = Math.max(cam.tzoom, fitZoom()); clampCam(); }
    });
    setTimeout(syncCanvasSize, 120);
  }

  function toggleSide(open) {
    showSide = !!open;
    var side = q('#viewVOffice .vo-side');
    if (side) side.classList.toggle('open', showSide);
  }

  function populateSelectors() {
    var selR = q('#viewVOffice .vo-sel-room');
    if (selR && !selR.options.length) {
      selR.innerHTML = '<option value="">🗓️ ห้องประชุม (' + ROOMS.length + ')…</option>' +
        ROOMS.map(function (r) { return '<option value="' + r.id + '">' + esc(r.name) + '</option>'; }).join('');
    }
    var selL = q('#viewVOffice .vo-sel-line');
    if (selL && selL.options.length <= 1 && LINE_BAYS.length) {
      selL.innerHTML = '<option value="">🏭 ไลน์ Gemba (' + LINE_BAYS.length + ')…</option>' +
        LINE_BAYS.map(function (b) { return '<option value="' + esc(b.no) + '">' + esc(b.no + ' · ' + b.name + ' (' + b.grp + ')') + '</option>'; }).join('');
    }
  }

  function renderInspector() {
    var side = q('#viewVOffice .vo-side');
    if (!side) return;

    /* 1) Line Inspector Mode (NO person names!) */
    if (selectedLineNo && !selectedId && !selectedRoomId) {
      var bay = LINE_BAYS.filter(function (b) { return b.no === selectedLineNo; })[0];
      if (bay) {
        var isBrk = bay.state === 'breakdown';
        side.innerHTML =
          '<div class="vo-prof">' +
            '<div class="vo-phd">' +
              '<span class="vo-av txt" style="background:' + (isBrk ? '#dc2626' : '#16a34a') + '">🏭</span>' +
              '<div class="vo-pnm"><h4>' + esc(bay.no) + '</h4><span>' + esc(bay.name || 'ABS Production Line') + '</span>' +
              '<div class="vo-pbadge" style="--vc:' + (isBrk ? '#dc2626' : '#16a34a') + '">' + (isBrk ? '🔴 Breakdown' : '🟢 Normal Production') + '</div></div>' +
              '<button type="button" class="vo-x" data-vo="close-card" aria-label="ปิด">✕</button>' +
            '</div>' +
            '<div class="vo-psec"><h5>📋 รายละเอียดไลน์ผลิต</h5>' +
              '<ul class="vo-tlist">' +
                '<li><small>Line Name / Type</small><b>' + esc(bay.name || '-') + '</b></li>' +
                '<li><small>Part / Model</small><b>' + esc(bay.part || '-') + '</b></li>' +
                '<li><small>Electronics part group</small><b>' + esc(bay.grp || '-') + '</b></li>' +
              '</ul>' +
            '</div>' +
            '<div class="vo-pacts"><button type="button" class="btn-p" data-vo-walk-line="' + esc(bay.no) + '">🚶 เดินมาที่ไลน์นี้</button></div>' +
          '</div>';
        return;
      }
    }

    /* 2) Room Inspector Mode */
    if (selectedRoomId && !selectedId) {
      var rm = ROOMS.filter(function (r) { return r.id === selectedRoomId; })[0];
      if (rm) {
        var rMtgs = mtgData.byRoom[rm.id] || [];
        var inRoom = actors.filter(function (a) { return a.roomId === rm.id; });
        side.innerHTML =
          '<div class="vo-prof">' +
            '<div class="vo-phd">' +
              '<span class="vo-av txt" style="background:#7c3aed">🗓️</span>' +
              '<div class="vo-pnm"><h4>' + esc(rm.name) + '</h4><span>' + (mtgData.liveRooms[rm.id] ? '🔴 กำลังใช้งานอยู่ตอนนี้' : '🟢 ห้องว่างขณะนี้') + '</span></div>' +
              '<button type="button" class="vo-x" data-vo="close-card" aria-label="ปิด">✕</button>' +
            '</div>' +
            '<div class="vo-psec"><h5>👥 อยู่ในห้องตอนนี้ (' + inRoom.length + ')</h5>' +
              (inRoom.length ? '<p class="vo-ok">' + inRoom.map(function (x) { return esc(x.nick); }).join(' · ') + '</p>' : '<p class="vo-mut">ยังไม่มีคนในห้องนี้</p>') +
            '</div>' +
            '<div class="vo-psec"><h5>📅 ตารางประชุมวันนี้ (' + rMtgs.length + ')</h5>' +
              (rMtgs.length ? '<ul class="vo-mlist">' + rMtgs.map(function (m) {
                return '<li class="' + (m.isNow ? 'now' : '') + '"><span>' + esc(m.time) + (m.isNow ? ' · 🔴 เหลือ ' + m.leftMin + ' น.' : '') + '</span><b>' + esc(m.title) + '</b><small>👥 ' + esc(m.attendees.join(', ') || 'ทีม QE') + '</small></li>';
              }).join('') + '</ul>' : '<p class="vo-mut">ไม่มีประชุมจองห้องนี้วันนี้</p>') +
            '</div>' +
            '<div class="vo-pacts"><button type="button" class="btn-p" data-vo-walk-room="' + rm.id + '">🚶 เดินเข้าไปในห้องนี้</button></div>' +
          '</div>';
        return;
      }
    }

    /* 3) Overview or Teammate Inspector */
    var a = actors.filter(function (x) { return x.id === selectedId; })[0];
    if (!a) {
      var liveKeys = Object.keys(mtgData.liveRooms);
      var liveHtml = liveKeys.length
        ? '<div class="vo-psec"><h5>🔴 กำลังประชุมตอนนี้ (' + liveKeys.length + ' ห้อง)</h5><ul class="vo-mlist">' +
            liveKeys.map(function (rid) {
              var m = mtgData.liveRooms[rid];
              var rn = (ROOMS.filter(function (r) { return r.id === rid; })[0] || {}).name || m.roomRaw;
              return '<li class="now vo-click" data-vo-room="' + rid + '"><span>' + esc(rn) + ' · เหลือ ' + m.leftMin + ' น.</span><b>' + esc(m.title) + '</b></li>';
            }).join('') + '</ul></div>'
        : '';
      side.innerHTML =
        '<div class="vo-empty">' +
          '<div class="vo-ehd"><h4>🏢 QE 3D Campus</h4><button type="button" class="vo-x" data-vo="close-card" aria-label="ปิด">✕</button></div>' +
          liveHtml +
          '<div class="vo-zlist">' +
            '<button type="button" class="vo-zbtn" data-vo-focus="all"><span>🗺️ ภาพรวมทั้งแคมปัส</span><b>5 โซน</b></button>' +
            ZONES.map(function (z) {
              var cnt = actors.filter(function (x) { return x.zone === z.id; }).length;
              return '<button type="button" class="vo-zbtn" data-vo-focus="' + z.id + '"><span>' + z.name + '</span><b>' + cnt + '</b></button>';
            }).join('') +
          '</div>' +
        '</div>';
      return;
    }

    var zObj = ZONES.filter(function (z) { return z.id === a.zone; })[0] || ZONES[0];
    var rObj = a.roomId ? ROOMS.filter(function (r) { return r.id === a.roomId; })[0] : null;
    var locLabel = rObj ? rObj.name : (a.lineNo ? ('ไลน์ ' + a.lineNo) : zObj.name);
    var avHtml = a.photo ? '<img class="vo-av" src="' + esc(a.photo) + '" alt="">' : '<span class="vo-av txt" style="background:' + esc(a.color) + '">' + esc(a.nick.slice(0, 2).toUpperCase()) + '</span>';
    var taskHtml = a.tasks.items.length
      ? '<ul class="vo-tlist">' + a.tasks.items.slice(0, 4).map(function (t) {
          return '<li class="' + (t.late ? 'late' : '') + '"><b>' + esc(t.issue) + '</b><small>' + (t.late ? '🔴 เลยกำหนด · ' : '🔵 ') + esc(t.due || 'ไม่ระบุ Due') + '</small></li>';
        }).join('') + '</ul>'
      : '<p class="vo-ok">✅ ไม่มีงานค้างใน Tracker</p>';
    var mtgHtml = a.mtgs.length
      ? '<ul class="vo-mlist">' + a.mtgs.slice(0, 4).map(function (m) {
          return '<li class="' + (m.isNow ? 'now' : '') + '"><span>' + esc(m.time || 'วันนี้') + (m.isNow ? ' · 🔴 ตอนนี้' : '') + '</span><b>' + esc(m.title) + '</b><small>📍 ' + esc(m.roomRaw) + '</small></li>';
        }).join('') + '</ul>'
      : '<p class="vo-mut">ไม่มีประชุมวันนี้</p>';

    side.innerHTML =
      '<div class="vo-prof">' +
        '<div class="vo-phd">' + avHtml +
          '<div class="vo-pnm"><h4>' + esc(a.nick) + (a.isMe ? ' <small>(คุณ)</small>' : '') + '</h4><span>' + esc(a.name) + '</span>' +
          '<div class="vo-pbadge" style="--vc:' + esc(a.statusCol) + '">' + esc(a.statusTxt) + ' · ' + esc(locLabel) + '</div></div>' +
          '<button type="button" class="vo-x" data-vo="close-card" aria-label="ปิด">✕</button>' +
        '</div>' +
        '<div class="vo-psec"><h5>📊 งาน Tracker (' + a.tasks.open + ' ค้าง' + (a.tasks.late ? ' · เลย ' + a.tasks.late : '') + ')</h5>' + taskHtml + '</div>' +
        '<div class="vo-psec"><h5>🗓️ ประชุมวันนี้ (' + a.mtgs.length + ')</h5>' + mtgHtml + '</div>' +
        '<div class="vo-pacts">' +
          '<button type="button" class="btn-p" data-vo="open-work">📥 เปิดหน้างานของฉัน</button>' +
          '<button type="button" class="btn-g" data-vo="open-meet">🗓️ เปิดหน้าประชุม</button>' +
          '<button type="button" class="btn-g" data-vo="open-chat">💬 เปิดแชตทีม</button>' +
        '</div>' +
      '</div>';
  }

  function walkMeTo(wx, wy, opts) {
    var me = actors.filter(function (a) { return a.isMe; })[0];
    if (!me) return;
    var nx = Math.max(48, Math.min(WW - 48, wx)), ny = Math.max(76, Math.min(WH - 40, wy));
    me.tx = nx; me.ty = ny;
    myPref.x = Math.round(nx); myPref.y = Math.round(ny); myPref.customPos = true; myPref.manual = true;
    if (opts && opts.status) myPref.status = opts.status;
    if (opts && opts.roomId !== undefined) myPref.roomId = opts.roomId;
    if (opts && opts.lineNo !== undefined) myPref.lineNo = opts.lineNo;
    ripple = { x: nx, y: ny, t: performance.now() };
    savePref();
    syncWorld();
  }

  function setMyStatus(modeId) {
    var sm = STATUS_MODES.filter(function (m) { return m.id === modeId; })[0];
    if (!sm) return;
    myPref.status = sm.id;
    myPref.manual = true;
    myPref.customPos = false;
    myPref.x = null; myPref.y = null;
    savePref();
    qa('#viewVOffice .vo-qbtn[data-vo-st]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-vo-st') === sm.id); });
    syncWorld();
    focusZone(sm.zone);
  }

  function buildView() {
    var vw = D.getElementById('viewVOffice');
    if (vw) return vw;
    vw = D.createElement('div');
    vw.id = 'viewVOffice';
    vw.className = 'vo-view';
    vw.style.display = 'none';
    vw.innerHTML =
      '<header class="vo-hd">' +
        '<div class="vo-row1">' +
          '<div class="vo-title"><h1>🏢 Virtual Office</h1><div class="vo-stats"></div></div>' +
          '<div class="vo-qbar" role="group" aria-label="ย้ายตำแหน่งของคุณ">' +
            STATUS_MODES.map(function (m) {
              return '<button type="button" class="vo-qbtn' + (myPref.status === m.id ? ' on' : '') + '" data-vo-st="' + m.id + '">' + m.ico + ' ' + m.label + '</button>';
            }).join('') +
          '</div>' +
          '<div class="vo-rtools">' +
            '<button type="button" class="vo-qbtn vo-infobtn" data-vo="toggle-side" title="ดูรายละเอียดทีมและห้องประชุม">📋 รายละเอียด</button>' +
            '<button type="button" class="vo-qbtn vo-fsbtn" data-vo-cam="fs" title="สลับโหมดเต็มจอ (กด Esc เพื่อออก)">⛶ เต็มจอ</button>' +
          '</div>' +
        '</div>' +
        '<div class="vo-row2">' +
          '<div class="vo-navstrip" role="group" aria-label="เลื่อนกล้องไปยังโซน">' +
            '<button type="button" data-vo-focus="all" title="ดูภาพรวมทั้งหมด">🗺️ ภาพรวม</button>' +
            '<button type="button" data-vo-focus="office">💻 Office</button>' +
            '<button type="button" data-vo-focus="meeting">🗓️ ห้องประชุม</button>' +
            '<button type="button" data-vo-focus="gemba">🏭 ไลน์ Gemba</button>' +
            '<button type="button" data-vo-focus="qc">🔬 QC ABS</button>' +
            '<button type="button" data-vo-focus="rest">🍽️ โรงอาหาร/ลา</button>' +
          '</div>' +
          '<div class="vo-jumps">' +
            '<select class="vo-sel vo-sel-room" aria-label="เดินไปห้องประชุม"></select>' +
            '<select class="vo-sel vo-sel-line" aria-label="เดินไปไลน์ Gemba"></select>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<div class="vo-stage">' +
        '<canvas class="vo-cv" width="2560" height="1480" aria-label="แผนผัง 3D Virtual Office ทีม QE Electronics"></canvas>' +
        '<div class="vo-cam" aria-label="ควบคุมมุมกล้อง">' +
          '<button type="button" data-vo-cam="in" title="ซูมเข้า">＋</button>' +
          '<button type="button" data-vo-cam="out" title="ซูมออก">－</button>' +
          '<button type="button" data-vo-cam="fit" title="ดูทั้งแผนผัง">🗺️</button>' +
          '<button type="button" data-vo-cam="follow" title="กล้องตามตัวฉัน">🎯</button>' +
          '<button type="button" data-vo-cam="fs" title="เต็มจอ">⛶</button>' +
        '</div>' +
        '<aside class="vo-side" aria-label="รายละเอียดสมาชิก ห้องประชุม และไลน์ผลิต"></aside>' +
      '</div>';

    var anchor = D.getElementById('viewHoshin') || D.getElementById('viewMainJobs') || D.getElementById('viewTracker');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(vw, anchor.nextSibling);
    else D.body.appendChild(vw);

    var cv = q('.vo-cv', vw);
    function toCanvasPt(e) {
      var r = cv.getBoundingClientRect();
      return { sx: (e.clientX - r.left) * (VIEW_W / r.width), sy: (e.clientY - r.top) * (VIEW_H / r.height) };
    }
    function hitActor(wx, wy) {
      for (var i = actors.length - 1; i >= 0; i--) {
        if (Math.hypot(actors[i].x - wx, (actors[i].y - 26) - wy) <= 38) return actors[i];
      }
      return null;
    }

    cv.addEventListener('pointerdown', function (e) {
      var p = toCanvasPt(e);
      drag.down = true; drag.moved = false;
      drag.sx = p.sx; drag.sy = p.sy; drag.cx = cam.tx; drag.cy = cam.ty;
      cv.setPointerCapture && cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener('pointermove', function (e) {
      var p = toCanvasPt(e);
      if (drag.down) {
        var dx = p.sx - drag.sx, dy = p.sy - drag.sy;
        if (Math.hypot(dx, dy) > 6) {
          drag.moved = true;
          cam.follow = false; updateCamButtons();
          cam.tx = drag.cx - dx / cam.zoom;
          cam.ty = drag.cy - dy / cam.zoom;
          clampCam();
        }
        cv.style.cursor = 'grabbing';
        return;
      }
      var wp = screenToWorld(p.sx, p.sy);
      var ha = hitActor(wp.x, wp.y);
      var hr = ha ? null : roomAt(wp.x, wp.y);
      var hl = (ha || hr) ? null : lineAt(wp.x, wp.y);
      hoverId = ha ? ha.id : '';
      hoverRoomId = hr ? hr.id : '';
      hoverLineNo = hl ? hl.no : '';
      cv.style.cursor = (ha || hr || hl) ? 'pointer' : 'crosshair';
    });
    cv.addEventListener('pointerup', function (e) {
      if (!drag.down) return;
      var wasDrag = drag.moved;
      drag.down = false; drag.moved = false;
      if (wasDrag) return;
      var p = toCanvasPt(e), wp = screenToWorld(p.sx, p.sy);
      var ha = hitActor(wp.x, wp.y);
      if (ha) { selectedId = ha.id; selectedRoomId = ''; selectedLineNo = ''; renderInspector(); toggleSide(true); return; }
      var hr = roomAt(wp.x, wp.y);
      if (hr) {
        selectedRoomId = hr.id; selectedId = ''; selectedLineNo = '';
        walkMeTo(hr.cx, hr.cy + 10, { status: 'meeting', roomId: hr.id, lineNo: '' });
        renderInspector(); toggleSide(true);
        return;
      }
      var hl = lineAt(wp.x, wp.y);
      if (hl) {
        selectedLineNo = hl.no; selectedId = ''; selectedRoomId = '';
        walkMeTo(hl.cx, hl.cy, { status: 'gemba', lineNo: hl.no, roomId: '' });
        renderInspector(); toggleSide(true);
        return;
      }
      toggleSide(false);
      walkMeTo(wp.x, wp.y);
    });
    cv.addEventListener('pointerleave', function () { drag.down = false; hoverId = ''; hoverRoomId = ''; hoverLineNo = ''; });
    cv.addEventListener('wheel', function (e) {
      e.preventDefault();
      cam.tzoom *= (e.deltaY < 0 ? 1.14 : 0.88);
      clampCam();
    }, { passive: false });

    vw.addEventListener('change', function (e) {
      if (e.target.classList.contains('vo-sel-room') && e.target.value) {
        var rid = e.target.value;
        var rm = ROOMS.filter(function (r) { return r.id === rid; })[0];
        if (rm) {
          walkMeTo(rm.cx, rm.cy + 10, { status: 'meeting', roomId: rid, lineNo: '' });
          selectedId = ''; selectedLineNo = ''; selectedRoomId = rid; renderInspector(); toggleSide(true);
          cam.follow = false; cam.tx = rm.cx; cam.ty = rm.cy; cam.tzoom = 1.35; clampCam(); updateCamButtons();
        }
        e.target.value = '';
      } else if (e.target.classList.contains('vo-sel-line') && e.target.value) {
        var lno = e.target.value;
        var bay = LINE_BAYS.filter(function (b) { return b.no === lno; })[0];
        if (bay) {
          walkMeTo(bay.cx, bay.cy, { status: 'gemba', lineNo: lno, roomId: '' });
          selectedId = ''; selectedRoomId = ''; selectedLineNo = lno; renderInspector(); toggleSide(true);
          cam.follow = false; cam.tx = bay.cx; cam.ty = bay.cy - 20; cam.tzoom = 1.35; clampCam(); updateCamButtons();
        }
        e.target.value = '';
      }
    });

    vw.addEventListener('click', function (e) {
      var stBtn = e.target.closest && e.target.closest('[data-vo-st]');
      if (stBtn) { setMyStatus(stBtn.getAttribute('data-vo-st')); return; }
      var fBtn = e.target.closest && e.target.closest('[data-vo-focus]');
      if (fBtn) { focusZone(fBtn.getAttribute('data-vo-focus')); return; }
      var cBtn = e.target.closest && e.target.closest('[data-vo-cam]');
      if (cBtn) {
        var cm = cBtn.getAttribute('data-vo-cam');
        if (cm === 'in') { cam.tzoom *= 1.24; clampCam(); }
        else if (cm === 'out') { cam.tzoom *= 0.80; clampCam(); }
        else if (cm === 'fit') { focusZone('all'); }
        else if (cm === 'follow') { cam.follow = !cam.follow; if (cam.follow) cam.tzoom = Math.max(cam.tzoom, 1.2); updateCamButtons(); }
        else if (cm === 'fs') { setFullscreen(!isFs); }
        return;
      }
      var rClick = e.target.closest && e.target.closest('[data-vo-room]');
      if (rClick) {
        var rid = rClick.getAttribute('data-vo-room');
        var rm = ROOMS.filter(function (r) { return r.id === rid; })[0];
        selectedRoomId = rid; selectedId = ''; selectedLineNo = ''; renderInspector(); toggleSide(true);
        if (rm) { cam.follow = false; cam.tx = rm.cx; cam.ty = rm.cy; cam.tzoom = 1.35; clampCam(); updateCamButtons(); }
        return;
      }
      var wrBtn = e.target.closest && e.target.closest('[data-vo-walk-room]');
      if (wrBtn) {
        var wrid = wrBtn.getAttribute('data-vo-walk-room');
        var wrm = ROOMS.filter(function (r) { return r.id === wrid; })[0];
        if (wrm) walkMeTo(wrm.cx, wrm.cy + 10, { status: 'meeting', roomId: wrid, lineNo: '' });
        return;
      }
      var wlBtn = e.target.closest && e.target.closest('[data-vo-walk-line]');
      if (wlBtn) {
        var wlno = wlBtn.getAttribute('data-vo-walk-line');
        var wbay = LINE_BAYS.filter(function (b) { return b.no === wlno; })[0];
        if (wbay) walkMeTo(wbay.cx, wbay.cy, { status: 'gemba', lineNo: wlno, roomId: '' });
        return;
      }
      var act = e.target.closest && e.target.closest('[data-vo]');
      if (!act) return;
      var k = act.getAttribute('data-vo');
      if (k === 'toggle-side') { selectedId = ''; selectedRoomId = ''; selectedLineNo = ''; renderInspector(); toggleSide(!showSide); }
      else if (k === 'close-card') { selectedId = ''; selectedRoomId = ''; selectedLineNo = ''; toggleSide(false); }
      else if (k === 'open-work') {
        closeOffice(false);
        var bW = qa('#qe105Sb .qe105-mid .qe105-it').filter(function (b) { return /งานของฉัน/.test(b.textContent || ''); })[0] || D.getElementById('tabW');
        if (bW) bW.click();
      } else if (k === 'open-meet') {
        closeOffice(false);
        var bM = qa('#qe105Sb .qe105-mid .qe105-it').filter(function (b) { return /ประชุม/.test(b.textContent || ''); })[0] || D.getElementById('tabD');
        if (bM) bM.click();
      } else if (k === 'open-chat') {
        var ch = q('.qet-fab,#qetFab,[aria-label*="แชต"],[title*="แชต"]');
        if (ch) ch.click();
      }
    });

    return vw;
  }

  function openOffice() {
    var vw = buildView();
    if (!active) {
      prevViewId = '';
      for (var i = 0; i < VIEW_IDS.length; i++) {
        var el0 = D.getElementById(VIEW_IDS[i]);
        if (el0 && getComputedStyle(el0).display !== 'none') { prevViewId = VIEW_IDS[i]; break; }
      }
    }
    VIEW_IDS.forEach(function (id) { var el = D.getElementById(id); if (el) el.style.display = 'none'; });
    qa('#qe105Sb .qe105-it').forEach(function (b) { b.classList.remove('qe105-on'); });
    qa('.nv-tab.on,.tabbtn.on').forEach(function (b) { b.classList.remove('on'); });
    var sbBtn = q('#qe105Sb .vo-sbb');
    if (sbBtn) sbBtn.classList.add('qe105-on');
    D.documentElement.classList.remove('qe105-open');
    vw.style.display = 'flex';
    D.body.classList.add('vo-on');
    active = true; lastTs = 0; showSide = false;
    toggleSide(false);
    syncWorld();
    syncCanvasSize();
    if (!ro && W.ResizeObserver) {
      var stg = q('.vo-stage', vw);
      if (stg) { ro = new ResizeObserver(syncCanvasSize); ro.observe(stg); }
    }
    var me = actors.filter(function (a) { return a.isMe; })[0];
    cam.x = cam.tx = me ? me.x : 540;
    cam.y = cam.ty = me ? me.y : 260;
    cam.zoom = cam.tzoom = 1.15;
    cam.follow = true;
    clampCam();
    updateCamButtons();
    renderInspector();
    cAF(rafId);
    rafId = rAF(stepLoop);
    W.scrollTo(0, 0);
  }

  function closeOffice(restorePrev) {
    if (!active) return;
    active = false;
    setFullscreen(false);
    D.body.classList.remove('vo-on');
    cAF(rafId);
    var vw = D.getElementById('viewVOffice');
    if (vw) vw.style.display = 'none';
    var sbBtn = q('#qe105Sb .vo-sbb');
    if (sbBtn) sbBtn.classList.remove('qe105-on');
    if (restorePrev !== false && prevViewId) {
      var prev = D.getElementById(prevViewId);
      if (prev) prev.style.display = '';
    }
  }

  /* ---------- Sidebar Injection + Tidy (move "คู่มือ" inside "⚙️ เครื่องมือ") ---------- */
  function ensureSidebar() {
    var sb = D.getElementById('qe105Sb');
    if (!sb) return;
    /* 1) Inject 🏢 Virtual Office right under Hoshin */
    if (!sb.querySelector('.vo-sbb')) {
      var items = qa('.qe105-mid .qe105-it', sb), hoshin = null;
      for (var i = 0; i < items.length; i++) {
        if (/Hoshin/i.test(items[i].textContent || '')) { hoshin = items[i]; break; }
      }
      var b = D.createElement('button');
      b.type = 'button';
      b.className = 'qe105-it vo-sbb';
      b.title = 'Virtual Office 3D — ดูสถานะทีม ห้องประชุม และเดินในแคมปัส QE';
      b.setAttribute('aria-label', 'Virtual Office');
      b.innerHTML = '<span class="qe105-ic">🏢</span><span class="qe105-tx">Virtual Office</span><span class="qe105-bd" hidden></span>';
      if (hoshin && hoshin.parentNode) hoshin.parentNode.insertBefore(b, hoshin.nextSibling);
      else { var mid = q('.qe105-mid', sb); if (mid) mid.appendChild(b); }
    }
    /* 2) Hide standalone "คู่มือ" button from sidebar (never deleted!) and add it inside #nvMenu ("⚙️ เครื่องมือ") */
    qa('.qe105-tl', sb).forEach(function (tl) {
      var tx = (tl.textContent || '').trim();
      if (/^คู่มือ/.test(tx) && !tl.classList.contains('vo258-sb-hide')) {
        tl.classList.add('vo258-sb-hide');
      }
    });
    var menu = D.getElementById('nvMenu');
    if (menu && !D.getElementById('vo258HelpMi')) {
      var hm = D.createElement('button');
      hm.type = 'button';
      hm.id = 'vo258HelpMi';
      hm.className = 'nv-mi';
      hm.innerHTML = '<span>❓ คู่มือการใช้งาน<small>คู่มือและความหมายของเมนูทั้งหมด</small></span>';
      hm.addEventListener('click', function () {
        var hBtn = D.getElementById('nvHelp');
        if (hBtn) hBtn.click();
        menu.classList.remove('open');
      });
      menu.appendChild(hm);
    }
  }

  /* Navigation & Keyboard Events */
  D.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) return;
    if (t.closest('.vo-sbb')) { e.preventDefault(); e.stopPropagation(); openOffice(); return; }
    var otherNav = t.closest('#qe105Sb .qe105-mid .qe105-it:not(.vo-sbb):not(.qe105-tl):not(.lk-sbb),.nv-tab,.tabbtn');
    if (otherNav && active) closeOffice(true);
  }, true);

  function setKey(e, down) {
    if (!active) return;
    if (down && e.key === 'Escape') {
      if (showSide) { toggleSide(false); return; }
      if (isFs) { setFullscreen(false); return; }
    }
    if (D.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(D.activeElement.tagName)) return;
    var k = e.key;
    if (k === 'ArrowUp' || k === 'w' || k === 'W') { keys.up = down; if (down) e.preventDefault(); }
    else if (k === 'ArrowDown' || k === 's' || k === 'S') { keys.down = down; if (down) e.preventDefault(); }
    else if (k === 'ArrowLeft' || k === 'a' || k === 'A') { keys.left = down; if (down) e.preventDefault(); }
    else if (k === 'ArrowRight' || k === 'd' || k === 'D') { keys.right = down; if (down) e.preventDefault(); }
    if (!down && myPref.customPos) savePref();
  }
  D.addEventListener('keydown', function (e) { setKey(e, 1); });
  D.addEventListener('keyup', function (e) { setKey(e, 0); });

  var tm = 0;
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; ensureSidebar(); }, 80); }
  function start() {
    ensureSidebar();
    new MutationObserver(sched).observe(D.body, { childList: true, subtree: true });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
  W.QEVOffice = {
    open: openOffice,
    close: closeOffice,
    setLineState: function (no, st) { lineStateMap[no] = st === 'breakdown' ? 'breakdown' : 'normal'; syncWorld(); }
  };
})();
