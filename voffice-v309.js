/* voffice-v309: QE Electronics True 3D Virtual Office (from v308, every function kept):
   - v309: photographed surfaces, a photographed sky in the daylight reflections, and real models (chairs, robot arm, plants). All of it is
     fetched after the first picture is up, one piece at a time, names and SRI hashes in <template id="voReal"> in index.html; whatever does
     not arrive leaves the drawn version in place. Not fetched in eco mode. Credits: menu > credits, and assets/voffice/CREDITS.txt.
   - v308:
   - v308: the show car opens a window that shows how the ABS works (voffice-abs-v308.js + .css + one picture, fetched when it is first opened;
     names and SRI hashes stand in <template id="voAbs"> in index.html). While it is open the 3D scene behind it is drawn once a second.
   - v307:
   - v307: checked against v295. Signs and name labels are no longer painted over by clouds, the waterfall, pools of light, outside glass or the wall logo behind them:
     see-through pieces merged into one mesh sit at the middle of the world for the sorting, so they get a renderOrder below 0 (signs have 0).
   - v306:
   - v306: people with real proportions (one skinned mesh each: shoulders, elbows and knees bend), the three company uniforms, trousers to choose, a white clean room suit,
     pets and desk things with their own surface (metal, glass, leaves, fur). Every saved outfit, hair style, desk item and place keeps its name; new are only outfit "shopL" and the optional field "pants".
   - v305:
   - v305: the inside of the five zones closer to the real place: polished floors, dark window frames, oak and navy walls, green only round the lines,
     a cut-open show car on the round stage in place of the Dashboard hologram (the Dashboard opens from the menu), soft shadows under everything (one mesh), leaves that follow the light,
     flags + assembly point + staff buses in front of the campus. On a phone the card of a line has room below and the mission card folds by itself.
   - v304b: links to a line use ?vo=AS-219, because Teams on iPhone drops everything after "#".
   - v304: buildings round the rooms (walls, solar roofs, glass, bridges), garden with a pond, a natural waterfall. They stand outside the walking
     area and a side is left out while the camera is behind it. Tiny work on the lines is drawn plainer from far away.
   - v303: light for four times of the day (sun position, reflections and lamps follow), green hills, ring road with electric cars,
     solar car park, office blocks and the stone sign. Scenery only: nobody can walk there.
   - v302: less work per picture. Lighter pieces on the belts and in the boxes, light pools on the floor instead of three point lights,
     a picture size that follows the speed of the computer (the camera is never touched), and merged pieces that keep their
     roughness / metalness / emissive maps and can glow with the hour (material.userData.night = 1).
   - v295: calmer screen. Sitting poses live in the bottom bar (no extra bar), the menu shows the three daily buttons first,
     the line window starts with the reason and with %OEE / %NG against their targets.
   - v294: optimistic concurrency (conditional PATCH on updated_at with 1 retry on conflict) for flushKz() and editList()
     to prevent race-condition lost updates without any DB schema or RLS changes.
   - v293: prefer window.QE_PEOPLE over hardcoded names; sound music defaults OFF (no passive AudioContext.resume in rAF);
     WebGL context-lost/restored recovery banner; Viewer defense-in-depth guards; no future Initial Control overriding NG;
     Andon flags %NG > target; rate-limited voWarn on key swallowed catches; modal focus save/restore; OCC hoisted cleanly;
     MutationObserver disconnects once sidebar controls exist.
   - v289: A production day without any NG entry counts as 0% (decided by QE); a later entry of MFG changes the number by itself
   v288: %NG of a line comes from the MFG scrap list (line-live-v288.js)
   v287:
   - The MFG card lists the lines whose hourly numbers are missing or old, and why (window.QELineLive.gaps, line-live-v288.js)
   - The production lines and QC ABS are one big clean room; the coverall goes on at its door, only the headgear changes inside
   - Where each line and each QC table stands, and who sends work to whom, is one cloud row (countermeasure-voline:floor), never in this file.
     Without that row (not signed in, offline) the lines stand in the old grid
   - Four meeting halls take the name of the rooms in use; the board at the entrance shows all 16 rooms, hour by hour
   Rollback: put voffice-v308.js back in index.html. */
(function () {
  'use strict';
  if (window.__qeVOffice309 || window.__qeVOffice308 || window.__qeVOffice307 || window.__qeVOffice306 || window.__qeVOffice305 || window.__qeVOffice304 || window.__qeVOffice303 || window.__qeVOffice302 || window.__qeVOffice295 || window.__qeVOffice294 || window.__qeVOffice293 || window.__qeVOffice287 || window.__qeVOffice286 || window.__qeVOffice285 || window.__qeVOffice284 || window.__qeVOffice283 || window.__qeVOffice282 || window.__qeVOffice281 || window.__qeVOffice280 || window.__qeVOffice279 || window.__qeVOffice278 || window.__qeVOffice277 || window.__qeVOffice275 || window.__qeVOffice274 || window.__qeVOffice273 || window.__qeVOffice272 || window.__qeVOffice271 || window.__qeVOffice270 || window.__qeVOffice269 || window.__qeVOffice268 || window.__qeVOffice267 || window.__qeVOffice257 || window.__qeVOffice258 || window.__qeVOffice259 || window.__qeVOffice260 || window.__qeVOffice261 || window.__qeVOffice262 || window.__qeVOffice263 || window.__qeVOffice264 || window.__qeVOffice265 || window.__qeVOffice266) return;
  window.__qeVOffice309 = window.__qeVOffice308 = window.__qeVOffice307 = window.__qeVOffice306 = window.__qeVOffice305 = window.__qeVOffice304 = window.__qeVOffice303 = window.__qeVOffice302 = window.__qeVOffice295 = window.__qeVOffice294 = window.__qeVOffice293 = window.__qeVOffice287 = window.__qeVOffice286 = window.__qeVOffice285 = window.__qeVOffice284 = window.__qeVOffice283 = window.__qeVOffice282 = window.__qeVOffice281 = window.__qeVOffice280 = window.__qeVOffice279 = window.__qeVOffice278 = window.__qeVOffice277 = window.__qeVOffice275 = window.__qeVOffice274 = window.__qeVOffice273 = window.__qeVOffice272 = window.__qeVOffice271 = window.__qeVOffice270 = window.__qeVOffice269 = window.__qeVOffice268 = window.__qeVOffice267 = window.__qeVOffice257 = window.__qeVOffice258 = window.__qeVOffice259 = window.__qeVOffice260 = window.__qeVOffice261 = window.__qeVOffice262 = window.__qeVOffice263 = window.__qeVOffice264 = window.__qeVOffice265 = window.__qeVOffice266 = true;

  var D = document, W = window, LS_KEY = 'ux_voffice_v1', PFX = 'qe_org_photo_';
  var PRES_PFX = 'countermeasure-presence:vo_', OLD_PFX = PRES_PFX, SHARE_PFX = 'countermeasure-voshare:', BOARD_KEY = SHARE_PFX + 'board', NOTES_KEY = SHARE_PFX + 'notes', DESK_PFX = SHARE_PFX + 'desk_';
  var PHOTO_OK = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/;
  var STORAGE_BUCKET = 'qe-initctl', DESK_IMG_PATH_OK = /^voshare\/[a-z0-9_-]+\.(jpg|jpeg|png|webp)$/i;
  var deskImgCache = {}, deskImgLoading = {};
  function isDeskImgPath(s) { return DESK_IMG_PATH_OK.test(String(s || '')); }
  function hasValidDeskImg(s) { return !!s && (PHOTO_OK.test(s) || isDeskImgPath(s)); }
  var VIEW_IDS = ['viewToday', 'viewMyWork', 'viewMeet', 'viewSheet', 'viewTracker', 'viewMainJobs', 'viewMission', 'viewHoshin'];
  var rAF = W.requestAnimationFrame ? W.requestAnimationFrame.bind(W) : function (fn) { return setTimeout(function () { fn(Date.now()); }, 16); };
  var cAF = W.cancelAnimationFrame ? W.cancelAnimationFrame.bind(W) : clearTimeout;

  function q(s, r) { return (r || D).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayYmd() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function nowMin() { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
  function isBreakTime() { var m = nowMin(); return m >= 750 && m < 810; }
  function fmtClock(ts) { var d = new Date(ts || Date.now()); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function norm(s) { return String(s || '').toLowerCase().replace(/^(p['’]?|พี่|คุณ|mr\.?|ms\.?|mrs\.?)\s*/i, '').replace(/\s+/g, ' ').trim(); }
  function motionOn() { return !D.documentElement.classList.contains('tm-off') && !(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function safeUrl(u) { var s = String(u || '').trim(); return !s ? '' : (/^https?:\/\//i.test(s) ? s : ('https://' + s)); }

  var _voWarnN = 0;
  function voWarn(tag, e) { if (_voWarnN++ < 20 && W.console && console.warn) console.warn('[VO]', tag, (e && e.message) || e); }
  var TH_ALIAS = {
    'มานะ': 'mana', 'ณัฐชา': 'natcha', 'ชลกานต์': 'earn', 'บุลากร': 'benz',
    'mana': 'มานะ', 'natcha': 'ณัฐชา', 'earn': 'ชลกานต์', 'benz': 'บุลากร'
  };
  function qePeopleList() { return Array.isArray(W.QE_PEOPLE) ? W.QE_PEOPLE : []; }
  function findQePerson(label) {
    var a = norm(label); if (!a) return null;
    var list = qePeopleList();
    for (var i = 0; i < list.length; i++) {
      var x = list[i]; if (!x) continue;
      if (norm(x.nickname) === a || norm(x.fullName || x.name) === a) return x;
      var mails = [x.email].concat(x.altEmails || []);
      for (var j = 0; j < mails.length; j++) { if (mails[j] && norm(mails[j]) === a) return x; }
    }
    return null;
  }

  /* ---------- 3D World Coordinates ---------- */
  var W_MIN_X = -58, W_MAX_X = 58, W_MIN_Z = -36, W_MAX_Z = 40;
  var HOLO_POS = { x: -29, z: -9.5 };
  var TV_POS   = { x: -30, y: 4.65, z: -33.0 };
  var NOTES_POS = { x: -11.4, y: 4.7, z: -33.32 };
  var TROPHY_POS = { x: -45.4, y: 0.22, z: -32.2 };
  var OEE_POS  = { x: -30, y: 4.8, z: 4.1 }, OEE_BW = 22, OEE_BH = 6.9; /* the big screen is a part of the front wall, at eye level opposite the office door */
  var GATE_X = 0, GATE_W = 6.4, EXIT_X = null, EXIT_W = 2.8; /* the way in: air shower; the way out beside it */
  var PART_X = 10.3, QC_Z = 4.1, DOOR_Z = 22, DOOR_W = 14, ROOM_X2 = 34, ROOM_Z2 = 40, WAY_Z = 32.5; /* the glass partition between the lines and QC, and the big room */
  var QC_TV = null; /* where the TV of the morning meeting stands */
  var SEASON_DEFS = [
    { id: 'normal',  label: '☀️ ปกติ',      banner: '☀️ บรรยากาศแคมปัสปกติสดใส' },
    { id: 'xmas',    label: '🎄 คริสต์มาส', banner: '🎄 ธีมคริสต์มาสทั่วแคมปัส!' },
    { id: 'newyear', label: '🎆 ปีใหม่',    banner: '🎆 ธีมปีใหม่ · โคมลอยทองคำ & พลุฉลองเหนือ AISIN!' },
    { id: 'sakura',  label: '🌸 ซากุระ',    banner: '🌸 ธีมซากุระ · ดอกไม้บาน & กลีบซากุระปลิวทั่วแคมปัส!' }
  ];
  var NOTE_COLORS = [
    { id: 'yellow', bg: '#fef08a', bd: '#eab308', label: 'เหลือง' },
    { id: 'pink',   bg: '#fbcfe8', bd: '#ec4899', label: 'ชมพู' },
    { id: 'blue',   bg: '#bae6fd', bd: '#0284c7', label: 'ฟ้า' },
    { id: 'green',  bg: '#bbf7d0', bd: '#16a34a', label: 'เขียว' }
  ];

  var ZONES = [
    { id: 'office',  name: '💻 QE Electronics Office', sub: 'โซนโต๊ะทำงานทีม QE · จอ TV แผนทีม',      x1: -55, z1: -34, x2: -5,  z2: -2,  cx: -30, cz: -18, acc: '#4f46e5' },
    { id: 'meeting', name: '🛋️ Co-working + ห้องประชุม', sub: 'ป้ายรวม 16 ห้อง · เกม คาราโอเกะ VR หนัง หนังสือ Snack bar',  x1: 1,   z1: -34, x2: 55,  z2: -2,  cx: 28,  cz: -18, acc: '#7c3aed' },
    { id: 'gemba',   name: '🏭 Gemba · ABS Production Lines', sub: 'ไลน์ผลิต ABS · %OEE / %NG Live Board',    x1: -55, z1: 4,   x2: 34, z2: 40,  cx: -20, cz: 22, acc: '#16a34a' },
    { id: 'qc',      name: '🔬 QC ABS Zone',           sub: 'QC Inspection & ทีม QC 6 คน',            x1: 10.3, z1: 4,  x2: 34,  z2: 40,  cx: 22,  cz: 17, acc: '#0891b2' },
    { id: 'rest',    name: '🍽️ โรงอาหาร / 🌴 ลาพักร้อน', sub: 'คาเฟ่ซุ้มไม้ · พักเที่ยง & ลางาน',       x1: 37,  z1: 4,   x2: 55,  z2: 35,  cx: 46,  cz: 19.5, acc: '#15803d' }
  ];

  var ROOM_DEFS = [
    { id: 'mr1',   name: 'SA-Meeting Room 1',                    short: 'Room 1',        rx: /(?:meeting\s*)?room\s*0?1\b(?!\d)/i },
    { id: 'mr2',   name: 'SA-Meeting Room 2',                    short: 'Room 2',        rx: /(?:meeting\s*)?room\s*0?2\b/i },
    { id: 'mr3',   name: 'SA-Meeting Room 3',                    short: 'Room 3',        rx: /(?:meeting\s*)?room\s*0?3\b/i },
    { id: 'mr4',   name: 'SA-Meeting Room 4',                    short: 'Room 4',        rx: /(?:meeting\s*)?room\s*0?4\b/i },
    { id: 'mr5',   name: 'SA-Meeting Room 5',                    short: 'Room 5',        rx: /(?:meeting\s*)?room\s*0?5\b/i },
    { id: 'mr6',   name: 'SA-Meeting Room 6',                    short: 'Room 6',        rx: /(?:meeting\s*)?room\s*0?6\b/i },
    { id: 'mr7',   name: 'SA-Meeting Room 7',                    short: 'Room 7',        rx: /(?:meeting\s*)?room\s*0?7\b/i },
    { id: 'mr8',   name: 'SA-Meeting Room 8',                    short: 'Room 8',        rx: /(?:meeting\s*)?room\s*0?8\b/i },
    { id: 'mr9',   name: 'SA-Meeting Room 9',                    short: 'Room 9',        rx: /(?:meeting\s*)?room\s*0?9\b/i },
    { id: 'mr10',  name: 'SA-Meeting Room 10',                   short: 'Room 10',       rx: /(?:meeting\s*)?room\s*10\b/i },
    { id: 'mr11',  name: 'SA-Meeting Room 11',                   short: 'Room 11',       rx: /(?:meeting\s*)?room\s*11\b/i },
    { id: 'mr12',  name: 'SA-Meeting Room 12',                   short: 'Room 12',       rx: /(?:meeting\s*)?room\s*12\b/i },
    { id: 'plh',   name: 'SA-PL HALL',                           short: 'SA-PL HALL',    rx: /pl\s*-?\s*hall/i },
    { id: 'absz',  name: 'ABS Rest zone',                        short: 'ABS Rest zone', rx: /\babs\b|asakai|rest\s*(?:zone|area)|break\s*(?:zone|room)|brake\s*room|ห้องพักเบรค/i },
    { id: 'cowk',  name: 'Co-working room (ห้องถ่ายเอกสารเก่า)', short: 'Co-working',    rx: /co-?work|ถ่ายเอกสาร|copy/i },
    { id: 'other', name: 'อื่นๆ (ห้องประชุมอื่นๆ)',              short: 'ห้องอื่นๆ',     rx: /$^/ }
  ];
  /* Four halls stand for the 16 rooms. A room takes a hall while it is in use or somebody goes there; the rest is on the board.
     Reading ROOMS[i].cx / .cz gives the hall of that room (a free one is taken when it has none) */
  var HALLS = [[6.9, -29], [17.1, -29], [27.3, -29], [37.5, -29]].map(function (p, i) { return { i: i, cx: p[0], cz: p[1], w: 9.8, d: 7.6, room: null, seats: [], hits: [] }; });
  var LOBBY = { cx: 48.6, cz: -26.4, w: 11, d: 5 }, MBOARD = { x: 48.6, y: 3.3, z: -31.4 };
  var ROOMS = ROOM_DEFS.map(function (r) {
    var o = Object.assign({}, r);
    ['cx', 'cz', 'w', 'd'].forEach(function (k) { Object.defineProperty(o, k, { get: function () { return hallOf(o)[k]; } }); });
    return o;
  });
  function hallHas(r) { return HALLS.filter(function (h) { return h.room === r; })[0] || null; }
  function hallBusy(h) {
    var id = h.room.id;
    return !!(mtgData.liveRooms[id] || (guide && guide.room === h.room) || (myPref.status === 'meeting' && myPref.roomId === id) || actors.some(function (a) { return a.zone === 'meeting' && a.roomId === id; }));
  }
  function setHall(h, r) {
    if (h.room === r) return; h.room = r;
    h.seats.forEach(function (s) { s.roomId = r ? r.id : ''; s.label = '🪑 เก้าอี้ ' + (r ? r.short : 'ห้องว่าง'); });
  }
  function hallOf(r) {
    var h = hallHas(r); if (h) return h;
    h = [1, 2, 0, 3].map(function (i) { return HALLS[i]; }).filter(function (x) { return !x.room; })[0] || HALLS.filter(function (x) { return !hallBusy(x); })[0];
    if (!h) return LOBBY; /* more than four rooms in use: people wait in front of the board */
    setHall(h, r); return h;
  }
  /* My meeting first, then rooms with people of the team, then other rooms in use, then what starts within half an hour */
  /* The same place in the hall that this room has here (another computer may use another hall) */
  function toHall(id, x, z) {
    var r = ROOMS.filter(function (o) { return o.id === id; })[0], h = hallAt(x, z), t; if (!r || !h || h.room === r) return { x: x, z: z, lost: !!(r && !h) };
    t = hallOf(r); return { x: Math.round((t.cx + x - h.cx) * 10) / 10, z: Math.round((t.cz + z - h.cz) * 10) / 10 };
  }
  function syncHalls() {
    var want = [], now = nowMin(), add = function (id) { var r = ROOMS.filter(function (x) { return x.id === id; })[0]; if (r && want.indexOf(r) < 0) want.push(r); };
    if (guide && guide.room) add(guide.room.id);
    if (myPref.status === 'meeting') add(myPref.roomId);
    var live = Object.keys(mtgData.liveRooms), team = live.filter(function (k) { return mtgData.liveRooms[k].attendees.length; });
    team.forEach(add); Object.keys(liveRemote).forEach(function (k) { if (liveRemote[k].z === 'meeting') add(liveRemote[k].rm); }); live.forEach(add);
    mtgData.allToday.filter(function (m) { return m.roomId && m.s > now && m.s - now <= 30; }).sort(function (a, b) { return a.s - b.s; }).forEach(function (m) { add(m.roomId); });
    want = want.slice(0, 4);
    HALLS.forEach(function (h) { if (h.room && want.indexOf(h.room) < 0) setHall(h, null); });
    want.forEach(function (r) { hallOf(r); });
  }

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
  /* Looks only: accent colours stay away from the red / orange / green used for status */
  var MACHINE_TYPES = {
    wire:    { label: 'Wire · ม้วนสาย',       acc: '#2563eb', body: '#dbeafe' },
    hub:     { label: 'Hub · โต๊ะหมุน',        acc: '#7c3aed', body: '#ede9fe' },
    direct:  { label: 'Direct · เครื่องกด',     acc: '#0891b2', body: '#cffafe' },
    inject:  { label: 'Injection · เครื่องฉีด', acc: '#db2777', body: '#fce7f3' },
    service: { label: 'Service · โต๊ะประกอบ',  acc: '#64748b', body: '#e2e8f0' }
  };
  function machineType(ln) {
    if (/service/i.test(ln.part)) return 'service';
    if (/inject/i.test(ln.name)) return 'inject';
    return /hub/i.test(ln.part) ? 'hub' : /direct/i.test(ln.part) ? 'direct' : 'wire';
  }
  var lineStateMap = {}, LINES = [];
  /* ---------- where things stand on the floor: one cloud row, kept with the other settings of this computer ----------
     { kind:'floor', v:1, ver, lines:[{ no, x, z, big, g, name, part, shortPart, grp, wp }], stock:{ x, z, w, d, name }, spare:[[x,z]], flow:[[from,to]], qc:[{ k, x, z, r, label }], stand:[[x,z]] }
     g = product group, wp = what the piece on the belt looks like */
  var FLOOR_KEY = 'countermeasure-voline:floor', FLOOR_ROW = null, floorTried = false, floorWait = false;
  var GROUPS = {
    wire:    { label: 'Wire Type',    ico: '🔵', col: '#2563eb' },
    hub:     { label: 'Hub Type',     ico: '🟣', col: '#7c3aed' },
    direct:  { label: 'Direct Type',  ico: '🩵', col: '#0891b2' },
    service: { label: 'Service part', ico: '⚙️', col: '#64748b' },
    share:   { label: 'Injection (Wire + Direct)', ico: '🩷', col: '#db2777' }
  }, GROUP_IDS = ['share', 'wire', 'hub', 'direct', 'service'];
  function groupOf(bay) { return GROUPS[bay.g] ? bay.g : { wire: 'wire', hub: 'hub', direct: 'direct', inject: 'share', service: 'service' }[machineType(bay)]; }
  function cleanFloor(p) {
    var ok = function (n, a, b) { return typeof n === 'number' && n >= a && n <= b; }, txt = function (s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, n); };
    if (!p || p.kind !== 'floor' || p.v !== 1 || !Array.isArray(p.lines) || !p.lines.length) return null;
    var S2 = ok(p.south, 40, 56) ? Math.round(p.south) : 40; /* how far the big room goes to the south */
    var pts = function (a) { return (Array.isArray(a) ? a : []).filter(function (q0) { return Array.isArray(q0) && ok(q0[0], -54, 33) && ok(q0[1], 5, S2 - 1); }).slice(0, 20); };
    var ln = p.lines.filter(function (l) { return l && /^AS-\d{2,4}$/.test(l.no) && ok(l.x, -53, 32) && ok(l.z, 7, S2 - 1); }).slice(0, 40).map(function (l) {
      return { no: l.no, x: l.x, z: l.z, big: l.big ? 1 : 0, n: ok(l.n, 1, 4) ? Math.round(l.n) : 1, g: GROUPS[l.g] ? l.g : '', name: txt(l.name, 30), part: txt(l.part, 40), shortPart: txt(l.shortPart, 20), grp: txt(l.grp, 12), wp: txt(l.wp, 12), r: ok(l.r, 1, 3) ? Math.round(l.r) : 0, tOee: ok(l.tOee, 1, 100) ? l.tOee : null, tNg: ok(l.tNg, 0, 100) ? l.tNg : null };
    }); if (!ln.length) return null;
    var s = p.stock, st = s && ok(s.x, -53, 7) && ok(s.z, 7, S2 - 1) && ok(s.w, 2, 14) && ok(s.d, 2, 14) ? { x: s.x, z: s.z, w: s.w, d: s.d, name: txt(s.name, 40) } : null;
    var AK = /^(rack|fg|unpack|wip|kara|zone|scrap|table|kanban|pass|mat)$/, SH = /^(box|can|orb|ball|cone|dome|ring|limb)$/, HEX = /^#[0-9a-f]{6}$/i, nums = function (a, n, m) { return Array.isArray(a) && a.length === n && a.every(function (v) { return ok(v, -m, m); }); }, pcs = {};
    var areas = (Array.isArray(p.areas) ? p.areas : []).filter(function (a) { return a && AK.test(a.k) && ok(a.x, -54, 33) && ok(a.z, 4, S2 - 1) && ok(a.w, 1, 24) && ok(a.d, 1, 20); }).slice(0, 24).map(function (a) { return { k: a.k, x: a.x, z: a.z, w: a.w, d: a.d, name: txt(a.name, 40), o: a.o === 2 ? 2 : a.o ? 1 : 0, r: a.r === 1 && a.k === 'zone' ? 1 : 0 }; });
    Object.keys(p.pieces && typeof p.pieces === 'object' ? p.pieces : {}).slice(0, 24).forEach(function (k) { /* what the work looks like: simple shapes only */
      if (!/^[a-z]\w{1,11}$/.test(k) || !Array.isArray(p.pieces[k])) return;
      var l = p.pieces[k].filter(function (i) { return Array.isArray(i) && SH.test(i[0]) && HEX.test(i[1]) && (i[0] === 'limb' ? Array.isArray(i[2]) && i[2].length > 1 && i[2].length < 40 && i[2].every(function (q0) { return nums(q0, 4, 2); }) : nums(i[2], 3, 2) && nums(i[3], 3, 360) && nums(i[4], 3, 2)); }).slice(0, 60);
      if (l.length) pcs[k] = l;
    });
    return {
      areas: areas, pieces: pcs, gate: ok(p.gate, -48, 28) ? p.gate : null, gateW: ok(p.gateW, 3, 8) ? p.gateW : 0, exit: ok(p.exit, -48, 31) ? p.exit : null, lane: p.lane && ok(p.lane.x1, -54, 30) && ok(p.lane.x2, p.lane.x1 + 1, 33) && ok(p.lane.ex, p.lane.x2, 33.7) && ok(p.lane.z1, 4, 30) && ok(p.lane.z2, p.lane.z1 + 6, S2 - 0.2) ? p.lane : null, room: p.room && ok(p.room.x, 5, 24) && ok(p.room.z, 4, 28) && ok(p.room.door, 3, 14) ? { x: p.room.x, z: p.room.z, door: p.room.door, way: ok(p.room.way, 24, 40) ? p.room.way : 0 } : null, south: S2,
      kind: 'floor', v: 1, ver: txt(p.ver, 40), lines: ln, stock: st, spare: pts(p.spare), stand: pts(p.stand).length ? pts(p.stand) : null,
      flow: (Array.isArray(p.flow) ? p.flow : []).filter(function (f) { return Array.isArray(f) && /^(AS-\d{2,4}|WIP)$/.test(f[0]) && /^(AS-\d{2,4}|WIP)$/.test(f[1]); }).slice(0, 80),
      qc: (Array.isArray(p.qc) ? p.qc : []).filter(function (i) { return i && /^[a-z]{2,8}$/.test(i.k) && ok(i.x, 10, 34) && ok(i.z, 4, S2); }).slice(0, 24).map(function (i) { return { k: i.k, x: i.x, z: i.z, r: +i.r || 0, up: i.up ? 1 : 0, label: txt(i.label, 40), sub: txt(i.sub, 60) }; })
    };
  }
  function useFloor(f) { FLOOR_ROW = f; myPref.floor = f; savePref(); }
  function placeRooms() { /* the way in and the QC room stand where the cloud row says; without a row they stay as they are */
    var f = FLOOR_ROW, z = ZONES.filter(function (x) { return x.id === 'qc'; })[0];
    if (f && f.gate != null) GATE_X = f.gate; if (f && f.gateW) GATE_W = f.gateW; EXIT_X = f && f.exit != null ? f.exit : null;
    ROOM_Z2 = W_MAX_Z = (f && f.south) || 40; ZONES.forEach(function (x) { if (x.id === 'gemba') { x.z2 = ROOM_Z2; x.cz = (4 + ROOM_Z2) / 2; } }); z.z2 = ROOM_Z2;
    if (f && f.room) { PART_X = f.room.x; QC_Z = f.room.z; DOOR_W = f.room.door; DOOR_Z = (QC_Z + ROOM_Z2 - 0.2) / 2; if (f.room.way) WAY_Z = f.room.way; }
    z.x1 = PART_X; z.z1 = QC_Z; z.cx = (PART_X + ROOM_X2) / 2; z.cz = (QC_Z + ROOM_Z2) / 2; ZONE_PORTALS.gemba.x = ZONE_PORTALS.qc.x = GATE_X;
  }
  async function loadFloor() {
    var rows = await ackGet('record_key=eq.' + encodeURIComponent(FLOOR_KEY) + '&limit=1'), f = rows && rows[0] ? cleanFloor(rows[0].payload) : null;
    if (!f || (FLOOR_ROW && JSON.stringify(f) === JSON.stringify(FLOOR_ROW))) return !!f;
    if (renderer) { myPref.floor = f; savePref(); say('🗺️ มีผังไลน์ใหม่ เปิดหน้าเว็บใหม่ (F5) เพื่อใช้ผังล่าสุด'); } else useFloor(f);
    return true;
  }
  function pullFloor(ms) { /* waits a little, so that the room is built with the newest floor; without an answer it uses the kept one */
    floorTried = true; return Promise.race([loadFloor().catch(function () { return false; }), new Promise(function (r) { setTimeout(function () { r(false); }, ms); })]);
  }
  function stand(b) { b.sx = b.cx; b.lw = b.w; b.ld = b.d; if (b.r === 2) { b.sz = b.cz - b.d / 2 - 1.3; return b; } if (b.r) { b.w = b.ld; b.d = b.lw; b.sx = b.cx + (b.r === 1 ? 1 : -1) * (b.w / 2 + 1.3); b.sz = b.cz; return b; } b.sz = Math.min(W_MAX_Z - 0.2, b.cz + b.d / 2 + 1.3); return b; } /* where people stand at a line */
  function buildLineData() {
    var list = BASE_LINES.map(function (x) { return { no: x.no, part: x.part, shortPart: x.shortPart, name: x.name, grp: x.grp, state: lineStateMap[x.no] || 'normal' }; });
    var seen = {}; list.forEach(function (x) { seen[x.no.replace(/[^a-z0-9]/gi, '').toUpperCase()] = x; });
    try {
      var mj = JSON.parse(localStorage.getItem('qe_mainjobs_data_v2') || 'null');
      var org = mj && (mj.org || (mj.data && mj.data.org));
      if (org && Array.isArray(org.lines)) {
        org.lines.forEach(function (l) {
          var no = String(l.line || '').trim(); if (!no) return;
          var key = no.replace(/[^a-z0-9]/gi, '').toUpperCase();
          if (seen[key]) { if (!seen[key].part && l.part) seen[key].part = l.part; if (!seen[key].name && l.name) seen[key].name = l.name; if (!seen[key].grp && l.grp) seen[key].grp = l.grp; }
          else if (list.length < 30) {
            var sp = /service/i.test(l.part || '') ? 'Service part' : String(l.part || '').split('/')[0].trim();
            var item = { no: no, part: l.part || '', shortPart: sp || 'ABS Line', name: l.name || '', grp: l.grp || '', state: lineStateMap[no] || 'normal' };
            seen[key] = item; list.push(item);
          }
        });
      }
    } catch (e) {}
    if (FLOOR_ROW) {
      var at = {}, spare = FLOOR_ROW.spare.slice(); FLOOR_ROW.lines.forEach(function (l) { at[normLineCode(l.no)] = l; });
      FLOOR_ROW.lines.forEach(function (l) { var k = l.no.replace(/[^a-z0-9]/gi, '').toUpperCase(); if (!seen[k]) { seen[k] = { no: l.no, part: '', shortPart: '', name: '', grp: '', state: lineStateMap[l.no] || 'normal' }; list.push(seen[k]); } });
      LINES = list.map(function (ln) {
        var l = at[normLineCode(ln.no)], s = l ? [l.x, l.z] : spare.shift(); if (!s) return null;
        var o = Object.assign({}, ln, { cx: s[0], cz: s[1], w: 5.9, d: 2.5 }); if (!l) return stand(o);
        ['name', 'part', 'shortPart', 'grp', 'g', 'wp'].forEach(function (k) { if (l[k]) o[k] = l[k]; });
        if (l.big) { o.big = 1; o.w = 8.6; o.d = 4.4; } else if (l.n > 1) { o.n = l.n; o.w = l.n * 6.3 - 0.4; }
        o.r = l.r; return stand(o);
      }).filter(Boolean);
      return;
    }
    var cols = 6;
    LINES = list.map(function (ln, idx) {
      var col = idx % cols, row = Math.floor(idx / cols);
      return stand(Object.assign({}, ln, { cx: -49.5 + col * 10.2, cz: 10.5 + row * 7.0, w: 5.9, d: 2.5 }));
    });
  }

  var STATUS_MODES = [
    { id: 'office',  zone: 'office',  ico: '💻', label: 'Office',      col: '#16a34a' },
    { id: 'focus',   zone: 'office',  ico: '🎧', label: 'โฟกัส',       col: '#6366f1' },
    { id: 'dnd',     zone: 'office',  ico: '⛔', label: 'ห้ามกวน',     col: '#dc2626' },
    { id: 'gemba',   zone: 'gemba',   ico: '🏭', label: 'หน้าไลน์',    col: '#15803d' },
    { id: 'qc',      zone: 'qc',      ico: '🔬', label: 'QC ABS',      col: '#0891b2' },
    { id: 'meeting', zone: 'meeting', ico: '🗓️', label: 'ประชุม',      col: '#7c3aed' },
    { id: 'rest',    zone: 'rest',    ico: '🍽️', label: 'โรงอาหาร/ลา', col: '#0f766e' }
  ];
  var REACTIONS = [
    { e: '👋', tip: 'โบกมือทักทาย' }, { e: '☕', tip: 'ชวนพักดื่มกาแฟ' },
    { e: '🔥', tip: 'ลุยงาน / สู้ๆ' }, { e: '👏', tip: 'เยี่ยมมาก' }, { e: '💬', tip: 'ขอคุย 2 นาที' }
  ];
  var SEAT_ACTIONS = [
    { id: 'type',  ico: '💻', label: 'พิมพ์งาน',  sh: 'พิมพ์', rx: '💻' },
    { id: 'sip',   ico: '☕', label: 'จิบกาแฟ',   sh: 'กาแฟ', rx: '☕' },
    { id: 'note',  ico: '📋', label: 'จดบันทึก',  sh: 'จด', rx: '📝' },
    { id: 'hand',  ico: '✋', label: 'ยกมือ',     rx: ''   },
    { id: 'stand', ico: '🧍', label: 'ลุกยืน',    rx: ''   }
  ];
  /* ---------- v281: what an avatar can wear ---------- */
  var AV_HAIRS = [
    { id: 'part', label: 'ปัดข้าง' }, { id: 'spiky', label: 'ตั้งเท่' }, { id: 'neat', label: 'เรียบ' }, { id: 'undercut', label: 'อันเดอร์คัต' },
    { id: 'curly', label: 'หยิก' }, { id: 'buzz', label: 'สกินเฮด' }, { id: 'bob', label: 'บ๊อบ' }, { id: 'pony', label: 'หางม้า' },
    { id: 'bun', label: 'มวยผม' }, { id: 'twin', label: 'แกละ' }, { id: 'long', label: 'ผมยาว' }, { id: 'braid', label: 'เปีย' }
  ];
  /* [colour, its name for the tooltip and for screen readers] */
  var AV_HAIR_COLS = [['#1e293b', 'ดำ'], ['#3b2416', 'น้ำตาลเข้ม'], ['#78350f', 'น้ำตาลแดง'], ['#d6a354', 'ทอง'], ['#a3324b', 'แดงไวน์'], ['#4c1d95', 'ม่วง'], ['#64748b', 'เทา'], ['#e2e8f0', 'เงิน']];
  var AV_SHIRTS = [['#4f46e5', 'คราม'], ['#0ea5e9', 'ฟ้า'], ['#10b981', 'เขียว'], ['#f59e0b', 'เหลืองส้ม'], ['#ec4899', 'ชมพู'], ['#8b5cf6', 'ม่วง'], ['#ef4444', 'แดง'], ['#334155', 'เทาเข้ม'], ['#1e3a8a', 'กรมท่า'], ['#e5e7eb', 'ขาว']];
  var AV_FITS = [
    { id: 'shop', label: 'ช็อปแขนสั้น' }, { id: 'shopL', label: 'ช็อปแขนยาว' }, { id: 'polo', label: 'โปโลดำ' }, { id: 'esd', label: 'คลีนรูม ESD' },
    { id: 'shirt', label: 'เชิ้ต' }, { id: 'suit', label: 'สูท' }, { id: 'hawaii', label: 'ฮาวาย สงกรานต์' }, { id: 'happi', label: 'ฮัปปิ' }, { id: 'santa', label: 'ซานต้า' }
  ];
  /* '' = what goes with the outfit */
  var AV_PANTS = [['', 'ตามชุด'], ['#181a1d', 'ดำ'], ['#212a3d', 'ยีนส์เข้ม'], ['#1b222e', 'กรมท่า'], ['#7d6a53', 'น้ำตาลชิโน']];
  var AV_HATS = [
    { id: 'none', label: 'ไม่ใส่' }, { id: 'cap', label: 'แก๊ป' }, { id: 'helmet', label: 'เซฟตี้' },
    { id: 'headset', label: 'หูฟัง' }, { id: 'santa', label: 'ซานต้า' }, { id: 'band', label: 'ผ้าคาดหัว' }
  ];
  var AV_PROPS = [
    { id: 'auto', label: 'อัตโนมัติ' }, { id: 'none', label: 'มือเปล่า' }, { id: 'mug', label: 'กาแฟ' },
    { id: 'clip', label: 'แฟ้ม QC' }, { id: 'tab', label: 'แท็บเล็ต' }, { id: 'pizza', label: 'พิซซ่า' }
  ];
  var AV_PETS = [
    { id: 'none', label: 'ไม่มี' }, { id: 'cat', label: 'แมวส้ม' }, { id: 'shiba', label: 'ชิบะ' },
    { id: 'bot', label: 'QE-Bot' }, { id: 'fish', label: 'ปลาทอง' }, { id: 'cactus', label: 'แคคตัส' }
  ];
  var DESK_STYLES = [
    { id: 'minimal', label: 'Minimal' }, { id: 'data', label: 'Data Pro' },
    { id: 'qc', label: 'QC Gear' }, { id: 'cafe', label: 'กาแฟ ต้นไม้' }
  ];
  var AV0 = { hairStyle: '', hairCol: '', shirt: '', outfit: 'polo', pants: '', glasses: null, hat: 'none', prop: 'auto', deskStyle: 'minimal', buddy: 'none' };
  /* Rows and live packets come from other computers: only known values pass */
  function cleanAv(o) {
    var r = {}; if (!o || typeof o !== 'object') return r;
    [['hairStyle', AV_HAIRS], ['outfit', AV_FITS], ['hat', AV_HATS], ['prop', AV_PROPS], ['buddy', AV_PETS], ['deskStyle', DESK_STYLES]].forEach(function (g) { if (g[1].some(function (x) { return x.id === o[g[0]]; })) r[g[0]] = o[g[0]]; });
    ['hairCol', 'shirt'].forEach(function (k) { if (/^#[0-9a-f]{6}$/i.test(o[k] || '')) r[k] = o[k]; });
    if (typeof o.pants === 'string' && AV_PANTS.some(function (p) { return p[0] === o.pants.toLowerCase(); })) r.pants = o.pants.toLowerCase();
    if (typeof o.glasses === 'boolean') r.glasses = o.glasses;
    return r;
  }
  /* ---------- v282: my own desk ----------
     Row profile_<name> gets the field desk = { ts, on, it: [[item, place, quarter turns]], m: motto }. Every item exists once per person.
     A place is a number: 0-31 = the 8 x 4 squares of the table top (row * 8 + column), 32-35 = the side table of the larger desk, 40-45 = the floor round the desk.
     All things of one desk are painted into ONE mesh; only the motto sign has a second one for its text. */
  var DESK_ITEMS = [
    { id: 'mat', t: 'แผ่นรอง RGB', at: 'mat' }, { id: 'plant', t: 'ไม้กระถาง', at: 'top' }, { id: 'coffee', t: 'กาแฟเย็น', at: 'top' },
    { id: 'car', t: 'รถ EV จิ๋ว', at: 'top', low: 1 }, { id: 'vernier', t: 'เวอร์เนียร์', at: 'top', low: 1 }, { id: 'photo', t: 'กรอบรูป', at: 'top' },
    { id: 'cup', t: 'ถ้วยรางวัล', at: 'top' }, { id: 'lamp', t: 'โคมไฟ', at: 'top' }, { id: 'sign', t: 'ป้ายคติ', at: 'top', low: 1, w: 2 },
    { id: 'tree', t: 'ต้นไม้ใหญ่', at: 'floor' }, { id: 'light', t: 'โคมตั้งพื้น', at: 'floor' }, { id: 'drawer', t: 'ตู้ลิ้นชัก', at: 'floor' },
    { id: 'shelf', t: 'ชั้นหนังสือ', at: 'floor' }, { id: 'bed', t: 'เบาะสัตว์เลี้ยง', at: 'floor' }, { id: 'flag', t: 'ธงทีม', at: 'floor' }
  ], MOTTO_MAX = 24, MOTTO0 = 'Quality First';
  function itemOf(id) { return DESK_ITEMS.filter(function (x) { return x.id === id; })[0] || null; }
  function cleanMotto(s) { return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, MOTTO_MAX); }
  /* Rows come from other computers: only known things pass */
  function cleanDesk(o) {
    if (!o || typeof o !== 'object' || !Array.isArray(o.it)) return null;
    var seen = {}, it = [];
    o.it.slice(0, 40).forEach(function (a) {
      if (!Array.isArray(a) || typeof a[0] !== 'string' || !itemOf(a[0]) || seen[a[0]]) return; seen[a[0]] = 1;
      it.push([a[0], Math.max(0, Math.min(45, Math.floor(+a[1]) || 0)), ((Math.floor(+a[2]) || 0) % 4 + 4) % 4]);
    });
    return { ts: Math.max(0, +o.ts || 0), on: o.on === true, it: it, m: cleanMotto(o.m) };
  }
  var looks = {}; /* desk key -> { av, ts, desk }: outfits from the cloud, see "looks from the cloud" */

  var camMode = 'orbit', lightPref = 'auto', perfMode = 'hq', soundOn = true, seasonTheme = 'xmas', showMiniMap = true, activeSeatInfo = null;
  var myPref = {
    status: 'office', manual: false, day: '', roomId: '', lineNo: '', msg: '',
    x: null, z: null, customPos: false, camMode: 'orbit', light: 'auto', perf: 'hq', sound: true, season: 'xmas',
    sit: false, sitAct: '', hand: false,
    av: Object.assign({}, AV0), looks: looks /* avTs: when av was last chosen, avKey: by whom */
  };
  try {
    var saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      if (saved.status) myPref.status = (saved.status === 'avail' ? 'office' : saved.status === 'break' ? 'rest' : saved.status);
      if (saved.manual) myPref.manual = true;
      if (saved.day) myPref.day = String(saved.day);
      if (saved.roomId) myPref.roomId = String(saved.roomId);
      if (saved.lineNo) myPref.lineNo = String(saved.lineNo);
      if (saved.msg) myPref.msg = String(saved.msg).slice(0, 36);
      if (saved.camMode === 'orbit' || saved.camMode === 'third' || saved.camMode === 'first') { myPref.camMode = saved.camMode; camMode = saved.camMode; }
      if (/^(auto|morn|day|sunset|eve)$/.test(saved.light)) { myPref.light = saved.light; lightPref = saved.light; }
      if (saved.perf === 'eco' || saved.perf === 'hq') { myPref.perf = saved.perf; perfMode = saved.perf; }
      if (typeof saved.sound === 'boolean') { myPref.sound = saved.sound; soundOn = saved.sound; }
      if (saved.season === 'normal' || saved.season === 'xmas' || saved.season === 'newyear' || saved.season === 'sakura') { myPref.season = saved.season; seasonTheme = saved.season; }
      if (saved.d3 >= 5.5 && saved.d3 <= 60) myPref.d3 = +saved.d3;
      if (saved.p3 >= 0.05 && saved.p3 <= 1.35) myPref.p3 = +saved.p3;
      if (typeof saved.y3 === 'number' && isFinite(saved.y3)) myPref.y3 = saved.y3;
      if (saved.mus === false) myPref.mus = false;
      if (saved.tour) myPref.tour = 1;
      if (saved.amb === true) myPref.amb = true;
      if (/^\d{4}-\d\d-\d\d$/.test(saved.brief || '')) myPref.brief = saved.brief;
      if (saved.nxFold) myPref.nxFold = 1;
      if (saved.floor) myPref.floor = saved.floor;
      if (saved.oeeTab === 'init') myPref.oeeTab = 'init';
      if (saved.oeeLine) myPref.oeeLine = String(saved.oeeLine).slice(0, 40);
      if (saved.sit) myPref.sit = true;
      if (+saved.cup > Date.now()) myPref.cup = +saved.cup;
      if (+saved.bell > 0) myPref.bell = +saved.bell;
      if (saved.kz && typeof saved.kz === 'object') myPref.kz = saved.kz;
      if (saved.hand) myPref.hand = true;
      if (saved.av && typeof saved.av === 'object') { myPref.av = Object.assign(myPref.av, cleanAv(saved.av)); if (!(+saved.avTs > 0) && saved.av.outfit === 'shirt') myPref.av.outfit = AV0.outfit; } /* never chosen: the polo of the company */
      if (+saved.avTs > 0) myPref.avTs = +saved.avTs;
      if (saved.avKey) myPref.avKey = String(saved.avKey);
      if (saved.looks && typeof saved.looks === 'object') Object.keys(saved.looks).forEach(function (k) { var l = saved.looks[k]; if (l && l.av) looks[k] = { av: cleanAv(l.av), ts: +l.ts || 0, desk: cleanDesk(l.desk) }; });
      if (saved.deskKey) { myPref.desk = cleanDesk(saved.desk); myPref.deskKey = String(saved.deskKey); }
    }
  } catch (e) {}
  endOldManual();
  /* A status or position chosen by hand belongs to that day only; from the next day the automatic placement works again */
  function endOldManual() {
    var td = todayYmd();
    if ((myPref.manual || myPref.customPos || myPref.hand) && myPref.day !== td) {
      myPref.manual = false; myPref.customPos = false; myPref.x = null; myPref.z = null; myPref.hand = false;
      myPref.status = 'office'; myPref.roomId = ''; myPref.lineNo = ''; myPref.sit = false; myPref.sitAct = '';
      myPref.day = td; savePref();
    }
  }
  function savePref() { if (!myPref.manual || !myPref.day || myPref.day === todayYmd()) myPref.day = todayYmd(); myPref.camMode = camMode; myPref.light = lightPref; myPref.perf = perfMode; myPref.sound = soundOn; myPref.season = seasonTheme; try { localStorage.setItem(LS_KEY, JSON.stringify(myPref)); } catch (e) {} }

  /* Zero-KB Optional Web Audio API Sound FX (soft musical chimes for knock / chat / 5-min meeting reminder) */
  var audioCtx = null;
  function playSfx(kind) {
    if (!soundOn || D.hidden) return;
    try {
      if (!getAudio()) return; lastSfxAt = performance.now();
      var t0 = audioCtx.currentTime;
      function tone(freq, startOff, dur, vol, type) {
        var osc = audioCtx.createOscillator(), g = audioCtx.createGain();
        osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, t0 + startOff);
        g.gain.setValueAtTime(0.0001, t0 + startOff);
        g.gain.exponentialRampToValueAtTime(vol, t0 + startOff + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + startOff + dur);
        osc.connect(g); g.connect(audioCtx.destination);
        osc.start(t0 + startOff); osc.stop(t0 + startOff + dur + 0.02);
      }
      if (kind === 'tick') tone(1250, 0, 0.05, 0.016, 'sine');
      else if (kind === 'knock') { tone(523.25, 0, 0.14, 0.07, 'triangle'); tone(659.25, 0.11, 0.22, 0.07, 'triangle'); }
      else if (kind === 'chat') { tone(783.99, 0, 0.12, 0.045, 'sine'); }
      else if (kind === 'meet') { tone(523.25, 0, 0.16, 0.06, 'sine'); tone(659.25, 0.14, 0.16, 0.06, 'sine'); tone(783.99, 0.28, 0.30, 0.07, 'sine'); }
      else if (kind === 'alert') { tone(440, 0, 0.12, 0.05, 'triangle'); tone(554.37, 0.1, 0.18, 0.05, 'triangle'); }
      else if (kind === 'shutter') { tone(1200, 0, 0.045, 0.06, 'square'); tone(880, 0.045, 0.08, 0.04, 'triangle'); }
      else if (kind === 'bell') { [0, 0.55, 1.1].forEach(function (d) { tone(1318.5, d, 0.9, 0.06, 'sine'); tone(2637, d, 0.45, 0.022, 'sine'); tone(1975.5, d, 0.6, 0.018, 'triangle'); }); }
      else if (kind === 'pour') { tone(392, 0, 0.18, 0.03, 'sine'); tone(494, 0.12, 0.18, 0.03, 'sine'); tone(587.3, 0.24, 0.26, 0.035, 'sine'); }
      else if (kind === 'celebrate') { tone(523.25, 0, 0.12, 0.055, 'triangle'); tone(659.25, 0.09, 0.12, 0.055, 'triangle'); tone(783.99, 0.18, 0.14, 0.06, 'triangle'); tone(1046.5, 0.28, 0.32, 0.065, 'sine'); }
    } catch (e) {}
  }

  /* ---------- v278: sounds that tell something (all made in code, no sound files) ----------
     Steps follow the floor under your own avatar, buttons give a short soft tick (both with the 🔊 switch).
     Ambience = the production lines, louder when you walk closer; its own switch, off until somebody turns it on.
     Everything you hear is also on the screen, so nothing is lost with the sound off. */
  var ambOn = myPref.amb === true, amb = null, ambAt = 0, noiseBuf = null, lastSfxAt = 0, stepHalf = null, stepAt = 0;
  var STEP = {
    wood:  { type: 'bandpass', hz: 850,  q: 1.2, dur: 0.055, vol: 0.075, low: 165, lowVol: 0.045 },
    tile:  { type: 'highpass', hz: 2600, q: 0.7, dur: 0.030, vol: 0.022, low: 260, lowVol: 0.016 },
    grass: { type: 'bandpass', hz: 3200, q: 0.6, dur: 0.110, vol: 0.030, low: 0,   lowVol: 0 },
    rug:   { type: 'lowpass',  hz: 480,  q: 0.5, dur: 0.070, vol: 0.060, low: 105, lowVol: 0.030 }
  };
  function getAudio(passive) {
    var AC = W.AudioContext || W.webkitAudioContext; if (!AC) return null;
    if (!audioCtx) { if (passive) return null; var ua = navigator.userActivation; if (ua && !ua.hasBeenActive) return null; audioCtx = new AC(); } /* browsers want a click first */
    if (!passive && audioCtx.state !== 'running' && audioCtx.resume) { var p = audioCtx.resume(); if (p && p.catch) p.catch(function () {}); }
    return audioCtx;
  }
  function getNoise(ac) {
    if (noiseBuf) return noiseBuf;
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    var d = noiseBuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return noiseBuf;
  }
  function floorAt(x, z) {
    if (x >= -55 && x <= -5 && z >= -34 && z <= -2) return Math.hypot(x + 29, z + 9.5) < 8.5 ? 'rug' : 'wood';
    if (x >= 37 && x <= 55 && z >= 4 && z <= 35) return x >= 38.4 && x <= 53.6 && z >= 5 && z <= 26 ? 'wood' : 'grass';
    return 'tile';
  }
  function playStep(kind) {
    if (!soundOn || D.hidden) return;
    try {
      var ac = getAudio(); if (!ac || ac.state !== 'running') return;
      var p = STEP[kind], t = ac.currentTime, v = 0.85 + Math.random() * 0.3;
      var n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      n.buffer = getNoise(ac); f.type = p.type; f.frequency.value = p.hz * v; f.Q.value = p.q;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(p.vol * v, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + p.dur);
      n.connect(f); f.connect(g); g.connect(ac.destination); n.start(t, Math.random() * 1.8, p.dur + 0.02);
      if (p.low) {
        var o = ac.createOscillator(), og = ac.createGain();
        o.frequency.setValueAtTime(p.low * v, t); o.frequency.exponentialRampToValueAtTime(p.low * 0.6, t + 0.06);
        og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(p.lowVol, t + 0.006); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
        o.connect(og); og.connect(ac.destination); o.start(t); o.stop(t + 0.09);
      }
    } catch (e) {}
  }
  /* One step each time a leg swings through, so it matches the picture */
  function stepSound(a, now) {
    if (!a._moving) { stepHalf = null; return; }
    var h = Math.floor(a.walkPhase / Math.PI); if (h === stepHalf) return;
    if (stepHalf != null && now - stepAt > 170) { stepAt = now; playStep(floorAt(a.x, a.z)); }
    stepHalf = h;
  }
  function uiTick() { if (performance.now() - lastSfxAt > 90) playSfx('tick'); } /* not on top of a sound the button already made */

  function ambStart(ac) {
    var m = ac.createGain(); m.gain.value = 0; m.connect(ac.destination); m.gain.setTargetAtTime(1, ac.currentTime, 0.4);
    function lane() { var g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null; g.gain.value = 0; if (p) { g.connect(p); p.connect(m); } else g.connect(m); return { g: g, p: p }; }
    function filt(type, hz, q) { var f = ac.createBiquadFilter(); f.type = type; f.frequency.value = hz; f.Q.value = q; return f; }
    function loop(rate) { var n = ac.createBufferSource(); n.buffer = getNoise(ac); n.loop = true; n.playbackRate.value = rate; n.start(); src.push(n); return n; }
    function osc(type, hz) { var o = ac.createOscillator(); o.type = type; o.frequency.value = hz; o.start(); src.push(o); return o; }
    var src = [], line = lane();
    /* line: motor hum (high enough for a laptop speaker) + a gentle regular air puff */
    var hl = filt('lowpass', 430, 0.5), hg = ac.createGain(); hg.gain.value = 0.55;
    osc('sawtooth', 98).connect(hl); osc('sawtooth', 147.6).connect(hl); hl.connect(hg); hg.connect(line.g);
    var pb = filt('bandpass', 1500, 0.8), pg = ac.createGain(), pd = ac.createGain(); pg.gain.value = 0; pd.gain.value = 0.35;
    loop(1).connect(pb); pb.connect(pg); pg.connect(line.g); osc('sine', 1.1).connect(pd); pd.connect(pg.gain);
    return { m: m, src: src, line: line };
  }
  function ambStop() {
    if (!amb) return; var a = amb, t = audioCtx.currentTime; amb = null; ambAt = 0;
    a.m.gain.cancelScheduledValues(t); a.m.gain.setTargetAtTime(0, t, 0.08);
    setTimeout(function () { a.src.forEach(function (s) { try { s.stop(); } catch (e) {} s.disconnect(); }); a.m.disconnect(); }, 500);
  }
  function ambLevels(x, z) { /* 0..1: how close is the nearest line */
    var n = null, nd = 1e9;
    LINES.forEach(function (b) { var d = Math.hypot(x - b.cx, z - b.cz); if (d < nd) { nd = d; n = b; } });
    var l = Math.max(0, Math.min(1, (16 - nd) / 13)); return { line: l * l, near: n };
  }
  function stepAmb(now, me) {
    if (!ambOn) { if (amb) ambStop(); return; }
    if (now - ambAt < 200) return; ambAt = now;
    try {
      var ac = getAudio(); if (!ac || ac.state !== 'running') return;
      if (!amb) amb = ambStart(ac);
      var x = me ? me.x : camRig.tx, z = me ? me.z : camRig.tz, lv = ambLevels(x, z), t = ac.currentTime, yaw = camMode === 'orbit' ? camRig.yaw : camRig.fpYaw;
      function put(ln, vol, sx, sz) {
        ln.g.gain.setTargetAtTime(vol, t, 0.25); if (!ln.p) return;
        var dx = sx - x, dz = sz - z, d = Math.hypot(dx, dz);
        ln.p.pan.setTargetAtTime(d < 0.5 ? 0 : (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / d * 0.6 * Math.min(1, d / 5), t, 0.2);
      }
      put(amb.line, lv.line * 0.055, lv.near ? lv.near.cx : x, lv.near ? lv.near.cz : z);
    } catch (e) {}
  }
  /* ---------- v284: music that goes with the season ----------
     Old tunes that belong to everybody, played by a soft music box made in code (no sound files).
     A bar = notes "name length" (a number = octave, length in beats, - = rest) and its chord(s), shared equally over the bar. */
  var SONGS = {
    jingle: { bpm: 176, beats: 4, bars: [
      'B4 1 B4 1 B4 2|G', 'B4 1 B4 1 B4 2|G', 'B4 1 D5 1 G4 1.5 A4 .5|G', 'B4 4|G', 'C5 1 C5 1 C5 1.5 C5 .5|C', 'C5 1 B4 1 B4 1 B4 .5 B4 .5|G', 'B4 1 A4 1 A4 1 B4 1|A', 'A4 2 D5 2|D',
      'B4 1 B4 1 B4 2|G', 'B4 1 B4 1 B4 2|G', 'B4 1 D5 1 G4 1.5 A4 .5|G', 'B4 4|G', 'C5 1 C5 1 C5 1.5 C5 .5|C', 'C5 1 B4 1 B4 1 B4 .5 B4 .5|G', 'D5 1 D5 1 C5 1 A4 1|D', 'G4 4|G',
      'D4 1 B4 1 A4 1 G4 1|G', 'D4 3 D4 .5 D4 .5|G', 'D4 1 B4 1 A4 1 G4 1|G', 'E4 4|C', 'E4 1 C5 1 B4 1 A4 1|C', 'F#4 4|D', 'D5 1 D5 1 C5 1 A4 1|D', 'B4 4|G',
      'D4 1 B4 1 A4 1 G4 1|G', 'D4 4|G', 'D4 1 B4 1 A4 1 G4 1|G', 'E4 3 E4 1|C', 'E4 1 C5 1 B4 1 A4 1|C', 'D5 1 D5 1 D5 1 D5 1|D', 'E5 1 D5 1 C5 1 A4 1|D', 'G4 2 - 2|G',
      'B4 1 B4 1 B4 2|G', 'B4 1 B4 1 B4 2|G', 'B4 1 D5 1 G4 1.5 A4 .5|G', 'B4 4|G', 'C5 1 C5 1 C5 1.5 C5 .5|C', 'C5 1 B4 1 B4 1 B4 .5 B4 .5|G', 'D5 1 D5 1 C5 1 A4 1|D', 'G4 4|G'] },
    deck: { bpm: 138, beats: 4, bars: [
      'C5 1.5 Bb4 .5 A4 1 G4 1|F', 'F4 1 G4 1 A4 1 F4 1|F', 'G4 .5 A4 .5 Bb4 .5 G4 .5 A4 1.5 G4 .5|C F', 'F4 1 E4 1 F4 2|C F',
      'C5 1.5 Bb4 .5 A4 1 G4 1|F', 'F4 1 G4 1 A4 1 F4 1|F', 'G4 .5 A4 .5 Bb4 .5 G4 .5 A4 1.5 G4 .5|C F', 'F4 1 E4 1 F4 2|C F',
      'G4 1.5 A4 .5 Bb4 1 G4 1|C', 'A4 1.5 Bb4 .5 C5 1 G4 1|F C', 'A4 .5 B4 .5 C5 1 D5 .5 E5 .5 F5 1|F', 'E5 1 D5 1 C5 2|G C',
      'C5 1.5 Bb4 .5 A4 1 G4 1|F', 'F4 1 G4 1 A4 1 F4 1|F', 'D5 .5 D5 .5 D5 .5 D5 .5 C5 1.5 Bb4 .5|Bb F', 'A4 1 G4 1 F4 2|C F'] },
    wish: { bpm: 150, beats: 3, bars: [
      '- 2 D4 1|G', 'G4 1 G4 .5 A4 .5 G4 .5 F#4 .5|G', 'E4 1 E4 1 E4 1|C', 'A4 1 A4 .5 B4 .5 A4 .5 G4 .5|A', 'F#4 1 D4 1 D4 1|D', 'B4 1 B4 .5 C5 .5 B4 .5 A4 .5|G', 'G4 1 E4 1 D4 .5 D4 .5|Em', 'E4 1 A4 1 F#4 1|D', 'G4 2 D4 1|G',
      'G4 1 G4 1 G4 1|G', 'F#4 2 F#4 1|D', 'G4 1 F#4 1 E4 1|A', 'D4 2 A4 1|D', 'B4 1 A4 1 G4 1|G', 'D5 1 D4 1 D4 .5 D4 .5|G', 'E4 1 A4 1 F#4 1|D', 'G4 2 D4 1|G',
      'G4 1 G4 .5 A4 .5 G4 .5 F#4 .5|G', 'E4 1 E4 1 E4 1|C', 'A4 1 A4 .5 B4 .5 A4 .5 G4 .5|A', 'F#4 1 D4 1 D4 1|D', 'B4 1 B4 .5 C5 .5 B4 .5 A4 .5|G', 'G4 1 E4 1 D4 .5 D4 .5|Em', 'E4 1 A4 1 F#4 1|D', 'G4 3|G'] },
    silent: { bpm: 96, beats: 3, bars: [
      'G4 1.5 A4 .5 G4 1|C', 'E4 3|C', 'G4 1.5 A4 .5 G4 1|C', 'E4 3|C', 'D5 2 D5 1|G', 'B4 3|G', 'C5 2 C5 1|C', 'G4 3|C', 'A4 2 A4 1|F', 'C5 1.5 B4 .5 A4 1|F', 'G4 1.5 A4 .5 G4 1|C', 'E4 3|C',
      'A4 2 A4 1|F', 'C5 1.5 B4 .5 A4 1|F', 'G4 1.5 A4 .5 G4 1|C', 'E4 3|C', 'D5 2 D5 1|G', 'F5 1.5 D5 .5 B4 1|G', 'C5 3|C', 'E5 3|C', 'C5 1 G4 1 E4 1|C', 'G4 1.5 F4 .5 D4 1|G', 'C4 3|C'] },
    auld: { bpm: 104, beats: 4, bars: [
      '- 3 C4 1|F', 'F4 1.5 F4 .5 F4 1 A4 1|F', 'G4 1.5 F4 .5 G4 1 A4 1|C', 'F4 1.5 F4 .5 A4 1 C5 1|F', 'D5 3 D5 1|Bb', 'C5 1.5 A4 .5 A4 1 F4 1|F', 'G4 1.5 F4 .5 G4 1 A4 1|C', 'F4 1.5 D4 .5 D4 1 C4 1|Bb C', 'F4 3 D5 1|F',
      'C5 1.5 A4 .5 A4 1 F4 1|F', 'G4 1.5 F4 .5 G4 1 D5 1|C', 'C5 1.5 A4 .5 A4 1 C5 1|F', 'D5 3 D5 1|Bb', 'C5 1.5 A4 .5 A4 1 F4 1|F', 'G4 1.5 F4 .5 G4 1 A4 1|C', 'F4 1.5 D4 .5 D4 1 C4 1|Bb C', 'F4 4|F'] },
    sakura: { bpm: 84, beats: 4, bars: [
      'A4 1 A4 1 B4 2|A5', 'A4 1 A4 1 B4 2|A5', 'A4 1 B4 1 C5 1 B4 1|A5', 'A4 1 B4 .5 A4 .5 F4 2|F5', 'E4 1 C4 1 E4 1 F4 1|A5', 'E4 1 E4 .5 C4 .5 B3 2|E5', 'A4 1 B4 1 C5 1 B4 1|A5', 'A4 1 B4 .5 A4 .5 F4 2|F5',
      'E4 1 C4 1 E4 1 F4 1|A5', 'E4 1 E4 .5 C4 .5 B3 2|E5', 'A4 1 A4 1 B4 2|A5', 'A4 1 A4 1 B4 2|A5', 'E4 1 F4 1 B4 .5 A4 .5 F4 1|F5', 'E4 4|E5'] },
    campus: { bpm: 92, beats: 4, bars: [ /* our own little tune for ordinary days */
      'E4 1 G4 1 A4 2|C', 'G4 1 E4 1 D4 2|G', 'E4 1 G4 1 C5 1.5 A4 .5|Am', 'G4 4|C', 'A4 1 C5 1 D5 2|F', 'C5 1 A4 1 G4 2|C', 'E4 1 D4 1 E4 1 G4 1|Am', 'D4 4|G',
      'E4 1 G4 1 A4 2|C', 'C5 1 A4 1 G4 2|G', 'A4 1 C5 1 E5 1.5 D5 .5|Am', 'C5 4|F', 'A4 1 G4 1 E4 2|C', 'D4 1 E4 1 G4 2|G', 'E4 1 D4 1 C4 2|C', '- 4|C'] }
  };
  var SEASON_SONGS = { xmas: ['jingle', 'silent', 'deck', 'wish'], newyear: ['auld'], sakura: ['sakura'], normal: ['campus'] };
  var musOn = myPref.mus === true, mus = null, musAt = 0, musLbl = '';
  function noteHz(n) { var m = /^([A-G])([#b]?)(\d)$/.exec(n); return 440 * Math.pow(2, ({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] - 4) * 12 - 9) / 12); }
  /* A song as a list of [beat, Hz, length in beats, loudness] and its total length in beats */
  function readSong(sg) {
    if (sg.ev) return sg; var ev = [], at = 0;
    sg.bars.forEach(function (bar) {
      var h = bar.split('|'), p = h[0].split(' '), b = at, ch = h[1].split(' '), span = sg.beats / ch.length;
      for (var i = 0; i < p.length; i += 2) { if (p[i] !== '-') ev.push([b, noteHz(p[i]), +p[i + 1], 1]); b += +p[i + 1]; }
      ch.forEach(function (c, k) { /* bass, then the other notes of the chord one after the other */
        var m = /^([A-G][#b]?)(m|5)?$/.exec(c), root = noteHz(m[1] + '3'), third = Math.pow(2, (m[2] === 'm' ? 3 : m[2] === '5' ? 12 : 4) / 12), fifth = Math.pow(2, 7 / 12), t = at + k * span;
        ev.push([t, root, span, 0.6]); if (span > 1) ev.push([t + 1, root * fifth, 1, 0.3]); if (span > 2) ev.push([t + 2, root * third, 1, 0.3]); if (span > 3) ev.push([t + 3, root * fifth, 1, 0.3]);
      });
      at += sg.beats;
    });
    ev.sort(function (a, b) { return a[0] - b[0]; }); sg.ev = ev; sg.len = at; return sg;
  }
  function musNote(ac, out, t, hz, dur, vol) {
    var len = Math.min(2.6, 0.9 + dur);
    [[1, 1], [2, 0.28], [4, 0.07]].forEach(function (p) {
      var o = ac.createOscillator(), g = ac.createGain(), l = len / Math.sqrt(p[0]);
      o.frequency.value = hz * p[0]; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * p[1], t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + l);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + l + 0.02);
    });
  }
  /* Quiet while the user must not be disturbed, is in a meeting, or has all sound off */
  function musState() {
    if (!musOn || !soundOn) return 'off'; var me = meA(), st = (me && me.status) || myPref.status;
    return st === 'dnd' || st === 'focus' || st === 'meeting' || play ? 'wait' : 'on';
  }
  function musStop() {
    if (!mus) return; var m = mus, t = audioCtx.currentTime; mus = null;
    m.g.gain.cancelScheduledValues(t); m.g.gain.setTargetAtTime(0, t, 0.12); setTimeout(function () { m.g.disconnect(); }, 900);
  }
  function stepMus(now) {
    if (now - musAt < 150) return; musAt = now; var st = musState(); if (st !== musLbl) showMusLabel(st);
    if (st !== 'on' || (mus && mus.season !== seasonTheme)) { musStop(); if (st !== 'on') return; }
    try {
      var ac = getAudio(true); if (!ac || ac.state !== 'running') return; var t = ac.currentTime;
      if (!mus) { var g = ac.createGain(); g.gain.value = 1; g.connect(ac.destination); mus = { g: g, season: seasonTheme, k: 0, i: 0, t0: t + 0.6 }; }
      for (var guard = 0; guard < 60; guard++) {
        var list = SEASON_SONGS[mus.season] || SEASON_SONGS.normal, sg = readSong(SONGS[list[mus.k % list.length]]), sec = 60 / sg.bpm;
        if (mus.i >= sg.ev.length) { mus.t0 += sg.len * sec + 3.5; mus.i = 0; mus.k++; continue; } /* a short rest between two songs */
        var e = sg.ev[mus.i], at = mus.t0 + e[0] * sec; if (at > t + 0.7) break;
        if (at < t - 0.05) { mus.t0 += t + 0.05 - at; continue; } /* the page was busy: go on from here, no pile of late notes */
        musNote(ac, mus.g, Math.max(t, at), e[1], e[2] * sec, e[3] * 0.032); mus.i++;
      }
    } catch (e) {}
  }
  function musLabel(st) { return st === 'on' ? '🎵 เพลง: เปิด' : st === 'wait' ? '🎵 เพลง: พักไว้' : '🎵 เพลง: ปิด'; }
  function showMusLabel(st) {
    musLbl = st; var b = q('#viewVOffice .vo-musbtn'); if (!b) return;
    b.textContent = musLabel(st); b.classList.toggle('on', st !== 'off'); b.setAttribute('aria-pressed', String(st !== 'off'));
  }
  function showSound() { var b = q('#viewVOffice .vo-sndbtn'); if (b) { b.classList.toggle('on', soundOn); b.textContent = soundOn ? '🔊 เสียง' : '🔇 เงียบ'; } }
  function toggleMusic() {
    musOn = myPref.mus = musState() === 'off'; if (musOn && !soundOn) { soundOn = true; showSound(); }
    if (musOn) getAudio(false);
    savePref(); musAt = 0; var st = musState(); showMusLabel(st);
    showZoneBanner(st === 'on' ? '🎵 เปิดเพลงแล้ว · เพลงเปลี่ยนตามธีมที่เลือก' : st === 'wait' ? '🎵 เปิดเพลงแล้ว · จะเล่นเมื่อออกจากประชุม โฟกัส หรือห้ามกวน' : '🎵 ปิดเพลงแล้ว');
  }

  function ambLabel() { return ambOn ? '🏭 เสียงไลน์: เปิด' : '🏭 เสียงไลน์: ปิด'; }

  var sharedBoard = { items: [] }, sharedNotes = { items: [] }, sharedDesks = {};
  try {
    var sbLoc = JSON.parse(localStorage.getItem('ux_vo_board_v1') || 'null'); if (sbLoc && Array.isArray(sbLoc.items)) sharedBoard = sbLoc;
    var snLoc = JSON.parse(localStorage.getItem('ux_vo_notes_v1') || 'null'); if (snLoc && Array.isArray(snLoc.items)) sharedNotes = snLoc;
    var sdLoc = JSON.parse(localStorage.getItem('ux_vo_desks_v1') || 'null'); if (sdLoc && typeof sdLoc === 'object') sharedDesks = sdLoc;
  } catch (e) { voWarn('loadLocalShared', e); }
  function saveLocalShared() {
    try {
      localStorage.setItem('ux_vo_board_v1', JSON.stringify(sharedBoard));
      localStorage.setItem('ux_vo_notes_v1', JSON.stringify(sharedNotes));
      localStorage.setItem('ux_vo_desks_v1', JSON.stringify(sharedDesks));
    } catch (e) { voWarn('saveLocalShared', e); }
  }

  /* ---------- Supabase Live Sync ---------- */
  var liveRemote = {}, liveOk = false, lastPushAt = 0, pushTimer = 0, pollTimer = 0;
  var myLastRx = null, myLastKnock = null, seenRxTs = {}, seenKnockTs = {};
  var myChats = [], chatFeed = [], seenChatIds = {}, chatOpen = false, unreadChat = 0;
  var speechMap = {}, floatEmojis = [];

  function getDevId() {
    try { var d = localStorage.getItem('ux_dev_id'); if (d) return d; d = 'vo' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4); localStorage.setItem('ux_dev_id', d); return d; } catch (e) { return 'vo_tmp'; }
  }
  function supaCfg() { var c = W.COUNTERMEASURE_CLOUD_DEFAULTS; return (c && c.supabaseUrl && c.supabaseKey && c.tableName) ? c : null; }
  async function supaToken() {
    try {
      if (W.QEAuth && typeof W.QEAuth.getAccessToken === 'function') return await W.QEAuth.getAccessToken();
      if (W.QEAuth && typeof W.QEAuth.accessToken === 'function') return W.QEAuth.accessToken();
    } catch (e) {}
    return '';
  }
  function isViewerRole() { return !!(D.body.classList.contains('qe-ro') || D.body.classList.contains('qe84-role-viewer') || W.__QE_RO); }
  function canWriteLive() { return !isViewerRole() && navigator.onLine !== false && !!supaCfg(); }
  async function upsertPresenceKey(recordKey, payload) {
    if (!canWriteLive()) return false;
    var cfg = supaCfg(), tok = await supaToken(); if (!cfg || !tok) return false;
    var iso = new Date().toISOString();
    try {
      var res = await fetch(cfg.supabaseUrl + '/rest/v1/' + encodeURIComponent(cfg.tableName) + '?on_conflict=record_key', {
        method: 'POST', mode: 'cors', cache: 'no-store',
        headers: { 'apikey': cfg.supabaseKey, 'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify([{ record_key: recordKey, entity_type: 'AppConfig', payload: payload, record_date: null, updated_at: iso }])
      });
      if (res && res.ok) { lastSharedVer[recordKey] = iso; lastSharedMs[recordKey] = Date.parse(iso) || Date.now(); return true; }
      return false;
    } catch (e) { return false; }
  }
  /* Optimistic concurrency PATCH: updates row only if updated_at still matches prevUpdatedAt.
     Returns 'ok' (1+ row updated), 'conflict' (HTTP 2xx with [] updated), or 'err' (network/HTTP error). */
  async function patchIfMatch(recordKey, prevUpdatedAt, payload) {
    if (!canWriteLive()) return 'err';
    var cfg = supaCfg(), tok = await supaToken(); if (!cfg || !tok) return 'err';
    var iso = new Date().toISOString();
    try {
      var url = cfg.supabaseUrl + '/rest/v1/' + encodeURIComponent(cfg.tableName) +
        '?record_key=eq.' + encodeURIComponent(recordKey) +
        '&updated_at=eq.' + encodeURIComponent(prevUpdatedAt);
      var res = await fetch(url, {
        method: 'PATCH', mode: 'cors', cache: 'no-store',
        headers: { 'apikey': cfg.supabaseKey, 'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json', 'Prefer': 'return=representation' },
        body: JSON.stringify({ payload: payload, updated_at: iso })
      });
      if (!res || !res.ok) return 'err';
      var rows = await res.json();
      if (Array.isArray(rows) && rows.length > 0) {
        var ver = String((rows[0] && rows[0].updated_at) || iso);
        lastSharedVer[recordKey] = ver; lastSharedMs[recordKey] = Date.parse(ver) || Date.now();
        return 'ok';
      }
      return 'conflict';
    } catch (e) { voWarn('patchIfMatch', e); return 'err'; }
  }
  /* Desk screen images stored in private Supabase Storage bucket qe-initctl/voshare/ (avoids bloating countermeasure_audit_log!) */
  function encPath(p) { return String(p || '').split('/').map(encodeURIComponent).join('/'); }
  async function uploadDeskImgBlob(deskKey, blob) {
    if (!canWriteLive() || !blob) return '';
    var cfg = supaCfg(), tok = await supaToken(); if (!cfg || !tok) return '';
    var safeK = String(deskKey || 'u').toLowerCase().replace(/[^a-z0-9_-]+/g, '_').slice(0, 24) || 'u';
    var path = 'voshare/desk_' + safeK + '_' + Date.now() + '.jpg';
    try {
      var res = await fetch(cfg.supabaseUrl.replace(/\/$/, '') + '/storage/v1/object/' + STORAGE_BUCKET + '/' + encPath(path), {
        method: 'POST', mode: 'cors', cache: 'no-store',
        headers: { Authorization: 'Bearer ' + tok, apikey: cfg.supabaseKey, 'Content-Type': 'image/jpeg' },
        body: blob
      });
      if (!res || !res.ok) return '';
      try { deskImgCache[path] = URL.createObjectURL(blob); } catch (e) {}
      return path;
    } catch (e) { return ''; }
  }
  async function deleteDeskImgPath(path) {
    if (!isDeskImgPath(path)) return;
    if (deskImgCache[path]) { try { URL.revokeObjectURL(deskImgCache[path]); } catch (e) {} delete deskImgCache[path]; }
    if (!canWriteLive()) return;
    var cfg = supaCfg(), tok = await supaToken(); if (!cfg || !tok) return;
    try {
      await fetch(cfg.supabaseUrl.replace(/\/$/, '') + '/storage/v1/object/' + STORAGE_BUCKET + '/' + encPath(path), {
        method: 'DELETE', mode: 'cors', cache: 'no-store',
        headers: { Authorization: 'Bearer ' + tok, apikey: cfg.supabaseKey }
      });
    } catch (e) {}
  }
  function loadDeskImgUrl(imgRef, cb) {
    if (!imgRef) { cb(''); return; }
    if (PHOTO_OK.test(imgRef)) { cb(imgRef); return; }
    if (!isDeskImgPath(imgRef)) { cb(''); return; }
    if (deskImgCache[imgRef]) { cb(deskImgCache[imgRef]); return; }
    if (deskImgLoading[imgRef]) { deskImgLoading[imgRef].push(cb); return; }
    deskImgLoading[imgRef] = [cb];
    var done = function (u) { var q0 = deskImgLoading[imgRef] || []; delete deskImgLoading[imgRef]; q0.forEach(function (fn) { try { fn(u); } catch (e) {} }); };
    var cfg = supaCfg(); if (!cfg) { done(''); return; }
    supaToken().then(function (tok) {
      return fetch(cfg.supabaseUrl.replace(/\/$/, '') + '/storage/v1/object/authenticated/' + STORAGE_BUCKET + '/' + encPath(imgRef), {
        mode: 'cors', headers: { Authorization: 'Bearer ' + (tok || cfg.supabaseKey), apikey: cfg.supabaseKey }
      });
    }).then(function (r) { if (!r || !r.ok) throw new Error('img'); return r.blob(); }).then(function (b) {
      var u = URL.createObjectURL(b); deskImgCache[imgRef] = u; done(u);
    }).catch(function () { done(''); });
  }
  function dataUrlToBlob(du) {
    try {
      var parts = String(du || '').split(','), bin = atob(parts[1] || ''), arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new Blob([arr], { type: 'image/jpeg' });
    } catch (e) { return null; }
  }
  async function pushMyLive(force) {
    if (!active || !canWriteLive()) return;
    var now = Date.now();
    if (!force && now - lastPushAt < 1400) { clearTimeout(pushTimer); pushTimer = setTimeout(function () { pushMyLive(true); }, 1500); return; }
    var me = actors.filter(function (a) { return a.isMe; })[0];
    var who = currentUserNick() || (me && me.nick) || ''; if (!who) return;
    lastPushAt = now;
    var payload = {
      who: who, dev: getDevId(), ts: now, at: new Date(now).toISOString(),
      wx: me ? Number(me.tx.toFixed(1)) : -45.5, wz: me ? Number(me.tz.toFixed(1)) : -20.2,
      yaw: me ? Number((me.yaw || 0).toFixed(2)) : Math.PI,
      z: me ? me.zone : 'office', st: myPref.status,
      rm: (me && me.roomId) || myPref.roomId || '', ln: (me && me.lineNo) || myPref.lineNo || '',
      msg: myPref.msg || '', sit: myPref.sit ? 1 : 0, sitAct: myPref.sitAct || '', hand: myPref.hand ? 1 : 0, cup: myPref.cup > now ? myPref.cup : 0,
      av: me && !looks[me.deskKey] ? myAv(me.deskKey) : null, /* with a row in the cloud there is no need to send it again and again */
      rx: (myLastRx && now - myLastRx.t < 12000) ? myLastRx : null,
      nk: (myLastKnock && now - myLastKnock.t < 15000) ? myLastKnock : null,
      ch: myChats.filter(function (c) { return now - c.t < 600000; }).slice(-6)
    };
    if (await upsertPresenceKey(PRES_PFX + getDevId(), payload)) { liveOk = true; updateLiveDot(); }
  }
  function ingestChatMsg(who, txt, zLbl, ts, id, isMine) {
    if (!id || seenChatIds[id]) return; seenChatIds[id] = 1;
    chatFeed.push({ id: id, who: who, txt: txt, z: zLbl || 'Campus', t: ts || Date.now(), mine: !!isMine });
    chatFeed.sort(function (a, b) { return a.t - b.t; }); if (chatFeed.length > 40) chatFeed = chatFeed.slice(-40);
    var ac = actors.filter(function (a) { return isMine ? a.isMe : matchPerson(a, who); })[0];
    if (ac && Date.now() - (ts || Date.now()) < 15000) speechMap[ac.id] = { txt: txt, until: performance.now() + 7500 };
    if (!isMine && !chatOpen) { unreadChat++; updateChatBadge(); playSfx('chat'); }
    renderChatFeed();
  }
  /* Split Polling: lightweight presence every 5s; heavy desk images & board checked by updated_at metadata first (saves ~95% Egress!) */
  var lastSharedVer = {}, lastSharedMs = {}, pollCycle = 0;
  /* ---------- v272: notes, TV board and desk screens live in rows the core does not remove after 3 days ----------
     countermeasure-voshare:board | notes | desk_<key>. Rows under the old names are copied once.
     An item with lo:1 is only on this computer (it was removed from the cloud, or the save failed); it goes up only when somebody asks. */
  var shareBusy = 0, modalKind = '', LIST_MAX = { board: 18, notes: 12 };
  function listOf(kind) { return kind === 'board' ? sharedBoard : sharedNotes; }
  function setList(kind, st) { if (kind === 'board') sharedBoard = st; else sharedNotes = st; }
  function listKey(kind) { return kind === 'board' ? BOARD_KEY : NOTES_KEY; }
  function noLo(it) { var o = Object.assign({}, it); delete o.lo; return o; }
  function hasDesk(d) { return !!(d && (d.img || d.url || d.title)); }
  /* The cloud list wins; items that are only on this computer stay, marked */
  function takeList(kind, items, ts) {
    var st = listOf(kind), first = st.v !== 272, ids = {}; items.forEach(function (it) { if (it) ids[it.id] = 1; });
    var own = (st.items || []).filter(function (it) { return it && !ids[it.id] && (it.lo || first); }).map(function (it) { return Object.assign({}, it, { lo: 1 }); });
    setList(kind, { ts: ts || Date.now(), v: 272, items: items.filter(Boolean).map(noLo).concat(own) });
  }
  function takeDesk(k, p) {
    var prev = sharedDesks[k]; if (prev && prev.lo && (prev.ts || 0) > (p.ts || 0)) return;
    sharedDesks[k] = { title: p.title || '', url: p.url || '', img: p.img || '', by: p.by || '', ts: p.ts || Date.now() };
  }
  function repaint(kind, k) {
    saveLocalShared();
    if (kind === 'board') refreshWallTvTexture(); else if (kind === 'notes') refreshStickyBoardTexture(); else refreshDeskScreenTexture(k);
    var m = q('#viewVOffice .vo-modal'), id = kind === 'desk' ? 'desk:' + k : kind; if (!m || !m.classList.contains('open') || modalKind !== id) return;
    if (qa('form input', m).some(function (i) { return i.type === 'file' ? i.files.length : i.type !== 'radio' && i.value !== i.defaultValue; })) return; /* somebody is typing */
    if (kind === 'board') openWallTvModal(); else if (kind === 'notes') openStickyNotesModal(); else openDeskScreenModal(k);
  }
  async function copyOldRow(key, payload) {
    var cfg = supaCfg(), tok = canWriteLive() ? await supaToken() : ''; if (!cfg || !tok) return;
    try {
      await fetch(cfg.supabaseUrl + '/rest/v1/' + encodeURIComponent(cfg.tableName) + '?on_conflict=record_key', {
        method: 'POST', mode: 'cors', cache: 'no-store',
        headers: { 'apikey': cfg.supabaseKey, 'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json', 'Prefer': 'resolution=ignore-duplicates,return=minimal' },
        body: JSON.stringify([{ record_key: key, entity_type: 'AppConfig', payload: payload, record_date: null, updated_at: new Date().toISOString() }])
      });
    } catch (e) { voWarn('copyOldRow', e); }
  }
  async function syncChangedSharedKeys(cfg, tok) {
    if (shareBusy) return;
    async function get(query) {
      var r = await fetch(cfg.supabaseUrl + '/rest/v1/' + encodeURIComponent(cfg.tableName) + query, { method: 'GET', mode: 'cors', cache: 'no-store', headers: { 'apikey': cfg.supabaseKey, 'Authorization': 'Bearer ' + tok } });
      var j = r && r.ok ? await r.json() : null; return Array.isArray(j) ? j : null;
    }
    try {
      /* names and versions first; contents only for what changed */
      var rows = await get('?select=record_key,updated_at&or=(record_key.like.' + encodeURIComponent(SHARE_PFX + '*') + ',record_key.eq.' + encodeURIComponent(OLD_PFX + 'board') + ',record_key.eq.' + encodeURIComponent(OLD_PFX + 'notes') + ',record_key.like.' + encodeURIComponent(OLD_PFX + 'desk_*') + ')&limit=120');
      if (!rows || shareBusy) return;
      var src = {}; /* name -> row to use; a new row beats an old one */
      rows.forEach(function (r) {
        var k = String((r && r.record_key) || ''), isNew = k.indexOf(SHARE_PFX) === 0, n = isNew ? k.slice(SHARE_PFX.length) : k.indexOf(OLD_PFX) === 0 ? k.slice(OLD_PFX.length) : ''; if (!n) return;
        if (isNew || !src[n]) src[n] = { rk: k, ver: String(r.updated_at || ''), old: !isNew };
      });
      var want = Object.keys(src).filter(function (n) {
        var s0 = src[n], prevV = lastSharedVer[s0.rk], prevM = lastSharedMs[s0.rk] || 0, curM = Date.parse(s0.ver) || 0;
        if (prevV === s0.ver) return false;
        if (prevM && curM && Math.abs(curM - prevM) < 1500) { lastSharedVer[s0.rk] = s0.ver; return false; }
        return true;
      }), got = [];
      if (want.length) {
        got = await get('?select=record_key,payload,updated_at&record_key=in.(' + encodeURIComponent(want.map(function (n) { return '"' + src[n].rk.replace(/"/g, '') + '"'; }).join(',')) + ')');
        if (!got || shareBusy) return;
      }
      got.forEach(function (row) {
        var n = want.filter(function (x) { return src[x].rk === row.record_key; })[0], p = row.payload; if (!n || !p) return;
        lastSharedVer[row.record_key] = String(row.updated_at || '');
        if (src[n].old) copyOldRow(SHARE_PFX + n, p);
        if (n === 'board' || n === 'notes') { if (Array.isArray(p.items)) { takeList(n, p.items, p.ts); repaint(n); } }
        else if (n.indexOf('desk_') === 0) { takeDesk(n.slice(5), p); repaint('desk', n.slice(5)); }
        else if (n.indexOf('profile_') === 0) takeLook(n.slice(8), p);
        else teamIn(n, p);
      });
      dropLooks(src);
      /* not in the cloud at all: this computer has the only copy */
      ['board', 'notes'].forEach(function (n) { var st = listOf(n); if (!src[n] && (st.items || []).some(function (it) { return it && !it.lo; })) { st.items.forEach(function (it) { it.lo = 1; }); st.v = 272; repaint(n); } });
      Object.keys(sharedDesks).forEach(function (k) { if (!src['desk_' + k] && hasDesk(sharedDesks[k]) && !sharedDesks[k].lo) { sharedDesks[k].lo = 1; repaint('desk', k); } });
    } catch (e) { voWarn('syncChangedSharedKeys', e); }
  }
  /* Changes the newest cloud list with optimistic concurrency (PATCH if updated_at matches, 1 retry on conflict) */
  async function editList(kind, fn) {
    shareBusy++;
    try {
      if (!canWriteLive()) return false;
      var key = listKey(kind);
      for (var attempt = 0; attempt < 2; attempt++) {
        var rows = await ackGet('record_key=in.(' + encodeURIComponent('"' + key + '","' + OLD_PFX + kind + '"') + ')'); if (!rows) return false;
        var curRow = rows.filter(function (r) { return r && r.record_key === key; })[0];
        var row = curRow || rows[0], base = row && row.payload && Array.isArray(row.payload.items) ? row.payload.items : [];
        var items = fn(base.filter(Boolean).map(noLo)).slice(0, LIST_MAX[kind]), ts = Date.now();
        var nextPayload = { kind: kind, ts: ts, items: items };
        var prevVer = curRow && curRow.updated_at ? String(curRow.updated_at) : '';
        if (prevVer) {
          var st = await patchIfMatch(key, prevVer, nextPayload);
          if (st === 'ok') { takeList(kind, items, ts); return true; }
          if (st === 'conflict') { voWarn('editList:conflict', key + ' attempt ' + (attempt + 1)); continue; }
          return false;
        }
        if (await upsertPresenceKey(key, nextPayload)) { takeList(kind, items, ts); return true; }
        return false;
      }
      return false;
    } finally { shareBusy--; }
  }
  function shareFail() { say('⚠️ ส่งขึ้น Cloud ไม่สำเร็จ ตรวจการล็อกอินหรืออินเทอร์เน็ต'); }
  async function addItem(kind, it) {
    if (isViewerRole()) return;
    var st = listOf(kind); st.items = [Object.assign({ lo: 1 }, it)].concat(st.items || []); repaint(kind); /* shown at once, marked until it is saved */
    if (await editList(kind, function (a) { return [it].concat(a); })) { if (kind === 'notes') earn('note', it.id); } else say('⚠️ ส่งขึ้น Cloud ไม่สำเร็จ เก็บไว้เฉพาะเครื่องนี้ก่อน');
    repaint(kind);
  }
  async function changeItem(kind, id, fn) { /* fn returns the changed item, or null to delete it */
    if (isViewerRole()) return;
    var st = listOf(kind), before = st.items || [], it = before.filter(function (x) { return x.id === id; })[0]; if (!it) return;
    var apply = function (a) { return a.map(function (x) { return x.id === id ? fn(Object.assign({}, x)) : x; }).filter(Boolean); };
    st.items = apply(before); repaint(kind);
    if (it.lo) return;
    if (!await editList(kind, apply)) { listOf(kind).items = before; shareFail(); }
    repaint(kind);
  }
  async function pushSharedDesk(key, dataObj) {
    if (isViewerRole()) return false;
    var prev = sharedDesks[key]; sharedDesks[key] = Object.assign({}, dataObj); shareBusy++;
    var ok = false; repaint('desk', key);
    try { ok = await upsertPresenceKey(DESK_PFX + key, Object.assign({ kind: 'desk', key: key, ts: Date.now() }, dataObj)); } finally { shareBusy--; }
    if (!ok) { if (hasDesk(dataObj)) sharedDesks[key].lo = 1; else if (prev) sharedDesks[key] = prev; }
    repaint('desk', key); return ok;
  }
  /* "Send to the cloud" for what is only on this computer */
  async function shareUp(what, btn) {
    if (btn) { btn.disabled = true; btn.textContent = 'กำลังส่ง…'; }
    var ok, k;
    if (what.indexOf('desk:') === 0) {
      k = what.slice(5); var d = sharedDesks[k]; if (!d) return;
      var imgVal = d.img || '';
      if (PHOTO_OK.test(imgVal)) {
        var upPath = await uploadDeskImgBlob(k, dataUrlToBlob(imgVal));
        if (upPath) imgVal = upPath;
      }
      ok = await pushSharedDesk(k, { title: d.title, url: d.url, img: imgVal, by: d.by, ts: Date.now() });
    } else {
      var own = (listOf(what).items || []).filter(function (it) { return it.lo; }).map(noLo);
      ok = await editList(what, function (a) { return a.concat(own.filter(function (o) { return !a.some(function (x) { return x.id === o.id; }); })); });
      repaint(what);
    }
    if (!ok) { shareFail(); if (btn) { btn.disabled = false; btn.textContent = '☁️ ส่งขึ้น Cloud'; } return; }
    var left = k ? 0 : (listOf(what).items || []).filter(function (it) { return it.lo; }).length;
    say(left ? '☁️ ส่งแล้ว แต่บอร์ดเต็ม เหลือเฉพาะเครื่องนี้ ' + left + ' รายการ' : '☁️ ส่งขึ้น Cloud แล้ว ทีมเห็นเหมือนกัน');
  }
  function loHtml(what, n) {
    return n ? '<div class="vo-lo"><p>💻 <b>' + (what.indexOf('desk:') === 0 ? 'สิ่งที่แชร์นี้' : n + ' รายการ') + 'อยู่เฉพาะเครื่องนี้</b> คนอื่นยังไม่เห็น</p>' + (isViewerRole() ? '' : '<button type="button" class="btn-g" data-share-up="' + esc(what) + '">☁️ ส่งขึ้น Cloud</button>') + '</div>' : '';
  }
  function loCount(kind) { return (listOf(kind).items || []).filter(function (it) { return it.lo; }).length; }
  async function pollRemoteLive() {
    if (!active || D.hidden || navigator.onLine === false) return;
    var cfg = supaCfg(), tok = await supaToken(); if (!cfg || !tok) return;
    try {
      var url = cfg.supabaseUrl + '/rest/v1/' + encodeURIComponent(cfg.tableName) +
        '?select=record_key,payload,updated_at&record_key=like.' + encodeURIComponent(PRES_PFX + '*') +
        '&record_key=not.like.' + encodeURIComponent(OLD_PFX + 'desk_*') +
        '&record_key=neq.' + encodeURIComponent(OLD_PFX + 'board') +
        '&record_key=neq.' + encodeURIComponent(OLD_PFX + 'notes') + '&order=updated_at.desc&limit=25';
      var res = await fetch(url, { method: 'GET', mode: 'cors', cache: 'no-store', headers: { 'apikey': cfg.supabaseKey, 'Authorization': 'Bearer ' + tok } });
      if (!res || !res.ok) return;
      var rows = await res.json(); liveOk = true; updateLiveDot();
      var myDev = getDevId(), myNick = norm(currentUserNick()), now = Date.now(), nextMap = {};
      (Array.isArray(rows) ? rows : []).forEach(function (row) {
        var rk = row && row.record_key, p = row && row.payload; if (!rk || !p) return;
        if (!p.who || p.off || p.dev === myDev) return;
        var ts = Number(p.ts) || Date.parse(row.updated_at || '') || 0; if (now - ts > 95000) return;
        var nk = norm(p.who); if (!nextMap[nk] || ts > nextMap[nk].ts) nextMap[nk] = Object.assign({}, p, { ts: ts });
      });
      liveRemote = nextMap;
      Object.keys(liveRemote).forEach(function (nk) {
        var p = liveRemote[nk];
        if (p.rx && p.rx.e && p.rx.t && !seenRxTs[nk + ':' + p.rx.t] && now - p.rx.t < 10000) { seenRxTs[nk + ':' + p.rx.t] = 1; var ac = actors.filter(function (a) { return matchPerson(a, p.who); })[0]; if (ac) spawnFloatEmoji(ac.id, p.rx.e); if (p.rx.e === '🔔') ringFx(p.who); }
        if (p.nk && p.nk.v !== 2 && p.nk.to && p.nk.t && !seenKnockTs[nk + ':' + p.nk.t] && now - p.nk.t < 14000) { seenKnockTs[nk + ':' + p.nk.t] = 1; if (myNick && (norm(p.nk.to) === myNick || myNick.indexOf(norm(p.nk.to)) >= 0) && myPref.status !== 'dnd') showKnockToast(p.who); }
        if (Array.isArray(p.ch)) p.ch.forEach(function (cm) { if (cm && cm.id && cm.txt) ingestChatMsg(p.who, cm.txt, cm.z, cm.t, cm.id, false); });
      });
      if (pollCycle++ % 3 === 0) { syncChangedSharedKeys(cfg, tok); pollAcks(); flushKz(); }
      syncWorld(false);
    } catch (e) { voWarn('pollRemoteLive', e); }
  }
  function startLiveLoops() {
    clearInterval(pollTimer); pollCycle = 0; pushMyLive(true); pollRemoteLive();
    pollTimer = setInterval(function () { if (!active || D.hidden) return; pollRemoteLive(); if (Date.now() - lastPushAt > 24000) pushMyLive(true); }, 5000);
  }
  function stopLiveLoops() { clearInterval(pollTimer); clearTimeout(pushTimer); }
  W.addEventListener('pagehide', function () {
    if (!active || !canWriteLive()) return;
    try {
      var cfg = supaCfg(), tok = W.QEAuth && typeof W.QEAuth.accessToken === 'function' ? W.QEAuth.accessToken() : ''; if (!cfg || !tok) return;
      var iso = new Date().toISOString();
      fetch(cfg.supabaseUrl + '/rest/v1/' + encodeURIComponent(cfg.tableName) + '?on_conflict=record_key', {
        method: 'POST', keepalive: true, mode: 'cors',
        headers: { 'apikey': cfg.supabaseKey, 'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify([{ record_key: PRES_PFX + getDevId(), entity_type: 'AppConfig', payload: { who: currentUserNick(), dev: getDevId(), off: 1, at: iso }, record_date: null, updated_at: iso }])
      });
    } catch (e) { voWarn('pagehideOffline', e); }
  });

  function sendReaction(emoji) { var me = actors.filter(function (a) { return a.isMe; })[0]; if (me) spawnFloatEmoji(me.id, emoji); myLastRx = { e: emoji, t: Date.now() }; pushMyLive(true); }
  function sendKnock(targetNick) {
    var target = actors.filter(function (a) { return matchPerson(a, targetNick); })[0];
    if (target && target.halo === 'dnd') { if (typeof W.toast === 'function') W.toast('⛔ ' + target.nick + ' เปิดโหมดห้ามรบกวน (DND) อยู่ครับ'); return; }
    var me = actors.filter(function (a) { return a.isMe; })[0]; if (me) spawnFloatEmoji(me.id, '👋');
    var nf = W.QEVNotify; if (isViewerRole()) { say('โหมดดูอย่างเดียว เคาะโต๊ะไม่ได้'); return; }
    myLastKnock = { to: targetNick, t: Date.now(), v: nf ? 2 : 1 }; myLastRx = { e: '👋', t: Date.now() }; pushMyLive(true);
    if (!nf) { say('👋 เคาะโต๊ะ ' + targetNick + ' แล้ว'); return; }
    nf.knock(targetNick).then(function (r) { say(r === 'ok' ? '👋 เคาะโต๊ะ ' + targetNick + ' แล้ว จะแจ้งเมื่อขึ้นหน้าจอของอีกฝ่าย' : '⚠️ เคาะโต๊ะไม่สำเร็จ ตรวจการล็อกอินหรืออินเทอร์เน็ต'); });
  }
  function showKnockToast(fromWho) {
    var box = q('#viewVOffice .vo-knock-box'); if (!box) return;
    playSfx('knock');
    var el = D.createElement('div'); el.className = 'vo-knock';
    el.innerHTML = '<span>👋 <b>' + esc(fromWho) + '</b> เคาะโต๊ะทักทายคุณ!</span><button type="button" class="vo-kbtn">โบกมือกลับ 👋</button>';
    el.querySelector('.vo-kbtn').addEventListener('click', function () { sendKnock(fromWho); el.remove(); });
    box.appendChild(el); setTimeout(function () { if (el.parentNode) el.remove(); }, 9000);
  }
  function updateLiveDot() {
    var el = q('#viewVOffice .vo-live'); if (!el) return;
    el.classList.toggle('on', liveOk);
    el.title = liveOk ? ('Live Tracking ออนไลน์ข้ามเบราว์เซอร์ทำงานอยู่ (' + (Object.keys(liveRemote).length + 1) + ' เครื่อง)') : 'โหมดเครื่องนี้ (รอเชื่อมต่อ Cloud)';
  }
  function sendCampusChat(txt) {
    var clean = String(txt || '').trim().slice(0, 120); if (!clean) return;
    var me = actors.filter(function (a) { return a.isMe; })[0], who = currentUserNick() || (me && me.nick) || 'Me';
    var msg = { id: getDevId() + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5), txt: clean, z: me ? currentLocShort(me) : 'Office', t: Date.now() };
    myChats.push(msg); if (myChats.length > 10) myChats = myChats.slice(-10);
    ingestChatMsg(who, msg.txt, msg.z, msg.t, msg.id, true); pushMyLive(true);
  }
  function currentLocShort(a) {
    if (a.roomId) { var r = ROOM_DEFS.filter(function (x) { return x.id === a.roomId; })[0]; return r ? r.short : 'ประชุม'; }
    if (a.lineNo) return a.lineNo;
    return a.zone === 'gemba' ? 'Gemba' : a.zone === 'qc' ? 'QC ABS' : a.zone === 'rest' ? 'โรงอาหาร' : a.zone === 'meeting' ? (a.roomId ? 'ห้องประชุม' : 'Co-working') : 'Office';
  }

  /* ---------- Read-Only App Data Readers ---------- */
  function photoSrc(key) {
    try { var v = localStorage.getItem(PFX + String(key).toLowerCase().replace(/[^a-z0-9_-]+/g, '_')); return typeof v === 'string' && v.length < 130000 && PHOTO_OK.test(v) ? v : ''; } catch (e) { return ''; }
  }
  function currentUserNick() {
    try { var c = W.SPDB && W.SPDB.collab; if (c && c.who) { var w = c.who(); if (w) return (W.QEPeople && W.QEPeople.display ? W.QEPeople.display(w) : w); } } catch (e) {}
    try { var m = localStorage.getItem('ux_me'); if (m) return m; } catch (e) {}
    var sb = q('#qe105Sb .qe105-ac b'); return sb ? (sb.textContent || '').trim() : '';
  }
  function hashStr(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return Math.abs(h); }
  function charAppearance(nick, color, customAv) {
    var nk = norm(nick), h = hashStr(nk || 'qe'), qp = findQePerson(nick);
    var isFem = qp && qp.gender ? /^f/i.test(qp.gender) : /natcha|earn|ณัฐชา|ชลกานต์|จูน|ปุ้ย|แนน|ฝ้าย|แพรว|น้ำ|เมย์|ตาล/i.test(nk);
    var hairs = ['#1e293b', '#3b2416', '#292524', '#451a03', '#1f2937'];
    var skins = ['#fde6d2', '#f9d8be', '#f5cca9', '#fbe0ca'];
    var base = {
      shirt: color || '#4f46e5', hairCol: hairs[h % hairs.length], skin: skins[(h >> 3) % skins.length],
      hairStyle: isFem ? (h % 2 === 0 ? 'bob' : 'pony') : (h % 3 === 0 ? 'part' : h % 3 === 1 ? 'spiky' : 'neat'),
      glasses: (h % 5 === 0), hat: 'none', prop: 'auto', deskStyle: 'minimal', outfit: 'polo', pants: '', pants0: COMPANY_PANTS[(h >> 5) % 4], buddy: 'none', isFem: isFem
    };
    if (customAv && typeof customAv === 'object') {
      customAv = cleanAv(customAv);
      if (customAv.shirt) base.shirt = customAv.shirt;
      if (customAv.hairCol) base.hairCol = customAv.hairCol;
      if (customAv.hairStyle) base.hairStyle = customAv.hairStyle;
      if (typeof customAv.glasses === 'boolean') base.glasses = customAv.glasses;
      if (customAv.hat) base.hat = customAv.hat;
      if (customAv.prop) base.prop = customAv.prop;
      if (customAv.deskStyle) base.deskStyle = customAv.deskStyle;
      if (customAv.outfit) base.outfit = customAv.outfit;
      if (customAv.pants) base.pants = customAv.pants;
      if (customAv.buddy) base.buddy = customAv.buddy;
    }
    return base;
  }
  function isLeaderPerson(p) {
    var qp = findQePerson((p && (p.mail || p.nick || p.name)) || '');
    if (qp && (qp.isLeader != null || qp.role)) return qp.isLeader === true || qp.role === 'admin';
    return /benz|บุลากร/i.test(((p && p.nick) || '') + ' ' + ((p && p.name) || ''));
  }
  function deskKeyFor(p) { return norm(p.nick || p.id).replace(/[^a-z0-9ก-๙_-]+/g, '_') || 'member'; }

  function loadPeople() {
    var list = [], seen = {}, PALETTE = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4', '#ef4444'];
    function add(p) { var nk = norm(p.nick || p.short || p.name); if (!nk || seen[nk] || nk === 'qe all' || nk === 'guest') return; seen[nk] = true; p.isLeader = isLeaderPerson(p); p.deskKey = deskKeyFor(p); p.look = charAppearance(p.nick, p.color, null); list.push(p); }
    try {
      var mj = JSON.parse(localStorage.getItem('qe_mainjobs_data_v2') || 'null');
      var org = mj && (mj.org || (mj.data && mj.data.org));
      if (org && Array.isArray(org.members)) {
        org.members.forEach(function (m, idx) {
          var nick = m.nick || m.short || m.name || ('Member ' + (idx + 1));
          add({ id: m.id || ('m' + idx), key: 'm:' + (m.id || idx), nick: nick, name: m.name || nick, mail: m.mail || '', color: m.color || PALETTE[idx % PALETTE.length], photo: photoSrc('m:' + (m.id || idx)) });
        });
      }
      if (org && org.chart && org.chart.sect && (org.chart.sect.rep || org.chart.sect.name)) {
        var s = org.chart.sect, nm = s.rep || s.name, mNick = /\(([^)]+)\)\s*$/.exec(nm);
        add({ id: 'sect', key: 'sect', nick: mNick ? mNick[1].trim() : nm, name: nm, mail: s.mail || '', color: '#0ea5e9', photo: photoSrc('sect') });
      }
    } catch (e) { voWarn('loadPeople', e); }
    if (!list.length) {
      var qpList = qePeopleList().filter(function (x) { return x && x.nickname && !/^(viewer|guest)$/i.test(x.role || ''); });
      if (qpList.length) qpList.forEach(function (x, idx) { add({ id: 'q' + idx, key: 'q' + idx, nick: x.nickname, name: x.fullName || x.name || x.nickname, mail: x.email || '', color: PALETTE[idx % PALETTE.length], photo: '' }); });
      else ['Benz', 'Earn', 'Mana', 'Natcha'].forEach(function (n, idx) { add({ id: 'd' + idx, key: 'd' + idx, nick: n, name: n, mail: '', color: PALETTE[idx], photo: '' }); });
    }
    list.sort(function (a, b) { return (b.isLeader ? 1 : 0) - (a.isLeader ? 1 : 0); });
    return list;
  }
  function matchPerson(person, label) {
    if (!label) return false;
    var a = norm(label); if (!a) return false;
    var disp = (W.QEPeople && W.QEPeople.display) ? norm(W.QEPeople.display(label)) : '';
    var cands = [norm(person.nick), norm(person.name), norm((person.mail || '').split('@')[0]), norm(person.id)];
    var firstWord = a.split(' ')[0], aliasA = TH_ALIAS[firstWord] || TH_ALIAS[a] || '';
    for (var i = 0; i < cands.length; i++) {
      var c = cands[i]; if (!c) continue;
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
      if (Array.isArray(arr)) arr.forEach(function (o) {
        var who = (o && (o.who || o.name || o.email)) || '', disp = (W.QEPeople && W.QEPeople.display) ? W.QEPeople.display(who) : who;
        people.forEach(function (p) { if (matchPerson(p, who) || matchPerson(p, disp)) map[p.id] = { tab: o.tab || 'ออนไลน์', mine: !!o.mine }; });
      });
    } catch (e) {}
    return map;
  }
  function parseHm(s) { var m = /(\d{1,2})[:.](\d{2})/.exec(String(s || '')); return m ? (+m[1] * 60 + +m[2]) : -1; }
  function shortLoc(s, maxLen) {
    var t = String(s || '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s*&\s*MS\.?\s*Teams?/ig, '').replace(/\s+/g, ' ').trim();
    if (!t) t = String(s || '').trim();
    return t.length > (maxLen || 20) ? (t.slice(0, (maxLen || 20) - 1) + '…') : t;
  }
  function matchMeetingTarget(roomStr) {
    var rs = String(roomStr || '').trim();
    if (!rs) return { kind: 'teams', zone: 'office', roomId: '', lineNo: '', badge: '📹 ประชุม MS Teams' };
    /* 1) Numbered SA-Meeting Rooms 1..12 (checked before MS Teams so "MS-Team & Room 8" enters Room 8!) */
    var rmNum = /(?:sa[-\s]*)?(?:meeting\s*)?room\s*0?(1[0-2]|[1-9])\b/i.exec(rs);
    if (rmNum) { var rid = 'mr' + (+rmNum[1]); return { kind: 'room', zone: 'meeting', roomId: rid, lineNo: '', badge: '🗓️ Room ' + (+rmNum[1]) }; }
    /* 2) SA-PL HALL */
    if (/pl\s*-?\s*hall/i.test(rs)) return { kind: 'room', zone: 'meeting', roomId: 'plh', lineNo: '', badge: '🗓️ SA-PL HALL' };
    /* 3) Co-working room (ห้องถ่ายเอกสารเก่า) */
    if (/co-?work|ถ่ายเอกสาร|copy/i.test(rs)) return { kind: 'room', zone: 'meeting', roomId: 'cowk', lineNo: '', badge: '🗓️ Co-working' };
    /* 4) Gemba Line AS-xxx (checked BEFORE ABS Rest zone so "ห้องพักเบรค & AS187" / "ABS zone & AS142" goes to the line!) */
    var lnM = /\bAS[-\s]*0*(\d{2,4})\b/i.exec(rs);
    if (lnM) {
      var lcode = 'AS-' + lnM[1];
      var exactBay = LINES.filter(function (b) { return normLineCode(b.no) === normLineCode(lcode); })[0];
      var finalNo = exactBay ? exactBay.no : lcode;
      return { kind: 'gemba', zone: 'gemba', roomId: '', lineNo: finalNo, badge: '🏭 หน้าไลน์ ' + finalNo };
    }
    /* 5) Canteen */
    if (/canteen|โรงอาหาร/i.test(rs)) return { kind: 'rest', zone: 'rest', roomId: '', lineNo: '', badge: '🍽️ ' + shortLoc(rs, 18) };
    /* 6) Offsite / Supplier / Restaurant */
    if (/ร้านอาหาร|อีสานเด้อ|ypc|precision|co\.,?\s*ltd|province|ซอย|โรงแรม|hotel|supplier|customer|นอกสถานที่|ข้างนอก/i.test(rs)) {
      return { kind: 'rest', zone: 'rest', roomId: '', lineNo: '', badge: '🚗 นอกสถานที่ · ' + shortLoc(rs, 15) };
    }
    /* 7) ABS Rest zone & Asakai */
    if (/\babs\b|asakai|rest\s*(?:zone|area)|break\s*(?:zone|room)|brake\s*room|ห้องพักเบรค/i.test(rs)) {
      return { kind: 'room', zone: 'meeting', roomId: 'absz', lineNo: '', badge: '🗓️ ABS Rest zone' };
    }
    /* 8) Online-only (MS Teams / Microsoft Virtual Event / SA-Monthly Schedule & MS. Team / countermeasure_records) */
    var strippedOnline = rs.replace(/(?:sa-?monthly\s*schedule|ms\.?\s*teams?|microsoft\s*teams?|teams?|online|zoom|โฮสต์เสมือน[^\n]*|countermeasure_records)/ig, '').replace(/[&/,+\-().\s]+/g, '');
    if (!strippedOnline) return { kind: 'teams', zone: 'office', roomId: '', lineNo: '', badge: '📹 ประชุม MS Teams' };
    /* 9) Other physical rooms (PSD Room, DMM Room, SA-VISITOR CENTER, Big rack Zone, หน้าเสาธง Office 1, etc.) -> 16th room "อื่นๆ" */
    return { kind: 'room', zone: 'meeting', roomId: 'other', lineNo: '', badge: '🗓️ ' + shortLoc(rs, 20) };
  }
  function loadMeetingsToday(people) {
    var byPerson = {}, byRoom = {}, liveRooms = {}, allToday = [], now = nowMin(), cfgPeople = [];
    try { var cfg = JSON.parse(localStorage.getItem('qe_mtg_cfg') || 'null'); if (cfg && Array.isArray(cfg.people)) cfgPeople = cfg.people; } catch (e) {}
    var idToNames = {};
    cfgPeople.forEach(function (cp) { if (cp && cp.id) idToNames[String(cp.id).toLowerCase()] = [cp.id, cp.name, cp.mail].concat(Array.isArray(cp.alias) ? cp.alias : []).filter(Boolean); });
    function resolveWho(arr) { var out = []; (arr || []).forEach(function (tok) { var s = String(tok || '').trim(); if (!s) return; out.push(s); var m = idToNames[s.toLowerCase()]; if (m) out = out.concat(m); }); return out; }
    try {
      var raw = localStorage.getItem('qe_mtg_d_' + todayYmd()), arr = raw ? JSON.parse(raw) : [];
      if (Array.isArray(arr)) {
        var dedup = {};
        arr.forEach(function (m) {
          if (!m || typeof m !== 'object') return;
          var sStr = String(m.s || m.start || ''), eStr = String(m.e || m.end || ''), title = String(m.t || m.title || 'ประชุม'), roomRaw = String(m.room || m.loc || '');
          var key = sStr + '|' + eStr + '|' + title + '|' + roomRaw; if (dedup[key]) return; dedup[key] = true;
          var s = parseHm(sStr), e = parseHm(eStr); if (s >= 0 && (e < 0 || e <= s)) e = s + 60;
          var isNow = s >= 0 && now >= s && now <= e, leftMin = isNow ? Math.max(1, e - now) : 0;
          var tgt = matchMeetingTarget(roomRaw);
          var whoT = resolveWho(Array.isArray(m.who) ? m.who : (m.who ? [m.who] : [])), invT = resolveWho(Array.isArray(m.inv) ? m.inv : []);
          var isAll = whoT.some(function (x) { return /^all$/i.test(x); });
          var info = {
            title: title, time: (sStr && eStr) ? (sStr + '–' + eStr) : sStr, s: s, e: e, isNow: isNow, leftMin: leftMin,
            roomRaw: roomRaw || 'MS Teams', kind: tgt.kind, zone: tgt.zone, roomId: tgt.roomId, lineNo: tgt.lineNo, badge: tgt.badge, attendees: []
          };
          people.forEach(function (p) { if (isAll || whoT.some(function (x) { return matchPerson(p, x); }) || invT.some(function (x) { return matchPerson(p, x); })) { info.attendees.push(p.nick); (byPerson[p.id] = byPerson[p.id] || []).push(info); } });
          allToday.push(info);
          if (tgt.roomId) {
            (byRoom[tgt.roomId] = byRoom[tgt.roomId] || []).push(info);
            if (isNow && !liveRooms[tgt.roomId]) liveRooms[tgt.roomId] = info;
          }
        });
      }
    } catch (e) {}
    return { byPerson: byPerson, byRoom: byRoom, liveRooms: liveRooms, allToday: allToday };
  }
  function loadLeaveToday(people) {
    var map = {};
    try {
      var ms = JSON.parse(localStorage.getItem('qe_missions_v1') || 'null'), d = new Date(), yr = String(d.getFullYear()), mo = String(d.getMonth() + 1), day = String(d.getDate());
      var lv = ms && ms.years && ms.years[yr] && ms.years[yr].lv, cells = lv && lv.months && lv.months[mo] && lv.months[mo].c;
      var LBL = { L: '🌴 ลาพักร้อน', T: '🎓 อบรม/ข้างนอก', H: '🌴 หยุดชดเชย (H)', P: '🕒 ลาไม่เต็มวัน' };
      if (lv && Array.isArray(lv.people) && cells) {
        lv.people.forEach(function (lp) {
          var v = cells[lp.id + ':' + day]; if (!v || !v.k) return;
          if (v.k === 'L' || v.k === 'T' || v.k === 'H' || v.k === 'P') {
            var lbl = LBL[v.k] || '🌴 ไม่อยู่';
            if (v.k === 'P' && Array.isArray(v.p) && v.p.length) lbl = '🌴 ' + v.p.map(function (x) { return (x.k === 'L' ? 'ลา ' : 'อบรม ') + x.h + ' ชม.'; }).join('+');
            people.forEach(function (p) { if (matchPerson(p, lp.name) || matchPerson(p, lp.nick) || matchPerson(p, lp.short)) map[p.id] = lbl; });
          }
        });
      }
    } catch (e) {}
    return map;
  }
  function loadTasksByPerson(people) {
    var map = {}, allOpen = [], total = 0;
    people.forEach(function (p) { map[p.id] = { open: 0, late: 0, items: [] }; });
    try {
      var list = typeof data !== 'undefined' && Array.isArray(data) ? data : (Array.isArray(W.data) ? W.data : []), td = todayYmd();
      list.forEach(function (it) {
        if (!it || it.qpk) return; /* Q-Patrol rows are counted from the plan itself */
        total++;
        if (W.QEData && W.QEData.isDone ? W.QEData.isDone(it) : it.status === 'Done') return;
        var due = W.QEData && W.QEData.currentDue ? (W.QEData.currentDue(it) || '') : (it.due || ''), late = !!(due && due < td);
        var rec = { issue: it.issue || it.cm || '(ไม่ระบุ)', owner: it.owner || '-', due: due, late: late, codes: lineCodesIn([it.issue, it.cm, it.model, it.line].join(' ')) };
        allOpen.push(rec);
        people.forEach(function (p) { if (matchPerson(p, it.owner)) { map[p.id].open++; if (late) map[p.id].late++; map[p.id].items.push(rec); } });
      });
    } catch (e) {}
    allOpen.sort(function (a, b) { return (b.late ? 1 : 0) - (a.late ? 1 : 0) || String(a.due || '9999').localeCompare(String(b.due || '9999')); });
    map._allOpen = allOpen; map._total = total;
    return map;
  }
  function loadInitCtlAll() {
    try {
      var ic = JSON.parse(localStorage.getItem('qe_initctl_v1') || 'null');
      if (!ic || !Array.isArray(ic.lines)) return [];
      return ic.lines.map(function (ln) {
        var days = (ic.days && ic.days[ln.id]) || {}, dKeys = Object.keys(days).sort();
        var recent = dKeys.slice(-10).map(function (k) {
          var v = days[k] || {}, out = Number(v.out) || 0, ng = Number(v.ng) || 0;
          /* Note: Initial Control uses ng / out * 100 (total output), whereas MFG live uses ng / (fg + ng) * 100. */
          var hasNg = v.ng != null && v.ng !== '', pctNg = (out > 0 && hasNg) ? Number(((ng / out) * 100).toFixed(2)) : (v.ngPct != null ? Number(v.ngPct) : null);
          return { date: k, oee: v.oee != null ? Number(v.oee) : null, out: out, ng: ng, pctNg: pctNg };
        });
        var withOee = recent.filter(function (r) { return r.oee != null; });
        var latest = withOee.length ? withOee[withOee.length - 1] : (recent.length ? recent[recent.length - 1] : null);
        var issues = (ic.issues && ic.issues[ln.id]) || [];
        return { line: ln, recent: recent, latest: latest, openIssues: issues.filter(function (x) { return x && !(Array.isArray(x.actions) && x.actions.length ? x.actions.every(function (a) { return a.done; }) : x.done); }), totalIssues: issues.length };
      });
    } catch (e) { return []; }
  }
  function normLineCode(s) {
    var m = /AS[-\s]*0*(\d{2,4})/i.exec(String(s || ''));
    return m ? ('AS' + m[1]) : String(s || '').replace(/[^a-z0-9]/gi, '').toUpperCase();
  }
  /* Every line number in a text: "AS0219 to AS0187" gives both, "AS285/286/288" gives all three */
  function lineCodesIn(s) {
    var out = {}, re = /(?:^|[^A-Za-z])AS[-\s]*0*(\d{2,4})(?!\d)((?:\s*[\/&]\s*0*\d{3}(?![\d\/]*\d{4})(?!\d))*)/gi, m, t = String(s || '');
    while ((m = re.exec(t))) { out['AS' + m[1]] = 1; (m[2].match(/\d+/g) || []).forEach(function (d) { out['AS' + d.replace(/^0+/, '')] = 1; }); }
    return out;
  }
  function dayGap(ymd) { var a = new Date(ymd + 'T00:00:00'), b = new Date(todayYmd() + 'T00:00:00'); return isFinite(a) ? Math.round((b - a) / 864e5) : 999; }
  function loadInitCtlForLine(lineNo) {
    var all = loadInitCtlAll(), k = normLineCode(lineNo);
    for (var i = 0; i < all.length; i++) {
      var lk = normLineCode((all[i].line && (all[i].line.name || all[i].line.id)) || '');
      if (lk && k && (lk === k || lk.indexOf(k) >= 0 || k.indexOf(lk) >= 0)) return all[i];
    }
    return null;
  }

  /* Live QE Digital Twin: Aggregate Initial Control + Q-Patrol + Claim + Tracker status per 24 ABS Lines! */
  var lineAndonMap = {}, remindedMtgs = (W.QEVNotify && W.QEVNotify.reminded) || {}, OEE_STALE_DAYS = 7, andonShowAll = false;
  /* One place for the words and colours of a line status */
  var LV = {
    red: { ico: '🔴', col: '#dc2626', txt: 'ปัญหาคุณภาพ / เลยกำหนด' },
    amber: { ico: '🟠', col: '#b45309', txt: 'เฝ้าระวัง' },
    green: { ico: '🟢', col: '#16a34a', txt: 'ปกติ' },
    none: { ico: '⚪', col: '#64748b', txt: 'ไม่มีข้อมูล OEE' }
  };
  function groupSame(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }).map(function (x) { var k = a.filter(function (y) { return y === x; }).length; return k > 1 ? x + ' (' + k + ' รายการ)' : x; }); }
  function lineStatus(no) { return (replay && replay.map[no]) || liveStatus(no); }
  function liveStatus(no) { return lineAndonMap[no] || { level: 'none', reasons: [], ic: null, note: 'ยังไม่มีข้อมูล %OEE' }; }
  /* Same rule as the Q-Patrol status in Main QE Jobs: a postponed round is a delay only when no later round covers it */
  function qpDelay(it, td) {
    var evs = it.evs || [];
    if (!evs.length) return it.stQ === 'Delay';
    function last(tp) { var a = evs.filter(function (x) { return x.type === tp && x.st !== 'cancel'; }).sort(function (x, y) { return String(x.pd || '').localeCompare(String(y.pd || '')); }); return a[a.length - 1] || null; }
    function isPlan(x) { return x.st === 'plan' && /^\d{4}-\d{2}-\d{2}$/.test(String(x.pd || '')); }
    var lp = last('pre'), lq = last('patrol');
    if (lp && lp.st === 'done' && lq && lq.st === 'done' && !evs.some(function (x) { return x.st === 'plan' || x.st === 'postponed'; })) return false;
    if (it.stQ === 'TBC') return false;
    return it.stQ === 'Delay' || evs.some(function (x) {
      if (isPlan(x)) return x.pd < td;
      if ((x.st !== 'postponed' && x.st !== 'past') || (x.type !== 'pre' && x.type !== 'patrol')) return false;
      var l = last(x.type);
      return !(l && l.st === 'done') && !evs.some(function (y) { return y.type === x.type && isPlan(y) && y.pd >= td; });
    });
  }
  function lineLive(no) { return W.QELineLive ? W.QELineLive.get(no) : null; }
  function liveWhen(L) {
    var t = new Date(L.at), m = Math.round((Date.now() - L.at) / 60000), ty = t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate()), td = todayYmd() === ty;
    return 'กรอกล่าสุด ' + (td ? '' : thDay(ty, true) + ' ') + pad(t.getHours()) + ':' + pad(t.getMinutes()) + ' น. (' + (m < 60 ? Math.max(0, m) + ' นาที' : Math.round(m / 60) + ' ชม.') + 'ก่อน)';
  }
  var STOP_TYPES = { AEBD: '🛠️ Breakdown', AESetup: '🔧 Setup', PEAlarm: '⚠️ Small stop', PEOperate: '🐢 Speed loss', PESupply: '📦 รอชิ้นส่วน', PEQuality: '🧪 คุณภาพ' };
  function pc(v) { return v == null ? '-' : v + '%'; }
  function ngTxt(o) { return o.oee == null && !o.fg ? '-' : pc(o.pct == null ? 0 : o.pct); } /* nothing entered = no NG; nothing made = no number */
  /* Where %NG comes from */
  function ngNote(L) {
    return '<p class="vo-mut">🧾 ' + (L.scrap ? '%NG จาก list Scrap ของ MFG นับเฉพาะ In-Process Defect<br>' : '') + 'ไม่มีรายการ NG นับเป็น 0%' + (L.scrap ? ' · ถ้า MFG กรอกย้อนหลัง ตัวเลขจะเปลี่ยนตาม' : '') + '</p>';
  }
  var SHIFT = ['☀️ กะเช้า', '🌙 กะดึก'];
  /* How sure the numbers are: the shop floor corrects them until the shift ends */
  function lineSure(L) {
    var c = L.shut, h = L.cur && L.cur.open ? '<p class="vo-sure wait">⏳ <b>' + SHIFT[L.cur.night] + 'ยังไม่ปิดยอด</b> · ตัวเลขยังเปลี่ยนได้ถึงประมาณ ' + (L.cur.night ? '07:20' : '19:20') + ' น.</p>' : '';
    if (!c) return h;
    var st = c.miss < 0 ? ['', '📄 จาก Excel ที่ MFG กรอกมือ'] : c.miss ? ['warn', '⚠️ ' + c.miss + ' จาก ' + c.hours + ' ช่วงเวลาไม่ได้อัปเดตหลังผลิต อาจไม่ใช่ยอดจริง'] : ['good', '✔ อัปเดตหลังผลิตครบ ' + c.hours + ' ช่วงเวลา'];
    return h + '<p class="vo-sure ' + st[0] + '"><b>กะล่าสุดที่ปิดแล้ว: ' + SHIFT[c.night] + ' ' + esc(thDay(c.date, true)) + '</b><br>OEE ' + pc(c.oee) + ' · NG ' + ngTxt(c) + ' · ดี ' + c.fg.toLocaleString() + ' / แผน ' + c.plan.toLocaleString() + '<br>' + st[1] + '</p>';
  }
  /* The two numbers that are judged, each with its target, as on the board */
  function lineKpi(no, L) {
    var n = lineNum(no), same = n.src === 'MFG' && n.date === L.date, t = judgeLine(no, n), ng = same && n.pct != null ? n.pct : L.total.pct == null ? 0 : L.total.pct;
    var j = judge(same && n.use, L.total.oee, L.total.oee == null ? null : ng, { tOee: t.to, tNg: t.tn });
    var box = function (name, v, k, good, bad, tg) { return '<div class="' + (k === 1 ? 'ok' : k === 0 ? 'ng' : 'na') + '"><small>' + name + '</small><b>' + v + '</b><em>' + (tg == null ? 'ยังไม่ได้ตั้งเป้า' : k === 1 ? '✔ ' + good : k === 0 ? '✕ ' + bad : 'เป้า ' + tg + '% · ข้อมูลเก่า') + '</em></div>'; };
    return '<div class="vo-kp2">' + box('%OEE', pc(L.total.oee), j.o, 'ถึงเป้า ' + j.to + '%', 'ต่ำกว่าเป้า ' + j.to + '%', j.to) + box('%NG', L.total.oee == null && !L.total.fg ? '-' : pc(ng), j.n, 'อยู่ในเป้า ' + j.tn + '%', 'เกินเป้า ' + j.tn + '%', j.tn) + '</div>' +
      '<p class="vo-kpl">งานดี <b>' + L.total.fg.toLocaleString() + '</b> / แผน <b>' + L.total.plan.toLocaleString() + '</b> · NG <b>' + L.total.ng.toLocaleString() + '</b> ชิ้น</p>';
  }
  /* Numbers of the production day, hour by hour. big = the window, otherwise the side card */
  function lineHours(no, big) {
    var L = lineLive(no); if (!L || replay) return '';
    var rows = L.slots.slice().reverse(), more = !big && rows.length > 4; if (more) rows = rows.slice(0, 4);
    var probs = L.probs.slice(0, big ? 14 : 3), both = L.day.plan && L.night.plan;
    return '<div class="vo-psec vo-hours"><h5>📡 ข้อมูลผลิตรายชั่วโมง (MFG) · ' + esc(thDay(L.date, true)) + '</h5>' +
      '<p class="vo-mut' + (L.live ? '' : ' stale') + '">' + (L.live ? '🟢 ' : '🕒 ') + esc(liveWhen(L)) + (L.model ? ' · รุ่น <b>' + esc(L.model) + '</b>' : '') + '</p>' +
      lineKpi(no, L) + lineSure(L) + ngNote(L) +
      (both ? '<p class="vo-mut">☀️ กลางวัน OEE ' + pc(L.day.oee) + ' · NG ' + ngTxt(L.day) + ' &nbsp; 🌙 กลางคืน OEE ' + pc(L.night.oee) + ' · NG ' + ngTxt(L.night) + '</p>' : '') +
      (rows.length ? '<div class="vo-ltw"><table class="vo-lt"><thead><tr><th scope="col">เวลา</th><th scope="col">OEE</th><th scope="col">NG</th><th scope="col">หยุด</th>' + (big ? '<th scope="col">ดี / แผน</th><th scope="col" class="mod">รุ่น</th>' : '') + '</tr></thead><tbody>' + rows.map(function (s) {
        var o = s[3] ? Math.round(s[4] / s[3] * 100) : null, raw = s[8] === 0 && s[3] > 0, n = !L.noNg && (!L.scrap || s[5]) && s[4] + s[5] ? Math.round(s[5] / (s[4] + s[5]) * 1000) / 10 : null, bd = L.probs.some(function (p) { return p[2] === 'AEBD' && p[0] === s[0] && p[1] === s[1] && p[6] === s[2]; });
        return '<tr class="' + (bd ? 'bd' : '') + (raw ? ' raw' : '') + '"' + (raw ? ' title="ยังไม่ได้อัปเดตหลังจบช่วงเวลานี้"' : '') + '><td>' + (s[0] ? '🌙 ' : '') + esc(s[1] + '–' + s[2]) + (raw ? ' *' : '') + '</td><td>' + pc(o) + '</td><td>' + pc(n) + '</td><td>' + (bd ? '🛠️ ' : '') + (s[7] ? s[7] + ' นาที' : '-') + '</td>' + (big ? '<td>' + s[4] + ' / ' + s[3] + '</td><td class="mod">' + esc(s[6] || '-') + '</td>' : '') + '</tr>';
      }).join('') + '</tbody></table></div>' : '') +
      (rows.some(function (s) { return s[8] === 0 && s[3] > 0; }) ? '<p class="vo-mut">* กรอกก่อนจบช่วงเวลา และยังไม่ได้อัปเดตหลังผลิต</p>' : '') +
      (L.ahead ? '<p class="vo-mut">⏭️ หน้างานกรอกล่วงหน้าไว้อีก ' + L.ahead + ' ช่วงเวลา (ยังไม่นับจนกว่าจะจบช่วง)</p>' : '') +
      (probs.length ? '<h5>ปัญหาที่ทำให้หยุด</h5><ul class="vo-tlist">' + probs.map(function (p) { return '<li class="' + (p[2] === 'AEBD' ? 'late' : '') + '"><b>' + esc((p[3] ? p[3] + ' · ' : '') + (p[4] || '-')) + '</b><small>' + (STOP_TYPES[p[2]] || '⏸️ หยุด') + ' · ' + p[5] + ' นาที · ช่วง ' + (p[0] ? '🌙 ' : '') + esc(p[1]) + '</small></li>'; }).join('') + '</ul>' : '') +
      (more || (!big && L.probs.length > 3) ? '<button type="button" class="btn-g vo-lmore" data-vo-open-line="' + esc(no) + '">ดูครบทุกชั่วโมง</button>' : '') + '</div>';
  }
  /* Lines whose hourly numbers are missing or old, one row for each reason */
  var GAP_TX = [
    ['nofile', 'ไม่มีไฟล์ในโฟลเดอร์', 'ตรวจ Flow ใน Power Automate ว่าสร้างไฟล์ของไลน์นี้หรือยัง'],
    ['bad', 'เปิดไฟล์ไม่ได้', 'ไฟล์อาจยังเขียนไม่เสร็จ ระบบจะลองใหม่ทุก 1 นาที'],
    ['shape', 'รูปแบบไฟล์ไม่ถูกต้อง', 'ในไฟล์ต้องเป็นรายการแถวจาก SharePoint List'],
    ['empty', 'ไฟล์ไม่มีแถวที่มีวันที่', 'ตรวจตัวกรองใน Flow และช่อง Date ใน List'],
    ['future', 'มีแต่แถวที่ลงวันที่ล่วงหน้า', 'ตรวจวันที่ใน SharePoint List'],
    ['none', 'ยังไม่มีข้อมูล', 'ดูสาเหตุได้ที่เครื่องที่อ่านโฟลเดอร์ QE-Line'],
    ['hours', 'ยังไม่มีแผนหรือเวลาหยุดในวันล่าสุด', ''],
    ['old', 'ข้อมูลเก่ากว่าไลน์อื่น', 'อาจไม่ได้ผลิต หรือยังไม่ได้กรอก'],
    ['ahead', 'มีแถวลงวันที่ล่วงหน้า (ไม่นับ)', 'ตรวจวันที่ใน SharePoint List']
  ];
  function gapHtml() {
    var Q = W.QELineLive, g = Q && Q.gaps ? Q.gaps(LINES.map(function (b) { return b.no; })) : null; if (!g || !LINES.length) return '';
    var miss = g.filter(function (x) { return x.why !== 'ahead'; }).length;
    return '<p class="vo-mut' + (miss ? ' stale' : '') + '">' + (miss ? '⚠️ ข้อมูลไม่ครบ ' + miss + ' จาก ' + LINES.length + ' ไลน์' : '✅ มีข้อมูลครบ ' + LINES.length + ' ไลน์') + '</p>' +
      (g.length ? '<ul class="vo-tlist">' + GAP_TX.map(function (t) {
        var a = g.filter(function (x) { return x.why === t[0]; }); if (!a.length) return '';
        return '<li><b>' + t[1] + ' · ' + a.length + ' ไลน์</b><small>' + esc(a.map(function (x) { return x.no + (x.day && /^(old|future|ahead)$/.test(t[0]) ? ' (' + thDay(x.day) + ')' : ''); }).join(', ')) + (t[2] ? '<br>' + t[2] : '') + '</small></li>';
      }).join('') + '</ul>' : '');
  }
  /* The PC that has the OneDrive folder feeds the others */
  function feedHtml() {
    var Q = W.QELineLive, st = Q && Q.status(); if (!st) return '';
    var t = st.at ? new Date(st.at) : null, head = st.lines ? '📡 มีข้อมูลรายชั่วโมง ' + st.lines + ' ไลน์ · กรอกล่าสุด ' + pad(t.getDate()) + '/' + pad(t.getMonth() + 1) + ' ' + pad(t.getHours()) + ':' + pad(t.getMinutes()) + ' น.' : 'ยังไม่มีข้อมูลรายชั่วโมงจาก MFG';
    return '<div class="vo-psec vo-mfeed"><h5>📡 ข้อมูลผลิตรายชั่วโมง (MFG)</h5><p class="vo-mut">' + head + '</p>' +
      (st.dir === 'off' ? '' : st.dir === 'ok' ? '<p class="vo-mut">📁 เครื่องนี้อ่านโฟลเดอร์ “' + esc(st.name) + '” ให้ทีมอยู่ · <button type="button" class="vo-llnk" data-vo="line-dir">เปลี่ยนโฟลเดอร์</button></p>' :
        st.dir === 'ask' ? '<button type="button" class="btn-g" data-vo="line-conn">🔓 อนุญาตให้อ่านโฟลเดอร์ “' + esc(st.name) + '” อีกครั้ง</button>' :
          '<button type="button" class="btn-g" data-vo="line-dir">📁 เลือกโฟลเดอร์ QE-Line ในเครื่องนี้</button>') +
      (st.scrap ? '<p class="vo-mut">🧾 มีข้อมูล Scrap (%NG) ' + st.scrap + ' ไลน์</p>' : '') +
      (st.err ? '<p class="vo-mut stale">⚠️ ' + esc(st.err) + '</p>' : '') + gapHtml() + '</div>';
  }
  var liveTm = 0;
  function onLineLive() { /* several files arrive together */
    clearTimeout(liveTm); liveTm = setTimeout(function () {
      if (!active) return; computeAllLineAndons(); repaintLines(); drawOeeBoard(); drawQcTv(); drawAskTv(); renderMissions(); if (selectedLineNo && !ackBusy) renderInspector();
      if (modalKind === 'oee') { var og = q('#viewVOffice .vo-modal.open .vo-ogrid'); if (og && !og.contains(D.activeElement)) og.innerHTML = oeeCells(); }
      var f = q('#viewVOffice .vo-modal.open .vo-mfeed'); if (f) f.outerHTML = feedHtml();
    }, 200);
  }
  function computeAllLineAndons() {
    var map = {}, td = todayYmd();
    var d7 = new Date(); d7.setDate(d7.getDate() + 7);
    var soon7 = d7.getFullYear() + '-' + pad(d7.getMonth() + 1) + '-' + pad(d7.getDate());
    var icAll = loadInitCtlAll();
    var mj = null; try { mj = JSON.parse(localStorage.getItem('qe_mainjobs_data_v2') || 'null'); } catch (e) {}
    var qpItems = ((mj && mj.claimPlan && Array.isArray(mj.claimPlan.items)) ? mj.claimPlan.items : []).filter(Boolean).map(function (it) {
      var c = lineCodesIn(it.line); if (!Object.keys(c).length) c = lineCodesIn([it.topic, it.part, it.proc].join(' '));
      return { it: it, codes: c, delay: qpDelay(it, td), next: (it.evs || []).filter(function (e) { return e.st === 'plan' && e.pd >= td && e.pd <= soon7; }).map(function (e) { return e.pd; }).sort()[0] || '' };
    });
    var trList = []; try { trList = (typeof data !== 'undefined' && Array.isArray(data)) ? data : (Array.isArray(W.data) ? W.data : []); } catch (e) {}
    trList = trList.filter(function (t) { return t && !t.qpk && !(W.QEData && W.QEData.isDone ? W.QEData.isDone(t) : t.status === 'Done'); }).map(function (t) {
      return { t: t, codes: lineCodesIn([t.issue, t.cm, t.model, t.line].join(' ')), due: W.QEData && W.QEData.currentDue ? (W.QEData.currentDue(t) || '') : (t.due || '') };
    });

    LINES.forEach(function (bay) {
      var code = normLineCode(bay.no), red = [], amb = [], ic = null, fresh = false, note = 'ยังไม่มีข้อมูล %OEE ใน Initial Control', keys = {}, since = '';
      var old = function (d) { d = String(d || '').slice(0, 10); if (/^\d{4}-\d\d-\d\d$/.test(d) && d < td && (!since || d < since)) since = d; };
      if (bay.state === 'breakdown') { red.push('🔴 เครื่องจักร Breakdown'); keys[rKey('bd')] = 1; }
      /* 1) Initial Control: %OEE under target (recent data only) and open problems */
      for (var i = 0; i < icAll.length; i++) {
        if (normLineCode((icAll[i].line && (icAll[i].line.name || icAll[i].line.id)) || '') === code) { ic = icAll[i]; break; }
      }
      if (ic) {
        var tOee = ic.line.tOee != null && ic.line.tOee !== '' ? Number(ic.line.tOee) : null, lt = ic.latest;
        if (lt && lt.oee != null) {
          var gap = dayGap(lt.date);
          fresh = gap <= OEE_STALE_DAYS;
          note = 'ข้อมูล %OEE ล่าสุด ' + lt.date + (gap > 0 ? ' (' + gap + ' วันก่อน' + (fresh ? ')' : ' — เก่าเกิน ' + OEE_STALE_DAYS + ' วัน)') : ' (วันนี้)');
          if (fresh && tOee != null && lt.oee < tOee) { amb.push('📉 %OEE ' + lt.oee + '% ต่ำกว่าเป้า ' + tOee + '%'); keys[rKey('oee')] = 1; }
        }
        if (ic.openIssues.length) amb.push('🧪 ปัญหา Initial Control ค้าง ' + ic.openIssues.length + ' รายการ');
        ic.openIssues.forEach(function (x) { keys[rKey('ic' + (x.id || x.title || ''))] = 1; old(x.date); });
      }
      /* MFG hourly record: newer than the daily report, so it takes the place of its %OEE */
      var icNote = '', ll = lineLive(bay.no), lv0 = ll && ll.fresh && ll.total.oee != null ? ll : null;
      var tNgL = ic && ic.line.tNg != null && ic.line.tNg !== '' ? Number(ic.line.tNg) : null;
      if (lv0) {
        var tL = ic && ic.line.tOee != null && ic.line.tOee !== '' ? Number(ic.line.tOee) : null;
        amb = amb.filter(function (x) { return x.indexOf('📉') !== 0 && x.indexOf('⚠️ %NG') !== 0; }); delete keys[rKey('oee')]; delete keys[rKey('ng')];
        if (tL != null && lv0.total.oee < tL) { amb.unshift('📉 %OEE ' + lv0.total.oee + '% ต่ำกว่าเป้า ' + tL + '%'); keys[rKey('oee')] = 1; }
        var lvPct = lv0.noNg ? null : lv0.total.pct;
        if (tNgL != null && lvPct != null && lvPct > tNgL) { amb.unshift('⚠️ %NG ' + lvPct + '% เกินเป้า ' + tNgL + '%'); keys[rKey('ng')] = 1; }
        icNote = note; fresh = true; note = 'ข้อมูล MFG ' + liveWhen(lv0);
      } else if (ic && fresh && tNgL != null && ic.latest && ic.latest.pctNg != null && ic.latest.pctNg > tNgL) {
        amb.push('⚠️ %NG ' + ic.latest.pctNg + '% เกินเป้า ' + tNgL + '%'); keys[rKey('ng')] = 1;
      }
      if (ll && ll.bd) { red.push('🛠️ Breakdown: ' + ((ll.bd[3] ? ll.bd[3] + ' ' : '') + ll.bd[4]).slice(0, 40) + ' (' + ll.bd[5] + ' นาที)'); keys[rKey('bd')] = 1; }
      /* 2) Q-Patrol / Claim plan */
      qpItems.forEach(function (q0) {
        if (!q0.codes[code]) return;
        var nm = String(q0.it.topic || q0.it.title || bay.no).slice(0, 32);
        if (q0.delay) { red.push('🚨 Q-Patrol เลยกำหนด: ' + nm); (q0.it.evs || []).forEach(function (e) { if (e.st === 'plan' || e.st === 'postponed') old(e.pd); }); }
        else if (q0.next) amb.push('⏳ Q-Patrol ' + q0.next + ': ' + nm);
        if (q0.delay || q0.next) keys[rKey('qp' + (q0.it.id || nm))] = 1;
      });
      /* 3) Tracker paperwork: amber, so that red stays for quality and Q-Patrol */
      trList.forEach(function (r) {
        if (!r.codes[code] || !r.due) return;
        var nm = String(r.t.issue || '').slice(0, 32);
        if (r.due <= soon7) keys[rKey('tr' + (r.t.id || r.t.issue || ''))] = 1;
        if (r.due < td) { amb.push('📋 งาน Tracker เลยกำหนด: ' + nm); old(r.due); }
        else if (r.due <= soon7) amb.push('📋 งาน Tracker ใกล้ครบ ' + r.due + ': ' + nm);
      });
      map[bay.no] = { level: red.length ? 'red' : amb.length ? 'amber' : fresh ? 'green' : 'none', reasons: groupSame(red).concat(groupSame(amb)).slice(0, 6), redN: groupSame(red).length, ic: ic, live: lv0, bd: !!(ll && ll.bd), oee: lv0 ? lv0.total.oee : null, fresh: fresh, note: note, icNote: icNote, keys: Object.keys(keys), since: since };
    });
    lineAndonMap = map;
    renderAndonStrip();
  }

  function renderAndonStrip() {
    var box = q('#viewVOffice .vo-andon-bar'); if (!box) return;
    var cnt = { red: 0, amber: 0, green: 0, none: 0 }, alerts = [];
    LINES.forEach(function (bay) {
      var st = liveStatus(bay.no); cnt[st.level]++;
      if (st.level === 'red' || st.level === 'amber') alerts.push({ bay: bay, st: st, ack: ackOf(bay.no) });
    });
    alerts.sort(function (a, b) { return (a.ack ? 1 : 0) - (b.ack ? 1 : 0) || (b.st.level === 'red' ? 1 : 0) - (a.st.level === 'red' ? 1 : 0); });
    var free = alerts.filter(function (x) { return !x.ack; }).length;
    var hd = ['red', 'amber', 'green', 'none'].map(function (k) { return LV[k].ico + ' ' + cnt[k]; }).join('  ');
    var h = '<button type="button" class="vo-andon-hd" data-vo-andon-all aria-expanded="' + andonShowAll + '" title="🔴 ปัญหาคุณภาพ / Q-Patrol เลยกำหนด · 🟠 เฝ้าระวัง หรืองาน Tracker ค้าง · 🟢 มีข้อมูล %OEE ล่าสุดและไม่มีเรื่องค้าง · ⚪ ไม่มีข้อมูล %OEE ใน ' + OEE_STALE_DAYS + ' วัน' + (alerts.length ? ' · คลิกเพื่อดูรายชื่อไลน์' : '') + '">' + hd + (free ? '  · 🙋 ' + free : '') + ' <i>' + (andonShowAll ? '▴' : '▾') + '</i></button>' +
      (andonShowAll ? '<div class="vo-andon-ls"><p>🔴 เลยกำหนด · 🟠 เฝ้าระวัง · 🟢 ปกติ · ⚪ ไม่มีข้อมูล' + (alerts.length ? ' · ' + (free ? '🙋 ยังไม่มีคนรับ ' + free : '🙋 มีคนรับครบแล้ว') : '') + '</p>' + alerts.map(function (x) {
        return '<button type="button" class="vo-andon-pill ' + x.st.level + (x.ack ? ' ack' : '') + '" data-vo-jump-line="' + esc(x.bay.no) + '" title="เดินไปดู · ' + esc(x.st.reasons.join(' | ')) + (x.ack ? ' · ' + esc(x.ack.by) + ' รับเรื่องแล้ว' : '') + '">' + LV[x.st.level].ico + ' ' + esc(x.bay.no) + (x.ack ? ' 🙋 ' + esc(x.ack.by) + (x.ack.news ? ' ⚠️' : '') : '') + '</button>';
      }).join('') + '</div>' : '');
    if (box._voH === h) return;
    box._voH = h; box.innerHTML = h;
  }

  /* Smart 5-Minute Meeting Reminder with 1-Click Walk to Room & MS Teams Launch */
  function checkMeetingReminders() {
    if (!active) return;
    var me = actors.filter(function (a) { return a.isMe; })[0];
    var list = (me && me.mtgs) || []; /* only my own meetings */
    var now = nowMin(), box = q('#viewVOffice .vo-knock-box'); if (!box) return;
    list.forEach(function (m) {
      if (!m || m.s < 0) return;
      var diff = m.s - now;
      if (diff < -2 || diff > 6) return;
      var rk = todayYmd() + '|' + m.s + '|' + m.title;
      if (remindedMtgs[rk]) return; remindedMtgs[rk] = 1;
      playSfx('meet');
      var rm = ROOMS.filter(function (r) { return r.id === m.roomId; })[0];
      var isTeams = /team|online|zoom/i.test(m.roomRaw || '');
      var el = D.createElement('div'); el.className = 'vo-knock vo-mtg-alert';
      el.innerHTML =
        '<span>🗓️ <b>' + (diff <= 0 ? 'กำลังเริ่มประชุม!' : ('อีก ' + diff + ' นาทีประชุม:')) + '</b> ' + esc(m.title.slice(0, 38)) + ' <small>(' + esc(m.roomRaw) + ')</small></span>' +
        (rm ? '<button type="button" class="vo-kbtn" data-rem-room="' + esc(rm.id) + '">🚶 เข้าห้อง ' + esc(rm.short) + '</button>' : '') +
        '<button type="button" class="vo-kbtn vo-kbtn-tm" data-rem-teams="1">' + (isTeams ? '📹 เข้า MS Teams' : '📹 Teams') + '</button>' +
        '<button type="button" class="vo-zhud-x" aria-label="ปิด">✕</button>';
      el.addEventListener('click', function (e) {
        var rb = e.target.closest && e.target.closest('[data-rem-room]');
        if (rb) {
          var rid = rb.getAttribute('data-rem-room'), r0 = ROOMS.filter(function (x) { return x.id === rid; })[0];
          if (r0) { walkMeTo(r0.cx, r0.cz + 1.4, { status: 'meeting', roomId: rid, lineNo: '' }); if (camMode === 'orbit') { camRig.ttx = r0.cx; camRig.ttz = r0.cz; camRig.tdist = 22; } openRoomProjector(r0); }
          el.remove(); return;
        }
        if (e.target.closest && e.target.closest('[data-rem-teams]')) { W.open('https://teams.microsoft.com/', '_blank', 'noopener'); return; }
        if (e.target.classList && e.target.classList.contains('vo-zhud-x')) el.remove();
      });
      box.appendChild(el);
      setTimeout(function () { if (el.parentNode) el.remove(); }, 45000);
    });
  }

  /* ---------- Single-Row Office Placement ---------- */
  function deskSlotFor(idx, total, isLeader) {
    var n = Math.max(1, Math.min(total, 6));
    if (n <= 4) {
      var xs = [-45.5, -33.8, -23.0, -12.2], x = xs[idx % 4], z = -22.5;
      return { x: x, z: z, seatX: x, seatZ: z + 2.25, seatYaw: Math.PI, rotY: 0, isExec: isLeader || idx === 0 };
    }
    var step = 38 / Math.max(1, n - 1), x5 = -47.5 + idx * step;
    return { x: x5, z: -22.5, seatX: x5, seatZ: -20.25, seatYaw: Math.PI, rotY: 0, isExec: isLeader || idx === 0 };
  }
  var HALL_SEAT = [[-0.68, 1.88], [0.68, 1.88], [-0.68, -1.48], [0.68, -1.48], [-2.04, 1.88], [2.04, 1.88], [-2.04, -1.48], [2.04, -1.48]]; /* the chairs round the table */
  function roomSeat3D(roomId, slotIdx) {
    var r = ROOMS.filter(function (x) { return x.id === roomId; })[0] || ROOMS[0];
    var h = hallOf(r), off = h === LOBBY ? [[-4, 0], [4, 0], [-2, 2], [2, 2], [0, -1.5], [-5.5, 2]] : HALL_SEAT;
    var o = off[slotIdx % off.length]; return { x: h.cx + o[0], z: h.cz + o[1], yaw: o[1] > 0 ? Math.PI : 0 };
  }
  function restSeat3D(slotIdx) { var pts = [[42.5, 14.2], [49.5, 14.2], [42.5, 21.8], [49.5, 21.8], [46, 28], [42, 29]]; var p = pts[slotIdx % pts.length]; return { x: p[0], z: p[1] }; }
  function qcSeat3D(slotIdx) { var pts = FLOOR_ROW && FLOOR_ROW.stand ? FLOOR_ROW.stand : [[19, 19], [27, 19], [23, 25], [18, 28], [28, 28]]; var p = pts[slotIdx % pts.length]; return { x: p[0], z: p[1] }; }
  function lineSeat3D(lineNo, slotIdx) { var bay = LINES.filter(function (b) { return b.no === lineNo; })[0] || LINES[slotIdx % Math.max(1, LINES.length)]; return bay ? { x: bay.sx, z: bay.sz } : { x: -30, z: 16 }; }
  function zoneAt3D(x, z) { if (x >= PART_X && x <= ROOM_X2 && z >= QC_Z && z <= ROOM_Z2) return ZONES.filter(function (q0) { return q0.id === 'qc'; })[0]; for (var i = 0; i < ZONES.length; i++) { var zn = ZONES[i]; if (x >= zn.x1 && x <= zn.x2 && z >= zn.z1 && z <= zn.z2) return zn; } return ZONES[0]; }
  function hallAt(x, z) { return HALLS.filter(function (h) { return Math.abs(x - h.cx) <= h.w / 2 && Math.abs(z - h.cz) <= h.d / 2; })[0] || null; }
  function roomAt3D(x, z) { var h = hallAt(x, z); return h ? h.room : null; }
  function lineAt3D(x, z) { /* the nearest machine within two steps */
    var best = null, bd = 2.1;
    LINES.forEach(function (b) { var d = Math.hypot(Math.max(0, Math.abs(x - b.cx) - b.w / 2), Math.max(0, Math.abs(z - b.cz) - b.d / 2)); if (d < bd) { bd = d; best = b; } });
    return best;
  }

  /* ---------- Runtime & Three.js State ---------- */
  var active = false, isFs = false, showSide = false, showCustom = false, rafId = 0, lastTs = 0, tickN = 0, prevViewId = '';
  var actors = [], mtgData = { byPerson: {}, byRoom: {}, liveRooms: {}, allToday: [] }, taskCache = { _allOpen: [] };
  var selectedId = '', selectedRoomId = '', selectedLineNo = '';
  var keys = { up: 0, down: 0, left: 0, right: 0 };
  var nearTarget = null, nearPeer = null, lastProxKey = '', lastZoneKey = '', zoneBannerTimer = 0;

  var T = null, renderer = null, scene = null, camera = null, raycaster = null, floorPlane = null, maxAniso = 8;
  var skyUniforms = null, hemiLight = null, sunLight = null, fillLight = null, indoorLights = [];
  var wallTvCtx = null, wallTvTex = null, wallTvMesh = null;
  var oeeBoardCtx = null, oeeBoardTex = null, oeeBoardMesh = null;
  var deskMeshes = {}, roomMeshes = {}, lineMeshes = [], actorMeshes = {}, qcSpin = [], qcTvCtx = null, qcTvTex = null, qcTvKey = '', mtgBoardCtx = null, mtgBoardTex = null, mtgBoardKey = '', OEE_W = 1632, OEE_H = 512, OEE_K = 2;
  var qcNpcMeshes = [], windTrees = [], steamPuffs = [], sunMotes = null, clouds = [], holoGroup = null, rippleMesh = null, rippleStart = 0;
  var waterfallTex = null, wfMistPuffs = [], xmasGroup = null, xmasOn = true, xmasBulbs = [], xmasStars = [], xmasSantas = [], snowPoints = null, futureCarSpin = null;
  var nyGroup = null, nyLanterns = [], nySparks = [], sakuraGroup = null, sakuraPetals = null;
  var stickyBoardCtx = null, stickyBoardTex = null, stickyBoardMesh = null;
  var trophyMeshes = {}, trophyState = { zeroDelay: false, allGreen: false, lateCount: 0, openCount: 0, greenLines: 24, totalLines: 24 };
  var fireworks = [], lastAutoFwAt = 0;
  var interactables = [], colliders = [], OCC = [], aoShadowTex = null, secScreenTex = null;
  var _v3Tmp = null, lastRenderAt = 0, gpsLine = null, gpsBeacon = null, joyVec = { x: 0, y: 0 }, activePtrs = {}, pinchStartDist = 0, pinchStartCam = 0;

  /* Safe GPU Memory Disposer (skips shared cached textures so VRAM never leaks!) */
  function isSharedTex(tx) {
    if (!tx) return true;
    if (tx === aoShadowTex || tx === secScreenTex || tx === toonGradTex || tx === waterfallTex || tx === dotTex) return true;
    var ks = Object.keys(faceTexCache); for (var i = 0; i < ks.length; i++) { if (faceTexCache[ks[i]] === tx) return true; }
    return false;
  }
  function disposeObj3D(obj) {
    if (!obj || !obj.traverse) return;
    obj.traverse(function (n) {
      if (n.geometry && n.geometry.dispose) n.geometry.dispose();
      if (n.skeleton) n.skeleton.dispose();
      if (n.material) {
        var mats = Array.isArray(n.material) ? n.material : [n.material];
        mats.forEach(function (m) {
          if (m.map && !isSharedTex(m.map) && m.map.dispose) m.map.dispose();
          if (m.emissiveMap && !isSharedTex(m.emissiveMap) && m.emissiveMap.dispose) m.emissiveMap.dispose();
          if (m.dispose && !(m.userData && m.userData.keep)) m.dispose(); /* keep = one material shared by all characters */
        });
      }
    });
  }

  /* ---------- Fewer draw calls: merge still pieces, instance moving repeats ---------- */
  var HIDDEN_LAYER = 7, instSets = [];
  /* Everything about a material except its colour (and, for plain standard materials, the values baked per vertex) */
  function matSig(m) {
    var bake = m.type === 'MeshStandardMaterial', skip = { uuid: 1, name: 1, id: 1, version: 1, userData: 1, color: 1, _listeners: 1, defines: 1, vertexColors: 1 };
    if (bake) { skip.roughness = skip.metalness = skip.envMapIntensity = skip.emissive = skip.emissiveIntensity = 1; }
    var names = Object.keys(m), id = m.type + names.join(), use = sigKeys[id] || (sigKeys[id] = names.sort().filter(function (k) { return !skip[k]; })), out = m.type, i, k, v;
    for (i = 0; i < use.length; i++) {
      k = use[i]; v = m[k]; out += '|'; if (v == null || typeof v === 'function') continue;
      out += k + '=' + (typeof v !== 'object' ? v : v.isColor ? v.getHexString() : v.isTexture ? v.uuid : v.isVector2 ? v.x + ',' + v.y : v.isEuler ? v.x + ',' + v.y + ',' + v.z : JSON.stringify(v));
    }
    return out;
  }
  var sigKeys = {}; /* sorted names of the fields that count, per kind of material */
  function plain(a, n) { return !!a && a.itemSize === n && !a.normalized && !a.isInterleavedBufferAttribute; }
  var lampK = { value: 0 }; /* 0 = daylight, 1 = night: shared by every merged piece whose material has userData.night */
  function bakedShader(sh) {
    sh.uniforms.uLamp = lampK;
    sh.vertexShader = 'attribute vec3 aRM; attribute vec4 aEm; varying vec3 vRM; varying vec4 vEm;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRM = aRM; vEm = aEm;');
    sh.fragmentShader = 'varying vec3 vRM; varying vec4 vEm; uniform float uLamp;\n' + sh.fragmentShader
      .replace('#include <envmap_common_pars_fragment>', '#include <envmap_common_pars_fragment>\n#define envMapIntensity vRM.z')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vRM.x;\n#ifdef USE_ROUGHNESSMAP\nroughnessFactor *= texture2D(roughnessMap, vUv).g;\n#endif')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vRM.y;\n#ifdef USE_METALNESSMAP\nmetalnessFactor *= texture2D(metalnessMap, vUv).b;\n#endif')
      .replace('#include <emissivemap_fragment>', 'vec3 voGlow = vEm.rgb * mix(1.0, uLamp, vEm.a);\n#ifdef USE_EMISSIVEMAP\nvoGlow *= texture2D(emissiveMap, vUv).rgb;\n#endif\ntotalEmissiveRadiance = voGlow;');
  }
  function canMerge(n) {
    var m = n.material, g = n.geometry;
    return n.isMesh && !n.isInstancedMesh && !n.isSkinnedMesh && n.visible && m && !Array.isArray(m) && (!m.vertexColors || (g && g.attributes.color)) && !n.userData.voMerged &&
      /^Mesh(Standard|Basic|Toon|Physical)Material$/.test(m.type) && g && g.attributes.position && g.attributes.normal && !g.morphAttributes.position;
  }
  /* root: group to flatten; movers: nodes that move or are shown/hidden later (their own pieces are merged inside them);
     live: materials whose colour changes later; keep: meshes that must stay clickable */
  function mergeStill(root, movers, live, keep) {
    var stop = new Set(movers.filter(Boolean)), liveS = new Set(live || []), keepS = new Set(keep || []), sets = {}, at = new T.Vector3(), sigs = new Map();
    root.updateWorldMatrix(true, true);
    (function walk(n, box) {
      if (n !== root && stop.has(n)) box = n;
      else if (canMerge(n) && !liveS.has(n.material)) {
        var sg = sigs.get(n.material); if (sg === undefined) sigs.set(n.material, sg = matSig(n.material));
        var k = box.uuid + '|' + sg + '|' + n.castShadow + n.receiveShadow + n.renderOrder + (n.userData.lod || '') + (n.userData.swap || '');
        if (box === root && !n.userData.swap && !n.material.transparent && /Toon|Standard/.test(n.material.type)) { /* by area, so what is behind the camera costs nothing */
          if (!n.geometry.boundingSphere) n.geometry.computeBoundingSphere();
          at.copy(n.geometry.boundingSphere.center).applyMatrix4(n.matrixWorld);
          k += '|' + (Math.abs(at.x) > 64 || at.z < -42 || at.z > 60 ? 'far' : (at.x < -20 ? 0 : at.x < 18 ? 1 : 2) + (at.z < 0 ? 'n' : 's'));
        }
        (sets[k] = sets[k] || { box: box, list: [] }).list.push(n);
      }
      n.children.forEach(function (c) { walk(c, box); });
    })(root, root);
    Object.keys(sets).forEach(function (k) {
      var st = sets[k], list = st.list; if (list.length < 2) return;
      var nv = 0, ni = 0;
      list.forEach(function (n) { var g = n.geometry; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; });
      var pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), col = new Float32Array(nv * 3), idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
      var m0 = list[0].material, bake = m0.type === 'MeshStandardMaterial', rm = bake ? new Float32Array(nv * 3) : null, em = bake ? new Float32Array(nv * 4) : null;
      var inv = new T.Matrix4().copy(st.box.matrixWorld).invert(), mx = new T.Matrix4(), nm = new T.Matrix3(), v = new T.Vector3(), o = 0, oi = 0;
      list.forEach(function (n) {
        var g = n.geometry, p = g.attributes.position, nr = g.attributes.normal, u = g.attributes.uv, m = n.material, c = m.color, vc = m.vertexColors ? g.attributes.color : null, i;
        mx.multiplyMatrices(inv, n.matrixWorld); nm.getNormalMatrix(mx);
        var fast = plain(p, 3) && plain(nr, 3);
        if (fast) { /* the same sums as Vector3.applyMatrix4 / applyMatrix3 / normalize */
          var P = p.array, R = nr.array, e = mx.elements, f = nm.elements, x, y, z, w, a, b;
          for (i = 0; i < p.count; i++) {
            a = i * 3; b = (o + i) * 3; x = P[a]; y = P[a + 1]; z = P[a + 2]; w = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);
            pos[b] = (e[0] * x + e[4] * y + e[8] * z + e[12]) * w; pos[b + 1] = (e[1] * x + e[5] * y + e[9] * z + e[13]) * w; pos[b + 2] = (e[2] * x + e[6] * y + e[10] * z + e[14]) * w;
            x = R[a]; y = R[a + 1]; z = R[a + 2]; var X = f[0] * x + f[3] * y + f[6] * z, Y = f[1] * x + f[4] * y + f[7] * z, Z = f[2] * x + f[5] * y + f[8] * z;
            w = 1 / (Math.sqrt(X * X + Y * Y + Z * Z) || 1); nor[b] = X * w; nor[b + 1] = Y * w; nor[b + 2] = Z * w;
          }
        }
        for (i = 0; i < p.count; i++) {
          if (!fast) {
            v.fromBufferAttribute(p, i).applyMatrix4(mx).toArray(pos, (o + i) * 3);
            v.fromBufferAttribute(nr, i).applyMatrix3(nm).normalize().toArray(nor, (o + i) * 3);
          }
          if (u) { uv[(o + i) * 2] = u.getX(i); uv[(o + i) * 2 + 1] = u.getY(i); }
          if (vc) { col[(o + i) * 3] = vc.getX(i) * c.r; col[(o + i) * 3 + 1] = vc.getY(i) * c.g; col[(o + i) * 3 + 2] = vc.getZ(i) * c.b; } else c.toArray(col, (o + i) * 3);
          if (bake) {
            if (g.attributes.aRM) { for (var q0 = 0; q0 < 3; q0++) rm[(o + i) * 3 + q0] = g.attributes.aRM.array[i * 3 + q0]; for (q0 = 0; q0 < 4; q0++) em[(o + i) * 4 + q0] = g.attributes.aEm.array[i * 4 + q0]; continue; }
            rm[(o + i) * 3] = m.roughness; rm[(o + i) * 3 + 1] = m.metalness; rm[(o + i) * 3 + 2] = m.envMapIntensity;
            em[(o + i) * 4] = m.emissive.r * m.emissiveIntensity; em[(o + i) * 4 + 1] = m.emissive.g * m.emissiveIntensity; em[(o + i) * 4 + 2] = m.emissive.b * m.emissiveIntensity; em[(o + i) * 4 + 3] = m.userData.night ? 1 : 0;
          }
        }
        var cnt = g.index ? g.index.count : p.count, flip = mx.determinant() < 0;
        for (i = 0; i < cnt; i++) { var j = flip ? (i - i % 3 + (2 - i % 3)) : i; idx[oi + i] = o + (g.index ? g.index.getX(j) : j); }
        o += p.count; oi += cnt;
      });
      var geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3)); geo.setAttribute('uv', new T.BufferAttribute(uv, 2)); geo.setAttribute('color', new T.BufferAttribute(col, 3));
      if (bake) { geo.setAttribute('aRM', new T.BufferAttribute(rm, 3)); geo.setAttribute('aEm', new T.BufferAttribute(em, 4)); }
      geo.setIndex(new T.BufferAttribute(idx, 1));
      var mat = m0.clone(); mat.userData = {}; mat.color.set(0xffffff); mat.vertexColors = true;
      if (bake) { mat.emissive.set(0x000000); mat.onBeforeCompile = bakedShader; }
      var mm = new T.Mesh(geo, mat); mm.castShadow = list[0].castShadow; mm.receiveShadow = list[0].receiveShadow; mm.renderOrder = list[0].renderOrder; mm.userData = { voMerged: 1, lod: list[0].userData.lod }; if (list[0].userData.swap) realOld[list[0].userData.swap] = mm;
      /* One big see-through mesh cannot be sorted against labels, so draw it first and let it leave the depth buffer alone */
      if (mat.transparent) { mm.renderOrder += (mat.map ? -2 : -1); mat.depthWrite = false; }
      list.forEach(function (n) {
        if (n.children.length || keepS.has(n)) n.layers.set(HIDDEN_LAYER); /* not drawn, still clickable */
        else if (n.parent) { n.parent.remove(n); n.userData._voDetached = 1; }
      });
      st.box.add(mm);
    });
    /* Safely dispose orphaned geometries & unshared materials of detached meshes (ref-counted against remaining scene!) */
    var liveG = new Set(), liveM = new Set();
    root.traverse(function (o) {
      if (o.geometry) liveG.add(o.geometry);
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) { liveM.add(m); });
    });
    Object.keys(sets).forEach(function (k) {
      sets[k].list.forEach(function (n) {
        if (!n.userData || !n.userData._voDetached) return;
        if (n.geometry && !liveG.has(n.geometry) && n.geometry.dispose) n.geometry.dispose();
        if (n.material && !liveM.has(n.material) && n.material.dispose && !n.material.userData.keep) {
          if (n.material.map && !isSharedTex(n.material.map) && n.material.map.dispose) n.material.map.dispose();
          n.material.dispose();
        }
      });
    });
  }
  /* Moving repeats: one instanced mesh per shape. The original nodes keep their transform code and are no longer drawn. */
  function instanceNodes(nodes, box, opt) {
    var sets = {}; opt = opt || {};
    box.updateWorldMatrix(true, true);
    var inv = new T.Matrix4().copy(box.matrixWorld).invert();
    nodes.forEach(function (n) {
      var d = n.isMesh ? n : (n.children.length === 1 && n.children[0].isMesh ? n.children[0] : null); if (!d || !n.parent) return;
      var k = (n.isMesh ? d.geometry.type + JSON.stringify(d.geometry.parameters || d.geometry.uuid) : 'group') + '|' + matSig(d.material) + d.castShadow;
      (sets[k] = sets[k] || []).push({ n: n, d: d, p: new T.Matrix4().multiplyMatrices(inv, n.parent.matrixWorld) });
    });
    Object.keys(sets).forEach(function (k) {
      var a = sets[k]; if (a.length < 3) return;
      var d0 = a[0].d, tint = a[0].n.isMesh, mat = tint ? d0.material.clone() : d0.material;
      if (tint) mat.color.set(0xffffff);
      if (opt.glow) { mat.emissive.set(0x000000); mat.onBeforeCompile = function (sh) { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * 0.42;'); }; }
      var im = new T.InstancedMesh(d0.geometry, mat, a.length);
      im.castShadow = d0.castShadow; im.receiveShadow = d0.receiveShadow; im.renderOrder = d0.renderOrder; im.frustumCulled = false;
      if (tint) a.forEach(function (x, i) { x.hex = x.d.material.color.getHex(); im.setColorAt(i, x.d.material.color); });
      a.forEach(function (x) { x.n.parent.remove(x.n); });
      box.add(im); instSets.push({ im: im, a: a, box: box, tint: tint, still: !!opt.still, done: false });
    });
  }
  var _im = null;
  function syncInstances() {
    if (!_im) _im = new T.Matrix4();
    instSets.forEach(function (s) {
      if (!s.box.visible) return;
      if (!s.still || !s.done) {
        s.a.forEach(function (x, i) { x.n.updateMatrix(); s.im.setMatrixAt(i, _im.multiplyMatrices(x.p, x.n.matrix)); });
        s.im.instanceMatrix.needsUpdate = true; s.done = true;
      }
      if (s.tint) s.a.forEach(function (x, i) { var h = x.d.material.color.getHex(); if (h !== x.hex) { x.hex = h; s.im.setColorAt(i, x.d.material.color); s.im.instanceColor.needsUpdate = true; } });
    });
  }
  /* Draw what lies behind last (floors, then the ground, then the sky): a dot that is already covered is not worked out again */
  var backs = [];
  function farLast() { backs.forEach(function (b) { if (b[0]) b[0].renderOrder = b[1]; }); backs = []; }
  function optimizeCampus() {
    var movers = [xmasGroup, nyGroup, sakuraGroup, futureCarSpin, rippleMesh, gpsBeacon], live = [], pick = function (a, k) { return a.map(function (x) { return x[k]; }); };
    if (showFlow) movers.push(showFlow);
    movers = movers.concat(xmasStars, pick(windTrees, 'crown'), pick(steamPuffs, 'mesh'), pick(wfMistPuffs, 'mesh'), pick(clouds, 'g'), pick(xmasBulbs, 'mesh'), pick(xmasSantas, 'armR'), pick(nySparks, 'mesh'), pick(nyLanterns, 'g'));
    qcNpcMeshes.forEach(function (n) { movers.push(n.av.head, n.av.group); });
    lineMeshes.forEach(function (lm) { movers.push(lm.arm, lm.beam, lm.lamp); movers = movers.concat(lm.parts, lm.strips); });
    movers = movers.concat(qcSpin, pick(autoDoors, 'm'));
    Object.keys(roomMeshes).forEach(function (k) { live.push(roomMeshes[k].beaconMat); });
    live = live.concat(indoorLights);
    [trophyMeshes.delayCup, trophyMeshes.oeeCup].forEach(function (c) { if (c) { live.push(c.mat); movers.push(c.halo); } });
    farLast(); mergeAO(movers.concat(qcNpcMeshes.map(function (n) { return n.av.group; })));
    mergeStill(scene, movers, live, interactables);
    instanceNodes([].concat.apply([], pick(lineMeshes, 'parts')), scene);
    instanceNodes(pick(lineMeshes, 'arm'), scene);
    instanceNodes([].concat.apply([], pick(lineMeshes, 'strips')), scene, { still: true, glow: true });
    instanceNodes(pick(lineMeshes, 'lamp'), scene, { still: true });
    instanceNodes(pick(clouds, 'g'), scene);
    if (xmasGroup) instanceNodes(pick(xmasBulbs, 'mesh'), xmasGroup);
    lods = []; lodFar = null; scene.traverse(function (o) { if (o.isInstancedMesh && o.geometry.userData.far) lods.push({ im: o, near: o.geometry, far: o.geometry.userData.far }); else if (o.isMesh && o.userData.lod) lods.push({ m: o }); });
    raycaster.layers.enable(HIDDEN_LAYER);
    renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
  }

  /* Smart AABB Collision Registry & Smooth Axis-Sliding Resolver */
  function addCollider(x1, x2, z1, z2, h) { /* h: solid and tall enough to hide an avatar */
    if (h) OCC.push({ x1: Math.min(x1, x2), x2: Math.max(x1, x2), z1: Math.min(z1, z2), z2: Math.max(z1, z2), h: h });
    colliders.push({ x1: Math.min(x1, x2), x2: Math.max(x1, x2), z1: Math.min(z1, z2), z2: Math.max(z1, z2) }); }
  function hitsCollider(x, z, r) {
    var rad = r || 0.62;
    for (var i = 0; i < colliders.length; i++) {
      var c = colliders[i];
      if (x + rad > c.x1 && x - rad < c.x2 && z + rad > c.z1 && z - rad < c.z2) return true;
    }
    return false;
  }
  function resolveMove3D(ox, oz, nx, nz) {
    var cx = Math.max(W_MIN_X, Math.min(W_MAX_X, nx));
    var cz = Math.max(W_MIN_Z, Math.min(W_MAX_Z, nz));
    if (!hitsCollider(cx, cz, 0.58) || hitsCollider(ox, oz, 0.58)) return { x: cx, z: cz }; /* already inside (a seat at a desk): let the avatar step out */
    if (!hitsCollider(cx, oz, 0.58)) return { x: cx, z: oz };
    if (!hitsCollider(ox, cz, 0.58)) return { x: ox, z: cz };
    return { x: ox, z: oz };
  }
  /* Compute Portal-Aware Path through Wide Doorways & Central Promenade (no cutting through glass walls!) */
  var ZONE_PORTALS = {
    office:  { x: -30, z: -2.0 },
    meeting: { x: 28,  z: -2.0 },
    gemba:   { x: 0, z: 4.1 },
    qc:      { x: 0, z: 4.1 }, /* through the gate of the lines */
    rest:    { x: 46,  z: 4.1 }
  };
  /* Shortest walk around machines, desks and walls on a 1 m grid; null when there is no way */
  var walkGrid = null;
  function gridPath(x0, z0, x1, z1) {
    var nX = Math.floor(W_MAX_X - W_MIN_X) + 1, nZ = Math.floor(W_MAX_Z - W_MIN_Z) + 1, i, k;
    if (!walkGrid || walkGrid.n !== colliders.length) {
      walkGrid = { n: colliders.length, b: new Uint8Array(nX * nZ) };
      for (i = 0; i < nX * nZ; i++) walkGrid.b[i] = hitsCollider(W_MIN_X + i % nX, W_MIN_Z + Math.floor(i / nX), 0.72) ? 1 : 0;
    }
    var b = walkGrid.b, no = EXIT_X == null || (z0 < 4.1) === (z1 < 4.1) ? 0 : z1 > 4.1 ? 1 : 2, nx1 = no === 1 ? EXIT_X - 2 : GATE_X - GATE_W / 2 - 0.6, nx2 = no === 1 ? EXIT_X + 2 : GATE_X + GATE_W / 2 + 0.6;
    var shut = function (x, z) { return no && z > 3 && z < 5.2 && x > nx1 && x < nx2; }; /* in by the air shower, out by the exit */
    if (shut(x0, z0) || shut(x1, z1)) no = 0;
    function free(x, z) {
      var best = -1, bd = 1e9;
      for (var c = 0; c < nX * nZ; c++) { if (b[c]) continue; var dx = W_MIN_X + c % nX - x, dz = W_MIN_Z + Math.floor(c / nX) - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = c; } }
      return best;
    }
    function clear(ax, az, bx, bz) {
      var n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.35);
      for (var s = 1; s <= n; s++) if (hitsCollider(ax + (bx - ax) * s / n, az + (bz - az) * s / n, 0.62) || shut(ax + (bx - ax) * s / n, az + (bz - az) * s / n)) return false;
      return true;
    }
    if (clear(x0, z0, x1, z1)) return [{ x: x1, z: z1 }];
    var S = free(x0, z0), E = free(x1, z1); if (S < 0 || E < 0) return null;
    var cost = new Int32Array(nX * nZ).fill(1e9), prev = new Int32Array(nX * nZ).fill(-1), bk = [[E]], cur = 0; cost[E] = 0;
    for (; cur < bk.length && cost[S] > cur; cur++) {
      var lst = bk[cur]; if (!lst) continue;
      for (k = 0; k < lst.length; k++) {
        var c0 = lst[k]; if (cost[c0] !== cur) continue;
        var cx = c0 % nX, cz = (c0 - cx) / nX;
        for (var dz = -1; dz <= 1; dz++) for (var dx = -1; dx <= 1; dx++) {
          var px = cx + dx, pz = cz + dz, p = pz * nX + px;
          if ((!dx && !dz) || px < 0 || pz < 0 || px >= nX || pz >= nZ || b[p] || shut(W_MIN_X + px, W_MIN_Z + pz) || (dx && dz && (b[cz * nX + px] || b[pz * nX + cx]))) continue;
          var nc = cur + (dx && dz ? 14 : 10);
          if (nc < cost[p]) { cost[p] = nc; prev[p] = c0; (bk[nc] = bk[nc] || []).push(p); }
        }
      }
    }
    if (cost[S] >= 1e9) return null;
    var raw = [], at = S;
    while (at >= 0) { raw.push({ x: W_MIN_X + at % nX, z: W_MIN_Z + Math.floor(at / nX) }); at = prev[at]; }
    if (!hitsCollider(x1, z1, 0.58)) raw.push({ x: x1, z: z1 });
    var out = [], ax = x0, az = z0; i = 0;
    while (i < raw.length) { var j = raw.length - 1; while (j > i && !clear(ax, az, raw[j].x, raw[j].z)) j--; out.push(raw[j]); ax = raw[j].x; az = raw[j].z; i = j + 1; }
    return out;
  }
  function buildDoorwayPath(x0, z0, x1, z1) { return gridPath(x0, z0, x1, z1) || portalPath(x0, z0, x1, z1); }
  function portalPath(x0, z0, x1, z1) {
    var za = zoneAt3D(x0, z0).id, zb = zoneAt3D(x1, z1).id;
    if (za === zb) return [{ x: x1, z: z1 }];
    var pts = [];
    var pa = ZONE_PORTALS[za], pb = ZONE_PORTALS[zb];
    if ((za === 'office' && zb === 'meeting') || (za === 'meeting' && zb === 'office')) {
      pts.push({ x: -2.0, z: -18.0 }, { x: x1, z: z1 }); return pts;
    }
    if ((za === 'gemba' && zb === 'qc') || (za === 'qc' && zb === 'gemba')) {
      pts.push({ x: PART_X, z: DOOR_Z }, { x: x1, z: z1 }); return pts;
    }
    if ((za === 'qc' && zb === 'rest') || (za === 'rest' && zb === 'qc')) {
      pts.push({ x: 35.5, z: WAY_Z }, { x: x1, z: z1 }); return pts;
    }
    if (pa) pts.push({ x: pa.x, z: pa.z > 0 ? 1.2 : 0.8 });
    if (pb) pts.push({ x: pb.x, z: pb.z > 0 ? 1.2 : 0.8 });
    pts.push({ x: x1, z: z1 });
    return pts;
  }
  /* ---------- v302: the picture size follows the speed ----------
     Only the number of dots changes, never the camera. Slow for about 40 pictures: fewer dots; fast for a while: a few more again.
     A size that turned out too slow is not tried again for two minutes, so the picture does not swing to and fro. */
  var fit = { k: 1, top: 1, topAt: 0, t: [], last: 0, from: 0, good: 0 };
  function baseRatio() { return perfMode === 'eco' ? 1 : Math.min(2.0, W.devicePixelRatio || 1); }
  function fitSize(now) {
    var gap = now - fit.last; fit.last = now;
    if (gap > 400 || dress) { fit.t = []; fit.from = now + 1500; return; } /* just opened, back from another tab, or in the mirror */
    if (!fit.from) fit.from = now + 2500;
    if (now < fit.from) return;
    if (fit.t.push(gap) < 40) return;
    var mid = fit.t.sort(function (a, b) { return a - b; }).slice(1, 39).reduce(function (a, b) { return a + b; }, 0) / 38, base = baseRatio(), touch = isTouch(), eco = perfMode === 'eco', k = fit.k;
    var low = Math.min(1, (base > 1.4 ? 1 : 0.72) / base), slow = eco ? 40 : touch ? 30 : 18, fast = eco ? 36 : touch ? 24 : 17.3;
    if (mid < slow * 1.25) low = Math.max(low, 0.85 / Math.max(1, base / 1.5)); /* only a few pictures missed: stay sharp */
    fit.t = [];
    if (mid > slow) { fit.good = 0; if (k > low) { fit.top = Math.max(low, k - 0.05); fit.topAt = now; k = Math.max(low, k * (mid > slow * 2 ? 0.7 : 0.87)); } }
    else if (mid < fast) { if (now - fit.topAt > 120000) fit.top = 1; if (++fit.good >= 6 && k < fit.top) { fit.good = 0; k = Math.min(fit.top, k + 0.07); } }
    else fit.good = 0;
    if (Math.abs(k - fit.k) > 0.005) { fit.k = k; renderer.setPixelRatio(base * k); }
  }
  function applyPerfMode() {
    if (!renderer) return;
    var eco = (perfMode === 'eco');
    fit.k = 1; fit.top = 1; fit.t = []; fit.from = 0; renderer.setPixelRatio(baseRatio());
    renderer.shadowMap.enabled = !eco;
    if (sunLight) sunLight.castShadow = !eco;
    var pb = q('#viewVOffice [data-vo="toggle-perf"]');
    if (pb) { pb.textContent = eco ? '⚡ ประหยัด' : '💎 ภาพคม'; pb.classList.toggle('eco', eco); }
    syncRendererSize(); realSoon(600);
  }

  var camRig = { tx: -6, ty: 0, tz: 0, yaw: 0.32, pitch: 0.54, dist: 72, tyaw: 0.32, tpitch: 0.54, tdist: 72, ttx: -6, tty: 0, ttz: 0, fpYaw: 0, fpPitch: -0.04 };
  var drag = { down: false, right: false, moved: false, sx: 0, sy: 0, syaw: 0, spitch: 0, stx: 0, stz: 0 };
  var ro = null;

  function isDark() { return D.body.classList.contains('neo') && !D.body.classList.contains('holo'); }
  function currentLighting() {
    if (lightPref !== 'auto') return lightPref;
    var hr = new Date().getHours();
    return hr >= 6 && hr < 9 ? 'morn' : hr >= 9 && hr < 16 ? 'day' : hr >= 16 && hr < 19 ? 'sunset' : 'eve';
  }

  /* ---------- Anime-Realism Procedural PBR Textures & Shaders ---------- */
  function rr2d(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function mkTex(cv, rx, ry, isColor) {
    var tex = new T.CanvasTexture(cv);
    if (isColor !== false) tex.encoding = T.sRGBEncoding;
    tex.anisotropy = maxAniso;
    tex.generateMipmaps = true;
    tex.minFilter = T.LinearMipmapLinearFilter;
    tex.magFilter = T.LinearFilter;
    if (rx || ry) { tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.repeat.set(rx || 1, ry || 1); }
    return tex;
  }
  function makeNoiseBumpTex(strength) {
    var cv = D.createElement('canvas'); cv.width = 256; cv.height = 256;
    var c = cv.getContext('2d'), img = c.createImageData(256, 256), d = img.data, st = strength || 44;
    for (var i = 0; i < d.length; i += 4) {
      var v = 128 + ((Math.sin(i * 0.017) * 43758.5453) % 1) * st - st / 2;
      d[i] = d[i + 1] = d[i + 2] = Math.max(0, Math.min(255, v)); d[i + 3] = 255;
    }
    c.putImageData(img, 0, 0);
    return mkTex(cv, 6, 6, false);
  }
  function makeContactShadowTex() {
    var cv = D.createElement('canvas'); cv.width = 128; cv.height = 128;
    var c = cv.getContext('2d');
    var gr = c.createRadialGradient(64, 64, 12, 64, 64, 62);
    gr.addColorStop(0, 'rgba(15,23,42,0.42)'); gr.addColorStop(0.55, 'rgba(15,23,42,0.18)'); gr.addColorStop(1, 'rgba(15,23,42,0)');
    c.fillStyle = gr; c.fillRect(0, 0, 128, 128);
    return mkTex(cv, 0, 0, true);
  }
  function addContactAO(parent, x, y, z, w, d, opacity) {
    if (!aoShadowTex) aoShadowTex = makeContactShadowTex();
    var m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ map: aoShadowTex, transparent: true, opacity: opacity || 0.78, depthWrite: false, toneMapped: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.userData.ao = opacity || 0.78; parent.add(m);
  }
  var toonGradTex = null;
  function getToonGradTex() {
    if (toonGradTex) return toonGradTex;
    var cv = D.createElement('canvas'); cv.width = 4; cv.height = 1;
    var c = cv.getContext('2d');
    ['#687898', '#aebad0', '#e5ecf6', '#ffffff'].forEach(function (hex, i) { c.fillStyle = hex; c.fillRect(i, 0, 1, 1); });
    var tex = new T.CanvasTexture(cv);
    tex.minFilter = T.NearestFilter; tex.magFilter = T.NearestFilter; tex.generateMipmaps = false;
    toonGradTex = tex; return tex;
  }
  function makeGlowDiscTex(innerHex, outerRgba) {
    var cv = D.createElement('canvas'); cv.width = 128; cv.height = 128;
    var c = cv.getContext('2d');
    var gr = c.createRadialGradient(64, 64, 4, 64, 64, 62);
    gr.addColorStop(0, innerHex); gr.addColorStop(0.45, outerRgba); gr.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = gr; c.fillRect(0, 0, 128, 128);
    return mkTex(cv, 0, 0, true);
  }
  function makeSignSprite(text, bg, fg, border, wPx, hPx, scaleW) {
    var Hh = hPx || 104, fPx = Math.round(Hh * 0.40);
    var FONT = '"Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif';
    var mCv = D.createElement('canvas'), mCtx = mCv.getContext('2d');
    mCtx.font = '800 ' + fPx + 'px ' + FONT;
    var measured = Math.ceil(mCtx.measureText(text).width);
    var baseW = wPx || 360;
    var Ww = Math.max(baseW, measured + 96);
    var dpr = Ww > 960 ? 1.5 : 2;
    var cv = D.createElement('canvas'); cv.width = Math.round(Ww * dpr); cv.height = Math.round(Hh * dpr);
    var c = cv.getContext('2d');
    c.scale(dpr, dpr);
    c.shadowColor = 'rgba(15,23,42,0.32)'; c.shadowBlur = 14; c.shadowOffsetY = 4;
    c.fillStyle = bg || 'rgba(15,23,42,0.94)'; rr2d(c, 10, 8, Ww - 20, Hh - 18, (Hh - 18) / 2); c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = border || '#6366f1'; c.lineWidth = 4.5; c.stroke();
    c.font = '800 ' + fPx + 'px ' + FONT;
    c.fillStyle = fg || '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(text, Ww / 2, Hh / 2 + 1);
    var tex = mkTex(cv, 0, 0, true);
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthTest: true, depthWrite: false, toneMapped: false }));
    var sw = (scaleW || 8) * Math.min(1.42, Ww / Math.max(1, baseW));
    sp.scale.set(sw, sw * (Hh / Ww), 1); return sp;
  }
  /* ---------- v277: soft shapes, plain warm floors, daylight that moves with the clock ---------- */
  /* Box with round corners (seen from above) and a soft top edge, about 90 triangles; merges and instances like a normal box */
  function slabGeo(w, h, d, r, b) {
    r = Math.min(r, w / 2 - 0.001, d / 2 - 0.001); b = Math.min(b == null ? 0.08 : b, h * 0.45, r * 0.9);
    var ring = [], pos = [], nor = [], uv = [], idx = [], hy = h / 2, seg = 3, n, i;
    [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(function (c, q0) {
      for (var k = 0; k <= seg; k++) { var a = (q0 + k / seg) * Math.PI / 2; ring.push([c[0] * (w / 2 - r), c[1] * (d / 2 - r), Math.cos(a), Math.sin(a)]); }
    });
    n = ring.length;
    [[hy, r - b, 1], [hy - b, r, 0], [-hy, r, 0], [-hy, r, -1]].forEach(function (lv) {
      ring.forEach(function (p) {
        var x = p[0] + p[2] * lv[1], z = p[1] + p[3] * lv[1];
        pos.push(x, lv[0], z); nor.push(lv[2] ? 0 : p[2], lv[2], lv[2] ? 0 : p[3]); uv.push(x / w + 0.5, 0.5 - z / d);
      });
    });
    for (i = 1; i < n - 1; i++) idx.push(0, i + 1, i, 3 * n, 3 * n + i, 3 * n + i + 1);
    for (var lv = 0; lv < 2; lv++) for (i = 0; i < n; i++) { var j = (i + 1) % n, u = lv * n; idx.push(u + j, u + n + j, u + n + i, u + j, u + n + i, u + i); }
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    g.type = 'VoSlab'; g.parameters = { w: w, h: h, d: d, r: r, b: b }; return g;
  }
  /* o.rr: corner radius (0 = sharp); o.vr: radius of an upright board; left out = tables, benches and machines get soft corners by themselves */
  function softBox(w, h, d, o) {
    var rr = o.rr, vr = o.vr; delete o.rr; delete o.vr;
    if (vr) return slabGeo(w, d, h, vr, 0.04).rotateX(Math.PI / 2);
    if (rr == null) rr = (w >= 0.9 && d >= 0.9 && h <= 2.5) ? Math.min(0.34, Math.min(w, d) * 0.16) : 0;
    return rr ? slabGeo(w, h, d, rr, 0.09) : new T.BoxGeometry(w, h, d);
  }
  /* Plain floor: soft patches and very faint wide joints, so the status colours are the strongest thing on it */
  function makeSoftFloorTex(base, joint, rx, ry) {
    var cv = D.createElement('canvas'); cv.width = cv.height = 512;
    var c = cv.getContext('2d'); c.fillStyle = base; c.fillRect(0, 0, 512, 512);
    for (var i = 0; i < 22; i++) {
      var x = hashStr('sx' + i * 7) % 512, y = hashStr('sy' + i * 13) % 512, r = 70 + hashStr('sr' + i) % 90, col = i % 2 ? '255,250,240' : '120,96,70';
      [-512, 0, 512].forEach(function (ox) { [-512, 0, 512].forEach(function (oy) { /* repeats without a seam */
        if (x + ox + r < 0 || x + ox - r > 512 || y + oy + r < 0 || y + oy - r > 512) return;
        var gr = c.createRadialGradient(x + ox, y + oy, 2, x + ox, y + oy, r);
        gr.addColorStop(0, 'rgba(' + col + ',' + (i % 2 ? 0.16 : 0.05) + ')'); gr.addColorStop(1, 'rgba(' + col + ',0)');
        c.fillStyle = gr; c.fillRect(0, 0, 512, 512);
      }); });
    }
    c.strokeStyle = joint; c.lineWidth = 2;
    [0, 256, 512].forEach(function (p) { c.beginPath(); c.moveTo(p, 0); c.lineTo(p, 512); c.moveTo(0, p); c.lineTo(512, p); c.stroke(); });
    return mkTex(cv, rx || 1, ry || 1, true);
  }
  var dotTex = null;
  function getDotTex() { /* round snow flakes and light specks instead of squares */
    if (dotTex) return dotTex;
    var cv = D.createElement('canvas'); cv.width = cv.height = 32; var c = cv.getContext('2d'), g = c.createRadialGradient(16, 16, 2, 16, 16, 15);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.55, 'rgba(255,255,255,0.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(0, 0, 32, 32); dotTex = mkTex(cv, 0, 0, true); return dotTex;
  }

  /* Light through the day: colours (sky top, middle, horizon, sun glow, fog, sunlight, light from above, light from the ground) + strengths (above, sun, fill, lamps) + where the sun stands (x, y, z) */
  var LIGHT = {
    night: ['#050a18', '#0d1426', '#1c2b4a', '#5f7fb8', '#0d1730', '#9db8e6', '#8fa6d8', '#5a4a3c', 0.31, 0.29, 0.12, 1.65, -40, 74, 44],
    dawn:  ['#4f86c6', '#a9c9e6', '#ffe6bd', '#ffd98a', '#dcd6bd', '#fff3d6', '#dfe6f2', '#a08a6a', 0.44, 0.92, 0.18, 0.30, 60, 50, 50],
    day:   ['#2f6fb8', '#79b4e4', '#dcecf6', '#fff6d8', '#b9d2e2', '#ffffff', '#dbe9fb', '#a58f76', 0.50, 1.00, 0.20, 0.12, 48, 76, 44],
    gold:  ['#5b6fa8', '#d9a3b4', '#ffc27a', '#ffb347', '#d9a988', '#ffa347', '#e6cfd6', '#9a7458', 0.42, 0.98, 0.18, 0.95, -58, 44, 50],
    dusk:  ['#141c38', '#4a4a80', '#c97f7a', '#ff9d6b', '#4d4566', '#d9a08a', '#a9a0d0', '#6a5648', 0.34, 0.46, 0.15, 1.35, -54, 56, 48]
  };
  var LIGHT_BTN = { morn: '🌅 เช้า', day: '☀️ กลางวัน', sunset: '🌇 เย็น', eve: '🌙 กลางคืน' }, LIGHT_OF = { morn: 'dawn', day: 'day', sunset: 'gold', eve: 'night' };
  var LIGHT_DAY = [[0, 'night'], [330, 'night'], [375, 'dawn'], [510, 'dawn'], [600, 'day'], [930, 'day'], [1020, 'gold'], [1080, 'gold'], [1115, 'dusk'], [1155, 'night'], [1440, 'night']];
  var lightCur = null, lightGoal = null, lightCache = {};
  function lightNums(id) { /* 8 colours x 3 + 4 strengths + 3 for the sun = 31 numbers, easy to blend */
    if (lightCache[id]) return lightCache[id];
    var o = [], c = new T.Color(); LIGHT[id].forEach(function (v) { if (typeof v === 'string') { c.set(v); o.push(c.r, c.g, c.b); } else o.push(v); });
    return (lightCache[id] = o);
  }
  function lightAt(min) {
    for (var i = 1; i < LIGHT_DAY.length; i++) if (min <= LIGHT_DAY[i][0]) {
      var a = LIGHT_DAY[i - 1], b = LIGHT_DAY[i], k = (min - a[0]) / (b[0] - a[0]), x = lightNums(a[1]), y = lightNums(b[1]); k = k * k * (3 - 2 * k);
      return x.map(function (v, n) { return v + (y[n] - v) * k; });
    }
    return lightNums('night').slice();
  }
  var _white = null;
  function paintLight(v) {
    if (skyUniforms) { skyUniforms.topCol.value.fromArray(v, 0); skyUniforms.midCol.value.fromArray(v, 3); skyUniforms.horCol.value.fromArray(v, 6); skyUniforms.sunCol.value.fromArray(v, 9); }
    scene.fog.color.fromArray(v, 12); sunLight.color.fromArray(v, 15); hemiLight.color.fromArray(v, 18); hemiLight.groundColor.fromArray(v, 21);
    sunLight.position.set(v[28], v[29], v[30]); if (skyUniforms) { skyUniforms.sunDir.value.copy(sunLight.position).normalize(); skyUniforms.night.value = Math.max(0, Math.min(1, (v[27] - 1.1) / 0.55)); }
    if (cloudMat) cloudMat.color.setRGB(v[6], v[7], v[8]).lerp(_white || (_white = new T.Color(0xffffff)), 0.55 - 0.45 * Math.max(0, (v[27] - 0.6) / 1.05));
    nightDim.forEach(function (m) { m.color.setScalar(1 - 0.62 * Math.max(0, Math.min(1, (v[27] - 0.12) / 1.53))); });
    hemiLight.intensity = v[24]; sunLight.intensity = v[25]; fillLight.intensity = v[26];
    lampK.value = Math.max(0, Math.min(1, (v[27] - 0.12) / 1.53)); indoorLights.forEach(function (m) { m.opacity = m.userData.top * lampK.value; m.visible = m.opacity > 0.01; });
  }
  /* now = straight to it (first picture, or motion switched off); otherwise the light glides there in about two seconds */
  function applyLightingMode(now) {
    if (!scene || !T) return;
    var d = new Date();
    lightGoal = lightPref !== 'auto' ? lightNums(LIGHT_OF[lightPref] || 'day') : lightAt(d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60);
    if (now || !lightCur || !motionOn()) { lightCur = lightGoal.slice(); paintLight(lightCur); lightGoal = null; setEnv(lightCur); }
  }
  function stepLight(dt) {
    if (!lightGoal) return;
    var k = 1 - Math.exp(-dt * 2.2), far = 0;
    lightCur = lightCur.map(function (v, i) { var g = lightGoal[i], e = Math.abs(g - v) / (i > 27 ? 60 : 1); if (e > far) far = e; return v + (g - v) * k; });
    if (far < 0.12) setEnv(lightGoal);
    if (far < 0.002) { lightCur = lightGoal.slice(); lightGoal = null; }
    paintLight(lightCur);
  }

  /* ---------- v277: small signs of life ----------
     Blink, breathe, turn the head to somebody near, now and then a stretch. Body language only:
     it is random and says nothing about what a person is really doing. All of it stops when motion is switched off. */
  function turnTo(from, to) { return Math.atan2(Math.sin(to - from), Math.cos(to - from)); }
  function setLids(e, shut) { var m = e.skull.material, t = shut ? e.lids : e.face; if (m.map !== t) { m.map = t; m.emissiveMap = t; } }
  function newLife(now) { return { s: Math.random() * 6.28, blink: now + Math.random() * 4000, open: 0, y: 0, p: 0, gy: 0, gp: 0, until: 0, scan: 0, who: null, stretch: now + 12000 + Math.random() * 40000 }; }
  /* e: avatar parts; o: { x, z, yaw, busy (walking), others: [{x, z}], anim } */
  function stepHead(e, o, now, dt) {
    var L = e.life || (e.life = newLife(now)), h = e.head;
    if (!o.anim) { if (L.y || L.p || L.open) { L.y = L.p = L.open = 0; L.who = null; } setLids(e, false); h.rotation.set(0, 0, 0); h.position.y = HEAD_Y; return L; }
    if (L.open && now >= L.open) { L.open = 0; setLids(e, false); }
    if (!L.open && now >= L.blink) { L.open = now + 130; L.blink = now + (Math.random() < 0.15 ? 330 : 2200 + Math.random() * 3800); setLids(e, true); }
    if (now >= L.scan) { /* four times a second: who is near and in front? */
      L.scan = now + 250; var best = null, bd = 7.5;
      if (!o.busy) o.others.forEach(function (p) { var d = Math.hypot(p.x - o.x, p.z - o.z); if (d > 0.3 && d < bd && Math.abs(turnTo(o.yaw, Math.atan2(p.x - o.x, p.z - o.z))) < 1.75) { bd = d; best = p; } });
      if (best && best.id !== L.seen && bd < 6) { L.who = best; L.until = now + 2200 + Math.random() * 2600; } /* somebody new: look at once */
      L.seen = best ? best.id : null;
      if (L.who && (o.busy || !best)) { L.who = null; L.until = 0; }
      if (now >= L.until) {
        if (best && !L.who && Math.random() < 0.6) { L.who = best; L.until = now + 1800 + Math.random() * 2600; }
        else { L.who = null; L.gy = Math.random() < 0.55 ? 0 : (Math.random() - 0.5) * 1.1; L.gp = (Math.random() - 0.4) * 0.16; L.until = now + 1600 + Math.random() * 4200; }
      }
    }
    var ty = o.busy ? 0 : L.gy, tp = o.busy ? 0 : L.gp;
    if (L.who) { ty = Math.max(-1.1, Math.min(1.1, turnTo(o.yaw, Math.atan2(L.who.x - o.x, L.who.z - o.z)))); tp = 0; }
    var k = Math.min(1, dt * 6); L.y += (ty - L.y) * k; L.p += (tp - L.p) * k;
    h.rotation.set(L.p, L.y, Math.sin(now / 1900 + L.s) * 0.02); h.position.y = HEAD_Y + Math.sin(now / 620 + L.s) * 0.004;
    return L;
  }
  function stepRest(entry, a, now, dt, anim, sitting) {
    var L = stepHead(entry, { x: a.x, z: a.z, yaw: entry.group.rotation.y, busy: a._moving, others: actors.filter(function (b) { return b !== a; }), anim: anim }, now, dt);
    var b = entry.body, still = anim && !a._moving;
    if (!still) { b.rotation.set(a._moving && anim ? 0.12 : sitting ? 0.05 : 0, 0, 0); L.stretch = Math.max(L.stretch, now + 6000); return; }
    var br = Math.sin(now / 620 + L.s), sway = Math.sin(now / 2300 + L.s);
    b.rotation.set(sitting ? 0.05 + br * 0.006 : br * 0.006, sway * 0.05, sitting ? 0 : sway * 0.012);
    if (!sitting) { entry.armL.rotation.z -= br * 0.012; entry.armR.rotation.z += br * 0.012; entry.legL.rotation.z -= sway * 0.012; entry.legR.rotation.z -= sway * 0.012; } /* the feet stay where they are */
    if (!a.online || a.hand || (sitting && a.sitAct)) return; /* people who are not here do not stretch */
    var t = (now - L.stretch) / 2600;
    if (t >= 1) L.stretch = now + 25000 + Math.random() * 35000;
    else if (t > 0) { var up = Math.sin(t * Math.PI); up = up * up; entry.armL.rotation.x += (-2.9 - entry.armL.rotation.x) * up; entry.armR.rotation.x += (-2.9 - entry.armR.rotation.x) * up; entry.foreL.rotation.x += (-0.5 - entry.foreL.rotation.x) * up; entry.foreR.rotation.x += (-0.5 - entry.foreR.rotation.x) * up; entry.head.rotation.x -= up * 0.22; }
  }

  function makeHerringboneWoodTex() {
    var cv = D.createElement('canvas'); cv.width = 512; cv.height = 512;
    var c = cv.getContext('2d'); c.fillStyle = '#9a6b39'; c.fillRect(0, 0, 512, 512);
    var cols = ['#b07d45', '#a87540', '#a06e3a', '#ba884e'];
    for (var row = 0; row < 16; row++) {
      var y = row * 32, off = (row % 2) * 64;
      for (var col = -1; col < 5; col++) {
        var x = col * 128 + off;
        c.fillStyle = cols[(row * 3 + col + 4) % 4]; c.fillRect(x + 1, y + 1, 126, 30);
        c.fillStyle = 'rgba(92,51,23,0.06)'; c.fillRect(x + 1, y + 10, 126, 2.5); c.fillRect(x + 1, y + 21, 126, 1.8);
        c.fillStyle = 'rgba(255,244,224,0.12)'; c.fillRect(x + 1, y + 4, 126, 2);
        c.strokeStyle = 'rgba(78,44,18,0.13)'; c.lineWidth = 1.4; c.strokeRect(x + 0.5, y + 0.5, 127, 31);
      }
    }
    return mkTex(cv, 6, 4, true);
  }
  function makeLushGrassTex() {
    var cv = D.createElement('canvas'); cv.width = 512; cv.height = 512;
    var c = cv.getContext('2d');
    var gr = c.createLinearGradient(0, 0, 512, 512);
    gr.addColorStop(0, '#7ea04d'); gr.addColorStop(0.5, '#86a855'); gr.addColorStop(1, '#7ea04d');
    c.fillStyle = gr; c.fillRect(0, 0, 512, 512);
    /* Crisp anime grass blade tufts & tiny garden blossoms */
    var bladeCols = ['#547c38', '#5f8640', '#96b765', '#a3c274', '#6b9443'];
    for (var i = 0; i < 620; i++) {
      var bx = (hashStr('gx' + i) % 512), by = (hashStr('gy' + i) % 512);
      c.strokeStyle = bladeCols[i % bladeCols.length]; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + ((i % 3) - 1) * 4, by - 9 - (i % 7)); c.stroke();
    }
    for (var f = 0; f < 34; f++) {
      var fx = (hashStr('fx' + f) % 480) + 16, fy = (hashStr('fy' + f) % 480) + 16;
      c.fillStyle = f % 3 === 0 ? '#fef08a' : '#ffffff';
      c.beginPath(); c.arc(fx, fy, 3.2, 0, Math.PI * 2); c.fill();
    }
    return mkTex(cv, 3, 5, true);
  }
  function makeUmbrellaStripeTex(c1, c2) {
    var cv = D.createElement('canvas'); cv.width = 512; cv.height = 256;
    var c = cv.getContext('2d');
    for (var i = 0; i < 16; i++) {
      c.fillStyle = i % 2 === 0 ? c1 : c2;
      c.fillRect(i * 32, 0, 32, 256);
    }
    c.fillStyle = c1; c.fillRect(0, 224, 512, 32);
    return mkTex(cv, 1, 1, true);
  }
  function makeWoodSlatsTex() {
    var cv = D.createElement('canvas'); cv.width = 512; cv.height = 256;
    var c = cv.getContext('2d'); c.fillStyle = '#29180d'; c.fillRect(0, 0, 512, 256);
    for (var x = 0; x < 512; x += 16) {
      var gr = c.createLinearGradient(x, 0, x + 12, 0);
      gr.addColorStop(0, '#9a6234'); gr.addColorStop(0.5, '#c48a54'); gr.addColorStop(1, '#7c4b23');
      c.fillStyle = gr; c.fillRect(x + 2, 0, 11, 256);
    }
    return mkTex(cv, 6, 1, true);
  }
  function makeSecondaryMonitorTex() {
    if (secScreenTex) return secScreenTex;
    var cv = D.createElement('canvas'); cv.width = 512; cv.height = 300;
    var c = cv.getContext('2d');
    var gr = c.createLinearGradient(0, 0, 512, 300); gr.addColorStop(0, '#0f172a'); gr.addColorStop(1, '#1e293b');
    c.fillStyle = gr; c.fillRect(0, 0, 512, 300);
    c.fillStyle = '#0ea5e9'; c.fillRect(0, 0, 512, 36);
    c.fillStyle = '#ffffff'; c.font = '800 16px "Segoe UI",sans-serif'; c.fillText('QE Analytics · ABS Quality Live', 14, 23);
    c.fillStyle = 'rgba(255,255,255,0.08)'; rr2d(c, 16, 48, 232, 112, 10); c.fill(); rr2d(c, 264, 48, 232, 112, 10); c.fill(); rr2d(c, 16, 174, 480, 108, 10); c.fill();
    [48, 72, 60, 86, 78, 92].forEach(function (v, i) { c.fillStyle = i % 2 ? '#38bdf8' : '#818cf8'; rr2d(c, 32 + i * 32, 148 - v * 0.85, 20, v * 0.85, 4); c.fill(); });
    c.strokeStyle = '#34d399'; c.lineWidth = 4; c.beginPath(); c.moveTo(282, 134); c.lineTo(324, 110); c.lineTo(368, 118); c.lineTo(416, 84); c.lineTo(476, 74); c.stroke();
    c.fillStyle = '#22c55e'; c.fillRect(32, 198, 180, 13); c.fillStyle = '#f59e0b'; c.fillRect(32, 222, 130, 13); c.fillStyle = '#38bdf8'; c.fillRect(32, 246, 220, 13);
    c.fillStyle = '#f8fafc'; c.font = '700 14px "Segoe UI",sans-serif';
    c.fillText('OEE 92.4%', 290, 210); c.fillText('Q-Patrol On-plan', 290, 234); c.fillText('PCR Status OK', 290, 258);
    secScreenTex = mkTex(cv, 0, 0, true); return secScreenTex;
  }

  /* High-res face, one picture per mood: '' gentle, glad (free), focus, firm (busy with a problem), nap (break) */
  var faceTexCache = {};
  function skinTone(hex) { return mixHex(hex || '#fde6d2', '#e79a68', 0.3); } /* the tone mapping of the scene pales light colours */
  function makeAnimeFaceTex(skinHex, eyeColHex, isFem, shut, mood) {
    mood = mood || ''; if (mood === 'nap') shut = true;
    skinHex = skinTone(skinHex); if (eyeColHex === '#ef4444') eyeColHex = '#a0522d'; else if (eyeColHex === '#e5e7eb') eyeColHex = '#5b7083'; /* a red or white shirt does not give red or white eyes */
    var key = skinHex + '|' + eyeColHex + '|' + (isFem ? 'f' : 'm') + (shut ? '|shut' : '') + '|' + mood;
    if (faceTexCache[key]) return faceTexCache[key];
    var cv = D.createElement('canvas'); cv.width = 512; cv.height = 256;
    var c = cv.getContext('2d');
    c.fillStyle = skinHex || '#fde6d2'; c.fillRect(0, 0, 512, 256);
    /* Front of SphereGeometry UV is centered at u = 0.5 (x = 256) with skull.rotation.y = -PI/2 -> exact +Z front! */
    var cx = 256, cy = 138, lash = isFem ? 6.2 : 5.2;
    c.lineCap = 'round'; c.lineJoin = 'round';
    /* Soft rosy cheeks */
    [-64, 64].forEach(function (ox) {
      var bg = c.createRadialGradient(cx + ox, cy + 20, 3, cx + ox, cy + 20, 28);
      bg.addColorStop(0, mood === 'nap' ? 'rgba(251,113,133,0.62)' : 'rgba(251,113,133,0.48)'); bg.addColorStop(1, 'rgba(251,113,133,0)');
      c.fillStyle = bg; c.beginPath(); c.arc(cx + ox, cy + 20, 28, 0, Math.PI * 2); c.fill();
    });
    [-40, 40].forEach(function (ox) {
      var ex = cx + ox, ey = cy - 4, s = ox < 0 ? -1 : 1; /* s: outer side of this eye */
      /* Brows carry most of the mood */
      c.strokeStyle = '#3b2416'; c.lineWidth = mood === 'focus' || mood === 'firm' ? 4.8 : 3.8; c.beginPath();
      if (mood === 'firm') { c.moveTo(ex - s * 17, ey - 24); c.quadraticCurveTo(ex, ey - 31, ex + s * 17, ey - 31); }
      else if (mood === 'focus') { c.moveTo(ex - s * 17, ey - 26); c.quadraticCurveTo(ex + s * 3, ey - 34, ex + s * 17, ey - 29); }
      else if (mood === 'glad') { c.moveTo(ex - 16, ey - 31); c.quadraticCurveTo(ex, ey - 38, ex + 16, ey - 31); }
      else { c.moveTo(ex - 16, ey - 28); c.quadraticCurveTo(ex, ey - 33, ex + 16, ey - 28); }
      c.stroke();
      c.strokeStyle = '#1e1b4b'; c.lineWidth = lash;
      if (shut) { /* blink: a closed lid; on a break: smiling eyes */
        c.beginPath();
        if (mood === 'nap') { c.lineWidth = lash + 0.6; c.arc(ex, ey + 12, 18, Math.PI * 1.16, Math.PI * 1.84); } else c.arc(ex, ey - 6, 19, Math.PI * 0.16, Math.PI * 0.84);
        c.stroke(); return;
      }
      c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(ex, ey, 20, 23, 0, 0, Math.PI * 2); c.fill();
      var ig = c.createLinearGradient(ex, ey - 20, ex, ey + 20);
      ig.addColorStop(0, '#0f172a'); ig.addColorStop(0.5, eyeColHex || '#312e81'); ig.addColorStop(1, '#38bdf8');
      c.fillStyle = ig; c.beginPath(); c.ellipse(ex, ey + 1, 16, 19.5, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.ellipse(ex, ey + 1, 8, 10, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(ex - 6, ey - 7, 5.8, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(ex + 5.5, ey + 7, 2.8, 0, Math.PI * 2); c.fill();
      if (mood === 'focus') { /* a four-point sparkle */
        c.beginPath(); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, r = i % 2 ? 2.2 : 8.4; c[i ? 'lineTo' : 'moveTo'](ex + 5.5 + Math.sin(a) * r, ey - 5 - Math.cos(a) * r); } c.closePath(); c.fill();
      }
      var lid = mood === 'focus' ? 9 : mood === 'firm' ? 7 : 0; /* a lowered upper lid */
      if (lid) {
        c.save(); c.beginPath(); c.ellipse(ex, ey, 22, 25, 0, 0, Math.PI * 2); c.clip(); c.fillStyle = skinHex || '#fde6d2'; c.fillRect(ex - 26, ey - 28, 52, 28 - 23 + lid); c.restore();
        c.strokeStyle = '#1e1b4b'; c.lineWidth = lash + 0.6; c.beginPath(); c.moveTo(ex - s * 17, ey - 23 + lid + (mood === 'firm' ? 3 : 1)); c.quadraticCurveTo(ex, ey - 26 + lid, ex + s * 19, ey - 20 + lid); c.stroke();
      } else {
        c.beginPath(); c.arc(ex, ey + 2, 21, Math.PI * 1.10, Math.PI * 1.90); c.stroke();
        if (isFem) { c.lineWidth = 3.4; c.beginPath(); c.moveTo(ex + s * 19, ey - 8); c.lineTo(ex + s * 25, ey - 13); c.stroke(); }
      }
    });
    /* Nose and mouth */
    c.fillStyle = 'rgba(180,100,72,0.45)'; c.beginPath(); c.arc(cx, cy + 14, 2.8, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#9a3412'; c.lineWidth = 4.4;
    if (mood === 'glad') { /* open smile */
      var lips = function () { c.beginPath(); c.moveTo(cx - 14, cy + 25); c.quadraticCurveTo(cx, cy + 29, cx + 14, cy + 25); c.quadraticCurveTo(cx + 11, cy + 42, cx, cy + 42); c.quadraticCurveTo(cx - 11, cy + 42, cx - 14, cy + 25); c.closePath(); };
      lips(); c.fillStyle = '#9f1239'; c.fill(); c.save(); c.clip(); c.fillStyle = '#fb7185'; c.beginPath(); c.ellipse(cx, cy + 43, 9, 7, 0, 0, Math.PI * 2); c.fill(); c.restore(); c.lineWidth = 3.2; lips(); c.stroke();
    } else {
      c.beginPath();
      if (mood === 'firm') { c.moveTo(cx - 9, cy + 32); c.lineTo(cx + 9, cy + 32); }
      else if (mood === 'focus') { c.moveTo(cx - 10, cy + 30); c.quadraticCurveTo(cx + 2, cy + 35, cx + 11, cy + 28); }
      else c.arc(cx, cy + 20, 15, 0.22 * Math.PI, 0.78 * Math.PI);
      c.stroke();
    }
    var tex = mkTex(cv, 0, 0, true);
    faceTexCache[key] = tex; return tex;
  }

  /* ---------- v281: character kit ----------
     All pieces of one moving part (body, leg, arm, head) are painted into ONE mesh with a colour per corner and a thin dark outline,
     so a new outfit or hair style never costs extra draw calls. The screen shows the colour that was picked. */
  var INK = '#2a2350', RAD = Math.PI / 180, vcToon = null, linCache = {}, unitGeo = {}, _km = null;
  var pbrM = null;
  function vcMat() { /* still pieces of the lines and the campus, as before: measured 1 to 2 ms faster than a standard material. People, pets and desk things use pbrMat() */
    if (!vcToon) { vcToon = new T.MeshToonMaterial({ color: '#ffffff', vertexColors: true, gradientMap: getToonGradTex() }); vcToon.userData.keep = 1; }
    return vcToon;
  }
  var clearM = null;
  function clearMat() { if (!clearM) { clearM = new T.MeshStandardMaterial({ color: '#ffffff', vertexColors: true, roughness: 0.06, metalness: 0, envMapIntensity: 1.25, transparent: true, opacity: 0.26, depthWrite: false }); clearM.userData.keep = 1; } return clearM; }
  function pbrMat() { /* roughness, metalness, reflection and light of its own per corner: people, pets, things on the desks */
    if (!pbrM) { pbrM = new T.MeshStandardMaterial({ color: '#ffffff', vertexColors: true }); pbrM.onBeforeCompile = bakedShader; pbrM.userData.keep = 1; }
    return pbrM;
  }
  function lin(hex) { var c = linCache[hex]; if (!c) { var k = new T.Color(hex).convertSRGBToLinear(); c = linCache[hex] = [k.r, k.g, k.b]; } return c; }
  function mixHex(a, b, k) { return '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString(); }
  function dk(hex, k) { return mixHex(hex, '#0f172a', k); }
  function lt(hex, k) { return mixHex(hex, '#ffffff', k); }
  function unit(k) { /* shapes of size 1, made once */
    if (unitGeo[k]) return unitGeo[k];
    return (unitGeo[k] = k === 'skull' ? new T.SphereGeometry(1, 28, 20) : k === 'orb' ? new T.SphereGeometry(1, 18, 12) : k === 'ball' ? new T.SphereGeometry(1, 12, 8) : k === 'lump' ? new T.SphereGeometry(1, 10, 6) : k === 'bead' ? new T.SphereGeometry(1, 8, 6) : k === 'dome' ? new T.SphereGeometry(1, 22, 7, 0, Math.PI * 2, 0, Math.PI / 2) :
      k === 'box' ? new T.BoxGeometry(1, 1, 1) : k === 'can' ? new T.CylinderGeometry(1, 1, 1, 18) : k === 'cone' ? new T.ConeGeometry(1, 1, 10) : k === 'disc' ? new T.CircleGeometry(1, 9) : k === 'puck' ? new T.CylinderGeometry(1, 1, 1, 10) : k === 'roll' ? new T.CylinderGeometry(1, 1, 1, 6) : k === 'coil' ? new T.TorusGeometry(1, 0.2, 4, 8) : k === 'loop' ? loopGeo() : k === 'lid' ? lidGeo() : k === 'tile' ? new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2) : new T.TorusGeometry(1, 0.14, 6, 20));
  }
  /* For the tiny work in the boxes, seen from above only: a coil without its underside, a box without its bottom */
  function loopGeo() {
    var p = [], idx = [], S = 6; for (var i = 0; i < S; i++) { var a = i / S * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); p.push(c * 0.78, s * 0.78, 0, c, s, -0.2, c * 1.22, s * 1.22, 0); }
    for (i = 0; i < S; i++) for (var j = 0; j < 2; j++) { var q0 = i * 3 + j, q1 = ((i + 1) % S) * 3 + j; idx.push(q0, q1 + 1, q0 + 1, q0, q1, q1 + 1); }
    return makeGeo(p, null, idx);
  }
  function lidGeo() { var g = new T.BoxGeometry(1, 1, 1), ix = Array.prototype.slice.call(g.index.array); ix.splice(18, 6); g.setIndex(ix); g.clearGroups(); return g; } /* faces: +x -x +y -y +z -z */
  function newPen(fine) { var p = { p: [], n: [], c: [], i: [] }; if (fine) { p.r = []; p.e = []; p.rm = MT.cloth; p.em = null; } return p; } /* fine: no outline, a surface per corner */
  var _w0 = [0, 0, 0], _w1 = [0, 0, 0], _w2 = [0, 0, 0];
  function warpAt(f, x, y, z, n) { /* bends one corner and its normal (n is changed) */
    var h = 0.012, a = [], k; for (k = 0; k < 3; k++) { f(x + (k === 0 ? h : 0), y + (k === 1 ? h : 0), z + (k === 2 ? h : 0), _w1); f(x - (k === 0 ? h : 0), y - (k === 1 ? h : 0), z - (k === 2 ? h : 0), _w2); a.push(_w1[0] - _w2[0], _w1[1] - _w2[1], _w1[2] - _w2[2]); }
    var X = n.x, Y = n.y, Z = n.z; n.set((a[4] * a[8] - a[5] * a[7]) * X + (a[7] * a[2] - a[8] * a[1]) * Y + (a[1] * a[5] - a[2] * a[4]) * Z, (a[5] * a[6] - a[3] * a[8]) * X + (a[8] * a[0] - a[6] * a[2]) * Y + (a[2] * a[3] - a[0] * a[5]) * Z, (a[3] * a[7] - a[4] * a[6]) * X + (a[6] * a[1] - a[7] * a[0]) * Y + (a[0] * a[4] - a[1] * a[3]) * Z).normalize(); f(x, y, z, _w0);
  }
  /* at [x,y,z], rot [x,y,z] in degrees, size number or [x,y,z], ink = outline width (0 = none), col null = only the outline,
     col function = colour by height; geo.userData.shade = darker places (0..1 per corner) */
  function paint(pen, geo, col, at, rot, size, ink) {
    if (!_km) _km = { m: new T.Matrix4(), q: new T.Quaternion(), e: new T.Euler(), v: new T.Vector3(), s: new T.Vector3(), n: new T.Matrix3() };
    if (typeof geo === 'string') geo = unit(geo); if (pen.r) { if (!col) return; ink = 0; }
    var k = _km, P = geo.attributes.position.array, N = geo.attributes.normal.array, I = geo.index.array, cnt = P.length / 3, base = pen.p.length / 3, sh = geo.userData.shade, rgb = typeof col === 'function' ? null : lin(col || INK), S = size == null ? 1 : size, i;
    if (typeof S === 'number') S = [S, S, S]; rot = rot || [0, 0, 0]; at = at || [0, 0, 0];
    k.m.compose(k.v.set(at[0], at[1], at[2]), k.q.setFromEuler(k.e.set(rot[0] * RAD, rot[1] * RAD, rot[2] * RAD)), k.s.set(S[0], S[1], S[2])); if (pen.base) k.m.premultiply(pen.base); k.n.getNormalMatrix(k.m);
    for (i = 0; i < cnt; i++) {
      var px = k.v.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]).applyMatrix4(k.m).x, py = k.v.y, pz = k.v.z, h = rgb || col(py); if (pen.tint) h = pen.tint(px, py, pz, h);
      k.v.set(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]).applyMatrix3(k.n).normalize(); if (pen.warp) { warpAt(pen.warp, px, py, pz, k.v); px = _w0[0]; py = _w0[1]; pz = _w0[2]; } pen.p.push(px, py, pz); pen.n.push(k.v.x, k.v.y, k.v.z);
      if (pen.rig) pen.rig(py, pen); if (pen.r) { pen.r.push(pen.rm[0], pen.rm[1], pen.rm[2]); if (pen.em) pen.e.push(pen.em[0], pen.em[1], pen.em[2], pen.em[3]); else pen.e.push(0, 0, 0, 0); }
      var f = sh ? 1 - sh[i] : 1; pen.c.push(h[0] * f, h[1] * f, h[2] * f);
    }
    var turn = S[0] * S[1] * S[2] < 0;
    if (col) for (i = 0; i < I.length; i += 3) pen.i.push(base + I[i], base + I[i + (turn ? 2 : 1)], base + I[i + (turn ? 1 : 2)]);
    if (ink) { /* the same shape a little bigger and inside out: only its far side is seen, as a line round the piece */
      var b2 = base + cnt, o = lin(INK), thin = pen.ink && rgb && rgb[0] * 0.3 + rgb[1] * 0.6 + rgb[2] * 0.1 < 0.12;
      for (i = 0; i < cnt; i++) {
        if (thin) pen.ink[b2 + i] = 1; var a = (base + i) * 3; pen.p.push(pen.p[a] + pen.n[a] * ink, pen.p[a + 1] + pen.n[a + 1] * ink, pen.p[a + 2] + pen.n[a + 2] * ink);
        pen.n.push(pen.n[a], pen.n[a + 1], pen.n[a + 2]); pen.c.push(o[0], o[1], o[2]);
      }
      for (i = 0; i < I.length; i += 3) pen.i.push(b2 + I[i], b2 + I[i + (turn ? 1 : 2)], b2 + I[i + (turn ? 2 : 1)]);
    }
  }
  function penMesh(pen, parent, shadow) {
    if (pen.sub) { var tiny = pen.sub; pen.sub = null; var tm = penMesh(tiny, parent, false); if (tiny.far && tm) { tm.userData.lod = 'near'; penMesh(tiny.far, parent, false).userData.lod = 'far'; } } /* too small to throw a shadow */
    if (pen.glass) { var cg = new T.Mesh(penGeo(pen.glass), clearMat()); cg.renderOrder = 1; cg.userData.voMerged = 1; if (parent) parent.add(cg); } /* what you can see through */
    if (!pen.i.length) return null;
    var m = new T.Mesh(penGeo(pen), pen.r ? pbrMat() : vcMat()); m.castShadow = !!shadow; if (parent) parent.add(m); return m;
  }
  function penGeo(pen) {
    var g = new T.BufferGeometry(), F = T.Float32BufferAttribute;
    g.setAttribute('position', new F(pen.p, 3)); g.setAttribute('normal', new F(pen.n, 3)); g.setAttribute('color', new F(pen.c, 3)); g.setIndex(pen.i);
    if (pen.r) { g.setAttribute('aRM', new F(pen.r, 3)); g.setAttribute('aEm', new F(pen.e, 4)); }
    if (pen.b) { g.setAttribute('skinIndex', new T.Uint16BufferAttribute(pen.b, 4)); g.setAttribute('skinWeight', new F(pen.w, 4)); }
    return g;
  }
  function makeGeo(p, n, i) {
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(i);
    if (n) g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); else g.computeVertexNormals();
    return g;
  }
  function radAt(prof, y) {
    for (var i = 1; i < prof.length; i++) if (y >= prof[i][0]) { var a = prof[i - 1], b = prof[i], k = (y - b[0]) / (a[0] - b[0]); return b[1] + (a[1] - b[1]) * Math.max(0, Math.min(1, k)); }
    return prof[prof.length - 1][1];
  }
  /* Round shape from a list [height, radius] (top first). o.a0 / o.a1 (degrees from the front, or a function of 0..1 from top to bottom)
     cut a patch out of the same surface: collars, ties, pockets and letters are painted on that way */
  function tube(prof, o) {
    o = o || {}; var ex = o.ex || 1, ez = o.ez || 1, y0 = o.y0 == null ? prof[0][0] : o.y0, y1 = o.y1 == null ? prof[prof.length - 1][0] : o.y1, lift = o.lift || 0;
    var fa = typeof o.a0 === 'function' ? o.a0 : null, fb = typeof o.a1 === 'function' ? o.a1 : null, A0 = o.a0 == null ? -180 : o.a0, A1 = o.a1 == null ? 180 : o.a1;
    var span = fa || fb ? 60 : A1 - A0, na = o.na || Math.max(1, Math.ceil(span / 18)), ys = [], i, j, p = [], n = [], idx = [];
    if (o.ny) for (j = 0; j <= o.ny; j++) ys.push(y0 + (y1 - y0) * j / o.ny);
    else { ys = [y0]; prof.forEach(function (r) { if (r[0] < y0 - 0.004 && r[0] > y1 + 0.004) ys.push(r[0]); }); ys.push(y1); }
    ys.forEach(function (y) {
      var t = (y0 - y) / (y0 - y1 || 1), r = radAt(prof, y) + lift, sl = (radAt(prof, y + 0.03) - radAt(prof, y - 0.03)) / 0.06, a = fa ? fa(t) : A0, b = fb ? fb(t) : A1;
      for (i = 0; i <= na; i++) {
        var w = (a + (b - a) * i / na) * RAD, s = Math.sin(w), c = Math.cos(w); p.push(s * r * ex, y, c * r * ez);
        var nx = ez * s, ny = -ex * ez * sl, nz = ex * c, l = Math.hypot(nx, ny, nz) || 1; n.push(nx / l, ny / l, nz / l);
      }
    });
    for (j = 0; j < ys.length - 1; j++) for (i = 0; i < na; i++) { var q0 = j * (na + 1) + i, q1 = q0 + na + 1; idx.push(q0, q1, q1 + 1, q0, q1 + 1, q0 + 1); }
    return makeGeo(p, n, idx);
  }
  /* Tail, lock of hair, handle: a soft tube through the points [x, y, z, radius] */
  function limb(pts, seg, sub) {
    seg = seg || 8;
    if (sub) { /* rounder: extra points on a smooth curve */
      var cu = new T.CatmullRomCurve3(pts.map(function (q) { return new T.Vector3(q[0], q[1], q[2]); })), N = (pts.length - 1) * sub, out = [];
      for (var z = 0; z <= N; z++) { var c0 = cu.getPoint(z / N), f = z / sub, lo = Math.min(pts.length - 2, Math.floor(f)), e = f - lo; e = e * e * (3 - 2 * e); out.push([c0.x, c0.y, c0.z, pts[lo][3] + (pts[lo + 1][3] - pts[lo][3]) * e]); }
      pts = out;
    }
    var V = T.Vector3, p = [], idx = [], u = null, prev = null, i, j, n = pts.length;
    for (i = 0; i < n; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], d = new V(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
      if (!u) u = Math.abs(d.y) > 0.9 ? new V(1, 0, 0) : new V(0, 1, 0); else u = prev;
      u = u.clone().sub(d.clone().multiplyScalar(u.dot(d))).normalize(); prev = u; var w = new V().crossVectors(d, u);
      for (j = 0; j < seg; j++) { var t = j / seg * Math.PI * 2, c = Math.cos(t) * pts[i][3], s = Math.sin(t) * pts[i][3]; p.push(pts[i][0] + u.x * c + w.x * s, pts[i][1] + u.y * c + w.y * s, pts[i][2] + u.z * c + w.z * s); }
    }
    for (i = 0; i < n - 1; i++) for (j = 0; j < seg; j++) { var k = (j + 1) % seg, A = i * seg + j, B = i * seg + k; idx.push(A, B, B + seg, A, B + seg, A + seg); }
    [0, n - 1].forEach(function (e) { var c0 = p.length / 3; p.push(pts[e][0], pts[e][1], pts[e][2]); for (j = 0; j < seg; j++) { var k = (j + 1) % seg; if (e) idx.push(c0, e * seg + j, e * seg + k); else idx.push(c0, k, j); } });
    return makeGeo(p, null, idx);
  }
  /* A ring of fur: r thick, n tufts */
  function fur(R, r, n) {
    var p = [], idx = [], N = n * 2, S = 6, i, j;
    for (i = 0; i < N; i++) { var w = i / N * Math.PI * 2, t = i % 2 ? r * 0.7 : r; for (j = 0; j < S; j++) { var u = j / S * Math.PI * 2, q = R + Math.cos(u) * t; p.push(Math.sin(w) * q, Math.sin(u) * t, Math.cos(w) * q); } }
    for (i = 0; i < N; i++) for (j = 0; j < S; j++) { var a = i * S + j, b = i * S + (j + 1) % S, c = ((i + 1) % N) * S + j, d = ((i + 1) % N) * S + (j + 1) % S; idx.push(a, c, d, a, d, b); }
    return makeGeo(p, null, idx);
  }
  /* Hair is one shell round the head. line = its edge, drawn by hand per style: [degrees from the front, degrees down from the crown].
     o.r radius, o.puff(angle, degrees down, 0..1 along the strand) = extra volume */
  function shell(line, o) {
    o = o || {}; var az = [], i, j, k, m = o.m || 7, R = o.r || 0.585, p = [0, R + (o.puff ? o.puff(0, 0, 0) : 0), 0], idx = [], shade = [0];
    for (i = 0; i < line.length; i++) {
      var A = line[i], B = line[(i + 1) % line.length], da = (i + 1 < line.length ? B[0] : B[0] + 360) - A[0], n0 = Math.max(1, Math.ceil(da / (o.da || 12)));
      for (k = 0; k < n0; k++) az.push([A[0] + da * k / n0, A[1] + (B[1] - A[1]) * k / n0]);
    }
    var n = az.length, str = o.strand || 0, cut = az.map(function (z, q) { return Math.max(0, Math.min(1, ((az[(q + n - 1) % n][1] + az[(q + 1) % n][1]) / 2 - z[1]) / 7)); });
    for (j = 1; j <= m + 1; j++) az.forEach(function (z, q) {
      var t = Math.min(1, j / m), th = z[1] * (j > m ? 0.985 : t), r = j > m ? 0.536 : R + (o.puff ? o.puff(z[0], th, t) : 0), s = Math.sin(th * RAD);
      p.push(Math.sin(z[0] * RAD) * s * r, Math.cos(th * RAD) * r, Math.cos(z[0] * RAD) * s * r); shade.push((o.flat ? 0 : cut[q] * 0.5 * Math.max(0, (t - 0.3) / 0.7)) + str * Math.abs(Math.sin(q * 78.233 + 1.7) * 43.7 % 1) * Math.min(1, t * 2.4));
    });
    for (i = 0; i < n; i++) idx.push(0, 1 + i, 1 + (i + 1) % n);
    for (j = 0; j < m; j++) for (i = 0; i < n; i++) { var q1 = (i + 1) % n, a = 1 + j * n + i, b = 1 + j * n + q1; idx.push(a, a + n, b + n, a, b + n, b); }
    var g = makeGeo(p, null, idx); g.userData.shade = shade; return g;
  }

  /* What shiny things reflect, one picture per time of the day. Only the daylight one and the one in use are kept */
  var ENV = { /* all around, above, ground, sun, behind, front */
    day: ['#4a6ea8', '#38bdf8', '#6f5f4e', '#fde68a', '#0284c7', '#c9b08c'], dawn: ['#6b7fa0', '#8cc0e8', '#75644e', '#ffe2a0', '#5b93c0', '#d9bd90'],
    gold: ['#7a6488', '#c08fa8', '#6b4f3c', '#ffb347', '#8a6aa0', '#e0a070'], night: ['#26304c', '#22345c', '#54432f', '#a9c0ea', '#1c2848', '#7a6040']
  }, envRt = {}, envId = '';
  function envKind(v) { /* the preset whose lamps and sun side are nearest */
    var best = 'day', bd = 1e9; Object.keys(ENV).forEach(function (k) { var n = lightNums(k), d = Math.abs(n[27] - v[27]) + Math.abs(n[28] - v[28]) / 60 + Math.abs(n[25] - v[25]); if (d < bd) { bd = d; best = k; } }); return best;
  }
  function setEnv(v) {
    var id = envKind(v); if (!scene || id === envId) return;
    if (!envRt[id]) envRt[id] = buildEnvReflectionMap(id); if (!envRt[id]) return;
    if (envId && envId !== 'day' && envRt[envId]) { envRt[envId].dispose(); delete envRt[envId]; }
    envId = id; scene.environment = envRt[id].texture;
  }
  function buildEnvReflectionMap(id) {
    if (!T.PMREMGenerator || !renderer) return null;
    try {
      var pmrem = new T.PMREMGenerator(renderer), E = ENV[id] || ENV.day, envScene = new T.Scene(), all = [];
      if (id === 'day' && realSky) { /* v309: the photographed sky above, the same warm ground below; same size as the drawn ones, so no new shaders */
        envScene.background = new T.Color(E[2]);
        var dome = new T.Mesh(new T.SphereGeometry(40, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2 + 0.03), new T.MeshBasicMaterial({ map: realSky, side: T.BackSide })); dome.material.color.setScalar(SKY_K); dome.geometry.computeBoundingSphere(); envScene.add(dome);
        var rs = pmrem.fromScene(envScene, 0.02); pmrem.dispose(); dome.geometry.dispose(); dome.material.dispose(); return rs;
      }
      envScene.background = new T.Color(E[0]);
      [[E[1], 40, 40, 0, 14, 0, 1], [E[2], 40, 40, 0, -12, 0, 1], [E[4], 50, 20, 0, 4, -20, 0], [E[5], 50, 20, 0, 2, 20, 0]].forEach(function (p) { var m = new T.Mesh(new T.PlaneGeometry(p[1], p[2]), new T.MeshBasicMaterial({ color: p[0], side: T.DoubleSide })); if (p[6]) m.rotation.x = Math.PI / 2; m.position.set(p[3], p[4], p[5]); envScene.add(m); all.push(m); });
      var sun = new T.Mesh(new T.SphereGeometry(3.2, 12, 12), new T.MeshBasicMaterial({ color: E[3] })); sun.position.set(id === 'gold' ? -16 : 16, 12, 12); envScene.add(sun); all.push(sun);
      var rt = pmrem.fromScene(envScene, 0.04);
      pmrem.dispose(); all.forEach(function (m) { m.geometry.dispose(); m.material.dispose(); });
      return rt;
    } catch (e) { return null; }
  }

  /* ---------- v303: the valley and the town around the campus ----------
     Everything that stands still is written straight into four big meshes (north, east, south, west), so what is behind the camera costs nothing.
     Colours are kept per vertex; aGlow = light of its own after dark (windows, lamps), driven by the same lampK as the lights indoors.
     Nobody can walk here: it is scenery only, so there are no colliders. */
  var cityCars = [], cloudMat = null, nightDim = [], GY = -2.2; /* GY: height of the valley floor */
  function linHex(hex) { return new T.Color(hex).convertSRGBToLinear(); }
  function rndOf(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  var TAR = '#32353a', roadU = null;
  function roadTex() { if (!roadU) { var t = new T.DataTexture(new Uint8Array([185, 185, 185, 255]), 1, 1); t.needsUpdate = true; roadU = { value: t }; } return roadU; }
  function cityMaterial(opt) {
    var m = new T.MeshLambertMaterial(Object.assign({ vertexColors: true }, opt || {}));
    m.onBeforeCompile = function (sh) {
      sh.uniforms.uLamp = lampK; sh.uniforms.uRoad = roadTex(); sh.uniforms.uTar = { value: linHex(TAR) };
      sh.vertexShader = 'attribute vec3 aGlow; varying vec3 vGlow; varying vec2 vRoad;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = aGlow; vRoad = position.xz * 0.2;');
      sh.fragmentShader = 'varying vec3 vGlow; varying vec2 vRoad; uniform float uLamp; uniform sampler2D uRoad; uniform vec3 uTar;\n' + sh.fragmentShader
        .replace('#include <color_fragment>', '#include <color_fragment>\nfloat tar = texture2D(uRoad, vRoad).r * 1.378; if (distance(vColor.rgb, uTar) < 0.002) diffuseColor.rgb *= mix(1.0, tar, 1.6);') /* v309: the grain of asphalt, on roads only */
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vGlow * uLamp;');
    };
    return m;
  }
  function cityKit(solo) { /* solo: everything in one mesh */
    var secs = [0, 1, 2, 3].map(function () { return { p: [], n: [], c: [], g: [], i: [] }; }), S = secs[0], ox = 0, oy = 0, oz = 0, cs = 1, sn = 0, cols = {}, NO = [0, 0, 0];
    function col(h) { if (typeof h !== 'string') return h; if (!cols[h]) { var c = linHex(h); cols[h] = [c.r, c.g, c.b]; } return cols[h]; }
    function vtx(x, y, z, nx, ny, nz, c, g) { S.p.push(ox + x * cs + z * sn, oy + y, oz - x * sn + z * cs); S.n.push(nx * cs + nz * sn, ny, -nx * sn + nz * cs); S.c.push(c[0], c[1], c[2]); S.g.push(g[0], g[1], g[2]); }
    var K = {
      one: function () { S = secs[0]; ox = oy = oz = 0; cs = 1; sn = 0; return K; },
      at: function (x, y, z, ry) { ox = x; oy = y; oz = z; cs = Math.cos(ry || 0); sn = Math.sin(ry || 0); S = secs[solo ? 0 : Math.abs(x) > Math.abs(z) * 1.25 ? (x > 0 ? 1 : 3) : (z < 0 ? 0 : 2)]; return K; },
      quad: function (a, b, c, d, h, glow) { /* counter-clockwise seen from outside */
        var ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
        if (!ux && !uy && !uz) { ux = c[0] - a[0]; uy = c[1] - a[1]; uz = c[2] - a[2]; } if (!vx && !vy && !vz) { vx = c[0] - a[0]; vy = c[1] - a[1]; vz = c[2] - a[2]; }
        var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz) || 1, k = S.p.length / 3, cc = col(h), gg = glow ? col(glow) : NO;
        [a, b, c, d].forEach(function (q0) { vtx(q0[0], q0[1], q0[2], nx / l, ny / l, nz / l, cc, gg); }); S.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
      },
      flat: function (x0, x1, z0, z1, y, h, glow) { K.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], h, glow); },
      box: function (x, y, z, w, h, d, c, glow, side) { /* standing on y; no underside */
        var a = x - w / 2, b = x + w / 2, e = z - d / 2, f = z + d / 2, t = y + h; side = side || c;
        K.quad([a, y, f], [b, y, f], [b, t, f], [a, t, f], side, glow); K.quad([b, y, e], [a, y, e], [a, t, e], [b, t, e], side, glow);
        K.quad([b, y, f], [b, y, e], [b, t, e], [b, t, f], side, glow); K.quad([a, y, e], [a, y, f], [a, t, f], [a, t, e], side, glow); K.quad([a, t, f], [b, t, f], [b, t, e], [a, t, e], c, glow);
      },
      cone: function (x, y, z, r0, r1, h, n, c, c2) { /* r1 = 0: a point */
        var k = S.p.length / 3, a = col(c), b = col(c2 || c), i, t, sl = (r0 - r1) / h, l = Math.hypot(1, sl);
        for (i = 0; i <= n; i++) { t = i / n * Math.PI * 2; var ca = Math.cos(t), sa = Math.sin(t); vtx(x + ca * r0, y, z + sa * r0, ca / l, sl / l, sa / l, a, NO); vtx(x + ca * r1, y + h, z + sa * r1, ca / l, sl / l, sa / l, b, NO); }
        for (i = 0; i < n; i++) { S.i.push(k + i * 2, k + i * 2 + 1, k + i * 2 + 2); if (r1) S.i.push(k + i * 2 + 1, k + i * 2 + 3, k + i * 2 + 2); }
      },
      blob: function (x, y, z, r, ry, c, c2, n) { /* leaves: dark below, light on top */
        n = n || 6; var k = S.p.length / 3, a = col(c), b = col(c2), rows = n > 8 ? [[-1, 0], [-0.7, 0.7], [-0.2, 0.98], [0.35, 0.94], [0.8, 0.6], [1, 0]] : [[-1, 0], [-0.45, 0.89], [0.35, 0.94], [1, 0]], R1 = rows.length - 1, i, j;
        rows.forEach(function (rw, ri) { for (i = 0; i <= n; i++) { var t = i / n * Math.PI * 2 + ri * 0.5, m = (rw[0] + 1) / 2, q1 = [0, 1, 2].map(function (u) { return a[u] + (b[u] - a[u]) * m; }); vtx(x + Math.cos(t) * rw[1] * r, y + rw[0] * ry, z + Math.sin(t) * rw[1] * r, Math.cos(t) * rw[1], rw[0], Math.sin(t) * rw[1], q1, NO); } });
        for (j = 0; j < R1; j++) for (i = 0; i < n; i++) { var u0 = k + j * (n + 1) + i, u1 = u0 + n + 1; if (j) S.i.push(u0, u1, u0 + 1); if (j < R1 - 1) S.i.push(u0 + 1, u1, u1 + 1); }
      },
      disc: function (x, y, z, rx, rz, c, rim, n) { /* flat patch that can fade to the colour around it */
        n = n || 12; var k = S.p.length / 3, a = col(c), b = col(rim || c), i; vtx(x, y, z, 0, 1, 0, a, NO);
        for (i = 0; i <= n; i++) { var t = i / n * Math.PI * 2; vtx(x + Math.cos(t) * rx, y, z + Math.sin(t) * rz, 0, 1, 0, b, NO); } for (i = 0; i < n; i++) S.i.push(k, k + i + 2, k + i + 1);
      },
      geos: function () {
        return secs.filter(function (s) { return s.i.length; }).map(function (s) {
          var g = new T.BufferGeometry(), F = T.Float32BufferAttribute; g.setAttribute('position', new F(s.p, 3)); g.setAttribute('normal', new F(s.n, 3)); g.setAttribute('color', new F(s.c, 3)); g.setAttribute('aGlow', new F(s.g, 3)); g.setIndex(s.i); return g;
        });
      }
    };
    return K;
  }
  /* Height of the land: flat around the campus, green hills behind it */
  var HILLS = null;
  function landH(x, z) {
    if (!HILLS) {
      var r = rndOf(77), i; HILLS = [[4, -176, 66, 44], [-60, -186, 46, 36], [74, -190, 44, 38], [-158, -26, 46, 30], [-176, -80, 58, 40], [-172, 34, 40, 38]];
      for (i = 0; i < 17; i++) { var a = -0.95 + i / 16 * 4.35, d = 196 + (i % 3) * 16 + r() * 8; HILLS.push([Math.cos(a) * d, Math.sin(a) * d, 26 + (i * 7 % 5) * 8 + r() * 6, 28 + r() * 12]); }
    }
    var R = Math.hypot(x, z), k = Math.max(0, Math.min(1, (R - 128) / 46)), h = 0; k = k * k * (3 - 2 * k);
    HILLS.forEach(function (q0) { var dx = x - q0[0], dz = z - q0[1]; h += q0[2] * Math.exp(-(dx * dx + dz * dz) / (q0[3] * q0[3])); });
    h += (Math.sin(x * 0.085 + z * 0.03) * Math.cos(z * 0.078 - x * 0.02) + 1) * 4.2; if (h > 52) h = 52 + (h - 52) * 0.45; h *= k;
    var tx = Math.max(0, Math.abs(x + 1) - 44) / 14, tf = Math.max(0, z + 104) / 9; /* the terrace that carries the big AISIN letters */
    var pu = Math.max(0, Math.min(1, (46 - Math.abs(z + 24)) / 15)), px = Math.max(0, Math.min(1, (-126 - x) / 7)); pu = pu * pu * (3 - 2 * pu); if (px > 0 && x > -190) h = Math.max(h, 24.4 * pu * px);
    return Math.max(h, 11 * Math.exp(-tx * tx - tf * tf));
  }
  function buildLand() {
    var cv = D.createElement('canvas'); cv.width = cv.height = 512; var c = cv.getContext('2d'), r = rndOf(5), i; c.fillStyle = '#d2d2d2'; c.fillRect(0, 0, 512, 512);
    for (i = 0; i < 1500; i++) { /* tufts: light on top, dark below; repeats without a seam */
      var x = r() * 512, y = r() * 512, s = 5 + r() * 15, v = 150 + Math.round(r() * 105);
      [-512, 0, 512].forEach(function (a) { [-512, 0, 512].forEach(function (b) { if (x + a < -24 || x + a > 536 || y + b < -24 || y + b > 536) return; c.fillStyle = 'rgba(' + (v - 70) + ',' + (v - 60) + ',' + (v - 70) + ',0.11)'; c.beginPath(); c.arc(x + a, y + b + s * 0.35, s, 0, 7); c.fill(); c.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.15)'; c.beginPath(); c.arc(x + a, y + b, s * 0.8, 0, 7); c.fill(); }); });
    }
    var tex = mkTex(cv, 1, 1, true), RR = [40, 62, 82, 94, 100, 106, 112, 118, 124, 130, 137, 145, 154, 163, 173, 184, 196, 209, 223, 238, 262], n = 132, p = [], uv = [], col = [], idx = [], j;
    var lawn = linHex('#8fb062'), leaf = linHex('#6d9150'), deep = linHex('#4d7a3a'), q1 = new T.Color();
    RR.forEach(function (R) {
      for (i = 0; i <= n; i++) {
        var a = i / n * Math.PI * 2, X = Math.cos(a) * R, Z = Math.sin(a) * R, h = landH(X, Z), k = Math.min(1, h / 9), w = 0.5 + 0.5 * Math.sin(X * 0.11 + Z * 0.05) * Math.sin(Z * 0.13);
        p.push(X, GY + h, Z); uv.push((X + X / R * h) / 38, (Z + Z / R * h) / 38); q1.copy(leaf).lerp(deep, w); q1.lerp(lawn, 1 - k); col.push(q1.r, q1.g, q1.b);
      }
    });
    for (j = 0; j < RR.length - 1; j++) for (i = 0; i < n; i++) { var u = j * (n + 1) + i, d = u + n + 1; idx.push(u, u + 1, d, u + 1, d + 1, d); }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    var m = new T.Mesh(g, new T.MeshLambertMaterial({ map: tex, vertexColors: true })); m.userData.voMerged = 1; m.renderOrder = 6; scene.add(m); backs.push([m, 6.5]);
  }
  /* An electric car about 6.7 long, nose to +x. White paint can be tinted per car */
  function drawCar(K, paint) {
    var B = [[-3.35, 1.2, 1.12], [-3.05, 1.52, 1.34], [-1.6, 1.62, 1.42], [1.1, 1.52, 1.42], [2.5, 1.26, 1.36], [3.2, 0.98, 1.16], [3.42, 0.72, 0.96]], C = [[-2.75, 1.5, 1.24], [-1.55, 2.3, 1.0], [0.25, 2.36, 1.0], [2.0, 1.42, 1.22]], GL = '#18242f', i, a, b, y0 = 0.42;
    for (i = 0; i < 6; i++) { a = B[i]; b = B[i + 1];
      K.quad([a[0], y0, a[2]], [b[0], y0, b[2]], [b[0], b[1], b[2]], [a[0], a[1], a[2]], paint); K.quad([b[0], y0, -b[2]], [a[0], y0, -a[2]], [a[0], a[1], -a[2]], [b[0], b[1], -b[2]], paint); K.quad([a[0], a[1], a[2]], [b[0], b[1], b[2]], [b[0], b[1], -b[2]], [a[0], a[1], -a[2]], paint); }
    a = B[0]; K.quad([a[0], y0, -a[2]], [a[0], y0, a[2]], [a[0], a[1], a[2]], [a[0], a[1], -a[2]], paint); a = B[6]; K.quad([a[0], y0, a[2]], [a[0], y0, -a[2]], [a[0], a[1], -a[2]], [a[0], a[1], a[2]], GL);
    for (i = 0; i < 3; i++) { a = C[i]; b = C[i + 1]; var la = 1.46, w = 1.27;
      K.quad([a[0], la, w], [b[0], la, w], [b[0], b[1], b[2]], [a[0], a[1], a[2]], GL); K.quad([b[0], la, -w], [a[0], la, -w], [a[0], a[1], -a[2]], [b[0], b[1], -b[2]], GL); K.quad([a[0], a[1], a[2]], [b[0], b[1], b[2]], [b[0], b[1], -b[2]], [a[0], a[1], -a[2]], i === 1 ? paint : GL); }
    [1, -1].forEach(function (s) { /* lamps, then wheels */
      K.box(3.12, 0.86, s * 0.86, 0.36, 0.14, 0.5, '#eef6ff', '#fff2d6'); K.box(-3.3, 1.12, s * 0.7, 0.16, 0.12, 0.8, '#b3202c', '#ff3b30');
      [2.12, -2.1].forEach(function (x) { wheel(K, x, s * 1.3, s, 0.62); }); });
  }
  function wheel(K, x, z, s, r) {
    var n = 8, i, o = z + s * 0.16, q0 = function (a, rr, zz) { return [x + Math.cos(a) * rr, r + Math.sin(a) * rr, zz]; };
    for (i = 0; i < n; i++) { var a = i / n * Math.PI * 2 * s, b = (i + 1) / n * Math.PI * 2 * s; K.quad(q0(a, r, o), q0(b, r, o), q0(b, r * 0.62, o), q0(a, r * 0.62, o), '#14181c'); K.quad([x, r, o - s * 0.02], q0(a, r * 0.64, o - s * 0.02), q0(b, r * 0.64, o - s * 0.02), [x, r, o - s * 0.02], '#aab4bd'); K.quad(q0(b, r, o), q0(a, r, o), q0(a, r, z - s * 0.2), q0(b, r, z - s * 0.2), '#14181c'); }
  }
  function drawShuttle(K) { /* the self-driving bus of the concept picture */
    var W0 = '#ffffff', G = '#1b2a36', i; K.box(0, 0.5, 0, 7.6, 1.0, 3.0, W0); K.box(0, 1.5, 0, 7.5, 2.0, 2.9, G, '#4a3a22'); K.box(0, 3.5, 0, 7.6, 0.5, 3.0, W0);
    [-1.3, 1.3].forEach(function (x) { K.box(x, 1.5, 0, 0.24, 2.0, 3.0, W0); }); [-3.68, 3.68].forEach(function (x) { K.box(x, 1.5, 1.4, 0.26, 2.0, 0.24, W0); K.box(x, 1.5, -1.4, 0.26, 2.0, 0.24, W0); });
    [1, -1].forEach(function (s) { K.box(3.76, 0.95, s * 1.05, 0.1, 0.2, 0.6, '#eef6ff', '#fff2d6'); K.box(-3.76, 0.95, s * 1.05, 0.1, 0.2, 0.6, '#b3202c', '#ff3b30'); K.box(0, 0.98, s * 1.47, 7.0, 0.12, 0.1, '#1e66b4'); [2.4, -2.4].forEach(function (x) { wheel(K, x, s * 1.38, s, 0.6); }); });
  }
  /* Tables of solar cells on a sloping frame: x0..x1, depth z0 (height y0) .. z1 (height y1) */
  function solar(K, x0, x1, z0, z1, y0, y1, nx, nz) {
    var i, j, at = function (u, v, l) { return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * v + l, z0 + (z1 - z0) * v]; };
    K.quad(at(0, 1, 0), at(1, 1, 0), at(1, 0, 0), at(0, 0, 0), '#aeb9c2'); K.quad(at(0, 0, -0.16), at(1, 0, -0.16), at(1, 1, -0.16), at(0, 1, -0.16), '#7d8891'); K.quad(at(0, 1, -0.16), at(1, 1, -0.16), at(1, 1, 0), at(0, 1, 0), '#dfe5ea'); K.quad(at(1, 0, -0.16), at(0, 0, -0.16), at(0, 0, 0), at(1, 0, 0), '#dfe5ea');
    for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) { var a = (i + 0.04) / nx, b = (i + 0.96) / nx, c = (j + 0.04) / nz, d = (j + 0.96) / nz; K.quad(at(a, d, 0.05), at(b, d, 0.05), at(b, c, 0.05), at(a, c, 0.05), (i + j) % 2 ? '#1b2936' : '#20344a'); }
  }
  function tower(K, x, z, w, d, fl, ry, wall, r) { /* an office block in the distance: bands of windows, some lit after dark */
    var H = fl * 4.2 + 1, f, s, i; K.at(x, GY, z, ry); K.disc(0, 0.06, 0, w * 0.8, d * 0.95, '#a9adab', '#a9adab', 10); K.box(0, 0, 0, w, H, d, '#b9bfc3', null, wall); K.box(0, H, 0, w + 0.5, 0.5, d + 0.5, '#8f979c'); K.box(-w * 0.28, H + 0.5, 0, w * 0.2, 2, d * 0.4, '#dfe3e5');
    solar(K, -w * 0.12, w * 0.44, -d * 0.34, d * 0.34, H + 1.5, H + 0.7, 6, 3);
    for (f = 0; f < fl; f++) for (s = 0; s < 4; s++) { var L = s % 2 ? d : w, o = (s % 2 ? w : d) / 2 + 0.05, n = Math.round(L / 3.4), y0 = 1.3 + f * 4.2, y1 = y0 + 2.4;
      for (i = 0; i < n; i++) { var a = -L / 2 + 0.8 + (L - 1.6) * (i + 0.05) / n, b = -L / 2 + 0.8 + (L - 1.6) * (i + 0.95) / n, on = r() < 0.55 ? (r() < 0.5 ? '#ffb359' : '#fad089') : '#10182a', P = function (u, y) { return s === 0 ? [u, y, o] : s === 1 ? [o, y, -u] : s === 2 ? [-u, y, -o] : [-o, y, u]; };
        K.quad(P(a, y0), P(b, y0), P(b, y1), P(a, y1), f % 2 ? '#35505f' : '#2c4453', on); } }
  }
  function tree(K, x, y, z, s, kind, r) {
    K.at(x, y, z, r() * 6);
    if (kind === 'pine') { K.cone(0, 0.6 * s, 0, 2.0 * s, 0, 5.8 * s, 5, '#2f5524', '#5b8240'); return; }
    if (kind === 'far') { var w = r(); K.blob(0, 1.7 * s, 0, (2.2 + w * 0.6) * s, (1.7 + r() * 0.5) * s, '#345c27', w < 0.35 ? '#6f9545' : w < 0.7 ? '#7ea04d' : '#648c42', 5); return; }
    K.disc(0, 0.05, 0, 2.5 * s, 2.5 * s, '#55753a', '#86a657', 10); K.cone(0, 0, 0, 0.3 * s, 0.18 * s, 3.0 * s, 5, '#6b5138', '#7a5f45');
    K.blob(0, 4.7 * s, 0, 2.2 * s, 2.1 * s, '#3a6629', '#7ea04d', 7); K.blob(1.1 * s, 3.9 * s, 0.6 * s, 1.5 * s, 1.35 * s, '#3a6629', '#6f9545', 6); K.blob(-1.0 * s, 4.1 * s, -0.7 * s, 1.55 * s, 1.4 * s, '#3f6d2c', '#7ea04d', 6);
  }
  /* The ring road: a rounded rectangle. ringAt(distance, sideways) gives place and heading */
  var RING = null;
  function ringMake(x0, x1, z0, z1, r) { /* clockwise seen from above, starting on the north side */
    var P = [], HP = Math.PI / 2; [[x1 - r, z0 + r, -HP], [x1 - r, z1 - r, 0], [x0 + r, z1 - r, HP], [x0 + r, z0 + r, Math.PI]].forEach(function (c) { for (var i = 0; i <= 9; i++) { var a = c[2] + HP * i / 9; P.push({ x: c[0] + Math.cos(a) * r, z: c[1] + Math.sin(a) * r, nx: Math.cos(a), nz: Math.sin(a) }); } });
    var s = 0; P.push(Object.assign({}, P[0])); P.forEach(function (q0, i) { if (i) s += Math.hypot(q0.x - P[i - 1].x, q0.z - P[i - 1].z); q0.s = s; }); return { P: P, len: s };
  }
  function ringAt(s, off, o) {
    var P = RING.P, i = 1; s = ((s % RING.len) + RING.len) % RING.len; while (P[i].s < s) i++;
    var a = P[i - 1], b = P[i], k = (s - a.s) / (b.s - a.s || 1), nx = a.nx + (b.nx - a.nx) * k, nz = a.nz + (b.nz - a.nz) * k, l = Math.hypot(nx, nz); nx /= l; nz /= l; o = o || {};
    o.x = a.x + (b.x - a.x) * k + nx * off; o.z = a.z + (b.z - a.z) * k + nz * off; o.yaw = Math.atan2(-nx, -nz); return o; /* yaw: +x of a car looks along the ring, clockwise */
  }
  /* ---------- v304: the buildings round the rooms, bridges, garden, pond and waterfall ----------
     Rooms, walls, doors and walking paths inside are untouched. What is tall stands outside the area where people walk and belongs to one side of
     the campus (north, west, east). A side is drawn only while the camera is on the inner side of it, so it can never stand between the camera
     and a person: the camera itself is never moved. Low things (the storey under the deck, garden, pond) are always drawn. */
  var sides = [], waterMat = null, koi = null, mist = null, waterT = { value: 0 }, lods = [], lodFar = null;
  function sideMaterial(show) { /* the town's material + fading by leaving out dots: no sorting, no see-through pass */
    var m = new T.MeshLambertMaterial({ vertexColors: true });
    m.onBeforeCompile = function (sh) {
      sh.uniforms.uLamp = lampK; sh.uniforms.uShow = show;
      sh.vertexShader = 'attribute vec3 aGlow; varying vec3 vGlow;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = aGlow;');
      sh.fragmentShader = 'varying vec3 vGlow; uniform float uLamp; uniform float uShow;\n' + sh.fragmentShader
        .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (uShow < 0.99) { vec2 dp = mod(floor(gl_FragCoord.xy), 4.0); if (fract(dp.x * 0.25 + dp.y * 0.5625 + mod(dp.x * dp.y, 3.0) * 0.21) >= uShow) discard; }')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vGlow * uLamp;');
    };
    return m;
  }
  function glassMaterial() { return new T.MeshStandardMaterial({ color: linHex('#a9c6d2'), transparent: true, opacity: 0.38, roughness: 0.08, metalness: 0.15, envMapIntensity: 0.8, side: T.DoubleSide, depthWrite: false }); }
  function kitMesh(K, mat, name) { var g = K.geos()[0]; if (!g) return null; var m = new T.Mesh(g, mat); m.userData.voMerged = 1; m.name = name; scene.add(m); return m; }
  /* One upright rectangle; look = the way it faces: e +x, w -x, s +z, n -z; p = its place on that axis */
  function face(K, look, p, a, b, y0, y1, c, glow) {
    if (look === 'e') K.quad([p, y0, b], [p, y0, a], [p, y1, a], [p, y1, b], c, glow); else if (look === 'w') K.quad([p, y0, a], [p, y0, b], [p, y1, b], [p, y1, a], c, glow);
    else if (look === 's') K.quad([a, y0, p], [b, y0, p], [b, y1, p], [a, y1, p], c, glow); else K.quad([b, y0, p], [a, y0, p], [a, y1, p], [b, y1, p], c, glow);
  }
  var OUT = { e: 1, s: 1, w: -1, n: -1 };
  function panes(K, look, p, a, b, y0, y1, w, r, day) { /* a dark frame with glass in it; some panes are lit after dark */
    var n = Math.max(1, Math.round((b - a) / w)), o = OUT[look]; face(K, look, p + o * 0.03, a, b, y0, y1, '#39434a');
    for (var i = 0; i < n; i++) { var u = a + (b - a) * (i + 0.05) / n, v = a + (b - a) * (i + 0.95) / n; face(K, look, p + o * 0.06, u, v, y0 + 0.1, y1 - 0.1, day[i % day.length], r() < 0.6 ? (r() < 0.5 ? '#ffb359' : '#fad089') : '#10182a'); }
  }
  function joints(K, look, p, a, b, y0, y1, w) { /* seams between the concrete panels */
    var n = Math.round((b - a) / w), o = OUT[look]; for (var i = 1; i < n; i++) { var u = a + (b - a) * i / n; face(K, look, p + o * 0.02, u - 0.035, u + 0.035, y0, y1, '#c3c8ca'); } face(K, look, p + o * 0.02, a, b, y0 + (y1 - y0) * 0.36, y0 + (y1 - y0) * 0.36 + 0.06, '#c3c8ca');
  }
  /* A wing: walls, roof with a parapet, tables of solar cells (tilted to the south) and a plant room on top */
  function wing(K, x0, x1, z0, z1, H, rows, box) {
    var cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0, i, WALL = '#e9ebeb'; K.box(cx, 0, cz, w, H, d, '#aab0b2', null, WALL);
    [[cx, z0 + 0.2, w, 0.4], [cx, z1 - 0.2, w, 0.4], [x0 + 0.2, cz, 0.4, d - 0.8], [x1 - 0.2, cz, 0.4, d - 0.8]].forEach(function (p) { K.box(p[0], H, p[1], p[2], 0.55, p[3], '#f3f5f5', null, '#dfe3e4'); });
    rows.forEach(function (s) { solar(K, s[0], s[1], s[2], s[3], H + 1.5, H + 0.45, Math.max(2, Math.round((s[1] - s[0]) / 1.9)), Math.max(1, Math.round((s[3] - s[2]) / 1.5))); for (i = s[0] + 0.6; i < s[1]; i += 5.6) K.box(i, H, s[2] + 0.25, 0.14, 1.4, 0.14, '#8d979d'); });
    if (box) { K.box(box[0], H, box[1], 4.6, 1.7, 3.2, '#c9cfd1', null, '#dde1e2'); for (i = 0; i < 4; i++) face(K, 's', box[1] + 1.63, box[0] - 1.9, box[0] + 1.9, H + 0.3 + i * 0.32, H + 0.42 + i * 0.32, '#8d979d'); }
  }
  /* A covered bridge with glass on both sides, along x or z. K = solid parts, G = glass */
  function bridge(K, G, al, at, a, b, y, w, h) {
    var L = b - a, m = (a + b) / 2, B = function (u, y0, v, l, hh, t, c, g) { if (al === 'x') K.box(u, y0, at + v, l, hh, t, c, g); else K.box(at + v, y0, u, t, hh, l, c, g); }, n = Math.max(2, Math.round(L / 2.1)), i;
    B(m, y - 0.35, 0, L, 0.35, w, '#d3d8da'); B(m, y + h, 0, L, 0.24, w + 0.5, '#dfe4e6'); B(m, y + h - 0.07, 0, L - 0.3, 0.06, 0.5, '#fff4dc', '#ffcf87');
    if (al === 'x') K.quad([a, y - 0.36, at - w / 2], [b, y - 0.36, at - w / 2], [b, y - 0.36, at + w / 2], [a, y - 0.36, at + w / 2], '#9da5a9'); else K.quad([at - w / 2, y - 0.36, a], [at + w / 2, y - 0.36, a], [at + w / 2, y - 0.36, b], [at - w / 2, y - 0.36, b], '#9da5a9');
    [-1, 1].forEach(function (s) { var e = s * (w / 2 - 0.05); B(m, y + 0.95, e, L, 0.1, 0.1, '#4a555c'); B(m, y, e, L, 0.14, 0.14, '#4a555c'); for (i = 0; i <= n; i++) B(a + L * i / n, y, e, 0.12, h, 0.14, '#4a555c'); face(G, al === 'x' ? 's' : 'e', at + e, a, b, y, y + h, '#ffffff'); });
  }
  function rock(K, x, y, z, s, r) { var g = r(); K.blob(x, y + s * 0.18, z, s * (0.85 + r() * 0.4), s * (0.5 + r() * 0.25), g < 0.5 ? '#6f6b62' : '#7d786d', g < 0.35 ? '#b3ada0' : g < 0.7 ? '#a39d90' : '#c0baad', 5); }
  function shrub(K, x, y, z, s, r, bloom) { K.blob(x, y + s * 0.45, z, s, s * 0.62, '#3a6629', '#7ea04d', 9); K.blob(x + s * 0.5, y + s * 0.3, z + s * 0.25, s * 0.6, s * 0.42, '#3a6629', '#8aab58', 7); if (bloom) for (var i = 0; i < 4; i++) { var a = r() * 6.28; K.blob(x + Math.cos(a) * s * 0.6, y + s * (0.72 + r() * 0.2), z + Math.sin(a) * s * 0.6, s * 0.17, s * 0.13, bloom, bloom, 4); } }
  var BLOOM = ['#c98fb0', '#8d7fc0', '#f4f1e4', '#e5c158', '#d9776a'];
  function addSide(id, K, G) {
    var u = { value: 1 }, m = kitMesh(K, sideMaterial(u), 'side-' + id), gm = glassMaterial(), g = kitMesh(G, gm, 'side-' + id + '-glass'); if (g) g.renderOrder = -1;
    sides.push({ id: id, u: u, k: 1, m: m, g: g, gm: gm });
  }
  function buildBuildings(LOW) {
    var more = ROOM_Z2 - 40, Z2 = ROOM_Z2 + 0.4, r = rndOf(404), K, G, i, DAY = ['#6f97a8', '#7ba3b3', '#668c9d'], SKY = ['#a8cbd9', '#b5d4e0', '#9fc4d3']; sides = [];
    /* North: behind the office and the meeting rooms, joined by a bridge over the end of the aisle */
    K = cityKit(true); G = cityKit(true); var HN = 8.75;
    wing(K, -55.4, -5, -41.6, -34.15, HN, [[-53.6, -26, -40.6, -38.2], [-53.6, -26, -37.4, -35.0], [-18.2, -6.4, -40.6, -38.2], [-18.2, -6.4, -37.4, -35.0]], [-22, -37.9]);
    wing(K, 1, 65.4, -41.6, -34.15, HN, [[2.4, 24, -40.6, -38.2], [2.4, 24, -37.4, -35.0], [32.4, 64, -40.6, -38.2], [32.4, 64, -37.4, -35.0]], [28.2, -37.9]);
    joints(K, 's', -34.15, 1, 58.6, 0, HN, 4.8); panes(K, 's', -34.15, 2.4, 57.4, 5.5, 7.5, 2.3, r, SKY); face(K, 's', -34.1, 1, 58.6, 8.35, 8.75, '#0e2a54'); face(K, 's', -34.09, 1, 58.6, 8.27, 8.35, '#1e66b4', '#1e66b4');
    for (i = 0; i < 128; i++) face(K, 's', -34.08 + (i % 2) * 0.05, 1 + i * 0.45, 1.45 + i * 0.45, 0.1, 5.35, i % 2 ? '#c49258' : '#b07f49');
    panes(K, 'e', -5, -40.8, -35, 4.2, 7.6, 1.9, r, DAY); panes(K, 'w', 1, -40.8, -35, 4.2, 7.6, 1.9, r, DAY); panes(K, 'w', -55.4, -40.8, -35, 5.0, 7.4, 1.9, r, DAY);
    bridge(K, G, 'x', -38.75, -5, 1, 4.2, 4.2, 3.4); addSide('n', K, G);
    /* West: the factory side, a bridge over the end of the promenade and a lift tower */
    K = cityKit(true); G = cityKit(true); var HS = 7.4;
    wing(K, -65.4, -58.8, 4, Z2, HS, [0, 1, 2, 3, 4].map(function (n) { return [-64.4, -59.8, 7.4 + n * (Z2 - 9) / 5, 7.4 + n * (Z2 - 9) / 5 + 3.4]; }), null);
    joints(K, 'e', -58.8, 4, Z2, 0, HS, 4.6); panes(K, 'e', -58.8, 5.4, Z2 - 1.4, 4.9, 6.4, 2.3, r, SKY); face(K, 'e', -58.75, 4, Z2, 6.98, 7.4, '#0e2a54'); face(K, 'e', -58.74, 4, Z2, 6.9, 6.98, '#1e66b4', '#1e66b4');
    [9, 13.6, 18.2].forEach(function (z) { face(K, 'e', -58.74, z - 1.75, z + 1.75, 0.1, 4.0, '#5b666d'); for (i = 0; i < 7; i++) face(K, 'e', -58.71, z - 1.6, z + 1.6, 0.16 + i * 0.54, 0.62 + i * 0.54, i % 2 ? '#c4cbcf' : '#cfd5d8'); K.box(-58.6, 4.05, z, 0.5, 0.12, 3.8, '#39434a'); }); /* dock doors where the finished boxes leave */
    panes(K, 's', Z2, -64.6, -59.6, 1.2, 6.2, 1.7, r, DAY); K.box(-62.4, 0, -5.4, 5.6, 8.2, 4.8, '#aab0b2', null, '#e3e6e6'); K.box(-62.4, 8.2, -5.4, 5.9, 0.4, 5.1, '#f3f5f5'); panes(K, 'e', -59.6, -7.2, -3.6, 0.6, 7.4, 1.3, r, DAY); panes(K, 's', -3, -64.4, -60.4, 0.3, 2.9, 1.3, r, DAY);
    bridge(K, G, 'z', -62.1, -3, 4, 3.5, 3.6, 3.2); addSide('w', K, G);
    /* East: the meeting side, a bridge over the promenade and stairs down to the garden; the garden trees belong here too */
    K = cityKit(true); G = cityKit(true); var HE = 7.9;
    wing(K, 58.8, 65.4, -34.15, -2.6, HE, [0, 1, 2, 3, 4].map(function (n) { return [59.8, 64.4, -32.6 + n * 5.9, -32.6 + n * 5.9 + 3.6]; }), null);
    joints(K, 'w', 58.8, -34.1, -2.6, 0, HE, 4.6); panes(K, 'w', 58.8, -32.6, -4, 5.0, 6.9, 2.3, r, SKY); face(K, 'w', 58.75, -34.1, -2.6, 7.5, 7.9, '#0e2a54'); face(K, 'w', 58.74, -34.1, -2.6, 7.42, 7.5, '#1e66b4', '#1e66b4');
    for (i = 0; i < 70; i++) face(K, 'w', 58.73 - (i % 2) * 0.05, -34.1 + i * 0.45, -33.65 + i * 0.45, 0.1, 4.7, i % 2 ? '#c49258' : '#b07f49');
    panes(K, 's', -2.6, 59.6, 64.6, 0.3, 2.9, 1.3, r, DAY); bridge(K, G, 'z', 62.1, -2.6, 4, 3.5, 3.6, 3.2); K.box(62.1, 0, 6.1, 5.2, 7.6, 4.2, '#aab0b2', null, '#e3e6e6'); K.box(62.1, 7.6, 6.1, 5.5, 0.4, 4.5, '#f3f5f5'); panes(K, 'w', 59.5, 4.5, 7.8, 0.4, 6.9, 1.3, r, DAY); panes(K, 's', 8.2, 60.2, 64, 0.3, 6.9, 1.3, r, DAY);
    var bare = { at: function (x, y, z, ry) { K.at(x, y, z, ry); }, disc: function () {}, cone: K.cone, blob: function (x, y, z, a, b, c, c2) { K.blob(x, y, z, a, b, c, c2, 14); for (var t = 0; t < 4; t++) { var w = t * 1.57 + 0.4; K.blob(x + Math.cos(w) * a * 0.62, y + b * (0.1 + (t % 2) * 0.3), z + Math.sin(w) * a * 0.62, a * 0.5, b * 0.45, c, t % 2 ? '#8aab58' : '#729447', 10); } } };
    [[68.6, 12.4, 0.95], [61.2, 36.6, 0.85], [69.2, 37.4, 0.95], [69.6, 24.6, 0.8]].forEach(function (t) { if (t[1] < Z2) tree(bare, t[0], 0.06, t[1], t[2], 'near', r); });
    K.at(60.6, 0.06, 11.8, 0.4); K.cone(0, 0, 0, 0.16, 0.09, 2.0, 5, '#5f4a38', '#6b5138'); K.blob(0, 2.9, 0, 1.4, 0.85, '#8f3a26', '#c45c3c', 14); K.blob(0.9, 2.4, 0.5, 0.95, 0.6, '#8f3a26', '#b9533a', 12); K.blob(-0.9, 2.55, -0.35, 1.0, 0.62, '#97402a', '#cc6a45', 12); K.blob(0.1, 2.45, -0.95, 0.85, 0.55, '#8f3a26', '#c45c3c', 12); /* a red maple */
    addSide('e', K, G);
    /* The storey under the deck: glass all round, always in the picture and never higher than the floor */
    K = LOW; var X = 65, N0 = -41.95, S0 = 41.95 + more, y0 = GY + 0.2, y1 = -0.5, WARM = ['#4f6b78', '#587685', '#48636f'], f = [['n', N0, -X, X, 0, N0], ['s', S0, -X, X, 0, S0], ['w', -X, N0, S0, -X, 0], ['e', X, N0, S0, X, 0]];
    f.forEach(function (q0) { K.at(q0[4], 0, q0[5], 0); var p = q0[1] - (q0[0] === 'n' || q0[0] === 's' ? q0[5] : q0[4]), zf = q0[0] === 'n' || q0[0] === 's'; face(K, q0[0], p, q0[2], q0[3], GY, 0, '#d7dbdc'); panes(K, q0[0], p, q0[2] + 1.2, q0[3] - 1.2, y0, y1, 2.4, r, WARM);
      if (zf) K.flat(-X, X, p < 0 || q0[0] === 'n' ? p : p - 1.1, q0[0] === 'n' ? p + 1.1 : p, 0, '#d5d9da'); else K.flat(q0[0] === 'w' ? p : p - 1.15, q0[0] === 'w' ? p + 1.15 : p, N0, S0, 0, '#d5d9da'); });
  }
  function buildGarden(K) {
    var more = ROOM_Z2 - 40, r = rndOf(88), i, j, t, Z2 = 40.6, Z1 = 66 + more, X0 = 58.5, X1 = 70.7, TY = 0.07;
    /* East terrace beside the canteen: lawn, stone path, pond with a wooden bridge */
    K.at(66, 0, 25, 0); var O = function (x, z) { return [x - 66, z - 25]; };
    for (i = 0; i < 8; i++) for (j = 0; j < 20; j++) { var a = X0 + (X1 - X0) * i / 8 - 66, b = X0 + (X1 - X0) * (i + 1) / 8 - 66, c = 8.6 + (Z2 - 8.6) * j / 20 - 25, d = 8.6 + (Z2 - 8.6) * (j + 1) / 20 - 25; K.flat(a, b, c, d, TY, ['#7c9f4e', '#7ea150', '#7a9d4c', '#7fa251'][(i * 3 + j * 5 + (r() * 3 | 0)) % 4]); }
    face(K, 'e', X1 - 66, 8.6 - 25, Z2 - 25, GY, TY + 0.02, '#a9a498'); face(K, 's', Z2 - 25, X0 - 66, X1 - 66, GY, TY + 0.02, '#a9a498'); face(K, 'n', 8.6 - 25, X0 - 66, X1 - 66, GY, TY + 0.02, '#a9a498');
    K.box(X1 - 0.15 - 66, TY, (8.6 + Z2) / 2 - 25, 0.35, 0.4, Z2 - 8.6, '#cfcabd'); K.box((X0 + X1) / 2 - 66, TY, Z2 - 0.15 - 25, X1 - X0, 0.4, 0.35, '#cfcabd');
    var P = pondShape(); for (i = 0; i < P.length; i++) { var p = P[i], q = P[(i + 1) % P.length], e = O(p[0], p[1]); if (Math.abs(p[1] - 26.4) > 1.5 || Math.abs(p[0] - 64.6) < 1) rock(K, e[0], TY, e[1], 0.5 + r() * 0.55, r); if (i % 3 === 0 && Math.abs(p[1] - 26.4) > 2) shrub(K, e[0] + (p[0] - 64.6) * 0.24, TY, e[1] + (p[1] - 23) * 0.1, 0.45 + r() * 0.3, r, i % 2 ? BLOOM[i % 5] : null); }
    for (i = 0; i < 12; i++) { t = i * 2.4; var lx = 64.6 + Math.cos(t) * (1.2 + (i % 4) * 0.62), lz = 20.4 + Math.sin(t) * (1.6 + (i % 3) * 1.4) + (i % 5 === 0 ? 10.5 : 0), l = O(lx, lz); if (!inPond(lx, lz, 0.7)) continue; K.disc(l[0], 0.2, l[1], 0.42, 0.38, '#7ea04d', '#547c38', 8); if (i % 4 === 1) K.blob(l[0] + 0.1, 0.3, l[1], 0.17, 0.12, '#e7b3c6', '#fbe3ea', 5); }
    for (i = 0; i < 12; i++) { var bx = 59.4 + i * 0.86, y = 0.32 + Math.sin(i / 11 * Math.PI) * 0.4, o = O(bx, 26.4); K.box(o[0], y, o[1], 0.78, 0.12, 2.0, i % 2 ? '#a9744a' : '#b8845a'); [-0.95, 0.95].forEach(function (s) { K.box(o[0], y + 0.62, o[1] + s, 0.88, 0.09, 0.09, '#8b5f3b'); if (i % 3 === 1) K.box(o[0], y, o[1] + s, 0.1, 0.66, 0.1, '#8b5f3b'); }); }
    [[59.3, 10.2], [60.6, 14.0], [59.6, 15.6], [59.3, 17.3], [59.2, 19.1], [59.1, 20.9], [59.1, 22.7], [59.2, 24.5], [69.6, 27.6], [69.5, 29.4], [69.2, 31.2], [68.5, 32.9], [67.3, 34.3], [65.8, 35.3], [64.2, 35.9], [62.6, 36.2]].forEach(function (s) { var u = O(s[0], s[1]); K.disc(u[0], TY + 0.05, u[1], 0.62 + r() * 0.16, 0.56 + r() * 0.14, '#cdc8bb', '#aaa598', 7); });
    [[66.4, 10.6, 1], [68.3, 34.6, 1]].forEach(function (s) { var u = O(s[0], s[1]); K.box(u[0], TY + 0.36, u[1], 2.4, 0.12, 0.7, '#b8845a'); K.box(u[0] - 0.9, TY, u[1], 0.14, 0.36, 0.6, '#6b7379'); K.box(u[0] + 0.9, TY, u[1], 0.14, 0.36, 0.6, '#6b7379'); });
    [[59.2, 13.0], [69.9, 19.5], [59.2, 30.5], [69.9, 33], [64.5, 39.3]].forEach(function (s) { var u = O(s[0], s[1]); K.box(u[0], TY, u[1], 0.16, 0.75, 0.16, '#4a555c'); K.box(u[0], TY + 0.75, u[1], 0.3, 0.26, 0.3, '#f4e8cf', '#ffcf87'); });
    for (i = 0; i < 30; i++) { var sx = i < 16 ? 70.0 : X0 + 0.6 + (i - 16) * 0.83, sz = i < 16 ? 9.6 + i * 1.95 : 39.7; var v = O(sx, sz); shrub(K, v[0], TY, v[1], 0.42 + r() * 0.26, r, i % 3 ? null : BLOOM[i % 5]); }
    /* South: steps, a paved square and flower beds, all lower than the deck */
    var S0 = 42 + more, S1 = Z1 - 9.1; K.at(0, GY, (S0 + S1) / 2, 0); var zc = (S0 + S1) / 2, a0 = S0 - zc, a1 = S1 - zc; for (i = 0; i < 5; i++) K.box(0, 0, a0 + 0.35 + i * 0.7, 15, 1.92 - i * 0.4, 0.7, '#d9dbda', null, '#c3c6c5');
    K.flat(-12, 12, a0, a1, 0.1, '#cbc9c2'); for (i = -5; i <= 5; i++) K.flat(i * 2.2 - 0.04, i * 2.2 + 0.04, a0, a1, 0.12, '#b3b0a8'); for (i = 0; i * 2.2 < a1 - a0; i++) K.flat(-12, 12, a0 + i * 2.2 - 0.04, a0 + i * 2.2 + 0.04, 0.12, '#b3b0a8');
    [-1, 1].forEach(function (s) { for (j = 0; j < 2; j++) { var bz = a0 + 6.2 + j * 4.4; if (bz > a1 - 1.6) continue; K.box(s * 8.4, 0, bz, 4.4, 0.55, 2.5, '#5c4631', null, '#d9dbda'); for (i = 0; i < 9; i++) shrub(K, s * 8.4 - 1.7 + (i % 5) * 0.85, 0.5, bz + (i < 5 ? -0.6 : 0.55), 0.42 + r() * 0.18, r, i % 2 ? BLOOM[(i + j) % 5] : null); }
      for (i = 0; i < 15; i++) { K.at(s * (14.5 + i * 3.35), GY, S0 + 0.95 + (i % 2) * 0.35, 0); shrub(K, 0, 0.05, 0, 0.75 + r() * 0.35, r, i % 3 === 1 ? BLOOM[i % 5] : null); } K.at(0, GY, zc, 0); });
    for (i = 0; i < 16; i++) { if (i < 2 || i > 9) { K.at(-66.4, GY, -38 + i * 5, 0); shrub(K, 0, 0.05, 0, 0.7 + r() * 0.35, r, i % 4 === 1 ? BLOOM[i % 5] : null); } K.at(-60 + i * 8, GY, -43.4, 0); shrub(K, 0, 0.05, 0, 0.7 + r() * 0.35, r, null); if (-38 + i * 5 < 6) { K.at(66.4, GY, -38 + i * 5, 0); shrub(K, 0, 0.05, 0, 0.7 + r() * 0.35, r, i % 4 === 2 ? BLOOM[i % 5] : null); } }
  }
  function pondR(t) { return 1 + Math.sin(t * 2 + 0.6) * 0.1 + Math.sin(t * 3) * 0.07; }
  function pondShape() { var o = []; for (var i = 0; i < 38; i++) { var t = i / 38 * Math.PI * 2, k = pondR(t); o.push([64.6 + Math.cos(t) * 3.9 * k, 23 + Math.sin(t) * 8.6 * k]); } return o; }
  function inPond(x, z, m) { var dx = (x - 64.6) / 3.9, dz = (z - 23) / 8.6, t = Math.atan2(dz, dx); return Math.hypot(dx, dz) < pondR(t) - (m || 0) / 4; }
  /* Long bridge over the ring road to the office block in the east */
  function buildRoadBridge(K) {
    var G = cityKit(true); K.at(90, 0, -16, 0); var L = { at: K.at, box: K.box, quad: K.quad }; bridge(L, { quad: function (a, b, c, d, h) { G.quad([a[0] + 90, a[1], a[2] - 16], [b[0] + 90, b[1], b[2] - 16], [c[0] + 90, c[1], c[2] - 16], [d[0] + 90, d[1], d[2] - 16], h); } }, 'x', 0, 65.4 - 90, 114.2 - 90, 3.6, 3.6, 3.0);
    [70.2, 88.4, 101].forEach(function (x) { [-1.3, 1.3].forEach(function (z) { K.box(x - 90, GY, z, 0.55, 3.25 - GY, 0.55, '#c3c8ca'); }); K.box(x - 90, 2.95, 0, 0.8, 0.32, 3.4, '#c3c8ca'); });
    var g = kitMesh(G, glassMaterial(), 'road-bridge-glass'); g.renderOrder = -1;
  }
  /* The cliff in the west: rows of flat stone faces, a green edge on top and a gap where the water comes down */
  var FALL = { z: -24, x: -119.5, h: 25 };
  function cliffAt(z, v) { /* v 0 = foot, 1 = edge */
    var u = Math.abs(z - FALL.z), env = Math.max(0, Math.min(1, (46 - u) / 15)); env = env * env * (3 - 2 * env); var gap = Math.min(1, Math.max(0, 1.35 - u / 5.4)), n = Math.sin(z * 0.71) * 0.9 + Math.sin(z * 1.93 + v * 3) * 0.75 + Math.sin(v * 13 + z * 0.35) * 0.5 + Math.sin(z * 3.7) * 0.55;
    return [FALL.x - v * 2.6 - gap * 3.2 + n * (0.35 + 0.9 * (1 - gap)) + (1 - env) * -5, GY - 0.4 + (FALL.h * env + Math.sin(z * 0.45) * 1.3 * env * (1 - gap) - gap * 1.2) * v, z];
  }
  function buildCliff(K) {
    var r = rndOf(31), n = 72, m = 8, i, j, z0 = FALL.z - 46, dz = 92 / n, ROCK = linHex('#9a9385'), DARK = linHex('#6f695e'), MOSS = linHex('#6f8a48'), q1 = new T.Color(); K.at(-118, 0, FALL.z, 0); var L = function (p) { return [p[0] + 118, p[1], p[2] - FALL.z]; };
    for (i = 0; i < n; i++) { var pil = 0.5 + 0.5 * Math.sin(i * 1.7) * Math.sin(i * 0.61 + 1); for (j = 0; j < m; j++) { var a = z0 + i * dz, b = a + dz, v0 = j / m, v1 = (j + 1) / m, dark = Math.abs((a + b) / 2 - FALL.z) < 4.6 ? 0.75 : 0;
      q1.copy(ROCK).lerp(DARK, Math.max(dark, 0.55 * pil * (0.55 + 0.45 * Math.sin(j * 2.1 + i * 0.5)) + r() * 0.12)); if (!dark && j === m - 1) q1.lerp(MOSS, 0.35 + r() * 0.5); var cc = [q1.r, q1.g, q1.b], A = cliffAt(a, v0), B = cliffAt(b, v0), C = cliffAt(b, v1), E = cliffAt(a, v1);
      if ((i + j) % 2) { K.quad(L(B), L(A), L(E), L(E), cc); K.quad(L(B), L(E), L(C), L(C), cc); } else { K.quad(L(B), L(A), L(C), L(C), cc); K.quad(L(A), L(E), L(C), L(C), cc); } } }
    for (i = 0; i < n; i++) { var p = cliffAt(z0 + i * dz, 1), q = cliffAt(z0 + (i + 1) * dz, 1); K.quad(L(q), L(p), L([-134, p[1] + 0.6, p[2]]), L([-134, q[1] + 0.6, q[2]]), i % 2 ? '#6b8b42' : '#6f9145'); }
    for (i = 0; i < 46; i++) { var z = FALL.z + (r() - 0.5) * 78; if (Math.abs(z - FALL.z) < 4.5) continue; var f = cliffAt(z, 0); rock(K, f[0] + 118 + 0.8 + r() * 2.6, GY + 0.1, z - FALL.z, 1.0 + r() * 1.5, r); }
    [-5.4, 5.6, -7.2, 7.4].forEach(function (d, k) { var e = cliffAt(FALL.z + d, 0); rock(K, e[0] + 119.4, GY + 0.2, d, 1.7 - k * 0.2, r); });
    for (i = 0; i < 34; i++) { var zt = FALL.z + (r() - 0.5) * 80; if (Math.abs(zt - FALL.z) < 5.6) continue; var tp = cliffAt(zt, 1); if (tp[1] < 6) continue; tree(K, tp[0] - 2.2 - r() * 8, tp[1], zt, 1.0 + r() * 0.7, r() < 0.4 ? 'pine' : 'far', r); }
  }
  function waterNormalTex() {
    var n = 128, cv = D.createElement('canvas'); cv.width = cv.height = n; var c = cv.getContext('2d'), im = c.createImageData(n, n), P = Math.PI * 2 / n, W0 = [[1, 3, 0.8, 0.3], [-3, 2, 0.7, 1.7], [4, 1, 0.5, 4], [-2, -5, 0.45, 2.2], [6, -3, 0.35, 0.7], [5, 7, 0.26, 3.1], [-8, 4, 0.22, 5], [9, 2, 0.18, 1.1], [-3, 11, 0.16, 2.9]];
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) { var dx = 0, dy = 0; W0.forEach(function (w) { var k = Math.cos((w[0] * x + w[1] * y) * P + w[3]) * w[2]; dx += k * w[0]; dy += k * w[1]; }); var l = Math.hypot(dx, dy, 9), o = (y * n + x) * 4; im.data[o] = 128 - dx / l * 127; im.data[o + 1] = 128 - dy / l * 127; im.data[o + 2] = 128 + 9 / l * 127; im.data[o + 3] = 255; }
    c.putImageData(im, 0, 0); return mkTex(cv, 1, 1, false);
  }
  /* Lake and pond: one mesh. Two sheets of ripples slide over each other; the colour is lighter near the shore */
  function buildWater() {
    var p = [], uv = [], col = [], nor = [], idx = [], deep = linHex('#1b454a'), shore = linHex('#3f6f68');
    function sheet(cx, y, cz, pts, s) {
      var k = p.length / 3, n = pts.length, add = function (x, z, c) { p.push(x, y, z); nor.push(0, 1, 0); uv.push(x / s, -z / s); col.push(c.r, c.g, c.b); }; add(cx, cz, deep);
      [0.78, 1].forEach(function (f, j) { pts.forEach(function (q) { add(cx + (q[0] - cx) * f, cz + (q[1] - cz) * f, j ? shore : deep); }); });
      for (var i = 0; i < n; i++) { var a = k + 1 + i, b = k + 1 + (i + 1) % n; idx.push(k, b, a, a, b, b + n, a, b + n, a + n); }
    }
    var lk = []; for (var i = 0; i < 48; i++) { var t = i / 48 * Math.PI * 2; lk.push([-108 + Math.cos(t) * 19.4, -24 + Math.sin(t) * 66.5]); } sheet(-108, -1.86, -24, lk, 15); sheet(64.6, 0.15, 23, pondShape(), 4.2);
    var g = new T.BufferGeometry(), F = T.Float32BufferAttribute; g.setAttribute('position', new F(p, 3)); g.setAttribute('normal', new F(nor, 3)); g.setAttribute('uv', new F(uv, 2)); g.setAttribute('color', new F(col, 3)); g.setIndex(idx);
    waterMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.2, metalness: 0, envMapIntensity: 0.34, normalMap: waterNormalTex(), normalScale: new T.Vector2(0.28, 0.28) });
    waterMat.onBeforeCompile = function (sh) {
      sh.uniforms.uWave = waterT; sh.fragmentShader = 'uniform float uWave;\n' + sh.fragmentShader.replace('#include <normal_fragment_maps>', T.ShaderChunk.normal_fragment_maps.replace(/texture2D\(\s*normalMap,\s*vUv\s*\)/g, '(0.5 * (texture2D(normalMap, vUv + vec2(uWave * 0.021, uWave * 0.013)) + texture2D(normalMap, vUv * 1.63 - vec2(uWave * 0.017, uWave * -0.024))))'));
    };
    var m = new T.Mesh(g, waterMat); m.userData.voMerged = 1; m.name = 'water'; scene.add(m);
  }
  function buildFall() {
    var cv = D.createElement('canvas'); cv.width = 256; cv.height = 512; var c = cv.getContext('2d'), r = rndOf(12), i; c.fillStyle = 'rgba(214,232,238,0.86)'; c.fillRect(0, 0, 256, 512);
    for (i = 0; i < 230; i++) { var x = r() * 256, y = r() * 512, h = 60 + r() * 210, w = 1.5 + r() * 6, lt0 = r() < 0.68; [0, -512].forEach(function (o) { var g = c.createLinearGradient(0, y + o, 0, y + o + h), k = lt0 ? '255,255,255' : '126,166,184', a = lt0 ? 0.75 : 0.4; g.addColorStop(0, 'rgba(' + k + ',0)'); g.addColorStop(0.5, 'rgba(' + k + ',' + a + ')'); g.addColorStop(1, 'rgba(' + k + ',0)'); c.fillStyle = g; c.fillRect(x, y + o, w, h); }); }
    c.globalCompositeOperation = 'destination-out'; for (i = 0; i < 2; i++) { var e = c.createLinearGradient(i ? 256 : 0, 0, i ? 212 : 44, 0); e.addColorStop(0, 'rgba(0,0,0,1)'); e.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = e; c.fillRect(i ? 212 : 0, 0, 44, 512); }
    waterfallTex = mkTex(cv, 1, 1, true);
    var top = GY + FALL.h - 0.6, L = [[-131, top + 0.5], [-125.6, top + 0.35], [-123.6, top - 0.9], [-122.3, top - 5], [-121.0, top - 12], [-119.9, top - 19], [-119.2, GY + 0.45]], p = [], uv = [], idx = [], run = 0;
    L.forEach(function (q, n) { if (n) run += Math.hypot(q[0] - L[n - 1][0], q[1] - L[n - 1][1]); for (i = 0; i < 5; i++) { var s = i / 4 - 0.5; p.push(q[0] + (0.25 - s * s) * 2.4 * Math.min(1, n / 2), q[1], FALL.z - s * (7.6 + n * 0.35)); uv.push(i / 4, 1 - run / 19); } });
    for (var j = 0; j < L.length - 1; j++) for (i = 0; i < 4; i++) { var a = j * 5 + i; idx.push(a, a + 5, a + 1, a + 1, a + 5, a + 6); }
    var g0 = new T.BufferGeometry(); g0.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g0.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g0.setIndex(idx);
    var m = new T.Mesh(g0, new T.MeshBasicMaterial({ map: waterfallTex, transparent: true, side: T.DoubleSide, depthWrite: false })); m.userData.voMerged = 1; m.name = 'fall'; m.renderOrder = -1.9; scene.add(m); nightDim.push(m.material);
    /* foam on the lake and rising mist */
    var soft = makeGlowDiscTex('rgba(255,255,255,0.8)', 'rgba(255,255,255,0.3)'), fm = new T.Mesh(new T.PlaneGeometry(13, 17), new T.MeshBasicMaterial({ map: soft, transparent: true, opacity: 0.85, depthWrite: false })); fm.renderOrder = -1.85; fm.rotation.x = -Math.PI / 2; fm.position.set(-117, -1.7, FALL.z); fm.userData.voMerged = 1; scene.add(fm); nightDim.push(fm.material);
    var n = 15, mp = new Float32Array(n * 3), mg = new T.BufferGeometry(); mg.setAttribute('position', new T.BufferAttribute(mp, 3)); mist = new T.Points(mg, new T.PointsMaterial({ map: soft, size: 9, transparent: true, opacity: 0.3, depthWrite: false })); mist.frustumCulled = false; mist.renderOrder = -1.8; scene.add(mist); nightDim.push(mist.material);
    /* carp in the pond */
    var k0 = cityKit(true), C = '#ffffff'; [[0.62, 0], [0.3, 0.16], [-0.1, 0.17], [-0.45, 0.07], [-0.62, 0.02], [-0.92, 0.2]].forEach(function (s, q, A) { if (!q) return; var b = A[q - 1]; k0.quad([b[0], 0, b[1]], [b[0], 0, -b[1]], [s[0], 0, -s[1]], [s[0], 0, s[1]], C); });
    var list = []; for (i = 0; i < 9; i++) list.push({ a: i * 0.7, r: 0.3 + (i % 3) * 0.17, v: (i % 2 ? 1 : -1) * (0.12 + (i % 4) * 0.025), s: 0.75 + (i % 3) * 0.18 });
    var im = new T.InstancedMesh(k0.geos()[0], new T.MeshLambertMaterial({ side: T.DoubleSide }), 9); im.frustumCulled = false; im.userData.voMerged = 1; list.forEach(function (f, q) { im.setColorAt(q, linHex(['#e8743a', '#f4f1ea', '#e0522e', '#f0b04a'][q % 4])); }); scene.add(im); koi = { im: im, list: list }; stepWater(0);
  }
  var _km4 = null, _ke = null, _kq = null, _ks = null, _kv = null;
  function stepWater(t) {
    if (!koi) return; waterT.value = t; if (waterfallTex) waterfallTex.offset.y = (t * 0.62) % 1;
    var p = mist.geometry.attributes.position, i; for (i = 0; i < p.count; i++) { var ph = (t * 0.13 + i * 0.618) % 1; p.setXYZ(i, -117.4 + ph * 3.5 + Math.sin(i * 7) * 1.2, GY + 0.8 + ph * 5.5, FALL.z + Math.sin(i * 4.1) * 5 + Math.sin(t * 0.5 + i) * 0.7); } p.needsUpdate = true;
    if (!_km4) { _km4 = new T.Matrix4(); _ke = new T.Euler(); _kq = new T.Quaternion(); _ks = new T.Vector3(); _kv = new T.Vector3(); }
    koi.list.forEach(function (f, n) { var a = f.a + t * f.v, x = Math.cos(a) * 3.9 * f.r, z = Math.sin(a) * 8.6 * f.r, dx = -Math.sin(a) * 3.9 * f.v, dz = Math.cos(a) * 8.6 * f.v; _ke.set(0, Math.atan2(-dz, dx) + Math.sin(t * 4 + n) * 0.12, 0); koi.im.setMatrixAt(n, _km4.compose(_kv.set(64.6 + x, 0.175 + n * 0.002, 23 + z), _kq.setFromEuler(_ke), _ks.set(f.s, 1, f.s))); }); koi.im.instanceMatrix.needsUpdate = true;
  }
  /* A person can walk out to z -36. In the aisle under the bridge nothing is in the way, so the north side stays; it goes only when a wing would cover the person */
  function northHides(c, x, z) {
    if (z >= -33.7) return false; var x0 = -4.5, x1 = 0.5, k = (c.z + 34.15) / (c.z - z), at = z < -34.15 ? c.x + (x - c.x) * k : x; return x < x0 || x > x1 || at < x0 || at > x1;
  }
  /* A side of the campus goes away as soon as the camera passes it, and comes back when the camera returns */
  function stepSides(me, dt, anim) {
    var c = camera.position; sides.forEach(function (s) {
      var on = s.id === 'n' ? c.z > -33.6 && !(me && northHides(c, me.x, me.z)) : s.id === 'w' ? c.x > -58.4 : c.x < 58.4;
      s.k = anim ? Math.max(0, Math.min(1, s.k + (on ? dt * 2.6 : -dt * 5))) : on ? 1 : 0;
      var v = s.k > 0.01; s.u.value = s.k; if (s.m) s.m.visible = v; if (s.g) { s.g.visible = v; s.gm.opacity = 0.38 * s.k; }
    });
  }
  /* Tiny work (a few dots on the screen) uses a plainer shape while the camera is far from the lines */
  function stepLod() {
    var c = camera.position, d = Math.hypot(Math.max(-55 - c.x, 0, c.x - ROOM_X2), Math.max(0, c.y - 2), Math.max(4 - c.z, 0, c.z - ROOM_Z2)), far = lodFar ? d > 27 : d > 30; if (far === lodFar) return; lodFar = far;
    lods.forEach(function (o) { if (o.im) o.im.geometry = far ? o.far : o.near; else o.m.visible = (o.m.userData.lod === 'far') === far; });
  }

  function buildCity() {
    var more = ROOM_Z2 - 40, Z1 = 66 + more, K = cityKit(), r = rndOf(2026), i, j, A = {}, B = {}, AS = TAR, WH = '#ffffff', YE = '#e5c158', pools = [];
    RING = ringMake(-80, 80, -58, Z1, 14);
    function strip(o0, o1, y, c) { for (var n = 1; n < RING.P.length; n++) { var a = RING.P[n - 1], b = RING.P[n]; K.at((a.x + b.x) / 2, 0, (a.z + b.z) / 2, 0); var mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, q0 = function (p, o) { return [p.x + p.nx * o - mx, y, p.z + p.nz * o - mz]; }; K.quad(q0(a, o1), q0(a, o0), q0(b, o0), q0(b, o1), c); } }
    function dash(s0, s1, o0, o1, y, c) { var m = ringAt((s0 + s1) / 2, 0, A), x = m.x, z = m.z; K.at(x, 0, z, 0); var q0 = function (s, o) { var t = ringAt(s, o, B); return [t.x - x, y, t.z - z]; }; K.quad(q0(s0, o1), q0(s0, o0), q0(s1, o0), q0(s1, o1), c); }
    strip(-5.6, 5.6, GY + 0.1, AS); strip(-6.0, -5.6, GY + 0.2, '#c9cccd'); strip(5.6, 6.0, GY + 0.2, '#c9cccd'); strip(-9.0, -6.0, GY + 0.16, '#5b9a78'); strip(-9.0, -8.8, GY + 0.2, WH); strip(-6.3, -6.1, GY + 0.2, WH); strip(-5.1, -4.88, GY + 0.16, WH); strip(4.88, 5.1, GY + 0.16, WH);
    /* A bed of darker grass where the campus deck meets the lawn */
    var dx = 64.7, dz0 = -41.7, dz1 = 41.7 + more; [[0, dz0 - 2, 130, 4], [0, dz1 + 2, 130, 4], [dx + 2, more / 2, 4, 83.4 + more], [-dx - 2, more / 2, 4, 83.4 + more]].forEach(function (b, n) { K.at(b[0], GY + 0.07, b[1], 0); K.flat(-b[2] / 2, b[2] / 2, -b[3] / 2, b[3] / 2, 0, '#a9a69e'); });
    var cross = [[ringMidS(0, -58), 0], [ringMidS(80, 20), 1], [ringMidS(0, Z1), 2], [ringMidS(-80, 10), 3]];
    function ringMidS(x, z) { var best = 0, bd = 1e9; for (var s = 0; s < RING.len; s += 1) { ringAt(s, 0, A); var d = Math.hypot(A.x - x, A.z - z); if (d < bd) { bd = d; best = s; } } return best; }
    for (i = 0; i < RING.len - 4; i += 9) if (!cross.some(function (c) { return Math.abs(c[0] - i - 2) < 8; })) dash(i, i + 4, -0.14, 0.14, GY + 0.16, YE);
    cross.forEach(function (c) { for (j = -4; j <= 4; j++) dash(c[0] - 2, c[0] + 2, j * 1.15 - 0.34, j * 1.15 + 0.34, GY + 0.17, WH); [[-3.6, 0, 5], [3.6, -5, 0]].forEach(function (h) { dash(c[0] + h[0] - 0.22, c[0] + h[0] + 0.22, h[1], h[2], GY + 0.17, WH); }); });
    /* Road to the office blocks and the solar car park, east */
    K.at(120, GY, -34, 0); K.flat(-35, 34, -4.6, 4.6, 0.09, AS); for (i = -32; i < 32; i += 9) K.flat(i, i + 4, -0.14, 0.14, 0.14, YE); K.flat(-34, 34, 4.1, 4.3, 0.14, WH); K.flat(-34, 34, -4.3, -4.1, 0.14, WH);
    tower(K, 100, -52, 22, 14, 3, 0, '#e4e7e8', r); tower(K, 129, -53, 20, 15, 4, 0, '#cfd6da', r); tower(K, 104, -80, 26, 14, 3, 0.25, '#dfe2e2', r); tower(K, 122, -16, 16, 13, 2, 0, '#e9eaea', r);
    K.at(107, GY, 27, 0); K.flat(-18.5, 17.5, -26, 26, 0.09, AS); [[-14, -6], [10, 18]].forEach(function (z) { K.flat(-22, -18, z[0], z[1], 0.09, AS); });
    [-16.5, -0.5, 15.5].forEach(function (z, row) {
      for (i = 0; i <= 6; i++) K.flat(-13.9 + i * 4.6, -13.7 + i * 4.6, z - 4.2, z + 4.2, 0.14, WH);
      [-12.6, 0, 12.6].forEach(function (x) { K.box(x, 0, z - 3.9, 0.34, 4.9, 0.34, '#d8dde0'); K.box(x, 4.3, z, 0.22, 0.3, 8.4, '#d8dde0'); });
      solar(K, -14.6, 14.6, z - 5, z + 5, 5.3, 4.5, 12, 4);
      for (i = 0; i < 3; i++) { K.box(-9.2 + i * 9.2, 0, z - 4.7, 0.7, 2.1, 0.45, '#f4f7f8'); K.box(-9.2 + i * 9.2, 1.35, z - 4.45, 0.5, 0.5, 0.06, '#2f9e6b', '#5cf0a6'); }
      for (i = 0; i < 6; i++) if ((i * 5 + row * 3) % 7 !== 2) { K.at(107 - 11.5 + i * 4.6, GY + 0.1, 27 + z + 0.3, i % 2 ? Math.PI / 2 : -Math.PI / 2); drawCar(K, ['#f1f3f4', '#7d98ab', '#2d3a46', '#c9cfd3', '#1e66b4', '#8c9499'][(i + row * 2) % 6]); K.at(107, GY, 27, 0); }
    });
    /* Street lamps: the light itself is a soft patch on the road, seen after dark only */
    for (i = 0; i < 22; i++) { var a = ringAt(RING.len * (i + 0.5) / 22, i % 2 ? 6.7 : -6.7, {}), s = i % 2 ? -1 : 1; K.at(a.x, GY, a.z, a.yaw); K.box(0, 0, 0, 0.16, 6.6, 0.16, '#7e878d'); K.box(0, 6.5, -s * 1.1, 0.14, 0.12, 2.3, '#7e878d'); K.box(0, 6.4, -s * 2.0, 0.34, 0.1, 0.9, '#f2ead9', '#ffd9a0'); var pl = ringAt(RING.len * (i + 0.5) / 22, i % 2 ? 3.6 : -3.6, {}); pools.push([pl.x, pl.z, 8]); }
    [[107, 18.5], [107, 34.5], [100, -34], [128, -34], [38, Z1 - 12]].forEach(function (q0) { pools.push([q0[0], q0[1], 10]); });
    /* The stone sign in front of the campus */
    var sx = 38, sz = Z1 - 12.5; K.at(sx, GY, sz, 0); K.disc(0, 0.12, 0, 11, 4.2, '#6d5a42', '#5f7f3c', 20); K.quad([-7, 0, 0.9], [7.4, 0, 0.9], [7, 4.6, 0.55], [-6, 4.6, 0.55], '#e6e9ea'); K.quad([7.4, 0, -0.9], [-7, 0, -0.9], [-6, 4.6, -0.55], [7, 4.6, -0.55], '#e6e9ea'); K.quad([7.4, 0, 0.9], [7.4, 0, -0.9], [7, 4.6, -0.55], [7, 4.6, 0.55], '#c6cbce'); K.quad([-7, 0, -0.9], [-7, 0, 0.9], [-6, 4.6, 0.55], [-6, 4.6, -0.55], '#c6cbce'); K.quad([-6, 4.6, 0.55], [7, 4.6, 0.55], [7, 4.6, -0.55], [-6, 4.6, -0.55], '#f4f6f6');
    for (i = 0; i < 34; i++) { var t = i / 34 * 6.283, q = 0.72 + r() * 0.24; K.blob(Math.cos(t) * 10.4 * q, 0.35, Math.sin(t) * 3.9 * q, 0.55 + r() * 0.3, 0.5 + r() * 0.2, '#3a6629', ['#7ea04d', '#8d7fc0', '#e5c158', '#7ea04d', '#c98fb0'][i % 5], 5); }
    /* Low hedges on the campus side (nothing tall there: the view behind a walking person stays open), trees on the far side of the road */
    for (i = 0; i < 64; i++) { a = ringAt(RING.len * (i + 0.3) / 64, -10.2, {}); if (a.z > 50 && Math.abs(a.x) < 14) continue; if (a.x > 60 && a.z > 7 && a.z < 42 || a.x < -60 && a.z > -30 && a.z < 11) continue; K.at(a.x, GY, a.z, a.yaw); K.blob(0, 0.45, 0, 1.5, 0.75, '#3a6629', '#7ea04d', 8); }
    function free(x, z) { /* keep the lake, the car park, the blocks, their road and the view of the big letters clear */
      var lx = (x + 108) / 23, lz = (z + 24) / 73; if (lx * lx + lz * lz < 1) return false; if (x > 82 && x < 129 && z > -3 && z < 57) return false; if (x > 82 && z > -92 && z < -6 && x < 158) return false;
      if (x < -98 && x > -136 && z > -72 && z < 24) return false; if (x > 62 && x < 116 && z > -21 && z < -11) return false; return !(z < -94 && z > -122 && Math.abs(x) < 50);
    }
    for (i = 0; i < 46; i++) { a = ringAt(RING.len * i / 46, 9.6, {}); if (free(a.x, a.z) && !(a.x > 80 && a.z > -42 && a.z < -26)) tree(K, a.x, GY, a.z, 0.9 + r() * 0.35, 'near', r); }
    for (i = 0; i < 1000; i++) { var an = r() * 6.283, R = 92 + Math.pow(r(), 0.8) * 98, x = Math.cos(an) * R, z = Math.sin(an) * R; if (Math.abs(x) < 93 && z > -72 && z < Z1 + 14) continue; if (!free(x, z)) continue; var h = landH(x, z); if (h < 1 && r() < 0.5) continue; tree(K, x, GY + h - 0.3, z, 0.9 + r() * 0.7, r() < 0.4 ? 'pine' : 'far', r); }
    var texts = []; buildPlaza(K, sx, sz, texts); buildBuildings(K); buildGarden(K); buildRoadBridge(K); buildCliff(K); buildWater(); buildFall();
    K.at(-108, 0, -24, 0); K.disc(0, -1.95, 0, 20.8, 69.5, '#a99f8c', '#a99f8c', 40);
    var mat = cityMaterial(); K.geos().forEach(function (g) { var m = new T.Mesh(g, mat); m.userData.voMerged = 1; m.name = 'city'; scene.add(m); });
    /* Patches of light under the lamps: one mesh */
    var pp = [], pu = [], pi = []; pools.forEach(function (q0) { var k = pp.length / 3; [[-1, 1], [1, 1], [1, -1], [-1, -1]].forEach(function (c) { pp.push(q0[0] + c[0] * q0[2], GY + 0.3, q0[1] + c[1] * q0[2]); pu.push((c[0] + 1) / 2, (c[1] + 1) / 2); }); pi.push(k, k + 1, k + 2, k, k + 2, k + 3); });
    var pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(pp, 3)); pg.setAttribute('uv', new T.Float32BufferAttribute(pu, 2)); pg.setIndex(pi);
    var pm = new T.MeshBasicMaterial({ map: makeGlowDiscTex('rgba(255,179,89,0.75)', 'rgba(255,179,89,0.26)'), transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }); pm.userData = { top: 0.62 }; var pmh = new T.Mesh(pg, pm); pmh.renderOrder = -1.7; pmh.userData.voMerged = 1; scene.add(pmh); indoorLights.push(pm);
    /* Letters on the stone, both sides */
    var cv = D.createElement('canvas'); cv.width = 1024; cv.height = 512; var c = cv.getContext('2d'); c.fillStyle = '#0e2a54'; c.beginPath(); c.moveTo(150, 40); c.lineTo(232, 176); c.lineTo(68, 176); c.closePath(); c.moveTo(150, 92); c.lineTo(112, 156); c.lineTo(196, 156); c.closePath(); c.fill('evenodd');
    c.font = 'italic 900 176px "Segoe UI","Arial",sans-serif'; c.textBaseline = 'alphabetic'; c.fillText('AISIN', 268, 178); c.font = 'italic 600 74px "Segoe UI","Arial",sans-serif'; c.textAlign = 'center'; c.fillText('We Touch the Future', 512, 282);
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(60, 372); c.lineTo(112, 458); c.lineTo(8, 458); c.closePath(); c.moveTo(60, 404); c.lineTo(36, 445); c.lineTo(90, 445); c.closePath(); c.fill('evenodd'); c.textAlign = 'left'; c.font = 'italic 900 116px "Segoe UI","Arial",sans-serif'; c.fillText('AISIN', 124, 458, 372);
    c.textAlign = 'center'; c.font = '800 92px "Leelawadee UI","Noto Sans Thai","Segoe UI",sans-serif'; c.fillText('จุดรวมพล', 768, 416); c.font = '700 50px "Segoe UI","Arial",sans-serif'; c.fillText('ASSEMBLY POINT', 768, 486);
    var tg = new T.BufferGeometry(), tl = 0.076; tg.setAttribute('position', new T.Float32BufferAttribute([-5.2, 0.7, 0.88, 5.8, 0.7, 0.88, 5.8, 4.14, 0.62, -5.2, 4.14, 0.62, 5.8, 0.7, -0.88, -5.2, 0.7, -0.88, -5.2, 4.14, -0.62, 5.8, 4.14, -0.62], 3)); tg.setAttribute('normal', new T.Float32BufferAttribute([0, tl, 1, 0, tl, 1, 0, tl, 1, 0, tl, 1, 0, tl, -1, 0, tl, -1, 0, tl, -1, 0, tl, -1], 3)); tg.setAttribute('uv', new T.Float32BufferAttribute([0, 0.375, 1, 0.375, 1, 1, 0, 1, 0, 0.375, 1, 0.375, 1, 1, 0, 1], 2)); tg.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
    (function () { /* the flag and the assembly sign use the lower part of the same picture */
      var A = tg.attributes, P0 = Array.from(A.position.array), N0 = Array.from(A.normal.array), U0 = Array.from(A.uv.array), I0 = Array.from(tg.index.array), F = T.Float32BufferAttribute;
      texts.forEach(function (t) { var n = P0.length / 3, f = t[0][1][0] > t[0][0][0] ? 1 : -1, a = t[3] ? 0.5 : 0, u = [t[1], t[2], t[2], t[1]]; t[0].forEach(function (p0, k) { P0.push(p0[0] - sx, p0[1] - GY, p0[2] - sz); N0.push(0, 0, f); U0.push(a + u[k] * 0.5, k < 2 ? 0.015 : 0.36); }); I0.push(n, n + 1, n + 2, n, n + 2, n + 3); });
      tg.setAttribute('position', new F(P0, 3)); tg.setAttribute('normal', new F(N0, 3)); tg.setAttribute('uv', new F(U0, 2)); tg.setIndex(I0);
    })();
    var ts = new T.Mesh(tg, new T.MeshLambertMaterial({ map: mkTex(cv, 0, 0, true), transparent: true, depthWrite: false })); ts.position.set(sx, GY, sz); ts.userData.voMerged = 1; scene.add(ts);
    /* Traffic keeps left: the outer lane runs clockwise, the inner lane the other way. One speed per lane, so nobody ever runs into anybody */
    cityCars = []; var paints = ['#f4f6f7', '#1e66b4', '#8c979f', '#2b3742', '#d9dde0', '#7fa3b5', '#b9462f', '#f4f6f7'];
    function fleet(draw, list) {
      var k0 = cityKit().one(); draw(k0); var im = new T.InstancedMesh(k0.geos()[0], mat, list.length); im.frustumCulled = false; im.userData.voMerged = 1;
      list.forEach(function (v, n) { im.setColorAt(n, v.col ? linHex(v.col) : new T.Color(0xffffff)); }); scene.add(im); cityCars.push({ im: im, list: list });
    }
    var L = RING.len; fleet(function (k0) { drawCar(k0, '#ffffff'); }, paints.map(function (p, n) { return { col: p, s: L * (n / 8 + (n % 3) * 0.03), out: n % 2 === 0 }; }));
    fleet(drawShuttle, [{ s: L * 0.17, out: true }, { s: L * 0.72, out: false }]); stepCity(0);
  }
  var _cm = null, _cp = {};
  function stepCity(t) {
    if (!_cm) _cm = new T.Matrix4();
    cityCars.forEach(function (f) {
      f.list.forEach(function (v, n) { var o = ringAt(v.out ? v.s + t * 7.5 : v.s - t * 6.8, v.out ? 2.7 : -2.7, _cp); _cm.makeRotationY(o.yaw + (v.out ? 0 : Math.PI)); _cm.setPosition(o.x, GY + 0.1, o.z); f.im.setMatrixAt(n, _cm); });
      f.im.instanceMatrix.needsUpdate = true;
    });
  }

  /* Custom GLSL Makoto Shinkai Vivid Sky Dome + Procedural Painterly Clouds + Distant Open-World Horizon Silhouette */
  function buildAnimeSkyDome() {
    skyUniforms = {
      topCol: { value: new T.Color('#1d4ed8') },
      midCol: { value: new T.Color('#38bdf8') },
      horCol: { value: new T.Color('#e0f2fe') },
      sunDir: { value: new T.Vector3(0.45, 0.52, 0.45).normalize() },
      sunCol: { value: new T.Color('#fef08a') },
      uTime:  { value: 0 },
      night:  { value: 0 }
    };
    var mat = new T.ShaderMaterial({
      uniforms: skyUniforms, side: T.BackSide, depthWrite: false,
      vertexShader: 'varying vec3 vPos; void main(){ vPos = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader:
        'uniform vec3 topCol; uniform vec3 midCol; uniform vec3 horCol; uniform vec3 sunDir; uniform vec3 sunCol; uniform float uTime; uniform float night; varying vec3 vPos;' +
        'float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }' +
        'float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }' +
        'void main(){ float h = clamp(vPos.y, 0.0, 1.0); vec3 col = mix(horCol, midCol, smoothstep(0.0, 0.28, h)); col = mix(col, topCol, smoothstep(0.24, 0.82, h));' +
        'vec2 uv = vPos.xz / (h + 0.35) * 1.45 + vec2(uTime * 0.012, uTime * 0.005);' +
        'float cl = noise(uv) * 0.6 + noise(uv * 2.3) * 0.4; float cmask = smoothstep(0.56, 0.78, cl) * smoothstep(0.04, 0.22, h) * (1.0 - smoothstep(0.55, 0.88, h));' +
        'col = mix(col, mix(mix(vec3(1.0, 0.99, 0.97), horCol, 0.35), horCol * 1.25, night), cmask * 0.42);' +
        'if (night > 0.01) { vec2 sp = vec2(atan(vPos.z, vPos.x) * 60.0, vPos.y * 90.0); vec2 sf = fract(sp) - 0.5; float st = step(0.972, hash(floor(sp))) * smoothstep(0.16, 0.0, length(sf)); col += vec3(0.75, 0.82, 1.0) * st * night * smoothstep(0.05, 0.3, h) * (1.0 - cmask); }' +
        'float sd = max(dot(normalize(vPos), normalize(sunDir)), 0.0); col += sunCol * (pow(sd, 14.0) * 0.25 + pow(sd, 140.0) * 0.72) * (1.0 - night * 0.75); gl_FragColor = vec4(col, 1.0); }'
    });
    var dome = new T.Mesh(new T.SphereGeometry(275, 36, 22), mat); dome.renderOrder = 7;
    scene.add(dome);

    /* The valley: green hills (lake, cliff and waterfall come with buildCity) */
    var toonG = getToonGradTex();
    buildLand();

    /* Iconic Hollywood-Style Freestanding 3D AISIN Delta Icon + Individual Letters (A I S I N) + "We Touch the Future" + Futuristic Concept EV Car! */
    var hwGroup = new T.Group(); hwGroup.position.set(-2, -2.0, -118); scene.add(hwGroup);
    var strutMat = new T.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.5, roughness: 0.35, envMapIntensity: 0.55 });
    var aisinFaceMat = new T.MeshBasicMaterial({ color: '#f8fafc', toneMapped: false });
    var aisinSideMat = new T.MeshStandardMaterial({ color: '#001e78', metalness: 0.35, roughness: 0.25, emissive: '#001e78', emissiveIntensity: 0.35 });
    var aisinNavyMat = new T.MeshStandardMaterial({ color: '#002288', metalness: 0.4, roughness: 0.22, emissive: '#1e3a8a', emissiveIntensity: 0.3 });
    var extOpt = { depth: 1.5, bevelEnabled: true, bevelThickness: 0.22, bevelSize: 0.16, bevelSegments: 3 };

    /* 1) Freestanding 3D Sculpted AISIN Triangle/Delta Icon (left of A I S I N) */
    var icoG = new T.Group(); icoG.position.set(-34, 22.8, 10.2); hwGroup.add(icoG);
    var triShape = new T.Shape();
    triShape.moveTo(0, 10.4); triShape.lineTo(5.6, 0); triShape.lineTo(-5.6, 0); triShape.closePath();
    var triHole = new T.Path();
    triHole.moveTo(0, 6.9); triHole.lineTo(-2.8, 1.5); triHole.lineTo(3.4, 1.5); triHole.closePath();
    triShape.holes.push(triHole);
    var icoMesh = new T.Mesh(new T.ExtrudeGeometry(triShape, { depth: 1.8, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.18, bevelSegments: 3 }), [aisinFaceMat, aisinNavyMat]);
    icoG.add(icoMesh);
    var icoAccent = new T.Mesh(new T.BoxGeometry(6.8, 0.55, 2.2), new T.MeshBasicMaterial({ color: '#38bdf8', toneMapped: false }));
    icoAccent.position.set(1.2, 1.4, 0.9); icoAccent.rotation.z = 0.28; icoG.add(icoAccent);
    [-3.5, 3.5].forEach(function (lx) {
      var lg = new T.Mesh(new T.BoxGeometry(0.42, 11, 0.42), strutMat); lg.position.set(lx, -5.2, 0.7); icoG.add(lg);
    });

    /* 2) Individual Freestanding 3D Hollywood Letters: A  I  S  I  N (with italic AISIN slant & steel truss legs!) */
    function addLetterMesh(shape, px) {
      var lg = new T.Group(); lg.position.set(px, 23.0, 10.2); hwGroup.add(lg);
      var geo = new T.ExtrudeGeometry(shape, extOpt);
      /* Apply authentic AISIN rightward italic shear */
      var pos = geo.attributes.position;
      for (var i = 0; i < pos.count; i++) { pos.setX(i, pos.getX(i) + pos.getY(i) * 0.24); }
      geo.computeVertexNormals();
      var mesh = new T.Mesh(geo, [aisinFaceMat, aisinSideMat]);
      mesh.castShadow = true; lg.add(mesh);
      /* Hollywood steel scaffolding legs behind each individual letter */
      [1.2, 5.2].forEach(function (sx) {
        var vLeg = new T.Mesh(new T.BoxGeometry(0.38, 13.5, 0.38), strutMat); vLeg.position.set(sx, -4.5, -0.3); lg.add(vLeg);
        var bLeg = new T.Mesh(new T.BoxGeometry(0.34, 15.0, 0.34), strutMat); bLeg.position.set(sx, -3.8, -3.2); bLeg.rotation.x = 0.4; lg.add(bLeg);
      });
      /* Golden uplight spotlight at foot of each letter */
      var lamp = new T.Mesh(new T.SphereGeometry(0.45, 10, 8), new T.MeshBasicMaterial({ color: '#fef08a', toneMapped: false }));
      lamp.position.set(3.4, -0.4, 1.8); lg.add(lamp);
      var glow = new T.Mesh(new T.PlaneGeometry(7.5, 13), new T.MeshBasicMaterial({ map: makeGlowDiscTex('rgba(56,189,248,0.28)', 'rgba(255,255,255,0.06)'), transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
      glow.position.set(4.2, 5.2, 1.4); lg.add(glow);
    }

    /* Shape A (sweeping AISIN left curve + curved crossbar) */
    var sA = new T.Shape();
    sA.moveTo(0, 0); sA.lineTo(1.2, 7.6); sA.quadraticCurveTo(1.8, 10.2, 4.6, 10.2); sA.lineTo(8.2, 10.2); sA.lineTo(8.2, 0); sA.lineTo(5.8, 0); sA.lineTo(5.8, 3.6); sA.quadraticCurveTo(3.5, 3.6, 2.4, 2.2); sA.lineTo(2.1, 0); sA.closePath();
    var hA = new T.Path(); hA.moveTo(2.8, 4.9); hA.lineTo(5.8, 4.9); hA.lineTo(5.8, 8.2); hA.lineTo(4.6, 8.2); hA.quadraticCurveTo(3.3, 8.2, 3.0, 6.8); hA.closePath();
    sA.holes.push(hA); addLetterMesh(sA, -24.5);

    /* Shape I #1 */
    var sI1 = new T.Shape();
    sI1.moveTo(1.2, 0); sI1.lineTo(3.8, 0); sI1.lineTo(3.8, 10.2); sI1.lineTo(1.2, 10.2); sI1.closePath();
    addLetterMesh(sI1, -13.2);

    /* Shape S (dynamic AISIN diagonal S) */
    var sS = new T.Shape();
    sS.moveTo(0.2, 0); sS.lineTo(5.6, 0); sS.quadraticCurveTo(8.2, 0, 8.2, 2.8); sS.quadraticCurveTo(8.2, 4.8, 5.8, 5.8); sS.lineTo(3.4, 6.8); sS.quadraticCurveTo(2.6, 7.2, 2.6, 7.8); sS.quadraticCurveTo(2.6, 8.3, 3.6, 8.3); sS.lineTo(7.8, 8.3); sS.lineTo(7.8, 10.2); sS.lineTo(2.6, 10.2); sS.quadraticCurveTo(0.2, 10.2, 0.2, 7.6); sS.quadraticCurveTo(0.2, 5.7, 2.6, 4.7); sS.lineTo(5.0, 3.7); sS.quadraticCurveTo(5.8, 3.3, 5.8, 2.6); sS.quadraticCurveTo(5.8, 1.9, 4.6, 1.9); sS.lineTo(0.2, 1.9); sS.closePath();
    addLetterMesh(sS, -6.2);

    /* Shape I #2 */
    var sI2 = new T.Shape();
    sI2.moveTo(1.2, 0); sI2.lineTo(3.8, 0); sI2.lineTo(3.8, 10.2); sI2.lineTo(1.2, 10.2); sI2.closePath();
    addLetterMesh(sI2, 4.8);

    /* Shape N (rounded AISIN top-right arch) */
    var sN = new T.Shape();
    sN.moveTo(0.4, 0); sN.lineTo(2.9, 0); sN.lineTo(2.9, 8.1); sN.lineTo(5.4, 8.1); sN.quadraticCurveTo(6.2, 8.1, 6.2, 7.2); sN.lineTo(6.2, 0); sN.lineTo(8.7, 0); sN.lineTo(8.7, 7.6); sN.quadraticCurveTo(8.7, 10.2, 6.0, 10.2); sN.lineTo(0.4, 10.2); sN.closePath();
    addLetterMesh(sN, 11.4);

    /* 3) Freestanding Illuminated Slogan: "We Touch the Future" (transparent cutout letters, ZERO box background!) */
    var slCv = D.createElement('canvas'); slCv.width = 1024; slCv.height = 160;
    var slC = slCv.getContext('2d');
    slC.font = 'italic 900 84px "Segoe UI","Arial",sans-serif'; slC.textAlign = 'center'; slC.textBaseline = 'middle';
    slC.shadowColor = 'rgba(0,30,120,0.85)'; slC.shadowBlur = 16; slC.shadowOffsetY = 5;
    slC.lineWidth = 10; slC.strokeStyle = '#001e78'; slC.lineJoin = 'round'; slC.strokeText('We Touch the Future', 512, 82);
    slC.shadowColor = 'rgba(56,189,248,0.9)'; slC.shadowBlur = 18;
    slC.fillStyle = '#ffffff'; slC.fillText('We Touch the Future', 512, 82);
    var slTex = mkTex(slCv, 0, 0, true);
    var slMesh = new T.Mesh(new T.PlaneGeometry(46, 7.2), new T.MeshBasicMaterial({ map: slTex, transparent: true, alphaTest: 0.04, side: T.DoubleSide, toneMapped: false }));
    slMesh.position.set(-2.5, 17.8, 11.4); hwGroup.add(slMesh);

    /* 4) Futuristic AISIN Concept EV Car rotating on a Luminous Motor-Show Turntable right beside the Mountain Sign! */
    var carStage = new T.Group(); carStage.position.set(36, 17.2, 13.5); hwGroup.add(carStage);
    /* Elevated Futuristic Cliffside Pedestal + Glowing Cyan/Blue Turntable Rings */
    var pedPillar = new T.Mesh(new T.CylinderGeometry(8.5, 11.5, 18, 28), new T.MeshStandardMaterial({ color: '#1e293b', metalness: 0.55, roughness: 0.35 }));
    pedPillar.position.y = -9.2; carStage.add(pedPillar);
    var pedDeck = new T.Mesh(new T.CylinderGeometry(10.8, 11.2, 0.75, 36), new T.MeshStandardMaterial({ color: '#0f172a', metalness: 0.65, roughness: 0.2 }));
    pedDeck.position.y = -0.35; carStage.add(pedDeck);
    var pedRing1 = new T.Mesh(new T.TorusGeometry(10.9, 0.24, 6, 40), new T.MeshBasicMaterial({ color: '#38bdf8', toneMapped: false }));
    pedRing1.rotation.x = Math.PI / 2; pedRing1.position.y = 0.06; carStage.add(pedRing1);
    var pedRing2 = new T.Mesh(new T.TorusGeometry(8.6, 0.14, 5, 32), new T.MeshBasicMaterial({ color: '#818cf8', toneMapped: false }));
    pedRing2.rotation.x = Math.PI / 2; pedRing2.position.y = 0.08; carStage.add(pedRing2);
    var pedGlow = new T.Mesh(new T.PlaneGeometry(24, 24), new T.MeshBasicMaterial({ map: makeGlowDiscTex('rgba(56,189,248,0.48)', 'rgba(129,140,248,0.14)'), transparent: true, depthWrite: false, toneMapped: false }));
    pedGlow.rotation.x = -Math.PI / 2; pedGlow.position.y = 0.1; carStage.add(pedGlow);

    /* Sculpted Futuristic Concept EV Coupe (inspired by AISIN Future Mobility Concept!) */
    futureCarSpin = new T.Group(); futureCarSpin.position.y = 0.35; carStage.add(futureCarSpin);
    var carPearl = new T.MeshPhysicalMaterial({ color: '#f8fafc', metalness: 0.38, roughness: 0.14, reflectivity: 0.96, envMapIntensity: 0.95 });
    var carDark  = new T.MeshStandardMaterial({ color: '#0f172a', metalness: 0.65, roughness: 0.22, envMapIntensity: 0.8 });
    var carGlass = new T.MeshPhysicalMaterial({ color: '#0284c7', metalness: 0.25, roughness: 0.06, transparent: true, opacity: 0.78, reflectivity: 1.0, envMapIntensity: 1.0 });
    /* Lower Aerodynamic Chassis & Side Carbon Blade */
    var chas = new T.Mesh(new T.BoxGeometry(13.8, 1.75, 6.2), carPearl); chas.position.y = 2.05; futureCarSpin.add(chas);
    var nose = new T.Mesh(new T.SphereGeometry(3.1, 20, 14), carPearl); nose.scale.set(1.35, 0.52, 0.98); nose.position.set(5.4, 2.0, 0); futureCarSpin.add(nose);
    var tail = new T.Mesh(new T.SphereGeometry(3.15, 20, 14), carPearl); tail.scale.set(1.25, 0.62, 0.98); tail.position.set(-5.2, 2.25, 0); futureCarSpin.add(tail);
    var under = new T.Mesh(new T.BoxGeometry(12.8, 0.45, 5.8), carDark); under.position.y = 1.15; futureCarSpin.add(under);
    [-3.12, 3.12].forEach(function (sz) {
      var slash = new T.Mesh(new T.BoxGeometry(7.2, 0.72, 0.18), carDark); slash.position.set(0.2, 2.05, sz); slash.rotation.z = 0.12; futureCarSpin.add(slash);
      var neonTrim = new T.Mesh(new T.BoxGeometry(6.8, 0.14, 0.22), new T.MeshBasicMaterial({ color: '#38bdf8', toneMapped: false })); neonTrim.position.set(0.2, 1.62, sz); futureCarSpin.add(neonTrim);
    });
    /* Wrap-Around Panoramic Teardrop Glass Canopy */
    var canopy = new T.Mesh(new T.SphereGeometry(3.45, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.56), carGlass);
    canopy.scale.set(1.85, 0.88, 0.84); canopy.position.set(-0.3, 2.55, 0); futureCarSpin.add(canopy);
    /* Sculpted White Roof Spine Arch over Canopy */
    var arch = new T.Mesh(new T.TorusGeometry(4.4, 0.28, 10, 28, Math.PI), carPearl);
    arch.scale.set(1.35, 0.68, 1); arch.position.set(-0.3, 2.7, 0); futureCarSpin.add(arch);
    /* Razor-Thin Glowing Cyan Laser Headlight Bar + Neon Magenta Rear Taillight Bar */
    var hlBar = new T.Mesh(new T.BoxGeometry(0.24, 0.34, 4.9), new T.MeshBasicMaterial({ color: '#7dd3fc', toneMapped: false })); hlBar.position.set(9.1, 2.15, 0); futureCarSpin.add(hlBar);
    var tlBar = new T.Mesh(new T.BoxGeometry(0.24, 0.36, 5.1), new T.MeshBasicMaterial({ color: '#f43f5e', toneMapped: false })); tlBar.position.set(-8.8, 2.45, 0); futureCarSpin.add(tlBar);
    /* 4 Glowing Futuristic Turbine Wheels (Cyan Front + Neon Rose/Magenta Rear matching AISIN Concept!) */
    [[4.5, -2.95, '#38bdf8'], [4.5, 2.95, '#38bdf8'], [-4.5, -2.95, '#f472b6'], [-4.5, 2.95, '#f472b6']].forEach(function (w) {
      var wg = new T.Group(); wg.position.set(w[0], 1.55, w[1]); futureCarSpin.add(wg);
      var tire = new T.Mesh(new T.CylinderGeometry(1.52, 1.52, 0.82, 22), carDark); tire.rotation.x = Math.PI / 2; wg.add(tire);
      var rimL = new T.Mesh(new T.TorusGeometry(1.05, 0.16, 5, 18), new T.MeshBasicMaterial({ color: w[2], toneMapped: false })); rimL.position.z = w[1] > 0 ? 0.42 : -0.42; wg.add(rimL);
      var hub = new T.Mesh(new T.CylinderGeometry(0.45, 0.45, 0.9, 14), new T.MeshBasicMaterial({ color: '#ffffff', toneMapped: false })); hub.rotation.x = Math.PI / 2; wg.add(hub);
    });
    var carSign = makeSignSprite('⚡ AISIN Future Mobility Concept', 'rgba(15,23,42,0.92)', '#7dd3fc', '#38bdf8', 520, 68, 12.5);
    carSign.position.set(0, 7.6, 0); carStage.add(carSign);

    buildCity();

    /* Thin clouds: one shape, drawn in one go (instanceNodes in optimizeCampus) */
    clouds = []; cloudMat = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, map: makeGlowDiscTex('rgba(255,255,255,0.95)', 'rgba(255,255,255,0.42)'), side: T.DoubleSide, opacity: 0.6, depthWrite: false, toneMapped: false, fog: false });
    var cp = [], cu = [], ci = []; [[-15, 0, 15, 3.4], [-5, 1.6, 15, 5], [7, 0.4, 18, 4], [17, 1.4, 13, 2.8], [1, -1.2, 22, 2.6]].forEach(function (b, n) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q0) { cp.push(b[0] + q0[0] * b[2], b[1] + q0[1] * b[3], n * 0.05); cu.push((q0[0] + 1) / 2, (q0[1] + 1) / 2); }); ci.push(n * 4, n * 4 + 1, n * 4 + 2, n * 4, n * 4 + 2, n * 4 + 3); });
    var cGeo = new T.BufferGeometry(); cGeo.setAttribute('position', new T.Float32BufferAttribute(cp, 3)); cGeo.setAttribute('uv', new T.Float32BufferAttribute(cu, 2)); cGeo.setIndex(ci);
    for (var i = 0; i < 12; i++) {
      var cg = new T.Group(), ang = (i / 12) * Math.PI * 2, rad = 150 + (i % 3) * 22, cm = new T.Mesh(cGeo, cloudMat); cm.renderOrder = -3; cm.userData.voMerged = 1; cg.add(cm);
      cg.position.set(Math.cos(ang) * rad, 74 + (i % 4) * 8, Math.sin(ang) * rad); cg.scale.setScalar(0.9 + (i % 3) * 0.25); cg.rotation.y = -ang - Math.PI / 2;
      scene.add(cg); clouds.push({ g: cg, ang: ang, rad: rad, spd: 0.008 + (i % 3) * 0.003 });
    }
  }

  /* ---------- Giant Wall TV & Gemba %OEE/%NG Chart Board Textures ---------- */
  function refreshWallTvTexture() {
    if (!wallTvCtx || !wallTvTex) return;
    var c = wallTvCtx, Wc = 1280, Hc = 448, FONT = '"Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif'; c.setTransform(2, 0, 0, 2, 0, 0);
    var fit = function (t, w) { if (c.measureText(t).width <= w) return t; while (t.length > 1 && c.measureText(t + '…').width > w) t = t.slice(0, -1); return t.replace(/[\u0E40-\u0E44\uD800-\uDBFF]$/, '') + '…'; };
    var grad = c.createLinearGradient(0, 0, Wc, Hc);
    grad.addColorStop(0, '#0f172a'); grad.addColorStop(0.5, '#1e1b4b'); grad.addColorStop(1, '#0f172a');
    c.fillStyle = grad; c.fillRect(0, 0, Wc, Hc);
    c.fillStyle = 'rgba(79,70,229,0.52)'; c.fillRect(0, 0, Wc, 66);
    c.fillStyle = '#38bdf8'; c.fillRect(0, 64, Wc, 4);
    c.font = '800 31px ' + FONT; c.fillStyle = '#ffffff'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('📺  QE ELECTRONICS · แผนงานร่วมกัน', 28, 34);
    c.font = '700 24px ' + FONT; c.fillStyle = '#bae6fd'; c.textAlign = 'right';
    c.fillText(todayYmd() + ' · ' + fmtClock(Date.now()) + ' · คลิกเพื่อแก้ไข', Wc - 28, 34);

    function drawCol(x, w, title, accent, rows, emptyTxt) {
      c.fillStyle = 'rgba(255,255,255,0.06)'; rr2d(c, x, 84, w, 344, 16); c.fill();
      c.strokeStyle = 'rgba(148,163,184,0.3)'; c.lineWidth = 2; c.stroke();
      c.fillStyle = accent; rr2d(c, x + 14, 98, 7, 30, 3.5); c.fill();
      c.font = '800 26px ' + FONT; c.fillStyle = '#f8fafc'; c.textAlign = 'left'; c.fillText(fit(title, w - 44), x + 30, 113);
      if (!rows.length) { c.font = '700 24px ' + FONT; c.fillStyle = '#cbd5e1'; c.fillText(fit(emptyTxt, w - 40), x + 20, 170); return; }
      rows.slice(0, 5).forEach(function (r, idx) {
        var ry = 138 + idx * 58;
        c.fillStyle = r.hl ? 'rgba(239,68,68,0.25)' : 'rgba(15,23,42,0.58)'; rr2d(c, x + 12, ry, w - 24, 54, 10); c.fill();
        c.font = '800 24px ' + FONT; c.fillStyle = r.done ? '#86efac' : '#f1f5f9';
        c.fillText(fit(r.main, w - 44), x + 22, ry + 19);
        c.font = '700 18.5px ' + FONT; c.fillStyle = r.hl ? '#fecaca' : '#cbd5e1';
        c.fillText(fit(r.sub, w - 44), x + 22, ry + 42);
      });
    }
    var pinRows = (sharedBoard.items || []).map(function (it) { return { main: (it.done ? '✅ ' : '📌 ') + it.text, sub: 'โดย ' + (it.owner || 'ทีม QE'), done: !!it.done, hl: false }; });
    var taskRows = (taskCache._allOpen || []).slice(0, 5).map(function (t) { return { main: (t.late ? '🔴 ' : '🔵 ') + t.issue, sub: (t.owner || '-') + ' · Due ' + (t.due || '-'), hl: !!t.late }; });
    var mtgRows = (mtgData.allToday || []).slice(0, 5).map(function (m) { return { main: (m.isNow ? '🔴 ' : '🗓️ ') + m.title, sub: (m.time || '') + ' · ' + m.roomRaw, hl: !!m.isNow }; });
    drawCol(20, 402, '📌 แผนงานร่วมกันที่ปักหมุด', '#38bdf8', pinRows, 'คลิกจอ TV เพื่อเพิ่มแผนทีม');
    drawCol(439, 402, '🔥 งาน Tracker ทีม (' + (taskCache._allOpen || []).length + ')', '#f59e0b', taskRows, '✅ ไม่มีงานค้าง');
    drawCol(858, 402, '🗓️ ประชุมวันนี้ (' + (mtgData.allToday || []).length + ')', '#a78bfa', mtgRows, 'ไม่มีประชุมวันนี้');
    wallTvTex.needsUpdate = true;
  }

  /* ---------- v287: the big board. Two pages: every line of today, and one line of Initial Control ----------
     Which page and which line is kept for each person (this computer only) */
  var oeeHits = [], oeeGrp = '', oeeSort = 'no', oeePage = 0, BFONT = '"Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif';
  function shortNo(no) { return String(no).replace(/^AS-/, ''); }
  function lineNum(no) {
    var n = lineNum0(no), ic = n.st.ic && n.st.ic.latest; n.use = n.live || (!!n.date && dayGap(n.date) <= OEE_STALE_DAYS);
    if (n.oee != null && n.pct == null) { /* QE's own entry for that day first (never from a future date); no entry anywhere = 0% (v289 rule) */
      var today = todayYmd();
      if (ic && ic.pctNg != null && ic.date && (ic.date === n.date || (ic.date <= today && ic.date >= n.date))) { n.pct = ic.pctNg; n.ngFrom = ic.date; } else n.pct = 0;
    }
    return n;
  }
  function lineNum0(no) { /* the numbers of a line; live = new enough to be coloured */
    var st = liveStatus(no), L = st.live || lineLive(no), ic = st.ic && st.ic.latest;
    if (st.live) return { st: st, live: true, oee: L.total.oee, pct: L.noNg ? null : L.total.pct, open: !!(L.cur && L.cur.open), date: L.date, src: 'MFG' };
    if (st.fresh && ic) return { st: st, live: true, oee: ic.oee, pct: ic.pctNg, date: ic.date, src: 'Initial' };
    if (L && L.total.oee != null) return { st: st, live: false, oee: L.total.oee, pct: L.noNg ? null : L.total.pct, open: !!(L.cur && L.cur.open), date: L.date, src: 'MFG' };
    return { st: st, live: false, oee: null, pct: null, date: '', src: '' };
  }
  /* Judgement of the numbers: 1 = OK, 0 = NG, null = cannot be judged (old or no data, no target, NG not entered).
     The targets are those of Initial control; nothing is made up for a line without them */
  var JC = { ok: ['#c9f7d6', '#14532d'], ng: ['#ffd5d5', '#7f1d1d'], na: ['#dfe5ec', '#334155'] }, JD = { 1: '#16a34a', 0: '#dc2626', 'null': '#94a3b8' }, JT = { 1: 'OK', 0: 'NG', 'null': 'ยังตัดสินไม่ได้' };
  function tgt(v) { return v == null || v === '' || !isFinite(Number(v)) ? null : Number(v); }
  function judge(live, oee, pct, line) {
    var to = tgt(line && line.tOee), tn = tgt(line && line.tNg), o = !live || oee == null || to == null ? null : oee >= to ? 1 : 0, n = !live || pct == null || tn == null ? null : pct <= tn ? 1 : 0;
    return { o: o, n: n, to: to, tn: tn, k: o === 0 || n === 0 ? 'ng' : o && n ? 'ok' : 'na' };
  }
  function judgeLine(no, n) {
    var it = n.st.ic || loadInitCtlForLine(no), t = (it && it.line) || {}, f = FLOOR_ROW ? FLOOR_ROW.lines.filter(function (l) { return normLineCode(l.no) === normLineCode(no); })[0] || {} : {};
    return judge(n.use, n.oee, n.pct, { tOee: tgt(t.tOee) == null ? f.tOee : t.tOee, tNg: tgt(t.tNg) == null ? f.tNg : t.tNg }); /* the targets of Initial control come first, then those of the cloud row */
  }
  function judgeInit(it) { var l = it.latest; return judge(!!l && dayGap(l.date) <= OEE_STALE_DAYS, l && l.oee, l && l.pctNg, it.line); }
  function judgeTip(j) { return '%OEE ' + JT[j.o] + (j.to != null ? ' (เป้า ' + j.to + '%)' : ' (ไม่มีเป้า)') + ' · %NG ' + JT[j.n] + (j.tn != null ? ' (เป้า ≤ ' + j.tn + '%)' : ' (ไม่มีเป้า)'); }
  /* One box of the board: number of the line, %OEE and %NG, each with its own lamp on the right */
  function drawJudgeBox(c, x, y, w, h, name, j, oee, ng, note, bar, on) {
    var P = JC[j.k], R = Math.min(11, h * 0.085), k = h / 136, lx = x + w - R - 12, row = [y + h * 0.53, y + h * 0.82];
    c.fillStyle = P[0]; rr2d(c, x, y, w, h, 10); c.fill(); if (on) { c.strokeStyle = '#facc15'; c.lineWidth = 6; c.stroke(); } if (bar) { c.fillStyle = bar; c.fillRect(x, y + 9, 7, h - 18); }
    c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillStyle = '#0f172a'; c.font = '800 ' + Math.round(36 * k) + 'px ' + BFONT; c.fillText(name, x + 16, y + h * 0.21, w - 28 - (note ? 60 * k : 0));
    if (note) { c.textAlign = 'right'; c.font = '700 ' + Math.max(17, Math.round(19 * k)) + 'px ' + BFONT; c.fillStyle = '#475569'; c.fillText(note, x + w - 10, y + h * 0.2); }
    [['OEE', oee, j.o], ['NG', ng, j.n]].forEach(function (q0, i) {
      c.textAlign = 'left'; c.font = '700 ' + Math.max(17, Math.round(20 * k)) + 'px ' + BFONT; c.fillStyle = '#475569'; c.fillText(q0[0], x + 16, row[i]);
      c.textAlign = 'right'; c.font = '800 ' + Math.round((String(q0[1]).length > 6 ? 24 : String(q0[1]).length > 4 ? 28 : 33) * k) + 'px ' + BFONT; c.fillStyle = q0[2] === 0 ? '#b91c1c' : q0[2] ? '#14532d' : P[1]; c.fillText(q0[1], lx - R - 8, row[i], w - 2 * R - 84 * k);
      c.fillStyle = JD[q0[2]]; c.beginPath(); c.arc(lx, row[i], R, 0, 7); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.stroke();
    });
  }
  function oeeRows() {
    var a = LINES.map(function (b, i) { return { b: b, i: i, g: groupOf(b), n: lineNum(b.no) }; }).filter(function (r) { return !oeeGrp || r.g === oeeGrp; }), R = { ng: 0, ok: 1, na: 2 }; a.forEach(function (r) { r.j = judgeLine(r.b.no, r.n); });
    var num = function (v, up) { return v == null ? 1e9 : up ? v : -v; };
    if (oeeSort === 'oee') a.sort(function (x, y) { return (x.n.live ? 0 : 1) - (y.n.live ? 0 : 1) || num(x.n.oee, 1) - num(y.n.oee, 1) || x.i - y.i; });
    else if (oeeSort === 'ng') a.sort(function (x, y) { return (x.n.live ? 0 : 1) - (y.n.live ? 0 : 1) || num(x.n.pct) - num(y.n.pct) || x.i - y.i; });
    else if (oeeSort === 'status') a.sort(function (x, y) { return R[x.j.k] - R[y.j.k] || x.i - y.i; });
    else if (oeeSort === 'group') a.sort(function (x, y) { return GROUP_IDS.indexOf(x.g) - GROUP_IDS.indexOf(y.g) || x.i - y.i; });
    else if (oeeSort === 'no') a.sort(function (x, y) { return shortNo(x.b.no) - shortNo(y.b.no); });
    else if (FLOOR_ROW) a.sort(function (x, y) { return Math.round((x.b.cz - y.b.cz) / 3) || y.b.cx - x.b.cx; }); /* as they stand: the row next to the office first */
    return a;
  }
  function icKey(it) { return String(it.line.id || it.line.name || ''); }
  function icPick(all) { return all.filter(function (x) { return icKey(x) === myPref.oeeLine; })[0] || all.filter(function (x) { return x.recent.length; })[0] || all[0] || null; }
  function setOeeTab(t, line) {
    myPref.oeeTab = t === 'init' ? 'init' : ''; if (line) myPref.oeeLine = line; savePref(); drawOeeBoard();
    if (modalKind === 'oee' && q('#viewVOffice .vo-modal.open')) renderOeeModal();
  }
  /* Bars = %OEE, line = %NG (its own scale on the right), dashes = target */
  function drawInitChart(c, x, y, w, h, it) {
    var pts = it ? it.recent : [], n = pts.length, gx = x + 74, gw = w - 158, gy = y + 26, gh = h - 66, T0 = it && it.line.tOee != null && it.line.tOee !== '' ? Number(it.line.tOee) : null;
    var ngMax = Math.max(1, Math.ceil(pts.reduce(function (m, p) { return Math.max(m, Number(p.pctNg) || 0); }, 0) * 1.25)), Y = function (v) { return gy + gh - Math.max(0, Math.min(100, v)) / 100 * gh; };
    c.textBaseline = 'middle'; c.lineWidth = 1.5;
    [0, 25, 50, 75, 100].forEach(function (v) {
      c.strokeStyle = 'rgba(148,163,184,0.25)'; c.beginPath(); c.moveTo(gx, Y(v)); c.lineTo(gx + gw, Y(v)); c.stroke(); c.font = '700 21px ' + BFONT;
      c.fillStyle = '#a7f3d0'; c.textAlign = 'right'; c.fillText(v + '%', gx - 8, Y(v)); c.fillStyle = '#fda4af'; c.textAlign = 'left'; c.fillText(Math.round(ngMax * v) / 100 + '%', gx + gw + 8, Y(v));
    });
    if (!n) { c.font = '700 22px ' + BFONT; c.fillStyle = '#cbd5e1'; c.textAlign = 'center'; c.fillText('ยังไม่มีข้อมูล %OEE / %NG ของไลน์นี้', gx + gw / 2, gy + gh / 2); return; }
    var bw = Math.min(72, gw / n * 0.58), ng = [], tops = [];
    pts.forEach(function (p, i) {
      var cx = gx + gw / n * (i + 0.5); c.textAlign = 'center';
      if (p.oee != null) { var ok = T0 == null || p.oee >= T0; c.fillStyle = ok ? '#22c55e' : '#f59e0b'; rr2d(c, cx - bw / 2, Y(p.oee), bw, Math.max(2, gy + gh - Y(p.oee)), 5); c.fill(); c.font = '800 24px ' + BFONT; tops.push({ x: cx, y: Y(p.oee) - 16, t: Math.round(p.oee) + '%' }); }
      c.font = '700 21px ' + BFONT; c.fillStyle = '#e2e8f0'; c.fillText(String(p.date).slice(8) + '/' + String(p.date).slice(5, 7), cx, gy + gh + 21);
      if (p.pctNg != null && isFinite(p.pctNg)) ng.push({ x: cx, y: gy + gh - Number(p.pctNg) / ngMax * gh, v: Number(p.pctNg) });
    });
    if (T0 != null) { c.save(); c.strokeStyle = '#fde047'; c.lineWidth = 3; c.setLineDash([10, 7]); c.beginPath(); c.moveTo(gx, Y(T0)); c.lineTo(gx + gw, Y(T0)); c.stroke(); c.restore(); }
    c.strokeStyle = '#fb7185'; c.lineWidth = 5; c.beginPath(); ng.forEach(function (p, i) { if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }); c.stroke();
    c.textAlign = 'center'; c.font = '800 24px ' + BFONT; c.lineWidth = 5; c.strokeStyle = '#0b1f1a'; tops.forEach(function (p) { c.strokeText(p.t, p.x, p.y); c.fillStyle = '#bbf7d0'; c.fillText(p.t, p.x, p.y); });
    ng.forEach(function (p) { c.fillStyle = '#fb7185'; c.beginPath(); c.arc(p.x, p.y, 7.5, 0, 7); c.fill(); c.font = '800 21px ' + BFONT; c.lineWidth = 4; c.strokeStyle = '#0b1f1a'; c.textAlign = 'center'; var yy = Math.max(y + 12, p.y - 19); c.strokeText(p.v + '%', p.x, yy); c.fillStyle = '#ffe4e6'; c.fillText(p.v + '%', p.x, yy); });
  }
  function refreshGembaOeeBoard() { drawOeeBoard(); lineMeshes.forEach(function (lm) { refreshMachineMiniScreen(lm); }); drawQcTv(); drawAskTv(); drawMtgBoard(); }
  function drawOeeBoard() {
    if (!oeeBoardCtx || !oeeBoardTex) return;
    var c = oeeBoardCtx, Wc = OEE_W, Hc = OEE_H, all = loadInitCtlAll(), init = myPref.oeeTab === 'init'; oeeHits = []; c.setTransform(OEE_K, 0, 0, OEE_K, 0, 0);
    c.fillStyle = '#0b1f1a'; c.fillRect(0, 0, Wc, Hc); c.fillStyle = '#0f3b2e'; c.fillRect(0, 0, Wc, 70); c.textBaseline = 'middle';
    [['norm', 'Total Line (' + LINES.length + ')'], ['init', 'Initial line (' + all.length + ')']].forEach(function (t, i) {
      var on = init === (i === 1), x = 16 + i * 266; c.fillStyle = on ? '#ffffff' : 'rgba(255,255,255,0.16)'; rr2d(c, x, 10, 256, 50, 12); c.fill();
      c.font = '800 29px ' + BFONT; c.fillStyle = on ? '#064e3b' : '#ffffff'; c.textAlign = 'center'; c.fillText(t[1], x + 128, 36, 240); oeeHits.push({ x: x, y: 0, w: 260, h: 70, tab: t[0] });
    });
    c.textAlign = 'right'; c.font = '700 26px ' + BFONT; c.fillStyle = '#d1fae5';
    if (!init) {
      var rows = oeeRows(), has = LINES.filter(function (b) { return lineNum(b.no).live; }).length;
      c.fillText((oeeGrp ? GROUPS[oeeGrp].label + ' · ' : '') + '🟩 OK ทั้งคู่ · 🟥 มี NG · ⬜ ยังตัดสินไม่ได้ · ข้อมูลล่าสุด ' + has + '/' + LINES.length + ' ไลน์', Wc - 20, 36);
      var cols = rows.length > 36 ? 12 : rows.length > 27 ? 10 : 9, rn = Math.max(3, Math.ceil(rows.length / cols)), cw = (Wc - 28) / cols, ch = (Hc - 84) / rn;
      rows.forEach(function (r, i) {
        var x = 14 + (i % cols) * cw + 4, y = 78 + Math.floor(i / cols) * ch + 3, w = cw - 8, h = ch - 7, n = r.n;
        drawJudgeBox(c, x, y, w, h, shortNo(r.b.no), r.j, n.oee == null ? '–' : Math.round(n.oee * 10) / 10 + '%', n.oee == null ? '–' : pc(n.pct), n.oee == null ? '' : n.live ? (n.open ? '⏳' : '') : thDay(n.date), GROUPS[r.g].col);
        oeeHits.push({ x: x, y: y, w: w, h: h, line: r.b.no });
      });
      if (!rows.length) { c.textAlign = 'center'; c.font = '700 26px ' + BFONT; c.fillStyle = '#cbd5e1'; c.fillText('ไม่มีไลน์ในกลุ่มนี้', Wc / 2, Hc / 2); }
    } else {
      var it = icPick(all), PER = 8, pages = Math.max(1, Math.ceil(all.length / PER)); oeePage = Math.max(0, Math.min(pages - 1, oeePage));
      c.fillText('แท่ง = %OEE · เส้นชมพู = %NG · เส้นประ = เป้า', Wc - 20, 36);
      if (!it) { c.textAlign = 'center'; c.font = '700 26px ' + BFONT; c.fillStyle = '#cbd5e1'; c.fillText('ยังไม่มีไลน์ใน Initial Control', Wc / 2, Hc / 2); }
      else {
        c.textAlign = 'left'; c.font = '800 36px ' + BFONT; c.fillStyle = '#ffffff'; var lt = it.latest;
        c.fillText((it.line.name || it.line.id) + (lt && lt.oee != null ? '  OEE ' + lt.oee + '%' : '') + (it.line.tOee ? ' / เป้า ' + it.line.tOee + '%' : '') + (lt && lt.pctNg != null ? '  ·  NG ' + lt.pctNg + '%' : ''), 26, 98, 1130);
        drawInitChart(c, 16, 120, 1150, Hc - 126, it);
        all.slice(oeePage * PER, oeePage * PER + PER).forEach(function (o, i) {
          var x = 1186 + (i % 2) * 218, y = 80 + Math.floor(i / 2) * (pages > 1 ? 92 : 106), l0 = o.latest, h0 = pages > 1 ? 85 : 99;
          drawJudgeBox(c, x, y, 208, h0, String(o.line.name || o.line.id), judgeInit(o), l0 && l0.oee != null ? l0.oee + '%' : '–', l0 && l0.pctNg != null ? l0.pctNg + '%' : '–', '', '', o === it); oeeHits.push({ x: x, y: y, w: 208, h: h0, ic: icKey(o) });
        });
        if (pages > 1) { c.fillStyle = '#4338ca'; rr2d(c, 1186, 448, 426, 50, 10); c.fill(); c.font = '800 22px ' + BFONT; c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.fillText('หน้า ' + (oeePage + 1) + '/' + pages + ' · ถัดไป ▸', 1399, 473); oeeHits.push({ x: 1186, y: 448, w: 426, h: 50, page: 1 }); }
      }
    }
    oeeBoardTex.needsUpdate = true;
  }
  function clickOeeBoard(uv) {
    var x = uv ? uv.x * OEE_W : -1, y = uv ? (1 - uv.y) * OEE_H : -1, h = oeeHits.filter(function (o) { return x >= o.x && x <= o.x + o.w && y >= o.y && y <= o.y + o.h; })[0], b;
    if (h && h.tab) setOeeTab(h.tab); else if (h && h.ic) setOeeTab('init', h.ic); else if (h && h.page) { oeePage = (oeePage + 1) % Math.ceil(loadInitCtlAll().length / 8); drawOeeBoard(); }
    else if (h && h.line && (b = bayOf(h.line))) openLineMonitor(b); else openGembaOeeModal();
  }
  function openGembaOeeModal() { openScreenModal('📈 %OEE / %NG ของไลน์ผลิต', '<div class="vo-oee"></div>' + feedHtml() + '<div class="vo-macts"><button type="button" class="btn-p" data-vo="goto-initctl">📈 เปิดหน้า Initial Control เต็ม</button></div>', 'oee'); renderOeeModal(); }
  function judgeRows(j, oee, ng) { return [['OEE', oee, j.o], ['NG', ng, j.n]].map(function (q0) { return '<span class="jr"><em>' + q0[0] + '</em><strong>' + esc(q0[1]) + '</strong><i class="jd" style="background:' + JD[q0[2]] + '" role="img" aria-label="' + JT[q0[2]] + '"></i></span>'; }).join(''); }
  function oeeCells() {
    var rows = oeeRows(); if (!rows.length) return '<p class="vo-mut">ไม่มีไลน์ในกลุ่มนี้</p>';
    return rows.map(function (r) {
      var n = r.n, j = r.j, why = n.live && n.st.reasons[0] ? n.st.reasons[0] : '';
      return '<button type="button" class="vo-oc j-' + j.k + '" style="--g:' + GROUPS[r.g].col + '" data-vo-open-line="' + esc(r.b.no) + '" title="' + esc(judgeTip(j) + (n.ngFrom ? ' · %NG จาก Initial control ' + thDay(n.ngFrom) : '') + (why ? ' · ' + why : '')) + '"><b>' + esc(r.b.no) + (n.open ? '<i>⏳</i>' : '') + '</b><small>' + (n.oee == null ? 'ไม่มีข้อมูล' : n.live ? esc(r.b.name || GROUPS[r.g].label) : 'ข้อมูลเมื่อ ' + esc(thDay(n.date))) + '</small>' + judgeRows(j, n.oee == null ? '–' : n.oee + '%', n.oee == null ? '–' : pc(n.pct)) + '</button>';
    }).join('');
  }
  function renderOeeModal() {
    var box = q('#viewVOffice .vo-modal.open .vo-oee'); if (!box) return;
    var all = loadInitCtlAll(), init = myPref.oeeTab === 'init', foc = D.activeElement && box.contains(D.activeElement) ? D.activeElement.getAttribute('data-oe') : '';
    var btn = function (k, on, t, st) { return '<button type="button" data-oe="' + esc(k) + '" aria-pressed="' + !!on + '"' + (st ? ' style="--g:' + st + '"' : '') + '>' + t + '</button>'; };
    var h = '<div class="vo-otabs">' + btn('tab:norm', !init, '🏭 Total Line (' + LINES.length + ')') + btn('tab:init', init, '🌱 Initial line (' + all.length + ')') + '</div>';
    if (!init) {
      var used = GROUP_IDS.filter(function (g) { return LINES.some(function (b) { return groupOf(b) === g; }); });
      h += '<div class="vo-ochips">' + btn('grp:', !oeeGrp, 'ทุกกลุ่ม') + used.map(function (g) { return btn('grp:' + g, oeeGrp === g, esc(GROUPS[g].label), GROUPS[g].col); }).join('') +
        '<label>เรียงตาม <select data-oe-sort>' + [['no', 'เลขไลน์'], ['floor', 'ผังไลน์'], ['status', 'ผล NG ก่อน'], ['oee', '%OEE น้อยไปมาก'], ['ng', '%NG มากไปน้อย'], ['group', 'กลุ่มสินค้า']].map(function (s) { return '<option value="' + s[0] + '"' + (oeeSort === s[0] ? ' selected' : '') + '>' + s[1] + '</option>'; }).join('') + '</select></label></div>' +
        '<div class="vo-ogrid">' + oeeCells() + '</div><p class="vo-mut">🟩 %OEE และ %NG ได้ตามเป้า · 🟥 มีอย่างน้อยหนึ่งค่าไม่ได้ตามเป้า · ⬜ ยังตัดสินไม่ได้ (ไม่มีข้อมูลล่าสุด หรือไม่มีเป้า) · ⏳ กะยังไม่ปิดยอด · ไม่มีรายการ NG นับเป็น 0% · เป้ามาจาก Initial control · คลิกไลน์เพื่อดูรายชั่วโมง</p>';
    } else if (!all.length) h += '<p class="vo-mut">ยังไม่มีไลน์ใน Initial Control — กดปุ่มด้านล่างเพื่อเพิ่มไลน์หรือนำเข้า OEE PDF</p>';
    else {
      var it = icPick(all), lt = it.latest;
      h += '<div class="vo-ogrid vo-oinit">' + all.map(function (o) { var j = judgeInit(o), l0 = o.latest; return '<button type="button" class="vo-oc j-' + j.k + '" data-oe="' + esc('ic:' + icKey(o)) + '" aria-pressed="' + (o === it) + '" title="' + esc(judgeTip(j)) + '"><b>' + esc(o.line.name || o.line.id) + '</b><small>' + (l0 ? esc(thDay(l0.date)) : 'ไม่มีข้อมูล') + '</small>' + judgeRows(j, l0 ? pc(l0.oee) : '–', l0 ? pc(l0.pctNg) : '–') + '</button>'; }).join('') + '</div>' +
        '<h4>' + esc(it.line.name || it.line.id) + (lt ? ' · ' + esc(thDay(lt.date)) : '') + '</h4><div class="vo-ic-kpis"><div><small>%OEE ล่าสุด</small><b>' + (lt ? pc(lt.oee) : '-') + '</b></div><div><small>เป้า %OEE</small><b>' + (it.line.tOee ? esc(it.line.tOee) + '%' : '-') + '</b></div><div><small>%NG ล่าสุด</small><b>' + (lt ? pc(lt.pctNg) : '-') + '</b></div><div><small>ปัญหาค้าง</small><b>' + it.openIssues.length + '</b></div></div>' +
        '<canvas class="vo-ochart" width="1120" height="400" role="img" aria-label="กราฟ %OEE และ %NG ของ ' + esc(it.line.name || it.line.id) + '"></canvas><p class="vo-mut">แท่งเขียว = ถึงเป้า · แท่งส้ม = ต่ำกว่าเป้า · เส้นชมพู = %NG (สเกลขวา) · เส้นประเหลือง = เป้า</p>' +
        (it.openIssues.length ? '<h5>🧪 ปัญหาที่ยังเปิดอยู่</h5><ul class="vo-tlist">' + it.openIssues.slice(0, 6).map(function (x) { return '<li class="late"><b>' + esc(x.title || '-') + '</b><small>' + esc(x.date || '') + '</small></li>'; }).join('') + '</ul>' : '');
    }
    box.innerHTML = h;
    var cv = box.querySelector('.vo-ochart'); if (cv) { var c = cv.getContext('2d'); c.fillStyle = '#0b1f1a'; c.fillRect(0, 0, 1120, 400); drawInitChart(c, 6, 4, 1108, 390, icPick(all)); }
    if (foc) { var f = qa('#viewVOffice .vo-oee [data-oe]').filter(function (b) { return b.getAttribute('data-oe') === foc; })[0]; if (f) f.focus({ preventScroll: true }); }
  }
  function clickOeeModal(k) {
    var i = k.indexOf(':'), a = k.slice(0, i), v = k.slice(i + 1);
    if (a === 'tab') setOeeTab(v); else if (a === 'ic') setOeeTab('init', v); else if (a === 'grp') { oeeGrp = v; drawOeeBoard(); renderOeeModal(); }
  }

  /* ---------- v287: who sends work to whom ---------- */
  function flowOf(no) {
    var f = FLOOR_ROW ? FLOOR_ROW.flow : [], uniq = function (a) { return a.filter(function (x, i) { return a.indexOf(x) === i && (x === 'WIP' ? FLOOR_ROW.stock : bayOf(x)); }); };
    return { from: uniq(f.filter(function (e) { return e[1] === no; }).map(function (e) { return e[0]; })), to: uniq(f.filter(function (e) { return e[0] === no; }).map(function (e) { return e[1]; })) };
  }
  function flowHtml(no) {
    var f = flowOf(no); if (!FLOOR_ROW || !(f.from.length || f.to.length)) return '';
    var chip = function (x) { var b = bayOf(x); return x === 'WIP' ? '<button type="button" data-vo-stock="1" style="--g:' + GROUPS.wire.col + '">📦 ' + esc(FLOOR_ROW.stock.name || 'WIP stock') + '</button>' : '<button type="button" data-vo-jump-line="' + esc(x) + '" style="--g:' + GROUPS[groupOf(b)].col + '"><b>' + esc(x) + '</b> ' + esc(b.name || '') + '</button>'; };
    var row = function (t, a, none) { return '<p>' + t + '</p>' + (a.length ? '<div class="vo-flow">' + a.map(chip).join('') + '</div>' : '<p class="vo-mut">' + none + '</p>'); };
    return '<div class="vo-psec vo-flowsec"><h5>🔀 เส้นทางของงาน</h5>' + row('⬅️ รับงานจาก', f.from, 'เป็นขั้นตอนแรก') + row('➡️ ส่งต่อไป', f.to, 'เป็นขั้นตอนสุดท้าย') + '<p class="vo-mut">กดชื่อไลน์เพื่อเดินไป · ลูกศรสีบนพื้นคือเส้นทางส่งงาน</p></div>';
  }
  var flowSel = '', flowKey = '', flowMesh = null, flowRoutes = [];
  function stockAt() { var s = FLOOR_ROW.stock; return { x: s.x, z: Math.min(W_MAX_Z - 1, s.z + s.d / 2 + 1.2) }; }
  function openStock() {
    if (!FLOOR_ROW || !FLOOR_ROW.stock) return; selectedLineNo = ''; selectedId = ''; selectedRoomId = ''; flowSel = 'WIP';
    openScreenModal('📦 ' + esc(FLOOR_ROW.stock.name || 'WIP stock'), '<p>จุดพักงานประกอบย่อย ก่อนส่งเข้าไลน์ถัดไป</p>' + flowHtml('WIP') + '<div class="vo-macts"><button type="button" class="btn-p" data-vo-stock="go">🚶 เดินไปที่จุดพักงาน</button></div>');
  }
  function goStock() { var p = stockAt(); closeScreenModal(); toggleSide(false); walkMeTo(p.x, p.z, { status: 'gemba', lineNo: '', roomId: '' }); if (camMode === 'orbit') { camRig.ttx = p.x; camRig.ttz = p.z - 2; camRig.tdist = 26; } }
  function stepFlow(tSec) { /* arrows on the floor from the line that is open to the lines before and after it */
    var no = selectedLineNo || flowSel; if (selectedLineNo) flowSel = '';
    if (!FLOOR_ROW || !no || play) { if (flowMesh) flowMesh.visible = false; if (!no) flowKey = ''; return; }
    if (flowKey !== no) {
      flowKey = no; var f = flowOf(no), at = function (x) { if (x === 'WIP') return stockAt(); var b = bayOf(x); return b && { x: b.sx, z: b.sz }; }, me0 = at(no); flowRoutes = [];
      if (me0) f.from.map(function (x) { return [at(x), me0]; }).concat(f.to.map(function (x) { return [me0, at(x)]; })).forEach(function (e, i) { if (!e[0] || !e[1]) return; var p = gridPath(e[0].x, e[0].z, e[1].x, e[1].z); if (p) flowRoutes.push({ out: i >= f.from.length, pts: [e[0]].concat(p) }); });
    }
    if (!flowMesh) {
      var sh = new T.Shape(); sh.moveTo(-0.42, -0.3); sh.lineTo(0, 0.02); sh.lineTo(0.42, -0.3); sh.lineTo(0.42, 0.06); sh.lineTo(0, 0.42); sh.lineTo(-0.42, 0.06); sh.closePath(); var g = new T.ShapeGeometry(sh); g.rotateX(Math.PI / 2); g.scale(1.25, 1, 1.25);
      flowMesh = new T.InstancedMesh(g, new T.MeshBasicMaterial({ color: '#ffffff', side: T.DoubleSide, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false, fog: false }), 420);
      flowMesh.frustumCulled = false; for (var k = 0; k < 420; k++) flowMesh.setColorAt(k, new T.Color('#7c3aed')); scene.add(flowMesh);
    }
    var n = 0, m = new T.Matrix4(), cIn = new T.Color('#0891b2'), cOut = new T.Color('#7c3aed'), GAP = flowRoutes.length > 6 ? 2.6 : 1.9;
    flowRoutes.forEach(function (r) {
      var left = GAP * ((tSec * 0.7) % 1), a = r.pts[0];
      r.pts.slice(1).forEach(function (p) { var dx = p.x - a.x, dz = p.z - a.z, L = Math.hypot(dx, dz), s = left; if (L > 0.01) { for (; s < L && n < 420; s += GAP) { m.makeRotationY(Math.atan2(dx, dz)); m.setPosition(a.x + dx * s / L, 0.36, a.z + dz * s / L); flowMesh.setMatrixAt(n, m); flowMesh.setColorAt(n++, r.out ? cOut : cIn); } left = s - L; } a = p; });
    });
    flowMesh.count = n; flowMesh.visible = n > 0; flowMesh.instanceMatrix.needsUpdate = true; flowMesh.instanceColor.needsUpdate = true;
  }

  /* ---------- v287: the meetings of today, hour by hour, for all 16 rooms ---------- */
  function hm(m) { return pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60); }
  function mtgHours() { var a = mtgData.allToday.filter(function (m) { return m.s >= 0; }), h0 = 8, h1 = 17; a.forEach(function (m) { h0 = Math.min(h0, Math.floor(m.s / 60)); h1 = Math.max(h1, Math.ceil(m.e / 60)); }); return [Math.max(0, h0), Math.min(24, h1)]; }
  function mtgRows() { /* rooms, then online and other places */
    var rows = ROOM_DEFS.map(function (r) { return { r: r, name: r.short, list: (mtgData.byRoom[r.id] || []).filter(function (m) { return m.s >= 0; }) }; });
    rows.push({ r: null, name: 'Teams / หน้างาน', list: mtgData.allToday.filter(function (m) { return !m.roomId && m.s >= 0; }) }); return rows;
  }
  function roomNow(row) { var n = nowMin(), l = row.list.filter(function (m) { return m.isNow; })[0], nx = row.list.filter(function (m) { return m.s > n; }).sort(function (a, b) { return a.s - b.s; })[0]; return l ? { k: 'live', t: 'ประชุมอยู่ ถึง ' + hm(l.e) } : nx ? { k: 'next', t: 'ว่างถึง ' + hm(nx.s) } : { k: 'free', t: 'ว่าง' }; }
  function isMine(m) { var me = meA(); return !!(me && me.mtgs && me.mtgs.some(function (x) { return x.s === m.s && x.e === m.e && x.title === m.title; })); }
  function drawMtgBoard() {
    if (!mtgBoardCtx) return;
    var rows = mtgRows(), H = mtgHours(), now = nowMin(), key = JSON.stringify([todayYmd(), H, Math.floor(now / 5), rows.map(function (r) { return r.list.map(function (m) { return [m.s, m.e, m.title, m.attendees, isMine(m)]; }); })]); if (key === mtgBoardKey) return; mtgBoardKey = key;
    var c = mtgBoardCtx, X = 330, Wd = 1600 - X - 16, rh = 40, y0 = 108, xx = function (m) { return X + (Math.max(H[0] * 60, Math.min(H[1] * 60, m)) - H[0] * 60) / ((H[1] - H[0]) * 60) * Wd; };
    c.fillStyle = '#f8fafc'; c.fillRect(0, 0, 1600, 800); c.fillStyle = '#4338ca'; c.fillRect(0, 0, 1600, 64); c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillStyle = '#ffffff'; c.font = '800 32px ' + BFONT; c.fillText('🗓️ วันนี้ใครประชุมห้องไหน · ' + thDay(todayYmd(), true), 20, 33);
    c.textAlign = 'right'; c.font = '700 22px ' + BFONT; c.fillText('คลิกเพื่อดูและเดินไปห้อง', 1580, 33);
    for (var h = H[0]; h <= H[1]; h++) { c.fillStyle = '#475569'; c.font = '700 21px ' + BFONT; c.textAlign = h === H[1] ? 'right' : 'center'; c.fillText(pad(h) + ':00', h === H[1] ? 1594 : xx(h * 60), 86); }
    rows.forEach(function (r, i) {
      var y = y0 + i * rh, s = roomNow(r); if (i % 2) { c.fillStyle = '#eef2ff'; c.fillRect(0, y, 1600, rh); }
      c.fillStyle = s.k === 'live' ? '#7c3aed' : '#16a34a'; if (r.r) { c.beginPath(); c.arc(24, y + rh / 2, 9, 0, 7); c.fill(); }
      c.textAlign = 'left'; c.font = '800 21px ' + BFONT; c.fillStyle = '#1e1b4b'; c.fillText(r.name, 44, y + rh / 2 + 1, 152); if (r.r) { c.font = '700 17px ' + BFONT; c.fillStyle = s.k === 'live' ? '#6d28d9' : '#166534'; c.fillText(s.t, 202, y + rh / 2 + 1, 122); }
    });
    for (h = H[0]; h <= H[1]; h++) { c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(xx(h * 60), y0); c.lineTo(xx(h * 60), y0 + rows.length * rh); c.stroke(); }
    rows.forEach(function (r, i) {
      r.list.forEach(function (m) {
        var x = xx(m.s) + 2, w = Math.max(8, xx(m.e) - x - 2), y = y0 + i * rh + 4, us = m.attendees.length; c.fillStyle = isMine(m) ? '#4338ca' : us ? '#7c3aed' : '#a8b1c2'; rr2d(c, x, y, w, rh - 8, 7); c.fill();
        if (m.isNow) { c.strokeStyle = '#1e1b4b'; c.lineWidth = 3.5; c.stroke(); }
        c.save(); c.beginPath(); c.rect(x, y, w, rh); c.clip(); c.fillStyle = us ? '#ffffff' : '#0f172a'; c.font = '700 19px ' + BFONT; c.fillText((isMine(m) ? '⭐ ' : '') + m.title + (us ? ' · ' + m.attendees.join(', ') : ''), x + 8, y + (rh - 8) / 2 + 1); c.restore();
      });
    });
    if (now >= H[0] * 60 && now <= H[1] * 60) { c.strokeStyle = '#0284c7'; c.lineWidth = 4; c.beginPath(); c.moveTo(xx(now), y0 - 6); c.lineTo(xx(now), y0 + rows.length * rh); c.stroke(); }
    mtgBoardTex.needsUpdate = true;
  }
  function openMtgBoard() {
    var rows = mtgRows(), H = mtgHours(), now = nowMin(), span = (H[1] - H[0]) * 60, hrs = '', h, pcx = function (m) { return (Math.max(0, Math.min(span, m - H[0] * 60)) / span * 100).toFixed(2); };
    var where = function (m) { var r = m.roomId && ROOM_DEFS.filter(function (x) { return x.id === m.roomId; })[0]; return r ? '<button type="button" data-vo-walk-room="' + r.id + '" title="เดินไปที่ห้องนี้">🚶 ' + esc(r.short) + '</button>' : '<span>' + (m.lineNo ? '🏭 ' + esc(m.lineNo) : '📹 ' + esc(shortLoc(m.roomRaw, 22))) + '</span>'; };
    for (h = H[0]; h < H[1]; h++) {
      var a = mtgData.allToday.filter(function (m) { return m.s >= 0 && m.attendees.length && m.s < (h + 1) * 60 && m.e > h * 60; }).sort(function (x, y) { return x.s - y.s; }), cur = now >= h * 60 && now < (h + 1) * 60;
      hrs += '<li class="' + (cur ? 'now' : now >= (h + 1) * 60 ? 'past' : '') + '"><time>' + pad(h) + ':00' + (cur ? '<small>ตอนนี้</small>' : '') + '</time><div>' + (a.length ? a.map(function (m) { return '<p>' + where(m) + '<b>' + (isMine(m) ? '⭐ ' : '') + esc(m.title) + '</b><small>' + esc(m.time) + ' · ' + esc(m.attendees.join(', ')) + '</small></p>'; }).join('') : '<p class="z">ไม่มีประชุมของทีม</p>') + '</div></li>';
    }
    var grid = rows.map(function (r) {
      var s = roomNow(r); return '<div class="vo-mr"><div class="vo-mrn">' + (r.r ? '<button type="button" data-vo-walk-room="' + r.r.id + '" title="เดินไปที่ห้องนี้">' + esc(r.name) + '</button><small class="' + s.k + '">' + s.t + '</small>' : '<b>' + esc(r.name) + '</b>') + '</div><div class="vo-mrt" style="--n:' + (H[1] - H[0]) + '">' +
        r.list.map(function (m) { return '<span class="' + (isMine(m) ? 'me' : m.attendees.length ? 'us' : '') + (m.isNow ? ' now' : '') + '" style="left:' + pcx(m.s) + '%;width:' + (pcx(m.e) - pcx(m.s)).toFixed(2) + '%" title="' + esc(m.time + ' · ' + m.title + (m.attendees.length ? ' · ' + m.attendees.join(', ') : '')) + '">' + esc(m.title) + '</span>'; }).join('') + (now >= H[0] * 60 && now <= H[1] * 60 ? '<i style="left:' + pcx(now) + '%"></i>' : '') + '</div></div>';
    }).join('');
    openScreenModal('🗓️ วันนี้ประชุมห้องไหน · ' + esc(thDay(todayYmd(), true)), '<h5>ประชุมของทีมเรา ทีละชั่วโมง</h5><ul class="vo-mhr">' + hrs + '</ul><h5>ทั้ง ' + ROOM_DEFS.length + ' ห้อง</h5><div class="vo-mgridw"><div class="vo-mr hd"><div class="vo-mrn"></div><div class="vo-mrh">' + Array.apply(null, Array(H[1] - H[0])).map(function (x, i) { return '<b>' + pad(H[0] + i) + '</b>'; }).join('') + '</div></div>' + grid + '</div>' +
      '<p class="vo-mut">⭐ คุณเข้า · สีม่วง = ทีมเราเข้า · สีเทา = ประชุมอื่น · เส้นฟ้า = ตอนนี้</p><div class="vo-macts"><button type="button" class="btn-g" data-vo="goto-meet">🗓️ เปิดหน้าประชุมเต็ม</button></div>', 'mtg');
  }
  /* The words above a head: the meeting of now, or the one that starts within a quarter of an hour */
  function mtgTag(list) {
    var now = nowMin(), cur = (list || []).filter(function (m) { return m.s >= 0 && now >= m.s && now <= m.e; })[0], nx = (list || []).filter(function (m) { return m.s > now && m.s - now <= 15; }).sort(function (a, b) { return a.s - b.s; })[0];
    var nm = function (m) { return String(m.badge || '🗓️ ห้องประชุม').replace(/^\S+\s+(ประชุม\s*)?/, ''); };
    return cur ? (String(cur.badge || '🗓️').split(' ')[0] + ' ประชุม ' + nm(cur) + ' · ถึง ' + hm(cur.e)) : nx ? '⏰ อีก ' + (nx.s - now) + ' น. ประชุม ' + nm(nx) : '';
  }

  /* ---------- v287: the TV of the morning meeting in the QC room ---------- */
  function tvData() {
    var rows = LINES.map(function (b) { return { b: b, n: lineNum(b.no) }; }).filter(function (r) { return r.n.oee != null; }), day = rows.map(function (r) { return r.n.date; }).sort().pop() || '', td = todayYmd();
    rows = rows.filter(function (r) { return r.n.date === day; }).sort(function (a, b) { return a.n.oee - b.n.oee; });
    var avg = function (k, f) { var a = rows.filter(function (r) { return r.n[k] != null; }); return a.length ? Math.round(a.reduce(function (s, r) { return s + r.n[k]; }, 0) / a.length * f) / f : null; };
    return { day: day, rows: rows, oee: avg('oee', 10), ng: avg('pct', 100), bad: alertLines(), due: (taskCache._allOpen || []).filter(function (r) { return r.due === td; }), late: (taskCache._allOpen || []).filter(function (r) { return r.late; }).length, mt: mtgData.allToday.filter(function (m) { return m.attendees.length; }).sort(function (a, b) { return a.s - b.s; }) };
  }
  function drawQcTv() {
    if (!qcTvCtx) return; var d = tvData(), key = JSON.stringify([d.day, d.oee, d.ng, d.late, d.rows.map(function (r) { return [r.b.no, r.n.oee, r.n.pct]; }), d.bad.map(function (b) { return [b.no, liveStatus(b.no).reasons[0]]; }), d.due.map(function (r) { return r.issue; }), d.mt.map(function (m) { return [m.time, m.title]; })]); if (key === qcTvKey) return; qcTvKey = key;
    var c = qcTvCtx, col = function (x, w, t) { c.fillStyle = 'rgba(255,255,255,0.08)'; rr2d(c, x, 92, w, 608, 14); c.fill(); c.textAlign = 'left'; c.font = '800 28px ' + BFONT; c.fillStyle = '#a5f3fc'; c.fillText(t, x + 18, 124, w - 36); }, line = function (x, y, w, t, f, cl) { c.textAlign = 'left'; c.font = (f || '700 24px ') + BFONT; c.fillStyle = cl || '#f1f5f9'; c.fillText(t, x, y, w); };
    c.fillStyle = '#0b1f33'; c.fillRect(0, 0, 1280, 720); c.fillStyle = '#0e7490'; c.fillRect(0, 0, 1280, 76); c.textBaseline = 'middle'; line(24, 39, 900, '☀️ ประชุมเช้า QC ABS · ' + thDay(todayYmd(), true), '800 36px ', '#ffffff');
    col(16, 400, '%OEE / %NG' + (d.day ? ' · ' + thDay(d.day) : '')); col(432, 416, '⚠️ เรื่องที่ค้าง · ' + d.bad.length + ' ไลน์'); col(864, 400, '📋 งานวันนี้');
    if (d.rows.length) { line(36, 186, 360, 'OEE ' + pc(d.oee), '800 52px ', '#86efac'); line(36, 242, 360, 'NG ' + pc(d.ng) + ' (เฉลี่ย ' + d.rows.length + ' ไลน์)', '700 26px ', '#fda4af'); line(36, 296, 360, 'OEE ต่ำสุด', '700 22px ', '#cbd5e1'); d.rows.slice(0, 7).forEach(function (r, i) { line(36, 338 + i * 48, 360, r.b.no + '   ' + pc(r.n.oee) + '  · NG ' + pc(r.n.pct)); }); } else line(36, 200, 360, 'ยังไม่มีข้อมูล');
    if (!d.bad.length) line(452, 200, 380, '✅ ไม่มีเรื่องค้าง'); d.bad.slice(0, 8).forEach(function (b, i) { var s = liveStatus(b.no); line(452, 176 + i * 64, 380, b.no, '800 24px ', s.level === 'red' ? '#fca5a5' : '#fcd34d'); line(452, 204 + i * 64, 380, s.reasons[0].replace(/^[^\s]+\s/, ''), '600 21px '); });
    line(884, 176, 360, '🗓️ ประชุม ' + d.mt.length + ' · ครบกำหนด ' + d.due.length); line(884, 214, 360, 'เลยกำหนด ' + d.late + ' งาน', '700 24px ', d.late ? '#fca5a5' : '#86efac');
    d.mt.slice(0, 4).map(function (m) { return m.time + ' ' + m.title; }).concat(d.due.slice(0, 5).map(function (r) { return '• ' + r.issue; })).forEach(function (t, i) { line(884, 268 + i * 46, 360, t, '600 22px '); });
    qcTvTex.needsUpdate = true;
  }
  function openQcTv() {
    var d = tvData(), ul = function (a, none) { return a.length ? '<ul class="vo-tlist">' + a.join('') + '</ul>' : '<p class="vo-ok">' + none + '</p>'; };
    openScreenModal('📺 จอประชุมเช้า QC ABS', '<div class="vo-mgrid"><div><h5>%OEE / %NG' + (d.day ? ' · ' + esc(thDay(d.day, true)) : '') + '</h5>' + (d.rows.length ? '<div class="vo-ic-kpis"><div><small>OEE เฉลี่ย</small><b>' + pc(d.oee) + '</b></div><div><small>NG เฉลี่ย</small><b>' + pc(d.ng) + '</b></div></div>' : '') + ul(d.rows.map(function (r) { return '<li><b>' + esc(r.b.no) + ' · OEE ' + pc(r.n.oee) + ' · NG ' + pc(r.n.pct) + '</b></li>'; }), 'ยังไม่มีข้อมูล') + '</div>' +
      '<div><h5>⚠️ เรื่องที่ค้าง</h5>' + ul(d.bad.map(function (b) { var s = liveStatus(b.no); return '<li class="' + (s.level === 'red' ? 'late' : '') + '"><b>' + LV[s.level].ico + ' ' + esc(b.no) + '</b><small>' + s.reasons.slice(0, 3).map(esc).join('<br>') + '</small></li>'; }), '✅ ไม่มีเรื่องค้าง') + '</div>' +
      '<div><h5>🗓️ ประชุมวันนี้</h5>' + ul(d.mt.map(function (m) { return '<li><b>' + esc(m.title) + '</b><small>' + esc(m.time + ' · ' + m.roomRaw) + '</small></li>'; }), 'ไม่มีประชุม') + '</div><div><h5>📋 ครบกำหนดวันนี้ · เลยกำหนด ' + d.late + '</h5>' + ul(d.due.map(function (r) { return '<li><b>' + esc(r.issue) + '</b><small>' + esc(r.owner) + '</small></li>'; }), '✅ ไม่มีงานครบกำหนดวันนี้') + '</div></div>', 'tv');
  }

  /* The name sign above a machine takes the colour of its status (redrawn only when the status changes) */
  var SIGN_BG = { red: 'rgba(153,27,27,0.94)', amber: 'rgba(146,64,14,0.94)', green: 'rgba(6,78,59,0.92)', none: 'rgba(255,253,248,0.9)' };
  var SIGN_BD = { red: '#fca5a5', amber: '#fbbf24', green: '#4ade80', none: '#cbd5e1' };
  /* Signs grow when far and shrink when near, anchored at their bottom edge so they never cover what they name */
  var signs = [], _sv = null;
  function addSign(sp, ref, min, max) {
    var w = sp.scale.x, h = sp.scale.y; sp.center.set(0.5, 0); sp.position.y -= h / 2;
    signs.push({ sp: sp, w: w, h: h, ref: ref, min: min, max: max });
  }
  function collectSigns() {
    scene.traverse(function (o) { if (o.isSprite && o.scale.x >= 2.4) { if (o.scale.x > 8) addSign(o, 62, 0.2, 1.15); else addSign(o, 30, 0.36, 1.7); } });
  }
  function inScene(o) { var p = o; while (p) { if (p === scene) return true; p = p.parent; } return false; }
  function scaleSigns() {
    if (!_sv) _sv = new T.Vector3();
    for (var i = signs.length - 1; i >= 0; i--) {
      var s = signs[i]; if (!inScene(s.sp)) { signs.splice(i, 1); continue; }
      var k = Math.max(s.min, Math.min(s.max, _sv.setFromMatrixPosition(s.sp.matrixWorld).distanceTo(camera.position) / s.ref));
      s.sp.scale.set(s.w * k, s.h * k, 1);
    }
  }
  function refreshLineSign(lm) {
    var ls = lineStatus(lm.bay.no), lv = ls.level, key = lv + (ls.oee != null ? ls.oee : '') + (ls.bd ? 'b' : ''); if (!lm.sign || lm.signLv === key) return;
    var ns = makeSignSprite(ls.oee != null ? (ls.bd ? '🛠️ ' : '') + lm.bay.no.replace(/^AS-/, '') + ' · ' + Math.round(ls.oee) + '%' : lm.bay.no, SIGN_BG[lv], lv === 'none' ? '#475569' : '#ffffff', SIGN_BD[lv], 220, 60, 3.3);
    if (lm.sign.material.map) lm.sign.material.map.dispose();
    lm.sign.material.map = ns.material.map; lm.sign.material.needsUpdate = true; ns.material.dispose(); lm.signLv = key;
    /* no data = a small quiet sign and no empty screen, so lines with news stand out (the panel still opens on a click) */
    var rec = signs.filter(function (s) { return s.sp === lm.sign; })[0], none = lv === 'none';
    if (rec) { if (!lm.signW) { lm.signW = rec.w; lm.signH = rec.h; } rec.w = lm.signW * (none ? 0.76 : 1); rec.h = lm.signH * (none ? 0.76 : 1); }
    if (lm.scr) lm.scr.visible = !none;
  }
  function refreshMachineMiniScreen(lm) {
    refreshLineSign(lm);
    if (!lm.scrCtx || !lm.scrTex) return;
    var c = lm.scrCtx, bay = lm.bay, st = lineStatus(bay.no), ic = st.ic, FONT = '"Segoe UI","Leelawadee UI",sans-serif';
    var isRed = st.level === 'red', isAmb = st.level === 'amber', isNone = st.level === 'none';
    c.fillStyle = isRed ? '#450a0a' : isAmb ? '#451a03' : isNone ? '#1e293b' : '#052e16'; c.fillRect(0, 0, 256, 128);
    c.fillStyle = isNone ? '#475569' : LV[st.level].col; c.fillRect(0, 0, 256, 36);
    c.font = '800 22px ' + FONT; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(bay.no + ' ' + LV[st.level].ico, 128, 18);
    if (st.live) {
      var L = st.live; c.font = '800 21px ' + FONT; c.fillStyle = isRed ? '#fca5a5' : isAmb ? '#fde68a' : '#86efac'; c.fillText('OEE ' + L.total.oee + '%' + ' · NG ' + ngTxt(L.total) + (L.cur && L.cur.open ? ' ⏳' : ''), 128, 60, 246);
      c.font = '700 17px ' + FONT; c.fillStyle = '#ffffff'; c.fillText(L.bd ? '🛠️ ' + (L.bd[4] || 'Breakdown') : L.model || '-', 128, 86, 246);
      c.font = '700 14px ' + FONT; c.fillStyle = '#cbd5e1'; c.fillText(L.last ? 'ช่วง ' + L.last[1] + '–' + L.last[2] : '', 128, 112, 246);
    } else if (ic && ic.latest && st.fresh) {
      c.font = '800 21px ' + FONT; c.fillStyle = isRed ? '#fca5a5' : isAmb ? '#fde68a' : '#86efac'; c.fillText('OEE ' + (ic.latest.oee != null ? ic.latest.oee + '%' : '-'), 128, 66);
      c.font = '700 18px ' + FONT; c.fillStyle = '#fda4af'; c.fillText('NG ' + (ic.latest.pctNg != null ? ic.latest.pctNg + '%' : '-') + (ic.openIssues.length ? (' · ' + ic.openIssues.length + ' ค้าง') : ''), 128, 102);
    } else if (st.reasons && st.reasons.length) {
      c.font = '700 15px ' + FONT; c.fillStyle = isRed ? '#fecaca' : '#fde68a'; c.fillText(st.reasons[0].replace(/^[^\s]+\s/, '').slice(0, 22), 128, 70);
      c.font = '700 15px ' + FONT; c.fillStyle = '#ffffff'; c.fillText(isRed ? 'ALERT · คลิกดู' : 'เฝ้าระวัง · คลิกดู', 128, 102);
    } else {
      c.font = '700 17px ' + FONT; c.fillStyle = '#e2e8f0'; c.fillText(bay.name.slice(0, 18), 128, 66);
      c.font = '700 16px ' + FONT; c.fillStyle = '#cbd5e1'; c.fillText(LV.none.txt, 128, 100);
    }
    lm.scrTex.needsUpdate = true;
  }

  function refreshDeskScreenTexture(deskKey) {
    var dm = deskMeshes[deskKey]; if (!dm) return;
    var c = dm.screenCtx, Wc = 512, Hc = 300, FONT = '"Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif';
    var sd = sharedDesks[deskKey] || null, owner = dm.owner || { nick: deskKey, color: '#4f46e5' };
    function paintHeader(subTxt) {
      c.fillStyle = '#0f172a'; c.fillRect(0, 0, Wc, 48);
      c.fillStyle = owner.color || '#38bdf8'; c.fillRect(0, 45, Wc, 4);
      c.font = '800 20px ' + FONT; c.fillStyle = '#ffffff'; c.textAlign = 'left'; c.textBaseline = 'middle';
      c.fillText('🖥️ ' + owner.nick + ' · Screen', 16, 24);
      c.font = '700 14px ' + FONT; c.fillStyle = '#bae6fd'; c.textAlign = 'right'; c.fillText(subTxt, Wc - 16, 24);
    }
    if (sd && hasValidDeskImg(sd.img)) {
      var imgRef = sd.img;
      loadDeskImgUrl(imgRef, function (srcUrl) {
        if (!srcUrl || (sharedDesks[deskKey] && sharedDesks[deskKey].img !== imgRef)) return;
        var im = new Image();
        im.onload = function () {
          c.fillStyle = '#0f172a'; c.fillRect(0, 0, Wc, Hc);
          var scale = Math.min(Wc / im.width, (Hc - 52) / im.height), dw = im.width * scale, dh = im.height * scale;
          c.drawImage(im, (Wc - dw) / 2, 50 + ((Hc - 52) - dh) / 2, dw, dh);
          paintHeader(sd.title ? ('📷 ' + sd.title.slice(0, 18)) : '📷 แชร์รูปภาพ');
          if (sd.url) { c.fillStyle = 'rgba(15,23,42,0.84)'; rr2d(c, 12, Hc - 40, Wc - 24, 30, 8); c.fill(); c.font = '700 14px ' + FONT; c.fillStyle = '#38bdf8'; c.textAlign = 'left'; c.fillText('🔗 มีเอกสารแนบ · คลิกหรือกด Space เพื่อเปิด', 22, Hc - 24); }
          dm.screenTex.needsUpdate = true;
        };
        im.src = srcUrl;
      });
      return;
    }
    var grad = c.createLinearGradient(0, 0, Wc, Hc); grad.addColorStop(0, '#0f172a'); grad.addColorStop(1, '#1e293b');
    c.fillStyle = grad; c.fillRect(0, 0, Wc, Hc);
    if (sd && (sd.title || sd.url)) {
      paintHeader('📄 แชร์เอกสาร');
      c.fillStyle = 'rgba(56,189,248,0.14)'; rr2d(c, 22, 72, Wc - 44, 168, 16); c.fill();
      c.strokeStyle = '#38bdf8'; c.lineWidth = 3; c.stroke();
      c.font = '800 24px ' + FONT; c.fillStyle = '#f8fafc'; c.textAlign = 'center';
      var ttl = sd.title || 'เอกสารที่แชร์'; c.fillText(ttl.length > 26 ? (ttl.slice(0, 25) + '…') : ttl, Wc / 2, 134);
      c.font = '600 15px ' + FONT; c.fillStyle = '#93c5fd'; c.fillText('🔗 ' + (sd.url ? sd.url.replace(/^https?:\/\//i, '').slice(0, 42) : 'เอกสารทีม QE'), Wc / 2, 178);
      c.font = '700 15px ' + FONT; c.fillStyle = '#86efac'; c.fillText('คลิกจอคอม หรือกด Space เพื่อเปิด / อัปเดตเอกสาร', Wc / 2, 268);
    } else {
      paintHeader('พร้อมแชร์');
      c.fillStyle = 'rgba(99,102,241,0.18)'; rr2d(c, 24, 72, 215, 118, 12); c.fill();
      c.fillStyle = 'rgba(16,185,129,0.16)'; rr2d(c, 254, 72, 234, 118, 12); c.fill();
      c.fillStyle = '#38bdf8'; c.fillRect(42, 140, 26, 36); c.fillStyle = '#818cf8'; c.fillRect(82, 118, 26, 58); c.fillStyle = '#34d399'; c.fillRect(122, 100, 26, 76); c.fillStyle = '#fbbf24'; c.fillRect(162, 126, 26, 50);
      c.font = '700 17px ' + FONT; c.fillStyle = '#e2e8f0'; c.textAlign = 'left'; c.fillText('QE Workspace', 272, 112);
      c.font = '600 14px ' + FONT; c.fillStyle = '#94a3b8'; c.fillText('คลิกจอคอมหรือกด Space', 272, 142); c.fillText('เพื่อแชร์รูป / ลิงก์เอกสาร', 272, 166);
      c.fillStyle = 'rgba(255,255,255,0.08)'; rr2d(c, 24, 210, Wc - 48, 62, 12); c.fill();
      c.font = '700 16px ' + FONT; c.fillStyle = '#bae6fd'; c.textAlign = 'center'; c.fillText('📷 อัปโหลดรูปภาพ · 📄 แนบลิงก์เอกสาร', Wc / 2, 242);
    }
    dm.screenTex.needsUpdate = true;
  }

  /* A sign opens the thing it names (before, the click went through to whatever stood behind it) */
  function tapSign(sp, kind, ref) { sp.userData = { voKind: kind, voRef: ref }; interactables.push(sp); }
  var ASK = { x: -14.6, z: -8.6, tv: -9.2 }, askCtx = null, askTex = null, askKey = '';
  function buildAsakai(parent, addBox, addContactAO) { /* a long table for five: one at the head, two on each side, a TV at the other end */
    var g = new T.Group(); g.position.set(0, 0.22, 0); parent.add(g); addContactAO(g, ASK.x, 0.02, ASK.z, 7.4, 4.6, 0.5);
    var mat = addBox(12.2, 0.03, 6.6, '#dbe4f3', ASK.x + 0.9, 0.03, ASK.z); g.add(mat);
    var top = addBox(5.6, 0.12, 2.2, '#efdfc8', ASK.x, 1.12, ASK.z, { roughness: 0.5 }); g.add(top); g.add(addBox(5.2, 0.02, 0.5, '#4f46e5', ASK.x, 1.185, ASK.z));
    [-2.1, 2.1].forEach(function (x) { g.add(addBox(0.14, 1.04, 1.6, '#8f7a64', ASK.x + x, 0.54, ASK.z)); });
    [-1.2, 1.2].forEach(function (x) { [-0.72, 0.72].forEach(function (z) { g.add(addBox(0.5, 0.02, 0.36, '#ffffff', ASK.x + x, 1.19, ASK.z + z)); }); });
    [[ASK.x - 3.55, ASK.z, Math.PI / 2, 'หัวโต๊ะ', 1], [ASK.x - 1.2, ASK.z - 1.85, 0, 'ที่ 2'], [ASK.x + 1.2, ASK.z - 1.85, 0, 'ที่ 3'], [ASK.x - 1.2, ASK.z + 1.85, Math.PI, 'ที่ 4'], [ASK.x + 1.2, ASK.z + 1.85, Math.PI, 'ที่ 5']].forEach(function (s) {
      buildSwivelChair(g, s[0], s[1], s[2] + Math.PI, '#4f46e5', !!s[4], { x: s[0], z: s[1], yaw: s[2], label: '☀️ โต๊ะ Asakai QE · ' + s[3] });
    });
    [-1.1, 1.1].forEach(function (z) { g.add(addBox(0.14, 1.5, 0.14, '#475569', ASK.tv, 0.75, ASK.z + z)); g.add(addBox(0.9, 0.08, 0.3, '#334155', ASK.tv, 0.05, ASK.z + z)); });
    g.add(addBox(0.16, 2.2, 3.8, '#0b1120', ASK.tv, 2.4, ASK.z, { roughness: 0.25 }));
    var cv = D.createElement('canvas'); cv.width = 1280; cv.height = 720; askCtx = cv.getContext('2d'); askTex = mkTex(cv, 0, 0, true); askKey = '';
    var sc = new T.Mesh(new T.PlaneGeometry(3.62, 2.04), new T.MeshBasicMaterial({ map: askTex, toneMapped: false })); sc.position.set(ASK.tv - 0.09, 2.4, ASK.z); sc.rotation.y = -Math.PI / 2; sc.userData = { voKind: 'as-tv' }; g.add(sc); interactables.push(sc);
    drawAskTv();
  }
  function drawAskTv() { /* the overview of today, or the topic on the way while Asakai runs */
    if (!askCtx) return; var on = play && play.type === 'asakai', s, n = 0, i = 0; try { if (on) { s = play.list[play.i]; n = play.list.length; i = play.i + 1; } else s = asakaiList()[0]; } catch (e) { return; }
    var key = JSON.stringify([on ? 1 : 0, i, n, s.t, s.li, s.note]); if (key === askKey) return; askKey = key; var c = askCtx;
    c.fillStyle = '#0b1f33'; c.fillRect(0, 0, 1280, 720); c.fillStyle = on ? '#b45309' : '#4338ca'; c.fillRect(0, 0, 1280, 96); c.textAlign = 'left'; c.textBaseline = 'middle';
    c.font = '800 46px ' + BFONT; c.fillStyle = '#ffffff'; c.fillText('☀️ Asakai QE', 32, 50, 700); if (on) { c.textAlign = 'right'; c.fillText(i + ' / ' + n, 1248, 50); c.textAlign = 'left'; }
    c.font = '800 48px ' + BFONT; c.fillStyle = '#fde68a'; c.fillText(s.t, 32, 156, 1216); c.font = '700 40px ' + BFONT; c.fillStyle = '#f1f5f9'; s.li.slice(0, 7).forEach(function (t, k) { c.fillText(t.length > 70 ? t.slice(0, 69) + '…' : t, 40, 232 + k * 60, 1200); });
    c.font = '700 32px ' + BFONT; c.fillStyle = '#a5b4fc'; c.fillText(on ? s.note || '' : 'เดินมาที่โต๊ะแล้วกด Space หรือคลิกที่จอ เพื่อเริ่มประชุมเช้า', 32, 680, 1216); askTex.needsUpdate = true;
  }
  function askGo() { if (play && play.type === 'asakai') stepPlay(1); else { if (play) endPlay(true); startAsakai(true); } }
  function registerSeat(mesh, seatInfo) { mesh.userData = { voKind: 'seat', voRef: seatInfo }; interactables.push(mesh); }

  /* Detailed Ergonomic Swivel Chair Builder (5-star chrome base + contoured seat + backrest + armrests!) */
  function buildSwivelChair(parent, x, z, rotY, accentCol, isExec, seatInfo, swap) { /* swap: this one gives way to the real model later */
    var cg = new T.Group(); cg.position.set(x, 0, z); cg.rotation.y = rotY; parent.add(cg);
    var chrome = new T.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.82, roughness: 0.2, envMapIntensity: 0.85 });
    var fabric = new T.MeshStandardMaterial({ color: isExec ? '#1e293b' : (accentCol || '#334155'), roughness: 0.62, envMapIntensity: 0.25 });
    var darkM  = new T.MeshStandardMaterial({ color: '#0f172a', roughness: 0.45, envMapIntensity: 0.3 });
    addContactAO(cg, 0, 0.045, 0, 2.0, 2.0, 0.5);
    /* 5-star caster base + pneumatic stem */
    var stem = new T.Mesh(new T.CylinderGeometry(0.08, 0.1, 0.55, 10), chrome); stem.position.y = 0.34; cg.add(stem);
    for (var s = 0; s < 5; s++) {
      var a = (s / 5) * Math.PI * 2;
      var leg = new T.Mesh(new T.BoxGeometry(0.08, 0.06, 0.52), chrome);
      leg.position.set(Math.sin(a) * 0.24, 0.1, Math.cos(a) * 0.24); leg.rotation.y = a; cg.add(leg);
    }
    var sw = isExec ? 1.24 : 1.02;
    var seat = new T.Mesh(new T.BoxGeometry(sw, 0.16, sw * 0.94), fabric); seat.position.y = 0.65; seat.castShadow = true; cg.add(seat);
    var back = new T.Mesh(new T.BoxGeometry(sw * 0.95, isExec ? 1.48 : 1.12, 0.14), fabric); back.position.set(0, isExec ? 1.42 : 1.22, sw * 0.46); back.rotation.x = 0.08; back.castShadow = true; cg.add(back);
    if (isExec) {
      var hrest = new T.Mesh(new T.BoxGeometry(0.76, 0.32, 0.16), darkM); hrest.position.set(0, 2.26, sw * 0.5); cg.add(hrest);
    }
    [-sw * 0.52, sw * 0.52].forEach(function (ax) {
      var arm = new T.Mesh(new T.BoxGeometry(0.1, 0.08, 0.65), darkM); arm.position.set(ax, 1.02, 0.04); cg.add(arm);
      var post = new T.Mesh(new T.BoxGeometry(0.08, 0.36, 0.08), chrome); post.position.set(ax, 0.84, 0.12); cg.add(post);
    });
    if (seatInfo) { registerSeat(seat, seatInfo); registerSeat(back, seatInfo); }
    if (swap) { realSeats[swap].push({ at: cg, col: swap === 'desk' ? accentCol : '' }); cg.children.forEach(function (m) { if (m.material.type === 'MeshStandardMaterial') { m.userData.swap = swap; m.castShadow = true; } }); }
    return cg;
  }

  /* Lush Layered Anime Foliage Tree Builder */
  function buildAnimeTree(parent, x, z, scale) {
    var tg = new T.Group(); tg.position.set(x, 0.2, z); if (scale) tg.scale.setScalar(scale); parent.add(tg);
    addContactAO(tg, 0, 0.02, 0, 4.2, 4.2, 0.65);
    var trunk = new T.Mesh(new T.CylinderGeometry(0.17, 0.34, 2.6, 9), new T.MeshStandardMaterial({ color: linHex('#6b5138'), roughness: 0.9, envMapIntensity: 0.2 }));
    trunk.position.y = 1.3; trunk.castShadow = true; tg.add(trunk);
    var crown = new T.Group(); crown.position.y = 2.35; tg.add(crown);
    crown.add(leaves([[0, 0.85, 0, 1.4, 1.15, '#6b9443'], [0.95, 0.5, 0.4, 0.98, 0.78, '#7ea04d'], [-0.85, 0.6, -0.35, 1.05, 0.82, '#6f9a45'], [0.3, 1.65, -0.25, 0.92, 0.74, '#8bab58'], [-0.45, 1.4, 0.6, 0.82, 0.66, '#7ea04d'], [0.1, 0.35, -0.95, 0.85, 0.62, '#5f8a3c'], [-0.3, 0.3, 0.98, 0.8, 0.6, '#6b9443']]));
    windTrees.push({ crown: crown, phase: x * 0.2 + z * 0.15 });
    return tg;
  }

  /* ---------- v305: inside the five zones ----------
     Soft shadows on the floor are one mesh, however many there are. The show car uses the same plain materials as the furniture, so it is
     merged with it. The sensors on the car come from the cloud row (pieces), like those on the belts: no shape of a product stands in this file. */
  function mergeAO(skip) {
    var list = [], no = new Set(skip.filter(Boolean)), p = [], uv = [], c = [], ix = [], v = new T.Vector3(); scene.updateMatrixWorld(true);
    (function walk(n) { if (no.has(n) || !n.visible) return; if (n.userData.ao) list.push(n); n.children.forEach(walk); })(scene);
    if (list.length < 2) return;
    list.forEach(function (n) {
      var P = n.geometry.attributes.position, U = n.geometry.attributes.uv, I = n.geometry.index, b = p.length / 3, i;
      for (i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(n.matrixWorld); p.push(v.x, v.y, v.z); uv.push(U.getX(i), U.getY(i)); c.push(1, 1, 1, n.userData.ao); }
      for (i = 0; i < I.count; i++) ix.push(b + I.getX(i));
    });
    var g = new T.BufferGeometry(), F = T.Float32BufferAttribute; g.setAttribute('position', new F(p, 3)); g.setAttribute('uv', new F(uv, 2)); g.setAttribute('color', new F(c, 4)); g.setIndex(ix);
    var m = new T.Mesh(g, new T.MeshBasicMaterial({ map: aoShadowTex, transparent: true, vertexColors: true, depthWrite: false, toneMapped: false })); m.renderOrder = -2; m.userData.voMerged = 1; m.name = 'ao'; scene.add(m);
    list.forEach(function (n) { n.parent.remove(n); n.geometry.dispose(); n.material.dispose(); });
  }
  /* Shadow along the foot of a wall: the same all the way, soft to both sides. al = the wall runs along z */
  function addWallAO(parent, x, y, z, len, w, al, k) {
    addContactAO(parent, x, y, z, al ? w : len, al ? len : w, k || 0.6); var u = parent.children[parent.children.length - 1].geometry.attributes.uv;
    for (var i = 0; i < u.count; i++) if (al) u.setY(i, 0.5); else u.setX(i, 0.5);
  }
  /* Leaves: a ball with an uneven surface, dark below and light on top */
  var leafMat = null, crownGeos = [];
  function crownGeo(k) {
    if (crownGeos[k]) return crownGeos[k];
    var g = new T.SphereGeometry(1, 10, 7), P = g.attributes.position, i; for (i = 0; i < P.count; i++) { var x = P.getX(i), y = P.getY(i), z = P.getZ(i), r = 1 + 0.10 * Math.sin(x * 4.1 + k * 2 + z * 2.3) + 0.09 * Math.sin(y * 5.3 - z * 3.7 + k); P.setXYZ(i, x * r, y * r, z * r); }
    return (crownGeos[k] = g);
  }
  function leaves(list) { /* [x, y, z, radius, height, light colour] */
    var pen = newPen(); list.forEach(function (b, n) { var hi = lin(b[5] || '#7ea04d'), lo = lin('#3a6629'), y0 = b[1] - b[4], h = b[4] * 2; paint(pen, crownGeo(n % 4), function (y) { var t = Math.max(0, Math.min(1, (y - y0) / h)); return [0, 1, 2].map(function (i) { return lo[i] + (hi[i] - lo[i]) * t; }); }, [b[0], b[1], b[2]], [0, n * 67, 0], [b[3], b[4], b[3]]); });
    var g = new T.BufferGeometry(), F = T.Float32BufferAttribute; g.setAttribute('position', new F(pen.p, 3)); g.setAttribute('normal', new F(pen.n, 3)); g.setAttribute('color', new F(pen.c, 3)); g.setIndex(pen.i);
    if (!leafMat) { leafMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0, envMapIntensity: 0.25 }); leafMat.userData.keep = 1; }
    var m = new T.Mesh(g, leafMat); m.castShadow = true; m.receiveShadow = true; return m;
  }
  /* The show car: cut open, on a stage. x = forward, 1 = one metre. It opens the ABS window (openAbs), not the Dashboard: that stays in the menu */
  var showFlow = null;
  function buildShowcase(addBox) {
    holoGroup = new T.Group(); holoGroup.position.set(HOLO_POS.x, 0.26, HOLO_POS.z); scene.add(holoGroup);
    addContactAO(holoGroup, 0, 0.03, 0, 7.6, 7.6, 0.8);
    var lamp = new T.MeshBasicMaterial({ color: '#ffe3b0', toneMapped: false }), blue = new T.MeshBasicMaterial({ color: '#38bdf8', toneMapped: false }), put = function (m) { holoGroup.add(m); return m; };
    put(new T.Mesh(slabGeo(4.84, 0.07, 4.84, 0.62, 0.02), lamp)).position.y = 0.06;
    var hBase = put(new T.Mesh(slabGeo(4.7, 0.36, 4.7, 0.6, 0.05), new T.MeshStandardMaterial({ color: linHex('#0e2a54'), roughness: 0.28, metalness: 0.3, envMapIntensity: 0.6 }))); hBase.position.y = 0.26; hBase.castShadow = hBase.receiveShadow = true;
    put(new T.Mesh(slabGeo(4.56, 0.03, 4.56, 0.54, 0.01), lamp)).position.y = 0.45;
    var top = put(new T.Mesh(slabGeo(4.42, 0.05, 4.42, 0.5, 0.02), new T.MeshStandardMaterial({ color: linHex('#8f9498'), roughness: 0.3, metalness: 0.15, envMapIntensity: 0.55 }))); top.position.y = 0.455; top.receiveShadow = true;
    var car = new T.Group(); car.position.y = 0.48; car.rotation.y = -Math.PI / 4; car.scale.setScalar(1.12); holoGroup.add(car);
    var M = function (c, r, m, e) { return new T.MeshStandardMaterial({ color: linHex(c), roughness: r, metalness: m, envMapIntensity: e || 0.5 }); }, alu = M('#c3cad0', 0.3, 0.55, 0.75), dark = M('#1b2026', 0.55, 0.1, 0.35), seat = M('#2b3442', 0.8, 0), rub = M('#15181b', 0.8, 0, 0.2), cop = M('#d97a35', 0.45, 0.1), blk = M('#3a434c', 0.4, 0.4);
    var add = function (g, m, x, y, z, rx, ry, rz) { var o = new T.Mesh(g, m); o.position.set(x || 0, y || 0, z || 0); o.rotation.set(rx || 0, ry || 0, rz || 0); o.castShadow = o.receiveShadow = m !== blue && m !== lamp; car.add(o); return o; }, B = function (w, h, d, m, x, y, z, rz) { return add(new T.BoxGeometry(w, h, d), m, x, y, z, 0, 0, rz); };
    var tubeOf = function (pts, r, m, n) { return add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(function (q0) { return new T.Vector3(q0[0], q0[1], q0[2]); })), n || 14, r, 5), m); };
    /* clear skin: cross sections from the tail to the nose [x, bottom, half width, belt, half width, roof, half width] */
    var S = [[-2.22, 0.56, 0.6, 0.8, 0.68, 0.88, 0.55], [-2.13, 0.38, 0.78, 1.02, 0.84, 1.12, 0.68], [-1.85, 0.34, 0.85, 1.05, 0.9, 1.34, 0.67], [-1.45, 0.34, 0.88, 1.03, 0.92, 1.53, 0.65], [-0.9, 0.32, 0.88, 1.01, 0.92, 1.61, 0.64], [-0.2, 0.32, 0.88, 0.99, 0.92, 1.62, 0.64], [0.35, 0.32, 0.88, 0.98, 0.92, 1.53, 0.64], [0.75, 0.32, 0.88, 0.97, 0.92, 1.3, 0.67], [1.1, 0.32, 0.88, 0.96, 0.91, 1.07, 0.76], [1.6, 0.33, 0.87, 0.94, 0.9, 1.01, 0.74], [1.95, 0.34, 0.82, 0.87, 0.85, 0.95, 0.64], [2.16, 0.4, 0.68, 0.74, 0.72, 0.81, 0.52], [2.23, 0.5, 0.52, 0.62, 0.56, 0.67, 0.42]], p = [], ix = [], n = 0, i, j;
    S.forEach(function (s) { var h = [[0.94 * s[2], s[1]], [s[2] + 0.03, (s[1] + s[3]) / 2], [s[4], s[3] - 0.07], [s[4] * 0.97, s[3]], [s[6] + 0.05, s[5] - 0.09], [s[6] * 0.86, s[5]], [0, s[5] + 0.02]], r = h.concat(h.slice(0, 6).reverse().map(function (q0) { return [-q0[0], q0[1]]; })); n = r.length; r.forEach(function (q0) { p.push(s[0], q0[1], q0[0]); }); });
    for (i = 0; i < S.length - 1; i++) for (j = 0; j < n - 1; j++) { var a = i * n + j, b = a + n; ix.push(a, b, b + 1, a, b + 1, a + 1); }
    for (j = 1; j < n - 1; j++) { ix.push(0, j, j + 1); a = (S.length - 1) * n; ix.push(a, a + j + 1, a + j); }
    var sg = makeGeo(p, null, ix); add(sg, new T.MeshStandardMaterial({ color: linHex('#a9d3ee'), transparent: true, opacity: 0.4, roughness: 0.05, metalness: 0.25, envMapIntensity: 1.9, depthWrite: false })).castShadow = false;
    /* frame, floor, seats, battery, motor */
    [-1, 1].forEach(function (s) {
      tubeOf([[1.12, 1.03, s * 0.84], [0.75, 1.3, s * 0.68], [0.35, 1.52, s * 0.65], [-0.2, 1.61, s * 0.65], [-0.9, 1.6, s * 0.65], [-1.45, 1.52, s * 0.66], [-1.88, 1.3, s * 0.7], [-2.12, 1.06, s * 0.82]], 0.034, alu, 22);
      tubeOf([[2.1, 0.84, s * 0.62], [1.6, 0.98, s * 0.86], [1.1, 0.99, s * 0.9], [-0.2, 1.01, s * 0.91], [-1.45, 1.05, s * 0.9], [-2.1, 1.05, s * 0.8]], 0.02, alu, 18);
      [[-0.12, 0.64], [-1.18, 0.65]].forEach(function (q0) { tubeOf([[q0[0], 1.6, s * q0[1]], [q0[0] + 0.02, 1.0, s * 0.9], [q0[0] + 0.02, 0.38, s * 0.86]], 0.036, alu, 8); });
      B(2.0, 0.11, 0.1, alu, -0.05, 0.36, s * 0.86); tubeOf([[0.85, 0.85, s * 0.89], [0.02, 0.48, s * 0.88]], 0.028, alu, 3); tubeOf([[-0.15, 0.85, s * 0.89], [-0.85, 0.5, s * 0.88]], 0.028, alu, 3);
      B(0.4, 0.09, 0.09, lamp, 2.02, 0.8, s * 0.6); add(new T.BoxGeometry(0.08, 0.09, 0.4), new T.MeshBasicMaterial({ color: '#d61f2c', toneMapped: false }), -2.16, 0.98, s * 0.55);
      B(0.5, 0.13, 0.46, seat, 0.18, 0.62, s * 0.36); B(0.13, 0.6, 0.44, seat, -0.12, 0.94, s * 0.36, 0.2); B(0.09, 0.17, 0.26, seat, -0.22, 1.32, s * 0.36, 0.1);
      B(0.14, 0.12, 0.16, dark, 0.72, 1.12, s * 0.99);
      [1.34, -1.32].forEach(function (x) {
        add(new T.CylinderGeometry(0.37, 0.37, 0.22, 20), rub, x, 0.37, s * 0.8, Math.PI / 2); add(new T.CylinderGeometry(0.15, 0.15, 0.03, 14), blue, x, 0.37, s * 0.92, Math.PI / 2); add(new T.TorusGeometry(0.255, 0.025, 5, 20), alu, x, 0.37, s * 0.915); add(new T.CylinderGeometry(0.06, 0.06, 0.05, 10), alu, x, 0.37, s * 0.93, Math.PI / 2);
        for (var k = 0; k < 5; k++) { var t = k * 1.2566; B(0.24, 0.055, 0.03, alu, x + Math.cos(t) * 0.14, 0.37 + Math.sin(t) * 0.14, s * 0.925, t); }
        add(new T.TorusGeometry(0.43, 0.035, 5, 16, Math.PI), dark, x, 0.37, s * 0.88);
      });
    });
    B(3.7, 0.05, 1.5, blk, 0, 0.33, 0); B(1.0, 0.15, 1.15, cop, -0.72, 0.43, 0); B(0.5, 0.14, 1.25, seat, -0.85, 0.64, 0); B(0.14, 0.62, 1.25, seat, -1.16, 0.94, 0, 0.22); B(0.24, 0.24, 1.44, dark, 0.86, 0.94, 0); add(new T.TorusGeometry(0.17, 0.02, 6, 16), dark, 0.62, 1.04, -0.36, 0, Math.PI / 2 - 0.35);
    B(0.62, 0.36, 0.72, alu, 1.52, 0.62, 0.12); B(0.4, 0.12, 0.5, blk, 1.52, 0.86, 0.12); B(0.12, 0.44, 1.2, blk, 1.98, 0.56, 0); B(0.1, 0.16, 1.36, alu, 2.12, 0.48, 0); B(0.1, 0.16, 1.4, alu, -2.08, 0.5, 0); tubeOf([[1.3, 0.72, 0.3], [0.7, 0.42, 0.34], [-0.3, 0.42, 0.3]], 0.03, cop, 10);
    B(0.24, 0.2, 0.26, dark, 1.28, 0.92, -0.42); B(0.2, 0.16, 0.2, alu, 1.52, 0.9, -0.42);
    /* wires from the four wheels to the control box; light runs along them */
    var ways = []; [-1, 1].forEach(function (s) { ways.push([[1.34, 0.4, s * 0.72], [1.36, 0.8, s * 0.7], [1.3, 1.03, -0.42]], [[-1.32, 0.4, s * 0.72], [-1.0, 0.42, s * 0.74], [0.4, 0.42, s * 0.74], [1.0, 0.8, s * 0.4], [1.28, 1.03, -0.42]]); });
    ways = ways.map(function (w) { tubeOf(w, 0.014, blue, 14); return new T.CatmullRomCurve3(w.map(function (q0) { return new T.Vector3(q0[0], q0[1], q0[2]); })); });
    showFlow = new T.InstancedMesh(new T.SphereGeometry(0.05, 8, 6), new T.MeshBasicMaterial({ color: '#e0f7ff', toneMapped: false }), 12); showFlow.userData = { voMerged: 1, ways: ways }; showFlow.frustumCulled = false; car.add(showFlow); stepShow(0);
    /* the sensors: held up above each wheel, larger than life */
    [-1, 1].forEach(function (s) { [[1.34, 1.36, 'wire'], [-1.5, 1.42, 'direct']].forEach(function (w) {
      var z = s * 1.02; tubeOf([[w[0], 0.5, s * 0.93], [w[0], w[1] - 0.12, z]], 0.01, blue, 3);
      if (!pieceData(w[2])) { add(new T.SphereGeometry(0.09, 10, 8), blue, w[0], w[1], z); return; }
      add(new T.CylinderGeometry(0.3, 0.3, 0.02, 20), blue, w[0], w[1] - 0.1, z); add(new T.CylinderGeometry(0.28, 0.28, 0.03, 20), M('#eef3f7', 0.4, 0), w[0], w[1] - 0.095, z);
      var pm = pieceMesh(w[2]); pm.position.set(w[0], w[1] - 0.07, z); pm.rotation.y = Math.PI / 2 * (1 - s) + Math.PI / 4; pm.scale.setScalar(w[2] === 'wire' ? 0.4 : 0.5); car.add(pm);
    }); });
    /* a stand to read, and the badge on the nose */
    [[-1.75, 1.75]].forEach(function (q0) { put(addBox(0.5, 0.05, 0.4, linHex('#c8d0d6'), q0[0], 0.51, q0[1], { metalness: 0.5 })); put(addBox(0.1, 0.95, 0.1, linHex('#c8d0d6'), q0[0], 0.98, q0[1], { metalness: 0.5 })); var t = put(addBox(1.04, 0.7, 0.05, linHex('#10203a'), q0[0], 1.52, q0[1], { roughness: 0.3 })); t.rotation.x = -0.5; });
    [[1.85, -1.85], [1.95, 0.9], [0.9, 1.95]].forEach(function (q0) { var c = function (r, h, y) { var o = put(new T.Mesh(new T.CylinderGeometry(r, r, h, 10), alu)); o.position.set(q0[0], y, q0[1]); }; c(0.15, 0.04, 0.5); c(0.028, 0.85, 0.92); c(0.055, 0.05, 1.36); });
    showSigns(car);
  }
  /* One picture with the badge, the text of the stand and the name on the office wall */
  function showSigns(car) {
    var cv = D.createElement('canvas'); cv.width = 1024; cv.height = 512; var c = cv.getContext('2d'), F = '"Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif', el = function (x, y, a, b, w) { c.lineWidth = w; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, Math.PI * 2); c.stroke(); };
    var badge = function (x, y, k, col) { c.strokeStyle = col; el(x, y, 100 * k, 66 * k, 13 * k); el(x, y - 22 * k, 62 * k, 32 * k, 11 * k); el(x, y - 6 * k, 25 * k, 56 * k, 11 * k); };
    badge(128, 90, 1, '#f4f8fb');
    c.fillStyle = '#0b1b33'; c.fillRect(256, 0, 384, 256); badge(318, 52, 0.42, '#e8eef4'); c.fillStyle = '#ffffff'; c.textBaseline = 'middle'; c.font = '800 34px ' + F; c.fillText('TOYOTA', 374, 38); c.font = '700 21px ' + F; c.fillStyle = '#7dd3fc'; c.fillText('Corolla Cross Hybrid', 374, 70);
    c.fillStyle = '#e2e8f0'; c.font = '700 25px ' + F; c.fillText('ABS Sensor by AISIN', 278, 122); c.font = '600 22px ' + F; c.fillStyle = '#cbd5e1'; c.fillText('ล้อหน้า: Wire type', 278, 160); c.fillText('ล้อหลัง: Direct type', 278, 192); c.fillStyle = '#38bdf8'; c.fillText('เส้นฟ้า = สัญญาณไป ABS ECU', 278, 226);
    c.fillStyle = '#f4f8fb'; c.beginPath(); c.moveTo(120, 300); c.lineTo(202, 440); c.lineTo(38, 440); c.closePath(); c.moveTo(120, 352); c.lineTo(82, 418); c.lineTo(168, 418); c.closePath(); c.fill('evenodd'); c.font = 'italic 900 178px "Segoe UI","Arial",sans-serif'; c.textBaseline = 'alphabetic'; c.fillText('AISIN', 232, 440);
    var p = [], uv = [], ix = [], v = new T.Vector3(), quad = function (o, x, y, z, w, h, rx, ry, u) { var m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, 0)), new T.Vector3(1, 1, 1)), b = p.length / 3; if (o) { o.updateWorldMatrix(true, false); m.premultiply(o.matrixWorld); }
      [[-1, -1, 0, 0], [1, -1, 1, 0], [1, 1, 1, 1], [-1, 1, 0, 1]].forEach(function (q0) { v.set(q0[0] * w / 2, q0[1] * h / 2, 0).applyMatrix4(m); p.push(v.x, v.y, v.z); uv.push((u[0] + (u[2] - u[0]) * q0[2]) / 1024, 1 - (u[3] + (u[1] - u[3]) * q0[3]) / 512); }); ix.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    quad(car, 2.26, 0.66, 0, 0.34, 0.24, 0, Math.PI / 2, [16, 10, 240, 170]); quad(holoGroup, -1.75, 1.535, 1.78, 0.98, 0.64, -0.5, 0, [256, 0, 640, 256]); quad(null, -52.4, 6.4, -33.36, 4.3, 1.05, 0, 0, [20, 280, 840, 460]);
    var g = makeGeo(p, null, ix); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); var m = new T.Mesh(g, new T.MeshBasicMaterial({ map: mkTex(cv, 0, 0, true), transparent: true, toneMapped: false })); m.renderOrder = -1.5; m.userData.voMerged = 1; scene.add(m);
  }
  function stepShow(t) {
    if (!showFlow) return; var w = showFlow.userData.ways, m = showFlow.userData.m || (showFlow.userData.m = new T.Matrix4()), v = showFlow.userData.v || (showFlow.userData.v = new T.Vector3());
    for (var i = 0; i < 12; i++) { w[i % 4].getPoint((t * (i % 4 % 2 ? 0.28 : 0.5) + (i / 4 | 0) / 3) % 1, v); showFlow.setMatrixAt(i, m.makeTranslation(v.x, v.y, v.z)); } showFlow.instanceMatrix.needsUpdate = true;
  }
  /* In front of the campus: three flags, the assembly point and the staff buses. Text = quads for the picture of the stone sign */
  function flagAt(f, u, v) { return [f[0] + 0.1 + u * 3.3, f[1] + v * 2.0 - u * 0.12, f[2] + Math.sin(u * 5.2 + f[0]) * 0.17 * u]; }
  function buildPlaza(K, sx, sz, texts) {
    var i, j, n = 7, N = '#0e2a54', X = sx - 17.5; K.at(X, GY, sz, 0); K.flat(-5.6, 5.6, -3.4, 3.6, 0.13, '#cbc9c2'); for (i = -2; i <= 2; i++) K.flat(i * 2.2 - 0.04, i * 2.2 + 0.04, -3.4, 3.6, 0.15, '#b3b0a8'); K.box(0, 0.1, 0, 9.4, 0.45, 1.5, '#e6e9ea', null, '#c6cbce');
    [-3.6, 0, 3.6].forEach(function (x, k) {
      K.cone(x, 0.5, 0, 0.11, 0.06, 11.4, 8, '#dfe5ea', '#f4f7f9'); K.blob(x, 12.0, 0, 0.14, 0.14, '#e5c158', '#f3dc8e', 6);
      var f = [x, 9.6, 0], cloth = function (u0, u1, v0, v1, c, d) { var m = Math.max(1, Math.round((u1 - u0) * n)); for (j = 0; j < m; j++) { var a = u0 + (u1 - u0) * j / m, b = u0 + (u1 - u0) * (j + 1) / m, q = function (u, v, s) { var o = flagAt(f, u, v); o[2] += s * d; return o; }; K.quad(q(a, v0, 1), q(b, v0, 1), q(b, v1, 1), q(a, v1, 1), c); K.quad(q(b, v0, -1), q(a, v0, -1), q(a, v1, -1), q(b, v1, -1), c); } };
      if (!k) [[0, 1, '#a51931'], [1, 2, '#f4f5f8'], [2, 4, '#2d2a4a'], [4, 5, '#f4f5f8'], [5, 6, '#a51931']].forEach(function (s) { cloth(0, 1, s[0] / 6, s[1] / 6, s[2], 0.01); });
      else if (k === 1) { cloth(0, 1, 0, 1, N, 0.01); for (j = 0; j < 5; j++) [1, -1].forEach(function (s) { var a = 0.12 + 0.76 * j / 5, b = 0.12 + 0.76 * (j + 1) / 5, P = [[a, 0.28], [b, 0.28], [b, 0.72], [a, 0.72]].map(function (q0) { var o = flagAt(f, q0[0], q0[1]); return [X + o[0], GY + o[1], sz + o[2] + s * 0.04]; }), U = [j / 5, (j + 1) / 5]; if (s < 0) { P = [P[1], P[0], P[3], P[2]]; U = [1 - U[1], 1 - U[0]]; } texts.push([P, U[0], U[1], 0]); }); }
      else { cloth(0, 1, 0, 1, '#f7faf8', 0.01); cloth(0.4, 0.6, 0.18, 0.82, '#1f9d55', 0.03); cloth(0.3, 0.7, 0.4, 0.6, '#1f9d55', 0.035); }
    });
    var ax = sx + 14.6; K.at(ax, GY, sz, 0); K.disc(0, 0.12, 0, 3.6, 2.4, '#6d5a42', '#5f7f3c', 14); [-1.9, 1.9].forEach(function (x) { K.box(x, 0, 0, 0.14, 4.3, 0.14, '#9aa4ab'); }); K.box(0, 1.9, 0, 4.4, 2.5, 0.16, '#168a4b', '#0c4a29'); K.box(0, 1.98, 0, 4.24, 2.34, 0.18, '#168a4b', '#0c4a29');
    [1, -1].forEach(function (s) { var P = [[-2.1, 1.98], [2.1, 1.98], [2.1, 4.3], [-2.1, 4.3]].map(function (q0) { return [ax + q0[0] * s, GY + q0[1], sz + s * 0.13]; }); texts.push([P, 0, 1, 1]); });
    /* Staff buses in a lay-by, west */
    K.at(-69, GY, -8, 0); K.flat(-2.0, 1.9, -20, 17, 0.17, '#3a3e44'); K.flat(1.55, 1.75, -20, 17, 0.2, '#e5c158'); for (i = 0; i < 3; i++) K.flat(-1.8, 1.5, -19.6 + i * 18, -19.4 + i * 18, 0.2, '#ffffff'); K.box(2.2, 0, 0, 0.12, 3.1, 0.12, '#9aa4ab'); K.box(2.2, 2.5, 0, 0.1, 0.8, 0.8, '#1e66b4', '#123c69');
    [-18.4, -0.4].forEach(function (z) { K.at(-69.3, GY + 0.1, z, Math.PI / 2); K.box(0, 0.5, 0, 10.4, 1.15, 2.8, '#f7f9fa'); K.box(0, 1.65, 0, 10.3, 1.35, 2.72, '#1c2a35', '#4a3a22'); K.box(0, 3.0, 0, 10.4, 0.45, 2.8, '#f7f9fa'); [-3.4, -1.1, 1.2, 3.5].forEach(function (x) { K.box(x, 1.65, 0, 0.16, 1.35, 2.8, '#f7f9fa'); }); [1, -1].forEach(function (s) { K.box(0, 0.95, s * 1.38, 10.2, 0.3, 0.08, '#1e66b4'); K.box(5.2, 0.8, s * 0.95, 0.1, 0.22, 0.5, '#eef6ff', '#fff2d6'); K.box(-5.2, 0.8, s * 0.95, 0.1, 0.22, 0.5, '#b3202c', '#ff3b30'); [3.3, -3.1].forEach(function (x) { wheel(K, x, s * 1.28, s, 0.55); }); }); });
  }

  /* ---------- Build Vibrant AAA Anime-Game 3D Architectural Campus ---------- */
  function build3DCampus(canvas) {
    T = W.THREE; if (!T) return false;
    colliders = []; _v3Tmp = new T.Vector3();
    renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' });
    if (renderer.domElement && renderer.domElement.addEventListener) {
      renderer.domElement.addEventListener('webglcontextlost', function (e) {
        if (e && e.preventDefault) e.preventDefault();
        cAF(rafId); rafId = 0;
        var stg = q('#viewVOffice .vo-stage');
        if (stg && !q('.vo-ctx-lost', stg)) {
          var ban = D.createElement('div'); ban.className = 'vo-ctx-lost'; ban.setAttribute('role', 'alert');
          ban.innerHTML = '<b>⚠️ ภาพ 3D หยุดชั่วคราว</b><span>หน่วยประมวลผลกราฟิก (WebGL) รีเซ็ต — กดปิดแล้วเปิดใหม่ หรือรีเฟรชหน้าเว็บหากไม่กลับมา</span><button type="button" class="btn-g" data-vo="ctx-reload">↻ รีเฟรชหน้า</button>';
          var rb = ban.querySelector('[data-vo="ctx-reload"]'); if (rb) rb.addEventListener('click', function () { W.location.reload(); });
          stg.appendChild(ban);
        }
        say('⚠️ ภาพ 3D หยุดชั่วคราว (WebGL context lost)');
      }, false);
      renderer.domElement.addEventListener('webglcontextrestored', function () {
        var ban = q('#viewVOffice .vo-ctx-lost'); if (ban && ban.parentNode) ban.parentNode.removeChild(ban);
        if (scene) { envRt = {}; envId = ''; setEnv(lightCur || lightNums('day')); } /* drawn on the graphics card, so it is lost with it: without it metal turns black */
        if (renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
        if (active && !rafId) { lastTs = 0; rafId = rAF(stepLoop); }
        say('✅ ภาพ 3D กลับมาแล้ว');
      }, false);
    }
    renderer.setPixelRatio(baseRatio() * fit.k);
    renderer.shadowMap.enabled = (perfMode !== 'eco');
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    maxAniso = Math.min(16, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 8);

    scene = new T.Scene(); scene.onBeforeRender = function (a, b, cam) { bonesUp.apply(this, arguments); realNear(cam); }; if (bonePool) { bonePool.tex.dispose(); bonePool = null; }
    scene.fog = new T.Fog('#bae6fd', 130, 370);
    envRt = {}; envId = ''; setEnv(lightNums('day'));

    camera = new T.PerspectiveCamera(42, 16 / 9, 0.25, 480);
    raycaster = new T.Raycaster();
    floorPlane = new T.Plane(new T.Vector3(0, 1, 0), 0);

    indoorLights = []; nightDim = [];
    buildAnimeSkyDome();

    /* Crisp Balanced AAA Anime-Game 3-Point Lighting (rich contrast, deep shadows, vivid colors!) */
    hemiLight = new T.HemisphereLight(0xdbe9fb, 0xa58f76, 0.5); scene.add(hemiLight);
    sunLight = new T.DirectionalLight(0xfff1d0, 1.04);
    sunLight.position.set(48, 76, 44); sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048; sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.left = -68; sunLight.shadow.camera.right = 68;
    sunLight.shadow.camera.top = 48; sunLight.shadow.camera.bottom = -48;
    sunLight.shadow.near = 10; sunLight.shadow.far = 200; sunLight.shadow.bias = -0.00025; sunLight.shadow.normalBias = 0.04;
    scene.add(sunLight);
    fillLight = new T.DirectionalLight(0xb6c8f2, 0.2); fillLight.position.set(-48, 36, -34); scene.add(fillLight);

    /* Pools of light on the floors: they look like lamps after dark and cost next to nothing (a point light is paid on every pixel) */
    [[-30, -18, '#fad089', 40, 27, 0.34], [22, 21, '#bfe3f5', 22, 32, 0.24], [46, 19, '#fbbf24', 17, 29, 0.42]].forEach(function (pl) {
      var c0 = new T.Color(pl[2]), rgb = [c0.r, c0.g, c0.b].map(function (n) { return Math.round(n * 255); }).join(',');
      var m = new T.MeshBasicMaterial({ map: makeGlowDiscTex('rgba(' + rgb + ',0.9)', 'rgba(' + rgb + ',0.4)'), transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }), l = new T.Mesh(new T.PlaneGeometry(pl[3], pl[4]), m);
      m.userData = { top: pl[5] }; l.renderOrder = -1.7; l.rotation.x = -Math.PI / 2; l.position.set(pl[0], 0.3, pl[1]); scene.add(l); indoorLights.push(m);
    });

    /* Sunlit Floating Golden Bokeh Motes */
    var mCount = 65, mPos = new Float32Array(mCount * 3);
    for (var mi = 0; mi < mCount; mi++) { mPos[mi * 3] = (Math.random() - 0.5) * 112; mPos[mi * 3 + 1] = 1.5 + Math.random() * 14; mPos[mi * 3 + 2] = (Math.random() - 0.5) * 68; }
    var mGeo = new T.BufferGeometry(); mGeo.setAttribute('position', new T.BufferAttribute(mPos, 3));
    sunMotes = new T.Points(mGeo, new T.PointsMaterial({ color: '#fff3c4', map: getDotTex(), size: 0.42, transparent: true, opacity: 0.65, depthWrite: false, toneMapped: false }));
    scene.add(sunMotes);

    var bumpTex = makeNoiseBumpTex(40);
    /* Plain warm sand deck */
    var groundTex = makeSoftFloorTex('#cfcac0', 'rgba(110,104,94,0.16)', 11, 7);
    placeRooms(); var more = ROOM_Z2 - 40; sunLight.shadow.camera.bottom = -48 - more; /* a deeper room needs more ground */
    var ground = new T.Mesh(new T.BoxGeometry(128, 1.0, 82 + more), new T.MeshStandardMaterial({ map: groundTex, roughness: 0.6, metalness: 0, envMapIntensity: 0.32 })); backs.push([ground, 6]);
    ground.position.set(0, -0.5, more / 2); ground.receiveShadow = true; scene.add(ground);
    var rim = new T.Mesh(new T.BoxGeometry(129.4, 0.42, 83.4 + more), new T.MeshStandardMaterial({ color: '#8c7a66', roughness: 0.6, metalness: 0.05, envMapIntensity: 0.25 }));
    rim.position.set(0, -0.95, more / 2); scene.add(rim);

    function addBox(w, h, d, col, x, y, z, opts) {
      var o = Object.assign({ color: col, roughness: 0.45, metalness: 0.06, envMapIntensity: 0.28 }, opts || {}), m = new T.Mesh(softBox(w, h, d, o), new T.MeshStandardMaterial(o));
      m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
    }
    function addPlanter(parent, x, z, w, d) {
      addContactAO(parent, x, 0.22, z, w + 1.2, d + 1.2, 0.55);
      parent.add(addBox(w, 0.85, d, linHex('#d5d3cc'), x, 0.52, z, { roughness: 0.5 }));
      parent.add(addBox(w - 0.22, 0.14, d - 0.22, linHex('#4a3524'), x, 0.92, z));
      var n = Math.max(2, Math.round(w * 0.95));
      for (var i = 0; i < n; i++) {
        var bx = x - w / 2 + (w / (n + 1)) * (i + 1);
        parent.add(leaves([[bx, 1.32, z, 0.6 + (i % 2) * 0.14, 0.52 + (i % 3) * 0.12, ['#6b9443', '#7ea04d', '#8bab58'][i % 3]]]));
      }
    }

    var archGlass = new T.MeshStandardMaterial({ color: '#cdeaf4', transparent: true, opacity: 0.2, roughness: 0.08, metalness: 0.15, envMapIntensity: 0.9 });
    var chromeMat = new T.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.82, roughness: 0.18, envMapIntensity: 0.9 });
    var frameDark = new T.MeshStandardMaterial({ color: linHex('#2f3a4a'), metalness: 0.2, roughness: 0.45, envMapIntensity: 0.35 }), frameSteel = new T.MeshStandardMaterial({ color: linHex('#c2c0ba'), metalness: 0.3, roughness: 0.36, envMapIntensity: 0.4 }), baseWhite = linHex('#e9e7e1'); /* dark aluminium; stainless steel for the clean room */

    /* Sleek Architectural Glass Partition with Wide Walk-Through Open Portal (zero awkward detours!) */
    function buildPortalWall(parent, cx, cz, totalLen, h, rotY, openW, accentCol, baseH, noTop) {
      var wg = new T.Group(), frameM = noTop === 2 ? frameSteel : frameDark, side0 = Math.abs(rotY || 0) > 0.5; if (noTop === 2) noTop = false; wg.position.set(cx, 0.22, cz); wg.rotation.y = rotY || 0; parent.add(wg);
      var segLen = Math.max(1.0, (totalLen - openW) / 2);
      var bH = baseH || 1.05, gH = Math.max(1.2, h - bH - 0.24);
      [-1, 1].forEach(function (side) {
        var sx = side * (openW / 2 + segLen / 2);
        var kick = new T.Mesh(new T.BoxGeometry(segLen, bH, 0.26), new T.MeshStandardMaterial({ color: baseWhite, roughness: 0.5, envMapIntensity: 0.25 }));
        kick.position.set(sx, bH / 2, 0); kick.castShadow = true; kick.receiveShadow = true; wg.add(kick);
        var gls = new T.Mesh(new T.BoxGeometry(segLen, gH, 0.12), archGlass);
        gls.position.set(sx, bH + gH / 2, 0); wg.add(gls);
        var topB = new T.Mesh(new T.BoxGeometry(segLen + 0.16, 0.22, 0.28), frameM);
        topB.position.set(sx, h - 0.11, 0); wg.add(topB);
        var pillar = new T.Mesh(new T.BoxGeometry(0.32, h + 0.15, 0.36), frameM);
        pillar.position.set(side * (openW / 2), h / 2, 0); pillar.castShadow = true; wg.add(pillar);
        var endP = new T.Mesh(new T.BoxGeometry(0.28, h, 0.32), frameM);
        endP.position.set(side * (totalLen / 2), h / 2, 0); wg.add(endP);
        addWallAO(parent, side0 ? cx : cx + sx, 0.236, side0 ? cz + sx : cz, segLen + 0.4, 1.5, side0, 0.62);
        /* Register exact AABB collider for solid wall wing (leaving openW doorway 100% open!) */
        if (Math.abs(rotY || 0) > 0.5) addCollider(cx - 0.35, cx + 0.35, cz + sx - segLen / 2, cz + sx + segLen / 2);
        else addCollider(cx + sx - segLen / 2, cx + sx + segLen / 2, cz - 0.35, cz + 0.35);
      });
      var hl = totalLen / 2 + 0.2, rv = Math.abs(rotY || 0) > 0.5; /* top rail */
      if (noTop) { [-1, 1].forEach(function (sd) { var mx = cx + sd * (openW / 2 + segLen / 2); OCC.push({ x1: mx - segLen / 2 - 0.2, x2: mx + segLen / 2 + 0.2, z1: cz - 0.25, z2: cz + 0.25, y0: h - 0.1, h: h + 0.6 }); }); return wg; } /* straight walls only */
      OCC.push({ x1: cx - (rv ? 0.25 : hl), x2: cx + (rv ? 0.25 : hl), z1: cz - (rv ? hl : 0.25), z2: cz + (rv ? hl : 0.25), y0: h - 0.1, h: h + 0.6 });
      /* Glowing Modern Architectural Portal Arch Header over the wide doorway */
      var lintel = new T.Mesh(new T.BoxGeometry(openW + 0.5, 0.3, 0.42), frameM);
      lintel.position.set(0, h + 0.12, 0); lintel.castShadow = true; wg.add(lintel);
      var led = new T.Mesh(new T.BoxGeometry(openW - 0.2, 0.1, 0.46), new T.MeshBasicMaterial({ color: accentCol || '#38bdf8', toneMapped: false }));
      led.position.set(0, h - 0.04, 0); wg.add(led);
      return wg;
    }

    /* Central Campus Architectural Promenade Walkway (connects all 5 zones seamlessly!) */
    var promGroup = new T.Group(); scene.add(promGroup);
    promGroup.add(addBox(112, 0.08, 5.4, linHex('#b9b4aa'), 0, 0.04, 1.0, { roughness: 0.42, envMapIntensity: 0.4 }));
    promGroup.add(addBox(110, 0.06, 0.14, '#fff4dc', 0, 0.09, -1.55, { emissive: '#e8d5ac', emissiveIntensity: 0.35 }));
    promGroup.add(addBox(110, 0.06, 0.14, '#fff4dc', 0, 0.09, 3.55, { emissive: '#e8d5ac', emissiveIntensity: 0.35 }));
    /* Cross-walk aisle between Office & Meeting Center */
    promGroup.add(addBox(5.4, 0.08, 34, linHex('#b9b4aa'), -2.0, 0.04, -18, { roughness: 0.42, envMapIntensity: 0.4 }));

    /* ===== ZONE 1: ANIME ARCHITECTURAL QE ELECTRONICS OFFICE ===== */
    var offGroup = new T.Group(); scene.add(offGroup);
    addContactAO(offGroup, -30, 0.02, -18, 53, 35, 0.52);
    var woodFloorTex = makeHerringboneWoodTex();
    var offFloor = new T.Mesh(new T.BoxGeometry(50, 0.22, 32), new T.MeshStandardMaterial({ map: woodFloorTex, roughness: 0.45, metalness: 0, envMapIntensity: 0.42 })); backs.push([offFloor, 5]); realOld = {}; realSeats = { desk: [], hall: [] }; realFloor = { wood: [[offFloor, 10, 6.4]], epoxy: [] };
    offFloor.position.set(-30, 0.11, -18); offFloor.receiveShadow = true; offGroup.add(offFloor);
    /* Crisp Front Glass Partition with a wide open front (no beam: the big screen is behind it) + East Partition with WIDE 10m Portal to Meeting Rooms! */
    buildPortalWall(offGroup, -30, -2.05, 50, 4.6, 0, 23, '#ffe2b0', 0.95, true);
    buildPortalWall(offGroup, -5.05, -18, 31.6, 4.6, Math.PI / 2, 10.5, '#ffe2b0', 0.95);
    /* Subtle Low Acoustic Wood-Slat Desk Bay Dividers (between single-row desks!) */
    [-39.6, -28.4, -17.6].forEach(function (dx) {
      offGroup.add(addBox(0.18, 1.55, 3.6, linHex('#c49258'), dx, 1.0, -22.2, { roughness: 0.5 }));
      var gTop = new T.Mesh(new T.BoxGeometry(0.1, 0.72, 3.5), archGlass); gTop.position.set(dx, 2.12, -22.2); offGroup.add(gTop);
    });
    offGroup.add(addBox(50, 8.6, 0.55, baseWhite, -30, 4.3, -33.8, { roughness: 0.6 }));
    offGroup.add(addBox(5.0, 7.7, 0.1, linHex('#0e2a54'), -52.4, 4.4, -33.46, { roughness: 0.5 })); offGroup.add(addBox(50, 0.34, 0.16, linHex('#f1eee7'), -30, 0.4, -33.44, { roughness: 0.5 })); offGroup.add(addBox(50.2, 0.2, 0.34, linHex('#f1eee7'), -30, 8.36, -33.42, { roughness: 0.5 })); /* skirting and cornice */
    addWallAO(offGroup, -30, 0.236, -33.1, 50, 2.2, false, 0.7); addWallAO(offGroup, -54.7, 0.236, -18, 32, 1.6, true, 0.6);
    addCollider(-55.2, -4.8, -34.4, -33.2, 8.8);
    addCollider(-55.5, -54.4, -34.0, -2.0);
    addCollider(HOLO_POS.x - 2.4, HOLO_POS.x + 2.4, HOLO_POS.z - 2.4, HOLO_POS.z + 2.4);
    addCollider(-43.0, -38.0, -9.8, -7.8);
    addCollider(ASK.x - 2.8, ASK.x + 2.8, ASK.z - 1.1, ASK.z + 1.1, 1.4); addCollider(ASK.tv - 0.45, ASK.tv + 0.45, ASK.z - 1.9, ASK.z + 1.9, 3.6);
    var slatWall = new T.Mesh(new T.PlaneGeometry(44.7, 7.6), new T.MeshStandardMaterial({ map: makeWoodSlatsTex(), roughness: 0.55, envMapIntensity: 0.24 }));
    slatWall.position.set(-27.45, 4.4, -33.48); offGroup.add(slatWall);
    offGroup.add(addBox(49.6, 0.09, 0.1, '#ffe7bd', -30, 8.2, -33.3, { emissive: '#ffc978', emissiveIntensity: 1.1, userData: { night: 1 } }));
    var sideW1 = new T.Mesh(new T.BoxGeometry(0.2, 8.2, 31.6), archGlass); sideW1.position.set(-54.9, 4.1, -18); offGroup.add(sideW1);
    for (var mIdx = 0; mIdx < 6; mIdx++) { var mul = new T.Mesh(new T.BoxGeometry(0.24, 8.4, 0.24), chromeMat); mul.position.set(-54.9, 4.2, -33 + mIdx * 6.0); offGroup.add(mul); }
    addPlanter(offGroup, -50.5, -32.2, 5.8, 1.4); addPlanter(offGroup, -9.5, -32.2, 5.8, 1.4);
    addPlanter(offGroup, -49.5, -3.5, 4.8, 1.2); addPlanter(offGroup, -10.5, -3.5, 4.8, 1.2);

    /* GIANT SHARED TEAM WALL TV */
    offGroup.add(addBox(21.2, 7.75, 0.42, '#0f172a', TV_POS.x, TV_POS.y, TV_POS.z, { metalness: 0.4, roughness: 0.3, vr: 0.32 }));
    offGroup.add(addBox(21.4, 0.14, 0.48, '#38bdf8', TV_POS.x, TV_POS.y - 3.95, TV_POS.z, { emissive: '#0ea5e9', emissiveIntensity: 0.8 }));
    var tvCv = D.createElement('canvas'); tvCv.width = 2560; tvCv.height = 896;
    wallTvCtx = tvCv.getContext('2d'); wallTvTex = mkTex(tvCv, 0, 0, true);
    wallTvMesh = new T.Mesh(new T.PlaneGeometry(20.4, 7.14), new T.MeshBasicMaterial({ map: wallTvTex, toneMapped: false }));
    wallTvMesh.position.set(TV_POS.x, TV_POS.y, TV_POS.z + 0.24); wallTvMesh.userData = { voKind: 'tv' };
    offGroup.add(wallTvMesh); interactables.push(wallTvMesh);

    /* 3D STICKY NOTES CORKBOARD WALL (East of Wall TV — Live Synced Team Notes!) */
    offGroup.add(addBox(6.8, 4.4, 0.22, '#9a6b45', NOTES_POS.x, NOTES_POS.y, NOTES_POS.z, { roughness: 0.6, vr: 0.24 }));
    var sbCv = D.createElement('canvas'); sbCv.width = 768; sbCv.height = 512;
    stickyBoardCtx = sbCv.getContext('2d'); stickyBoardTex = mkTex(sbCv, 0, 0, true);
    stickyBoardMesh = new T.Mesh(new T.PlaneGeometry(6.3, 3.95), new T.MeshBasicMaterial({ map: stickyBoardTex, toneMapped: false }));
    stickyBoardMesh.position.set(NOTES_POS.x, NOTES_POS.y, NOTES_POS.z + 0.14);
    stickyBoardMesh.userData = { voKind: 'notes' };
    offGroup.add(stickyBoardMesh); interactables.push(stickyBoardMesh);
    var nLbl = makeSignSprite('📝 บอร์ดโน้ตทีม (คลิกแปะ)', 'rgba(120,53,15,0.92)', '#fef3c7', '#f59e0b', 420, 64, 5.4);
    tapSign(nLbl, 'notes');
    nLbl.position.set(NOTES_POS.x, NOTES_POS.y + 2.8, NOTES_POS.z + 0.2); offGroup.add(nLbl);

    /* 3D ZERO-DELAY & WORLD-CLASS OEE TROPHY SHOWCASE (West of Wall TV!) */
    var trG = new T.Group(); trG.position.set(TROPHY_POS.x, TROPHY_POS.y, TROPHY_POS.z); offGroup.add(trG);
    addCollider(TROPHY_POS.x - 1.9, TROPHY_POS.x + 1.9, TROPHY_POS.z - 0.9, TROPHY_POS.z + 0.9);
    var trCab = addBox(3.4, 1.45, 1.25, '#1e293b', 0, 0.72, 0, { roughness: 0.35, metalness: 0.25 }); trCab.userData = { voKind: 'trophy' }; trG.add(trCab);
    trG.add(addBox(3.52, 0.1, 1.34, '#f59e0b', 0, 1.48, 0, { metalness: 0.6, roughness: 0.25, emissive: '#b45309', emissiveIntensity: 0.35 }));
    var trGlass = new T.Mesh(new T.BoxGeometry(3.2, 1.85, 1.08), archGlass); trGlass.position.set(0, 2.46, 0); trGlass.userData = { voKind: 'trophy' }; trG.add(trGlass);
    trG.add(addBox(3.32, 0.12, 1.18, '#0f172a', 0, 3.42, 0));
    function buildCup(cx, cupCol) {
      var cg = new T.Group(); cg.position.set(cx, 1.54, 0); trG.add(cg);
      var cMat = new T.MeshStandardMaterial({ color: cupCol, metalness: 0.78, roughness: 0.18, emissive: cupCol, emissiveIntensity: 0.32 });
      cg.add(addBox(0.54, 0.16, 0.54, '#0f172a', 0, 0.08, 0));
      var stem = new T.Mesh(new T.CylinderGeometry(0.08, 0.14, 0.42, 12), cMat); stem.position.y = 0.36; cg.add(stem);
      var bowl = new T.Mesh(new T.CylinderGeometry(0.32, 0.16, 0.54, 16), cMat); bowl.position.y = 0.82; cg.add(bowl);
      var halo = new T.Mesh(new T.OctahedronGeometry(0.16, 0), new T.MeshBasicMaterial({ color: '#fde047', toneMapped: false })); halo.position.y = 1.32; cg.add(halo);
      return { group: cg, mat: cMat, halo: halo };
    }
    var cup1 = buildCup(-0.78, '#facc15'), cup2 = buildCup(0.78, '#10b981');
    trophyMeshes = { delayCup: cup1, oeeCup: cup2 };
    var tLbl = makeSignSprite('🏆 รางวัลทีม QE · คลิกฉลอง', 'rgba(15,23,42,0.92)', '#fde047', '#f59e0b', 430, 64, 5.2);
    tapSign(tLbl, 'trophy');
    tLbl.position.set(0, 4.15, 0.2); trG.add(tLbl);
    interactables.push(trCab, trGlass);

    var s1 = makeSignSprite('💻 QE Electronics Office · โซนโต๊ะทำงานทีม QE', 'rgba(15,23,42,0.92)', '#ffffff', '#6366f1', 780, 88, 15.8);
    s1.position.set(-30, 10.4, -30.4); offGroup.add(s1);

    /* Luminous Hologram Hub + Soft Radial Bloom Halo + Plush Slate-Indigo Lounge Rug & Sofas */
    var rug = new T.Mesh(new T.CylinderGeometry(8.5, 8.5, 0.06, 40), new T.MeshStandardMaterial({ color: linHex('#a9a49a'), roughness: 0.92, envMapIntensity: 0.15 }));
    rug.position.set(-29, 0.24, -9.5); rug.receiveShadow = rug.castShadow = true; rug.userData.swap = 'cloth'; offGroup.add(rug);

    buildShowcase(addBox);

    buildAsakai(offGroup, addBox, addContactAO);
    [[-40.5, -8.8, 0.36]].forEach(function (sf, si) {
      var sg = new T.Group(); sg.position.set(sf[0], 0.22, sf[1]); sg.rotation.y = sf[2]; offGroup.add(sg);
      addContactAO(sg, 0, 0.02, 0, 5.6, 2.4, 0.6);
      var sSeat = addBox(4.8, 0.56, 1.62, linHex('#c9c0b2'), 0, 0.36, 0, { roughness: 0.85 }); sg.add(sSeat);
      sg.add(addBox(4.8, 0.96, 0.38, linHex('#b8ae9f'), 0, 0.86, 0.65, { roughness: 0.85, rr: 0.16 }));
      sg.add(addBox(0.36, 0.78, 1.62, linHex('#b8ae9f'), -2.25, 0.62, 0, { roughness: 0.85, rr: 0.16 })); sg.add(addBox(0.36, 0.78, 1.62, linHex('#b8ae9f'), 2.25, 0.62, 0, { roughness: 0.85, rr: 0.16 }));
      var p1 = addBox(0.65, 0.55, 0.25, si === 0 ? '#6366f1' : '#0ea5e9', -1.5, 0.88, 0.35); p1.rotation.z = 0.14; sg.add(p1);
      var p2 = addBox(0.65, 0.55, 0.25, '#f4e6cb', 1.5, 0.88, 0.35); p2.rotation.z = -0.14; sg.add(p2);
      registerSeat(sSeat, { x: sf[0], z: sf[1], yaw: sf[2] + Math.PI, label: '🛋️ โซฟาเลานจ์ Office' });
      var cTbl = addBox(2.3, 0.08, 1.15, '#7dd3fc', 0, 0.62, -1.75, { transparent: true, opacity: 0.55, roughness: 0.08, envMapIntensity: 0.9 }); sg.add(cTbl);
      sg.add(addBox(1.8, 0.56, 0.75, '#8b5229', 0, 0.3, -1.75));
    });

    /* ===== ZONE 2: 15 LUXURY GLASS MEETING ROOMS ===== */
    var mtgGroup = new T.Group(); scene.add(mtgGroup);
    addContactAO(mtgGroup, 28, 0.02, -18, 56, 35, 0.48);
    var mtgFloor = new T.Mesh(new T.BoxGeometry(54, 0.22, 32), new T.MeshStandardMaterial({ map: makeSoftFloorTex('#c9b496', 'rgba(96,72,46,0.22)', 9, 5), roughness: 0.5, envMapIntensity: 0.38 })); backs.push([mtgFloor, 5]);
    mtgFloor.position.set(28, 0.11, -18); mtgFloor.receiveShadow = true; mtgGroup.add(mtgFloor);
    /* Meeting Wing Glass Entry Partitions with Wide Portals (West from Office + Front South Promenade!) */
    buildPortalWall(mtgGroup, 1.05, -18, 31.6, 4.5, Math.PI / 2, 11.0, '#ffe2b0', 0.9);
    buildPortalWall(mtgGroup, 28, -2.05, 54, 4.5, 0, 18.0, '#ffe2b0', 0.9);
    var s2 = makeSignSprite('🛋️ Co-working Space + 🗓️ ห้องประชุม', 'rgba(49,46,129,0.92)', '#ffffff', '#a78bfa', 760, 88, 15.8);
    s2.position.set(28, 9.4, -30.4); mtgGroup.add(s2);
    /* The board of all 16 rooms, hour by hour */
    [-5.35, 5.35].forEach(function (px) { mtgGroup.add(addBox(0.34, 6.1, 0.4, linHex('#334155'), MBOARD.x + px, 3.25, MBOARD.z, { roughness: 0.6 })); });
    mtgGroup.add(addBox(10.6, 5.5, 0.26, '#1e1b4b', MBOARD.x, MBOARD.y + 0.35, MBOARD.z, { metalness: 0.2, vr: 0.2 }));
    addCollider(MBOARD.x - 5.6, MBOARD.x + 5.6, MBOARD.z - 0.3, MBOARD.z + 0.3, 6.2);
    var mbCv = D.createElement('canvas'); mbCv.width = 1600; mbCv.height = 800; mtgBoardCtx = mbCv.getContext('2d'); mtgBoardTex = mkTex(mbCv, 0, 0, true); mtgBoardKey = '';
    var mbM = new T.Mesh(new T.PlaneGeometry(10.2, 5.1), new T.MeshBasicMaterial({ map: mtgBoardTex, toneMapped: false })); mbM.position.set(MBOARD.x, MBOARD.y + 0.35, MBOARD.z + 0.16); mbM.userData = { voKind: 'mtg-board' }; mtgGroup.add(mbM); interactables.push(mbM);

    var frostedBandMat = new T.MeshStandardMaterial({ color: '#e0e7ff', transparent: true, opacity: 0.42, roughness: 0.42, envMapIntensity: 0.5 });
    HALLS.forEach(function (r) { /* r = the hall; the room it stands for changes during the day */
      r.seats = []; r.hits = [];
      var rg = new T.Group(); rg.position.set(r.cx, 0.22, r.cz); mtgGroup.add(rg);
      var hw = r.w / 2, hd = r.d / 2, wh = 4.3;
      OCC.push({ x1: r.cx - hw, x2: r.cx + hw, z1: r.cz - hd - 0.15, z2: r.cz - hd + 0.2, h: 4.6 }); /* back wall with the screen */
      rg.add(addBox(r.w, wh, 0.22, linHex('#e6e0d5'), 0, wh / 2, -hd, { roughness: 0.6 })); var rgC = addBox(r.w - 0.3, 0.03, r.d - 0.4, linHex('#8d9299'), 0, 0.016, 0, { roughness: 0.95, envMapIntensity: 0.1 }); rgC.userData.swap = 'cloth'; rg.add(rgC); addWallAO(rg, 0, 0.04, -hd + 0.4, r.w - 0.3, 1.5, false, 0.6);
      var gL = new T.Mesh(new T.BoxGeometry(0.12, wh, r.d), archGlass); gL.position.set(-hw, wh / 2, 0); rg.add(gL);
      var gR = new T.Mesh(new T.BoxGeometry(0.12, wh, r.d), archGlass); gR.position.set(hw, wh / 2, 0); rg.add(gR);
      var fbL = new T.Mesh(new T.BoxGeometry(0.14, 0.75, r.d - 0.3), frostedBandMat); fbL.position.set(-hw, 1.7, 0); rg.add(fbL);
      var fbR = new T.Mesh(new T.BoxGeometry(0.14, 0.75, r.d - 0.3), frostedBandMat); fbR.position.set(hw, 1.7, 0); rg.add(fbR);
      rg.add(addBox(r.w, 0.22, 0.22, linHex('#334155'), 0, wh, hd, { roughness: 0.4 }));
      var pPot = new T.Mesh(new T.CylinderGeometry(0.32, 0.24, 0.58, 12), new T.MeshStandardMaterial({ color: linHex('#d5d3cc'), roughness: 0.5, envMapIntensity: 0.25 })); pPot.position.set(-hw + 0.75, 0.29, -hd + 0.75); rg.add(pPot);
      rg.add(leaves([[-hw + 0.75, 0.95, -hd + 0.75, 0.5, 0.48, '#7ea04d'], [-hw + 0.95, 1.4, -hd + 0.85, 0.34, 0.36, '#8bab58']]));

      var tw = 6.8, td = 2.2;
      addContactAO(rg, 0, 0.02, 0.2, tw + 1.6, td + 2.2, 0.48);
      var tbl = addBox(tw, 0.14, td, linHex('#c49258'), 0, 1.05, 0.2, { roughness: 0.35 });
      tbl.userData = { voKind: 'hall', voRef: r }; rg.add(tbl); interactables.push(tbl);
      rg.add(addBox(tw * 0.65, 0.95, 0.32, '#475569', 0, 0.5, 0.2, { metalness: 0.45 }));
      var chairN = 4;
      for (var ci = 0; ci < chairN; ci++) {
        var cx = -tw / 2 + (tw / (chairN + 1)) * (ci + 1);
        [[-1.48, 0], [1.88, Math.PI]].forEach(function (sd) {
          var st0 = { x: r.cx + cx, z: r.cz + sd[0], yaw: sd[1], roomId: r.room ? r.room.id : '', label: '🪑 เก้าอี้ ' + (r.room ? r.room.short : 'ห้องว่าง') }; r.seats.push(st0);
          buildSwivelChair(rg, cx, sd[0], Math.PI - sd[1], '#475569', false, st0, r.i === 0 ? 'hall' : '');
        });
      }
      var pCv = D.createElement('canvas'); pCv.width = 448; pCv.height = 224;
      var pCtx = pCv.getContext('2d'), pTex = mkTex(pCv, 0, 0, true);
      var pScr = new T.Mesh(new T.PlaneGeometry(Math.min(4.8, r.w * 0.66), 2.2), new T.MeshBasicMaterial({ map: pTex, toneMapped: false }));
      pScr.position.set(0, 2.55, -hd + 0.16); pScr.userData = { voKind: 'hall', voRef: r }; rg.add(pScr); interactables.push(pScr);

      var bMat = new T.MeshBasicMaterial({ color: '#22c55e', toneMapped: false });
      var bSph = new T.Mesh(new T.SphereGeometry(0.32, 14, 14), bMat); bSph.position.set(hw - 0.6, wh + 0.4, hd); rg.add(bSph);
      var lCv0 = D.createElement('canvas'); lCv0.width = 768; lCv0.height = 176;
      var lTx0 = mkTex(lCv0, 0, 0, true), lbl = new T.Mesh(new T.PlaneGeometry(6.2, 1.42), new T.MeshBasicMaterial({ map: lTx0, toneMapped: false })), lblB = new T.Mesh(lbl.geometry, lbl.material);
      lbl.position.set(0, wh + 0.86, hd + 0.02); lblB.position.set(0, wh + 0.86, hd - 0.02); lblB.rotation.y = Math.PI; rg.add(lbl, lblB);
      [lbl, lblB].forEach(function (m0) { m0.userData = { voKind: 'hall', voRef: r }; interactables.push(m0); });
      roomMeshes['h' + r.i] = { hall: r, screenCtx: pCtx, screenTex: pTex, beaconMat: bMat, lblCtx: lCv0.getContext('2d'), lblTex: lTx0, lastHash: '' };
    });

    buildLounge(mtgGroup, { box: addBox, ao: addContactAO });
    /* ===== ZONE 3: SMART-FACTORY GEMBA · 24 ABS LINES + %OEE/%NG BOARD ===== */
    buildLineData();
    var gemGroup = new T.Group(); scene.add(gemGroup);
    var gemD = ROOM_Z2 - 4, gemC = (4 + ROOM_Z2) / 2, gemE = ROOM_Z2 - 0.1; addContactAO(gemGroup, -10.5, 0.02, gemC, 92, gemD + 3, 0.48);
    /* glass without a door, from one point to another along x or z */
    var glassRun = function (parent, x1, z1, x2, z2, h, baseH) {
      var al = x1 === x2, L = al ? z2 - z1 : x2 - x1, cx0 = (x1 + x2) / 2, cz0 = (z1 + z2) / 2, sz = function (a, b, t) { return al ? [t, b, a] : [a, b, t]; };
      var put = function (a, hh, t, y, mat, sh) { var s = sz(a, hh, t), m = new T.Mesh(new T.BoxGeometry(s[0], s[1], s[2]), mat); m.position.set(cx0, 0.22 + y, cz0); m.castShadow = !!sh; parent.add(m); };
      put(L, baseH, 0.26, baseH / 2, new T.MeshStandardMaterial({ color: baseWhite, roughness: 0.5, envMapIntensity: 0.25 }), true); put(L, h - baseH - 0.24, 0.12, baseH + (h - baseH - 0.24) / 2, archGlass); put(L + 0.16, 0.22, 0.28, h - 0.11, frameSteel);
      for (var i = 0, n = Math.max(1, Math.round(L / 7)); i <= n; i++) { var p = new T.Mesh(new T.BoxGeometry(0.24, h, 0.24), frameSteel); p.position.set(al ? x1 : x1 + L * i / n, 0.22 + h / 2, al ? z1 + L * i / n : z1); parent.add(p); }
      addWallAO(parent, cx0, 0.236, cz0, L + 0.4, 1.5, al, 0.62);
      addCollider(x1 - (al ? 0.35 : 0), x2 + (al ? 0.35 : 0), z1 - (al ? 0 : 0.35), z2 + (al ? 0 : 0.35));
      OCC.push({ x1: x1 - 0.25, x2: x2 + 0.25, z1: z1 - 0.25, z2: z2 + 0.25, y0: h - 0.1, h: h + 0.6 });
    };
    var gemTex = makeSoftFloorTex('#a9aaa8', 'rgba(60,68,74,0.30)', 6, 3);
    var gemFloor = new T.Mesh(new T.BoxGeometry(89, 0.22, gemD), new T.MeshStandardMaterial({ map: gemTex, roughness: 0.22, metalness: 0.08, envMapIntensity: 0.58 })); backs.push([gemFloor, 5]); realFloor.epoxy.push(gemFloor);
    gemFloor.position.set(-10.5, 0.11, gemC); gemFloor.receiveShadow = true; gemGroup.add(gemFloor);
    /* The front wall: glass, the air shower, glass; the big screen */
    var bL = OEE_POS.x - OEE_BW / 2 - 0.4, bR = OEE_POS.x + OEE_BW / 2 + 0.4, gL0 = GATE_X - GATE_W / 2, gR0 = GATE_X + GATE_W / 2;
    glassRun(gemGroup, -55, 4.1, bL, 4.1, 4.4, 1.1); if (gL0 - 1.2 > bR + 0.5) glassRun(gemGroup, bR, 4.1, gL0 - 1.2, 4.1, 4.4, 1.1);
    buildPortalWall(gemGroup, GATE_X, 4.1, GATE_W + 2.4, 4.4, 0, GATE_W, '#22c55e', 1.1, 2);
    if (EXIT_X == null) glassRun(gemGroup, gR0 + 1.2, 4.1, 33.95, 4.1, 4.4, 1.1);
    else { /* the way out, beside the air shower */
      var fg0 = FLOOR_ROW.areas.filter(function (q0) { return q0.k === 'fg'; })[0]; /* the outer wall; open where Shipping takes the boxes */
      if (fg0) { glassRun(gemGroup, -54.95, fg0.z + fg0.d / 2, -54.95, gemE, 4.4, 1.1); addCollider(-55.2, -54.7, 4, fg0.z + fg0.d / 2); } else glassRun(gemGroup, -54.95, 4.1, -54.95, gemE, 4.4, 1.1);
      if (EXIT_X - EXIT_W / 2 - 1 - gR0 - 1.2 > 0.1) glassRun(gemGroup, gR0 + 1.2, 4.1, EXIT_X - EXIT_W / 2 - 1, 4.1, 4.4, 1.1);
      buildPortalWall(gemGroup, EXIT_X, 4.1, EXIT_W + 2, 4.4, 0, EXIT_W, '#f59e0b', 1.1, 2); glassRun(gemGroup, EXIT_X + EXIT_W / 2 + 1, 4.1, 33.95, 4.1, 4.4, 1.1);
      [[3.85, Math.PI], [4.35, 0]].forEach(function (p0) { var ps = paperSign(p0[1] ? 'ทางออก' : 'ทางออก · EXIT', 2.7, 0.46, p0[1] ? '#b45309' : '#15803d', '#ffffff'); ps.position.set(EXIT_X, 3.9, p0[0]); ps.rotation.y = p0[1]; gemGroup.add(ps); });
      var ar0 = newPen(); [[EXIT_X, 6.6, 180, '#22c55e'], [GATE_X, 2.6, 0, '#38bdf8']].forEach(function (a0) { var sg = a0[2] ? -1 : 1; paint(ar0, 'box', a0[3], [a0[0], 0.25, a0[1]], 0, [0.34, 0.02, 1.0]); [-1, 1].forEach(function (d) { paint(ar0, 'box', a0[3], [a0[0] + d * 0.24, 0.25, a0[1] + sg * 0.42], [0, -d * sg * 45, 0], [0.3, 0.02, 0.86]); }); }); penMesh(ar0, gemGroup, false);
    }
    glassRun(gemGroup, 33.95, 4.1, 33.95, WAY_Z - 2.5, 4.4, 1.1); glassRun(gemGroup, 33.95, WAY_Z + 2.5, 33.95, gemE, 4.4, 1.1); /* the gap: way to the canteen */
    buildPortalWall(gemGroup, PART_X, DOOR_Z, ROOM_Z2 - 0.2 - QC_Z, 4.4, Math.PI / 2, DOOR_W, '#22d3ee', 1.1, 2); /* the QC room */
    if (QC_Z > 6) glassRun(gemGroup, PART_X, QC_Z, 33.95, QC_Z, 4.4, 1.1);
    gemGroup.add(addBox(89, 0.05, 0.22, linHex('#e5c158'), -10.5, 0.25, 4.45, { roughness: 0.5 }));
    gemGroup.add(addBox(89, 0.05, 0.22, linHex('#e5c158'), -10.5, 0.25, gemE, { roughness: 0.5 }));
    /* Air shower: everybody gets the coverall, cap and hood here */
    [gL0, gR0].forEach(function (px, i) {
      var sg = i ? -1 : 1; gemGroup.add(addBox(0.34, 3.5, 3.0, linHex('#c8d0d6'), px, 1.97, 5.75, { roughness: 0.3, metalness: 0.5, envMapIntensity: 0.6 })); gemGroup.add(addBox(0.36, 0.12, 3.02, '#bfe6ff', px, 3.3, 5.75, { emissive: '#7cc8ff', emissiveIntensity: 0.7 }));
      for (var ny = 0; ny < 3; ny++) for (var nzl = 0; nzl < 3; nzl++) { var nz1 = new T.Mesh(new T.CylinderGeometry(0.11, 0.11, 0.06, 12), new T.MeshStandardMaterial({ color: '#64748b', metalness: 0.5, roughness: 0.3 })); nz1.rotation.z = Math.PI / 2; nz1.position.set(px + sg * 0.19, 1.1 + ny * 0.8, 4.85 + nzl * 0.9); gemGroup.add(nz1); }
      addCollider(px - 0.25, px + 0.25, 4.2, 7.25);
    });
    gemGroup.add(addBox(GATE_W + 0.34, 0.3, 0.5, linHex('#c8d0d6'), GATE_X, 3.86, 7.0, { roughness: 0.3, metalness: 0.5, envMapIntensity: 0.6 })); gemGroup.add(addBox(GATE_W - 0.3, 0.03, 2.9, '#bae6fd', GATE_X, 0.235, 5.7, { roughness: 0.5 }));
    [[3.85, Math.PI], [7.27, 0]].forEach(function (p0) { var ps = paperSign('AIR SHOWER', 3.6, 0.5, '#0369a1', '#ffffff'); ps.position.set(GATE_X, p0[1] ? 4.9 : 3.86, p0[0]); ps.rotation.y = p0[1]; gemGroup.add(ps); });

    /* The big screen: %OEE / %NG of all lines and Initial Control */
    gemGroup.add(addBox(OEE_BW + 0.8, OEE_BH + 0.7, 0.42, '#0f172a', OEE_POS.x, OEE_POS.y, OEE_POS.z, { metalness: 0.4, vr: 0.32 }));
    gemGroup.add(addBox(OEE_BW + 0.8, 0.9, 0.5, baseWhite, OEE_POS.x, 0.55, OEE_POS.z, { roughness: 0.5 }));
    addCollider(OEE_POS.x - OEE_BW / 2 - 0.5, OEE_POS.x + OEE_BW / 2 + 0.5, OEE_POS.z - 0.4, OEE_POS.z + 0.4, OEE_POS.y + OEE_BH / 2 + 0.4);
    var oCv = D.createElement('canvas'); oCv.width = OEE_W * OEE_K; oCv.height = OEE_H * OEE_K;
    oeeBoardCtx = oCv.getContext('2d'); oeeBoardTex = mkTex(oCv, 0, 0, true);
    [-1, 1].forEach(function (sd) { /* the same picture on both sides */
      var bm = new T.Mesh(new T.PlaneGeometry(OEE_BW, OEE_BH), new T.MeshBasicMaterial({ map: oeeBoardTex, toneMapped: false })); bm.position.set(OEE_POS.x, OEE_POS.y, OEE_POS.z + sd * 0.24); if (sd < 0) { bm.rotation.y = Math.PI; oeeBoardMesh = bm; }
      bm.userData = { voKind: 'oee-board' }; gemGroup.add(bm); interactables.push(bm);
    });

    var s3 = makeSignSprite('🏭 Gemba · ' + LINES.length + ' ABS Production Lines', 'rgba(6,78,59,0.94)', '#ffffff', '#4ade80', 800, 88, 13);
    s3.position.set(OEE_POS.x, 9.5, 4.1); gemGroup.add(s3);
    autoDoors = []; if (FLOOR_ROW) floorLines(gemGroup);
    if (FLOOR_ROW) FLOOR_ROW.areas.forEach(function (a) { buildArea(a, gemGroup, { box: addBox, ao: addContactAO, glass: archGlass }); });

    lineMeshes = [];
    LINES.forEach(function (bay, idx) {
      var plate = GROUPS[groupOf(bay)].col, pl0 = new T.Group(); pl0.position.set(bay.cx, 0.22, bay.cz); gemGroup.add(pl0); /* carpet in the colour of the product group */
      if (bay.r) pl0.rotation.y = bay.r * Math.PI / 2;
      pl0.add(addBox(bay.lw + 1.1, 0.035, bay.ld + 1.5, lt(plate, 0.62), 0, 0.02, 0, { roughness: 0.8 })); pl0.add(addBox(bay.lw + 1.1, 0.045, 0.2, plate, 0, 0.022, bay.ld / 2 + 0.65, { roughness: 0.7 }));
      var lg = new T.Group(); lg.position.set(bay.cx, 0.22, bay.cz); if (bay.r) lg.rotation.y = bay.r * Math.PI / 2; if (bay.big) lg.scale.set(1.45, 1.28, 1.7); gemGroup.add(lg);
      addContactAO(lg, 0, 0.02, 0, bay.big ? 6.8 : bay.lw + 0.9, 3.6, 0.55);
      var parts = [], strips = [], arm = null, stripM = null, mt = machineType(bay), mk = MACHINE_TYPES[mt], lg0 = lg, stN = bay.n || 1, stripMat = new T.MeshStandardMaterial({ color: '#16a34a', emissive: '#15803d', emissiveIntensity: 0.45, roughness: 0.35 });
      for (var st = 0; st < stN; st++) { /* a long line is a row of stations */
      lg = new T.Group(); lg.position.x = (st - (stN - 1) / 2) * 6.3; lg0.add(lg);
      var cyl = function (rt, rb, h, col, x, y, z, o, seg) { var m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 18), new T.MeshStandardMaterial(Object.assign({ color: col, roughness: 0.35, metalness: 0.3 }, o || {}))); m.position.set(x, y, z); m.castShadow = true; lg.add(m); return m; };
      var base = addBox(5.8, 1.35, 2.4, mk.body, 0, 0.68, 0, { roughness: 0.32, metalness: 0.22 });
      base.userData = { voKind: 'line', voRef: bay }; lg.add(base); interactables.push(base);
      if (!st) addCollider(bay.cx - bay.w / 2, bay.cx + bay.w / 2, bay.cz - bay.d / 2, bay.cz + bay.d / 2, (mt === 'service' ? 3.4 : mt === 'inject' ? 3.5 : 4.2) * (bay.big ? 1.28 : 1));
      stripM = new T.Mesh(slabGeo(5.98, 0.2, 2.56, 0.4, 0.04), stripMat); stripM.position.set(0, 0.1, 0); lg.add(stripM); strips.push(stripM);
      lg.add(addBox(st < stN - 1 ? 6.3 : 5.7, 0.18, 1.0, '#cbd5e1', st < stN - 1 ? 0.3 : 0, 1.44, 0.62)); [0.1, 1.14].forEach(function (dz) { lg.add(addBox(st < stN - 1 ? 6.3 : 5.7, 0.1, 0.06, '#64748b', st < stN - 1 ? 0.3 : 0, 1.53, dz, { metalness: 0.5 })); });
      for (var pk = 0; pk < 3; pk++) {
        var pt = pieceMesh(bay.wp || { wire: 'wire', hub: 'hub', inject: 'inj', direct: 'direct', service: 'svc' }[mt]);
        pt.position.set(-2.2 + pk * 1.65, 1.53, 0.62); lg.add(pt); parts.push(pt);
      }
      lg.add(addBox(0.1, 0.95, 1.6, mk.acc, -2.89, 0.72, 0, { roughness: 0.5 })); lg.add(addBox(0.1, 0.95, 1.6, mk.acc, 2.89, 0.72, 0, { roughness: 0.5 }));
      if (mt !== 'service') { /* safety hood, lower for the press so its ram shows */
        var hdH = mt === 'direct' ? 1.2 : 1.78, hood = new T.Mesh(slabGeo(2.7, hdH, 1.55, 0.26, 0.02), archGlass); hood.position.set(-0.8, 1.37 + hdH / 2, -0.2); lg.add(hood);
        lg.add(addBox(2.8, 0.14, 1.65, '#b8ad9c', -0.8, 1.38 + hdH, -0.2, { roughness: 0.55, rr: 0.3 }));
      }
      if (mt === 'wire') [-0.55, 0.45].forEach(function (dz) { /* two cable reels on a stand */
        [-0.17, 0.17].forEach(function (dx) { cyl(0.62, 0.62, 0.06, mk.acc, -2.5 + dx, 2.05, dz).rotation.z = Math.PI / 2; });
        cyl(0.44, 0.44, 0.3, '#f8fafc', -2.5, 2.05, dz).rotation.z = Math.PI / 2; lg.add(addBox(0.12, 0.75, 0.12, '#475569', -2.5, 1.7, dz, { metalness: 0.5 }));
      });
      else if (mt === 'hub') { /* rotary table with hubs, on the machine roof */
        cyl(1.0, 1.08, 0.16, mk.acc, -0.8, 3.3, -0.2, null, 28); cyl(0.16, 0.16, 0.46, '#475569', -0.8, 3.5, -0.2);
        for (var hb = 0; hb < 6; hb++) cyl(0.2, 0.2, 0.22, '#f8fafc', -0.8 + Math.cos(hb * Math.PI / 3) * 0.7, 3.46, -0.2 + Math.sin(hb * Math.PI / 3) * 0.7);
      } else if (mt === 'direct') { /* press frame with ram */
        [-1.75, 0.15].forEach(function (dx) { lg.add(addBox(0.26, 2.3, 0.5, mk.acc, dx, 2.5, -0.75, { metalness: 0.35 })); });
        lg.add(addBox(2.3, 0.5, 0.7, mk.acc, -0.8, 3.7, -0.7, { metalness: 0.35 })); cyl(0.26, 0.26, 0.8, '#cbd5e1', -0.8, 3.15, -0.7, { metalness: 0.7 }); 
      } else if (mt === 'inject') { /* barrel and hopper */
        cyl(0.34, 0.34, 2.3, '#cbd5e1', 1.5, 1.75, -0.75, { metalness: 0.65 }).rotation.z = Math.PI / 2;
        [0.7, 1.4, 2.1].forEach(function (dx) { cyl(0.39, 0.39, 0.2, mk.acc, dx, 1.75, -0.75).rotation.z = Math.PI / 2; });
        cyl(0.62, 0.16, 0.85, mk.acc, 1.75, 2.45, -0.75);
      } else { /* hand-assembly bench: back rack with part bins */
        [-2.3, 0.7].forEach(function (dx) { lg.add(addBox(0.1, 1.7, 0.1, '#475569', dx, 2.2, -0.85, { metalness: 0.5 })); });
        [1.95, 2.65].forEach(function (dy) { lg.add(addBox(3.1, 0.06, 0.55, '#94a3b8', -0.8, dy, -0.75, { metalness: 0.4 })); for (var bn = 0; bn < 5; bn++) lg.add(addBox(0.46, 0.3, 0.42, bn % 2 ? '#60a5fa' : mk.acc, -2.0 + bn * 0.6, dy + 0.18, -0.72, { roughness: 0.6 })); });
      }
      var arm0 = arm; arm = new T.Group(); arm.position.set(-0.8, 2.7, -0.1);
      arm.add(addBox(0.24, 0.95, 0.24, '#cbd5e1', 0, -0.45, 0, { metalness: 0.6 }));
      arm.add(addBox(0.18, 0.18, 0.58, '#0284c7', 0, -0.88, 0.22));
      lg.add(arm); if (arm0) arm = arm0; /* one arm moves */
      }
      lg = new T.Group(); lg.position.x = (stN - 1) * 3.15; lg0.add(lg); /* screen and lamp: at the last station */

      var mCv = D.createElement('canvas'); mCv.width = 256; mCv.height = 128;
      var mCtx = mCv.getContext('2d'), mTex = mkTex(mCv, 0, 0, true);
      var mScr = new T.Mesh(new T.PlaneGeometry(1.8, 0.9), new T.MeshBasicMaterial({ map: mTex, toneMapped: false }));
      mScr.position.set(1.55, 2.05, 0.18); mScr.userData = { voKind: 'line', voRef: bay }; lg.add(mScr); interactables.push(mScr);

      lg.add(addBox(0.14, 1.5, 0.14, '#64748b', 2.55, 2.1, -0.8, { metalness: 0.6 }));
      var aMat = new T.MeshBasicMaterial({ color: '#22c55e', toneMapped: false });
      var aLamp = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 0.45, 14), aMat); aLamp.position.set(2.55, 3.0, -0.8); lg.add(aLamp);
      /* Tall Vertical 3D Digital Andon Sky-Beam (auto-activates on Red Delay / Amber Warning lines!) */
      var beamMat = new T.MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.26, depthWrite: false, side: T.DoubleSide, toneMapped: false });
      var aBeam = new T.Mesh(new T.CylinderGeometry(0.32, 0.85, 9.5, 14, 1, true), beamMat);
      aBeam.position.set(2.55, 7.8, -0.8); aBeam.visible = false; lg.add(aBeam);
      var lb = makeSignSprite(bay.no, 'rgba(6,78,59,0.92)', '#ffffff', '#4ade80', 220, 60, 3.3);
      tapSign(lb, 'line', bay);
      lb.position.set(0, (mt === 'direct' ? 4.5 : mt === 'hub' ? 4.3 : 3.72) * (bay.big ? 1.28 : 1), 0); pl0.add(lb);
      lineMeshes.push({ strip: stripM, strips: strips, lamp: aLamp, sign: lb, signLv: '', scr: mScr, bay: bay, dir: bay.r > 1 ? 1 : -1, parts: parts, arm: arm, beaconMat: aMat, stripMat: stripMat, beam: aBeam, beamMat: beamMat, scrCtx: mCtx, scrTex: mTex, phase: idx * 0.7 });
    });
    if (FLOOR_ROW && FLOOR_ROW.stock) { /* finished sub-assemblies wait here for the clamp lines */
      var sk = FLOOR_ROW.stock, sg0 = new T.Group(); sg0.position.set(sk.x, 0.22, sk.z); gemGroup.add(sg0);
      sg0.add(addBox(sk.w + 0.6, 0.035, sk.d + 0.6, lt(GROUPS.wire.col, 0.5), 0, 0.02, 0, { roughness: 0.8 })); sg0.add(addBox(sk.w + 0.1, 0.045, sk.d + 0.1, '#eef4fb', 0, 0.022, 0, { roughness: 0.8 }));
      var skp = newPen(); wipStacks(skp, sk.w - 0.2, sk.d - 0.2, 5); penMesh(skp, sg0, true);
      var skB = addBox(sk.w, 1.9, sk.d, '#ffffff', 0, 0.95, 0); skB.material.colorWrite = false; skB.material.depthWrite = false; skB.castShadow = false; skB.userData = { voKind: 'stock' }; sg0.add(skB); interactables.push(skB);
      addCollider(sk.x - sk.w / 2, sk.x + sk.w / 2, sk.z - sk.d / 2, sk.z + sk.d / 2);
      var skS = makeSignSprite('📦 ' + (sk.name || 'WIP stock'), 'rgba(30,58,138,0.92)', '#ffffff', '#93c5fd', 420, 60, 5.6); skS.position.set(0, 2.1, sk.d / 2 + 0.3); tapSign(skS, 'stock', null); sg0.add(skS);
    }

    /* ===== ZONE 4: CRYSTAL-GLASS QC ABS CLEANROOM + 6 ANIME QC NPCs ===== */
    var qcGroup = new T.Group(); scene.add(qcGroup);
    var qcW = ROOM_X2 - PART_X, qcD = ROOM_Z2 - QC_Z;
    var qcFloor = new T.Mesh(new T.BoxGeometry(qcW, 0.24, qcD), new T.MeshStandardMaterial({ map: makeSoftFloorTex('#b0b1af', 'rgba(60,68,74,0.30)', 2, 3), roughness: 0.22, metalness: 0.06, envMapIntensity: 0.56 })); backs.push([qcFloor, 5]); realFloor.epoxy.push(qcFloor);
    qcFloor.position.set(PART_X + qcW / 2, 0.12, QC_Z + qcD / 2); qcFloor.receiveShadow = true; qcGroup.add(qcFloor);
    qcGroup.add(addBox(0.24, 0.05, DOOR_W, '#06b6d4', PART_X + 0.1, 0.25, DOOR_Z, { emissive: '#0891b2', emissiveIntensity: 0.5 }));
    var s4 = makeSignSprite('🔬 QC ABS Zone · Inspection & Trial', 'rgba(14,116,144,0.94)', '#ffffff', '#22d3ee', 640, 84, 10.6);
    s4.position.set(PART_X + qcW / 2, 7.2, QC_Z + 0.4); qcGroup.add(s4);
    qcSpin = []; qcTvCtx = null; QC_TV = null;
    var qcNew = FLOOR_ROW && FLOOR_ROW.qc.length ? FLOOR_ROW.qc : null;
    if (qcNew) qcNew.forEach(function (it) { buildQcItem(it, qcGroup, { box: addBox, ao: addContactAO, glass: archGlass, chrome: chromeMat }); });
    else {
      [[18, 10.5], [28, 10.5]].forEach(function (pt) {
        qcGroup.add(addBox(4.2, 0.16, 1.9, '#e2e8f0', pt[0], 1.1, pt[1], { roughness: 0.3 }));
        qcGroup.add(addBox(3.8, 1.0, 0.25, '#475569', pt[0], 0.55, pt[1] - 0.6));
        var mon = addBox(1.75, 1.05, 0.1, '#0f172a', pt[0], 1.85, pt[1] - 0.45); qcGroup.add(mon);
        var mSc = new T.Mesh(new T.PlaneGeometry(1.62, 0.92), new T.MeshBasicMaterial({ map: makeSecondaryMonitorTex(), toneMapped: false })); mSc.position.z = 0.06; mon.add(mSc);
      });
      qcGroup.add(addBox(11.5, 1.15, 3.2, '#e2e8f0', 23, 0.65, 20.5, { roughness: 0.3 }));
      qcGroup.add(addBox(11.1, 0.14, 2.8, '#0891b2', 23, 1.28, 20.5));
      ['#0284c7', '#4f46e5', '#16a34a', '#d97706', '#db2777'].forEach(function (rc, ri) { qcGroup.add(addBox(1.8, 0.65, 1.2, rc, 17.5 + ri * 2.75, 1.5, 30.5)); });
      qcGroup.add(addBox(14.5, 1.1, 1.8, '#64748b', 23, 0.6, 30.5));
    }

    qcNpcMeshes = []; qcSt = qcNew ? qcStations(qcNew) : [];
    [
      { nick: 'Leader QC',  role: 'pc',   x: 18, z: 12.1, shirt: '#0284c7', hair: '#1e293b', style: 'part', fem: false, rotY: Math.PI },
      { nick: 'Sub-leader', role: 'pc',   x: 28, z: 12.1, shirt: '#0ea5e9', hair: '#451a03', style: 'pony', fem: true,  rotY: Math.PI },
      { nick: 'OP QC 1',    role: 'meas', x: 18.8, z: 18.2, shirt: '#06b6d4', hair: '#1e293b', style: 'bob',  fem: true,  rotY: 0 },
      { nick: 'OP QC 2',    role: 'meas', x: 27.2, z: 18.2, shirt: '#06b6d4', hair: '#292524', style: 'pony', fem: true,  rotY: 0 },
      { nick: 'OP QC 3',    role: 'meas', x: 19.6, z: 22.8, shirt: '#06b6d4', hair: '#1f2937', style: 'bob',  fem: true,  rotY: Math.PI },
      { nick: 'OP QC 4',    role: 'meas', x: 26.4, z: 22.8, shirt: '#06b6d4', hair: '#3b2416', style: 'neat', fem: false, rotY: Math.PI }
    ].forEach(function (n, idx) {
      if (qcNew) { var at = qcSpots(qcNew)[idx]; if (!at) return; n.x = at.x; n.z = at.z; n.rotY = at.yaw; }
      var av = buildAvatarMesh3D({ shirt: CLEAN_COL, outfit: 'clean', hairCol: n.hair, skin: '#fde6d2', hairStyle: 'buzz', glasses: false, hat: 'none', prop: n.role === 'meas' && !qcNew ? 'clip' : 'none', isFem: n.fem }, n.role === 'pc', null);
      var gp = newPen(1); paintGear(gp, 'qc', '#fde6d2', n.fem); penMesh(gp, av.head, true); if (av.top) av.top.visible = false; av.hair.visible = false;
      av.group.position.set(n.x, 0.24, n.z); av.group.rotation.y = n.rotY;
      var lb = makeSignSprite(n.nick, n.role === 'pc' ? 'rgba(2,132,199,0.96)' : 'rgba(15,23,42,0.9)', '#ffffff', '#38bdf8', 240, 54, 3.0);
      lb.position.set(0, 3.35, 0); av.group.add(lb);
      qcGroup.add(av.group); qcNpcMeshes.push({ nick: n.nick, fem: n.fem, av: av, role: qcNew ? n.role : 'pc', phase: idx * 1.1, x: n.x, z: n.z, yaw: n.rotY });
    });

    /* ===== ZONE 5: VIBRANT CEDAR PERGOLA CAFÉ & EMERALD GARDEN ===== */
    var restGroup = new T.Group(); scene.add(restGroup);
    addContactAO(restGroup, 46, 0.02, 19.5, 20, 33, 0.5);
    var grassFloor = new T.Mesh(new T.BoxGeometry(18, 0.22, 31), new T.MeshStandardMaterial({ map: makeLushGrassTex(), bumpMap: bumpTex, bumpScale: 0.035, roughness: 0.85, envMapIntensity: 0.18 })); backs.push([grassFloor, 5]);
    grassFloor.position.set(46, 0.11, 19.5); grassFloor.receiveShadow = true; restGroup.add(grassFloor);
    var deckFloor = new T.Mesh(new T.BoxGeometry(15.2, 0.28, 21), new T.MeshStandardMaterial({ map: woodFloorTex, roughness: 0.6, envMapIntensity: 0.28 })); backs.push([deckFloor, 5]); realFloor.wood.push([deckFloor, 3, 4.2]);
    deckFloor.position.set(46, 0.14, 15.5); deckFloor.receiveShadow = true; restGroup.add(deckFloor);
    /* Cozy Cedar-Wood & Hedge Garden Border with Wide Walk-Through Entrances (North & West!) */
    [[-6.5, 4.2, 5.0, 0.3], [6.5, 4.2, 5.0, 0.3]].forEach(function (hb) {
      restGroup.add(addBox(hb[2], 1.15, hb[3], linHex('#a9744a'), 46 + hb[0], 0.65, hb[1]));
      restGroup.add(addBox(hb[2] - 0.3, 0.55, 0.55, linHex('#547c38'), 46 + hb[0], 1.38, hb[1]));
    });
    [[8.8, 7.0], [30.2, 7.0]].forEach(function (wb) {
      restGroup.add(addBox(0.32, 1.15, wb[1], linHex('#a9744a'), 37.1, 0.65, wb[0]));
      restGroup.add(addBox(0.56, 0.55, wb[1] - 0.3, linHex('#547c38'), 37.1, 1.38, wb[0]));
    });
    /* Café Menu Board & Warm Ambient Glow Disc */
    restGroup.add(addBox(4.8, 1.8, 0.14, '#1e293b', 46, 3.2, 6.2, { vr: 0.2 }));
    var cafeGlow = new T.Mesh(new T.PlaneGeometry(14, 14), new T.MeshBasicMaterial({ map: makeGlowDiscTex('rgba(253,224,71,0.22)', 'rgba(251,146,60,0.08)'), transparent: true, depthWrite: false, toneMapped: false }));
    cafeGlow.rotation.x = -Math.PI / 2; cafeGlow.position.set(46, 0.3, 15.5); restGroup.add(cafeGlow);

    /* Rich Warm Cedar 8-Rib Sculpted Pergola + Vibrant Vines + Warm Fairy Bulbs */
    var ribMat = new T.MeshStandardMaterial({ color: linHex('#b07f49'), roughness: 0.55, envMapIntensity: 0.22 });
    var bulbMat = new T.MeshBasicMaterial({ color: '#fde047', toneMapped: false });
    for (var ar = 0; ar < 8; ar++) {
      var zPos = 6.2 + ar * 2.55;
      var arch = new T.Mesh(new T.TorusGeometry(7.0, 0.2, 7, 26, Math.PI), ribMat);
      arch.position.set(46, 0.35, zPos); arch.castShadow = true; restGroup.add(arch);
      if (ar % 2 === 0) {
        var vx = 46 + (ar % 4 === 0 ? 3.5 : -3.5); restGroup.add(leaves([[vx, 6.45, zPos, 0.8, 0.5, '#7ea04d'], [vx + 0.75, 6.05, zPos + 0.2, 0.55, 0.42, '#8bab58'], [vx - 0.75, 6.75, zPos - 0.15, 0.6, 0.4, '#6b9443'], [vx + 0.2, 5.75, zPos + 0.35, 0.36, 0.5, '#6f9a45']]));
        var bulb = new T.Mesh(new T.SphereGeometry(0.2, 10, 10), bulbMat); bulb.position.set(46, 6.9, zPos); restGroup.add(bulb);
      }
    }
    var s5 = makeSignSprite('🍽️ โรงอาหาร / 🌴 ลาพักร้อน', 'rgba(20,83,45,0.94)', '#ffffff', '#4ade80', 540, 84, 11.6);
    s5.position.set(46, 8.8, 4.5); restGroup.add(s5);

    restGroup.add(addBox(9.6, 1.35, 2.0, linHex('#a9744a'), 46, 0.8, 8.2));
    addCollider(41.1, 50.9, 7.1, 9.3);
    restGroup.add(addBox(9.9, 0.18, 2.3, linHex('#e9e4da'), 46, 1.52, 8.2, { roughness: 0.25, envMapIntensity: 0.45 })); restGroup.add(addBox(9.4, 0.06, 0.08, '#ffe7bd', 46, 1.38, 9.24, { emissive: '#ffb84d', emissiveIntensity: 1.0, userData: { night: 1 } }));
    restGroup.add(addBox(1.4, 0.9, 1.0, '#1e293b', 43, 2.02, 8.2, { metalness: 0.55 }));
    steamPuffs = [];
    for (var st = 0; st < 4; st++) {
      var pf = new T.Mesh(new T.SphereGeometry(0.24, 10, 10), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.6, toneMapped: false }));
      pf.position.set(43, 2.7 + st * 0.45, 8.2); restGroup.add(pf); steamPuffs.push({ mesh: pf, phase: st * 0.25 });
    }
    OCC.push({ x1: 43.6, x2: 48.4, z1: 6.05, z2: 6.35, y0: 2.2, h: 4.2 }); /* menu board */
    var umbTexA = makeUmbrellaStripeTex('#e2d3b4', '#fbf7ec');
    [[42.5, 15.5], [49.5, 15.5], [42.5, 22.5], [49.5, 22.5]].forEach(function (tp, ti) {
      addContactAO(restGroup, tp[0], 0.3, tp[1], 4.4, 4.4, 0.52);
      var tblTop = new T.Mesh(new T.CylinderGeometry(1.32, 1.32, 0.16, 24), new T.MeshStandardMaterial({ color: linHex('#c49258'), roughness: 0.4, envMapIntensity: 0.3 }));
      tblTop.position.set(tp[0], 1.08, tp[1]); tblTop.castShadow = true; restGroup.add(tblTop);
      var pole = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 3.2, 10), new T.MeshStandardMaterial({ color: '#475569', metalness: 0.7, roughness: 0.25 })); pole.position.set(tp[0], 1.68, tp[1]); restGroup.add(pole);
      var umb = new T.Mesh(new T.ConeGeometry(2.22, 0.82, 24), new T.MeshStandardMaterial({ map: umbTexA, roughness: 0.52, envMapIntensity: 0.22 })); umb.position.set(tp[0], 3.34, tp[1]); umb.castShadow = true; restGroup.add(umb);
      OCC.push({ x1: tp[0] - 1.9, x2: tp[0] + 1.9, z1: tp[1] - 1.9, z2: tp[1] + 1.9, y0: 2.85, h: 3.8 });
      var chCol = linHex(ti % 2 === 0 ? '#547c38' : '#c9b89a');
      var c1 = addBox(0.84, 0.56, 0.84, chCol, tp[0] - 1.7, 0.48, tp[1]); restGroup.add(c1);
      registerSeat(c1, { x: tp[0] - 1.7, z: tp[1], yaw: Math.PI / 2, label: '☕ โต๊ะคาเฟ่ #' + (ti + 1) });
      var c2 = addBox(0.84, 0.56, 0.84, chCol, tp[0] + 1.7, 0.48, tp[1]); restGroup.add(c2);
      registerSeat(c2, { x: tp[0] + 1.7, z: tp[1], yaw: -Math.PI / 2, label: '☕ โต๊ะคาเฟ่ #' + (ti + 1) });
    });

    buildVending(restGroup, { box: addBox, ao: addContactAO });
    /* Swaying Layered Anime Trees around Garden & Campus */
    windTrees = [];
    [[38.5, 6.8, 1.0], [53.5, 6.8, 1.05], [38.5, 29.5, 1.05], [53.5, 29.5, 1.0], [53.4, 34, 1.15], [-57, -31.5, 0.85], [-57, 38.5, 0.75], [57, -31.5, 0.85]].forEach(function (tr) {
      buildAnimeTree(scene, tr[0], tr[1], tr[2]);
    });

    rippleMesh = new T.Mesh(new T.RingGeometry(0.6, 0.95, 28), new T.MeshBasicMaterial({ color: '#4f46e5', side: T.DoubleSide, transparent: true, opacity: 0, toneMapped: false }));
    rippleMesh.rotation.x = -Math.PI / 2; rippleMesh.position.y = 0.26; scene.add(rippleMesh);

    /* 3D Glowing GPS Navigation Floor Path + Target Beacon */
    var gpsGeo = new T.BufferGeometry().setFromPoints([new T.Vector3(0, 0.34, 0), new T.Vector3(0, 0.34, 0)]);
    gpsLine = new T.Line(gpsGeo, new T.LineBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.88, toneMapped: false }));
    gpsLine.visible = false; scene.add(gpsLine);
    gpsBeacon = new T.Mesh(new T.RingGeometry(0.55, 0.92, 24), new T.MeshBasicMaterial({ color: '#38bdf8', side: T.DoubleSide, transparent: true, opacity: 0.82, toneMapped: false }));
    gpsBeacon.rotation.x = -Math.PI / 2; gpsBeacon.position.y = 0.32; gpsBeacon.visible = false; scene.add(gpsBeacon);

    /* ===== 4-SEASON WORKPLACE THEMES (Normal / Christmas / New Year / Sakura) ===== */
    buildChristmasTheme();
    buildNewYearTheme();
    buildSakuraTheme();
    applySeasonTheme(seasonTheme, true);

    applyLightingMode(true);
    collectSigns();
    try { optimizeCampus(); } catch (e) { if (W.console) console.warn('voffice: merge skipped', e); }
    if (holoGroup) interactables.push(addHit(holoGroup, 2.4, 2.3, 1.15, { voKind: 'abs' })); /* after the merge: never drawn */
    buildTeam();
    return true;
  }

  function buildChristmasTheme() {
    xmasGroup = new T.Group(); xmasGroup.visible = xmasOn; scene.add(xmasGroup);
    xmasBulbs = []; xmasStars = []; xmasSantas = [];
    var toonG = getToonGradTex();
    var mRed = new T.MeshToonMaterial({ color: '#dc2626', gradientMap: toonG });
    var mWhite = new T.MeshToonMaterial({ color: '#ffffff', gradientMap: toonG });
    var mGold = new T.MeshStandardMaterial({ color: '#facc15', metalness: 0.65, roughness: 0.22, emissive: '#ca8a04', emissiveIntensity: 0.35 });
    var mBlack = new T.MeshToonMaterial({ color: '#0f172a', gradientMap: toonG });
    var bulbCols = ['#ef4444', '#fde047', '#38bdf8', '#f472b6', '#4ade80', '#fb923c'];

    function addGiftBox(parent, x, y, z, s, boxCol, ribCol, rotY) {
      var gg = new T.Group(); gg.position.set(x, y, z); gg.rotation.y = rotY || 0; parent.add(gg);
      var bMat = new T.MeshToonMaterial({ color: boxCol, gradientMap: toonG });
      var rMat = new T.MeshStandardMaterial({ color: ribCol, metalness: 0.45, roughness: 0.28 });
      var bx = new T.Mesh(new T.BoxGeometry(s, s * 0.85, s), bMat); bx.position.y = s * 0.425; bx.castShadow = true; gg.add(bx);
      var r1 = new T.Mesh(new T.BoxGeometry(s + 0.04, s * 0.88, s * 0.18), rMat); r1.position.y = s * 0.43; gg.add(r1);
      var r2 = new T.Mesh(new T.BoxGeometry(s * 0.18, s * 0.88, s + 0.04), rMat); r2.position.y = s * 0.43; gg.add(r2);
      [-0.14, 0.14].forEach(function (ox) {
        var bow = new T.Mesh(new T.TorusGeometry(s * 0.16, s * 0.05, 8, 12), rMat);
        bow.position.set(ox * s, s * 0.92, 0); bow.rotation.y = Math.PI / 4; gg.add(bow);
      });
      return gg;
    }

    function addChristmasTree(x, z, scale) {
      var tg = new T.Group(); tg.position.set(x, 0.22, z); tg.scale.setScalar(scale || 1); xmasGroup.add(tg);
      addContactAO(tg, 0, 0.02, 0, 5.6, 5.6, 0.62);
      var tr = 1.9 * (scale || 1); OCC.push({ x1: x - tr, x2: x + tr, z1: z - tr, z2: z + tr, h: 6.4 * (scale || 1), g: xmasGroup });
      var glow = new T.Mesh(new T.PlaneGeometry(7.2, 7.2), new T.MeshBasicMaterial({ map: makeGlowDiscTex('rgba(253,224,71,0.45)', 'rgba(239,68,68,0.12)'), transparent: true, depthWrite: false, toneMapped: false }));
      glow.rotation.x = -Math.PI / 2; glow.position.y = 0.04; tg.add(glow);
      /* Festive Red Skirt & Pot */
      var skirt = new T.Mesh(new T.CylinderGeometry(2.35, 2.55, 0.08, 28), mRed); skirt.position.y = 0.06; tg.add(skirt);
      var trunk = new T.Mesh(new T.CylinderGeometry(0.32, 0.42, 1.4, 12), new T.MeshToonMaterial({ color: '#78350f', gradientMap: toonG })); trunk.position.y = 0.7; tg.add(trunk);
      /* 4 Lush Tiered Evergreen Cones */
      var greens = ['#14532d', '#166534', '#15803d', '#16a34a'];
      [[2.35, 2.5, 2.15], [1.9, 2.3, 3.65], [1.45, 2.05, 4.95], [0.95, 1.7, 6.05]].forEach(function (lv, li) {
        var cn = new T.Mesh(new T.ConeGeometry(lv[0], lv[1], 14), new T.MeshToonMaterial({ color: greens[li], gradientMap: toonG }));
        cn.position.y = lv[2]; cn.castShadow = true; tg.add(cn);
      });
      /* Spinning Glowing Golden Star Topper */
      var star = new T.Mesh(new T.OctahedronGeometry(0.46, 0), new T.MeshBasicMaterial({ color: '#fde047', toneMapped: false }));
      star.scale.set(1.15, 1.35, 0.45); star.position.y = 7.18; tg.add(star); xmasStars.push(star);
      /* Spiral Twinkling Multicolor Fairy Lights & Ornaments */
      for (var bi = 0; bi < 32; bi++) {
        var frac = bi / 31, ang = frac * Math.PI * 8.5, by = 1.35 + frac * 5.2, br = (2.25 * (1 - frac * 0.78)) + 0.06;
        var col = bulbCols[bi % bulbCols.length];
        var bm = new T.MeshBasicMaterial({ color: col, toneMapped: false });
        var blb = new T.Mesh(new T.SphereGeometry(bi % 3 === 0 ? 0.16 : 0.11, 10, 8), bm);
        blb.position.set(Math.cos(ang) * br, by, Math.sin(ang) * br); tg.add(blb);
        xmasBulbs.push({ mesh: blb, phase: bi * 0.55 });
      }
      /* Piles of Colorful Wrapped Gift Boxes around the Tree Base */
      [[-1.55, 1.15, 0.95, '#dc2626', '#fde047', 0.3], [1.45, 1.25, 0.85, '#2563eb', '#f8fafc', -0.4],
       [-0.25, 1.75, 0.75, '#16a34a', '#fde047', 0.15], [1.75, -0.55, 0.9, '#9333ea', '#fde047', 0.6],
       [-1.85, -0.45, 0.8, '#f59e0b', '#dc2626', -0.25], [0.65, 1.55, 0.62, '#ec4899', '#ffffff', 0.5]].forEach(function (gb) {
        addGiftBox(tg, gb[0], 0.08, gb[1], gb[2], gb[3], gb[4], gb[5]);
      });
      return tg;
    }

    function addSantaDoll(x, z, rotY, scale) {
      var sg = new T.Group(); sg.position.set(x, 0.22, z); sg.rotation.y = rotY || 0; sg.scale.setScalar(scale || 1.15); xmasGroup.add(sg);
      OCC.push({ x1: x - 1, x2: x + 1, z1: z - 1, z2: z + 1, h: 3.4 * (scale || 1.15), g: xmasGroup });
      addContactAO(sg, 0, 0.02, 0, 2.2, 2.2, 0.6);
      /* Boots */
      [-0.24, 0.24].forEach(function (lx) { var bt = new T.Mesh(new T.CylinderGeometry(0.16, 0.18, 0.42, 12), mBlack); bt.position.set(lx, 0.21, 0); sg.add(bt); });
      /* Jolly Plump Red Santa Coat + White Fur Trim + Black Belt + Gold Buckle */
      var coat = new T.Mesh(new T.SphereGeometry(0.62, 18, 16), mRed); coat.scale.set(1.05, 1.15, 0.95); coat.position.y = 0.98; coat.castShadow = true; sg.add(coat);
      var trim = new T.Mesh(new T.TorusGeometry(0.58, 0.11, 10, 22), mWhite); trim.rotation.x = Math.PI / 2; trim.position.y = 0.48; sg.add(trim);
      var belt = new T.Mesh(new T.CylinderGeometry(0.63, 0.64, 0.16, 20), mBlack); belt.position.y = 0.92; sg.add(belt);
      var buck = new T.Mesh(new T.BoxGeometry(0.24, 0.2, 0.1), mGold); buck.position.set(0, 0.92, 0.61); sg.add(buck);
      /* Arms (Right arm waves cheerfully!) */
      var armL = new T.Mesh(new T.CylinderGeometry(0.14, 0.13, 0.62, 12), mRed); armL.position.set(-0.68, 1.08, 0); armL.rotation.z = 0.45; sg.add(armL);
      var armR = new T.Group(); armR.position.set(0.62, 1.28, 0); sg.add(armR);
      var armRM = new T.Mesh(new T.CylinderGeometry(0.14, 0.13, 0.62, 12), mRed); armRM.position.y = 0.26; armRM.rotation.z = -0.35; armR.add(armRM);
      var mitR = new T.Mesh(new T.SphereGeometry(0.14, 10, 8), mWhite); mitR.position.set(0.1, 0.56, 0); armR.add(mitR);
      /* Santa Head + Sparkling Anime Face + Fluffy White Beard + Classic Red Hat with Pom-pom! */
      var hd = new T.Mesh(new T.SphereGeometry(0.46, 20, 16), new T.MeshToonMaterial({ map: makeAnimeFaceTex('#fde0c8', '#0284c7', false), gradientMap: toonG, emissive: '#ffffff', emissiveMap: makeAnimeFaceTex('#fde0c8', '#0284c7', false), emissiveIntensity: 0.22 }));
      hd.rotation.y = -Math.PI / 2; hd.position.y = 1.92; sg.add(hd);
      var beard = new T.Mesh(new T.SphereGeometry(0.38, 16, 12), mWhite); beard.scale.set(1.12, 0.85, 0.85); beard.position.set(0, 1.62, 0.24); sg.add(beard);
      var brim = new T.Mesh(new T.TorusGeometry(0.45, 0.11, 10, 22), mWhite); brim.rotation.x = Math.PI / 2; brim.position.y = 2.24; sg.add(brim);
      var hat = new T.Mesh(new T.ConeGeometry(0.44, 0.92, 16), mRed); hat.position.set(0.08, 2.66, -0.04); hat.rotation.z = -0.25; sg.add(hat);
      var pom = new T.Mesh(new T.SphereGeometry(0.14, 12, 10), mWhite); pom.position.set(0.24, 3.08, -0.06); sg.add(pom);
      /* Big Red Gift Sack beside Santa */
      var sack = new T.Mesh(new T.SphereGeometry(0.54, 14, 12), new T.MeshToonMaterial({ color: '#991b1b', gradientMap: toonG })); sack.scale.set(1, 1.15, 0.9); sack.position.set(-0.98, 0.58, -0.15); sg.add(sack);
      xmasSantas.push({ armR: armR, phase: x * 0.3 });
      return sg;
    }

    function addStocking(x, y, z) {
      var st = new T.Group(); st.position.set(x, y, z); xmasGroup.add(st);
      var cuff = new T.Mesh(new T.BoxGeometry(0.56, 0.26, 0.22), mWhite); cuff.position.y = 0.36; st.add(cuff);
      var leg  = new T.Mesh(new T.BoxGeometry(0.44, 0.68, 0.18), mRed); leg.position.y = -0.06; st.add(leg);
      var toe  = new T.Mesh(new T.SphereGeometry(0.26, 12, 10), mRed); toe.scale.set(1.35, 0.85, 0.72); toe.position.set(0.22, -0.34, 0); st.add(toe);
      var heel = new T.Mesh(new T.SphereGeometry(0.16, 10, 8), mWhite); heel.position.set(-0.14, -0.34, 0.04); st.add(heel);
      return st;
    }

    function addSnowman(x, z, rotY) {
      var sm = new T.Group(); sm.position.set(x, 0.22, z); sm.rotation.y = rotY || 0; xmasGroup.add(sm);
      addContactAO(sm, 0, 0.02, 0, 2.0, 2.0, 0.55);
      var b1 = new T.Mesh(new T.SphereGeometry(0.68, 16, 14), mWhite); b1.position.y = 0.62; b1.castShadow = true; sm.add(b1);
      var b2 = new T.Mesh(new T.SphereGeometry(0.48, 16, 14), mWhite); b2.position.y = 1.46; b2.castShadow = true; sm.add(b2);
      var b3 = new T.Mesh(new T.SphereGeometry(0.36, 16, 14), mWhite); b3.position.y = 2.12; sm.add(b3);
      var scarf = new T.Mesh(new T.TorusGeometry(0.36, 0.09, 10, 20), mRed); scarf.rotation.x = Math.PI / 2; scarf.position.y = 1.82; sm.add(scarf);
      var nose = new T.Mesh(new T.ConeGeometry(0.07, 0.34, 8), new T.MeshToonMaterial({ color: '#f97316', gradientMap: toonG })); nose.rotation.x = Math.PI / 2; nose.position.set(0, 2.12, 0.44); sm.add(nose);
      [-0.12, 0.12].forEach(function (ex) { var ey = new T.Mesh(new T.SphereGeometry(0.05, 8, 8), mBlack); ey.position.set(ex, 2.22, 0.32); sm.add(ey); });
      var tBrim = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 0.06, 16), mBlack); tBrim.position.y = 2.44; sm.add(tBrim);
      var tTop  = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 0.48, 16), mBlack); tTop.position.y = 2.7; sm.add(tTop);
      return sm;
    }

    /* 1) Giant Office Christmas Tree + Santa + Gifts + Festive Pine Garland & Hanging Stockings on Wall TV Wall! */
    addChristmasTree(-49.2, -12.5, 1.15);
    addSantaDoll(-45.2, -13.0, 0.72, 1.18);
    /* Festive Pine Garland & Twinkling Bulbs above the Wall TV + Row of 6 Cute Stockings along the Wood-Slat Wall */
    var garland = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 24, 12), new T.MeshToonMaterial({ color: '#15803d', gradientMap: toonG }));
    garland.rotation.z = Math.PI / 2; garland.position.set(-30, 8.2, -33.2); xmasGroup.add(garland);
    for (var gi = 0; gi < 15; gi++) {
      var gx = -41 + gi * 1.55;
      var gb = new T.Mesh(new T.SphereGeometry(0.15, 8, 8), new T.MeshBasicMaterial({ color: bulbCols[gi % bulbCols.length], toneMapped: false }));
      gb.position.set(gx, 7.95 + Math.sin(gi * 0.9) * 0.18, -33.0); xmasGroup.add(gb);
      xmasBulbs.push({ mesh: gb, phase: gi * 0.4 });
    }
    [-44.5, -42.5, -40.5, -19.5, -17.5, -15.5].forEach(function (sx) { addStocking(sx, 5.2, -33.3); });
    /* Cute Mini Gift Boxes beside each Office Desk + Merry Christmas Sign above the Main Office Tree */
    [[-42.2, -22.2, '#dc2626', '#fde047'], [-31.0, -22.2, '#2563eb', '#ffffff'], [-20.2, -22.2, '#16a34a', '#fde047'], [-9.4, -22.2, '#9333ea', '#fde047']].forEach(function (dg, di) {
      addGiftBox(xmasGroup, dg[0], 0.22, dg[1], 0.72, dg[2], dg[3], di * 0.5);
    });
    var xLbl = makeSignSprite('🎄 Merry Christmas · QE Electronics Team 🎅', 'rgba(153,27,27,0.94)', '#fef08a', '#fde047', 640, 76, 11.2);
    xLbl.position.set(-49.2, 9.6, -12.5); xmasGroup.add(xLbl);

    /* 2) Second Christmas Tree + Welcoming Santa + Cute Snowman in Canteen/Garden & Meeting Entrance! */
    addChristmasTree(51.2, 26.8, 0.95);
    addSantaDoll(46.0, 4.8, 0, 1.12);
    addSnowman(39.2, 26.8, 0.45);
    addGiftBox(xmasGroup, 28, 0.22, -2.8, 0.95, '#dc2626', '#fde047', 0.3);
    addGiftBox(xmasGroup, 29.2, 0.22, -2.9, 0.72, '#16a34a', '#ffffff', -0.4);

    /* 3) Gentle Falling Snowflakes across the Campus */
    var sCount = 140, sPos = new Float32Array(sCount * 3);
    for (var si = 0; si < sCount; si++) { sPos[si * 3] = (Math.random() - 0.5) * 130; sPos[si * 3 + 1] = 1 + Math.random() * 28; sPos[si * 3 + 2] = (Math.random() - 0.5) * 86; }
    var sGeo = new T.BufferGeometry(); sGeo.setAttribute('position', new T.BufferAttribute(sPos, 3));
    snowPoints = new T.Points(sGeo, new T.PointsMaterial({ color: '#ffffff', map: getDotTex(), size: 0.56, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false }));
    xmasGroup.add(snowPoints);
  }

  function buildNewYearTheme() {
    nyGroup = new T.Group(); nyGroup.visible = false; scene.add(nyGroup);
    nyLanterns = []; nySparks = [];
    var toonG = getToonGradTex();
    var mGold = new T.MeshStandardMaterial({ color: '#facc15', metalness: 0.72, roughness: 0.2, emissive: '#ca8a04', emissiveIntensity: 0.45 });
    var mRed  = new T.MeshToonMaterial({ color: '#dc2626', gradientMap: toonG });
    var mLan  = new T.MeshBasicMaterial({ color: '#fef08a', toneMapped: false });
    /* Festive Happy New Year Banner & Golden Pillars in Office + Entrance */
    var nySign = makeSignSprite('🎆 Happy New Year · QE Electronics Team ✨', 'rgba(127,29,29,0.94)', '#fef08a', '#facc15', 680, 78, 12.2);
    nySign.position.set(-30, 8.65, -33.0); nyGroup.add(nySign);
    [[-49.2, -12.5], [51.2, 26.8], [28, -2.5]].forEach(function (pp, pi) {
      var pg = new T.Group(); pg.position.set(pp[0], 0.22, pp[1]); nyGroup.add(pg);
      var base = new T.Mesh(new T.CylinderGeometry(0.85, 1.05, 0.4, 18), mRed); base.position.y = 0.2; pg.add(base);
      var pole = new T.Mesh(new T.CylinderGeometry(0.14, 0.16, 4.6, 12), mGold); pole.position.y = 2.5; pg.add(pole);
      var orb  = new T.Mesh(new T.SphereGeometry(0.72, 16, 14), mRed); orb.scale.set(1.15, 0.85, 1.15); orb.position.y = 4.9; pg.add(orb);
      var band = new T.Mesh(new T.TorusGeometry(0.76, 0.08, 10, 22), mGold); band.rotation.x = Math.PI / 2; band.position.y = 4.9; pg.add(band);
      var star = new T.Mesh(new T.OctahedronGeometry(0.38, 0), mLan); star.position.y = 5.95; pg.add(star);
      nySparks.push({ mesh: star, phase: pi * 1.1 });
    });
    /* 22 Rising Warm-Golden Floating Sky Lanterns across the Campus & Mountains */
    for (var li = 0; li < 22; li++) {
      var lg = new T.Group();
      var bx = (Math.random() - 0.5) * 118, by = 6 + Math.random() * 24, bz = -46 + Math.random() * 78;
      lg.position.set(bx, by, bz);
      var body = new T.Mesh(new T.CylinderGeometry(0.55, 0.36, 1.05, 12), new T.MeshBasicMaterial({ color: li % 2 ? '#fb923c' : '#fde047', transparent: true, opacity: 0.92, toneMapped: false }));
      lg.add(body);
      var core = new T.Mesh(new T.SphereGeometry(0.22, 8, 8), new T.MeshBasicMaterial({ color: '#ffffff', toneMapped: false })); core.position.y = -0.35; lg.add(core);
      nyGroup.add(lg);
      nyLanterns.push({ g: lg, bx: bx, bz: bz, spd: 0.85 + Math.random() * 0.75, phase: Math.random() * 6.28 });
    }
  }

  function buildSakuraTheme() {
    sakuraGroup = new T.Group(); sakuraGroup.visible = false; scene.add(sakuraGroup);
    var toonG = getToonGradTex();
    var mTrunk = new T.MeshToonMaterial({ color: '#5c3a21', gradientMap: toonG });
    var pinks = ['#fbcfe8', '#f9a8d4', '#f472b6', '#fce7f3'];
    function addSakuraTree(x, z, sc) {
      var tg = new T.Group(); tg.position.set(x, 0.22, z); tg.scale.setScalar(sc || 1); sakuraGroup.add(tg);
      addContactAO(tg, 0, 0.02, 0, 5.4, 5.4, 0.45);
      var tr = new T.Mesh(new T.CylinderGeometry(0.28, 0.44, 3.2, 10), mTrunk); tr.position.y = 1.6; tr.castShadow = true; tg.add(tr);
      [[0, 4.1, 0, 2.0], [-1.35, 3.55, 0.65, 1.45], [1.35, 3.65, -0.55, 1.5], [0.2, 4.85, -0.45, 1.35], [-0.5, 3.45, -1.15, 1.3]].forEach(function (b, bi) {
        var lf = new T.Mesh(new T.IcosahedronGeometry(b[3], 1), new T.MeshToonMaterial({ color: pinks[bi % pinks.length], gradientMap: toonG }));
        lf.position.set(b[0], b[1], b[2]); lf.castShadow = true; tg.add(lf);
      });
      var rug = new T.Mesh(new T.CircleGeometry(2.6, 20), new T.MeshBasicMaterial({ color: '#f9a8d4', transparent: true, opacity: 0.36, depthWrite: false, toneMapped: false }));
      rug.rotation.x = -Math.PI / 2; rug.position.y = 0.05; tg.add(rug);
    }
    addSakuraTree(-49.2, -12.5, 1.12);
    addSakuraTree(51.2, 26.8, 1.02);
    addSakuraTree(39.4, 26.5, 0.88);
    addSakuraTree(28.0, -3.2, 0.78);
    var skSign = makeSignSprite('🌸 Sakura Season · QE Electronics Team 🌸', 'rgba(131,24,67,0.92)', '#fce7f3', '#f472b6', 640, 74, 11.4);
    skSign.position.set(-49.2, 8.8, -12.5); sakuraGroup.add(skSign);
    /* 160 Gently Drifting Pink Sakura Petals */
    var pCount = 160, pPos = new Float32Array(pCount * 3);
    for (var pi = 0; pi < pCount; pi++) { pPos[pi * 3] = (Math.random() - 0.5) * 130; pPos[pi * 3 + 1] = 1 + Math.random() * 26; pPos[pi * 3 + 2] = (Math.random() - 0.5) * 86; }
    var pGeo = new T.BufferGeometry(); pGeo.setAttribute('position', new T.BufferAttribute(pPos, 3));
    sakuraPetals = new T.Points(pGeo, new T.PointsMaterial({ color: '#f9a8d4', map: getDotTex(), size: 0.6, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false }));
    sakuraGroup.add(sakuraPetals);
  }

  function applySeasonTheme(sKey, silent) {
    if (sKey !== 'normal' && sKey !== 'xmas' && sKey !== 'newyear' && sKey !== 'sakura') sKey = 'xmas';
    seasonTheme = sKey; xmasOn = (sKey === 'xmas');
    if (xmasGroup) xmasGroup.visible = (sKey === 'xmas');
    if (nyGroup) nyGroup.visible = (sKey === 'newyear');
    if (sakuraGroup) sakuraGroup.visible = (sKey === 'sakura');
    var sel = q('#viewVOffice .vo-sel-season'); if (sel && sel.value !== sKey) sel.value = sKey;
    savePref();
    if (!silent) {
      var def = SEASON_DEFS.filter(function (x) { return x.id === sKey; })[0];
      if (def) showZoneBanner(def.banner);
      if (sKey === 'newyear') { playSfx('celebrate'); launchFirework(-10, 26, -44); launchFirework(12, 29, -46); }
    }
  }

  /* ---------- 3D Sticky Notes Texture, Trophy Showcase & Celebration Fireworks ---------- */
  function refreshStickyBoardTexture() {
    if (!stickyBoardCtx || !stickyBoardTex) return;
    var c = stickyBoardCtx, Ww = c.canvas.width, Hh = c.canvas.height;
    /* Warm Corkboard Texture + Subtle Border */
    c.fillStyle = '#c89b6e'; c.fillRect(0, 0, Ww, Hh);
    c.fillStyle = 'rgba(120,53,15,0.16)';
    for (var di = 0; di < 160; di++) c.fillRect((di * 73) % Ww, (di * 41) % Hh, 5, 3);
    c.fillStyle = '#78350f'; c.fillRect(0, 0, Ww, 48);
    c.font = '800 22px "Segoe UI","Noto Sans Thai",sans-serif'; c.fillStyle = '#fef3c7'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('📝 QE Team Sticky Notes (' + (sharedNotes.items || []).length + ')', 18, 24);
    c.font = '700 16px "Segoe UI","Noto Sans Thai",sans-serif'; c.fillStyle = '#fde68a'; c.textAlign = 'right';
    c.fillText('คลิกหรือกด Space เพื่อแปะโน้ต', Ww - 18, 24);

    var items = (sharedNotes.items || []).slice(0, 9);
    if (!items.length) {
      c.fillStyle = 'rgba(255,251,235,0.85)'; rr2d(c, 150, 175, Ww - 300, 170, 18); c.fill();
      c.font = '800 24px "Segoe UI","Noto Sans Thai",sans-serif'; c.fillStyle = '#78350f'; c.textAlign = 'center';
      c.fillText('📌 ยังไม่มีโน้ตบนบอร์ด', Ww / 2, 236);
      c.font = '600 18px "Segoe UI","Noto Sans Thai",sans-serif'; c.fillStyle = '#92400e';
      c.fillText('คลิกบอร์ดนี้เพื่อฝากข้อความหรือขอบคุณเพื่อนร่วมทีม!', Ww / 2, 282);
    } else {
      var cw = 232, ch = 136, gapX = 16, gapY = 14, ox = 20, oy = 64;
      items.forEach(function (it, idx) {
        var col = idx % 3, row = Math.floor(idx / 3);
        var x = ox + col * (cw + gapX), y = oy + row * (ch + gapY);
        var pal = NOTE_COLORS.filter(function (p) { return p.id === it.color; })[0] || NOTE_COLORS[idx % NOTE_COLORS.length];
        c.save();
        c.translate(x + cw / 2, y + ch / 2);
        c.rotate(((idx % 3) - 1) * 0.025);
        c.fillStyle = 'rgba(15,23,42,0.22)'; c.fillRect(-cw / 2 + 4, -ch / 2 + 6, cw, ch);
        c.fillStyle = pal.bg; c.fillRect(-cw / 2, -ch / 2, cw, ch);
        c.strokeStyle = pal.bd; c.lineWidth = 2.5; c.strokeRect(-cw / 2, -ch / 2, cw, ch);
        /* Pushpin */
        c.fillStyle = '#dc2626'; c.beginPath(); c.arc(0, -ch / 2 + 10, 6, 0, Math.PI * 2); c.fill();
        /* Wrapped note text (up to 3 lines) */
        c.fillStyle = '#1e293b'; c.font = '700 17px "Segoe UI","Noto Sans Thai",sans-serif'; c.textAlign = 'left'; c.textBaseline = 'top';
        var txt = String(it.text || ''), l1 = txt.slice(0, 18), l2 = txt.slice(18, 36), l3 = txt.slice(36, 52) + (txt.length > 52 ? '…' : '');
        c.fillText(l1, -cw / 2 + 12, -ch / 2 + 24);
        if (l2) c.fillText(l2, -cw / 2 + 12, -ch / 2 + 48);
        if (l3) c.fillText(l3, -cw / 2 + 12, -ch / 2 + 72);
        c.fillStyle = '#475569'; c.font = '700 13px "Segoe UI","Noto Sans Thai",sans-serif';
        c.fillText('— ' + String(it.by || 'ทีม QE').slice(0, 14), -cw / 2 + 12, ch / 2 - 24);
        c.restore();
      });
    }
    stickyBoardTex.needsUpdate = true;
  }

  function updateTrophyShowcase() {
    var allOpen = taskCache._allOpen || [];
    var lateCount = allOpen.filter(function (t) { return t.late; }).length;
    var greenLines = 0, freshLines = 0, totalLines = LINES.length || 24, hasTracker = (taskCache._total || 0) > 0;
    LINES.forEach(function (b) { var st = liveStatus(b.no); if (st.level === 'green') greenLines++; if (st.fresh) freshLines++; });
    trophyState = { hasTracker: hasTracker, freshLines: freshLines, zeroDelay: hasTracker && lateCount === 0, allGreen: greenLines === totalLines, lateCount: lateCount, openCount: allOpen.length, greenLines: greenLines, totalLines: totalLines };
    if (trophyMeshes.delayCup) {
      trophyMeshes.delayCup.mat.color.set(trophyState.zeroDelay ? '#facc15' : '#94a3b8');
      trophyMeshes.delayCup.mat.emissive.set(trophyState.zeroDelay ? '#eab308' : '#1e293b');
      trophyMeshes.delayCup.mat.emissiveIntensity = trophyState.zeroDelay ? 0.5 : 0.08;
      trophyMeshes.delayCup.halo.visible = trophyState.zeroDelay;
    }
    if (trophyMeshes.oeeCup) {
      trophyMeshes.oeeCup.mat.color.set(trophyState.allGreen ? '#10b981' : '#94a3b8');
      trophyMeshes.oeeCup.mat.emissive.set(trophyState.allGreen ? '#059669' : '#1e293b');
      trophyMeshes.oeeCup.mat.emissiveIntensity = trophyState.allGreen ? 0.5 : 0.08;
      trophyMeshes.oeeCup.halo.visible = trophyState.allGreen;
    }
  }

  function launchFirework(fx, fy, fz) {
    if (!scene || !T || fireworks.length >= 6 || !motionOn()) return; /* without motion they would hang in the air */
    var cols = ['#f43f5e', '#facc15', '#38bdf8', '#4ade80', '#c084fc', '#fb923c'];
    var col = cols[Math.floor(Math.random() * cols.length)];
    var count = 26, pos = new Float32Array(count * 3), vel = [];
    for (var i = 0; i < count; i++) {
      pos[i * 3] = fx; pos[i * 3 + 1] = fy; pos[i * 3 + 2] = fz;
      var th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1), sp = 5.5 + Math.random() * 6.5;
      vel.push({ x: Math.sin(ph) * Math.cos(th) * sp, y: Math.cos(ph) * sp + 2.2, z: Math.sin(ph) * Math.sin(th) * sp });
    }
    var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    var mat = new T.PointsMaterial({ color: col, map: getDotTex(), size: 1.1, transparent: true, opacity: 1, depthWrite: false, toneMapped: false });
    var pts = new T.Points(geo, mat); scene.add(pts);
    fireworks.push({ pts: pts, vel: vel, age: 0, maxAge: 1.85 });
  }
  function burstInView(u, v, dist) { /* u, v: -1..1 across and up the picture */
    if (!scene || !T || !camera || fireworks.length >= 12) return;
    camera.updateMatrixWorld(); var o = new T.Vector3().setFromMatrixPosition(camera.matrixWorld), d = new T.Vector3(u, v, 0.5).unproject(camera).sub(o).normalize().multiplyScalar(dist).add(o);
    var cols = ['#f43f5e', '#facc15', '#38bdf8', '#4ade80', '#c084fc', '#fb923c'], still = !motionOn(), n = 90, pos = new Float32Array(n * 3), vel = [], R = dist * 0.17;
    for (var i = 0; i < n; i++) {
      var th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1), sp = R * (i % 3 ? 0.9 + Math.random() * 0.25 : 0.5), x = Math.sin(ph) * Math.cos(th) * sp, y = Math.cos(ph) * sp, z = Math.sin(ph) * Math.sin(th) * sp;
      pos[i * 3] = d.x + (still ? x : 0); pos[i * 3 + 1] = d.y + (still ? y : 0); pos[i * 3 + 2] = d.z + (still ? z : 0); vel.push({ x: x, y: y, z: z });
    }
    var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    var mat = new T.PointsMaterial({ color: cols[Math.floor(Math.random() * cols.length)], map: getDotTex(), size: dist * 0.04, transparent: true, opacity: 1, depthWrite: false, depthTest: false, fog: false, toneMapped: false });
    var pts = new T.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = 60; scene.add(pts); fireworks.push({ pts: pts, vel: vel, age: 0, maxAge: 2.4, still: still, drag: true, g: R * 0.35 });
  }
  function salvoInView() { [[-0.45, 0.45], [0.4, 0.55], [0, 0.3], [-0.65, 0.15], [0.62, 0.2], [0.05, 0.62], [-0.3, 0.5]].forEach(function (p, i) { setTimeout(function () { if (active) burstInView(p[0], p[1], 26); }, i * 320); }); }
  function triggerCelebrationSalvo() {
    playSfx('celebrate');
    salvoInView();
    showZoneBanner('🎆 จุดพลุฉลองให้ทีม QE Electronics!');
  }
  function stepFireworks(dt) {
    for (var i = fireworks.length - 1; i >= 0; i--) {
      var fw = fireworks[i]; fw.age += dt;
      if (fw.age >= fw.maxAge) { scene.remove(fw.pts); disposeObj3D(fw.pts); fireworks.splice(i, 1); continue; }
      if (fw.still) { fw.pts.material.opacity = Math.max(0, 1 - fw.age / fw.maxAge); continue; } /* motion is off: a picture that fades */
      var arr = fw.pts.geometry.attributes.position.array, kd = fw.drag ? Math.pow(0.12, dt) : 1;
      for (var j = 0; j < fw.vel.length; j++) {
        if (fw.drag) { fw.vel[j].x *= kd; fw.vel[j].z *= kd; fw.vel[j].y = fw.vel[j].y * kd - fw.g * dt; } else fw.vel[j].y -= 6.8 * dt;
        arr[j * 3] += fw.vel[j].x * dt; arr[j * 3 + 1] += fw.vel[j].y * dt; arr[j * 3 + 2] += fw.vel[j].z * dt;
      }
      fw.pts.geometry.attributes.position.needsUpdate = true;
      fw.pts.material.opacity = fw.drag ? Math.min(1, 2.2 * (1 - fw.age / fw.maxAge)) : Math.max(0, 1 - (fw.age / fw.maxAge));
    }
  }

  /* ---------- 📸 Photo Mode (1-Click Clean 3D Campus PNG Capture) ---------- */
  function captureCampusPhoto() {
    if (!renderer || !scene || !camera) return;
    playSfx('shutter');
    var fl = q('#viewVOffice .vo-flash');
    if (fl) { fl.classList.remove('pop'); void fl.offsetWidth; fl.classList.add('pop'); }
    try {
      if (fit.k < 1) renderer.setPixelRatio(baseRatio()); /* a photo always has the full size */
      renderer.render(scene, camera);
      var src = renderer.domElement, w = src.width || 1280, h = src.height || 720;
      var out = D.createElement('canvas'); out.width = w; out.height = h;
      var c = out.getContext('2d');
      c.drawImage(src, 0, 0, w, h);
      /* Sleek Frosted Watermark Badge in Bottom-Right Corner */
      var padX = Math.round(w * 0.02), bw = Math.min(430, Math.round(w * 0.42)), bh = 68;
      var bx = w - bw - padX, by = h - bh - padX;
      c.fillStyle = 'rgba(15,23,42,0.78)'; rr2d(c, bx, by, bw, bh, 14); c.fill();
      c.strokeStyle = 'rgba(125,211,252,0.55)'; c.lineWidth = 2; rr2d(c, bx, by, bw, bh, 14); c.stroke();
      var onCnt = actors.filter(function (a) { return a.online; }).length;
      var sDef = SEASON_DEFS.filter(function (s) { return s.id === seasonTheme; })[0];
      var d = new Date(), stamp = todayYmd() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
      c.fillStyle = '#ffffff'; c.font = '800 18px "Segoe UI","Noto Sans Thai",sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
      c.fillText('📸 QE Electronics · Siam Aisin 3D Campus', bx + 16, by + 23);
      c.fillStyle = '#bae6fd'; c.font = '600 13px "Segoe UI","Noto Sans Thai",sans-serif';
      c.fillText(stamp + ' · ' + (sDef ? sDef.label : '') + ' · ทีมออนไลน์ ' + onCnt + ' คน', bx + 16, by + 47);
      var url = out.toDataURL('image/png');
      var a = D.createElement('a'); a.href = url; a.download = 'QE-VirtualOffice-' + todayYmd().replace(/-/g, '') + '-' + pad(d.getHours()) + pad(d.getMinutes()) + '.png';
      D.body.appendChild(a); a.click(); a.remove();
      showZoneBanner('📸 บันทึกภาพแคมปัส 3 มิติ (PNG) เรียบร้อยแล้ว!');
    } catch (e) {
      showZoneBanner('⚠️ ไม่สามารถจับภาพได้บนเบราว์เซอร์นี้');
    }
    if (fit.k < 1) { renderer.setPixelRatio(baseRatio() * fit.k); renderer.render(scene, camera); }
  }

  /* ---------- Build Single-Row Office Desks (Benz Larger L-Desk Plain Nameplate + Team Dual Monitors + Swivel Chairs) ---------- */
  function ensureOfficeDesks(people) {
    if (!scene || !T) return; var chairs = null;
    people.forEach(function (p, idx) {
      var dk = p.deskKey;
      if (deskMeshes[dk]) { deskMeshes[dk].owner = p; return; }
      var slot = deskSlotFor(idx, people.length, p.isLeader);
      var g = new T.Group(); g.position.set(slot.x, 0.22, slot.z); g.rotation.y = slot.rotY;
      scene.add(g); if (!chairs) scene.add(chairs = new T.Group()); var dc = new T.Group(); dc.position.copy(g.position); dc.rotation.y = slot.rotY; chairs.add(dc); /* chairs of all desks together: one drawing */
      addContactAO(dc, 0, 0.02, 0.5, slot.isExec ? 7.6 : 7, 4.4, 0.5);

      function bx(w, h, d, col, x, y, z, opts) {
        var o = Object.assign({ color: col, roughness: 0.38, metalness: 0.08, envMapIntensity: 0.28 }, opts || {}), m = new T.Mesh(softBox(w, h, d, o), new T.MeshStandardMaterial(o));
        m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
      }

      var scrW = slot.isExec ? 2.85 : 2.1, scrH = slot.isExec ? 1.55 : 1.24;
      var secTex = makeSecondaryMonitorTex();
      if (slot.isExec) {
        /* Benz's larger L-shaped Rich Walnut Desk + 3 Monitors + Warm Desk Lamp + Plain "Benz" Nameplate */
        bx(5.6, 0.15, 2.2, '#8b5229', 0, 1.18, 0, { roughness: 0.32 });
        bx(1.9, 0.15, 3.4, '#8b5229', -2.75, 1.18, 1.5, { roughness: 0.32 });
        bx(5.4, 1.12, 0.24, '#1e293b', 0, 0.58, -0.95);
        bx(1.65, 1.12, 3.0, '#334155', -2.75, 0.58, 1.5);
        bx(0.1, 0.9, 0.1, '#d97706', -3.0, 1.65, 2.4, { metalness: 0.65 });
        var lShade = new T.Mesh(new T.ConeGeometry(0.32, 0.36, 14), new T.MeshBasicMaterial({ color: '#fde047', toneMapped: false })); lShade.position.set(-2.75, 2.05, 2.4); g.add(lShade);
        [-1, 1].forEach(function (side) {
          var sm = bx(1.68, 1.14, 0.09, '#0f172a', side * 2.12, 1.96, -0.35, { metalness: 0.45 }); sm.rotation.y = side * -0.35;
          var ss = new T.Mesh(new T.PlaneGeometry(1.56, 1.0), new T.MeshBasicMaterial({ map: secTex, toneMapped: false })); ss.position.z = 0.055; sm.add(ss);
        });
      } else {
        /* Team desk: three screens, like the leader's */
        bx(5.2, 0.14, 1.85, '#efdfc8', 0, 1.12, 0, { roughness: 0.5 });
        bx(1.5, 0.14, 2.9, '#efdfc8', -2.45, 1.12, 1.4, { roughness: 0.5 }); bx(1.3, 1.04, 0.12, '#8f7a64', -2.45, 0.53, 2.72); bx(0.12, 1.04, 2.5, '#8f7a64', -3.1, 0.53, 1.3); bx(0.95, 0.62, 0.9, '#cbb899', -2.5, 0.42, 1.9); [0.28, 0.56].forEach(function (dy) { bx(0.3, 0.04, 0.03, '#8f7a64', -2.5, dy, 2.37); }); bx(0.12, 1.08, 1.5, '#8f7a64', 2.35, 0.54, 0);
        [-1, 1].forEach(function (side) {
          var m2 = bx(1.5, 1.04, 0.09, '#0f172a', side * 1.78, 1.94, -0.36, { metalness: 0.45 }); m2.rotation.y = side * -0.35; bx(0.13, 0.4, 0.13, '#94a3b8', side * 1.78, 1.33, -0.42, { metalness: 0.7 });
          var m2Scr = new T.Mesh(new T.PlaneGeometry(1.39, 0.92), new T.MeshBasicMaterial({ map: secTex, toneMapped: false })); m2Scr.position.z = 0.055; m2.add(m2Scr);
        });
      }

      /* Detailed 5-Star Ergonomic Swivel Chair (clickable to sit + trigger Seat Actions!) */
      buildSwivelChair(dc, 0, slot.isExec ? 2.15 : 2.0, 0, p.color || '#4f46e5', slot.isExec, { x: slot.seatX, z: slot.seatZ, yaw: slot.seatYaw, deskKey: dk, label: '🪑 เก้าอี้โต๊ะ ' + p.nick }, 'desk');

      /* Uniform Clean Nameplate for EVERYONE (Benz plain just like teammates!) */
      var plq = makeSignSprite('🖥️ ' + p.nick, 'rgba(15,23,42,0.92)', '#ffffff', p.color || '#6366f1', 300, 62, 3.3);
      tapSign(plq, 'desk', dk);
      plq.position.set(0, slot.isExec ? 3.55 : 3.2, -0.45); g.add(plq);

      var kbY = slot.isExec ? 1.285 : 1.22; /* the larger desk is thicker: its keyboard used to be inside the table top */
      bx(1.2, 0.05, 0.42, '#0f172a', slot.isExec ? 0 : -0.2, kbY, 0.42);
      bx(0.24, 0.05, 0.34, '#334155', slot.isExec ? 0.88 : 0.54, kbY, 0.42);

      var mainX = 0;
      var mBezel = bx(scrW + 0.14, scrH + 0.14, 0.09, '#0f172a', mainX, 1.24 + scrH / 2 + 0.25, -0.52, { metalness: 0.45 });
      bx(0.16, 0.46, 0.16, '#94a3b8', mainX, 1.36, -0.52, { metalness: 0.7 });
      var sCv = D.createElement('canvas'); sCv.width = 512; sCv.height = 300;
      var sCtx = sCv.getContext('2d'), sTex = mkTex(sCv, 0, 0, true);
      var sFront = new T.Mesh(new T.PlaneGeometry(scrW, scrH), new T.MeshBasicMaterial({ map: sTex, toneMapped: false })); sFront.position.z = 0.055; sFront.userData = { voKind: 'desk', voRef: dk }; mBezel.add(sFront);
      mBezel.userData = { voKind: 'desk', voRef: dk };
      var backBadge = new T.Mesh(new T.BoxGeometry(0.42, 0.12, 0.02), new T.MeshStandardMaterial({ color: '#64748b', metalness: 0.75, roughness: 0.25 })); backBadge.position.set(0, 0.08, -0.05); mBezel.add(backBadge);
      interactables.push(sFront, mBezel);

      var decorG = new T.Group(); g.add(decorG);
      var auraG = new T.Group(); g.add(auraG);
      var ledAuraMat = new T.MeshBasicMaterial({ color: '#22c55e', toneMapped: false });
      var ledBar = new T.Mesh(new T.BoxGeometry(slot.isExec ? 4.9 : 4.5, 0.08, 0.08), ledAuraMat);
      ledBar.position.set(0, slot.isExec ? 1.18 : 1.12, slot.isExec ? 1.12 : 0.94); g.add(ledBar);
      addCollider(slot.x - (slot.isExec ? 2.8 : 2.6), slot.x + (slot.isExec ? 2.8 : 2.6), slot.z - 1.05, slot.z + 1.05, 3);
      deskMeshes[dk] = { group: g, slot: slot, screenCtx: sCtx, screenTex: sTex, screenMesh: sFront, decorGroup: decorG, auraGroup: auraG, ledAuraMat: ledAuraMat, auraKey: '', decorStyle: '', owner: p };
      mergeStill(g, [decorG, auraG], [ledAuraMat], [sFront, mBezel].concat(interactables));
      refreshDeskScreenTexture(dk);
    });
    if (chairs) mergeStill(chairs, [], [], interactables);
  }

  /* Live 3D Task Aura on each Office Desk (file stack + LED aura bar synced from real Tracker tasks!) */
  function updateDeskTaskAura(deskKey, actor) {
    var dm = deskMeshes[deskKey]; if (!dm || !dm.auraGroup) return;
    var openN = (actor.tasks && actor.tasks.open) || 0, lateN = (actor.tasks && actor.tasks.late) || 0;
    var ak = openN + ':' + lateN;
    if (dm.auraKey === ak) return; dm.auraKey = ak;
    while (dm.auraGroup.children.length) { var ch = dm.auraGroup.children[0]; dm.auraGroup.remove(ch); disposeObj3D(ch); }
    interactables = interactables.filter(function (m) { return !(m.userData && m.userData.voKind === 'actor-aura' && m.userData.voRef === actor.id); });
    var col = lateN > 0 ? '#ef4444' : (openN > 0 ? '#38bdf8' : '#22c55e');
    dm.ledAuraMat.color.set(col);
    dm.lateCount = lateN;
    var y = dm.slot.isExec ? 1.26 : 1.2, fx = dm.slot.isExec ? 2.15 : 1.65, fz = 0.52;
    var stackN = Math.min(5, Math.max(0, openN));
    for (var i = 0; i < stackN; i++) {
      var fc = (i === stackN - 1 && lateN > 0) ? '#dc2626' : (i % 2 === 0 ? '#3b82f6' : '#cbd5e1');
      var fMesh = new T.Mesh(new T.BoxGeometry(0.62, 0.08, 0.48), new T.MeshStandardMaterial({ color: fc, roughness: 0.45 }));
      fMesh.position.set(fx, y + 0.04 + i * 0.085, fz); fMesh.rotation.y = (i - 1) * 0.1;
      fMesh.userData = { voKind: 'actor-aura', voRef: actor.id }; dm.auraGroup.add(fMesh); interactables.push(fMesh);
    }
    if (lateN > 0) {
      var bdg = makeSignSprite('🔥 ' + lateN + ' Delay', 'rgba(185,28,28,0.94)', '#ffffff', '#fca5a5', 200, 52, 2.0);
      bdg.position.set(fx, y + 0.85 + stackN * 0.08, fz); dm.auraGroup.add(bdg);
    }
  }

  function updateDeskDecor3D(deskKey, style, pet) { /* pet: a friend stands beside this desk */
    var dm = deskMeshes[deskKey]; if (!dm) return;
    var own = deskOf(deskKey), list = own && own.on ? fitDesk(own.it, dm.slot.isExec, !!pet && pet !== 'none') : null, key = list ? JSON.stringify([list, own.m]) : style;
    dm.petUp = list && list.some(function (a) { return a[0] === 'bed' && a[1] === 45; }) ? 0.13 : 0;
    if (dm.decorStyle === key) return; dm.decorStyle = key;
    while (dm.decorGroup.children.length) { var ch0 = dm.decorGroup.children[0]; dm.decorGroup.remove(ch0); disposeObj3D(ch0); }
    if (list) { paintDesk(dm, list, own.m); return; }
    if (style === 'minimal') return;
    var ex = dm.slot.isExec, p = newPen(1); paintDecor(p, style, ex ? -2.2 : -1.7, ex ? 1.42 : 1.0, ex ? 1.255 : 1.19, ex ? 0.45 : 0.4); penMesh(p, dm.decorGroup, true);
  }

  function mixRGB(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
  function soft(a, b, v) { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); }
  /* ---------- v281, v306: a friend beside the desk. Parts: b body, h head, t tail (each one mesh), a glass bowl for the fish ---------- */
  function buildBuddy(id) {
    var g = new T.Group(), fig = new T.Group(), b = newPen(1), h = newPen(1), t = newPen(1), e = { g: g, fig: fig, id: id, seed: Math.random() * 6, hopT: 0 }, i; g.add(fig);
    function grp(x, y, z) { var o = new T.Group(); o.position.set(x, y, z); fig.add(o); return o; }
    addContactAO(g, 0, 0.02, 0, 1.4, 1.4, 0.7);
    if (id === 'cat' || id === 'shiba') {
      var cat = id === 'cat', m = cat ? '#cf8240' : '#c08347', w = cat ? '#efe2d0' : '#f1e6d6', M = lin(m), WH = lin(w), D0 = lin(cat ? '#8f4617' : '#8f5a2a'), eye = '#15100d', S = cat ? 1 : 1.12;
      /* the coat: stripes of the tabby, the white front of the shiba */
      var coat = function (x, y, z, c) { var k = cat ? soft(0.25, 0.75, Math.sin(y * 40 + Math.abs(x) * 10 - z * 9)) * soft(0.16, 0.02, z) * 0.72 : soft(0.35, 0.75, y) * soft(0.02, -0.16, z) * 0.35; c = mixRGB(c, D0, k); return mixRGB(c, WH, soft(cat ? 0.13 : 0.06, cat ? 0.19 : 0.16, z) * soft(0.13, 0.07, Math.abs(x)) * soft(0.72, 0.62, y)); };
      use(b, 'fur'); use(h, 'fur'); use(t, 'fur'); b.tint = coat;
      paint(b, 'skull', m, [0, 0.27 * S, -0.1], [-14, 0, 0], [0.2 * S, 0.27 * S, 0.23 * S]); paint(b, 'skull', m, [0, 0.42 * S, 0.0], [-20, 0, 0], [0.145 * S, 0.27 * S, 0.15 * S]); paint(b, 'orb', m, [0, 0.62 * S, 0.045], [18, 0, 0], [0.105 * S, 0.14 * S, 0.105 * S]);
      [-1, 1].forEach(function (s) {
        paint(b, 'orb', m, [s * 0.155 * S, 0.17 * S, -0.03], [-8, 0, s * 6], [0.1 * S, 0.165 * S, 0.185 * S]); b.tint = null; paint(b, limb([[s * 0.07 * S, 0.5 * S, 0.03, 0.012], [s * 0.084 * S, 0.44 * S, 0.066, 0.056 * S], [s * 0.088 * S, 0.24 * S, 0.135, 0.048 * S], [s * 0.088 * S, 0.06, 0.15, 0.041 * S]], 9, 2), function (y) { return mixRGB(M, WH, soft(cat ? 0.16 : 0.24, 0.07, y)); });
        paint(b, 'ball', w, [s * 0.088 * S, 0.034, 0.18], 0, [0.052 * S, 0.034, 0.074 * S]); paint(b, 'ball', w, [s * 0.18 * S, 0.034, 0.12], [0, s * 10, 0], [0.056 * S, 0.034, 0.098 * S]); b.tint = coat;
      });
      b.tint = null; use(b, 'cloth'); paint(b, 'ring', cat ? '#1d5fa8' : '#a52a2a', [0, 0.665 * S, 0.055], [72, 0, 0], [0.105 * S, 0.105 * S, 0.17]); use(b, 'gold'); paint(b, 'bead', '#d9a520', [0, 0.632 * S, 0.165 * S], 0, 0.026);
      /* head, origin at the neck */
      h.tint = cat ? function (x, y, z, c) { var k = y > 0.17 ? soft(0.35, 0.8, Math.cos(x * 62)) * soft(0.17, 0.23, y) * 0.75 : soft(0.4, 0.8, Math.sin(y * 78)) * soft(0.085, 0.12, Math.abs(x)) * 0.6; c = mixRGB(c, D0, k); return mixRGB(c, WH, soft(0.105, 0.065, y) * soft(0.02, 0.09, z) * soft(0.11, 0.05, Math.abs(x))); }
        : function (x, y, z, c) { var a = soft(0.15, 0.1, y) * soft(-0.02, 0.07, z), q0 = soft(0.05, 0.0, Math.hypot(Math.abs(x) - 0.062, (y - 0.215) * 1.3)) * soft(0.04, 0.1, z); return mixRGB(c, WH, Math.min(1, a + q0)); };
      if (cat) {
        paint(h, 'skull', m, [0, 0.145, 0], 0, [0.165, 0.142, 0.15]); [-1, 1].forEach(function (s) { paint(h, 'ball', w, [s * 0.036, 0.094, 0.13], 0, [0.044, 0.034, 0.036]); }); paint(h, 'ball', w, [0, 0.068, 0.118], 0, [0.036, 0.026, 0.034]); h.tint = null;
        [-1, 1].forEach(function (s) { paint(h, 'cone', m, [s * 0.103, 0.288, -0.01], [-6, s * 14, s * -17], [0.062, 0.125, 0.03]); paint(h, 'cone', '#c98a78', [s * 0.102, 0.279, 0.006], [-2, s * 14, s * -17], [0.04, 0.092, 0.024]); });
        use(h, 'gloss'); [-1, 1].forEach(function (s) { paint(h, 'ball', '#2a1a10', [s * 0.066, 0.166, 0.124], [0, s * 24, s * 8], [0.031, 0.027, 0.018]); paint(h, 'ball', '#a9a83a', [s * 0.067, 0.166, 0.128], [0, s * 24, s * 8], [0.026, 0.0235, 0.018]); paint(h, 'bead', '#070605', [s * 0.0695, 0.166, 0.14], [0, s * 24, 0], [0.0075, 0.0195, 0.008]); paint(h, 'bead', '#ffffff', [s * 0.0695 - 0.007, 0.175, 0.1445], 0, 0.0045); });
        paint(h, 'bead', '#b0605a', [0, 0.115, 0.163], 0, [0.015, 0.01, 0.01]); use(h, 'plastic'); [-1, 1].forEach(function (s) { paint(h, limb([[0, 0.104, 0.166, 0.0028], [s * 0.012, 0.09, 0.165, 0.0028], [s * 0.034, 0.088, 0.158, 0.0024]], 4), '#4a2a22'); [0.012, 0, -0.012].forEach(function (y) { paint(h, limb([[s * 0.05, 0.096 + y * 0.6, 0.156, 0.0022], [s * 0.19, 0.1 + y * 2.2, 0.13, 0.001]], 3), '#f7f4ee'); }); });
        t.tint = function (x, y, z, c) { return mixRGB(c, D0, soft(0.1, 0.6, Math.sin((x - z) * 34)) * 0.75); }; paint(t, limb([[0, -0.02, 0, 0.05], [0.12, -0.05, -0.06, 0.05], [0.25, -0.06, 0.03, 0.047], [0.27, -0.06, 0.2, 0.043], [0.18, -0.06, 0.33, 0.03]], 9, 4), m);
      } else {
        paint(h, 'skull', m, [0, 0.165, 0], 0, [0.17, 0.158, 0.16]); [-1, 1].forEach(function (s) { paint(h, 'orb', m, [s * 0.078, 0.118, 0.035], 0, [0.092, 0.08, 0.098]); }); h.tint = null; paint(h, limb([[0, 0.135, 0.1, 0.075], [0, 0.118, 0.185, 0.053], [0, 0.112, 0.225, 0.036]], 10, 2), w); paint(h, 'ball', w, [0, 0.108, 0.222], 0, [0.038, 0.032, 0.026]); paint(h, 'ball', m, [0, 0.166, 0.14], [22, 0, 0], [0.032, 0.022, 0.066]);
        [-1, 1].forEach(function (s) { paint(h, 'cone', m, [s * 0.108, 0.325, -0.015], [-8, s * 10, s * -13], [0.058, 0.12, 0.034]); paint(h, 'cone', '#e4c0a2', [s * 0.107, 0.314, 0.004], [-4, s * 10, s * -13], [0.036, 0.085, 0.026]); });
        use(h, 'gloss'); paint(h, 'bead', '#14100f', [0, 0.136, 0.252], 0, [0.022, 0.016, 0.014]); [-1, 1].forEach(function (s) { paint(h, 'bead', eye, [s * 0.064, 0.186, 0.144], [0, s * 24, s * 14], [0.02, 0.0175, 0.012]); paint(h, 'bead', '#ffffff', [s * 0.064 - 0.005, 0.193, 0.1555], 0, 0.0042); });
        use(h, 'plastic'); [-1, 1].forEach(function (s) { paint(h, limb([[0, 0.122, 0.255, 0.003], [s * 0.012, 0.1, 0.25, 0.0034], [s * 0.05, 0.097, 0.212, 0.0034], [s * 0.074, 0.116, 0.17, 0.0024]], 4, 2), '#2a1a14'); }); paint(h, 'ball', '#c9606a', [0, 0.083, 0.226], [24, 0, 0], [0.019, 0.026, 0.008]);
        paint(t, limb([[0, 0, 0, 0.05], [0, 0.14, -0.1, 0.075], [0.03, 0.3, -0.08, 0.085], [0.06, 0.34, 0.05, 0.075], [0.08, 0.25, 0.11, 0.03]], 10, 3), m); paint(t, 'ball', w, [0.075, 0.27, 0.085], 0, [0.05, 0.06, 0.05]);
      }
      e.head = grp(0, 0.66 * S, 0.055); e.tail = grp(0, cat ? 0.12 : 0.3, cat ? -0.28 : -0.32);
    } else if (id === 'bot') {
      var W1 = '#eceff2', DK = '#23272e', CY = '#59d6f2';
      use(b, 'gloss'); paint(b, tube([[0.62, 0.05], [0.605, 0.13], [0.55, 0.195], [0.44, 0.225], [0.32, 0.212], [0.22, 0.165], [0.18, 0.11]], { ez: 0.9, na: 26 }), W1); use(b, 'dark'); paint(b, tube([[0.2, 0.13], [0.15, 0.12], [0.1, 0.075], [0.09, 0.02]], { ez: 0.9 }), DK); use(b, 'gloss', CY, 1); paint(b, 'can', CY, [0, 0.092, 0], 0, [0.07, 0.012, 0.063]); paint(b, 'ring', CY, [0, 0.33, 0.189], [-6, 0, 0], [0.034, 0.034, 0.05]);
      use(b, 'dark'); [['Q', -0.052], ['E', 0.055]].forEach(function (L) { GLYPH[L[0]].forEach(function (row, r) { row.split('').forEach(function (c, k) { if (c === '#') { var x = L[1] + (k - row.length / 2 + 0.5) * 0.02, y = 0.49 - r * 0.02; paint(b, 'box', NAVY, [x, y, 0.9 * Math.sqrt(Math.max(0, Math.pow(radAt([[0.55, 0.195], [0.44, 0.225], [0.32, 0.212]], y), 2) - x * x)) + 0.001], 0, [0.0215, 0.0215, 0.008]); } }); }); });
      [-1, 1].forEach(function (s) { use(b, 'dark'); paint(b, 'ball', DK, [s * 0.225, 0.5, 0], 0, 0.04); paint(b, limb([[s * 0.235, 0.49, 0, 0.026], [s * 0.292, 0.4, 0.02, 0.026]], 8), DK); use(b, 'gloss'); paint(b, limb([[s * 0.286, 0.41, 0.018, 0.034], [s * 0.3, 0.34, 0.07, 0.04], [s * 0.285, 0.29, 0.13, 0.032]], 10, 2), W1); use(b, 'dark'); paint(b, 'ball', DK, [s * 0.28, 0.275, 0.152], 0, [0.03, 0.032, 0.03]); });
      use(h, 'dark'); paint(h, 'can', DK, [0, 0.02, 0], 0, [0.06, 0.06, 0.06]); use(h, 'gloss'); paint(h, 'skull', W1, [0, 0.2, 0], 0, [0.27, 0.185, 0.205]); paint(h, 'skull', '#0b0e14', [0, 0.195, 0.06], 0, [0.228, 0.142, 0.162]);
      use(h, 'gloss', CY, 1); [-1, 1].forEach(function (s) { paint(h, 'ball', CY, [s * 0.085, 0.205, 0.206], [0, s * 20, 0], [0.026, 0.04, 0.012]); }); paint(h, limb([[-0.036, 0.142, 0.205, 0.006], [0, 0.13, 0.209, 0.006], [0.036, 0.142, 0.205, 0.006]], 5, 2), CY);
      use(h, 'plastic'); [-1, 1].forEach(function (s) { paint(h, 'can', '#c3cad3', [s * 0.268, 0.2, 0], [0, 0, 90], [0.062, 0.04, 0.062]); }); use(h, 'metal'); paint(h, limb([[0.12, 0.35, -0.02, 0.008], [0.135, 0.47, -0.02, 0.006]], 6), '#aab2bd'); use(h, 'gloss', CY, 1); paint(h, 'bead', CY, [0.136, 0.482, -0.02], 0, 0.02);
      e.head = grp(0, 0.61, 0); e.float = 1;
    } else if (id === 'fish') {
      use(b, 'wood'); paint(b, 'can', '#8d6440', [0, 0.52, 0], 0, [0.36, 0.05, 0.36]); [45, 135, 225, 315].forEach(function (a) { var s = Math.sin(a * RAD), c = Math.cos(a * RAD); paint(b, limb([[s * 0.24, 0.5, c * 0.24, 0.026], [s * 0.3, 0.01, c * 0.3, 0.02]], 8), '#7a5535'); }); use(b, 'metal'); paint(b, 'ring', '#8f969f', [0, 0.2, 0], [90, 0, 0], [0.272, 0.272, 0.07]);
      use(b, 'clay'); paint(b, 'dome', '#cbb48c', [0, 0.592, 0], 0, [0.225, 0.055, 0.225]); [[-0.12, 0.05, '#7f8791', 0.045], [0.13, -0.06, '#a39a8c', 0.05], [0.03, 0.14, '#6d7680', 0.032], [0.07, 0.07, '#b7ab97', 0.026], [-0.06, -0.02, '#8f8a80', 0.03]].forEach(function (r) { paint(b, 'bead', r[2], [r[0], 0.635, r[1]], [0, r[0] * 400, 0], [r[3], r[3] * 0.65, r[3] * 0.85]); });
      use(b, 'leaf'); for (i = 0; i < 9; i++) { var px = -0.12 + (i % 3) * 0.028 + (i > 5 ? 0.22 : 0), pz = -0.12 + (i * 5 % 7) * 0.012, ph = 0.2 + (i * 7 % 5) * 0.038; paint(b, limb([[px, 0.62, pz, 0.008], [px + 0.02, 0.62 + ph * 0.5, pz + 0.008, 0.011], [px - 0.014 + (i % 2) * 0.03, 0.62 + ph, pz, 0.002]], 4, 2), i % 2 ? '#2f6e3c' : '#4a8a45'); }
      use(h, 'gloss'); h.tint = function (x, y, z, c) { return mixRGB(c, lin('#f2d9b4'), soft(-0.01, -0.045, y) * 0.75); }; paint(h, limb([[0, 0, 0.108, 0.008], [0, 0, 0.085, 0.032], [0, 0.003, 0.03, 0.05], [0, 0.002, -0.03, 0.042], [0, 0, -0.09, 0.016]], 12, 3), '#e2641a'); h.tint = null;
      [-1, 1].forEach(function (s) { paint(h, 'bead', '#f4e6c8', [s * 0.034, 0.012, 0.074], 0, 0.0125); paint(h, 'bead', '#0e0b0a', [s * 0.041, 0.0125, 0.077], 0, 0.0085); paint(h, 'ball', '#ee8a3a', [s * 0.054, -0.026, 0.02], [20, s * 40, s * 40], [0.03, 0.004, 0.02]); });
      paint(h, 'ball', '#ee8a3a', [0, 0.056, -0.005], [-20, 0, 0], [0.004, 0.034, 0.046]); [-1, 1].forEach(function (s) { paint(h, 'ball', '#ee8a3a', [0, s * 0.032, -0.135], [s * -32, 0, 0], [0.004, 0.024, 0.062]); });
      e.head = grp(0, 0.92, 0); e.swim = 1;
      var gp = b.glass = newPen(1); paint(gp, new T.SphereGeometry(0.352, 28, 12, 0, Math.PI * 2, 0.98, Math.PI - 1.34), '#7fb6cc', [0, 0.91, 0]); paint(gp, new T.SphereGeometry(0.365, 28, 18, 0, Math.PI * 2, 0.77, Math.PI - 1.13), '#d5e6ee', [0, 0.91, 0]); paint(gp, 'ring', '#eef5f9', [0, 1.172, 0], [90, 0, 0], [0.258, 0.258, 0.11]);
    } else { /* cactus */
      use(b, 'ceramic'); paint(b, facet([[0.33, 0.225], [0.2, 0.245], [0, 0.155]], 8), '#eef0f1'); use(b, 'clay'); paint(b, 'can', '#4a3a2c', [0, 0.312, 0], 0, [0.205, 0.02, 0.205]); for (i = 0; i < 12; i++) paint(b, 'bead', i % 2 ? '#cfc8bb' : '#a49c8e', [Math.sin(i * 2.4) * (0.09 + (i % 4) * 0.028), 0.326, Math.cos(i * 2.4) * (0.09 + (i % 4) * 0.028)], 0, [0.024, 0.014, 0.02]);
      var col = function (y) { return mixRGB(lin('#2f5d38'), lin('#5c8f55'), soft(0, 0.7, y)); }; use(h, 'leaf');
      paint(h, ribbed([[0.72, 0.004], [0.705, 0.06], [0.66, 0.112], [0.56, 0.145], [0.36, 0.152], [0.14, 0.142], [0, 0.128]], 12, 0.17), col);
      [[1, 0.27, 0.24, 0.5], [-1, 0.38, 0.21, 0.6]].forEach(function (a) { paint(h, limb([[a[0] * 0.12, a[1], 0, 0.05], [a[0] * a[2], a[1] + 0.012, 0, 0.056], [a[0] * (a[2] + 0.02), a[1] + 0.09, 0, 0.056], [a[0] * (a[2] + 0.018), a[3], 0, 0.046], [a[0] * (a[2] + 0.018), a[3] + 0.03, 0, 0.012]], 10, 3), col); });
      use(h, 'plastic'); for (i = 0; i < 12; i++) [0.62, 0.5, 0.38, 0.26, 0.14].forEach(function (y, k) { var a = i * 30 * RAD, r = radAt([[0.72, 0.004], [0.705, 0.06], [0.66, 0.112], [0.56, 0.145], [0.36, 0.152], [0.14, 0.142], [0, 0.128]], y) * 1.0; if ((i + k) % 2) return; [-0.35, 0, 0.35].forEach(function (d) { paint(h, limb([[Math.sin(a) * r, y, Math.cos(a) * r, 0.0028], [Math.sin(a + d) * (r + 0.036), y + 0.012, Math.cos(a + d) * (r + 0.036), 0.0006]], 3), '#e9e2c8'); }); });
      use(h, 'silk'); for (i = 0; i < 8; i++) paint(h, 'ball', i % 2 ? '#d9628a' : '#e58aa8', [0.02 + Math.sin(i * 45 * RAD) * 0.034, 0.742, Math.cos(i * 45 * RAD) * 0.034], [Math.cos(i * 45 * RAD) * 42, 0, Math.sin(i * 45 * RAD) * -42], [0.017, 0.034, 0.009]); paint(h, 'bead', '#e8c33e', [0.02, 0.742, 0], 0, 0.016);
      e.head = grp(0, 0.31, 0); e.sway = 1;
    }
    penMesh(b, fig, true); penMesh(h, e.head, id !== 'fish'); if (e.tail) penMesh(t, e.tail, false);
    return e;
  }
  /* A pot with flat sides [height, radius], and a plant with ribs: n ribs, d = how deep */
  function facet(prof, n) {
    var p = [], idx = [], i, j; for (j = 0; j < prof.length - 1; j++) for (i = 0; i < n; i++) { var a = (i + (j % 2) * 0.5) / n * Math.PI * 2, b = a + Math.PI * 2 / n, A = prof[j], B = prof[j + 1], m = (a + b) / 2, k = p.length / 3, up = [a, b, m, m - Math.PI * 2 / n]; p.push(Math.sin(a) * A[1], A[0], Math.cos(a) * A[1], Math.sin(b) * A[1], A[0], Math.cos(b) * A[1], Math.sin(m) * B[1], B[0], Math.cos(m) * B[1], Math.sin(a) * A[1], A[0], Math.cos(a) * A[1], Math.sin(up[2]) * B[1], B[0], Math.cos(up[2]) * B[1], Math.sin(up[3]) * B[1], B[0], Math.cos(up[3]) * B[1]); idx.push(k, k + 2, k + 1, k + 3, k + 5, k + 4); }
    return makeGeo(p, null, idx);
  }
  function ribbed(prof, n, d) {
    var p = [], idx = [], N = n * 4, i, j; prof.forEach(function (r) { for (i = 0; i < N; i++) { var a = i / N * Math.PI * 2, q0 = r[1] * (1 - d * (0.5 - 0.5 * Math.cos(a * n))); p.push(Math.sin(a) * q0, r[0], Math.cos(a) * q0); } });
    for (j = 0; j < prof.length - 1; j++) for (i = 0; i < N; i++) { var a0 = j * N + i, a1 = j * N + (i + 1) % N; idx.push(a0, a0 + N, a1 + N, a0, a1 + N, a1); } return makeGeo(p, null, idx);
  }

  /* ---------- v306: people with real proportions ----------
     A person is ONE skinned mesh (clothes, skin and shoes: a colour, a roughness and a metalness per corner) on eleven bones, plus the head.
     Outfits are still painted on the round trunk of the earlier versions (heights 0.54-1.6, radius about 0.4): bodyWarp() turns that trunk into shoulders, chest, waist
     and hips, headWarp() does the same for the ball the hair styles were drawn on. So every saved outfit, hair style and hat fits the new body. */
  var HEAD_Y = 2.43, HIP_Y = 1.36, KNEE_Y = 0.745, SHO_X = 0.284, SHO_F = 0.25, SHO_Y = 2.045, ELB_Y = 1.57, GRIP_Y = 1.08, HIP_X = 0.116, EX = 1.1, EZ = 0.8, CLEAN_COL = '#d2dae2';
  /* how things take the light: roughness, metalness, strength of the reflection */
  var MT = { cloth: [0.84, 0, 0.22], silk: [0.45, 0, 0.35], skin: [0.56, 0, 0.26], hair: [0.46, 0.05, 0.4], leather: [0.36, 0, 0.45], metal: [0.3, 0.85, 0.95], gold: [0.24, 0.9, 1], plastic: [0.42, 0.02, 0.4], gloss: [0.14, 0.05, 0.75], ceramic: [0.2, 0, 0.5], leaf: [0.68, 0, 0.24], wood: [0.55, 0, 0.3], fur: [0.95, 0, 0.14], paper: [0.92, 0, 0.12], clay: [0.88, 0, 0.16], dark: [0.55, 0.1, 0.35] };
  function use(pen, k, glow, day) { pen.rm = MT[k]; pen.em = glow ? lin(glow).concat(day ? 0 : 1) : null; return pen; } /* glow: light of its own, only after dark unless day is set */
  function skinPen(warp) { var p = newPen(1); p.b = []; p.w = []; p.warp = warp || null; p.rig = toBone(0); return p; }
  function toBone(i) { return function (y, p) { p.b.push(i, 0, 0, 0); p.w.push(1, 0, 0, 0); }; }
  function toJoint(i, y0, h) { return function (y, p) { var t = Math.max(0, Math.min(1, (y0 + h - y) / (2 * h))); t = t * t * (3 - 2 * t); p.b.push(i, i + 1, 0, 0); p.w.push(1 - t, t, 0, 0); }; } /* soft at the elbow and the knee */
  function rows(prof) { var o = [prof[0]], i, k; for (i = 1; i < prof.length; i++) { var a = prof[i - 1], b = prof[i], n = Math.ceil((a[0] - b[0]) / 0.075); for (k = 1; k <= n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } return o; }
  var TORSO = rows([[1.585, 0.1], [1.56, 0.22], [1.5, 0.315], [1.4, 0.372], [1.24, 0.395], [1.02, 0.405], [0.84, 0.432], [0.72, 0.45], [0.69, 0.43]]);
  var COAT = rows([[1.585, 0.1], [1.56, 0.23], [1.5, 0.33], [1.4, 0.388], [1.24, 0.412], [1.02, 0.424], [0.8, 0.46], [0.56, 0.52], [0.54, 0.5]]); /* reaches below the hips */
  /* painted height -> real height, half the width, front, back */
  var TRUNK = [[[1.64, 2.262, 0.078, 0.074, 0.084], [1.585, 2.212, 0.086, 0.08, 0.092], [1.555, 2.182, 0.13, 0.094, 0.11], [1.5, 2.118, 0.24, 0.114, 0.13], [1.4, 2.03, 0.286, 0.15, 0.15], [1.24, 1.84, 0.272, 0.17, 0.15], [1.02, 1.6, 0.242, 0.152, 0.132], [0.84, 1.42, 0.246, 0.15, 0.142], [0.69, 1.262, 0.262, 0.154, 0.16], [0.5, 1.03, 0.29, 0.184, 0.178]],
    [[1.64, 2.262, 0.066, 0.064, 0.072], [1.585, 2.212, 0.074, 0.07, 0.08], [1.555, 2.182, 0.112, 0.082, 0.096], [1.5, 2.118, 0.206, 0.104, 0.116], [1.4, 2.03, 0.25, 0.146, 0.138], [1.24, 1.84, 0.238, 0.188, 0.136], [1.02, 1.6, 0.208, 0.142, 0.12], [0.84, 1.42, 0.232, 0.142, 0.142], [0.69, 1.262, 0.26, 0.15, 0.164], [0.5, 1.03, 0.29, 0.182, 0.18]]], trunkT = [];
  function trunkOf(f) { /* the list above as a smooth line, 116 steps */
    if (trunkT[f]) return trunkT[f]; var L = TRUNK[f], o = [], i, k;
    for (i = 0; i <= 115; i++) {
      var y = 0.5 + i * 0.01, n = 1; while (n < L.length - 1 && L[n][0] > y) n++; var a = L[n - 1], b = L[n], p = L[n - 2] || a, q0 = L[n + 1] || b, h = a[0] - b[0], t = Math.max(0, Math.min(1, (a[0] - y) / h)), r = [];
      for (k = 1; k < 5; k++) { var m0 = p === a ? (b[k] - a[k]) / h : (b[k] - p[k]) / (p[0] - b[0]), m1 = q0 === b ? (b[k] - a[k]) / h : (q0[k] - a[k]) / (a[0] - q0[0]), t2 = t * t, t3 = t2 * t; r.push((2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * h * m0 + (3 * t2 - 2 * t3) * b[k] + (t3 - t2) * h * m1); }
      o.push(r);
    }
    return (trunkT[f] = o);
  }
  function bodyWarp(prof, fem, ease) {
    var L = trunkOf(fem ? 1 : 0); ease = ease || 0;
    return function (x, y, z, o) {
      var u = x / EX, w = z / EZ, r = Math.sqrt(u * u + w * w) || 1e-6, r0 = radAt(prof, y), s = u / r, c = w / r, up = r - r0, v = Math.max(0, Math.min(114.999, (y - 0.5) * 100)), i = v | 0, f = v - i, a = L[i], b = L[i + 1], F = c > 0 ? 2 : 3;
      var X = (s < 0 ? -1 : 1) * Math.pow(Math.abs(s), 0.88) * (a[1] + (b[1] - a[1]) * f + ease), Z = (c < 0 ? -1 : 1) * Math.pow(Math.abs(c), 0.88) * (a[F] + (b[F] - a[F]) * f + ease), k = up < 0 ? r / r0 : 1, l = up > 0 ? up * 0.62 : 0;
      o[0] = X * k + s * l; o[1] = a[0] + (b[0] - a[0]) * f; o[2] = Z * k + c * l - 0.012;
    };
  }
  /* The ball of radius 0.54 becomes a head: narrow, longer at the back, a chin in front */
  function headWarp(fem) {
    var jaw = fem ? 0.3 : 0.25;
    return function (x, y, z, o) {
      var t = Math.max(0, Math.min(1, -y / 0.54)), d = y < -0.56 ? Math.max(0, 1 + (y + 0.56) / 0.3) : 1; t = t * t * d;
      o[0] = x * (fem ? 0.232 : 0.238) * (1 - jaw * t); o[1] = y * 0.35; o[2] = z > 0 ? z * 0.292 * (1 + 0.62 * t) : z * 0.318 * (1 - 0.46 * t);
    };
  }
  /* a place on the body: angle from the front in degrees, height -> [x, y, z] and the turn that makes a flat piece lie on it */
  function onBody(prof, a, y, lift) {
    var r = radAt(prof, y) + (lift || 0), s = Math.sin(a * RAD), c = Math.cos(a * RAD);
    return { at: [s * r * EX, y, c * r * EZ], rot: [0, Math.atan2(s * EZ, c * EX) / RAD, 0] };
  }
  /* Letters, 5 high */
  var GLYPH = { Q: ['####', '#..#', '#..#', '#.##', '####', '...#'], E: ['###', '#..', '##.', '#..', '###'], S: ['###', '#..', '###', '..#', '###'], D: ['##.', '#.#', '#.#', '#.#', '##.'], A: ['.#.', '#.#', '###', '#.#', '#.#'], I: ['#', '#', '#', '#', '#'], N: ['#..#', '##.#', '#.##', '#..#', '#..#'] };
  /* What each outfit is made of. col = the picked colour, trim = the same for the uniforms: there it is only the neck strap. o has the tools (see buildAvatarMesh3D).
     tuck: shirt inside the trousers with a belt; pants: the colour that belongs to the outfit, null = one of the four of the company; own: trousers cannot be chosen */
  var FIT = {
    shirt: { main: function (c) { return c; }, pants: '#28324a', shoe: 'office', tuck: 1, watch: 1,
      body: function (o) { o.front(o.main, 0.86); o.pocket(1, 1.33, 1.17, lt(o.main, 0.07)); o.collar(lt(o.main, 0.3)); o.badge(); }, cuff: function (c) { return lt(c, 0.3); } },
    shop: { main: function () { return '#cdc8bc'; }, pants: null, shoe: 'safety', short: 1,
      body: function (o) {
        var m = o.main; o.pat(-180, 180, 0.795, 0.69, dk(m, 0.08), 0.014); o.front(m, 0.69); [-1, 1].forEach(function (s) { o.pocket(s, 1.31, 1.12, m, 1); o.pat(s > 0 ? 6 : -84, s > 0 ? 84 : -6, 1.348, 1.33, NAVY, 0.014); }); o.pat(98, 262, 1.348, 1.33, NAVY, 0.014);
        o.stick(47, 1.33, '#1d4ed8'); o.collar(NAVY); o.logo(NAVY, 1.385); o.badge(o.col);
      }, cuff: function () { return NAVY; }, band: 1 },
    shopL: { main: function () { return '#1c2331'; }, pants: null, shoe: 'safety',
      body: function (o) {
        var m = o.main, e = lt(m, 0.09); o.pat(-180, 180, 0.795, 0.69, e, 0.014); o.front(m, 0.69); [-1, 1].forEach(function (s) { o.pocket(s, 1.31, 1.12, e, 1); }); o.stick(47, 1.33, '#cbd5e1'); o.collar(e); o.logo('#e8edf5', 1.375); o.badge(o.col);
      }, cuff: function () { return '#2a3345'; } },
    polo: { main: function () { return '#1e2024'; }, pants: null, shoe: 'office', short: 1, tuck: 1, watch: 1,
      body: function (o) { o.pat(-4.6, 4.6, 1.49, 1.27, lt(o.main, 0.07), 0.014); [1.43, 1.36, 1.3].forEach(function (y) { o.dot(0, y, 0.009, '#5b616b'); }); o.collar(lt(o.main, 0.06), 0.3); o.logo('#ffffff', 1.35, '#38bdf8'); o.badge(o.col); }, cuff: function () { return '#2b2e34'; } },
    clean: { main: function () { return CLEAN_COL; }, pants: CLEAN_COL, own: 1, shoe: 'clean', glove: '#dfe7ee', bag: 1, /* only in the clean room, not in the wardrobe */
      body: function (o) { o.suit(null); }, cuff: function () { return '#cfd8e1'; } },
    esd: { main: function () { return '#d6dde4'; }, pants: '#d6dde4', own: 1, shoe: 'clean', bag: 1,
      body: function (o) { o.suit(o.col); o.hood('#dde3e9'); }, cuff: function (c) { return c; } },
    suit: { main: function () { return '#232c42'; }, pants: '#232c42', own: 1, shoe: 'office',
      body: function (o) {
        var v = function (t) { return 25 * (1 - t); }; o.fan(function (t) { return -v(t); }, v, 1.555, 1.02, '#f3f4f6'); o.mat('silk'); o.fan(function (t) { return -3 - 3.4 * Math.sin(t * 2.2); }, function (t) { return 3 + 3.4 * Math.sin(t * 2.2); }, 1.49, 1.04, o.col, 0.022); o.dot(0, 1.497, 0.03, dk(o.col, 0.12), 0.7); o.mat('cloth');
        [-1, 1].forEach(function (s) { var a = function (t) { return s * (v(t) + (s > 0 ? 0 : 15 * Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.86 + 0.42))); }, b = function (t) { return s * (v(t) + (s > 0 ? 15 * Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.86 + 0.42) : 0)); }; o.fan(a, b, 1.545, 1.02, '#1a2133', 0.024); });
        [0.97, 0.87].forEach(function (y) { o.dot(1.5, y, 0.012, '#0d111b'); }); o.pat(0.4, 1.3, 1.0, 0.69, '#151b2a', 0.013); o.fan(function (t) { return 36 + 2 * t; }, function (t) { return 50 - 2 * t; }, 1.3, 1.262, o.col); [-1, 1].forEach(function (s) { o.pat(s > 0 ? 34 : -58, s > 0 ? 58 : -34, 0.86, 0.835, '#1a2133', 0.016); }); o.collar('#f3f4f6', 0, 1);
      }, cuff: function () { return '#f3f4f6'; }, thin: 1 },
    hawaii: { main: function (c) { return c; }, pants: '#c9b691', shoe: 'sneak', short: 1,
      body: function (o) {
        o.pat(-1, 1, 1.4, 0.7, dk(o.col, 0.25));
        [[26, 1.16, 0], [-28, 0.9, 1], [12, 0.84, 2], [-52, 1.24, 2], [58, 0.92, 1], [96, 1.22, 0], [80, 0.8, 2], [-88, 0.94, 0], [-118, 1.26, 1], [128, 0.98, 2], [152, 1.28, 1], [180, 0.92, 0], [-150, 0.86, 2], [-168, 1.3, 2], [205, 1.12, 1], [-14, 1.24, 0], [34, 0.76, 0], [-64, 1.02, 0], [108, 1.04, 1], [170, 1.12, 0], [-102, 0.78, 1]].forEach(function (f) { o.flower(f[0], f[1], 0.056, ['#f5f5f4', '#f7d154', '#f0718a'][f[2]]); });
        o.collar(lt(o.col, 0.14), 0.55);
        for (var i = 0; i < 18; i++) { var w = i / 18 * Math.PI * 2, fr = (1 + Math.cos(w)) / 2; o.bead([Math.sin(w) * (0.125 + fr * 0.018), 2.165 - fr * 0.27, Math.cos(w) * 0.112 + fr * 0.075 - 0.012], 0.03, ['#f0718a', '#fafaf9', '#f7d154', '#b98be0'][i % 4]); }
      }, cuff: function (c) { return lt(c, 0.12); } },
    happi: { main: function (c) { return c; }, prof: COAT, pants: '#e4e6e8', shoe: 'sneak', wide: 1, ease: 0.016,
      body: function (o) {
        var d = dk(o.col, 0.5), i, v = function (t) { return 20 * (1 - Math.min(1, t * 1.9)); }; o.fan(function (t) { return -v(t) - 1; }, function (t) { return v(t) + 1; }, 1.55, 0.55, '#f1f2f4', 0.01);
        [-1, 1].forEach(function (s) { [[0, 15, '#f1f2f4', 0.016], [2.2, 12.8, d, 0.022]].forEach(function (b) { var p = function (t) { return s * (v(t) + b[0]); }, q0 = function (t) { return s * (v(t) + b[1]); }; o.fan(s > 0 ? p : q0, s > 0 ? q0 : p, 1.55, 0.55, b[2], b[3]); }); });
        for (i = 1; i < 12; i++) (function (a) { o.fan(function (t) { return a - 13 * t; }, function (t) { return a + 13 * t; }, 0.7, 0.57, '#f1f2f4', 0.012); })(i * 30);
        o.pat(-180, 180, 1.0, 0.92, '#f1f2f4', 0.03); o.bead([0.1, 1.55, 0.175], 0.03, '#f1f2f4'); o.disc(180, 1.24, 0.17, '#f1f2f4'); o.word('QE', 180, 1.245, 6, 0.032, '#c62836', 0.02);
      }, cuff: function () { return '#f1f2f4'; } },
    santa: { main: function () { return '#b01c29'; }, pants: '#b01c29', own: 1, shoe: 'boot', ease: 0.014,
      body: function (o) {
        o.mat('fur'); o.pat(-7, 7, 1.5, 0.7, '#f4f4f2', 0.03); o.pat(-180, 180, 0.76, 0.68, '#f4f4f2', 0.045); o.mat('leather'); o.pat(-180, 180, 0.99, 0.915, '#15151b', 0.03); o.mat('gold'); o.box([0, 0.952, 0.372], [0.17, 0.1, 0.03], '#d9a514'); o.mat('leather'); o.box([0, 0.952, 0.39], [0.1, 0.055, 0.03], '#15151b');
        o.mat('fur'); o.ring(2.165, 0.135, 0.12, 0.045, '#f4f4f2'); o.mat('cloth');
      }, cuff: function () { return '#f4f4f2'; }, fur: 1 }
  };
  var NAVY = '#0e2a54', COMPANY_PANTS = ['#181a1d', '#212a3d', '#1b222e', '#7d6a53'];
  /* Hair edges: front = [angle, degrees down from the crown] from the left temple to the right one, side = from the right temple to the back (mirrored) */
  var EAR = [[72, 90], [79, 95], [84, 80], [97, 78], [104, 96]], NAPE = [[116, 112], [126, 106], [137, 117], [148, 109], [160, 120], [170, 112], [180, 121]];
  function edge(front, side) { var l = side.slice().reverse().filter(function (p) { return p[0] < 180; }).map(function (p) { return [-p[0], p[1]]; }); return [[-180, side[side.length - 1][1]]].concat(l, front, side.filter(function (p) { return p[0] < 180; })); }
  function strands(n, k) { return function (a, th, t) { return 0.016 + k * t * Math.abs(Math.cos(a * RAD * n / 2)); }; }
  var HAIR = {
    part: { line: edge([[-62, 74], [-52, 62], [-40, 44], [-30, 40], [-22, 54], [-10, 62], [0, 56], [10, 66], [22, 59], [33, 69], [44, 61], [55, 74], [63, 70]], EAR.concat(NAPE)), puff: function (a, th, t) { return 0.02 + 0.035 * t * Math.abs(Math.cos((a + 8) * RAD * 7)) + 0.03 * Math.sin(Math.min(1, t * 1.2) * Math.PI) * (a > -30 && a < 90 ? 1 : 0.35); } },
    spiky: { line: edge([[-62, 73], [-52, 58], [-42, 67], [-31, 52], [-20, 65], [-9, 50], [3, 63], [14, 50], [26, 66], [38, 53], [50, 68], [61, 60]], EAR.concat(NAPE)), puff: strands(14, 0.03),
      top: function (o) { [[-46, 44, 0.2, 0.02], [-16, 38, 0.25, 0.08], [15, 40, 0.21, 0.16], [46, 46, 0.18, 0.16], [-80, 24, 0.25, 0.04], [0, 10, 0.26, 0.16], [80, 28, 0.22, 0.16], [-128, 42, 0.22, 0], [180, 36, 0.24, 0.1], [128, 44, 0.2, 0.12]].forEach(function (s) { o.spike(s[0], s[1], s[2], 0.17, s[3]); }); } },
    neat: { line: edge([[-62, 74], [-52, 60], [-42, 50], [-32, 43], [-24, 50], [-12, 55], [0, 52], [12, 57], [24, 54], [36, 59], [48, 57], [56, 66], [63, 73]], EAR.concat(NAPE)), shine: 34, puff: function (a, th, t) { return 0.02 + (0.055 + (a > -34 && a < 90 ? 0.035 : 0)) * Math.sin(Math.min(1, t) * Math.PI * 0.82) * Math.max(0.25, Math.cos(a * RAD * 0.8)) + 0.014 * Math.abs(Math.sin(a * RAD * 7)) * t; } },
    undercut: { base: 1, line: edge([[-66, 56], [-52, 50], [-40, 42], [-26, 55], [-12, 46], [2, 57], [16, 47], [30, 56], [44, 46], [56, 54], [68, 52]], [[82, 48], [94, 57], [106, 51], [120, 62], [134, 55], [150, 68], [166, 60], [180, 74]]), puff: function (a, th, t) { return 0.022 + (0.05 * Math.sin(Math.min(1, t) * Math.PI) + 0.085 * Math.sqrt(Math.min(1, t))) * (0.28 + 0.72 * Math.max(0, Math.cos(a * RAD * 0.7))); }, shine: 30 },
    curly: { line: edge([[-62, 76], [0, 58], [62, 76]], [[72, 92], [98, 98], [130, 110], [180, 112]]), shine: 0, flat: 1,
      fat: 0.22, side: function (o, cover) { [[93, 93, 0.16, [-92, 92, -118, 118, -146, 146, 176], 1], [55, 60, 0.17, [-54, -27, 0, 27, 54]], [72, 76, 0.17, [-80, 80]], [62, 62, 0.19, [-100, 100, -132, 132, -164, 164]], [30, 30, 0.21, [-20, 40, 100, 160, -140, -80]]].forEach(function (w, i) { if (cover && i) return; w[3].forEach(function (a, n) { o.lump(a, n % 2 ? w[1] - 5 : w[0], w[2] * (1 + (n % 3) * 0.06), !w[4]); }); }); } },
    buzz: { line: edge([[-64, 78], [-58, 62], [-46, 55], [-20, 53], [0, 54], [20, 53], [46, 55], [58, 62], [64, 78]], EAR.concat([[118, 108], [150, 112], [180, 113]])), r: 0.556, tint: 0.2, shine: 0 },
    bob: { line: edge([[-64, 82], [-54, 66], [-40, 63], [-26, 66], [-13, 62], [0, 66], [13, 62], [26, 66], [40, 63], [54, 66], [64, 82]], [[70, 122], [80, 119], [92, 128], [104, 122], [118, 130], [132, 123], [146, 131], [162, 124], [180, 131]]), puff: function (a, th, t) { return 0.02 + 0.075 * t * t * (Math.abs(a) > 60 ? 1 : 0.35) + 0.012 * Math.abs(Math.cos(a * RAD * 7)) * t; } },
    pony: { line: edge([[-64, 80], [-54, 62], [-42, 66], [-28, 56], [-14, 63], [0, 54], [14, 63], [28, 56], [42, 66], [54, 62], [64, 80]], [[70, 104], [76, 100], [84, 80], [97, 78], [106, 92], [120, 98], [150, 104], [180, 105]]), puff: strands(12, 0.02),
      side: function (o, cover) { var d = cover ? -0.3 : 0; o.lock([[0, 0.28 + d, -0.5, 0.11], [0, 0.34 + d, -0.68, 0.14], [0, 0.2 + d, -0.86, 0.18], [0, -0.12 + d, -0.88, 0.165], [0, -0.42 + d, -0.8, 0.1], [0, -0.6 + d, -0.7, 0.012]]); o.tie([0, 0.315 + d, -0.6], [-22, 0, 0], 0.125); }, shine: 38 },
    bun: { shine: 33, line: edge([[-64, 86], [-56, 66], [-40, 53], [-28, 47], [-14, 50], [0, 45], [14, 50], [28, 47], [40, 53], [56, 66], [64, 86]], [[70, 102], [76, 98], [84, 80], [97, 78], [106, 92], [120, 98], [150, 104], [180, 105]]), puff: function (a, th, t) { return 0.016 + 0.012 * Math.abs(Math.sin(a * RAD * 6)) * t; },
      top: function (o) { o.knob([0, 0.66, -0.16], 0.23); o.tie([0, 0.53, -0.13], [104, 0, 0], 0.15); } },
    twin: { line: edge([[-64, 82], [-54, 64], [-41, 67], [-28, 60], [-14, 66], [0, 58], [14, 66], [28, 60], [41, 67], [54, 64], [64, 82]], [[70, 104], [76, 100], [84, 80], [97, 78], [106, 92], [120, 98], [150, 104], [180, 105]]), puff: strands(12, 0.02),
      side: function (o) { [-1, 1].forEach(function (s) { o.lock([[s * 0.48, 0.24, -0.16, 0.1], [s * 0.66, 0.24, -0.18, 0.14], [s * 0.78, 0.02, -0.18, 0.155], [s * 0.78, -0.26, -0.16, 0.13], [s * 0.72, -0.5, -0.12, 0.07], [s * 0.67, -0.62, -0.1, 0.015]]); o.tie([s * 0.56, 0.24, -0.17], [0, 90, 0], 0.115); }); } },
    long: { line: edge([[-66, 86], [-56, 68], [-44, 61], [-30, 65], [-15, 60], [0, 65], [15, 60], [30, 65], [44, 61], [56, 68], [66, 86]], [[70, 116], [86, 124], [120, 128], [180, 130]]), puff: function (a, th, t) { return 0.02 + 0.05 * t * (Math.abs(a) > 60 ? 1 : 0.4) + 0.012 * Math.abs(Math.cos(a * RAD * 7)) * t; },
      side: function (o) { [-100, -132, -160, 180, 160, 132, 100].forEach(function (a, i) { var s = Math.sin(a * RAD), c = Math.cos(a * RAD), e = Math.abs(i - 3), l = e === 3 ? 0.62 : e === 2 ? 0.86 : 0.98 + (i % 2) * 0.05; o.lock([[s * 0.5, -0.1, c * 0.5, 0.15], [s * 0.57, -0.4, c * 0.54, 0.165], [s * 0.55, -0.4 - (l - 0.4) * 0.6, c * 0.52, 0.12], [s * 0.52, -l, c * 0.5, 0.02]]); }); } },
    braid: { line: edge([[-64, 80], [-55, 66], [-44, 58], [-32, 48], [-22, 54], [-8, 61], [6, 56], [20, 64], [34, 58], [46, 68], [56, 62], [64, 82]], [[70, 106], [76, 102], [84, 80], [97, 78], [106, 94], [130, 108], [180, 110]]), puff: strands(12, 0.02),
      side: function (o) { [[0.4, -0.32, -0.16, 0.15], [0.5, -0.46, 0.02, 0.145], [0.52, -0.62, 0.17, 0.135], [0.5, -0.78, 0.27, 0.125], [0.47, -0.92, 0.32, 0.11]].forEach(function (b) { o.knob([b[0], b[1], b[2]], b[3], 0.8); }); o.tie([0.46, -1.0, 0.335], [84, 0, 0], 0.07); o.knob([0.455, -1.08, 0.34], 0.07, 1.2); } }
  };
  function hairOf(id) { return HAIR[id] || HAIR.part; }

  /* Everything on the head, in the units of the old round head (radius 0.54). pens: base = always there, top = hidden under a safety helmet */
  function paintHead(base, top, lk) {
    var hs = hairOf(lk.hairStyle), hc = lk.hairCol || '#1e293b', skin = skinTone(lk.skin), own = lk.hat || 'none', cover = own === 'cap' || own === 'helmet' || own === 'santa';
    if (hs.tint) hc = mixHex(hc, skin, hs.tint);
    var lo = lin(dk(hc, 0.3)), hi = lin(lt(hc, 0.07)), hg = function (y) { var t = Math.max(0, Math.min(1, (y + 0.62) / 1.1)); return [lo[0] + (hi[0] - lo[0]) * t, lo[1] + (hi[1] - lo[1]) * t, lo[2] + (hi[2] - lo[2]) * t]; };
    var R = hs.r || 0.585, puff = hs.puff || function () { return 0; };
    function onHead(a, th, r) { var s = Math.sin(th * RAD); return [Math.sin(a * RAD) * s * r, Math.cos(th * RAD) * r, Math.cos(a * RAD) * s * r]; }
    var tieCol = lk.shirt || '#4f46e5';
    var o = {
      lock: function (pts) { paint(base, limb(pts, 9, 3), hg); },
      tie: function (at, rot, r) { use(base, 'cloth'); paint(base, 'ring', tieCol, at, rot, [r, r, r * 1.5]); use(base, 'hair'); },
      knob: function (at, r, sy) { paint(base, 'ball', hg, at, 0, [r, r * (sy || 1), r]); },
      lump: function (a, th, r, up) { paint(up ? top : base, 'lump', hg, onHead(a, th, 0.56), 0, r); },
      spike: function (a, th, len, r, tilt) { /* grows out of the head and bends up */
        var b = onHead(a, th, 0.5), u = onHead(a, th, 1), d = [u[0] * 0.8 + (tilt || 0), u[1] * 0.8 + 0.35, u[2] * 0.8 - 0.1], q0 = function (k, up, w) { return [b[0] + d[0] * k, b[1] + d[1] * k + up, b[2] + d[2] * k, w]; };
        paint(top, limb([q0(0, 0, r), q0(len * 0.55, 0.01, r * 0.72), q0(len, 0.05, 0.012)], 8, 2), hg);
      }
    };
    use(base, 'skin'); use(top, 'hair');
    [-1, 1].forEach(function (s) { paint(base, 'ball', skin, [s * 0.542, -0.075, -0.03], [0, s * 18, s * -8], [0.05, 0.135, 0.085]); paint(base, 'bead', mixHex(skin, '#8a4a34', 0.4), [s * 0.585, -0.06, -0.005], [0, s * 18, 0], [0.016, 0.07, 0.042]); });
    use(base, 'hair');
    if (hs.base) paint(base, shell(HAIR.buzz.line, { r: 0.556 }), mixHex(hc, skin, 0.22));
    paint(base, shell(hs.line, { r: R, puff: puff, m: hs.m, da: hs.da || 9, flat: hs.flat, strand: hs.tint ? 0 : 0.34 }), hg);
    if (hs.side) hs.side(o, cover);
    if (hs.top && !cover) { o.knob = function (at, r) { paint(top, 'ball', hg, at, 0, r); }; o.tie = function (at, rot, r) { use(top, 'cloth'); paint(top, 'ring', tieCol, at, rot, [r, r, r * 1.5]); use(top, 'hair'); }; hs.top(o); }
    if (lk.glasses) paintGlasses(top, '#1b2029', 0.128, 0.098);
    paintHat(top, own, lk);
    if (lk.focusHeadset && own !== 'headset') paintHat(top, 'headset', lk);
  }
  function paintGlasses(pen, col, rx, ry, side) {
    use(pen, 'gloss');
    [-1, 1].forEach(function (s) {
      paint(pen, 'ring', col, [s * 0.205, -0.005, 0.558], [0, s * 16, 0], [rx, ry, side ? 0.2 : 0.11]);
      paint(pen, limb([[s * (0.205 + rx * 0.98), 0.012, 0.515, side ? 0.03 : 0.013], [s * 0.505, 0.015, 0.3, side ? 0.03 : 0.013], [s * 0.565, 0, 0.0, 0.012]], 5), col);
    });
    paint(pen, limb([[-0.09, 0.012, 0.588, 0.012], [0, 0.03, 0.615, 0.012], [0.09, 0.012, 0.588, 0.012]], 5, 2), col);
  }
  function paintHat(pen, id, lk) {
    var c = lk.shirt || '#4f46e5', i, fat = 1 + (hairOf(lk.hairStyle).fat || 0);
    if (id === 'cap') {
      use(pen, 'cloth'); paint(pen, 'dome', c, [0, 0.17, -0.01], [-4, 0, 0], [0.64, 0.46, 0.655]); paint(pen, 'can', dk(c, 0.22), [0, 0.19, 0.6], [9, 0, 0], [0.37, 0.028, 0.34]);
      paint(pen, 'can', dk(c, 0.22), [0, 0.19, -0.01], [-4, 0, 0], [0.646, 0.05, 0.661]); paint(pen, 'bead', dk(c, 0.22), [0, 0.63, -0.03], 0, [0.05, 0.03, 0.05]); if (!lk.plain) { paint(pen, 'can', '#ffffff', [0, 0.38, 0.575], [62, 0, 0], [0.115, 0.03, 0.09]); paint(pen, 'box', c, [0, 0.39, 0.593], [-28, 0, 0], [0.1, 0.034, 0.02]); }
    } else if (id === 'helmet') {
      use(pen, 'gloss'); paint(pen, 'dome', '#eab020', [0, 0.16, -0.01], 0, [0.675, 0.56, 0.71]); paint(pen, 'can', '#d99a12', [0, 0.17, 0.015], 0, [0.715, 0.04, 0.765]); paint(pen, 'can', '#d99a12', [0, 0.175, 0.62], [7, 0, 0], [0.36, 0.032, 0.27]);
      [-0.17, 0, 0.17].forEach(function (x) { var pts = []; for (i = 0; i <= 8; i++) { var w = (28 + 124 * i / 8) * RAD, k = Math.sqrt(1 - x * x / 0.4556); pts.push([x, 0.16 + Math.sin(w) * 0.565 * k, -0.01 + Math.cos(w) * 0.715 * k, i === 0 || i === 8 ? 0.012 : 0.036]); } paint(pen, limb(pts, 6), '#f0bb35'); });
      paint(pen, 'can', '#ffffff', [0, 0.36, 0.655], [68, 0, 0], [0.1, 0.03, 0.1]); paint(pen, 'box', '#16a34a', [0, 0.366, 0.672], [-22, 0, 0], [0.115, 0.036, 0.02]); paint(pen, 'box', '#16a34a', [0, 0.366, 0.672], [-22, 0, 0], [0.036, 0.115, 0.02]);
      use(pen, 'cloth'); [-1, 1].forEach(function (s) { paint(pen, limb([[s * 0.6, 0.18, 0.06, 0.015], [s * 0.56, -0.12, 0.1, 0.015], [s * 0.45, -0.375, 0.16, 0.015], [s * 0.22, -0.54, 0.2, 0.015], [0, -0.58, 0.21, 0.015]], 4, 2), '#334155'); });
    } else if (id === 'headset') {
      use(pen, 'plastic'); paint(pen, new T.TorusGeometry(0.655, 0.034, 6, 18, Math.PI), '#23262d', [0, 0.02, 0], 0, [fat > 1 ? 1.08 : 1, fat, 1.3]);
      [-1, 1].forEach(function (s) { use(pen, 'dark'); paint(pen, 'can', '#23262d', [s * 0.62 * (fat > 1 ? 1.1 : 1), -0.03, 0], [0, 0, 90], [0.165, 0.1, 0.165]); use(pen, 'plastic'); paint(pen, 'can', '#6366f1', [s * 0.678 * (fat > 1 ? 1.1 : 1), -0.03, 0], [0, 0, 90], [0.1, 0.02, 0.1]); });
      paint(pen, limb([[-0.64, -0.12, 0.08, 0.016], [-0.6, -0.28, 0.3, 0.016], [-0.4, -0.33, 0.5, 0.016], [-0.2, -0.32, 0.6, 0.02]], 5), '#23262d'); use(pen, 'dark'); paint(pen, 'bead', '#111318', [-0.17, -0.315, 0.61], 0, [0.05, 0.036, 0.036]);
    } else if (id === 'santa') {
      use(pen, 'cloth'); paint(pen, limb([[0, 0.17, -0.01, 0.62], [0, 0.42, -0.02, 0.56], [0.05, 0.66, -0.04, 0.38], [0.2, 0.86, -0.08, 0.24], [0.44, 0.88, -0.1, 0.14], [0.62, 0.68, -0.1, 0.08]], 14), '#b01c29');
      use(pen, 'fur'); paint(pen, fur(0.61, 0.1, 17), '#f4f4f2', [0, 0.2, 0]); paint(pen, 'ball', '#f4f4f2', [0.655, 0.58, -0.1], 0, 0.13);
    } else if (id === 'band') {
      use(pen, 'cloth'); paint(pen, tube([[0.31, 0.545], [0.255, 0.575], [0.2, 0.592]], { ex: 1.045 * fat, ez: 1.06 * fat }), '#f1f2f4'); paint(pen, 'disc', '#c62836', [0, 0.256, 0.62 * fat], [-22, 0, 0], 0.046);
      paint(pen, 'bead', '#f1f2f4', [0, 0.25, -0.65 * fat], 0, [0.085, 0.06, 0.055]); [-1, 1].forEach(function (s) { paint(pen, limb([[s * 0.04, 0.24, -0.66 * fat, 0.03], [s * 0.15, 0.1, -0.73 * fat, 0.05], [s * 0.22, -0.1, -0.7 * fat, 0.045]], 6), '#f1f2f4'); });
    }
  }
  /* clean room: hairnet, white cap, the hood over it, clear glasses */
  function paintGear(pen, kind, skinId, fem) {
    var skin = skinTone(skinId), c = CLEAN_COL; pen.warp = headWarp(fem);
    use(pen, 'silk'); paint(pen, shell(HAIR.buzz.line, { r: 0.585, puff: function (a, th) { return th > 70 ? 0.014 : 0; } }), '#cfdbe6');
    paintGlasses(pen, '#b9c6d2', 0.158, 0.112, 1);
    paintHat(pen, 'cap', { shirt: '#e2e8ee', plain: 1 }); use(pen, 'silk');
    paint(pen, shell(edge([[-74, 108], [-62, 86], [-48, 57], [-28, 41], [0, 36], [28, 41], [48, 57], [62, 86], [74, 108]], [[90, 130], [112, 142], [146, 146], [180, 146]]), { r: 0.7, m: 8 }), c, [0, -0.01, -0.03]);
    paint(pen, tube([[-0.34, 0.6], [-0.48, 0.55], [-0.62, 0.52], [-0.8, 0.62], [-0.9, 0.78]], { a0: 40, a1: 320 }), c);
  }

  /* What a hand holds. The origin is the middle of the fist, up is up; s = side of the hand (-1 or 1) */
  function paintProp(pen, id, s) {
    s = s || 1; var at = function (x, y, z, rot) { pen.base = new T.Matrix4().compose(new T.Vector3(x * s, y, z), new T.Quaternion().setFromEuler(new T.Euler(rot[0] * RAD, rot[1] * s * RAD, rot[2] * s * RAD)), new T.Vector3(1, 1, 1)); };
    if (id === 'mug') {
      at(-0.095, 0.01, 0.03, [0, 25, 0]); use(pen, 'ceramic'); paint(pen, tube([[0.085, 0.066], [0.05, 0.068], [-0.07, 0.062], [-0.082, 0.05], [-0.083, 0.005]], { na: 18 }), '#f2f3f4'); paint(pen, tube([[0.02, 0.0685], [-0.03, 0.0665]], { na: 18 }), NAVY); use(pen, 'gloss'); paint(pen, 'can', '#4a2a15', [0, 0.068, 0], 0, [0.06, 0.008, 0.06]); use(pen, 'ceramic'); paint(pen, tube([[0.086, 0.06], [0.06, 0.058]], { na: 18 }), '#e6e8ea'); paint(pen, 'ring', '#f2f3f4', [0.085, 0, 0], 0, [0.036, 0.046, 0.08]);
    } else if (id === 'clip') {
      at(-0.13, 0.11, 0.06, [48, 180, 4]); use(pen, 'wood'); paint(pen, 'box', '#8a5a33', [0, 0, 0], 0, [0.34, 0.47, 0.012]); use(pen, 'paper'); paint(pen, 'box', '#f7f7f4', [0, -0.018, 0.009], 0, [0.3, 0.41, 0.006]); use(pen, 'metal'); paint(pen, 'box', '#c3cad2', [0, 0.215, 0.014], 0, [0.13, 0.04, 0.022]);
      use(pen, 'paper'); paint(pen, 'box', NAVY, [-0.03, 0.15, 0.0125], 0, [0.2, 0.022, 0.002]); [0, 1, 2, 3, 4, 5].forEach(function (i) { paint(pen, 'box', i === 1 ? '#16a34a' : i === 4 ? '#dc7a18' : '#9aa5b1', [-0.02, 0.1 - i * 0.042, 0.0125], 0, [0.22, 0.011, 0.002]); });
    } else if (id === 'tab') {
      at(-0.13, 0.1, 0.06, [48, 180, 4]); use(pen, 'metal'); paint(pen, 'box', '#3a4048', [0, 0, 0], 0, [0.32, 0.45, 0.014]); use(pen, 'gloss'); paint(pen, 'box', '#0b0f16', [0, 0, 0.0075], 0, [0.31, 0.44, 0.003]); use(pen, 'plastic', '#1b4f8a', 1); paint(pen, 'box', '#1d5fa8', [0, 0, 0.0095], 0, [0.28, 0.4, 0.002]);
      use(pen, 'plastic', '#9fb6d0', 1); [[-0.08, 0.1], [0, 0.18], [0.08, 0.25]].forEach(function (b) { paint(pen, 'box', '#e8f1fb', [b[0], -0.15 + b[1] / 2, 0.0115], 0, [0.05, b[1], 0.002]); });
    } else if (id === 'pizza') {
      at(-0.02, 0.05, 0.1, [12, 0, 0]); use(pen, 'fur'); paint(pen, new T.CylinderGeometry(0.17, 0.17, 0.02, 3), '#e2a63a', [0, 0, 0], [0, 180, 0], [0.86, 1, 1.15]); paint(pen, limb([[-0.14, 0.008, 0.1, 0.02], [0, 0.012, 0.11, 0.024], [0.14, 0.008, 0.1, 0.02]], 6, 2), '#a9652c'); [[-0.05, 0.04], [0.06, 0.05], [0, -0.05]].forEach(function (d) { paint(pen, 'puck', '#a32a22', [d[0], 0.013, d[1]], 0, [0.03, 0.006, 0.03]); });
    }
    use(pen, 'cloth'); pen.base = null;
  }

  /* The head: more corners in the front, where the nose, the lips and the chin are. The picture of the face lies on it from the front */
  var headG = [];
  function headGeo(fem) {
    if (headG[fem ? 1 : 0]) return headG[fem ? 1 : 0];
    var A = [0, 3, 6, 9.5, 13.5, 18, 23, 29, 36, 45, 56, 72, 90], TH = [0, 16, 30, 43, 54, 62, 69, 74, 78.5, 83, 87, 91, 95, 99, 102.5, 106, 109.5, 113, 116.5, 120, 124, 129, 135, 142, 151, 163, 180], p = [], uv = [], idx = [], W0 = headWarp(fem), o = [0, 0, 0], g = function (v, w) { return Math.exp(-v * v / (w * w)); };
    function side(list, front) {
      var b = p.length / 3, n = list.length;
      TH.forEach(function (th) { list.forEach(function (a) {
        var s = Math.sin(th * RAD), x = Math.sin(a * RAD) * s * 0.54, y = Math.cos(th * RAD) * 0.54, z = Math.cos(a * RAD) * s * 0.54, ax = Math.abs(x);
        if (front) {
          var ridge = y > 0.07 || y < -0.245 ? 0 : y > -0.15 ? 0.018 + 0.112 * Math.pow((0.07 - y) / 0.22, 1.35) : 0.13 * Math.pow((y + 0.245) / 0.095, 0.7);
          z += ridge * g(x, 0.036 + Math.max(0, -y) * 0.17) - 0.04 * g(ax - 0.2, 0.085) * g(y + 0.002, 0.06) + 0.014 * g(y - 0.1, 0.04) * g(ax - 0.14, 0.14) + (fem ? 0.03 : 0.022) * g(x, 0.1) * g(y + 0.302, 0.035) - 0.018 * g(x, 0.1) * g(y + 0.372, 0.03) + 0.03 * g(x, 0.12) * g(y + 0.45, 0.06) + 0.012 * g(ax - 0.27, 0.09) * g(y + 0.13, 0.09);
        }
        W0(x, y, z, o); p.push(o[0], o[1], o[2]); if (front) uv.push(0.5 + x / 1.1, 0.5 + y / 1.1); else uv.push(0.008, 0.5 + y / 1.1);
      }); });
      for (var j = 0; j < TH.length - 1; j++) for (var i = 0; i < n - 1; i++) { var q0 = b + j * n + i; idx.push(q0, q0 + n, q0 + n + 1, q0, q0 + n + 1, q0 + 1); }
    }
    side(A.slice(1).reverse().map(function (a) { return -a; }).concat(A), true); side([90, 120, 150, 180, 210, 240, 270], false);
    var m = makeGeo(p, null, idx); m.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); return (headG[fem ? 1 : 0] = m);
  }
  /* The face, seen straight from the front. mood as before: '' gentle, glad (free), focus, firm (busy with a problem), nap (break) */
  function faceTex(lk, shut, mood) {
    mood = mood || ''; if (mood === 'nap') shut = true; var skin = skinTone(lk.skin), brow = mixHex(lk.hairCol || '#1e293b', '#2b1c12', 0.55), fem = !!lk.isFem, key = 'p|' + skin + '|' + brow + '|' + (fem ? 'f' : 'm') + (shut ? '|shut' : '') + '|' + mood; if (faceTexCache[key]) return faceTexCache[key];
    var N = 384, cv = D.createElement('canvas'), c = cv.getContext('2d'), K = N / 1.1; cv.width = cv.height = N;
    function X(x) { return N / 2 + x * K; } function Y(y) { return N / 2 - y * K; }
    function blot(x, y, rx, ry, col, a) { c.save(); c.translate(X(x), Y(y)); c.scale(rx * K, ry * K); var g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(0.55, 'rgba(' + col + ',' + a * 0.5 + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); }
    function line(pts, col, w) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(X(pts[0]), Y(pts[1])); c.quadraticCurveTo(X(pts[2]), Y(pts[3]), X(pts[4]), Y(pts[5])); c.stroke(); }
    c.fillStyle = skin; c.fillRect(0, 0, N, N); c.lineCap = 'round'; c.lineJoin = 'round';
    if (!fem) { blot(0, -0.42, 0.42, 0.2, '70,60,58', 0.13); blot(-0.34, -0.3, 0.14, 0.2, '70,60,58', 0.08); blot(0.34, -0.3, 0.14, 0.2, '70,60,58', 0.08); }
    [-1, 1].forEach(function (s) {
      var ex = s * 0.2, ey = 0.004, open = mood === 'focus' ? 0.82 : mood === 'firm' ? 0.86 : mood === 'glad' ? 0.88 : 1, up = (fem ? 0.062 : 0.054) * open, by = 0.105 + (mood === 'glad' ? 0.012 : mood === 'focus' ? -0.012 : 0), bi = mood === 'firm' ? -0.024 : mood === 'focus' ? -0.012 : 0, th = fem ? 0.012 : 0.019;
      blot(s * 0.29, -0.15, 0.16, 0.12, '214,92,74', fem ? 0.24 : 0.14); blot(ex, 0.05, 0.13, 0.06, '122,70,48', 0.26); blot(ex, -0.055, 0.11, 0.045, '150,86,70', 0.16); blot(s * 0.062, -0.08, 0.035, 0.13, '140,80,56', 0.2); blot(s * 0.47, 0.02, 0.1, 0.4, '130,78,54', 0.26);
      c.fillStyle = brow; c.beginPath(); c.moveTo(X(ex - s * 0.09), Y(by + bi - th)); c.quadraticCurveTo(X(ex - s * 0.01), Y(by + 0.022 - th * 0.4), X(ex + s * 0.115), Y(by - 0.012)); c.quadraticCurveTo(X(ex + s * 0.01), Y(by + 0.034 + th), X(ex - s * 0.088), Y(by + bi + th)); c.closePath(); c.globalAlpha = 0.86; c.fill(); c.globalAlpha = 1;
      if (shut) { line([ex - s * 0.082, ey - 0.012, ex, ey - 0.046, ex + s * 0.088, ey - 0.004], '#2a1a12', fem ? 5 : 4); line([ex - s * 0.075, ey + 0.028, ex, ey + 0.036, ex + s * 0.08, ey + 0.02], 'rgba(120,70,48,0.35)', 1.6); return; }
      function lids() { c.beginPath(); c.moveTo(X(ex - s * 0.084), Y(ey - 0.014)); c.quadraticCurveTo(X(ex - s * 0.014), Y(ey + up * 1.18), X(ex + s * 0.09), Y(ey + 0.008)); c.quadraticCurveTo(X(ex + s * 0.014), Y(ey - 0.052), X(ex - s * 0.084), Y(ey - 0.014)); c.closePath(); }
      lids(); c.fillStyle = '#f3eee9'; c.fill(); c.save(); c.clip();
      var ix = X(ex), iy = Y(ey + 0.002), R = 0.037 * K, g = c.createRadialGradient(ix, iy, R * 0.25, ix, iy, R); g.addColorStop(0, '#5f3d24'); g.addColorStop(0.72, '#3b2415'); g.addColorStop(1, '#1b0f08'); c.fillStyle = g; c.beginPath(); c.arc(ix, iy, R, 0, 7); c.fill(); c.fillStyle = '#080504'; c.beginPath(); c.arc(ix, iy, R * 0.44, 0, 7); c.fill();
      c.fillStyle = 'rgba(20,10,6,0.3)'; c.fillRect(ix - 40, Y(ey + 0.07), 80, 0.045 * K); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(ix - R * 0.34, iy - R * 0.36, R * 0.2, 0, 7); c.fill(); c.restore();
      line([ex - s * 0.084, ey - 0.014, ex - s * 0.014, ey + up * 1.18, ex + s * (fem ? 0.1 : 0.092), ey + (fem ? 0.014 : 0.008)], '#22140d', fem ? 5 : 3.6); line([ex + s * 0.09, ey + 0.006, ex + s * 0.014, ey - 0.052, ex - s * 0.05, ey - 0.026], 'rgba(90,50,34,0.45)', 1.6);
      line([ex - s * 0.078, ey + 0.014, ex - s * 0.012, ey + up * 1.18 + 0.026, ex + s * 0.096, ey + 0.026], 'rgba(110,62,42,0.5)', 1.8);
      if (mood === 'glad') line([ex - s * 0.05, ey - 0.056, ex + s * 0.01, ey - 0.068, ex + s * 0.07, ey - 0.046], 'rgba(130,76,54,0.35)', 2);
    });
    /* nose and mouth */
    blot(0, -0.225, 0.085, 0.03, '110,60,42', 0.42); [-1, 1].forEach(function (s) { c.fillStyle = 'rgba(66,30,20,0.62)'; c.beginPath(); c.ellipse(X(s * 0.03), Y(-0.206), 0.013 * K, 0.0075 * K, -s * 0.35, 0, 7); c.fill(); line([s * 0.05, -0.15, s * 0.078, -0.19, s * 0.052, -0.212], 'rgba(140,80,56,0.5)', 2); });
    blot(0, -0.13, 0.03, 0.06, '255,240,226', 0.28);
    var mw = fem ? 0.098 : 0.108, my = -0.302, k = mood === 'glad' ? 0.032 : mood === 'firm' ? -0.004 : mood === 'focus' ? 0.002 : mood === 'nap' ? 0.012 : 0.013, lip = mixHex(skin, fem ? '#b93d4c' : '#a8564a', fem ? 0.62 : 0.46);
    blot(0, my - 0.062, 0.1, 0.022, '120,66,48', 0.34);
    c.fillStyle = mixHex(lip, '#5a1f1c', 0.16); c.beginPath(); c.moveTo(X(-mw), Y(my + k)); c.quadraticCurveTo(X(-mw * 0.4), Y(my + 0.026), X(-0.02), Y(my + 0.027)); c.lineTo(X(0), Y(my + 0.021)); c.lineTo(X(0.02), Y(my + 0.027)); c.quadraticCurveTo(X(mw * 0.4), Y(my + 0.026), X(mw), Y(my + k)); c.quadraticCurveTo(X(0), Y(my - k * 0.8), X(-mw), Y(my + k)); c.fill();
    c.fillStyle = lip; c.beginPath(); c.moveTo(X(-mw * 0.94), Y(my + k)); c.quadraticCurveTo(X(0), Y(my - k * 0.8), X(mw * 0.94), Y(my + k)); c.quadraticCurveTo(X(mw * 0.45), Y(my - 0.046), X(0), Y(my - 0.044)); c.quadraticCurveTo(X(-mw * 0.45), Y(my - 0.046), X(-mw * 0.94), Y(my + k)); c.fill();
    if (mood === 'glad') { c.beginPath(); c.moveTo(X(-mw * 0.8), Y(my + k * 0.62)); c.quadraticCurveTo(X(0), Y(my - 0.006), X(mw * 0.8), Y(my + k * 0.62)); c.quadraticCurveTo(X(0), Y(my - 0.052), X(-mw * 0.8), Y(my + k * 0.62)); c.fillStyle = '#f7f3ee'; c.fill(); }
    line([-mw, my + k, 0, my - k * 1.1, mw, my + k], 'rgba(84,32,28,0.75)', mood === 'glad' ? 1.6 : 2.4); blot(0, my - 0.024, 0.035, 0.01, '255,235,228', 0.35);
    [-1, 1].forEach(function (s) { blot(s * (mw + 0.012), my + k, 0.02, 0.02, '110,60,44', 0.35); if (mood === 'glad') line([s * 0.105, -0.17, s * 0.165, -0.24, s * 0.15, -0.3], 'rgba(140,80,58,0.3)', 2.4); });
    var tex = mkTex(cv, 0, 0, true); faceTexCache[key] = tex; return tex;
  }
  function faceMesh(tex, parent, fem) {
    var m = new T.Mesh(headGeo(fem), new T.MeshStandardMaterial({ map: tex, roughness: 0.56, envMapIntensity: 0.26, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.07 }));
    m.userData.skull = 1; m.castShadow = true; parent.add(m); return m;
  }
  /* A shoe: slices from the heel to the toe [z, half the width, top] */
  var SHOE = { office: [[-0.1, 0.02, 0.05], [-0.092, 0.05, 0.1], [-0.05, 0.056, 0.12], [0.02, 0.055, 0.125], [0.08, 0.056, 0.1], [0.14, 0.06, 0.075], [0.2, 0.058, 0.062], [0.25, 0.043, 0.052], [0.276, 0.016, 0.036]], safety: [[-0.106, 0.026, 0.06], [-0.096, 0.058, 0.115], [-0.05, 0.064, 0.14], [0.02, 0.063, 0.145], [0.08, 0.064, 0.122], [0.13, 0.069, 0.1], [0.19, 0.07, 0.092], [0.24, 0.056, 0.082], [0.27, 0.024, 0.055]] };
  function shoeGeo(L, grow, top, low) {
    var p = [], idx = [], n = 10, i, j;
    L.forEach(function (s) { for (i = 0; i <= n; i++) { var a = Math.PI * i / n, h = top == null ? s[2] : Math.min(top, s[2]); p.push(Math.cos(a) * (s[1] + grow), low + (h - low) * Math.pow(Math.sin(a), 0.62), s[0] + (s[0] > 0.2 ? grow : s[0] < -0.08 ? -grow : 0)); } });
    for (j = 0; j < L.length - 1; j++) for (i = 0; i <= n; i++) { var q0 = j * (n + 1) + i, q1 = j * (n + 1) + (i + 1) % (n + 1), r = n + 1; idx.push(q0, q1, q1 + r, q0, q1 + r, q0 + r); }
    return makeGeo(p, null, idx);
  }
  var shoeG = {};
  function paintShoe(p, x, kind) {
    var w = kind === 'office' ? 'office' : 'safety', k = kind, G = shoeG[w] || (shoeG[w] = [shoeGeo(SHOE[w], 0, null, 0.012), shoeGeo(SHOE[w], 0.005, w === 'office' ? 0.026 : 0.036, 0.004)]), y;
    var C = { office: ['#2a1a13', '#120c09'], safety: ['#1c1d20', '#33363b'], clean: ['#e9edf1', '#c5ced7'], sneak: ['#e8eaed', '#f7f7f5'], boot: ['#17171c', '#0c0c10'] }[k] || ['#1c1d20', '#33363b'], turn = [0, x > 0 ? 7 : -7, 0];
    use(p, k === 'clean' || k === 'sneak' ? 'plastic' : 'leather'); paint(p, G[0], C[0], [x, 0, 0], turn); use(p, 'dark'); paint(p, G[1], C[1], [x, 0, 0], turn);
    if (k === 'safety' || k === 'sneak') for (y = 0; y < 3; y++) paint(p, 'box', k === 'safety' ? '#4a4e55' : '#94a3b8', [x + (x > 0 ? 1 : -1) * (0.008 + y * 0.004), 0.133 - y * 0.012, 0.045 + y * 0.032], [18, turn[1], 0], [0.062, 0.007, 0.01]);
    if (k === 'boot') { use(p, 'leather'); paint(p, tube([[0.42, 0.093], [0.2, 0.086], [0.08, 0.08]], { na: 14 }), C[0], [x, 0, 0]); use(p, 'fur'); paint(p, fur(0.088, 0.034, 9), '#f4f4f2', [x, 0.42, 0]); }
  }
  function paintHand(p, x, col) { /* hanging down, the palm towards the leg */
    var s = x > 0 ? 1 : -1; use(p, 'skin'); paint(p, 'ball', col, [x, 1.118, 0.002], 0, [0.026, 0.056, 0.043]);
    [[-0.03, 0.082], [-0.0105, 0.1], [0.0095, 0.106], [0.029, 0.094]].forEach(function (f) { paint(p, limb([[x, 1.082, f[0], 0.0125], [x - s * 0.006, 1.08 - f[1] * 0.5, f[0] * 1.04, 0.0118], [x - s * 0.024, 1.08 - f[1], f[0] * 1.02, 0.0085]], 5), col); });
    paint(p, limb([[x - s * 0.004, 1.15, 0.03, 0.015], [x - s * 0.014, 1.108, 0.055, 0.013], [x - s * 0.022, 1.066, 0.06, 0.0095]], 5), col);
  }
  /* The seat of the trousers: slopes back between the legs instead of ending in a ledge */
  function hipGeo() {
    var na = 28, g = tube(HIPS, { ex: 1, ez: 0.555, na: na }), P = g.attributes.position, N, i, j, k;
    for (i = 0; i < P.count; i++) { k = Math.max(0, Math.min(1, (1.35 - P.getY(i)) / 0.16)); P.setZ(i, P.getZ(i) * (1 - 0.6 * k * k * (3 - 2 * k))); }
    g.computeVertexNormals(); N = g.attributes.normal;
    for (j = 0; j < N.count; j += na + 1) { var a = j, b = j + na, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); }
    return g;
  }
  var LEGP = [[1.45, 0.05], [1.44, 0.095], [1.4, 0.118], [1.33, 0.128], [1.24, 0.13], [1.14, 0.127], [0.96, 0.11], [0.83, 0.097], [0.745, 0.092], [0.66, 0.09], [0.5, 0.088], [0.32, 0.081], [0.14, 0.079], [0.085, 0.081], [0.084, 0.05]], HIPS = [[1.45, 0.24], [1.38, 0.246], [1.31, 0.247], [1.27, 0.232], [1.235, 0.2], [1.205, 0.15], [1.185, 0.085], [1.18, 0.01]];
  var SKINARM = [[2.0, 0.07], [1.86, 0.064], [1.7, 0.057], [1.6, 0.052], [1.5, 0.054], [1.4, 0.05], [1.28, 0.04], [1.18, 0.033], [1.14, 0.031]], SLEEVE = [[2.118, 0.015], [2.112, 0.04], [2.088, 0.066], [2.03, 0.082], [1.94, 0.084], [1.82, 0.079], [1.7, 0.074], [1.6, 0.071], [1.5, 0.069], [1.38, 0.067], [1.26, 0.059], [1.18, 0.054]];
  /* Clothes, neck, hands and shoes of one person as corners for the skinned mesh */
  function dressPen(lk) {
    var fit = FIT[lk.outfit] || FIT.polo, col = lk.shirt || '#4f46e5', main = fit.main(col), prof = fit.prof || TORSO, skin = skinTone(lk.skin), fem = !!lk.isFem, p = skinPen(), wp = bodyWarp(prof, fem, fit.ease || (fit.tuck ? 0 : 0.015)), pants = !fit.own && lk.pants || fit.pants || lk.pants0 || COMPANY_PANTS[0], glove = fit.glove || skin;
    var o = {
      skin: skin, col: col, main: main, mat: function (k) { use(p, k); },
      pat: function (a0, a1, y0, y1, c, lift) { paint(p, tube(prof, { ex: EX, ez: EZ, a0: a0, a1: a1, y0: y0, y1: y1, lift: lift || 0.012, na: Math.max(1, Math.ceil((a1 - a0) / 15)) }), c); },
      fan: function (a0, a1, y0, y1, c, lift) { paint(p, tube(prof, { ex: EX, ez: EZ, a0: a0, a1: a1, y0: y0, y1: y1, lift: lift || 0.012, na: 4, ny: Math.max(3, Math.ceil((y0 - y1) * 15)) }), c); },
      dot: function (a, y, r, c, up) { var q0 = onBody(prof, a, y, 0.026 + (up || 0) * 0.02); paint(p, 'disc', c, q0.at, q0.rot, [r * 1.45, r, 1]); },
      disc: function (a, y, r, c) { var w = r * 1.5 / (radAt(prof, y) * EX) / RAD, h = function (t) { return Math.sqrt(Math.max(0, 1 - Math.pow(1 - 2 * t, 2))) * w; }; paint(p, tube(prof, { ex: EX, ez: EZ, a0: function (t) { return a - h(t); }, a1: function (t) { return a + h(t); }, y0: y + r, y1: y - r, lift: 0.014, na: 5, ny: 14 }), c); },
      flower: function (a, y, r, c) { var q0 = onBody(prof, a, y, 0.016), i, s = Math.sin(q0.rot[1] * RAD), cc = Math.cos(q0.rot[1] * RAD); for (i = 0; i < 5; i++) { var w = i * 72 * RAD + a, u = Math.cos(w) * r * 0.98, v = Math.sin(w) * r * 0.7; paint(p, 'disc', c, [q0.at[0] + u * cc, q0.at[1] + v, q0.at[2] - u * s], q0.rot, [r * 0.76, r * 0.54, 1]); } paint(p, 'disc', '#e59a24', [q0.at[0] + s * 0.006, q0.at[1], q0.at[2] + cc * 0.006], q0.rot, [r * 0.48, r * 0.34, 1]); },
      bead: function (at, r, c) { p.warp = null; paint(p, 'bead', c, at, 0, r); p.warp = wp; }, /* at = the real place */
      ring: function (y, R, Rz, r, c) { p.warp = null; paint(p, fur(1, r / R, 15), c, [0, y, -0.012], 0, [R, R, Rz]); p.warp = wp; },
      box: function (at, size, c) { paint(p, 'box', c, at, 0, size); },
      stick: function (a, y, c) { var q0 = onBody(prof, a, y, 0.02); use(p, 'plastic'); paint(p, 'box', c, q0.at, q0.rot, [0.016, 0.06, 0.016]); use(p, 'cloth'); },
      front: function (c, y1) { var d = dk(c, 0.22), y; o.pat(-3, 3, 1.5, y1, lt(c, 0.05), 0.013); o.pat(3, 3.7, 1.5, y1, d, 0.012); for (y = 1.44; y > y1 + 0.02; y -= 0.115) o.dot(0, y, 0.0085, lt(c, 0.4)); },
      pocket: function (s, y0, y1, c, flap) { var a = s > 0 ? 17 : -49, b = s > 0 ? 49 : -17, d = dk(c, 0.2); o.pat(a - 0.8, b + 0.8, y0 + 0.004, y1 - 0.006, d, 0.012); o.pat(a, b, y0, y1, c, 0.016); if (flap) { o.pat(a - 0.8, b + 0.8, y0 + 0.012, y0 - 0.052, d, 0.019); o.pat(a - 0.6, b + 0.6, y0 + 0.012, y0 - 0.044, lt(c, 0.05), 0.024); o.dot((a + b) / 2, y0 - 0.03, 0.007, dk(c, 0.4), 0.3); } else o.pat(a, b, y0, y0 - 0.016, d, 0.02); },
      word: function (w, a, y, da, dy, c, lift) { /* read from outside: left to right = growing angle seen from the front, falling seen from the back */
        var cw = da / 1.8, wd = 0, x = 0; w.split('').forEach(function (ch) { wd += GLYPH[ch][0].length + 1; }); w.split('').forEach(function (ch) { var at = x - (wd - 1) / 2; x += GLYPH[ch][0].length + 1; GLYPH[ch].forEach(function (row, r) { for (var s = 0; s < row.length; s++) if (row[s] === '#') { var e = s; while (row[e + 1] === '#') e++; var p0 = a + (at + s) * cw, p1 = a + (at + e + 1) * cw; o.pat(p0, p1, y + (2.5 - r) * dy, y + (1.5 - r) * dy, c, lift || 0.018); s = e; } }); });
      },
      logo: function (c, y, under) { o.word('AISIN', 33, y, 2.9, 0.0068, c, 0.022); if (under) o.pat(20, 46, y - 0.024, y - 0.029, under, 0.022); },
      collar: function (c, open, shirt) { /* open 0..1 = how far it falls apart; shirt = the collar under a jacket */
        var v = 11 + (open || 0) * 20, dp = 0.075 + (open || 0) * 0.12; if (!shirt) o.fan(function (t) { return -v * (1 - t); }, function (t) { return v * (1 - t); }, 1.605, 1.555 - dp, skin, 0.014);
        paint(p, tube([[1.606, 0.124], [1.585, 0.134], [1.56, 0.235]], { ex: EX, ez: EZ, a0: v * 0.8, a1: 360 - v * 0.8, na: 20 }), dk(c, 0.1));
        [-1, 1].forEach(function (s) { var a = function (t) { return s * (v * 0.7 + (shirt ? 2 : 16) * t); }, b = function (t) { return s * (178 - 128 * Math.pow(t, 0.7)); }; [[0.026, dk(c, 0.3), 0.004], [0.034, c, 0]].forEach(function (e) { paint(p, tube(prof, { ex: EX, ez: EZ, a0: s > 0 ? a : b, a1: s > 0 ? b : a, y0: 1.588, y1: (shirt ? 1.49 : 1.468) - e[2], lift: e[0], na: 9, ny: 4 }), e[1]); }); });
      },
      belt: function () { use(p, 'leather'); o.pat(-180, 180, 0.88, 0.826, '#241812', 0.014); use(p, 'metal'); o.box([0, 0.853, 0.366], [0.09, 0.05, 0.02], '#b9bec6'); use(p, 'cloth'); },
      badge: function (c) { /* neck strap and card */
        var st = dk(c || '#1d4ed8', 0.12); [-1, 1].forEach(function (s) { o.fan(function (t) { return s * (30 * Math.pow(1 - t, 1.25) + 0.5) - 1.5; }, function (t) { return s * (30 * Math.pow(1 - t, 1.25) + 0.5) + 1.5; }, 1.535, 1.185, st, 0.04); });
        var q0 = onBody(prof, 0, 1.115, 0.05), z = q0.at[2]; use(p, 'metal'); paint(p, 'box', '#cbd2da', [0, 1.186, z - 0.004], 0, [0.022, 0.024, 0.012]); use(p, 'plastic'); paint(p, 'box', '#2456a6', [0, 1.115, z], 0, [0.128, 0.128, 0.012]); paint(p, 'box', '#f4f6f8', [0, 1.104, z + 0.007], 0, [0.112, 0.092, 0.004]); paint(p, 'box', '#8fa3b8', [0, 1.119, z + 0.0095], 0, [0.044, 0.044, 0.003]); paint(p, 'bead', '#c99a78', [0, 1.124, z + 0.012], 0, [0.014, 0.012, 0.003]); paint(p, 'box', '#3a4657', [0, 1.107, z + 0.0125], 0, [0.034, 0.014, 0.003]); [1.083, 1.07].forEach(function (y, i) { paint(p, 'box', '#64748b', [0, y, z + 0.0095], 0, [0.08 - i * 0.02, 0.006, 0.003]); }); use(p, 'cloth');
      },
      suit: function (c) { /* the white coverall */
        var d = dk(main, 0.14), a; use(p, 'silk'); o.pat(-2, 2, 1.56, 0.72, '#f6f8fa', 0.016); o.pat(2, 2.8, 1.56, 0.72, d, 0.013); for (a = -150; a < 180; a += 60) o.pat(a - 0.5, a + 0.5, 1.44, 0.72, d, 0.006); o.pat(-180, 180, 0.99, 0.93, c || lt(main, 0.3), 0.014); o.pat(-180, 180, 0.928, 0.922, d, 0.01); if (c) { o.pat(-180, 180, 1.36, 1.342, c, 0.012); }
        paint(p, tube([[1.63, 0.142], [1.59, 0.146], [1.56, 0.23], [1.53, 0.27]], { ex: EX, ez: EZ }), lt(main, 0.25)); var q0 = onBody(prof, 34, 1.24, 0.03); use(p, 'plastic'); paint(p, 'box', '#2456a6', q0.at, q0.rot, [0.12, 0.085, 0.01]); q0 = onBody(prof, 34, 1.236, 0.036); paint(p, 'box', '#f7f9fb', q0.at, q0.rot, [0.105, 0.06, 0.008]); q0 = onBody(prof, 27, 1.238, 0.043); paint(p, 'box', '#a87f63', q0.at, q0.rot, [0.028, 0.038, 0.005]); use(p, 'cloth');
      },
      hood: function (c) { p.warp = null; paint(p, limb([[0.12, 2.17, 0.03, 0.03], [0.15, 2.16, -0.07, 0.05], [0.07, 2.13, -0.165, 0.062], [-0.07, 2.13, -0.165, 0.062], [-0.15, 2.16, -0.07, 0.05], [-0.12, 2.17, 0.03, 0.03]], 8, 3), c); p.warp = wp; } /* folded down on the back */
    };
    use(p, fit.bag ? 'silk' : 'cloth'); p.warp = wp;
    if (fit.tuck) { paint(p, tube(prof, { ex: EX, ez: EZ, y1: 0.84, na: 28 }), main); paint(p, tube(prof, { ex: EX, ez: EZ, y0: 0.85, y1: 0.81, na: 28 }), pants); o.belt(); } else paint(p, tube(prof, { ex: EX, ez: EZ, na: 28 }), main);
    fit.body(o); use(p, 'cloth'); p.warp = null;
    /* neck, hips, legs, shoes */
    use(p, 'skin'); paint(p, tube([[2.35, 0.06], [2.27, 0.061], [2.2, 0.07], [2.13, 0.1]], { ex: fem ? 0.84 : 1, ez: fem ? 0.86 : 1.04, na: 14 }), skin, [0, 0, -0.022]); use(p, fit.bag ? 'silk' : 'cloth');
    paint(p, hipGeo(), pants, [0, 0, -0.012]);
    [-1, 1].forEach(function (s) {
      var L = s < 0 ? 7 : 9, A = s < 0 ? 1 : 4, x = s * HIP_X, ax = s * (fem ? SHO_F : SHO_X), cu = fit.cuff(col), y;
      p.rig = toJoint(L, KNEE_Y, 0.075); use(p, fit.bag ? 'silk' : 'cloth'); paint(p, tube(LEGP, { na: 14, ez: 1.06 }), pants, [x, 0, 0]); if (!fit.own) paint(p, tube(LEGP, { y0: 1.2, y1: 0.12, a0: -2.5, a1: 2.5, lift: 0.0025, ez: 1.06, na: 1 }), lt(pants, 0.1), [x, 0, 0]); /* the crease */
      p.rig = toBone(L + 1); paintShoe(p, x, fit.shoe); if (fit.bag) { use(p, 'silk'); paint(p, tube([[0.17, 0.086], [0.12, 0.09], [0.075, 0.082]], { na: 14 }), dk(pants, 0.06), [x, 0, 0]); }
      p.rig = toJoint(A, ELB_Y, 0.06); use(p, 'skin'); p.warp = function (X, Y, Z, O) { var k = Math.max(0, (Y - 1.93) / 0.19); O[0] = X - s * k * k * 0.075; O[1] = Y - k * k * 0.012; O[2] = Z - k * k * 0.012; }; /* the shoulder leans towards the neck */
      if (fit.short || fit.wide) paint(p, tube(SKINARM, { na: 12, ex: 0.94, ez: 1.04 }), skin, [ax, 0, 0]);
      use(p, fit.bag ? 'silk' : 'cloth');
      if (fit.short) { paint(p, tube([[2.118, 0.015], [2.112, 0.04], [2.088, 0.066], [2.03, 0.083], [1.94, 0.087], [1.84, 0.086], [1.755, 0.087], [1.754, 0.06]], { na: 14 }), main, [ax, 0, 0]); paint(p, tube([[1.79, 0.0885], [1.757, 0.089]], { na: 14 }), cu, [ax, 0, 0]); if (fit.band) paint(p, tube([[1.9, 0.0885], [1.888, 0.0885]], { na: 14 }), cu, [ax, 0, 0]); }
      else if (fit.wide) { paint(p, tube([[2.122, 0.015], [2.116, 0.045], [2.088, 0.072], [2.02, 0.092], [1.85, 0.11], [1.66, 0.134], [1.5, 0.15], [1.498, 0.1]], { na: 16 }), main, [ax, 0, 0]); paint(p, tube([[1.56, 0.149], [1.51, 0.153]], { na: 16 }), cu, [ax, 0, 0]); }
      else { paint(p, tube(SLEEVE, { na: 14 }), main, [ax, 0, 0]); if (fit.fur) { use(p, 'fur'); paint(p, fur(0.058, 0.03, 9), '#f4f4f2', [ax, 1.2, 0]); } else paint(p, tube(fit.thin ? [[1.186, 0.05], [1.168, 0.05]] : [[1.25, 0.0615], [1.18, 0.0575], [1.178, 0.03]], { na: 14 }), cu, [ax, 0, 0]); }
      p.warp = null; p.rig = toBone(A + 1); if (fit.watch && s > 0) { use(p, 'dark'); paint(p, 'can', '#1f2329', [ax, 1.215, 0], 0, [fit.short ? 0.041 : 0.06, 0.026, fit.short ? 0.043 : 0.06]); use(p, 'metal'); paint(p, 'can', '#c9d1da', [ax + (fit.short ? 0.04 : 0.058), 1.215, 0], [0, 0, 90], [0.024, 0.012, 0.024]); }
      use(p, 'skin'); if (!(fit.short || fit.wide)) paint(p, tube([[1.22, 0.036], [1.13, 0.032]], { na: 10 }), glove, [ax, 0, 0]); paintHand(p, ax, fit.fur ? '#f4f4f2' : glove);
    });
    return p;
  }
  /* The joints of everybody live in one small picture (23 people, 11 joints each) that goes to the graphics card once per frame, not once per person */
  var bonePool = null;
  function newSkeleton(list) {
    var sk = new T.Skeleton(list), P = bonePool, i;
    if (!P) { P = bonePool = { data: new Float32Array(32 * 32 * 4), free: [], used: [], tex: null }; P.tex = new T.DataTexture(P.data, 32, 32, T.RGBAFormat, T.FloatType); P.tex.needsUpdate = true; for (i = 22; i >= 0; i--) P.free.push(i); }
    if (!P.free.length) return sk; /* more than 23: this one keeps a picture of its own */
    sk.slot = P.free.pop(); sk.boneMatrices = P.data.subarray(sk.slot * 176, sk.slot * 176 + 176); sk.boneTexture = P.tex; sk.boneTextureSize = 32; P.used.push(sk);
    sk.update = function () { }; sk.dispose = function () { var n = P.used.indexOf(sk); if (n >= 0) { P.used.splice(n, 1); P.free.push(sk.slot); } };
    return sk;
  }
  function bonesUp() { if (bonePool) bonePool.used.forEach(function (sk) { T.Skeleton.prototype.update.call(sk); }); } /* scene.onBeforeRender: all places are known, nothing is drawn yet */
  function skinnedMesh(pen, bones, parent) {
    if (bones.slot) for (var i = 0; i < pen.b.length; i++) pen.b[i] += bones.slot * 11;
    var g = penGeo(pen), m = new T.SkinnedMesh(g, pbrMat()); g.boundingSphere = new T.Sphere(new T.Vector3(0, 1.35, 0.1), 1.75); /* room for a raised hand */
    m.castShadow = true; m.userData.voMerged = 1; parent.add(m); m.bind(bones, new T.Matrix4()); return m;
  }
  /* handRaised null = never needs the hand sign (people of the QC room) */
  function buildAvatarMesh3D(lk, sitting, handRaised) {
    var g = new T.Group(), body = new T.Group(), col = lk.shirt || '#4f46e5', fem = !!lk.isFem, B = {}, list = [body], sx = fem ? SHO_F : SHO_X; g.add(body);
    addContactAO(g, 0, 0.02, 0, 1.5, 1.5, 0.78);
    var haloMat = new T.MeshBasicMaterial({ color: '#22c55e', side: T.DoubleSide, transparent: true, opacity: 0.65, toneMapped: false });
    var halo = new T.Mesh(new T.RingGeometry(0.64, 0.9, 36), haloMat); halo.rotation.x = -Math.PI / 2; halo.position.y = 0.04; g.add(halo);
    /* bones: 0 body, 1-3 arm L (upper, fore, grip), 4-6 arm R, 7-8 leg L, 9-10 leg R. L is the side of -x, as before */
    function bone(n, up, x, y) { var b = new T.Bone(), o = up === body ? [0, 0] : up.at; b.at = [x, y]; b.position.set(x - o[0], y - o[1], 0); up.add(b); B[n] = b; list.push(b); return b; }
    [['L', -1], ['R', 1]].forEach(function (s) { bone('grip' + s[0], bone('fore' + s[0], bone('arm' + s[0], body, s[1] * sx, SHO_Y), s[1] * sx, ELB_Y), s[1] * sx, GRIP_Y); });
    [['L', -1], ['R', 1]].forEach(function (s) { bone('shin' + s[0], bone('leg' + s[0], body, s[1] * HIP_X, HIP_Y), s[1] * HIP_X, KNEE_Y); });
    g.updateMatrixWorld(true); var skel = newSkeleton(list), bodyMesh = skinnedMesh(dressPen(lk), skel, body);
    if (lk.prop && lk.prop !== 'none' && lk.prop !== 'auto') { var pp = newPen(1); paintProp(pp, lk.prop); penMesh(pp, B.gripR, true); }
    /* Head */
    var head = new T.Group(); head.position.set(0, HEAD_Y, 0); body.add(head);
    var ft = faceTex(lk), lidsTex = faceTex(lk, true), skull = faceMesh(ft, head, fem);
    var hp = newPen(1), tp = newPen(1); hp.warp = tp.warp = headWarp(fem); paintHead(hp, tp, lk);
    var hair = penMesh(hp, head, false), top = penMesh(tp, head, false), tall = 0; [hp, tp].forEach(function (pn) { for (var i = 1; i < pn.p.length; i += 3) if (pn.p[i] > tall) tall = pn.p[i]; });
    var cp = newPen(1); use(cp, 'cloth'); paint(cp, tube([[0.63, 0.02], [0.62, 0.3], [0.58, 0.36], [0.3, 0.38], [0.06, 0.36], [0.02, 0.33]], { na: 22 }), mixHex(col, '#cfd4da', 0.45)); paint(cp, tube([[0.605, 0.335], [0.59, 0.358]], { na: 22, lift: 0.006 }), dk(col, 0.25));
    var cushion = penMesh(cp, g, false); cushion.visible = false; /* a pouf for those who sit where no chair is */
    var handBadge = null;
    if (handRaised !== null) { handBadge = makeSignSprite('✋', '#fde047', '#0f172a', '#d97706', 96, 96, 0.9); handBadge.position.set(0.95, 2.75, 0); handBadge.visible = !!handRaised; body.add(handBadge); }
    var e = Object.assign({ sx: sx, group: g, body: body, cushion: cushion, haloMat: haloMat, halo: halo, handBadge: handBadge, bodyMesh: bodyMesh, skel: skel, head: head, top: top, hair: hair, tall: HEAD_Y + tall, gear: null, skull: skull, face: ft, lids: lidsTex }, B);
    if (sitting) { sitLegs(e, 0.82); restArms(e, true); } else gait(e, null); settle(e); return e;
  }

  /* ---------- v306: how the joints move ----------
     Every picture starts from gait() or sitLegs(); gestures and work then place a hand with reach() (upper arm, elbow and hand like a real arm); settle() keeps a cup upright. */
  function gait(e, ph, run) { /* ph = phase of the steps, null = stands; run 0 walks, 1 runs */
    var L = e.legL, R = e.legR; e.body.position.z = 0; e.tip = 0;
    if (ph == null) { L.rotation.set(0.01, 0, -0.035); R.rotation.set(-0.03, 0, 0.035); e.shinL.rotation.x = 0.03; e.shinR.rotation.x = 0.07; e.body.position.y = -0.003; restArms(e, false); return; }
    var s = Math.sin(ph), c = Math.cos(ph), A = run ? 0.74 : 0.42, K = run ? 1.45 : 0.85, f = run ? 0.16 : 0.04, bend = function (q0) { return 0.1 + K * q0 * q0; };
    L.rotation.set(s * A - f, 0, -0.02); R.rotation.set(-s * A - f, 0, 0.02); e.shinL.rotation.x = bend(0.5 - 0.5 * c); e.shinR.rotation.x = bend(0.5 + 0.5 * c);
    e.body.position.y = -1.36 * (1 - Math.cos(A * s)) * (run ? 0.35 : 0.8) - (run ? 0.03 : 0.01);
    var w = run ? 0.72 : 0.42, b = run ? -1.25 : -0.3; e.armL.rotation.set(-s * w + (run ? 0.12 : 0), 0, -0.1); e.armR.rotation.set(s * w + (run ? 0.12 : 0), 0, 0.1); e.foreL.rotation.set(b - s * 0.15, 0, run ? 0.25 : 0); e.foreR.rotation.set(b + s * 0.15, 0, run ? -0.25 : 0);
  }
  function restArms(e, sit) {
    if (sit) { e.armL.rotation.set(-0.42, 0, -0.06); e.armR.rotation.set(-0.42, 0, 0.06); e.foreL.rotation.set(-0.86, 0, 0.16); e.foreR.rotation.set(-0.86, 0, -0.16); }
    else { e.armL.rotation.set(0.03, 0, -0.1); e.armR.rotation.set(0.03, 0, 0.1); e.foreL.rotation.set(-0.2, 0, 0.05); e.foreR.rotation.set(-0.2, 0, -0.05); }
  }
  function sitLegs(e, h) { /* h = the hip joint above the floor: the feet stay on the floor */
    var a = 1.5, up = HIP_Y - KNEE_Y, dn = KNEE_Y, f = 0; if (h > dn + 0.02) a = Math.acos(Math.min(0.96, (h - dn) / up)); else { a = 1.64; f = Math.acos(Math.max(0.2, Math.min(1, (h - up * Math.cos(a)) / dn))); }
    e.legL.rotation.set(-a, 0, -0.07); e.legR.rotation.set(-a, 0, 0.07); e.shinL.rotation.x = e.shinR.rotation.x = a - f; e.body.position.y = h - HIP_Y; e.body.position.z = 0; e.tip = 0;
  }
  var _ik = null;
  /* Puts the hand of one arm at a place of the body (x outwards, y, z forwards). ex, ey, ez = where the elbow points, k = how far on the way there, twist turns the palm */
  function reach(e, side, x, y, z, ex, ey, ez, k, twist) {
    if (!_ik) _ik = { t: new T.Vector3(), n: new T.Vector3(), p: new T.Vector3(), u: new T.Vector3(), v: new T.Vector3(), w: new T.Vector3(), m: new T.Matrix4(), q: new T.Quaternion(), r: new T.Quaternion(), e: new T.Euler() };
    var s = side === 'L' ? -1 : 1, I = _ik, a = SHO_Y - ELB_Y, b = ELB_Y - GRIP_Y, arm = e['arm' + side], fore = e['fore' + side]; k = k == null ? 1 : k;
    I.t.set(s * x - s * e.sx, y - SHO_Y, z); var d = Math.max(0.2, Math.min(a + b - 0.01, I.t.length())); I.n.copy(I.t).normalize();
    var ca = Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))), bend = Math.PI - Math.acos(Math.max(-1, Math.min(1, (a * a + b * b - d * d) / (2 * a * b))));
    I.p.set(s * ex, ey, ez).addScaledVector(I.n, -(s * ex * I.n.x + ey * I.n.y + ez * I.n.z)).normalize(); I.u.copy(I.n).multiplyScalar(ca).addScaledVector(I.p, Math.sqrt(1 - ca * ca)); /* along the upper arm */
    I.v.copy(I.p).multiplyScalar(-1).addScaledVector(I.u, I.u.dot(I.p)).normalize(); /* the elbow opens this way */
    I.w.copy(I.u).multiplyScalar(-1); I.t.crossVectors(I.w, I.v); I.m.makeBasis(I.t, I.w, I.v); I.q.setFromRotationMatrix(I.m); I.r.setFromEuler(I.e.set(-bend, twist ? -s * twist : 0, 0));
    if (k >= 1) { arm.quaternion.copy(I.q); fore.quaternion.copy(I.r); } else { arm.quaternion.slerp(I.q, k); fore.quaternion.slerp(I.r, k); }
  }
  function settle(e) { /* what is in the hand stays level, whatever the arm does */
    ['L', 'R'].forEach(function (s) { var g = e['grip' + s]; g.quaternion.copy(e['arm' + s].quaternion).multiply(e['fore' + s].quaternion).invert(); if (e.tip) { if (!_ik) return; g.quaternion.multiply(_ik.r.setFromEuler(_ik.e.set(-e.tip, 0, 0))); } });
  }
  function holdPose(e, n, sit, k) { /* the way each thing is carried */
    if (!n) return; var s = n === 'mugL' ? 'L' : 'R', w = sit ? 1.52 : 1.6; if (n === 'clip' || n === 'tab') reach(e, s, 0.2, w, 0.33, 0.9, -1, -0.3, k); else reach(e, s, 0.27, w + 0.02, 0.36, 0.7, -1, -0.35, k);
  }

  /* ---------- v287: pieces on the belts, seen in general (no sizes, no model) ---------- */
  var pieceGeo = {};
  function pieceData(k) { return FLOOR_ROW && FLOOR_ROW.pieces && FLOOR_ROW.pieces[k]; }
  var PLAIN = { can: 'puck', orb: 'ball', ball: 'lump' }; /* the work is about 20 dots wide on the screen: the plainer shape looks the same */
  function fewer(a, n) { if (a.length <= n) return a; var o = []; for (var i = 0; i < n; i++) o.push(a[Math.round(i * (a.length - 1) / (n - 1))]); return o; }
  function piecePen(k, plain) { /* plain: for a camera far away */
    if (plain) { var f0 = newPen(), pd0 = pieceData(k); if (!pd0) return null; pd0.forEach(function (i) { if (i[0] === 'limb') paint(f0, limb(fewer(i[2], 8), 3), i[1]); else paint(f0, { can: 'roll', orb: 'bead', ball: 'bead', ring: 'coil' }[i[0]] || i[0], i[1], i[2], i[3], i[4]); }); return f0; }
    var pd = pieceData(k); if (pd) { var pn = newPen(); pn.ink = {}; pd.forEach(function (i) { if (i[0] === 'limb') paint(pn, limb(fewer(i[2], 14), 5), i[1], 0, 0, 1, 0.005); else paint(pn, PLAIN[i[0]] || i[0], i[1], i[2], i[3], i[4], 0.005); }); return pn; }
    var p = newPen(); p.ink = {}; var BLK = '#23272f', GR = '#98a2ae', WH = '#f8fafc', path = function (t) { return [-0.5 + t * 1.0, 0.075, 0.17 * Math.sin(t * Math.PI * 2)]; }, i;
    function cable(a, b, col, r) { var pts = []; for (i = 0; i <= 8; i++) { var q0 = path(a + (b - a) * i / 8); pts.push([q0[0], q0[1], q0[2], r]); } paint(p, limb(pts, 5), col, 0, 0, 1, 0.006); }
    function plug(x, z, yaw) { var c = Math.cos(yaw || 0), s = Math.sin(yaw || 0); paint(p, 'box', WH, [x, 0.11, z], [0, -(yaw || 0) / RAD, 0], [0.24, 0.17, 0.21], 0.008); paint(p, 'box', '#475569', [x + 0.121 * c, 0.115, z + 0.121 * s], [0, -(yaw || 0) / RAD, 0], [0.006, 0.1, 0.13]); }
    function head(x) { paint(p, 'box', GR, [x, 0.12, 0], 0, [0.2, 0.2, 0.2], 0.008); paint(p, 'can', dk(GR, 0.12), [x - 0.17, 0.12, 0], [0, 0, 90], [0.085, 0.18, 0.085], 0.008); paint(p, 'can', '#cbd5e1', [x + 0.02, 0.1, 0.16], 0, [0.075, 0.07, 0.075], 0.006); }
    if (k === 'wire' || k === 'clamp') {
      head(-0.6); cable(0, 1, BLK, 0.042); plug(0.62, 0);
      if (k === 'clamp') { /* metal clamp, paint marks, plastic clamp */
        var m = path(0.2), n = path(0.8);
        paint(p, 'can', '#d5dbe3', [m[0], m[1], m[2]], [0, 0, 90], [0.085, 0.12, 0.085], 0.006); paint(p, 'box', '#d5dbe3', [m[0], 0.05, m[2] + 0.13], 0, [0.12, 0.035, 0.18], 0.006); paint(p, 'can', '#64748b', [m[0], 0.071, m[2] + 0.16], 0, [0.03, 0.01, 0.03]);
        paint(p, 'can', '#0b0d12', [n[0], n[1], n[2]], [0, 0, 90], [0.088, 0.15, 0.088], 0.006); paint(p, 'box', '#0b0d12', [n[0], 0.09, n[2] - 0.13], 0, [0.13, 0.09, 0.13], 0.006);
        ['#ffffff', '#facc15', '#3b82f6', '#ffffff'].forEach(function (c, j) { cable(0.33 + j * 0.095, 0.38 + j * 0.095, c, 0.056); });
      }
    } else if (k === 'holder') { paint(p, 'box', GR, [0, 0.11, 0], 0, [0.36, 0.18, 0.22], 0.008); paint(p, 'can', dk(GR, 0.14), [-0.25, 0.11, 0], [0, 0, 90], [0.085, 0.16, 0.085], 0.008); [-0.05, 0.05].forEach(function (z) { paint(p, 'box', '#d5dbe3', [0.25, 0.12, z], 0, [0.16, 0.025, 0.03], 0.004); }); }
    else if (k === 'ic') [-0.3, 0, 0.3].forEach(function (x) { paint(p, 'box', '#1f2430', [x, 0.07, 0], 0, [0.17, 0.06, 0.15], 0.006); [-1, 1].forEach(function (s) { [-0.05, 0.05].forEach(function (d) { paint(p, 'box', '#d5dbe3', [x + d, 0.05, s * 0.11], 0, [0.03, 0.02, 0.1]); }); }); });
    else if (k === 'hub') { paint(p, 'can', '#c3cad3', [0, 0.08, 0], 0, [0.33, 0.13, 0.33], 0.009); paint(p, 'can', '#aab3bf', [0, 0.165, 0], 0, [0.27, 0.06, 0.27], 0.007); paint(p, 'dome', '#c3cad3', [0, 0.19, 0], 0, [0.2, 0.05, 0.2]); paint(p, 'box', GR, [0.33, 0.13, 0], 0, [0.16, 0.14, 0.18], 0.007); plug(0.47, 0); }
    else if (k === 'det') { paint(p, 'box', GR, [-0.12, 0.08, 0], 0, [0.3, 0.12, 0.2], 0.007); paint(p, 'can', '#1f2430', [-0.3, 0.09, 0], [0, 0, 90], [0.07, 0.1, 0.07], 0.006); paint(p, 'box', '#d5dbe3', [0.09, 0.1, 0], 0, [0.14, 0.03, 0.1], 0.004); plug(0.24, 0); }
    else if (k === 'direct') { paint(p, 'can', GR, [-0.24, 0.13, 0], [0, 0, 90], [0.1, 0.34, 0.1], 0.008); paint(p, 'can', '#d5dbe3', [-0.425, 0.13, 0], [0, 0, 90], [0.07, 0.03, 0.07]); paint(p, 'box', dk(GR, 0.08), [0, 0.13, 0], 0, [0.16, 0.22, 0.24], 0.008); paint(p, 'can', '#cbd5e1', [0, 0.09, 0.22], 0, [0.1, 0.08, 0.1], 0.007); plug(0.2, 0); }
    else if (k === 'inj') [-0.32, 0, 0.32].forEach(function (x, j) { paint(p, 'can', j === 1 ? WH : GR, [x, 0.09, 0], 0, [0.1, 0.15, 0.1], 0.007); paint(p, 'can', j === 1 ? '#dbe2ea' : dk(GR, 0.12), [x, 0.175, 0], 0, [0.065, 0.04, 0.065], 0.005); });
    else { paint(p, 'can', GR, [-0.12, 0.12, 0], [0, 0, 90], [0.09, 0.42, 0.09], 0.008); paint(p, 'box', '#cbd5e1', [0.02, 0.1, 0.13], 0, [0.12, 0.06, 0.14], 0.006); plug(0.2, 0); }
    return p;
  }
  function noInk(pen) { /* the outline copies (same corners, turned inside out) are thinner than a dot at this size: dark parts do without, light parts need the line to stand out from the belt */
    var I = pen.i, o = []; for (var i = 0; i < I.length; i += 3) { if (!pen.ink || !pen.ink[I[i]]) o.push(I[i], I[i + 1], I[i + 2]); } pen.i = o; return pen;
  }
  function pieceMesh(k) {
    if (!pieceGeo[k]) { var m0 = penMesh(noInk(piecePen(k)), null, false); pieceGeo[k] = m0.geometry; var p1 = piecePen(k, true); if (p1) m0.geometry.userData.far = penMesh(p1, null, false).geometry; }
    return new T.Mesh(pieceGeo[k], vcMat()); /* no shadow: too small to see, and there are many */
  }

  /* ---------- v287: the QC room, one builder for each kind of table (where they stand comes from the cloud row) ---------- */
  function quarter(r, x, z) { var q0 = ((Math.round(r / (Math.PI / 2)) % 4) + 4) % 4; return q0 === 0 ? [x, z] : q0 === 1 ? [z, -x] : q0 === 2 ? [-x, -z] : [-z, x]; } /* a point of a table that is turned */
  function qcSpots(list) { /* Leader, Sub-leader, then four operators */
    var by = function (k) { return list.filter(function (i) { return i.k === k; }); }, d = by('desk')[0], out = [], at = function (i, x, z, yaw) { var p = quarter(i.r, x, z); out.push({ x: i.x + p[0], z: i.z + p[1], yaw: yaw + i.r }); };
    if (d) { at(d, -1.15, -1.95, 0); at(d, 1.15, -1.95, 0); } else out.push(null, null);
    by('bench').slice(0, 2).forEach(function (i) { at(i, 0, 1.25, Math.PI); }); by('scope').slice(0, 1).forEach(function (i) { at(i, -0.2, 1.45, Math.PI); }); by('plate').slice(0, 1).forEach(function (i) { at(i, 0.2, 1.75, Math.PI); });
    return out;
  }
  var QC_DO = { bench: [0, 1.25, 'วัดขนาดงานด้วยเวอร์เนีย', '📏'], scope: [-0.2, 1.45, 'ส่องงานที่ Microscope', '🔬'], plate: [0.2, 1.75, 'วัดความสูงที่โต๊ะระดับ', '📐'], grind: [0, 1.45, 'ขัดหน้าตัดชิ้นงาน', '⚙️'], cutter: [0, 1.5, 'ตัดชิ้นงานตรวจ', '⚙️'], fifo: [0, 2.7, 'หยิบงานจากราง FIFO', '📦'], shelf: [0, 1.35, 'หยิบงาน Special Job', '🗂️'], dojo: [0, 1.5, 'ทบทวนตัวอย่าง OK / NG', '🎓'] };
  function qcStations(list) { return list.filter(function (i) { return QC_DO[i.k]; }).map(function (i) { var d = QC_DO[i.k], p = quarter(i.r, d[0], d[1]); return { k: i.k, x: i.x + p[0], z: i.z + p[1], yaw: Math.PI + i.r, what: d[2], ico: d[3] }; }); }
  var qcSt = [];
  function qcNear(n) { var b = null, bd = 1.2; qcSt.forEach(function (s) { var d = Math.hypot(s.x - n.x, s.z - n.z); if (d < bd) { bd = d; b = s; } }); return b; }
  function qcHit(n, i) { /* a box that is not drawn but can be clicked */
    var m = new T.Mesh(new T.BoxGeometry(1.2, 3.0, 1.2), new T.MeshBasicMaterial()); m.position.y = 1.5; m.layers.set(HIDDEN_LAYER); m.userData = { voKind: 'npc', voRef: i }; n.av.group.add(m); interactables.push(m); n.hit = m;
  }
  function stepQc(dt, now, tSec, anim) {
    qcNpcMeshes.forEach(function (n, i) {
      if (!n.hit) qcHit(n, i);
      var av = n.av, hi = n.hi > now; if (n.bub && !hi) { av.group.remove(n.bub); disposeObj3D(n.bub); n.bub = null; }
      if (n.role === 'meas' && qcSt.length) {
        if (!n.at && !n.path) { n.at = qcNear(n) || qcSt[i % qcSt.length]; n.until = now + 4000 + i * 2600; }
        if (!anim) { if (n.path) { n.path = null; n.x = n.at.x; n.z = n.at.z; n.yaw = n.at.yaw; } }
        else if (!hi) {
          if (!n.path && now > n.until) {
            var free = qcSt.filter(function (s) { return s !== n.at && !qcNpcMeshes.some(function (o) { return o !== n && o.at === s; }); }), s = free[Math.floor(Math.random() * free.length)], p = s && gridPath(n.x, n.z, s.x, s.z);
            if (p && p.length && p.every(function (q0) { return q0.x > PART_X && q0.x < ROOM_X2 && q0.z > QC_Z && q0.z < ROOM_Z2; })) { n.path = p.concat([{ x: s.x, z: s.z }]); n.at = s; } else n.until = now + 3000;
          }
          if (n.path) {
            var w = n.path[0], dx = w.x - n.x, dz = w.z - n.z, d = Math.hypot(dx, dz), st = Math.min(d, 2.7 * dt);
            if (d > 0.02) { n.x += dx / d * st; n.z += dz / d * st; n.yaw = Math.atan2(dx, dz); }
            if (d - st < 0.06) { n.path.shift(); if (!n.path.length) { n.path = null; n.yaw = n.at.yaw; n.until = now + 9000 + Math.random() * 9000; } }
            n.ph = (n.ph || 0) + dt * 8.5;
          }
        }
        var yaw = n.yaw; if (hi && n.hx != null) yaw = Math.atan2(n.hx - n.x, n.hz - n.z);
        av.group.position.set(n.x, 0.24, n.z); av.group.rotation.y += turnTo(av.group.rotation.y, yaw) * (anim ? Math.min(1, dt * 8) : 1);
        var go = !!n.path && !hi && anim, k = n.at ? n.at.k : 'bench', m = anim ? Math.sin(tSec * (k === 'grind' ? 7 : k === 'scope' ? 1.4 : 2.6) + n.phase) : 0; gait(av, go ? n.ph : null, 0);
        if (!go) { /* hands at work: slow and exact at the gauges, up at the shelf */
          var hy = k === 'shelf' || k === 'fifo' ? 1.82 : k === 'scope' ? 1.72 : 1.5, hz = k === 'shelf' || k === 'fifo' ? 0.62 : 0.5;
          reach(av, 'R', 0.12 + m * 0.03, hy + m * 0.03, hz, 0.8, -1, -0.2, 1, 0.7); reach(av, 'L', 0.13, hy - 0.02 - m * 0.015, hz - 0.03, 0.8, -1, -0.2, 1, 0.7);
        }
      } else { sitLegs(av, 0.82); av.body.rotation.x = 0.07; typing(av, anim ? tSec + n.phase : 0); }
      if (hi) waveArm(av, 'R', anim ? tSec * 9 : 0, 1);
      settle(av);
    });
  }
  function greetNpc(i) {
    var n = qcNpcMeshes[i], me = actors.filter(function (a) { return a.isMe; })[0]; if (!n) return;
    var end = n.fem ? 'ค่ะ' : 'ครับ', what = n.role === 'pc' ? 'ตรวจข้อมูลคุณภาพ' : n.at ? n.at.what : 'วัดงาน';
    var t = [ 'สวัสดี' + end + ' 👋 ' + (n.path ? 'กำลังไป' : 'กำลัง') + what, (n.path ? 'เดี๋ยวไป' : 'ตอนนี้') + what + ' ' + end, 'ขอบคุณที่แวะมา' + end + ' 😊'][(n.said = (n.said == null ? 0 : n.said + 1)) % 3];
    if (n.bub) { n.av.group.remove(n.bub); disposeObj3D(n.bub); } n.bub = makeSignSprite(t, 'rgba(255,255,255,0.97)', '#0f172a', '#38bdf8', 620, 66, 5.4); n.bub.position.set(0, 4.15, 0); n.av.group.add(n.bub);
    n.hi = performance.now() + 4500; n.hx = me ? me.x : camera.position.x; n.hz = me ? me.z : camera.position.z; say(n.nick + ': ' + t);
  }
  function paperSign(text, w, h, bg, fg, sub) {
    var cv = D.createElement('canvas'), k = 128; cv.width = Math.round(w * k); cv.height = Math.round(h * k); var c = cv.getContext('2d'), F = '"Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif';
    c.fillStyle = bg || '#ffffff'; c.fillRect(0, 0, cv.width, cv.height); c.fillStyle = fg || '#0f172a'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var s = cv.height * (sub ? 0.4 : 0.56); c.font = '800 ' + s + 'px ' + F; c.fillText(text, cv.width / 2, cv.height * (sub ? 0.36 : 0.53), cv.width * 0.92); if (sub) { c.font = '700 ' + cv.height * 0.24 + 'px ' + F; c.fillText(sub, cv.width / 2, cv.height * 0.76, cv.width * 0.92); }
    return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: mkTex(cv, 0, 0, true), toneMapped: false }));
  }
  /* Stores and other places between the lines, painted as one piece each. What stands where comes from the cloud row */
  var autoDoors = [];
  function miniWork(p, kind, x, y, z, yaw) { /* small and simple: many of them lie in the boxes */
    p = p.sub || (p.sub = newPen()); var fr = p.far || (p.far = newPen());
    if (kind === 'hub') paint(fr, 'tile', '#333942', [x, y + 0.05, z], 0, 0.15); else if (kind === 'direct') { paint(fr, 'tile', '#dce8f0', [x, y + 0.05, z - 0.05], 0, [0.07, 1, 0.08]); paint(fr, 'tile', '#2b3038', [x, y + 0.06, z + 0.03], 0, [0.09, 1, 0.08]); } else { paint(fr, 'tile', '#3a4049', [x, y + 0.04, z], [0, (yaw || 0), 0], 0.105); paint(fr, 'tile', '#f3f6f9', [x + 0.05, y + 0.07, z + 0.05], 0, 0.045); }
    if (kind === 'hub') { paint(p, 'puck', '#2b3038', [x, y + 0.03, z], 0, [0.085, 0.05, 0.085]); paint(p, 'puck', '#4a525e', [x, y + 0.075, z], 0, [0.05, 0.05, 0.05]); }
    else if (kind === 'direct') { paint(p, 'puck', '#dce8f0', [x, y + 0.04, z - 0.05], [90, 0, 0], [0.035, 0.08, 0.035]); paint(p, 'lid', '#2b3038', [x, y + 0.045, z + 0.03], 0, [0.09, 0.08, 0.08]); }
    else { paint(p, 'loop', '#2b3038', [x, y + 0.03, z], [90, 0, yaw || 0], [0.062, 0.062, 0.1]); paint(p, 'lid', '#f3f6f9', [x + 0.05, y + 0.05, z + 0.05], 0, [0.045, 0.04, 0.04]); if (kind === 'clamp') paint(p, 'lid', '#9aa4b0', [x - 0.05, y + 0.05, z - 0.04], 0, [0.05, 0.04, 0.04]); }
  }
  /* An open box: four sides, a rim, and the pieces that lie in it. n = pieces in rows */
  function workBox(p, x, y, z, w, h, d, col, kind, nx, nz, shut) {
    var rim = lt(col, 0.18); paint(p, 'box', col, [x, y + h / 2, z], 0, [w, h, d]); paint(p, 'box', rim, [x, y + h - 0.025, z], 0, [w + 0.03, 0.05, d + 0.03]);
    paint(p, 'box', '#ffffff', [x, y + h * 0.5, z + d / 2 + 0.003], 0, [w * 0.34, h * 0.36, 0.006]); if (shut) return;
    paint(p, 'box', dk(col, 0.35), [x, y + h + 0.002, z], 0, [w - 0.08, 0.006, d - 0.08]);
    for (var i = 0; i < nx; i++) for (var j = 0; j < nz; j++) miniWork(p, kind, x + (i - (nx - 1) / 2) * (w - 0.16) / nx, y + h, z + (j - (nz - 1) / 2) * (d - 0.16) / nz, i * 40);
  }
  var BLACK_BOX = '#262b33', NAVY_BOX = '#1e3a8a';
  function wipStacks(p, w, d, most) { /* black boxes, 40 harness pieces each; the work is seen only in the box on top */
    var u = 1.02, v = 0.86, nx = Math.max(1, Math.floor(w / u)), nz = Math.max(1, Math.floor(d / v));
    for (var i = 0; i < nx; i++) for (var j = 0; j < nz; j++) {
      var n = Math.max(3, most - (nz > 1 ? nz - 1 - j ? 0 : 1 : (i * 3) % 4 === 1 ? 1 : 0)), x = (i - (nx - 1) / 2) * u, z = (j - (nz - 1) / 2) * v;
      paint(p, 'box', '#94a3b8', [x, 0.09, z], 0, [0.92, 0.1, 0.76]); for (var k = 0; k < n; k++) workBox(p, x, 0.15 + k * 0.37, z, 0.88, 0.35, 0.72, BLACK_BOX, 'wire', 8, 5, k < n - 1);
    }
  }
  function buildArea(a, parent, B) {
    var g = new T.Group(); g.position.set(a.x, 0.22, a.z); parent.add(g); if (a.r) g.rotation.y = -Math.PI / 2; /* r: a quarter clockwise; w and d of the row are those on the floor */ var W0 = a.r ? a.d : a.w, D0 = a.r ? a.w : a.d, k = a.k, p = newPen(), i, j, n;
    var bx = function (w, h, d, c, x, y, z, ry, rx) { paint(p, 'box', c, [x, y, z], ry || rx ? [rx || 0, ry || 0, 0] : 0, [w, h, d]); };
    var rod = function (r, h, c, x, y, z, rot) { paint(p, 'puck', c, [x, y, z], rot || 0, [r, h, r]); };
    var solid = function (x, z, w, d, h) { if (a.r) { var t0 = x; x = -z; z = t0; t0 = w; w = d; d = t0; } addCollider(a.x + x - w / 2, a.x + x + w / 2, a.z + z - d / 2, a.z + z + d / 2, h); };
    var tint = { rack: '#dbeafe', fg: '#dbeafe', unpack: '#ecfccb', wip: '#ede9fe', zone: '#fde8d3', kara: '#dff3f5', scrap: '#fee2e2', table: '#e2e8f0', kanban: '#e2e8f0', pass: '#dcfce7', mat: '#ede9fe' }[k], bar = { rack: '#2563eb', fg: '#1e3a8a', unpack: '#4d7c0f', wip: '#7e22ce', zone: '#c2410c', kara: '#0f766e', scrap: '#dc2626', table: '#475569', kanban: '#475569', pass: '#15803d', mat: '#7c3aed' }[k];
    bx(W0, 0.03, D0, tint, 0, 0.016, 0);
    var sign = function (x, y, z, most, legs) { var w = Math.min(Math.max(2.4, W0 * 0.7), most || 5), h = w * 0.17, ps = paperSign(a.name, w, h, bar, '#ffffff'); ps.position.set(x, y, z); ps.rotation.x = -0.35; g.add(ps); bx(w + 0.1, h + 0.1, 0.05, '#334155', x, y - 0.012, z - 0.035, 0, -20); if (legs) [-1, 1].forEach(function (s) { bx(0.08, y, 0.08, '#475569', x + s * w * 0.4, y / 2, z - 0.09); }); };
    var screen = function (x, y, z, yaw) { var c = Math.cos(yaw), s = Math.sin(yaw), q = function (dx, dz) { return [x + dx * c + dz * s, z - dx * s + dz * c]; }, b = q(0, -0.03), f = q(0, 0.004), t = q(0, 0.4), deg = yaw / RAD; bx(0.96, 0.6, 0.05, '#0f172a', b[0], y + 0.58, b[1], deg); bx(0.07, 0.3, 0.07, '#64748b', b[0], y + 0.16, b[1], deg); bx(0.4, 0.03, 0.22, '#64748b', b[0], y + 0.015, b[1], deg); bx(0.66, 0.03, 0.2, '#334155', t[0], y + 0.02, t[1], deg);
      var sc = new T.Mesh(new T.PlaneGeometry(0.88, 0.52), new T.MeshBasicMaterial({ map: qcPcTex(), toneMapped: false })); sc.position.set(f[0], y + 0.58, f[1]); sc.rotation.y = yaw; g.add(sc); };
    var chair = function (x, z, c, yaw) { bx(0.62, 0.1, 0.6, c, x, 0.62, z); rod(0.05, 0.55, '#475569', x, 0.32, z); bx(0.56, 0.05, 0.56, '#334155', x, 0.05, z); bx(0.6, 0.62, 0.08, c, x + Math.sin(yaw) * 0.3, 1.0, z + Math.cos(yaw) * 0.3, yaw / RAD); };
    if (k === 'fg') { /* roller lanes: boxes go in at the line side and roll to the shipping side. The back is full, five high */
      var lane = 1.14, nl = Math.max(1, Math.floor((D0 - 1.1) / lane)), deep = Math.max(2, Math.floor((W0 - 0.3) / 1.24)), z0 = 0.45, L = deep * 1.24;
      for (i = 0; i < nl; i++) {
        var zl = z0 + (i - (nl - 1) / 2) * lane, kd = i % 5 === 4 ? 'direct' : i % 5 === 2 ? 'hub' : 'clamp', c1 = kd === 'clamp' ? [5, 2] : [4, 4];
        [-1, 1].forEach(function (s) { bx(L, 0.1, 0.05, '#cbd5e1', 0, 0.36, zl + s * 0.5); [-0.46, 0, 0.46].forEach(function (f) { bx(0.07, 0.34, 0.07, '#64748b', f * L, 0.17, zl + s * 0.5); }); });
        for (j = 0; j < deep * 4; j++) paint(p, 'roll', '#e2e8f0', [(j - (deep * 4 - 1) / 2) * 0.31, 0.38, zl], [90, 0, 0], [0.055, 0.94, 0.055]);
        for (j = 0; j < deep; j++) { /* j = 0 stands at the shipping side */
          n = j === deep - 1 ? 5 : j ? Math.max(3, 5 - (i * 2 + j) % 3) : [3, 1, 4, 0, 2, 5, 1, 3, 0, 2, 4, 1][i % 12];
          for (var t = 0; t < n; t++) workBox(p, (j - (deep - 1) / 2) * 1.24, 0.44 + t * 0.38, zl, 1.08, 0.36, 0.86, NAVY_BOX, kd, c1[0], c1[1], t < n - 1);
        }
      }
      solid(0, z0, L, nl * lane, 2.4); sign(0, 2.75, D0 / 2 - 0.12, 4, 1);
    } else if (k === 'wip' || k === 'rack') { wipStacks(p, W0 - 0.3, D0 - 0.3, 5); solid(0, 0, W0 - 0.2, D0 - 0.2, 2.3); sign(0, 2.45, D0 / 2 - 0.05, 4.6, 1); }
    else if (k === 'unpack') { /* long tables: dirty carton and bags on one side, clean boxes on the other; trolleys for the lines */
      var tl = D0 - 1.6, tx = -W0 / 2 + 0.95; bx(1.5, 0.09, tl, '#f1f5f9', tx, 1.02, 0.35); [-0.46, 0, 0.46].forEach(function (f) { [-0.6, 0.6].forEach(function (s) { bx(0.08, 1, 0.08, '#64748b', tx + s, 0.5, 0.35 + f * tl); }); }); bx(1.3, 0.05, tl - 0.3, '#cbd5e1', tx, 0.34, 0.35);
      n = Math.floor(tl / 1.25); for (i = 0; i < n; i++) { var zu = 0.35 + (i - (n - 1) / 2) * 1.25;
        if (i % 3 === 2) { paint(p, 'lump', '#e0f2fe', [tx - 0.3, 1.25, zu], 0, [0.32, 0.24, 0.34]); paint(p, 'lump', '#f0f9ff', [tx - 0.26, 1.45, zu], 0, [0.12, 0.12, 0.12]); } /* plastic bag */
        else { bx(0.66, 0.46, 0.72, '#c89b63', tx - 0.34, 1.3, zu); [-1, 1].forEach(function (s) { bx(0.36, 0.02, 0.7, '#dcb27c', tx - 0.34 + s * 0.46, 1.52, zu, 0, 0); }); bx(0.5, 0.02, 0.56, '#7c5a30', tx - 0.34, 1.532, zu); }
        workBox(p, tx + 0.38, 1.07, zu, 0.58, 0.3, 0.78, '#60a5fa', i % 2 ? 'direct' : 'wire', 3, 3); }
      for (i = 0; i < 3; i++) bx(1.0, 0.62, 0.9, i % 2 ? '#b98a52' : '#c89b63', tx, 0.68 - 0.02, 0.35 + (i - 1) * 1.9);
      solid(tx, 0.35, 1.5, tl, 1.8);
      [-1, 1].forEach(function (s, c) { var cx = W0 / 2 - 1.05, cz = 0.5 + s * D0 * 0.2; [0.36, 1.0].forEach(function (y) { bx(1.05, 0.06, 1.7, '#94a3b8', cx, y, cz); }); [-0.48, 0.48].forEach(function (x) { [-0.8, 0.8].forEach(function (z) { bx(0.06, z < 0 ? 1.45 : 1.0, 0.06, '#475569', cx + x, z < 0 ? 0.88 : 0.66, cz + z); rod(0.12, 0.07, '#1f2937', cx + x, 0.13, cz + z, [0, 0, 90]); }); }); bx(1.0, 0.07, 0.07, '#f97316', cx, 1.58, cz - 0.8); /* a trolley */
        for (var q = 0; q < 2; q++) for (var y0 = 0; y0 < 2; y0++) workBox(p, cx, y0 ? 1.03 : 0.39, cz + (q - 0.42) * 0.8, 0.86, 0.34, 0.68, '#60a5fa', (c + q) % 2 ? 'direct' : 'wire', 4, 3); solid(cx, cz, 1.1, 1.8); });
      [-1, 1].forEach(function (s) { bx(0.1, 1.2, D0, '#e2e8f0', -W0 / 2 + 0.05, 0.6, 0); }); bx(W0, 1.2, 0.1, '#e2e8f0', 0, 0.6, -D0 / 2 + 0.05); solid(0, -D0 / 2 + 0.05, W0, 0.2); sign(0, 2.1, -D0 / 2 + 0.25, 4, 1);
    } else if (k === 'zone' && a.o === 2) { /* one wide table: three people on each side, the manager at its end in front of the TV; speaker on the left, cabinet on the right */
      var tz = -D0 / 2 + 3.1, tl2 = 3.9, tx2 = 1.1; bx(3.7, 0.1, tl2, '#f1e4cf', tx2, 1.02, tz); [-1.5, 1.5].forEach(function (x) { [-1.7, 1.7].forEach(function (z) { bx(0.14, 1.0, 0.14, '#64748b', tx2 + x, 0.5, tz + z); }); }); bx(0.05, 0.4, tl2 - 0.5, '#fdba74', tx2, 1.26, tz - 0.2);
      for (i = 0; i < 3; i++) [-1, 1].forEach(function (s) { var zs = tz + (i - 1) * 1.24 - 0.1; screen(tx2 + s * 0.62, 1.065, zs, s * Math.PI / 2); chair(tx2 + s * 2.35, zs, '#ea580c', s * Math.PI / 2); });
      chair(tx2, tz + tl2 / 2 + 0.42, '#1e293b', 0); solid(tx2, tz, 3.7, tl2, 1.9);
      var nm2 = paperSign('Department Manager', 1.7, 0.26, '#7c2d12', '#ffffff'); nm2.position.set(tx2, 1.09, tz + tl2 / 2 - 0.2); nm2.rotation.x = -Math.PI / 2; g.add(nm2);
      var vz = D0 / 2 - 0.35; bx(4.6, 2.3, 0.12, '#0b1120', tx2, 2.5, vz); bx(0.14, 1.4, 0.14, '#475569', tx2, 0.75, vz + 0.02); bx(1.8, 0.08, 0.6, '#334155', tx2, 0.06, vz); solid(tx2, vz, 4.6, 0.2, 3.6);
      var t2 = new T.Mesh(new T.PlaneGeometry(4.4, 2.14), new T.MeshBasicMaterial({ map: makeSecondaryMonitorTex(), toneMapped: false })); t2.position.set(tx2, 2.5, vz - 0.066); t2.rotation.y = Math.PI; g.add(t2);
      var lx = -W0 / 2 + 3.2, lz = D0 / 2 - 0.95; bx(1.0, 0.1, 0.9, '#334155', lx, 0.08, lz); bx(0.95, 1.9, 0.8, '#1f2937', lx, 1.08, lz); [[0.62, 0.3], [1.38, 0.3]].forEach(function (c) { rod(c[1], 0.04, '#64748b', lx, c[0] + 0.1, lz - 0.41, [90, 0, 0]); rod(c[1] * 0.55, 0.05, '#0b1120', lx, c[0] + 0.1, lz - 0.42, [90, 0, 0]); }); rod(0.1, 0.05, '#94a3b8', lx, 1.92, lz - 0.41, [90, 0, 0]); solid(lx, lz, 1.0, 0.9, 2);
      var cz2 = -D0 / 2 + 3.9, cl = 5.1, cx2 = W0 / 2 - 0.95; bx(1.2, 2.3, cl, '#e2e8f0', cx2, 1.17, cz2); for (i = 0; i < 4; i++) { var zd = cz2 + (i - 1.5) * cl / 4; bx(0.04, 2.1, cl / 4 - 0.07, i % 2 ? '#cbd5e1' : '#d7dee8', cx2 - 0.61, 1.17, zd); bx(0.05, 0.34, 0.05, '#475569', cx2 - 0.65, 1.2, zd + (i % 2 ? -1 : 1) * 0.48); } bx(0.03, 0.34, 1.9, bar, cx2 - 0.64, 2.05, cz2); solid(cx2, cz2, 1.2, cl, 2.4);
      var cs = paperSign('ตู้เก็บของ', 1.8, 0.3, bar, '#ffffff'); cs.position.set(cx2 - 0.665, 2.05, cz2); cs.rotation.y = -Math.PI / 2; g.add(cs);
      sign(-W0 / 2 + 2.6, 2.3, -D0 / 2 + 0.25, 3.6, 1);
    } else if (k === 'kara') { /* Karakuri corner: tools, a bench and the shelf of spare parts in one row */
      var zb = -D0 / 2 + 0.65, xt0 = -2.65, xw = 1.9, xs = 6.3, sl = 3.6;
      bx(3.9, 1.9, 0.8, '#b91c1c', xt0, 1.0, zb); for (i = 0; i < 4; i++) for (j = 0; j < 5; j++) { var xd = xt0 + (i - 1.5) * 0.96, yd = 0.28 + j * 0.36; bx(0.9, 0.31, 0.03, '#dc2626', xd, yd, zb + 0.41); bx(0.45, 0.04, 0.05, '#e2e8f0', xd, yd + 0.08, zb + 0.44); } bx(3.94, 0.06, 0.84, '#1f2937', xt0, 1.98, zb); solid(xt0, zb, 3.9, 0.8, 2.1);
      bx(5.0, 0.1, 0.8, '#c98f55', xw, 1.02, zb); [-2.35, 0, 2.35].forEach(function (x) { bx(0.12, 1.0, 0.7, '#64748b', xw + x, 0.5, zb); }); bx(4.9, 1.0, 0.05, '#e7d3b5', xw, 1.65, zb - 0.38); solid(xw, zb, 5.0, 0.8, 2.1);
      [-1.6, -1.25, -0.9, -0.55].forEach(function (x, q) { bx(0.07, 0.5, 0.04, ['#475569', '#2563eb', '#f59e0b', '#475569'][q], xw + x, 1.7, zb - 0.33); }); bx(0.4, 0.26, 0.3, '#1d4ed8', xw - 2.1, 1.2, zb + 0.1); bx(0.16, 0.16, 0.5, '#94a3b8', xw - 2.1, 1.36, zb + 0.1);
      /* a small Karakuri in the making: a sloping rail on wheels, a box and its counterweight */
      bx(2.0, 0.05, 0.06, '#cbd5e1', xw + 1.2, 1.5, zb - 0.12); bx(2.0, 0.05, 0.06, '#cbd5e1', xw + 1.2, 1.5, zb + 0.3); [0.25, 2.15].forEach(function (x) { [-0.12, 0.3].forEach(function (z) { bx(0.05, 0.5, 0.05, '#94a3b8', xw + x, 1.3, zb + z); }); }); for (i = 0; i < 6; i++) rod(0.05, 0.4, '#f59e0b', xw + 0.4 + i * 0.32, 1.54, zb + 0.09, [90, 0, 0]); bx(0.5, 0.26, 0.36, '#2563eb', xw + 0.8, 1.72, zb + 0.09); rod(0.14, 0.05, '#475569', xw + 2.2, 1.66, zb + 0.09, [90, 0, 0]); bx(0.14, 0.24, 0.14, '#1f2937', xw + 2.33, 1.3, zb + 0.09);
      [0.3, 0.95, 1.6].forEach(function (y) { bx(sl, 0.05, 0.75, '#cbd5e1', xs, y, zb); }); for (i = 0; i < 3; i++) [-0.36, 0.36].forEach(function (z) { bx(0.07, 1.95, 0.07, '#475569', xs + (i - 1) * (sl - 0.08) / 2, 0.98, zb + z); });
      for (i = 0; i < 5; i++) { var xb1 = xs + (i - 2) * 0.68; bx(0.55, 0.34, 0.6, ['#2563eb', '#f59e0b', '#16a34a'][i % 3], xb1, 0.52, zb); if (i < 3) bx(0.55, 0.34, 0.6, ['#16a34a', '#2563eb', '#f59e0b'][i % 3], xb1, 1.17, zb); else for (j = 0; j < 3; j++) rod(0.15, 0.07, '#1f2937', xb1 - 0.2 + j * 0.2, 1.14, zb, [0, 0, 90]); }
      for (j = 0; j < 4; j++) rod(0.045, 3.4, j % 2 ? '#e2e8f0' : '#94a3b8', xs, 1.68 + (j % 2) * 0.07, zb - 0.22 + j * 0.14, [0, 0, 90]); solid(xs, zb, sl, 0.8, 2.1);
      [['ตู้เก็บเครื่องมือช่าง', xt0, 2.24, 3.0], ['โต๊ะทำงาน', xw, 2.4, 2.0], ['ชั้นเก็บ Spare Karakuri', xs, 2.24, 3.4]].forEach(function (s) { var ps2 = paperSign(s[0], s[3], 0.38, bar, '#ffffff'); ps2.position.set(s[1], s[2], zb + 0.4); g.add(ps2); bx(s[3] + 0.08, 0.46, 0.04, '#334155', s[1], s[2], zb + 0.37); });
      sign(-W0 / 2 + 1.95, 2.3, -D0 / 2 + 0.25, 3.2, 1);
    } else if (k === 'zone') { /* one long table, people face to face. o = the desk of the department manager at its end, a TV behind */
      var sets = a.o ? Math.max(2, Math.min(4, Math.floor((W0 - 4.1) / 1.75))) : 4, u0 = 1.75, tw = sets * u0, x0 = a.o ? -W0 / 2 + (a.r ? 0.35 : 0.7) + tw / 2 : 0; bx(tw, 0.09, 2.3, '#f1e4cf', x0, 1.02, 0); [-0.47, 0, 0.47].forEach(function (f) { bx(0.12, 1.0, 1.9, '#64748b', x0 + f * tw, 0.5, 0); }); bx(tw - 0.2, 0.4, 0.05, '#fdba74', x0, 1.26, 0);
      for (i = 0; i < sets; i++) { var xs = x0 + (i - (sets - 1) / 2) * u0; screen(xs, 1.065, 0.42, 0); screen(xs, 1.065, -0.42, Math.PI); chair(xs, 1.55, '#ea580c', 0); chair(xs, -1.55, '#ea580c', Math.PI); }
      solid(x0, 0, tw, 2.3, 1.9);
      if (a.o) { var bx0 = x0 + tw / 2 + 0.85; bx(1.5, 0.11, 2.7, '#8b5229', bx0, 1.06, 0); [-1.2, 1.2].forEach(function (z) { bx(1.3, 1.0, 0.1, '#6b3f1d', bx0, 0.52, z); }); screen(bx0 + 0.2, 1.115, -0.55, Math.PI / 2); chair(bx0 + 1.55, 0, '#1e293b', Math.PI / 2); solid(bx0, 0, 1.5, 2.7, 1.9);
        var nm = paperSign('Department Manager', 1.7, 0.26, '#7c2d12', '#ffffff'); nm.position.set(bx0 - 0.762, 0.8, 0); nm.rotation.y = -Math.PI / 2; g.add(nm);
        var tvx = Math.min(W0 / 2 - 0.35, bx0 + 3.5); bx(0.12, 1.9, 3.1, '#0b1120', tvx, 2.35, 0); bx(0.14, 1.5, 0.14, '#475569', tvx + 0.02, 0.8, 0); bx(0.9, 0.08, 1.6, '#334155', tvx, 0.06, 0); solid(tvx, 0, 0.9, 1.7, 3.3);
        var ts = new T.Mesh(new T.PlaneGeometry(2.94, 1.74), new T.MeshBasicMaterial({ map: makeSecondaryMonitorTex(), toneMapped: false })); ts.position.set(tvx - 0.066, 2.35, 0); ts.rotation.y = -Math.PI / 2; g.add(ts); }
      sign(x0, 2.55, -D0 / 2 + 0.15, 4.4, 1);
    } else if (k === 'scrap') {
      var nb0 = Math.max(2, Math.min(5, Math.floor(W0 / 2))); for (j = 0; j < nb0; j++) { var xb = (j - (nb0 - 1) / 2) * 1.95; bx(1.45, 1.05, 1.15, ['#dc2626', '#f59e0b', '#2563eb', '#64748b'][j % 4], xb, 0.6, -D0 / 2 + 1.0); bx(1.25, 0.05, 0.95, '#1f2937', xb, 1.11, -D0 / 2 + 1.0); }
      solid(0, -D0 / 2 + 1.0, nb0 * 1.95, 1.2); [-1, 1].forEach(function (s) { bx(0.1, 2.2, D0, '#fecaca', s * (W0 / 2 - 0.05), 1.1, 0); solid(s * (W0 / 2 - 0.05), 0, 0.2, D0); }); sign(0, 2.1, -D0 / 2 + 0.4, 5, 1);
    } else if (k === 'table') { /* checking table of MFG, long side along the lines */
      var tw0 = Math.min(1.7, W0 - 0.5), td0 = D0 - 0.7; bx(tw0, 0.1, td0, '#eef2f6', 0, 1.05, 0); [-1, 1].forEach(function (s) { [-1, 1].forEach(function (e) { bx(0.1, 1, 0.1, '#64748b', s * (tw0 / 2 - 0.12), 0.5, e * (td0 / 2 - 0.14)); }); }); bx(tw0 - 0.2, 0.05, td0 - 0.4, '#cbd5e1', 0, 0.32, 0); bx(tw0 - 0.1, 0.02, td0 - 0.1, '#99f6e4', 0, 1.11, 0);
      var y = 1.12, zt = function (f) { return f * td0; };
      bx(0.95, 0.1, 0.62, '#475569', -0.15, y + 0.05, zt(0.38)); bx(0.12, 0.5, 0.4, '#64748b', -0.52, y + 0.33, zt(0.38)); rod(0.05, 0.62, '#d5dbe3', 0.02, y + 0.45, zt(0.38), [0, 0, 90]); bx(0.2, 0.2, 0.24, '#ef4444', 0.28, y + 0.45, zt(0.38)); bx(0.3, 0.24, 0.16, '#0f172a', -0.36, y + 0.72, zt(0.38)); bx(0.24, 0.12, 0.01, '#86efac', -0.36, y + 0.74, zt(0.38) + 0.086); paint(p, 'puck', '#2b3038', [0.5, y + 0.45, zt(0.38)], [0, 0, 90], [0.025, 0.3, 0.025]); /* small pull tester with a wire in it */
      bx(0.4, 0.1, 0.34, '#1f2430', 0.3, y + 0.05, zt(0.12)); bx(0.07, 0.85, 0.05, '#d5dbe3', 0.3, y + 0.5, zt(0.12) - 0.06); bx(0.2, 0.2, 0.12, '#1f2430', 0.3, y + 0.55, zt(0.12) - 0.02); bx(0.32, 0.03, 0.05, '#d5dbe3', 0.12, y + 0.47, zt(0.12) + 0.02); /* height gauge */
      bx(0.62, 0.03, 0.06, '#d5dbe3', -0.38, y + 0.02, zt(0.14), 20); bx(0.2, 0.05, 0.13, '#1f2430', -0.3, y + 0.03, zt(0.14), 20); bx(0.05, 0.03, 0.2, '#d5dbe3', -0.64, y + 0.02, zt(0.14) + 0.18, 20); /* vernier */
      paint(p, 'coil', '#0f766e', [-0.36, y + 0.03, zt(-0.03)], [90, 0, 0], [0.13, 0.13, 0.13]); rod(0.03, 0.34, '#d5dbe3', -0.14, y + 0.04, zt(-0.03), [0, 0, 90]); /* micrometer */
      for (i = 0; i < 4; i++) { rod(0.028, 0.3, '#94a3b8', 0.12 + i * 0.13, y + 0.04, zt(-0.06), [90, 0, 0]); bx(0.07, 0.07, 0.1, i % 2 ? '#ef4444' : '#22c55e', 0.12 + i * 0.13, y + 0.04, zt(-0.06) + 0.18); } /* go / no-go gauges */
      [-0.25, -0.4].forEach(function (f, q) { bx(1.1, 0.08, 0.46, '#334155', 0, y + 0.04, zt(f)); [-0.4, 0.4].forEach(function (x) { bx(0.12, 0.2, 0.3, '#f59e0b', x, y + 0.18, zt(f)); rod(0.03, 0.12, '#dc2626', x, y + 0.33, zt(f)); }); }); /* two jigs, a real piece in each */
      ['wire', 'direct'].forEach(function (m, q) { var pm = pieceMesh(m); pm.position.set(0, y + 0.08, zt(q ? -0.4 : -0.25)); pm.scale.setScalar(0.48); g.add(pm); }); solid(0, 0, tw0, td0, 1.9); sign(0, 2.1, -td0 / 2 + 0.1, 2.9, 1);
    } else if (k === 'kanban') {
      bx(W0 - 0.3, 1.5, 0.1, '#f8fafc', 0, 2.75, 0); [-1, 1].forEach(function (s) { bx(0.1, 3.5, 0.12, '#475569', s * (W0 / 2 - 0.2), 1.75, 0); }); var nc = Math.floor((W0 - 0.6) / 0.42); for (var c0 = 0; c0 < nc; c0++) for (var c3 = 0; c3 < 3; c3++) if ((c0 + c3 * 2) % 5) bx(0.3, 0.3, 0.03, ['#facc15', '#4ade80', '#60a5fa', '#fb923c'][(c0 + c3) % 4], (c0 - (nc - 1) / 2) * 0.42, 2.28 + c3 * 0.42, 0.07), bx(0.3, 0.3, 0.03, ['#fb923c', '#facc15', '#4ade80', '#60a5fa'][(c0 + c3) % 4], (c0 - (nc - 1) / 2) * 0.42, 2.28 + c3 * 0.42, -0.07);
      solid(0, 0, W0 - 0.2, 0.4); sign(0, 3.8, 0.05);
    } else if (k === 'pass') { /* the box between the lines and the outside: its door goes up when somebody comes near */
      var pw = W0 - 0.5, pd = D0 - 0.3, fx = pw / 2; bx(pw, 0.4, pd, '#cbd5e1', 0, 0.2, 0); bx(pw, 0.3, pd, '#e8f1f7', 0, 2.25, 0); bx(0.1, 1.75, pd, '#e8f1f7', -fx + 0.05, 1.25, 0); [-1, 1].forEach(function (s) { bx(pw, 1.75, 0.1, '#e8f1f7', 0, 1.25, s * (pd / 2 - 0.05)); bx(0.16, 2.0, 0.16, '#15803d', fx, 1.4, s * (pd / 2 - 0.08)); });
      for (i = 0; i < 9; i++) paint(p, 'roll', '#f1f5f9', [-pw / 2 + 0.4 + i * (pw - 0.7) / 8, 0.44, 0], [90, 0, 0], [0.05, pd - 0.4, 0.05]); for (i = 0; i < 3; i++) for (j = 0; j < 2 + i % 2; j++) workBox(p, -pw / 2 + 1.0 + i * 1.25, 0.5 + j * 0.38, 0, 1.08, 0.36, 0.86, NAVY_BOX, 'clamp', 5, 2, j < 1 + i % 2);
      bx(0.2, 0.16, 0.4, '#0f172a', fx + 0.06, 2.3, 0); paint(p, 'bead', '#22c55e', [fx + 0.17, 2.3, 0], 0, 0.06); solid(0, 0, pw, pd, 2.5);
      var door = newPen(), nS = 6, hD = 1.7; for (i = 0; i < nS; i++) paint(door, 'box', i % 2 ? '#86efac' : '#bbf7d0', [0, (i - (nS - 1) / 2) * hD / nS, 0], 0, [0.07, hD / nS - 0.02, pd - 0.3]); paint(door, 'box', '#facc15', [0.01, -hD / 2 + 0.05, 0], 0, [0.09, 0.1, pd - 0.3]); var dm = penMesh(door, g, true); dm.position.set(fx + 0.02, 0.42 + hD / 2, 0); autoDoors.push({ m: dm, x: a.x + fx, z: a.z, y: 0.42 + hD / 2, up: 1.5, k: 0 });
      sign(0, 2.75, pd / 2 - 0.3);
    } else { /* material center: bags in the room, six silver tanks, pipes that suck the resin to the presses */
      bx(W0, 1.1, 0.1, '#e9d5ff', 0, 0.55, -D0 / 2 + 0.05); bx(0.1, 1.1, D0, '#e9d5ff', -W0 / 2 + 0.05, 0.55, 0); solid(0, -D0 / 2 + 0.05, W0, 0.2);
      var st = 1.35, x6 = W0 / 2 - 0.9, py = 4.9, pz = -0.55; for (i = 0; i < 6; i++) { var xt = x6 - i * st; bx(1.0, 0.95, 1.0, '#d5dbe3', xt, 0.6, pz); bx(1.06, 0.06, 1.06, '#f1f5f9', xt, 1.1, pz); bx(0.7, 0.03, 0.7, '#a5b4c4', xt, 1.14, pz); [-0.4, 0.4].forEach(function (s) { rod(0.08, 0.12, '#1f2937', xt + s, 0.07, pz + 0.4); }); bx(0.36, 0.2, 0.01, ['#7c3aed', '#2563eb', '#0891b2'][i % 3], xt, 0.72, pz + 0.506); rod(0.07, py - 1.1, '#94a3b8', xt, (py + 1.1) / 2, pz); }
      solid(x6 - 2.5 * st, pz, 6 * st, 1.05); var bag = function (x, y, z, ry, n) { bx(1.6, 0.36, 0.88, ['#b98a55', '#c49a66', '#ad7f4c'][n % 3], x, y, z, ry); bx(1.62, 0.05, 0.9, '#8f6638', x, y, z, ry); bx(0.72, 0.012, 0.46, '#f6ead6', x, y + 0.184, z, ry); bx(0.5, 0.014, 0.12, '#7c3aed', x, y + 0.186, z, ry); }; /* square brown paper bags of resin, three layers at most */
      var xb0 = -W0 / 2 + 1.14, nB = Math.max(1, Math.floor((x6 - 5.6 * st + W0 / 2 - 0.15) / 1.98)); for (i = 0; i < nB; i++) { var xq = xb0 + i * 1.98; bx(1.88, 0.14, 1.9, '#8a5a1c', xq, 0.1, pz); for (j = 0; j < (i === nB - 1 ? 2 : 3); j++) [-0.46, 0.46].forEach(function (dx, n) { bag(xq + dx, 0.36 + j * 0.37, pz, 90, i + j + n); }); solid(xq, pz, 1.88, 1.9); }
      for (i = 0; i < 2; i++) bag(x6 - i * 2.6 - 0.8, 0.2, D0 / 2 - 0.6, i * 12, i);
      var inj = LINES.filter(function (b) { return machineType(b) === 'inject'; })[0]; rod(0.09, 5 * st, '#94a3b8', x6 - 2.5 * st, py, pz, [0, 0, 90]);
      if (inj) { /* one header along the aisle, a drop at each press */
        var ax = FLOOR.x1 + 7.45 - a.x, iz = inj.cz - 1.35 - a.z, n0 = inj.n || 1; rod(0.09, Math.max(0.1, x6 - ax), '#94a3b8', (x6 + ax) / 2, py, pz, [0, 0, 90]); rod(0.09, pz - iz, '#94a3b8', ax, py, (pz + iz) / 2, [90, 0, 0]); var last = inj.cx + ((n0 - 1) / 2) * 6.3 + 1.75 - a.x; rod(0.09, last - ax, '#94a3b8', (last + ax) / 2, py, iz, [0, 0, 90]);
        for (i = 0; i < n0; i++) { var xd = inj.cx + (i - (n0 - 1) / 2) * 6.3 + 1.75 - a.x; rod(0.06, 0.62, '#94a3b8', xd, py, iz + 0.3, [90, 0, 0]); rod(0.06, py - 2.8, '#94a3b8', xd, (py + 2.8) / 2, iz + 0.6); }
        [0.2, 0.5, 0.8].forEach(function (f) { var z = iz + (pz - iz) * f; bx(0.08, 0.5, 0.08, '#475569', ax, py + 0.3, z); });
      }
      sign(0, 2.0, -D0 / 2 + 0.3, 4.4, 1);
    }
    penMesh(p, g, true);
    B.ao(g, 0, 0.034, 0, W0 + 0.8, D0 + 0.8, 0.3);
  }
  /* White lines on the floor between people and work: round every group of machines and stores that stand close together */
  function floorLines(parent) {
    var C = 0.25, x0 = -55, z0 = 4.4, nX = Math.round((33.7 - x0) / C), nZ = Math.round((ROOM_Z2 - 0.2 - z0) / C), g = new Uint8Array(nX * nZ), x, z, i, p = newPen();
    var ga = new Uint8Array(nX * nZ), fill = function (a, G) { for (var q = Math.max(0, Math.round((a.z1 - z0) / C)); q < Math.min(nZ, Math.round((a.z2 - z0) / C)); q++) for (var r = Math.max(0, Math.round((a.x1 - x0) / C)); r < Math.min(nX, Math.round((a.x2 - x0) / C)); r++) (G || g)[q * nX + r] = 1; };
    var rect = function (cx, cz, w, d, m, G) { fill({ x1: cx - w / 2 - m, x2: cx + w / 2 + m, z1: cz - d / 2 - m, z2: cz + d / 2 + m }, G); };
    LINES.forEach(function (b) { rect(b.cx, b.cz, b.w + (b.r % 2 ? 1.5 : 1.1), b.d + (b.r % 2 ? 1.1 : 1.5), 0.25); }); FLOOR_ROW.areas.concat(FLOOR_ROW.stock ? [FLOOR_ROW.stock] : []).forEach(function (a) { rect(a.x, a.z, a.w, a.d, 0.25); rect(a.x, a.z, a.w, a.d, 0.25, ga); });
    for (z = 0; z < nZ; z++) { var last = -99; for (x = 0; x < nX; x++) if (g[z * nX + x] === 1) { if (x - last > 1 && x - last < 1.3 / C) for (i = last + 1; i < x; i++) g[z * nX + i] = 1; last = x; } }
    for (z = 0; z < nZ; z++) for (x = 0; x < nX; x++) { var at0 = z * nX + x; if (g[at0] !== 1 || ga[at0]) continue; /* ESD green, in as few plates as possible */
      var w0 = 1, d0 = 1, ok0 = true; while (x + w0 < nX && g[at0 + w0] === 1 && !ga[at0 + w0]) w0++;
      while (ok0 && z + d0 < nZ) { for (i = 0; i < w0; i++) { var k0 = at0 + d0 * nX + i; if (g[k0] !== 1 || ga[k0]) { ok0 = false; break; } } if (ok0) d0++; }
      for (var e0 = 0; e0 < d0; e0++) for (i = 0; i < w0; i++) ga[at0 + e0 * nX + i] = 2;
      paint(p, 'tile', '#3f8a60', [x0 + (x + w0 / 2) * C, 0.2275, z0 + (z + d0 / 2) * C], 0, [w0 * C, 1, d0 * C]);
    }
    var at = function (a, b) { var X = x0 + a * C, Z = z0 + b * C; return a >= 0 && b >= 0 && a < nX && b < nZ && g[b * nX + a] ? 1 : 0; }, S = 0.13, y = 0.232;
    for (z = 0; z <= nZ; z++) for (x = 0, i = -1; x <= nX; x++) { var on = x < nX && at(x, z) !== at(x, z - 1); if (on && i < 0) i = x; if (!on && i >= 0) { paint(p, 'box', '#ffffff', [x0 + (i + x) / 2 * C, y, z0 + z * C], 0, [(x - i) * C + S, 0.02, S]); i = -1; } }
    for (x = 0; x <= nX; x++) for (z = 0, i = -1; z <= nZ; z++) { var on2 = z < nZ && at(x, z) !== at(x - 1, z); if (on2 && i < 0) i = z; if (!on2 && i >= 0) { paint(p, 'box', '#ffffff', [x0 + x * C, y, z0 + (i + z) / 2 * C], 0, [S, 0.02, (z - i) * C + S]); i = -1; } }
    var ln = FLOOR_ROW.lane; if (ln) [[ln.x1, ln.x1, ln.z1, ln.z2], [ln.x2, ln.x2, ln.z1, ln.e || ln.z2 - (ln.x2 - ln.x1)], [ln.x2, ln.e ? ln.x2 : ln.ex, ln.e || ln.z2 - (ln.x2 - ln.x1), ln.e || ln.z2 - (ln.x2 - ln.x1)]].forEach(function (s) { /* the way from the exit to the QC room, one width all along */
      paint(p, 'box', '#e5c158', [(s[0] + s[1]) / 2, y + 0.003, (s[2] + s[3]) / 2], 0, [s[1] - s[0] + S, 0.02, s[3] - s[2] + S]);
    });
    penMesh(p, parent, false);
  }
  function stepDoors(dt, anim) {
    autoDoors.forEach(function (d) { var near = actors.some(function (a) { return Math.hypot(a.x - d.x, a.z - d.z) < 3.4; }) ? 1 : 0; if (d.k === near) return; d.k = anim ? (near ? Math.min(1, d.k + dt * 1.8) : Math.max(0, d.k - dt * 1.4)) : near; d.m.scale.y = 1 - d.k * 0.88; d.m.position.y = d.y + d.k * 0.75; });
  }
  /* ---------- v287: the co-working space in front of the meeting halls, and the machines of the canteen ---------- */
  var FUN = [
    { id: 'book', x: 12.6, z: -19.4, r: 2.6, label: '📚 หยิบหนังสืออ่านเล่น' },
    { id: 'game', x: 9.4, z: -8.0, r: 3.4, label: '🎮 เล่นเกม' },
    { id: 'foos', x: 15.6, z: -5.4, r: 2.3, label: '⚽ เล่นโต๊ะบอล' },
    { id: 'snack', x: 28, z: -9.4, r: 4.0, label: '🍿 หยิบขนมที่ Snack bar' },
    { id: 'vr', x: 36.4, z: -7.4, r: 2.4, label: '🥽 ใส่แว่น VR' },
    { id: 'movie', x: 46, z: -16.8, r: 4.6, label: '🎬 ดูหนังฟังเพลง' },
    { id: 'sing', x: 47.6, z: -7.2, r: 4.0, label: '🎤 ร้องคาราโอเกะ' },
    { id: 'robo', x: 42.0, z: 28.4, r: 1.5, label: '☕ กดกาแฟที่ตู้เต่าบิน' },
    { id: 'water', x: 44.6, z: 28.4, r: 1.4, label: '🥤 กดน้ำ' },
    { id: 'treat', x: 47.2, z: 28.4, r: 1.4, label: '🍫 กดขนม' }
  ], vrBack = '';
  function nearFun(me) { var b = null, bd = 9; if (camMode !== 'first') vrBack = ''; FUN.forEach(function (f) { var d = Math.hypot(me.x - f.x, me.z - f.z) / f.r; if (d < 1 && d < bd) { bd = d; b = f; } }); return b && b.id === 'vr' && vrBack ? { id: 'vr', label: '🥽 ถอดแว่น VR' } : b; }
  function funGo(id) {
    var me = meA(), f = FUN.filter(function (x) { return x.id === id; })[0]; if (!me || !f) return;
    if (Math.hypot(me.x - f.x, me.z - f.z) > f.r + 1.2) { walkMeTo(f.x, f.z + (id === 'snack' ? 2.6 : id === 'game' ? 1.6 : 0)); showZoneBanner('🚶 กำลังเดินไป · ถึงแล้วกด Space เพื่อ' + f.label.replace(/^\S+\s/, '')); return; }
    if (id === 'robo') { if (cupOn(me)) showZoneBanner('☕ คุณถือกาแฟอยู่แล้ว'); else pour(); return; }
    if (id === 'movie' || id === 'sing') { sendReaction(id === 'sing' ? '🎤' : '🍿'); if (musState() === 'off' || id === 'movie') toggleMusic(); return; }
    if (id === 'vr') { if (vrBack) { var b = vrBack; vrBack = ''; setCamMode(b); showZoneBanner('🥽 ถอดแว่นแล้ว กลับมามุมเดิม'); } else { vrBack = camMode === 'first' ? 'third' : camMode; setCamMode('first'); sendReaction('🥽'); showZoneBanner('🥽 ใส่แว่น VR แล้ว · กด Space อีกครั้งเพื่อถอด'); } lastProxKey = ''; return; }
    var t = { book: ['📖', 'ได้หนังสือแล้ว หาที่นั่งอ่านได้เลย'], game: ['🎮', 'เริ่มเกมแล้ว ลุย!'], foos: ['⚽', 'เตะเลย!'], snack: ['🍿', 'ได้ขนมแล้ว'], water: ['🥤', 'ได้น้ำเย็นแล้ว'], treat: ['🍫', 'ได้ขนมแล้ว'] }[id];
    playSfx('pour'); sendReaction(t[0]); showZoneBanner(t[0] + ' ' + t[1]);
  }
  /* a click box that is not drawn */
  function funHit(parent, x, y, z, w, h, d, ud) { if (!hitMat) { hitMat = new T.MeshBasicMaterial(); hitMat.userData.keep = 1; } var m = new T.Mesh(new T.BoxGeometry(w, h, d), hitMat); m.position.set(x, y, z); m.layers.set(HIDDEN_LAYER); m.userData = Object.assign({ voMerged: 1 }, ud); /* the merge leaves it alone */ parent.add(m); interactables.push(m); return m; }
  function buildVending(parent, B) {
    var g = new T.Group(); g.position.set(0, 0.28, 0); parent.add(g); var p = newPen(), z0 = 26.9, i, j;
    var bx = function (w, h, d, c, x, y, z) { paint(p, 'box', c, [x, y, z], 0, [w, h, d]); };
    [['robo', 42.0, '#1f7a5c', 'ตู้เต่าบิน', 'ชา · กาแฟ · นมสด'], ['water', 44.6, '#1d4ed8', 'ตู้กดน้ำ', 'เย็นตลอดวัน'], ['treat', 47.2, '#c2410c', 'ตู้กดขนม', 'ขนม · บะหมี่ถ้วย']].forEach(function (v, n) {
      var x = v[1], z1 = z0 + 0.62;
      bx(2.2, 3.1, 1.2, v[2], x, 1.65, z0); bx(2.1, 0.12, 1.1, '#1f2937', x, 0.06, z0); addCollider(x - 1.1, x + 1.1, z0 - 0.6, z0 + 0.6, 3.6);
      if (!n) { /* the robot barista: a round window with an arm and cups, and a big touch screen */
        bx(1.2, 1.5, 0.04, '#0b1f1a', x - 0.38, 1.95, z1); bx(1.1, 1.4, 0.03, '#d1fae5', x - 0.38, 1.95, z1 + 0.02); bx(0.12, 0.7, 0.05, '#475569', x - 0.6, 2.2, z1 + 0.05); bx(0.5, 0.12, 0.05, '#475569', x - 0.4, 1.9, z1 + 0.06); paint(p, 'ball', '#f59e0b', [x - 0.16, 1.9, z1 + 0.06], 0, 0.09);
        paint(p, 'can', '#ffffff', [x - 0.3, 1.5, z1 + 0.08], 0, [0.13, 0.26, 0.13]); paint(p, 'can', '#92400e', [x - 0.3, 1.64, z1 + 0.08], 0, [0.12, 0.02, 0.12]);
        bx(0.62, 1.1, 0.05, '#0f172a', x + 0.66, 2.0, z1); for (i = 0; i < 4; i++) for (j = 0; j < 2; j++) bx(0.23, 0.2, 0.02, ['#fbbf24', '#a7f3d0', '#fda4af', '#d6b088'][(i + j) % 4], x + 0.53 + j * 0.27, 1.62 + i * 0.25, z1 + 0.03);
        bx(0.7, 0.45, 0.05, '#0b1f1a', x - 0.38, 0.82, z1);
        paint(p, 'ball', '#22c55e', [x, 3.42, z0], 0, [0.62, 0.34, 0.5]); paint(p, 'ball', '#86efac', [x + 0.68, 3.4, z0 + 0.1], 0, [0.2, 0.18, 0.2]); paint(p, 'ball', '#14532d', [x + 0.78, 3.46, z0 + 0.26], 0, 0.035); /* a little turtle on the roof */
        [[-0.42, 0.34], [0.42, 0.34], [-0.42, -0.34], [0.42, -0.34]].forEach(function (f) { paint(p, 'ball', '#86efac', [x + f[0], 3.26, z0 + f[1]], 0, [0.16, 0.1, 0.16]); });
      } else {
        bx(1.5, 1.76, 0.04, '#e0f2fe', x - 0.25, 1.83, z1); for (i = 0; i < 4; i++) { bx(1.5, 0.05, 0.12, '#64748b', x - 0.25, 1.0 + i * 0.42, z1 + 0.05);
          for (j = 0; j < 5; j++) if (n === 1) { paint(p, 'can', ['#38bdf8', '#ef4444', '#22c55e', '#f59e0b'][(i + (j >> 1)) % 4], [x - 0.83 + j * 0.29, 1.18 + i * 0.42, z1 + 0.09], 0, [0.09, 0.3, 0.05]); } else bx(0.22, 0.28, 0.06, ['#fde047', '#ef4444', '#a855f7', '#22c55e', '#fb923c'][(i * 2 + j) % 5], x - 0.83 + j * 0.29, 1.17 + i * 0.42, z1 + 0.08); }
        bx(0.36, 0.5, 0.05, '#0f172a', x + 0.82, 2.2, z1); bx(0.28, 0.16, 0.02, '#4ade80', x + 0.82, 2.3, z1 + 0.03); bx(0.2, 0.05, 0.03, '#cbd5e1', x + 0.82, 1.75, z1); bx(1.5, 0.42, 0.05, '#0f172a', x - 0.25, 0.55, z1);
      }
      var s = paperSign(v[3], 2.1, 0.5, v[2], '#ffffff', v[4]); s.position.set(x, 2.98, z1 + 0.02); g.add(s); funHit(g, x, 1.8, z0, 2.2, 3.6, 1.3, { voKind: 'fun', voRef: v[0] });
    });
    B.ao(g, 44.6, 0.03, z0, 9, 2.4, 0.5); penMesh(p, g, true);
  }
  function buildLounge(parent, B) {
    var g = new T.Group(); g.position.y = 0.22; parent.add(g); var p = newPen(), lit = newPen(), i, j;
    var bx = function (w, h, d, c, x, y, z, ry, rx) { paint(p, 'box', c, [x, y, z], ry || rx ? [rx || 0, ry || 0, 0] : 0, [w, h, d]); };
    var glow = function (w, h, d, c, x, y, z) { paint(lit, 'box', c, [x, y, z], 0, [w, h, d]); };
    var solid = function (x, z, w, d, h) { addCollider(x - w / 2, x + w / 2, z - d / 2, z + d / 2, h || 1.4); };
    var rug = function (x, z, w, d, c, c2) { bx(w, 0.03, d, c2, x, 0.016, z); bx(w - 0.3, 0.035, d - 0.3, c, x, 0.02, z); };
    var sign = function (t, x, y, z, w, c, sub) { var s = paperSign(t, w, sub ? 0.74 : 0.5, c, '#ffffff', sub); s.position.set(x, y, z); g.add(s); };
    var pic = function (w, h, x, y, z, fn) { var cv = D.createElement('canvas'); cv.width = 768; cv.height = Math.round(768 * h / w); fn(cv.getContext('2d'), cv.width, cv.height); var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: mkTex(cv, 0, 0, true), toneMapped: false })); m.position.set(x, y, z); g.add(m); return m; };
    /* a soft seat: yaw = the way the person looks */
    var sofa = function (x, z, w, c, yaw, label) {
      var s = new T.Group(), n = Math.max(1, Math.round(w / 1.5)), k = 0, q = newPen(), c2 = dk(c, 0.18); s.position.set(x, 0, z); s.rotation.y = yaw; g.add(s);
      paint(q, 'box', c2, [0, 0.25, 0], 0, [w, 0.3, 1.5]); paint(q, 'box', c2, [0, 0.8, -0.62], [-6, 0, 0], [w, 0.95, 0.34]); [-1, 1].forEach(function (e) { paint(q, 'box', c2, [e * (w / 2 - 0.12), 0.55, 0], 0, [0.26, 0.6, 1.5]); }); penMesh(q, s, true);
      for (; k < n; k++) { var cw = (w - 0.5) / n, lx = (k - (n - 1) / 2) * cw, sx = x + Math.cos(yaw) * lx, sz = z - Math.sin(yaw) * lx, m = B.box(cw - 0.06, 0.26, 1.12, c, lx, 0.52, 0.12, { roughness: 0.85 }); s.add(m); registerSeat(m, { x: sx, z: sz, yaw: yaw, label: label }); m.userData.swap = 'cloth'; }
      B.ao(g, x, 0.02, z, w + 0.8, 2.3, 0.4);
    };
    var bean = function (x, z, c, yaw, label) { paint(p, 'lump', c, [x, 0.34, z], 0, [0.72, 0.4, 0.72]); paint(p, 'lump', c, [x - Math.sin(yaw) * 0.42, 0.72, z - Math.cos(yaw) * 0.42], 0, [0.58, 0.5, 0.34]); funHit(g, x, 0.6, z, 1.4, 1.2, 1.4, { voKind: 'seat', voRef: { x: x, z: z, yaw: yaw, label: label, h: 0.62 } }); };
    var stool = function (x, z, c, yaw, label) { paint(p, 'can', '#64748b', [x, 0.36, z], 0, [0.05, 0.62, 0.05]); paint(p, 'can', '#475569', [x, 0.04, z], 0, [0.3, 0.05, 0.3]); paint(p, 'can', c, [x, 0.7, z], 0, [0.34, 0.13, 0.34]); funHit(g, x, 0.5, z, 0.8, 1.0, 0.8, { voKind: 'seat', voRef: { x: x, z: z, yaw: yaw, label: label, h: 0.78 } }); };

    /* Books: two shelves, bean bags and a sofa */
    rug(12.6, -18.2, 11, 7.0, '#efe3cf', '#c8a97e');
    [10.1, 14.3].forEach(function (x, s) {
      bx(4.0, 2.7, 0.08, '#8b6a47', x, 1.38, -21.62); [0.1, 0.72, 1.34, 1.96, 2.62].forEach(function (y) { bx(4.0, 0.08, 0.6, '#a77f55', x, y, -21.35); }); [-1.96, 0, 1.96].forEach(function (e) { bx(0.08, 2.6, 0.6, '#a77f55', x + e, 1.34, -21.35); });
      for (i = 0; i < 4; i++) for (j = 0; j < 17; j++) { var k = (i * 7 + j * 5 + s * 3) % 11; if (k === 4 || Math.abs(j - 8) < 0.5) continue; var h = 0.36 + (k % 4) * 0.045; bx(0.15, h, 0.4, ['#ef4444', '#3b82f6', '#f59e0b', '#10b981', '#8b5cf6', '#f8fafc', '#ec4899', '#0ea5e9'][k % 8], x - 1.8 + j * 0.225, 0.14 + i * 0.62 + h / 2, -21.3); }
      solid(x, -21.35, 4.0, 0.6, 2.7);
    });
    sign('📚 มุมหนังสือ', 12.2, 3.05, -21.3, 3.4, '#92400e');
    bean(9.0, -18.6, '#f59e0b', 0.5, '📚 บีนแบ็กมุมหนังสือ'); bean(11.2, -17.4, '#14b8a6', 0.2, '📚 บีนแบ็กมุมหนังสือ'); sofa(15.6, -17.6, 3.4, '#b4846c', -0.35, '📚 โซฟามุมหนังสือ');
    paint(p, 'can', '#c9935b', [13.2, 0.5, -16.2], 0, [0.62, 0.07, 0.62]); paint(p, 'can', '#8b6a47', [13.2, 0.25, -16.2], 0, [0.09, 0.5, 0.09]); bx(0.42, 0.06, 0.3, '#3b82f6', 13.1, 0.57, -16.2, 20); bx(0.4, 0.05, 0.28, '#f8fafc', 13.12, 0.63, -16.18, 34);
    paint(p, 'can', '#475569', [17.7, 1.2, -20.2], 0, [0.04, 2.4, 0.04]); paint(p, 'can', '#475569', [17.7, 0.04, -20.2], 0, [0.3, 0.06, 0.3]); paint(lit, 'can', '#fff1c2', [17.7, 2.45, -20.2], 0, [0.36, 0.42, 0.36]);

    /* Games: three PCs, two cabinets, table football */
    rug(9.6, -7.2, 16, 8.0, '#2b2a4a', '#8b5cf6');
    bx(9.0, 0.1, 1.3, '#1f2340', 6.9, 1.02, -9.9); [-4.3, -1.5, 1.5, 4.3].forEach(function (e) { bx(0.1, 1, 1.1, '#475569', 6.9 + e, 0.5, -9.9); }); solid(6.9, -9.9, 9.0, 1.3); glow(9.0, 0.05, 0.04, '#a855f7', 6.9, 0.99, -9.24);
    [4.0, 6.9, 9.8].forEach(function (x, n) {
      var c = ['#38bdf8', '#f472b6', '#4ade80'][n]; bx(1.9, 0.95, 0.08, '#0b1020', x, 1.75, -10.25); bx(0.1, 0.3, 0.1, '#475569', x, 1.2, -10.3); bx(0.4, 0.95, 0.9, '#111827', x + 1.22, 1.54, -10.0); glow(0.03, 0.7, 0.05, c, x + 1.22, 1.55, -9.54); bx(0.95, 0.04, 0.34, '#111827', x - 0.1, 1.09, -9.55); glow(0.88, 0.02, 0.03, c, x - 0.1, 1.11, -9.38); bx(0.14, 0.05, 0.2, '#f8fafc', x + 0.62, 1.1, -9.55);
      var m = pic(1.8, 0.86, x, 1.75, -10.2, function (cx, w, h) { var gr = cx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, ['#1e3a8a', '#4c1d95', '#064e3b'][n]); gr.addColorStop(1, ['#38bdf8', '#f472b6', '#86efac'][n]); cx.fillStyle = gr; cx.fillRect(0, 0, w, h); cx.fillStyle = 'rgba(15,23,42,.55)'; for (var a = 0; a < 7; a++) cx.fillRect(a * 118, h - 60 - (a * 53 % 110), 84, 200); cx.fillStyle = '#ffffff'; cx.font = '800 74px "Segoe UI",sans-serif'; cx.textAlign = 'center'; cx.fillText(['RACE', 'PUZZLE', 'SOCCER'][n], w / 2, 130); cx.fillStyle = '#fde047'; for (a = 0; a < 5; a++) { cx.beginPath(); cx.arc(150 + a * 118, 210 - (a % 2) * 34, 18, 0, 7); cx.fill(); } }); m.userData = { voKind: 'fun', voRef: 'game' }; interactables.push(m);
      buildSwivelChair(g, x, -8.25, 0, c, true, { x: x, z: -8.25, yaw: Math.PI, label: '🎮 เก้าอี้เกมมิ่ง' });
    });
    [13.4, 15.2].forEach(function (x, n) { var c = n ? '#0f766e' : '#4338ca'; bx(1.15, 1.1, 1.0, c, x, 0.55, -10.0); bx(1.15, 1.25, 0.6, c, x, 1.7, -10.2); bx(1.2, 0.3, 0.9, n ? '#fde047' : '#f472b6', x, 2.42, -10.05); glow(0.92, 0.78, 0.03, n ? '#5eead4' : '#a5b4fc', x, 1.75, -9.89); bx(1.15, 0.08, 0.55, '#1e1b4b', x, 1.14, -9.72, 0, 14); paint(p, 'can', '#e2e8f0', [x - 0.3, 1.28, -9.68], 0, [0.025, 0.2, 0.025]); paint(p, 'ball', '#ef4444', [x - 0.3, 1.4, -9.68], 0, 0.07); [0.05, 0.22, 0.39].forEach(function (e, q) { paint(p, 'can', ['#fde047', '#22c55e', '#38bdf8'][q], [x + e, 1.21, -9.64], 0, [0.05, 0.05, 0.05]); }); solid(x, -10.0, 1.2, 1.0, 2.6); });
    funHit(g, 14.3, 1.3, -10, 3.0, 2.6, 1.1, { voKind: 'fun', voRef: 'game' });
    bx(2.7, 0.5, 1.5, '#7c4a24', 15.6, 0.95, -5.4); bx(2.4, 0.04, 1.2, '#22c55e', 15.6, 1.2, -5.4); [-1.1, 1.1].forEach(function (e) { [-0.55, 0.55].forEach(function (f) { bx(0.14, 0.75, 0.14, '#5b3416', 15.6 + e, 0.37, -5.4 + f); }); }); for (i = 0; i < 6; i++) { bx(0.04, 0.04, 2.3, '#cbd5e1', 14.6 + i * 0.4, 1.36, -5.4); for (j = 0; j < 3; j++) bx(0.08, 0.26, 0.1, i % 2 ? '#ef4444' : '#2563eb', 14.6 + i * 0.4, 1.34, -5.8 + j * 0.4); } solid(15.6, -5.4, 2.7, 1.5); funHit(g, 15.6, 0.9, -5.4, 2.8, 1.5, 1.7, { voKind: 'fun', voRef: 'foos' });
    sign('🎮 Game zone', 6.9, 2.75, -10.2, 3.4, '#6d28d9');

    /* A long table to work at, with plugs and laptops */
    rug(28, -17.0, 10.4, 5.6, '#e6ecf5', '#94a3b8');
    bx(7.4, 0.12, 2.2, '#d9b382', 28, 1.04, -17.0); [-3.3, 3.3].forEach(function (e) { bx(0.16, 1.0, 1.8, '#475569', 28 + e, 0.5, -17.0); }); bx(6.0, 0.06, 0.22, '#334155', 28, 1.12, -17.0); solid(28, -17.0, 7.4, 2.2);
    [-2.4, 0, 2.4].forEach(function (e, n) { [-1, 1].forEach(function (s) { /* people sit face to face */
      buildSwivelChair(g, 28 + e, -17.0 + s * 1.85, s > 0 ? 0 : Math.PI, n % 2 ? '#0ea5e9' : '#6366f1', false, { x: 28 + e, z: -17.0 + s * 1.85, yaw: s > 0 ? Math.PI : 0, label: '💻 โต๊ะ Co-working' });
      if ((n + (s > 0 ? 1 : 0)) % 2) { bx(0.72, 0.04, 0.48, '#94a3b8', 28 + e, 1.12, -17.0 + s * 0.62); bx(0.72, 0.48, 0.04, '#334155', 28 + e, 1.36, -17.0 + s * 0.34, 0, s * -12); } else { bx(0.4, 0.03, 0.54, '#ffffff', 28 + e, 1.115, -17.0 + s * 0.6, 8); paint(p, 'can', '#f97316', [28 + e + 0.5, 1.2, -17.0 + s * 0.6], 0, [0.09, 0.2, 0.09]); }
    }); });
    [-3.2, 3.2].forEach(function (e) { paint(p, 'can', '#e7ded0', [28 + e, 1.24, -17.0], 0, [0.16, 0.26, 0.16]); paint(p, 'lump', '#547c38', [28 + e, 1.52, -17.0], 0, 0.27); });
    [-2, 0, 2].forEach(function (e) { paint(p, 'can', '#334155', [28 + e, 4.1, -17.0], 0, [0.015, 1.4, 0.015]); paint(lit, 'can', '#fff1c2', [28 + e, 3.36, -17.0], 0, [0.3, 0.22, 0.3]); }); bx(5.0, 0.08, 0.1, '#334155', 28, 4.8, -17.0); [-2.45, 2.45].forEach(function (e) { bx(0.1, 4.8, 0.1, '#334155', 28 + e * 1.42, 2.4, -17.0); }); bx(7.0, 0.08, 0.1, '#334155', 28, 4.8, -17.0);
    sign('💻 QE Co-working Space', 28, 5.2, -16.94, 5.4, '#4338ca', 'ทำงาน · พัก · เล่น');

    /* Snack bar: an island with stools on the side of the door */
    bx(8.0, 1.1, 1.5, '#8b5a33', 28, 0.6, -10.2); bx(8.4, 0.1, 1.9, '#fef3c7', 28, 1.2, -10.2); for (i = 0; i < 13; i++) bx(0.05, 0.95, 0.04, '#6f4526', 28 - 3.72 + i * 0.62, 0.6, -9.43); solid(28, -10.2, 8.4, 1.9);
    [[-3.75], [3.75]].forEach(function (e) { bx(0.12, 2.2, 0.12, '#6f4526', 28 + e[0], 2.3, -10.7); }); for (i = 0; i < 10; i++) bx(0.84, 0.1, 1.7, i % 2 ? '#f4efe3' : '#0e2a54', 28 - 3.78 + i * 0.84, 3.42, -10.2, 0, 14); sign('🍿 Snack bar', 28, 2.95, -10.62, 3.4, '#0e2a54');
    bx(0.95, 0.75, 0.7, '#dc2626', 25.0, 1.62, -10.35); bx(0.8, 0.5, 0.03, '#fff7d6', 25.0, 1.7, -9.98); for (i = 0; i < 14; i++) paint(p, 'ball', i % 3 ? '#fff3b0' : '#fde047', [24.72 + (i % 7) * 0.095, 1.5 + (i / 7 | 0) * 0.09, -9.95], 0, 0.065);
    ['#f59e0b', '#ec4899', '#22c55e', '#8b5cf6'].forEach(function (c, n) { paint(p, 'can', '#e0f2fe', [26.4 + n * 0.55, 1.45, -10.4], 0, [0.2, 0.42, 0.2]); paint(p, 'can', c, [26.4 + n * 0.55, 1.4, -10.4], 0, [0.205, 0.26, 0.205]); paint(p, 'can', '#334155', [26.4 + n * 0.55, 1.68, -10.4], 0, [0.21, 0.05, 0.21]); });
    paint(p, 'can', '#c9935b', [29.5, 1.3, -10.2], 0, [0.42, 0.09, 0.42]); [['#ef4444', -0.16, 0], ['#facc15', 0.14, 0.1], ['#22c55e', 0.02, -0.18], ['#fb923c', 0.0, 0.12]].forEach(function (f) { paint(p, 'ball', f[0], [29.5 + f[1], 1.44, -10.2 + f[2]], 0, 0.14); });
    bx(0.8, 0.7, 0.6, '#334155', 31.1, 1.6, -10.4); bx(0.5, 0.2, 0.03, '#93c5fd', 31.1, 1.78, -10.08); paint(p, 'can', '#ffffff', [31.0, 1.34, -9.95], 0, [0.09, 0.14, 0.09]);
    [-3, -1.5, 0, 1.5, 3].forEach(function (e, n) { stool(28 + e, -8.55, n % 2 ? '#c49258' : '#8b5a33', Math.PI, '🍿 เก้าอี้ Snack bar'); }); funHit(g, 28, 1.6, -10.3, 8.0, 1.6, 1.4, { voKind: 'fun', voRef: 'snack' });

    /* VR: a round stage with the glasses on a stand, and a driving simulator */
    paint(p, 'can', '#1e293b', [36.4, 0.06, -7.4], 0, [2.0, 0.12, 2.0]); paint(lit, 'can', '#22d3ee', [36.4, 0.085, -7.4], 0, [2.05, 0.05, 2.05]); paint(p, 'can', '#334155', [36.4, 0.08, -7.4], 0, [1.75, 0.12, 1.75]);
    paint(p, 'can', '#94a3b8', [38.6, 0.7, -9.2], 0, [0.06, 1.4, 0.06]); paint(p, 'can', '#475569', [38.6, 0.04, -9.2], 0, [0.32, 0.06, 0.32]); bx(0.66, 0.34, 0.36, '#f8fafc', 38.6, 1.55, -9.1); bx(0.6, 0.26, 0.04, '#0f172a', 38.6, 1.55, -8.91); glow(0.3, 0.03, 0.02, '#22d3ee', 38.6, 1.66, -8.88); bx(0.7, 0.08, 0.6, '#475569', 38.6, 1.6, -9.35); [-0.42, 0.42].forEach(function (e) { bx(0.08, 0.1, 0.34, '#111827', 38.6 + e, 1.05, -9.15, 0, 30); paint(lit, 'ball', '#22d3ee', [38.6 + e, 1.13, -9.0], 0, 0.06); });
    bx(1.0, 0.2, 2.1, '#dc2626', 34.6, 0.32, -10.4); bx(0.85, 0.25, 0.8, '#1f2937', 34.6, 0.55, -10.0); bx(0.85, 1.0, 0.2, '#1f2937', 34.6, 1.05, -9.55, 0, 8); paint(p, 'can', '#111827', [34.6, 1.05, -10.85], [68, 0, 0], [0.28, 0.06, 0.28]); bx(0.1, 0.9, 0.1, '#64748b', 34.6, 0.7, -11.1); [-1, 0, 1].forEach(function (e) { bx(1.3, 0.8, 0.07, '#0b1020', 34.6 + e * 1.2, 1.7, -11.4 + Math.abs(e) * 0.28, -e * 28); }); pic(1.2, 0.7, 34.6, 1.7, -11.35, function (c, w, h) { c.fillStyle = '#7dd3fc'; c.fillRect(0, 0, w, h * 0.5); c.fillStyle = '#4d7c0f'; c.fillRect(0, h * 0.5, w, h); c.fillStyle = '#475569'; c.beginPath(); c.moveTo(w * 0.46, h * 0.5); c.lineTo(w * 0.54, h * 0.5); c.lineTo(w * 0.95, h); c.lineTo(w * 0.05, h); c.fill(); c.fillStyle = '#fff'; for (var a = 0; a < 4; a++) c.fillRect(w / 2 - 4 - a * 4, h * (0.55 + a * 0.12), 8 + a * 8, 14 + a * 8); }); solid(34.6, -10.6, 3.4, 2.2, 2.0);
    funHit(g, 34.6, 1, -10.3, 1.6, 2, 2.2, { voKind: 'seat', voRef: { x: 34.6, z: -9.2, yaw: Math.PI, label: '🏎️ Driving simulator', h: 0.74 } }); funHit(g, 36.4, 0.9, -7.4, 3.4, 1.8, 3.4, { voKind: 'fun', voRef: 'vr' }); funHit(g, 38.6, 1, -9.2, 1.2, 2.2, 1, { voKind: 'fun', voRef: 'vr' });
    sign('🥽 VR Simulation', 36.6, 2.75, -11.3, 3.2, '#0e7490');

    /* Films and music */
    rug(46, -17.0, 14, 8.6, '#3b3654', '#f59e0b');
    bx(7.4, 3.9, 0.2, '#0b1020', 46, 2.75, -21.6); [-3.2, 3.2].forEach(function (e) { bx(0.3, 0.9, 0.5, '#334155', 46 + e, 0.45, -21.6); }); solid(46, -21.6, 7.4, 0.6, 4.7); OCC.push({ x1: 42.2, x2: 49.8, z1: -21.8, z2: -21.4, h: 4.9 });
    var mv = pic(7.1, 3.6, 46, 2.75, -21.48, function (c, w, h) { var gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#312e81'); gr.addColorStop(0.55, '#db2777'); gr.addColorStop(1, '#fdba74'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#fde68a'; c.beginPath(); c.arc(w * 0.72, h * 0.56, 54, 0, 7); c.fill(); c.fillStyle = '#1e1b4b'; c.beginPath(); c.moveTo(0, h); c.lineTo(0, h * 0.72); c.lineTo(w * 0.22, h * 0.5); c.lineTo(w * 0.4, h * 0.74); c.lineTo(w * 0.6, h * 0.58); c.lineTo(w, h * 0.8); c.lineTo(w, h); c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 64px "Segoe UI",sans-serif'; c.fillText('QE CINEMA', w * 0.4, 92); c.font = '700 32px "Segoe UI","Leelawadee UI",sans-serif'; c.fillText('ดูหนัง ฟังเพลง พักสายตา', w * 0.4, 142); }); mv.userData = { voKind: 'fun', voRef: 'movie' }; interactables.push(mv);
    [41.4, 50.6].forEach(function (x) { bx(0.9, 2.6, 0.8, '#1f2937', x, 1.32, -21.4); [0.7, 1.5, 2.2].forEach(function (y, n) { paint(p, 'can', '#475569', [x, y, -20.99], [90, 0, 0], [0.32 - n * 0.06, 0.04, 0.32 - n * 0.06]); paint(p, 'can', '#0b1020', [x, y, -20.96], [90, 0, 0], [0.2 - n * 0.04, 0.03, 0.2 - n * 0.04]); }); solid(x, -21.4, 0.9, 0.8, 2.6); });
    sofa(43.2, -17.0, 4.6, '#6d5fa8', Math.PI, '🎬 โซฟาดูหนัง'); sofa(48.8, -17.0, 4.6, '#6d5fa8', Math.PI, '🎬 โซฟาดูหนัง'); bean(43.6, -14.2, '#f472b6', Math.PI, '🎬 บีนแบ็กดูหนัง'); bean(46, -14.0, '#38bdf8', Math.PI, '🎬 บีนแบ็กดูหนัง'); bean(48.4, -14.2, '#facc15', Math.PI, '🎬 บีนแบ็กดูหนัง');
    bx(2.2, 0.9, 0.8, '#8b6a47', 52.9, 0.45, -18.6, 90); solid(52.9, -18.6, 0.8, 2.2); paint(p, 'can', '#0b1020', [52.9, 0.95, -18.1], 0, [0.36, 0.04, 0.36]); paint(p, 'can', '#ef4444', [52.9, 0.975, -18.1], 0, [0.12, 0.03, 0.12]); bx(0.05, 0.05, 0.4, '#cbd5e1', 52.6, 1.0, -18.3, 24); for (i = 0; i < 7; i++) bx(0.6, 0.6, 0.06, ['#ef4444', '#3b82f6', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899', '#0ea5e9'][i], 52.9, 1.2, -19.5 + i * 0.1);

    /* Karaoke: a small stage with a screen, two microphones and a sofa in front */
    rug(47.6, -6.4, 12.4, 6.6, '#4a1942', '#ec4899'); bx(8.6, 0.24, 2.7, '#5b2a5e', 47.6, 0.12, -9.6); glow(8.6, 0.06, 0.05, '#f472b6', 47.6, 0.2, -8.23);
    bx(9.0, 3.5, 0.18, '#2a1038', 47.6, 1.95, -11.1); solid(47.6, -11.1, 9.0, 0.5, 3.7); OCC.push({ x1: 43, x2: 52.2, z1: -11.3, z2: -10.9, h: 4 });
    var kr = pic(4.4, 2.3, 47.6, 2.2, -10.98, function (c, w, h) { var gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#7e22ce'); gr.addColorStop(1, '#0ea5e9'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.16)'; for (var a = 0; a < 9; a++) { c.beginPath(); c.arc(60 + a * 84, 90 + (a * 67 % 120), 26 + a % 3 * 14, 0, 7); c.fill(); } c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 80px "Segoe UI",sans-serif'; c.fillText('🎤 KARAOKE', w / 2, h * 0.46); c.fillStyle = '#fde047'; c.font = '700 44px "Segoe UI","Leelawadee UI",sans-serif'; c.fillText('♪ ร้องได้ทุกคน ไม่มีคะแนน ♪', w / 2, h * 0.78); }); kr.userData = { voKind: 'fun', voRef: 'sing' }; interactables.push(kr);
    [44.0, 51.2].forEach(function (x, n) { bx(0.8, 1.5, 0.7, '#111827', x, 1.0, -10.4); [0.75, 1.3].forEach(function (y) { paint(p, 'can', '#64748b', [x, y, -10.04], [90, 0, 0], [0.26, 0.03, 0.26]); }); glow(0.7, 0.05, 0.03, n ? '#38bdf8' : '#f472b6', x, 1.7, -10.03); });
    [46.7, 48.5].forEach(function (x, n) { paint(p, 'can', '#94a3b8', [x, 0.9, -9.1], 0, [0.03, 1.35, 0.03]); paint(p, 'can', '#334155', [x, 0.28, -9.1], 0, [0.26, 0.05, 0.26]); paint(p, 'can', n ? '#0ea5e9' : '#ec4899', [x, 1.62, -9.05], [28, 0, 0], [0.045, 0.24, 0.045]); paint(p, 'ball', '#cbd5e1', [x, 1.77, -8.97], 0, 0.085); });
    paint(p, 'can', '#475569', [47.6, 4.15, -9.0], 0, [0.02, 0.5, 0.02]); bx(0.08, 0.08, 2.2, '#475569', 47.6, 4.4, -10.1); bx(0.1, 0.9, 0.1, '#475569', 47.6, 4.0, -11.1); paint(p, 'orb', '#e2e8f0', [47.6, 3.6, -9.0], 0, 0.42); for (i = 0; i < 26; i++) { var u = Math.acos(1 - 2 * (i + 0.5) / 26), w0 = i * 2.4; paint(lit, 'box', ['#f472b6', '#fde047', '#38bdf8', '#a7f3d0'][i % 4], [47.6 + Math.sin(u) * Math.cos(w0) * 0.41, 3.6 + Math.cos(u) * 0.41, -9.0 + Math.sin(u) * Math.sin(w0) * 0.41], 0, 0.09); }
    sofa(45.4, -5.0, 3.6, '#be185d', Math.PI, '🎤 โซฟาคาราโอเกะ'); sofa(49.8, -5.0, 3.6, '#be185d', Math.PI, '🎤 โซฟาคาราโอเกะ'); bx(1.6, 0.08, 0.8, '#1f2340', 47.6, 0.55, -6.7); bx(0.2, 0.5, 0.2, '#475569', 47.6, 0.28, -6.7); paint(p, 'can', '#fde047', [47.3, 0.7, -6.7], 0, [0.09, 0.22, 0.09]); bx(0.4, 0.04, 0.28, '#0f172a', 47.9, 0.61, -6.7);

    [[20.6, -12.6], [35.2, -13.0], [2.6, -3.6], [53.6, -12.6], [20.4, -21.4]].forEach(function (f) { paint(p, 'can', '#e7ded0', [f[0], 0.35, f[1]], 0, [0.42, 0.7, 0.42]); paint(p, 'lump', '#4a7534', [f[0], 1.2, f[1]], 0, 0.72); paint(p, 'lump', '#6b9443', [f[0] + 0.18, 1.72, f[1] - 0.1], 0, 0.5); solid(f[0], f[1], 0.9, 0.9, 1.9); });
    penMesh(p, g, true); var lm = penMesh(lit, g, false); lm.material = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  }
  function buildQcItem(it, parent, B) {
    var g = new T.Group(); g.position.set(it.x, 0.24, it.z); g.rotation.y = it.r; parent.add(g);
    var STEEL = '#cbd5e1', TOP = '#b4bcc3', LEG = '#64748b', box = function (w, h, d, c, x, y, z, o) { var m = B.box(w, h, d, c, x, y, z, o || { roughness: 0.45 }); g.add(m); return m; };
    var cyl = function (r1, r2, h, c, x, y, z, rot, o) { var m = new T.Mesh(new T.CylinderGeometry(r1, r2, h, 22), new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.35, metalness: 0.3 }, o || {}))); m.position.set(x, y, z); if (rot) m.rotation.set(rot[0], rot[1], rot[2]); m.castShadow = true; g.add(m); return m; };
    var put = function (m, x, y, z, ry, s) { m.position.set(x, y, z); m.rotation.y = ry || 0; if (s) m.scale.setScalar(s); g.add(m); return m; };
    var sign = function (t, w, y, z, bg, sub, x, ry) { put(paperSign(t, w, sub ? 0.62 : 0.42, bg || '#0e7490', '#ffffff', sub), x || 0, y, z, ry); };
    var solid = function (w, d, h) { var p = quarter(it.r, w, d), hw = Math.abs(p[0]) / 2, hd = Math.abs(p[1]) / 2; addCollider(it.x - hw, it.x + hw, it.z - hd, it.z + hd, h); B.ao(g, 0, 0.02, 0, w + 1, d + 1, 0.5); };
    var table = function (w, d, h, c) { box(w, 0.1, d, c || TOP, 0, h, 0, { roughness: 0.35 }); [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { box(0.1, h - 0.05, 0.1, LEG, a * (w / 2 - 0.14), h / 2, b * (d / 2 - 0.14)); }); }); box(w - 0.4, 0.06, d - 0.35, STEEL, 0, 0.32, 0); };
    var pc = function (x, z, y, ry) { var m = new T.Group(); m.position.set(x, y, z); m.rotation.y = ry || 0; g.add(m); m.add(B.box(1.0, 0.62, 0.06, '#0f172a', 0, 0.58, 0)); m.add(B.box(0.08, 0.3, 0.08, LEG, 0, 0.18, -0.04)); m.add(B.box(0.42, 0.03, 0.24, LEG, 0, 0.015, -0.02)); m.add(B.box(0.74, 0.03, 0.24, '#334155', 0, 0.02, 0.42));
      var s = new T.Mesh(new T.PlaneGeometry(0.92, 0.54), new T.MeshBasicMaterial({ map: qcPcTex(), toneMapped: false })); s.position.set(0, 0.58, 0.036); m.add(s); };
    var caliper = function (x, y, z, ry) { var p = newPen(); paint(p, 'box', '#d5dbe3', [0, 0.02, 0], 0, [0.62, 0.02, 0.06], 0.005); paint(p, 'box', '#d5dbe3', [-0.28, 0.02, 0.08], 0, [0.05, 0.02, 0.16], 0.005); paint(p, 'box', '#1f2430', [-0.12, 0.035, 0], 0, [0.2, 0.035, 0.11], 0.005); paint(p, 'box', '#a7f3d0', [-0.12, 0.054, 0], 0, [0.12, 0.006, 0.06]); paint(p, 'box', '#d5dbe3', [-0.19, 0.02, 0.08], 0, [0.045, 0.02, 0.16], 0.005); put(penMesh(p, null, true), x, y, z, ry); };
    var micro = function (x, y, z, ry) { var p = newPen(); paint(p, new T.TorusGeometry(0.13, 0.028, 6, 14, Math.PI), '#0f766e', [0, 0.03, 0], [90, 0, 0], 1, 0.005); paint(p, 'can', '#d5dbe3', [0.22, 0.03, 0], [0, 0, 90], [0.035, 0.2, 0.035], 0.005); put(penMesh(p, null, true), x, y, z, ry); };
    var dial = function (x, y, z) { cyl(0.16, 0.18, 0.06, '#334155', x, y + 0.03, z); cyl(0.025, 0.025, 0.62, STEEL, x, y + 0.34, z); box(0.3, 0.035, 0.035, STEEL, x + 0.13, y + 0.56, z); cyl(0.12, 0.12, 0.05, '#f8fafc', x + 0.28, y + 0.5, z + 0.03, [Math.PI / 2, 0, 0]); cyl(0.013, 0.013, 0.26, '#475569', x + 0.28, y + 0.3, z + 0.03); };

    if (it.k === 'shelf') { /* three tiers of work boxes, the glass cabinet above them */
      solid(3.6, 1.1, 4.3); [-1.75, 1.75].forEach(function (x) { [-0.48, 0.48].forEach(function (z) { box(0.09, 4.2, 0.09, LEG, x, 2.1, z); }); });
      [0.35, 1.1, 1.85].forEach(function (y, t) { box(3.55, 0.06, 1.04, STEEL, 0, y, 0); for (var n = 0; n < 4; n++) if ((n + t * 2) % 5 !== 4) { box(0.72, 0.42, 0.8, ['#60a5fa', '#a5b4fc', '#5eead4'][(n + t) % 3], -1.28 + n * 0.85, y + 0.25, 0, { roughness: 0.6 }); box(0.3, 0.14, 0.02, '#ffffff', -1.28 + n * 0.85, y + 0.26, 0.41); } });
      sign(it.label || 'Special Job', 2.2, 2.42, 0.56, '#4338ca');
      box(3.6, 0.07, 1.06, '#e2e8f0', 0, 2.72, 0); box(3.6, 0.07, 1.06, '#e2e8f0', 0, 4.18, 0); box(3.6, 1.42, 0.05, '#f1f5f9', 0, 3.45, -0.5); box(3.45, 0.04, 0.9, '#e2e8f0', 0, 3.44, 0);
      ['#ffffff', '#fef3c7', '#ffffff', '#dbeafe'].forEach(function (c, n) { box(0.5, 0.1 + n * 0.05, 0.62, c, -1.35 + n * 0.58, 2.82 + n * 0.025, 0, { roughness: 0.8 }); }); /* paper */
      ['#2563eb', '#111827', '#dc2626', '#16a34a', '#2563eb', '#111827'].forEach(function (c, n) { cyl(0.03, 0.03, 0.36, c, 1.02 + (n % 3) * 0.09, 3.0, -0.1 + (n > 2 ? 0.1 : 0)); }); cyl(0.17, 0.15, 0.26, '#94a3b8', 1.11, 2.9, -0.05); /* markers in a cup */
      for (var b0 = 0; b0 < 5; b0++) { box(0.46, 0.34, 0.5, ['#fda4af', '#bfdbfe', '#ddd6fe', '#99f6e4', '#fed7aa'][b0], -1.35 + b0 * 0.62, 3.64, 0, { roughness: 0.6 }); box(0.26, 0.08, 0.02, '#111827', -1.35 + b0 * 0.62, 3.64, 0.26); } /* boxes of clips */
      var gl = new T.Mesh(new T.BoxGeometry(3.56, 1.4, 0.04), B.glass); gl.position.set(0, 3.45, 0.5); g.add(gl); box(0.05, 1.4, 0.06, '#94a3b8', 0, 3.45, 0.52); [-0.12, 0.12].forEach(function (x) { box(0.04, 0.26, 0.06, '#475569', x, 3.4, 0.56); });
      if (it.sub) sign(it.sub, 2.4, 4.42, 0.4, '#475569');
    } else if (it.k === 'scope') { /* big measuring microscope with its own screen */
      solid(3.0, 1.7, 2.6); box(2.9, 0.82, 1.5, '#e8edf2', 0, 0.45, 0, { roughness: 0.4 }); box(1.5, 0.2, 1.3, '#475569', -0.5, 0.96, 0.02, { roughness: 0.25 });
      box(0.95, 0.12, 0.8, STEEL, -0.5, 1.13, 0.12, { metalness: 0.5 }); box(0.6, 0.03, 0.5, '#e0f2fe', -0.5, 1.2, 0.12, { emissive: '#bae6fd', emissiveIntensity: 0.5 }); put(pieceMesh('direct'), -0.5, 1.21, 0.12, 0.5, 0.7);
      box(0.46, 1.75, 0.42, '#f8fafc', -0.5, 1.92, -0.46); box(0.5, 0.42, 0.95, '#f8fafc', -0.5, 2.55, -0.05); cyl(0.17, 0.2, 0.5, '#334155', -0.5, 2.15, 0.16); cyl(0.1, 0.07, 0.24, '#1f2430', -0.5, 1.8, 0.16); [-0.13, 0.13].forEach(function (x) { cyl(0.07, 0.07, 0.3, '#1f2430', -0.5 + x, 2.66, 0.5, [1.1, 0, 0]); });
      [-1, 1].forEach(function (s) { cyl(0.13, 0.13, 0.08, '#1f2430', -0.5 + s * 0.78, 1.04, 0.3, [0, 0, Math.PI / 2]); });
      box(1.15, 0.78, 0.07, '#0f172a', 0.85, 1.62, -0.1); box(0.1, 0.4, 0.1, LEG, 0.85, 1.05, -0.16); var ms = new T.Mesh(new T.PlaneGeometry(1.05, 0.68), new T.MeshBasicMaterial({ map: scopeTex(), toneMapped: false })); ms.position.set(0.85, 1.62, -0.06); g.add(ms);
      sign(it.label || 'Microscope', 1.9, 0.62, 0.77, '#0e7490');
    } else if (it.k === 'grind') { /* two turning discs with sand paper */
      solid(3.7, 1.6, 1.4); table(3.6, 1.5, 0.98);
      [-1.05, 0.25].forEach(function (x, n) { cyl(0.52, 0.56, 0.2, '#e2e8f0', x, 1.13, 0.05); var d = cyl(0.44, 0.44, 0.05, n ? '#8a5a3c' : '#5b6470', x, 1.26, 0.05, 0, { roughness: 0.95, metalness: 0 }), mk = B.box(0.3, 0.012, 0.05, n ? '#a97a58' : '#7b8593', 0.2, 0.031, 0); d.add(mk); d.userData = { x: it.x, z: it.z }; qcSpin.push(d); box(0.2, 0.1, 0.08, '#16a34a', x + 0.42, 1.09, 0.62); });
      ['#8a5a3c', '#5b6470', '#b08968', '#3f4752'].forEach(function (c, n) { box(0.46, 0.015, 0.36, c, 1.3 + (n % 2) * 0.14, 1.04 + n * 0.016, -0.35 + n * 0.2, { roughness: 1 }); });
      put(pieceMesh('direct'), 0.25, 1.29, 0.1, 0.8, 0.55); box(0.5, 0.34, 0.03, '#ffffff', 1.3, 1.24, -0.62); sign(it.label || 'ขัดชิ้นงาน', 2.0, 0.7, 0.77, '#0e7490');
    } else if (it.k === 'cutter') {
      solid(2.3, 1.7, 2.4); box(2.2, 0.95, 1.55, '#dbe3ea', 0, 0.5, 0); box(2.1, 0.08, 1.45, STEEL, 0, 1.02, 0, { metalness: 0.5 }); cyl(0.52, 0.52, 0.035, '#e5e7eb', -0.1, 1.42, -0.1, [0, 0, Math.PI / 2], { metalness: 0.8, roughness: 0.2 }); cyl(0.14, 0.14, 0.4, '#475569', -0.32, 1.42, -0.1, [0, 0, Math.PI / 2]);
      box(0.7, 0.16, 0.36, '#475569', 0.42, 1.14, 0.1); put(pieceMesh('hub'), 0.4, 1.22, 0.1, 0, 0.6);
      var hd = new T.Mesh(new T.BoxGeometry(2.0, 1.15, 1.35), B.glass); hd.position.set(0, 1.64, 0); g.add(hd); box(2.1, 0.12, 1.45, '#0891b2', 0, 2.26, 0); cyl(0.11, 0.11, 0.06, '#dc2626', 0.85, 0.75, 0.8, [Math.PI / 2, 0, 0]); sign(it.label || 'เครื่องตัด', 1.4, 0.62, 0.79, '#0e7490', '', -0.2);
    } else if (it.k === 'desk') { /* two and two, face to face */
      solid(4.9, 2.5, 1.2); box(4.9, 0.1, 2.5, '#f1e4cf', 0, 1.02, 0, { roughness: 0.5 }); [-2.2, 0, 2.2].forEach(function (x) { box(0.12, 1.0, 1.9, LEG, x, 0.5, 0); }); box(4.7, 0.42, 0.06, '#7fb7c9', 0, 1.27, 0);
      var nm = (it.label || 'Leader|Sub-leader|QE 1|QE 2').split('|');
      [[-1.15, -1], [1.15, -1], [-1.15, 1], [1.15, 1]].forEach(function (s, n) {
        pc(s[0], s[1] * 0.42, 1.07, s[1] > 0 ? 0 : Math.PI); put(paperSign(nm[n] || '', 0.9, 0.24, n < 2 ? '#0369a1' : '#4338ca', '#ffffff'), s[0] - s[1] * 0.0, 1.0, s[1] * 1.262, s[1] > 0 ? 0 : Math.PI);
        var p = quarter(it.r, s[0], s[1] * 1.95), yaw = (s[1] > 0 ? Math.PI : 0) + it.r;
        buildSwivelChair(g, s[0], s[1] * 1.95, s[1] > 0 ? 0 : Math.PI, n < 2 ? '#0284c7' : '#4f46e5', false, n < 2 ? null : { x: it.x + p[0], z: it.z + p[1], yaw: yaw, label: '🪑 โต๊ะ ' + (nm[n] || 'QE') + ' ในห้อง QC' });
      });
    } else if (it.k === 'dojo') { /* sample pieces for training */
      solid(3.4, 1.6, 1.4); table(3.3, 1.5, 0.98); [['#bbf7d0', '#15803d', 'OK'], ['#fecaca', '#b91c1c', 'NG']].forEach(function (t, n) {
        var x = -0.82 + n * 1.64; box(1.45, 0.06, 0.95, t[0], x, 1.06, 0.12); ['clamp', 'hub', 'direct'].forEach(function (k, j) { put(pieceMesh(k), x + (j ? (j === 1 ? -0.35 : 0.32) : 0), 1.09, j ? 0.32 : -0.08, 0, 0.62); });
        var lb = paperSign(t[2], 0.42, 0.22, t[1], '#ffffff'); lb.rotation.x = -0.9; put(lb, x, 1.14, 0.7);
      });
      box(3.2, 0.95, 0.06, '#0e7490', 0, 1.62, -0.7); sign(it.label || 'Dojo', 2.9, 1.64, -0.66, '#0e7490', it.sub || 'QC Training');
    } else if (it.k === 'fifo') { /* karakuri: boxes run down the slope by their own weight */
      solid(2.9, 4.0, 2.7); [-1.4, 0, 1.4].forEach(function (x) { [-1.9, 1.9].forEach(function (z) { box(0.08, z < 0 ? 2.75 : 2.15, 0.08, '#94a3b8', x, z < 0 ? 1.37 : 1.07, z); }); });
      [[-0.7, 'เข้า', '#1d4ed8', '#60a5fa'], [0.7, 'ออก', '#0f766e', '#5eead4']].forEach(function (L, n) {
        [2.0, 1.05].forEach(function (y, t) {
          var ln = new T.Group(); ln.position.set(L[0], y, 0); ln.rotation.x = 0.13; g.add(ln); [-0.5, -0.17, 0.17, 0.5].forEach(function (x) { ln.add(B.box(0.06, 0.05, 3.8, STEEL, x, 0, 0, { metalness: 0.5 })); }); [-0.62, 0.62].forEach(function (x) { ln.add(B.box(0.05, 0.18, 3.8, '#94a3b8', x, 0.05, 0)); });
          for (var b = 0; b < 3 - (t + n) % 2; b++) { ln.add(B.box(0.98, 0.4, 0.82, L[3], 0, 0.25, 1.35 - b * 0.95, { roughness: 0.6 })); ln.add(B.box(0.4, 0.2, 0.02, '#ffffff', 0, 0.27, 1.77 - b * 0.95)); }
        });
        sign('งาน' + L[1] + ' ⬇', 1.25, 2.55, 1.96, L[2], '', L[0]);
      });
      sign(it.label || 'FIFO', 2.6, 3.0, 1.9, '#334155', it.sub || '');
    } else if (it.k === 'bench') { /* standing table with a PC */
      solid(1.9, 1.35, 1.6); table(1.85, 1.25, 1.2); pc(-0.3, -0.3, 1.25, 0.12); caliper(0.45, 1.25, 0.3, 0.4); micro(0.55, 1.25, -0.05, 0.2); put(pieceMesh('clamp'), -0.3, 1.25, 0.42, 0, 0.55); if (it.label) sign(it.label, 1.5, 0.8, 0.64, '#0e7490');
    } else if (it.k === 'plate') { /* level table: a flat stone */
      solid(2.6, 2.3, 1.4); box(2.2, 0.8, 1.9, '#94a3b8', 0, 0.42, 0); box(2.6, 0.3, 2.3, '#3b434f', 0, 0.98, 0, { roughness: 0.18, envMapIntensity: 0.6 });
      box(0.5, 0.12, 0.34, '#1f2430', -0.75, 1.19, -0.5); box(0.09, 1.2, 0.06, STEEL, -0.75, 1.8, -0.5, { metalness: 0.6 }); box(0.24, 0.24, 0.12, '#1f2430', -0.75, 1.8, -0.46); box(0.36, 0.035, 0.05, STEEL, -0.52, 1.72, -0.42); /* height gauge */
      dial(0.35, 1.13, -0.45); put(pieceMesh('hub'), 0.62, 1.13, -0.4, 0, 0.55); caliper(-0.3, 1.13, 0.62, -0.2); micro(0.5, 1.13, 0.55, 0.5); put(pieceMesh('direct'), 0.0, 1.13, 0.2, 0.3, 0.7); sign(it.label || 'โต๊ะระดับ', 1.7, 0.55, 0.97, '#0e7490');
    } else if (it.k === 'tv') { /* on its own stand, for the meeting of the morning */
      if (it.up) { g.scale.setScalar(0.75); g.position.y = 1.95; box(1.2, 0.9, 0.3, '#475569', 0, 2.7, -0.2); } else { solid(3.4, 1.2, 4.0); box(3.0, 0.12, 1.2, '#334155', 0, 0.12, 0); [-1.1, 1.1].forEach(function (x) { [-0.5, 0.5].forEach(function (z) { cyl(0.09, 0.09, 0.08, '#111827', x, 0.05, z); }); }); [-0.45, 0.45].forEach(function (x) { box(0.14, 2.2, 0.14, '#475569', x, 1.2, -0.12); }); }
      box(4.7, 2.76, 0.16, '#0b1120', 0, 2.72, 0, { roughness: 0.25 }); var cv = D.createElement('canvas'); cv.width = 1280; cv.height = 720; qcTvCtx = cv.getContext('2d'); qcTvTex = mkTex(cv, 0, 0, true); qcTvKey = '';
      var sc = new T.Mesh(new T.PlaneGeometry(4.52, 2.54), new T.MeshBasicMaterial({ map: qcTvTex, toneMapped: false })); sc.position.set(0, 2.73, 0.09); sc.userData = { voKind: 'qc-tv' }; g.add(sc); interactables.push(sc);
      var f = quarter(it.r, 0, it.up ? 4.8 : 3.6); QC_TV = { x: it.x + f[0], z: it.z + f[1] };
    }
  }
  var _qcPc = null, _scope = null;
  function smallTex(w, h, fn) { var cv = D.createElement('canvas'); cv.width = w; cv.height = h; fn(cv.getContext('2d')); return mkTex(cv, 0, 0, true); }
  function qcPcTex() { return _qcPc || (_qcPc = smallTex(256, 150, function (c) { c.fillStyle = '#f8fafc'; c.fillRect(0, 0, 256, 150); c.fillStyle = '#0e7490'; c.fillRect(0, 0, 256, 24); for (var r = 0; r < 6; r++) for (var k = 0; k < 5; k++) { c.fillStyle = k === 4 ? '#bbf7d0' : r % 2 ? '#eef2f7' : '#e2e8f0'; c.fillRect(10 + k * 48, 34 + r * 18, 44, 14); } })); }
  function scopeTex() { return _scope || (_scope = smallTex(256, 166, function (c) { c.fillStyle = '#e8eef4'; c.fillRect(0, 0, 256, 166); c.fillStyle = '#8b95a3'; c.beginPath(); c.arc(128, 83, 56, 0, 7); c.fill(); c.fillStyle = '#d5dbe3'; c.beginPath(); c.arc(128, 83, 34, 0, 7); c.fill(); c.strokeStyle = '#0284c7'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 83); c.lineTo(256, 83); c.moveTo(128, 0); c.lineTo(128, 166); c.stroke(); c.beginPath(); c.arc(128, 83, 56, 0, 7); c.stroke(); })); }

  /* The coverall is made the first time somebody goes in; the own clothes wait unseen */
  function wearClean(e, lk) {
    if (e.clean) return;
    e.gears = {}; e.own = [e.bodyMesh]; e.clean = [skinnedMesh(dressPen({ shirt: CLEAN_COL, outfit: 'clean', skin: lk.skin, isFem: lk.isFem }), e.skel, e.body)]; /* moves on the same bones */
  }

  /* An unseen round post that can be clicked */
  var hitMat = null;
  function addHit(parent, r, h, y, ud) {
    if (!hitMat) { hitMat = new T.MeshBasicMaterial(); hitMat.userData.keep = 1; }
    var m = new T.Mesh(new T.CylinderGeometry(r, r, h, 8), hitMat); m.position.y = y; m.layers.set(HIDDEN_LAYER); m.userData = ud; parent.add(m); return m;
  }
  function ensureActorMesh(a) {
    if (!scene || !T) return null;
    var lkKey = [a.look.shirt, a.look.hairCol, a.look.hairStyle, a.look.glasses, a.look.hat, a.look.prop, a.look.outfit, a.look.pants, a.halo === 'focus'].join('|');
    var entry = actorMeshes[a.id];
    if (entry && entry.lookKey !== lkKey) {
      scene.remove(entry.group);
      disposeObj3D(entry.group);
      interactables = interactables.filter(function (m) { return !(m.userData && m.userData.voKind === 'actor' && m.userData.voRef === a.id); });
      delete actorMeshes[a.id]; entry = null;
    }
    if (!entry) {
      var built = buildAvatarMesh3D(Object.assign({}, a.look, { focusHeadset: a.halo === 'focus' }), a.sit, a.hand);
      interactables.push(addHit(built.body, 0.52, 2.5, 1.34, { voKind: 'actor', voRef: a.id }));
      var lCv = D.createElement('canvas'); lCv.width = 640; lCv.height = 176;
      var lCtx = lCv.getContext('2d'), lTex = mkTex(lCv, 0, 0, true);
      var lSp = new T.Sprite(new T.SpriteMaterial({ map: lTex, transparent: true, depthTest: true, depthWrite: false, toneMapped: false }));
      lSp.position.set(0, Math.max(3.02, built.tall + 0.1) + 0.66, 0); lSp.scale.set(4.8, 1.32, 1); /* above the tallest hat */ built.group.add(lSp); addSign(lSp, 17, 0.6, 2.3);
      built.group.position.set(a.x, 0.22, a.z); scene.add(built.group);
      entry = Object.assign(built, { lookKey: lkKey, labelSprite: lSp, labelCtx: lCtx, labelTex: lTex, lastLabelKey: '' });
      actorMeshes[a.id] = entry;
    }
    return entry;
  }

  function updateActorLabel(entry, a, now) {
    var spk = speechMap[a.id], spkTxt = (spk && spk.until > now) ? spk.txt : '';
    var key = a.nick + '|' + a.isMe + '|' + a.statusTxt + '|' + a.statusCol + '|' + a.online + '|' + a.halo + '|' + spkTxt;
    if (entry.lastLabelKey === key) return; entry.lastLabelKey = key; entry.labelSprite.material.depthTest = !a.isMe; entry.labelSprite.renderOrder = a.isMe ? 9 : 0; /* your own name shows through walls */
    var c = entry.labelCtx, Wc = 640, Hc = 176, FONT = '"Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif';
    c.clearRect(0, 0, Wc, Hc);
    var topTxt = spkTxt ? ('💬 ' + (spkTxt.length > 26 ? spkTxt.slice(0, 25) + '…' : spkTxt)) : a.statusTxt;
    c.font = '800 30px ' + FONT;
    var tw = Math.min(Wc - 24, Math.max(190, c.measureText(topTxt).width + 52));
    c.shadowColor = 'rgba(15,23,42,0.28)'; c.shadowBlur = 10; c.shadowOffsetY = 3;
    c.fillStyle = spkTxt ? '#4338ca' : (a.halo === 'dnd' ? '#fee2e2' : 'rgba(255,255,255,0.98)');
    rr2d(c, (Wc - tw) / 2, 10, tw, 64, 32); c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = spkTxt ? '#a5b4fc' : a.statusCol; c.lineWidth = 5; c.stroke();
    c.fillStyle = spkTxt ? '#ffffff' : (a.halo === 'dnd' ? '#991b1b' : '#0f172a');
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(topTxt, Wc / 2, 43);

    var nTxt = a.isMe ? (a.nick + ' (คุณ)') : a.nick;
    c.font = '800 33px ' + FONT;
    var nw = Math.min(Wc - 24, Math.max(168, c.measureText(nTxt).width + 74));
    c.shadowColor = 'rgba(15,23,42,0.34)'; c.shadowBlur = 12; c.shadowOffsetY = 4;
    c.fillStyle = a.isMe ? '#4338ca' : 'rgba(15,23,42,0.96)';
    rr2d(c, (Wc - nw) / 2, 88, nw, 66, 33); c.fill();
    c.shadowColor = 'transparent';
    c.strokeStyle = a.halo === 'dnd' ? '#ef4444' : (a.liveTracked ? '#4ade80' : (a.isMe ? '#a5b4fc' : 'rgba(148,163,184,0.75)')); c.lineWidth = 4.5; c.stroke();
    c.fillStyle = a.halo === 'dnd' ? '#ef4444' : (a.online ? '#4ade80' : '#94a3b8');
    c.beginPath(); c.arc((Wc - nw) / 2 + 31, 121, 10.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffffff'; c.fillText(nTxt, Wc / 2 + 12, 122);
    entry.labelTex.needsUpdate = true;
  }

  function spawnFloatEmoji(actorId, emoji) {
    if (!scene || !T) return;
    var ac = actors.filter(function (a) { return a.id === actorId; })[0]; if (!ac) return;
    var sp = makeSignSprite(emoji, 'rgba(255,255,255,0.96)', '#0f172a', '#6366f1', 112, 112, 1.35);
    sp.position.set(ac.x, 3.8, ac.z); scene.add(sp);
    if (GEST[emoji]) ac.gest = { k: GEST[emoji], t: performance.now() };
    floatEmojis.push({ sp: sp, actorId: actorId, t: performance.now(), seed: Math.random() * 6 });
  }

  function refreshRoomScreens() {
    var FONT = '"Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif';
    HALLS.forEach(function (h) {
      var rm = roomMeshes['h' + h.i], r = h.room; if (!rm) return;
      var live = r && mtgData.liveRooms[r.id], todayList = (r && mtgData.byRoom[r.id]) || [], nx = todayList.filter(function (m) { return m.s > nowMin(); }).sort(function (a, b) { return a.s - b.s; })[0];
      var hk = (r ? r.id : '') + '|' + (live ? (live.title + '|' + live.leftMin) : '') + '|' + todayList.length + '|' + (nx ? nx.s : '');
      if (rm.lastHash === hk) return; rm.lastHash = hk;
      var lc = rm.lblCtx; lc.clearRect(0, 0, 768, 176); lc.fillStyle = live ? '#5b21b6' : r ? '#312e81' : '#475569'; rr2d(lc, 4, 4, 760, 168, 34); lc.fill(); lc.strokeStyle = live ? '#c4b5fd' : '#a5b4fc'; lc.lineWidth = 6; lc.stroke();
      lc.textAlign = 'center'; lc.textBaseline = 'middle'; lc.fillStyle = '#ffffff'; lc.font = '800 68px ' + FONT; lc.fillText(r ? r.short : 'ห้องว่าง', 384, 64, 720);
      lc.font = '700 40px ' + FONT; lc.fillStyle = '#e0e7ff'; lc.fillText(live ? 'กำลังประชุม · ถึง ' + hm(live.e) : nx ? 'ประชุมถัดไป ' + hm(nx.s) : r ? 'ว่าง' : 'ดูป้ายรวมด้านขวา', 384, 130, 720); rm.lblTex.needsUpdate = true;
      rm.beaconMat.color.set(live ? '#7c3aed' : (todayList.length ? '#c4b5fd' : '#22c55e'));
      var c = rm.screenCtx;
      c.fillStyle = live ? '#3b0764' : '#0f172a'; c.fillRect(0, 0, 448, 224);
      c.fillStyle = live ? '#7c3aed' : '#6366f1'; c.fillRect(0, 0, 448, 44);
      c.font = '800 20px ' + FONT; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText((r ? r.short : 'ห้องประชุม') + (live ? ' · 🟣 กำลังประชุม' : ' · 🟢 ว่าง'), 224, 22);
      c.font = '800 23px ' + FONT; c.fillStyle = '#f8fafc';
      var t = live ? live.title : (todayList.length ? ('มีประชุมวันนี้ ' + todayList.length + ' รอบ') : 'ไม่มีประชุมจองวันนี้');
      c.fillText(t.length > 26 ? (t.slice(0, 25) + '…') : t, 224, 114);
      c.font = '600 17px ' + FONT; c.fillStyle = '#c4b5fd';
      c.fillText(live ? ('เหลือ ' + live.leftMin + ' นาที · กด Space ดูวาระ') : 'คลิกเก้าอี้เพื่อมานั่ง · กด Space ดูตาราง', 224, 172);
      rm.screenTex.needsUpdate = true;
    });
  }

  /* ---------- Click-to-Sit + Seat Action Bar ---------- */
  function seatOf(e, a) { /* the hip joint above the floor on the chair at this place, 0 = there is no chair */
    var k = a.x.toFixed(1) + ',' + a.z.toFixed(1), n = null, bd = 0.6; if (e.seatK === k) return e.seatH; e.seatK = k;
    interactables.forEach(function (m) { var u = m.userData, s = u && u.voKind === 'seat' && u.voRef, d = s ? Math.hypot(s.x - a.x, s.z - a.z) : 9; if (d < bd) { bd = d; n = m; } });
    if (!n) return (e.seatH = 0); var top = n.userData.voRef.h; if (top == null) { n.updateWorldMatrix(true, false); top = new T.Box3().setFromObject(n).max.y; }
    return (e.seatH = Math.max(0.36, Math.min(1.05, top - 0.22 + 0.1)));
  }
  function sitAtFurniture(seatInfo) {
    var me = actors.filter(function (a) { return a.isMe; })[0]; if (!me || !seatInfo) return;
    guide = null; me.path = null; activeSeatInfo = seatInfo; me.tx = seatInfo.x; me.tz = seatInfo.z; me.targetYaw = seatInfo.yaw;
    myPref.x = Number(seatInfo.x.toFixed(1)); myPref.z = Number(seatInfo.z.toFixed(1));
    myPref.customPos = true; myPref.manual = true; myPref.sit = true; myPref.sitAct = 'type';
    if (seatInfo.roomId) { myPref.status = 'meeting'; myPref.roomId = seatInfo.roomId; }
    savePref(); syncWorld(false); routeMe(); updateDockToggles(); renderSeatActionBar(); pushMyLive(true);
    showZoneBanner('🪑 กำลังเดินไปนั่งที่ ' + (seatInfo.label || 'เก้าอี้'));
  }
  function renderSeatActionBar() {
    /* poses of a seated person stand in the bottom bar; raising a hand and standing up are the bar's own buttons */
    var g = q('#viewVOffice .vo-seatgrp'), b = q('#viewVOffice .vo-dock [data-vo="toggle-sit"]'); if (!g || !b) return;
    var on = !!myPref.sit; g.parentNode.classList.toggle('sit', on);
    b.querySelector('b').textContent = on ? '🧍' : '🪑'; b.querySelector('span').textContent = on ? 'ลุกยืน' : 'นั่ง';
    b.title = on ? 'ลุกยืน' + (activeSeatInfo && activeSeatInfo.label ? ' · ตอนนี้นั่งที่ ' + activeSeatInfo.label : '') : 'นั่ง';
    g.innerHTML = !on ? '' : SEAT_ACTIONS.filter(function (sa) { return sa.sh; }).map(function (sa) {
      var cur = sa.id === myPref.sitAct;
      return '<button type="button" class="vo-kbtn' + (cur ? ' on' : '') + '" data-seat-act="' + sa.id + '" aria-pressed="' + cur + '" title="' + sa.label + '" aria-label="' + sa.label + '"><b>' + sa.ico + '</b><span>' + sa.sh + '</span></button>';
    }).join('');
  }

  /* ---------- World Sync ---------- */
  function findRemoteForPerson(p) { var ks = Object.keys(liveRemote); for (var i = 0; i < ks.length; i++) { var r = liveRemote[ks[i]]; if (matchPerson(p, r.who)) return r; } return null; }
  function showZoneBanner(text) {
    var el = q('#viewVOffice .vo-zhud'); if (!el || !text) return;
    el.innerHTML = '<span>' + esc(text) + '</span><button type="button" class="vo-zhud-x" aria-label="ปิด">✕</button>';
    el.classList.add('show'); clearTimeout(zoneBannerTimer);
    zoneBannerTimer = setTimeout(function () { el.classList.remove('show'); }, 3200);
  }

  var autoMtgKey = '', wasInAutoMtg = false;
  function syncWorld(snapPos) {
    endOldManual();
    buildLineData();
    var people = loadPeople(), myNick = currentUserNick(), onlineMap = loadOnlineMap(people);
    mtgData = loadMeetingsToday(people);
    syncHalls();
    var leaveMap = loadLeaveToday(people), lunchNow = isBreakTime();
    taskCache = loadTasksByPerson(people);
    ensureOfficeDesks(people);

    var prevMap = {}; actors.forEach(function (a) { prevMap[a.id] = a; });
    var roomSlot = {}, restCnt = 0, qcCnt = 0, gembaCnt = 0;

    actors = people.map(function (p, idx) {
      var slot = deskSlotFor(idx, people.length, p.isLeader);
      var onl = onlineMap[p.id] || null, rem = findRemoteForPerson(p);
      var isMe = !!(onl && onl.mine) || (myNick && matchPerson(p, myNick));
      var leaveTxt = leaveMap[p.id] || '', mtgs = mtgData.byPerson[p.id] || [];
      var curMtg = mtgs.filter(function (m) { return m.isNow; })[0] || null;
      var tasks = taskCache[p.id] || { open: 0, late: 0, items: [] };
      var look = charAppearance(p.nick, p.color, lookAv(p, isMe, rem));
      updateDeskDecor3D(p.deskKey, look.deskStyle || 'minimal', look.buddy); setBuddy(p.deskKey, look.buddy);

      var zone = 'office', roomId = '', lineNo = '', halo = 'off', autoSit = false;
      var statusTxt = onl ? ('💻 ดู ' + onl.tab) : 'ออฟไลน์', statusCol = onl ? '#16a34a' : '#94a3b8';
      var tx = slot.seatX, tz = slot.seatZ;

      function applyMeetingPlacement(mtgObj) {
        halo = 'meeting'; statusCol = '#7c3aed';
        statusTxt = mtgTag([mtgObj]);
        if (mtgObj.kind === 'teams') {
          zone = 'office'; roomId = ''; lineNo = ''; autoSit = true;
          tx = slot.seatX; tz = slot.seatZ;
        } else if (mtgObj.kind === 'gemba') {
          zone = 'gemba'; roomId = ''; lineNo = mtgObj.lineNo || '';
          var gl = lineSeat3D(lineNo, gembaCnt++); tx = gl.x; tz = gl.z;
          statusCol = '#0891b2';
        } else if (mtgObj.kind === 'rest') {
          zone = 'rest'; roomId = ''; lineNo = '';
          var rl = restSeat3D(restCnt++); tx = rl.x; tz = rl.z;
          statusCol = '#0d9488';
        } else {
          zone = 'meeting'; roomId = mtgObj.roomId || 'other'; lineNo = ''; autoSit = true;
          var msM = roomSeat3D(roomId, roomSlot[roomId] = (roomSlot[roomId] || 0)); roomSlot[roomId]++; tx = msM.x; tz = msM.z;
        }
      }

      if (isMe) {
        /* Smart Auto-Move into Scheduled Meeting Room (triggers once per new meeting, then smoothly returns to desk when meeting ends!) */
        if (curMtg && !leaveTxt && myPref.status !== 'dnd') {
          var mKey = todayYmd() + '|' + curMtg.s + '|' + curMtg.e + '|' + curMtg.title;
          if (autoMtgKey !== mKey) {
            autoMtgKey = mKey; wasInAutoMtg = true;
            myPref.manual = false; myPref.customPos = false; myPref.x = null; myPref.z = null;
            myPref.status = curMtg.kind === 'teams' ? 'office' : (curMtg.kind === 'gemba' ? 'gemba' : (curMtg.kind === 'rest' ? 'rest' : 'meeting'));
            myPref.roomId = curMtg.roomId || ''; myPref.lineNo = curMtg.lineNo || '';
            myPref.sit = (curMtg.kind === 'teams' || curMtg.kind === 'room');
            savePref();
            if (active && !snapPos) {
              playSfx('meet');
              showZoneBanner('🗓️ ถึงเวลาประชุม — ย้ายไป ' + (curMtg.badge || 'ห้องประชุม') + ' อัตโนมัติแล้ว!');
              setTimeout(function () { pushMyLive(true); }, 120);
            }
          }
        } else if (!curMtg && wasInAutoMtg) {
          wasInAutoMtg = false; autoMtgKey = '';
          if (!myPref.manual && !myPref.customPos) {
            myPref.status = 'office'; myPref.roomId = ''; myPref.lineNo = ''; myPref.sit = false;
            savePref();
            if (active && !snapPos) {
              showZoneBanner('✅ จบประชุมแล้ว — พาเดินกลับโต๊ะทำงาน Office!');
              setTimeout(function () { pushMyLive(true); }, 120);
            }
          }
        }
        halo = myPref.status === 'dnd' ? 'dnd' : (myPref.status === 'focus' ? 'focus' : 'avail');
        if (!myPref.manual && !myPref.customPos && leaveTxt) { zone = 'rest'; statusTxt = leaveTxt; statusCol = '#14b8a6'; halo = 'rest'; var rsM = restSeat3D(restCnt++); tx = rsM.x; tz = rsM.z; }
        else if (!myPref.manual && !myPref.customPos && curMtg) { applyMeetingPlacement(curMtg); }
        else if (!myPref.manual && !myPref.customPos && lunchNow) { zone = 'rest'; statusTxt = '🍱 พักเที่ยง 12:30–13:30'; statusCol = '#16a34a'; halo = 'rest'; var rsL = restSeat3D(restCnt++); tx = rsL.x; tz = rsL.z; }
        else {
          var sm = STATUS_MODES.filter(function (m) { return m.id === myPref.status; })[0] || STATUS_MODES[0];
          zone = sm.zone; statusTxt = myPref.msg || (sm.ico + ' ' + sm.label); statusCol = sm.col;
          if (myPref.status === 'dnd') halo = 'dnd'; else if (myPref.status === 'meeting') halo = 'meeting'; else if (myPref.status === 'gemba' || myPref.status === 'qc') halo = 'field'; else if (myPref.status === 'rest') halo = 'rest';
          if (myPref.customPos && myPref.x != null && myPref.z != null) {
            tx = myPref.x; tz = myPref.z;
            if (myPref.status === 'meeting') { var th = toHall(myPref.roomId, tx, tz); tx = myPref.x = th.x; tz = myPref.z = th.z; }
            zone = zoneAt3D(tx, tz).id;
            var rmH = roomAt3D(tx, tz), lnH = lineAt3D(tx, tz);
            if (myPref.status !== 'dnd') {
              if (rmH) { roomId = rmH.id; if (!myPref.msg) statusTxt = '🗓️ ' + rmH.short; statusCol = '#7c3aed'; halo = 'meeting'; }
              else if (zone === 'meeting') { if (!myPref.msg) statusTxt = '🛋️ Co-working'; }
              else if (lnH) { lineNo = lnH.no; if (!myPref.msg) statusTxt = '🏭 ' + lnH.no; statusCol = '#15803d'; halo = 'field'; }
            }
          } else if (zone === 'meeting') {
            roomId = myPref.roomId || (curMtg && curMtg.roomId) || 'mr8';
            var rObj2 = ROOMS.filter(function (r) { return r.id === roomId; })[0]; if (rObj2 && !myPref.msg) statusTxt = '🗓️ ' + rObj2.short;
            var ms2 = roomSeat3D(roomId, roomSlot[roomId] = (roomSlot[roomId] || 0)); roomSlot[roomId]++; tx = ms2.x; tz = ms2.z;
          } else if (zone === 'gemba') {
            lineNo = myPref.lineNo || (LINES[0] ? LINES[0].no : 'AS-186'); if (!myPref.msg) statusTxt = '🏭 ' + lineNo;
            var ls2 = lineSeat3D(lineNo, gembaCnt++); tx = ls2.x; tz = ls2.z;
          } else if (zone === 'qc') { var qs2 = qcSeat3D(qcCnt++); tx = qs2.x; tz = qs2.z; }
          else if (zone === 'rest') { var rs2 = restSeat3D(restCnt++); tx = rs2.x; tz = rs2.z; }
        }
      } else if (rem) {
        zone = rem.z || 'office'; roomId = rem.rm || ''; lineNo = rem.ln || '';
        var smR = STATUS_MODES.filter(function (m) { return m.id === rem.st; })[0] || STATUS_MODES[0]; statusCol = smR.col;
        statusTxt = rem.msg || (rem.st === 'dnd' ? '⛔ ห้ามรบกวน' : (curMtg ? mtgTag([curMtg]) : (roomId ? ('🗓️ ' + ((ROOM_DEFS.filter(function (r) { return r.id === roomId; })[0] || {}).short || 'ประชุม')) : (lineNo ? ('🏭 ' + lineNo) : zone === 'meeting' ? '🛋️ Co-working' : (smR.ico + ' ' + smR.label)))));
        halo = rem.st === 'dnd' ? 'dnd' : (rem.st === 'focus' ? 'focus' : (curMtg ? 'meeting' : (zone === 'meeting' && roomId ? 'meeting' : (zone === 'gemba' || zone === 'qc' ? 'field' : 'avail'))));
        if (isFinite(rem.wx) && isFinite(rem.wz)) { tx = Math.max(W_MIN_X, Math.min(W_MAX_X, +rem.wx)); tz = Math.max(W_MIN_Z, Math.min(W_MAX_Z, +rem.wz)); if (roomId && zone === 'meeting') { var thR = toHall(roomId, tx, tz); if (thR.lost) { thR = roomSeat3D(roomId, roomSlot[roomId] = (roomSlot[roomId] || 0)); roomSlot[roomId]++; } tx = thR.x; tz = thR.z; } }
        else if (roomId) { var msR = roomSeat3D(roomId, roomSlot[roomId] = (roomSlot[roomId] || 0)); roomSlot[roomId]++; tx = msR.x; tz = msR.z; }
        else if (lineNo) { var lsR = lineSeat3D(lineNo, gembaCnt++); tx = lsR.x; tz = lsR.z; }
        else if (zone === 'qc') { var qsR = qcSeat3D(qcCnt++); tx = qsR.x; tz = qsR.z; }
        else if (zone === 'rest') { var rsR = restSeat3D(restCnt++); tx = rsR.x; tz = rsR.z; }
      } else if (leaveTxt) { zone = 'rest'; statusTxt = leaveTxt; statusCol = '#14b8a6'; var rsO = restSeat3D(restCnt++); tx = rsO.x; tz = rsO.z; }
      else if (curMtg) { applyMeetingPlacement(curMtg); }
      else if (lunchNow) { zone = 'rest'; statusTxt = '🍱 พักเที่ยง'; statusCol = '#16a34a'; halo = onl ? 'rest' : 'off'; var rsB = restSeat3D(restCnt++); tx = rsB.x; tz = rsB.z; }
      else if (onl) { halo = 'avail'; statusTxt = '💻 ดู ' + onl.tab; statusCol = '#16a34a'; }
      else if (tasks.late > 0) { statusTxt = '🔥 งานด่วน ' + tasks.late; statusCol = '#dc2626'; }

      var tag = leaveTxt || halo === 'dnd' ? '' : mtgTag(mtgs);
      if (tag && !(isMe ? myPref.msg : rem && rem.msg)) statusTxt = tag; /* the calendar also shows when somebody walks about */

      var old = snapPos ? null : prevMap[p.id];
      var rt = isMe && old && old.path && old.path.length ? old.path : null;
      return {
        id: p.id, nick: p.nick, name: p.name, mail: p.mail || '', color: p.color, photo: p.photo,
        isLeader: !!p.isLeader, deskKey: p.deskKey, look: look,
        sit: isMe ? (!!myPref.sit || autoSit) : (!!(rem && rem.sit) || autoSit), sitAct: isMe ? (myPref.sitAct || '') : ((rem && rem.sitAct) || ''),
        hand: isMe ? !!myPref.hand : !!(rem && rem.hand), cup: isMe ? myPref.cup || 0 : (rem && +rem.cup) || 0,
        isMe: isMe, online: !!onl || !!rem || isMe, liveTracked: !!rem,
        mtgs: mtgs, tasks: tasks, halo: halo, zone: zone, roomId: roomId, lineNo: lineNo, statusTxt: statusTxt, statusCol: statusCol,
        x: old ? old.x : tx, z: old ? old.z : tz, tx: rt ? rt[0].x : tx, tz: rt ? rt[0].z : tz, path: rt, _replanAt: old ? old._replanAt : 0,
        yaw: old ? old.yaw : (rem && isFinite(rem.yaw) ? +rem.yaw : slot.seatYaw),
        targetYaw: old && old.targetYaw != null ? old.targetYaw : null,
        walkPhase: old ? old.walkPhase : (idx * 1.3)
      };
    });

    actors.forEach(function (a) { updateDeskTaskAura(a.deskKey, a); });
    computeAllLineAndons(); setDuty(); setHelp();
    var vwR = D.getElementById('viewVOffice'); if (vwR) vwR.classList.toggle('vo-ro', isViewerRole());
    refreshWallTvTexture();
    refreshStickyBoardTexture();
    updateTrophyShowcase();
    refreshGembaOeeBoard();
    refreshRoomScreens();
    updateRosterAndStats();
    populateSelectors();
    checkMeetingReminders();
    refreshWork();
    if (selectedId || selectedRoomId || selectedLineNo) renderInspector();
  }

  /* ---------- Camera Modes, Proximity & Press-X ---------- */
  /* The third-person view keeps the direction, tilt and distance the user chose, also after another view.
     auto = the app itself shows something from above; the next step of the avatar brings the old view back */
  var camBack = '', camFirst = false;
  function setCamMode(mode, auto) {
    var was = camMode, me = meA(); camFirst = false;
    if ((mode === 'third' || mode === 'first') && !me) { showZoneBanner('🌐 บัญชีนี้ไม่มีตัวละคร ใช้มุมมอง 360° ได้'); mode = 'orbit'; }
    camMode = (mode === 'third' || mode === 'first') ? mode : 'orbit';
    camBack = auto && camMode === 'orbit' ? (was === 'orbit' ? camBack : was) : ''; savePref();
    if (camMode === 'third') {
      if (was !== 'third' || !cam3.seen) { cam3.x = null; if (cam3.seen) { camRig.fpYaw = cam3.ky; camRig.fpPitch = cam3.kp; } else { camRig.fpPitch = myPref.p3 || 0.42; if (myPref.y3 != null) camRig.fpYaw = myPref.y3; else firstView(me); } }
    } else if (camMode === 'first' && was !== 'first') { if (was !== 'third') camRig.fpYaw = cam3.seen ? cam3.ky : (me.yaw || 0) + Math.PI; camRig.fpPitch = -0.02; }
    updateCamModeButtons();
  }
  /* Only once, before the user has turned anything: behind the avatar, or the nearest side from where the avatar can be seen */
  function firstView(me) {
    var y0 = (me.yaw || 0) + Math.PI, pt = camRig.fpPitch, tilt = [pt, Math.max(pt, 0.7), Math.max(pt, 1)];
    camRig.fpYaw = y0;
    for (var s = 0; s < 3.2; s += 0.35) for (var g = -1; g <= 1; g += 2) for (var i = 0; i < tilt.length; i++)
      if (camHit(me.x, me.z, y0 + s * g, tilt[i], cam3.td) > 1) { camRig.fpYaw = y0 + s * g; camRig.fpPitch = tilt[i]; return; }
  }
  function backCam() { if (camBack && camMode === 'orbit' && (!play || play.type === 'gemba')) setCamMode(camBack); }
  function focusZone3D(zid) {
    if (camMode !== 'orbit') setCamMode('orbit', true);
    if (zid === 'all') { camRig.ttx = -4; camRig.ttz = 1; camRig.tyaw = 0.32; camRig.tpitch = 0.54; camRig.tdist = 72; return; }
    var z = ZONES.filter(function (x) { return x.id === zid; })[0]; if (!z) return;
    camRig.ttx = z.cx; camRig.ttz = z.cz; camRig.tdist = zid === 'office' ? 34 : (zid === 'gemba' ? 44 : 34); camRig.tpitch = 0.52;
  }
  function flyToActor(actorId) {
    var a = actors.filter(function (x) { return x.id === actorId; })[0]; if (!a) return;
    if (camMode !== 'orbit') setCamMode('orbit', true);
    camRig.ttx = a.x; camRig.ttz = a.z; camRig.tdist = 16; camRig.tpitch = 0.42;
    selectedId = a.id; selectedRoomId = ''; selectedLineNo = ''; renderInspector(); toggleSide(true);
  }
  function syncRendererSize() {
    if (!renderer || !camera) return;
    var stg = q('#viewVOffice .vo-stage'); if (!stg) return;
    var r = stg.getBoundingClientRect(); if (r.width < 120 || r.height < 120) return;
    renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); mirrorArea();
  }

  function updateProximityAndInteract(me) {
    if (!me) return;
    var bestP = null, bestPD = 7.5;
    actors.forEach(function (a) { if (a.isMe) return; var d = Math.hypot(a.x - me.x, a.z - me.z); if (d < bestPD) { bestPD = d; bestP = a; } });
    nearPeer = bestP;
    var cand = null;
    if (Math.abs(me.x - ASK.x - 0.6) < 5.2 && Math.abs(me.z - ASK.z) < 3.2) cand = { kind: 'asakai', label: play && play.type === 'asakai' ? '☀️ เรื่องถัดไป' : '☀️ เริ่ม Asakai ที่จอ', ref: null };
    else if (Math.hypot(me.x - TV_POS.x, me.z - (TV_POS.z + 4)) < 9.5) cand = { kind: 'tv', label: '📺 จอ TV แผนงานร่วมกัน', ref: null };
    else if (Math.hypot(me.x - NOTES_POS.x, me.z - (NOTES_POS.z + 3.5)) < 6.8) cand = { kind: 'notes', label: '📝 บอร์ดโน้ตทีม QE', ref: null };
    else if (Math.hypot(me.x - TROPHY_POS.x, me.z - (TROPHY_POS.z + 2.6)) < 5.5) cand = { kind: 'trophy', label: '🏆 ชั้นถ้วยรางวัลทีม QE', ref: null };
    else if (Math.hypot((me.x - 46) * 0.7, me.z - 10.6) < 3.6) cand = { kind: 'lunch', label: '🍱 โหวตมื้อเที่ยง', ref: null };
    else if (QC_TV && Math.hypot(me.x - QC_TV.x, me.z - QC_TV.z) < 3.4 && !(nearNpc(me) >= 0 && Math.hypot(qcNpcMeshes[nearNpc(me)].x - me.x, qcNpcMeshes[nearNpc(me)].z - me.z) < Math.hypot(me.x - QC_TV.x, me.z - QC_TV.z))) cand = { kind: 'qctv', label: '📺 จอประชุมเช้า', ref: null };
    else if (nearNpc(me) >= 0) cand = { kind: 'npc', label: '👋 ทัก ' + qcNpcMeshes[nearNpc(me)].nick, ref: nearNpc(me) };
    else if (nearFun(me)) cand = { kind: 'fun', label: nearFun(me).label, ref: nearFun(me).id };
    else if (Math.hypot(me.x - MBOARD.x, me.z - MBOARD.z - 3) < 4.6) cand = { kind: 'mboard', label: '🗓️ วันนี้ประชุมห้องไหน', ref: null };
    else if (Math.abs(me.x - OEE_POS.x) < OEE_BW / 2 + 1 && me.z > -2 && me.z < OEE_POS.z) cand = { kind: 'oee', label: '📈 กราฟ %OEE / %NG', ref: null };
    else if (Math.hypot(me.x - HOLO_POS.x, me.z - HOLO_POS.z) < 4.6) cand = { kind: 'abs', label: '🚗 ดูการทำงาน ABS', ref: null };
    else {
      var bestDk = null, bestDkD = 5.4;
      Object.keys(deskMeshes).forEach(function (dk) { var dm = deskMeshes[dk], d = Math.hypot(me.x - dm.slot.x, me.z - dm.slot.z); if (d < bestDkD) { bestDkD = d; bestDk = dm; } });
      if (bestDk) cand = { kind: 'desk', label: '🖥️ จอคอม ' + bestDk.owner.nick + ' (แชร์ไฟล์/รูป)', ref: bestDk.owner.deskKey };
      else {
        var rm = roomAt3D(me.x, me.z), ln = lineAt3D(me.x, me.z);
        if (rm) cand = { kind: 'room', label: '📽️ จอประชุม ' + rm.short, ref: rm };
        else if (ln) cand = { kind: 'line', label: '🏭 %OEE / %NG ' + ln.no, ref: ln };
        else if (bestP) cand = { kind: 'actor', label: '👤 งานของ ' + bestP.nick, ref: bestP };
      }
    }
    nearTarget = cand;
    var pKey = (nearPeer ? (nearPeer.id + ':' + nearPeer.halo) : '') + '|' + (nearTarget ? (nearTarget.kind + ':' + nearTarget.label + (nearTarget.kind === 'line' ? lineStatus(nearTarget.ref.no).level : '')) : '');
    if (pKey === lastProxKey) return; lastProxKey = pKey;
    var bar = q('#viewVOffice .vo-prox'); if (!bar) return;
    if (!nearPeer && !nearTarget) { bar.classList.remove('show'); bar.innerHTML = ''; return; }
    var h = '', act = function (attr, txt) { return '<button type="button" class="vo-pbtn" ' + attr + '>' + txt + '</button>'; };
    if (nearTarget) {
      var tk = nearTarget.kind, tr = nearTarget.ref;
      h += '<button type="button" class="vo-pbtn vo-pbtn-x" data-vo="press-x"><kbd>Space</kbd> ' + esc(nearTarget.label) + '</button>';
      if (tk === 'line') h += act('data-vo-line-card="' + esc(tr.no) + '"', LV[lineStatus(tr.no).level].ico + ' สถานะไลน์');
      else if (tk === 'room') h += act('data-vo-room="' + esc(tr.id) + '"', '📅 ตารางห้อง');
      else if (tk === 'lunch') h += act('data-tm="do:brew"', '☕ ชงกาแฟ');
      else if (tk === 'trophy') h += isViewerRole() ? '' : act('data-tm="do:ring"', '🔔 สั่นระฆัง');
      else if (tk === 'oee') h += act('data-vo="goto-initctl"', '📊 Initial control');
      else if (tk === 'desk') { var own = actors.filter(function (a) { return a.isMe; })[0]; if (own && own.deskKey === tr) h += act('data-vo="open-work"', '📥 งานของฉัน') + (isViewerRole() ? '' : act('data-vo="build-desk"', '🛠️ จัดโต๊ะ')); }
    }
    if (nearPeer) {
      h += '<span class="vo-prox-who"><i></i>ใกล้ <b>' + esc(nearPeer.nick) + '</b>' + (nearPeer.halo === 'dnd' ? ' (⛔ DND)' : '') + '</span>' +
        act('data-vo="open-minichat"', '💬 แชต') +
        (nearPeer.halo !== 'dnd' ? act('data-vo-knock="' + esc(nearPeer.nick) + '"', '👋 ทัก') : '') +
        '<button type="button" class="vo-pbtn vo-pbtn-teams" data-vo-teams="' + esc(nearPeer.id) + '">💬 Teams</button>';
    }
    bar.innerHTML = h; bar.classList.add('show');
  }
  function nearNpc(me) { var b = -1, bd = 2.8; qcNpcMeshes.forEach(function (n, i) { var d = Math.hypot(n.x - me.x, n.z - me.z); if (d < bd) { bd = d; b = i; } }); return b; }
  function triggerPressX() {
    if (!nearTarget || absOpen()) return;
    if (nearTarget.kind === 'tv') openWallTvModal();
    else if (nearTarget.kind === 'abs') openAbs();
    else if (nearTarget.kind === 'notes') openStickyNotesModal();
    else if (nearTarget.kind === 'trophy') openTrophyModal();
    else if (nearTarget.kind === 'oee') openGembaOeeModal();
    else if (nearTarget.kind === 'lunch') openLunch();
    else if (nearTarget.kind === 'qctv') openQcTv();
    else if (nearTarget.kind === 'npc') greetNpc(nearTarget.ref);
    else if (nearTarget.kind === 'asakai') askGo();
    else if (nearTarget.kind === 'fun') funGo(nearTarget.ref);
    else if (nearTarget.kind === 'mboard') openMtgBoard();
    else if (nearTarget.kind === 'desk') openDeskScreenModal(nearTarget.ref);
    else if (nearTarget.kind === 'room') openRoomProjector(nearTarget.ref);
    else if (nearTarget.kind === 'line') openLineMonitor(nearTarget.ref);
    else if (nearTarget.kind === 'actor' && nearTarget.ref) { selectedId = nearTarget.ref.id; selectedRoomId = ''; selectedLineNo = ''; renderInspector(); toggleSide(true); }
  }

  /* ---------- Interactive Modals ---------- */
  var lastModalFocus = null;
  function openScreenModal(title, bodyHtml, kind) {
    modalKind = kind || '';
    var m = q('#viewVOffice .vo-modal'); if (!m) return;
    if (!m.classList.contains('open')) lastModalFocus = D.activeElement || null;
    m.innerHTML = '<div class="vo-mcard"><div class="vo-mhd"><h3>' + title + '</h3><button type="button" class="vo-x" data-vo="close-modal" aria-label="ปิด">✕</button></div><div class="vo-mbd">' + bodyHtml + '</div></div>';
    m.setAttribute('aria-label', String(title).replace(/<[^>]*>/g, '')); m.classList.toggle('wide', /^(brief|book|oee|mtg|tv|abs)$/.test(modalKind));
    m.classList.add('open');
    var fx = m.querySelector('.vo-x,button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])');
    if (fx && fx.focus) setTimeout(function () { if (m.classList.contains('open')) try { fx.focus({ preventScroll: true }); } catch (e) { fx.focus(); } }, 0);
  }
  function closeScreenModal() {
    var m = q('#viewVOffice .vo-modal'); if (!m) return;
    var wasOpen = m.classList.contains('open');
    m.classList.remove('open');
    if (wasOpen && lastModalFocus && D.contains(lastModalFocus) && lastModalFocus.focus) {
      var prev = lastModalFocus; lastModalFocus = null;
      try { prev.focus({ preventScroll: true }); } catch (e) { prev.focus(); }
    } else if (wasOpen) { lastModalFocus = null; }
  }

  /* ---------- v308: how the ABS works (show car) ---------- */
  var absUrl = '', absJob = null, absView = null;
  function absOpen() { return modalKind === 'abs' && modalOpen(); }
  function getAbs() { /* once: style, script and picture, each checked against its SRI hash */
    if (absJob) return absJob;
    var tpl = D.getElementById('voAbs'), part = function (sel) { var el = tpl && tpl.content.querySelector(sel); if (!el) throw new Error('voAbs ' + sel); return el; };
    var tag = function (el, url) { return new Promise(function (ok, bad) {
      var n = D.createElement(el.tagName); if (url === 'href') n.rel = 'stylesheet'; n.integrity = el.getAttribute('integrity'); n.crossOrigin = 'anonymous';
      n.onload = ok; n.onerror = function () { n.remove(); bad(new Error(el.getAttribute(url))); }; n[url] = el.getAttribute(url); D.head.appendChild(n);
    }); };
    absJob = Promise.resolve().then(function () {
      var pic = part('link[as="image"]');
      return Promise.all([D.querySelector('head link[href^="voffice-abs-"]') || tag(part('link[rel="stylesheet"]'), 'href'), W.QEVOAbs || tag(part('script'), 'src'),
        absUrl || fetch(pic.getAttribute('href'), { integrity: pic.getAttribute('integrity') }).then(function (x) { if (!x.ok) throw new Error('HTTP ' + x.status); return x.blob(); }).then(function (b) { absUrl = URL.createObjectURL(b); })]);
    });
    absJob.catch(function (e) { absJob = null; voWarn('abs', e); });
    return absJob;
  }
  function openAbs() {
    if (absView) { absView.stop(); absView = null; }
    openScreenModal('🚗 ABS ทำงานอย่างไร', '<div class="vo-abs-box"><p class="vo-mut">กำลังโหลด…</p></div>', 'abs');
    var box = q('#viewVOffice .vo-abs-box'); if (!box) return;
    getAbs().then(function () { if (box.isConnected && absOpen()) absView = W.QEVOAbs.mount(box, { img: absUrl, motion: motionOn }); }, function () {
      if (!box.isConnected) return;
      box.innerHTML = '<p>โหลดภาพ ABS ไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง</p><button type="button" class="btn-p">ลองอีกครั้ง</button>';
      box.querySelector('button').onclick = function (e) { e.stopPropagation(); openAbs(); };
    });
  }
  /* ---------- v309: photographed surfaces, sky and models ----------
     One piece at a time while the browser is idle, only when the office is open and the picture is set to sharp. A file that fails (network, SRI)
     is reported once and the drawn version stays. Pictures inside a .glb go through <img> (img-src blob:), never fetch(blob:): the CSP stays as it is. */
  var realOld = {}, realSeats = { desk: [], hall: [] }, realFloor = { wood: [], epoxy: [] }, realSets = [], realSky = null, SKY_K = 1.25, realBusy = false, realTimer = 0, realTodo = null, realLeft = {};
  function realSoon(ms) { clearTimeout(realTimer); if (!realTodo || realTodo.length) realTimer = setTimeout(realGo, ms); }
  function realOk() { return active && scene && perfMode !== 'eco' && !D.hidden; }
  function realIdle() { return new Promise(function (ok) { if (W.requestIdleCallback) W.requestIdleCallback(ok, { timeout: 1500 }); else setTimeout(ok, 120); }); }
  function realEl(name) { var t = D.getElementById('voReal'), a = t ? [].slice.call(t.content.children) : [], el = a.filter(function (n) { return (n.getAttribute('href') || n.getAttribute('src') || '').indexOf(name) >= 0; })[0]; if (!el) throw new Error('voReal ' + name); return el; }
  function realGet(name, kind) { var el = realEl(name); return fetch(el.getAttribute('href'), { integrity: el.getAttribute('integrity') }).then(function (x) { if (!x.ok) throw new Error(name + ' HTTP ' + x.status); return x[kind](); }); }
  function realScript(name) { return new Promise(function (ok, bad) { var el = realEl(name), n = D.createElement('script'); n.integrity = el.getAttribute('integrity'); n.crossOrigin = 'anonymous'; n.onload = ok; n.onerror = function () { n.remove(); bad(new Error(name)); }; n.src = el.getAttribute('src'); D.head.appendChild(n); }); }
  function realPic(name, color) {
    return realGet(name, 'blob').then(function (b) { return new Promise(function (ok, bad) {
      var u = URL.createObjectURL(b), im = new Image(); im.onerror = function () { URL.revokeObjectURL(u); bad(new Error(name)); };
      im.onload = function () { URL.revokeObjectURL(u); var t = new T.Texture(im); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = maxAniso; if (color) t.encoding = T.sRGBEncoding; t.needsUpdate = true; ok(t); }; im.src = u;
    }); }).then(function (t) { return realIdle().then(function () { renderer.initTexture(t); return t; }); });
  }
  function realWood() { return realPic('oak-color', 1).then(function (t) {
    var old = []; realFloor.wood.forEach(function (f) { var m = f[0].material, a = t.clone(); a.repeat.set(f[1], f[2]); if (old.indexOf(m.map) < 0) old.push(m.map); m.map = a; m.color.set(0xfff4d6); }); /* only the picture changes: no new shader, no pause */ old.forEach(function (x) { x.dispose(); });
  }); }
  function realRoad() { return realPic('asphalt-grain').then(function (t) { var o = roadTex().value; roadU.value = t; o.dispose(); }); }
  function realEpoxy() { return realPic('epoxy-grain').then(function (t) { /* the grain of the floor, drawn into the tiles: colour and joints stay */
    realFloor.epoxy.forEach(function (f) {
      var o = f.material.map, im = o.image, cv = D.createElement('canvas'), c = cv.getContext('2d'), s = 1024, i, j; cv.width = cv.height = s; c.drawImage(im, 0, 0, s, s);
      c.globalCompositeOperation = 'multiply'; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) c.drawImage(t.image, i * 512, j * 512);
      var a = mkTex(cv, o.repeat.x, o.repeat.y, true); renderer.initTexture(a); f.material.map = a; f.material.color.setScalar(1.7); o.dispose();
    }); t.dispose();
  }); }
  function realCloth() { return realPic('cloth-grain').then(function (t) {
    var o = realOld.cloth; if (!o) return; var g = o.geometry, p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, i, x, y, z;
    for (i = 0; i < p.count; i++) { x = Math.abs(n.getX(i)); y = Math.abs(n.getY(i)); z = Math.abs(n.getZ(i)); if (y >= x && y >= z) u.setXY(i, p.getX(i) * 0.62, p.getZ(i) * 0.62); else if (x > z) u.setXY(i, p.getZ(i) * 0.62, p.getY(i) * 0.62); else u.setXY(i, p.getX(i) * 0.62, p.getY(i) * 0.62); }
    u.needsUpdate = true; o.material.map = t; o.material.color.setScalar(1.275); o.material.needsUpdate = true;
  }); }
  function realDay() { return (T.RGBELoader ? Promise.resolve() : realScript('RGBELoader')).then(function () { return realGet('sky-day', 'arrayBuffer'); }).then(function (b) { return realIdle().then(function () {
    var d = new T.RGBELoader().parse(b), t = new T.DataTexture(d.data, d.width, d.height, T.RGBAFormat, d.type); t.minFilter = t.magFilter = T.LinearFilter; t.flipY = true; t.needsUpdate = true; realSky = t;
    var rt = buildEnvReflectionMap('day'), o = envRt.day; if (!rt) return; envRt.day = rt; if (envId === 'day') scene.environment = rt.texture; if (o) o.dispose();
  }); }); }
  function realModel(name) { /* -> [{ g, m, w }]: shape, material, its own place */
    return (T.GLTFLoader ? Promise.resolve() : realScript('GLTFLoader')).then(function () { return realGet(name, 'arrayBuffer'); }).then(function (b) { return realIdle().then(function () { return new Promise(function (ok, bad) {
      var l = new T.GLTFLoader(); l.register(function (p) { p.textureLoader = new T.TextureLoader(p.options.manager); return { name: 'vo-img' }; }); l.parse(b, '', ok, bad);
    }); }); }).then(function (gl) {
      var out = []; gl.scene.updateMatrixWorld(true);
      gl.scene.traverse(function (o) {
        if (!o.isMesh) return; var a = o.material, g = o.geometry; ['tangent', 'uv2', 'uv3'].forEach(function (k) { g.deleteAttribute(k); });
        out.push({ g: g, w: o.matrixWorld.clone(), m: new T.MeshStandardMaterial({ map: a.map, normalMap: a.normalMap, normalScale: new T.Vector2(1, -1), roughnessMap: a.roughnessMap, metalnessMap: a.metalnessMap, roughness: a.roughness, metalness: a.metalness, side: T.DoubleSide, alphaTest: name === 'monstera' ? 0.4 : 0.04, envMapIntensity: 0.5 }) }); a.dispose();
      });
      return out.reduce(function (q0, x) { return q0.then(function () { return realIdle(); }).then(function () { ['map', 'normalMap', 'roughnessMap'].forEach(function (k) { if (x.m[k]) { x.m[k].anisotropy = Math.min(4, maxAniso); renderer.initTexture(x.m[k]); } }); }); }, Promise.resolve()).then(function () { return out; });
    });
  }
  function realPlace(parts, spots, name, far, old) { /* spots: [matrix, colour]; far: farther away than this the drawn one (old) is shown */
    var set = { list: [], old: old, far: far, c: new T.Vector3() }, box = new T.Box3(), one = new T.Color(1, 1, 1);
    parts.forEach(function (p) {
      var g = new T.BufferGeometry(), im; g.index = p.g.index; Object.keys(p.g.attributes).forEach(function (k) { g.attributes[k] = p.g.attributes[k]; }); /* shared on the graphics card; only the bounds are its own */
      if (!p.g.boundingBox) p.g.computeBoundingBox(); im = new T.InstancedMesh(g, p.m, spots.length);
      box.makeEmpty(); spots.forEach(function (s, i) { var m = new T.Matrix4().multiplyMatrices(s[0], p.w); im.setMatrixAt(i, m); im.setColorAt(i, s[1] || one); box.union(p.g.boundingBox.clone().applyMatrix4(m)); });
      g.boundingBox = box.clone(); g.boundingSphere = box.getBoundingSphere(new T.Sphere()); set.c.copy(g.boundingSphere.center);
      im.castShadow = im.receiveShadow = true; im.name = 'real-' + name; im.visible = false; scene.add(im); set.list.push(im);
    });
    realSets.push(set);
  }
  function realNear(cam) { /* runs before every picture, with the camera of that picture */
    for (var i = 0; i < realSets.length; i++) { var s = realSets[i], near = perfMode !== 'eco' && s.c.distanceToSquared(cam.position) < s.far * s.far; for (var k = 0; k < s.list.length; k++) s.list[k].visible = near; if (s.old) s.old.visible = !near; }
  }
  function realAt(x, y, z, yaw, k) { return new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), yaw), new T.Vector3(k, k, k)); }
  function realChairs() { return realModel('office-chair').then(function (p) {
    var turn = realAt(0, 0, 0.2, Math.PI, 1.54), white = new T.Color(1, 1, 1);
    ['desk', 'hall'].forEach(function (k) { if (!realSeats[k].length || !realOld[k]) return;
      realPlace(p, realSeats[k].map(function (s) { s.at.updateWorldMatrix(true, false); return [new T.Matrix4().multiplyMatrices(s.at.matrixWorld, turn), s.col ? white.clone().lerp(linHex(s.col), 0.55) : new T.Color(0.62, 0.66, 0.72)]; }), 'chair-' + k, 42, realOld[k]); });
  }); }
  function realArm() { /* on show beside the air shower, in the corner of the glass wall */
    var x = GATE_X - GATE_W / 2 - 1.3, z = 5.35; if (hitsCollider(x, z, 0.5)) return Promise.resolve();
    return realModel('robot-arm').then(function (p) {
      realPlace(p, [[realAt(x, 0.44 - 0.116 * 1.75, z, 2.5, 1.75)]], 'arm', 75);
      var dot = function (r, g, b0) { var t = new T.DataTexture(new Uint8Array([r, g, b0, 255]), 1, 1); t.needsUpdate = true; return t; }, m = p[0].m.clone(); /* the stand uses the shader of the arm */
      m.map = dot(52, 64, 84); m.normalMap = dot(128, 128, 255); m.roughnessMap = m.metalnessMap = dot(0, 110, 40); m.color.setRGB(0.35, 0.35, 0.35);
      realPlace([{ g: new T.CylinderGeometry(0.74, 0.8, 0.22, 28), m: m, w: new T.Matrix4() }], [[realAt(x, 0.33, z, 0, 1)]], 'stand', 75);
    });
  }
  function realPlants() { return realModel('monstera').then(function (p) {
    p.forEach(function (x) { x.m.envMapIntensity = 0.25; });
    [[-16.2, 0.22, -3.6, 0.6], [51.9, 0.28, 25.1, 2.4]].forEach(function (s, i) { realPlace(p, [[realAt(s[0], s[1], s[2], s[3], 1.6)]], 'plant' + i, 75); });
  }); }
  function realGo() {
    if (realBusy || !realOk()) return; var c = W.navigator && W.navigator.connection; if (c && c.saveData) return;
    if (!realTodo) realTodo = [['wood', realWood], ['road', realRoad], ['epoxy', realEpoxy], ['cloth', realCloth], ['sky', realDay], ['chair', realChairs], ['arm', realArm], ['plant', realPlants]];
    realBusy = true;
    (function next() {
      if (!realTodo.length || !realOk()) { realBusy = false; if (realTodo.length && active && D.hidden) realSoon(4000); return; }
      realIdle().then(function () { if (!realOk()) return; var j = realTodo.shift(); return Promise.resolve().then(j[1]).then(function () { realLeft[j[0]] = 1; }, function (e) { realLeft[j[0]] = 0; voWarn('real ' + j[0], e); }); }).then(function () { setTimeout(next, 150); });
    })();
  }
  function openCredits() {
    var li = function (t, u, by, bu) { return '<li><b><a href="' + u + '" target="_blank" rel="noopener noreferrer">' + t + '</a></b> · ผู้สร้าง <a href="' + bu + '" target="_blank" rel="noopener noreferrer">' + by + '</a></li>'; }, SK = 'https://sketchfab.com/', PH = 'https://polyhaven.com/a/';
    openScreenModal('ℹ️ เครดิตโมเดลและภาพ', '<h4>โมเดล 3 มิติ</h4><ul>' +
      li('Office chair gaming chair', SK + '3d-models/office-chair-gaming-chair-c0fbfbd6a3f54dffaba765c52054eb0e', 'Chenchanchong', SK + 'Chenchanchong') +
      li('6 Axis Industrial Robot Arm', SK + '3d-models/6-axis-industrial-robot-arm-3ecc74c22c584b2b8295f17dedcdb89f', 'Jayson Stauffer', SK + 'JaysonStauffer') +
      li('Monstera B02', SK + '3d-models/monstera-b02-cb9396f16eef466cad54761c99f64d50', 'MozzarellaARC', SK + 'mozzarellaARC') + '</ul>' +
      '<p>ใช้ภายใต้สัญญา <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · ไฟล์ถูกดัดแปลง: ลดจำนวนสามเหลี่ยม ย่อภาพพื้นผิว และปรับสีหรือวัสดุให้เข้ากับฉาก</p>' +
      '<h4>ภาพพื้นผิวและท้องฟ้า</h4><p>จาก Poly Haven (CC0): ' + [['oak_wood_planks', 'พื้นไม้โอ๊ก'], ['brushed_concrete', 'ผิวปูน'], ['asphalt_01', 'ยางมะตอย'], ['denim_fabric', 'ผ้า'], ['kloofendal_48d_partly_cloudy_puresky', 'ท้องฟ้ากลางวัน']].map(function (x) { return '<a href="' + PH + x[0] + '" target="_blank" rel="noopener noreferrer">' + x[1] + '</a>'; }).join(' · ') + '</p>', 'credits');
  }
  function openWallTvModal() {
    var items = sharedBoard.items || [], ro = isViewerRole();
    var pinList = items.length
      ? '<ul class="vo-tv-list">' + items.map(function (it) { return '<li class="' + (it.done ? 'done' : '') + '"><label><input type="checkbox" data-tv-tog="' + esc(it.id) + '"' + (it.done ? ' checked' : '') + (ro ? ' disabled' : '') + '> <span>' + esc(it.text) + '</span></label><small>' + (it.lo ? '💻 เฉพาะเครื่องนี้ · ' : '') + esc(it.owner || 'ทีม') + '</small>' + (ro ? '' : '<button type="button" class="vo-tv-del" data-tv-del="' + esc(it.id) + '" title="ลบ">✕</button>') + '</li>'; }).join('') + '</ul>'
      : '<p class="vo-mut">ยังไม่มีแผนงานที่ปักหมุด' + (ro ? '' : ' — พิมพ์ด้านล่างเพื่อขึ้นจอ TV ใหญ่ให้ทุกคนใน Office เห็นทันที!') + '</p>';
    var openT = (taskCache._allOpen || []).slice(0, 5);
    var tHtml = openT.length ? '<ul class="vo-tlist">' + openT.map(function (t) { return '<li class="' + (t.late ? 'late' : '') + '"><b>' + esc(t.issue) + '</b><small>' + esc(t.owner) + ' · Due ' + esc(t.due || '-') + '</small></li>'; }).join('') + '</ul>' : '<p class="vo-ok">✅ ไม่มีงานค้าง</p>';
    var mHtml = (mtgData.allToday || []).length ? '<ul class="vo-mlist">' + mtgData.allToday.slice(0, 5).map(function (m) { return '<li class="' + (m.isNow ? 'now' : '') + '"><span>' + esc(m.time) + ' · ' + esc(m.roomRaw) + '</span><b>' + esc(m.title) + '</b></li>'; }).join('') + '</ul>' : '<p class="vo-mut">ไม่มีประชุมวันนี้</p>';
    openScreenModal('📺 จอ TV แผนงานร่วมกัน · QE Electronics',
      '<div class="vo-proj-screen"><div class="vo-proj-tag">' + (ro ? '👁️ โหมดดูอย่างเดียว' : '🟢 Live Sync ข้ามเบราว์เซอร์') + '</div><h4>แผนงานร่วมกันที่ต้องทำ (อัปเดตขึ้นจอ TV 3D ทันที)</h4></div>' +
      (ro ? '<p class="vo-ro-note">👁️ บัญชีผู้ชมสามารถดูแผนงานบนจอ TV ได้อย่างเดียว (ไม่สามารถเพิ่มหรือแก้ไขได้)</p>' : '<form class="vo-tv-frm"><input type="text" class="vo-tv-inp" maxlength="90" placeholder="📌 เพิ่มแผนงานร่วมกัน / เป้าหมายวันนี้…" required><button type="submit" class="btn-p">＋ ขึ้นจอ TV</button></form>') +
      '<div class="vo-psec"><h5>📌 แผนงานร่วมกันที่ปักหมุด (' + items.length + ')</h5>' + loHtml('board', loCount('board')) + pinList + '</div>' +
      '<div class="vo-mgrid"><div><h5>🔥 งาน Tracker เร่งด่วน</h5>' + tHtml + '</div><div><h5>🗓️ ประชุมวันนี้</h5>' + mHtml + '</div></div>', 'board'
    );
  }
  function openStickyNotesModal() {
    var items = sharedNotes.items || [], ro = isViewerRole();
    var gridHtml = items.length
      ? '<div class="vo-sn-grid">' + items.map(function (it) {
          var pal = NOTE_COLORS.filter(function (p) { return p.id === it.color; })[0] || NOTE_COLORS[0];
          return '<div class="vo-sn-card" style="background:' + pal.bg + ';border-color:' + pal.bd + '">' +
            '<p>' + esc(it.text) + '</p>' +
            '<div class="vo-sn-ft"><small>— ' + esc(it.by || 'ทีม QE') + ' · ' + fmtClock(it.ts) + (it.lo ? ' · 💻 เฉพาะเครื่องนี้' : '') + '</small>' +
            (ro ? '' : '<button type="button" class="vo-sn-del" data-note-del="' + esc(it.id) + '" title="ลบโน้ต">✕</button>') + '</div></div>';
        }).join('') + '</div>'
      : '<p class="vo-mut">ยังไม่มีโน้ตบนบอร์ด' + (ro ? '' : ' — พิมพ์ฝากข้อความด้านล่างเพื่อแปะขึ้นผนัง Office 3 มิติทันที!') + '</p>';
    var formHtml = ro
      ? '<p class="vo-ro-note">👁️ โหมดดูอย่างเดียว — สามารถอ่านโน้ตทีมบนบอร์ดได้ แต่ไม่สามารถแปะหรือลบโน้ตได้</p>'
      : ('<form class="vo-note-frm">' +
          '<div class="vo-sn-cols">' + NOTE_COLORS.map(function (c, i) {
            return '<label class="vo-sn-pick" style="--nc:' + c.bg + ';--nb:' + c.bd + '"><input type="radio" name="ncolor" value="' + c.id + '"' + (i === 0 ? ' checked' : '') + '><span>' + c.label + '</span></label>';
          }).join('') + '</div>' +
          '<div class="vo-sn-row"><input type="text" name="ntext" class="vo-tv-inp" maxlength="70" placeholder="📌 ฝากข้อความสั้นๆ / ขอบคุณเพื่อนร่วมทีม / นัดกินข้าว…" required><button type="submit" class="btn-p">📌 แปะขึ้นบอร์ด 3D</button></div>' +
        '</form>');
    openScreenModal('📝 บอร์ดโน้ต 3 มิติ · QE Team Sticky Notes',
      '<div class="vo-proj-screen"><div class="vo-proj-tag">' + (ro ? '👁️ โหมดดูอย่างเดียว' : '🟢 ซิงก์ข้ามเครื่องอัตโนมัติ (สูงสุด 12 ใบ)') + '</div><h4>ฝากข้อความถึงทีม QE (แสดงบนกระดานผนัง Office 3D ทันที)</h4></div>' +
      formHtml + '<div class="vo-psec"><h5>📌 โน้ตที่แปะอยู่ (' + items.length + ')</h5>' + loHtml('notes', loCount('notes')) + gridHtml + '</div>', 'notes'
    );
  }
  function openTrophyModal() {
    updateTrophyShowcase();
    var ts = trophyState;
    openScreenModal('🏆 ชั้นถ้วยรางวัล & เฉลิมฉลอง · QE Electronics',
      '<div class="vo-proj-screen"><div class="vo-proj-tag">' + (ts.zeroDelay && ts.allGreen ? '🌟 ผลงานระดับ World-Class!' : '📊 สถานะผลงานทีมแบบ Real-Time') + '</div>' +
      '<h4>ความสำเร็จของทีม QE Electronics วันนี้</h4></div>' +
      '<div class="vo-tr-grid">' +
        '<div class="vo-tr-card ' + (ts.zeroDelay ? 'won' : '') + '"><div class="vo-tr-ico">🏆</div><h5>Zero-Delay Trophy</h5>' +
          '<p>' + (!ts.hasTracker ? '⚪ ยังไม่มีข้อมูลงาน Tracker ให้ตัดสิน' : ts.zeroDelay ? '✅ ยอดเยี่ยม! ไม่มีงานเลยกำหนด (Delay = 0)' : ('🔥 มีงานเลยกำหนด ' + ts.lateCount + ' รายการ (ค้างทั้งหมด ' + ts.openCount + ')')) + '</p></div>' +
        '<div class="vo-tr-card ' + (ts.allGreen ? 'won' : '') + '"><div class="vo-tr-ico">🥇</div><h5>All-Line Green OEE</h5>' +
          '<p>' + (ts.allGreen ? '✅ ยอดเยี่ยม! ทุกไลน์ผลิต ABS ปกติ ' + ts.totalLines + '/' + ts.totalLines + ' ไลน์' : ('⚡ ไลน์สถานะปกติ ' + ts.greenLines + '/' + ts.totalLines + ' ไลน์ · มีข้อมูล %OEE ล่าสุด ' + ts.freshLines + ' ไลน์')) + '</p></div>' +
      '</div>' +
      '<div class="vo-macts"><button type="button" class="btn-p" data-vo="fireworks">🎆 จุดพลุฉลองให้ทีม</button><button type="button" class="btn-g" data-tm="open:kaizen">⭐ แถบ Kaizen ทีม</button><button type="button" class="btn-g" data-vo="photo">📸 ถ่ายรูปหมู่เก็บไว้</button></div>'
    );
  }
  function resizeImageToJpeg(file, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () {
        var sc = Math.min(1, 640 / img.width, 400 / img.height);
        var cv = D.createElement('canvas'); cv.width = Math.max(1, Math.round(img.width * sc)); cv.height = Math.max(1, Math.round(img.height * sc));
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        var du = cv.toDataURL('image/jpeg', 0.80);
        if (cv.toBlob) cv.toBlob(function (blob) { cb(blob || dataUrlToBlob(du), du); }, 'image/jpeg', 0.80);
        else cb(dataUrlToBlob(du), du);
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }
  function openDeskScreenModal(deskKey) {
    var dm = deskMeshes[deskKey]; if (!dm) return;
    var owner = dm.owner, sd = sharedDesks[deskKey] || { title: '', url: '', img: '' }, ro = isViewerRole();
    var cachedUrl = sd.img && (PHOTO_OK.test(sd.img) ? sd.img : (deskImgCache[sd.img] || ''));
    var preview = hasValidDeskImg(sd.img)
      ? (cachedUrl ? '<div class="vo-scr-prev"><img src="' + esc(cachedUrl) + '" alt="ภาพบนจอคอม"></div>' : '<div class="vo-scr-prev" data-desk-img-load="' + esc(sd.img) + '"><p class="vo-mut">กำลังโหลดรูปจาก Storage…</p></div>')
      : '<div class="vo-scr-empty">🖥️ ยังไม่มีรูปภาพบนจอคอมนี้' + (ro ? '' : ' — อัปโหลดรูปภาพหรือแนบลิงก์เอกสารด้านล่างได้เลย') + '</div>';
    var openDocBtn = sd.url ? '<a class="btn-p vo-doc-link" href="' + esc(safeUrl(sd.url)) + '" target="_blank" rel="noopener">🔗 เปิดเอกสาร: ' + esc(sd.title || 'ลิงก์เอกสาร') + '</a>' : '';
    var formHtml = ro
      ? '<p class="vo-ro-note">👁️ โหมดดูอย่างเดียว — สามารถดูภาพและเปิดลิงก์เอกสารที่แชร์ไว้ได้ แต่ไม่สามารถอัปโหลดหรือล้างจอคอมได้</p>'
      : ('<form class="vo-desk-frm" data-desk-key="' + esc(deskKey) + '">' +
          '<div class="vo-fgrp"><label>📄 ชื่อเอกสาร / หัวข้อที่แชร์</label><input type="text" name="title" maxlength="70" value="' + esc(sd.title || '') + '" placeholder="เช่น แผน Q-Patrol เดือนนี้ / รายงาน OEE AS-248"></div>' +
          '<div class="vo-fgrp"><label>🔗 ลิงก์เอกสาร (SharePoint / OneDrive / PDF / Excel)</label><input type="url" name="url" value="' + esc(sd.url || '') + '" placeholder="https://..."></div>' +
          '<div class="vo-fgrp"><label>📷 อัปโหลดรูปภาพขึ้นโชว์บนจอคอม 3 มิติ <small style="opacity:.75">(เก็บใน Storage · ลบจริงเมื่อกดล้างจอ)</small></label><input type="file" name="imgfile" accept="image/*"></div>' +
          '<div class="vo-macts">' + ((sd.img || sd.url || sd.title) ? '<button type="button" class="btn-g" data-desk-clr="' + esc(deskKey) + '">🗑️ ล้างจอ</button>' : '') + '<button type="submit" class="btn-p">💾 แชร์ขึ้นจอคอม 3D</button></div>' +
        '</form>');
    openScreenModal('🖥️ จอคอมของ ' + esc(owner.nick) + ' · แชร์รูปและเอกสาร',
      preview + (openDocBtn ? '<div class="vo-macts" style="justify-content:flex-start;margin-bottom:10px;">' + openDocBtn + '</div>' : '') + loHtml('desk:' + deskKey, sd.lo && hasDesk(sd) ? 1 : 0) + formHtml, 'desk:' + deskKey
    );
    if (isDeskImgPath(sd.img) && !cachedUrl) {
      var wantRef = sd.img;
      loadDeskImgUrl(wantRef, function (u) {
        var holder = q('#viewVOffice .vo-modal [data-desk-img-load]');
        if (!holder || holder.getAttribute('data-desk-img-load') !== wantRef) return;
        holder.innerHTML = u ? ('<img src="' + esc(u) + '" alt="ภาพบนจอคอม">') : '<p class="vo-mut">⚠️ โหลดรูปไม่สำเร็จ</p>';
      });
    }
  }
  function openRoomProjector(rm) {
    var rMtgs = mtgData.byRoom[rm.id] || [], live = mtgData.liveRooms[rm.id], inRoom = actors.filter(function (a) { return a.roomId === rm.id; });
    openScreenModal('📽️ จอโปรเจคเตอร์ · ' + esc(rm.name),
      '<div class="vo-proj-screen"><div class="vo-proj-tag">' + (live ? ('🔴 กำลังประชุมอยู่ · เหลือ ' + live.leftMin + ' นาที') : '🟢 ห้องว่างขณะนี้') + '</div><h4>' + esc(live ? live.title : rm.name) + '</h4><p>' + esc(live ? ('เวลา ' + live.time + ' · ผู้เข้าร่วม: ' + (live.attendees.join(', ') || 'ทีม QE')) : ('จำนวนประชุมจองวันนี้: ' + rMtgs.length + ' รอบ')) + '</p></div>' +
      '<div class="vo-mgrid"><div><h5>👥 อยู่ในห้อง (' + inRoom.length + ')</h5><p>' + (inRoom.length ? inRoom.map(function (x) { return esc(x.nick) + (x.hand ? ' ✋' : ''); }).join(' · ') : 'ยังไม่มีคนในห้อง') + '</p></div>' +
        '<div><h5>📅 ตารางห้องนี้วันนี้</h5>' + (rMtgs.length ? '<ul class="vo-mlist">' + rMtgs.map(function (m) { return '<li class="' + (m.isNow ? 'now' : '') + '"><span>' + esc(m.time) + '</span><b>' + esc(m.title) + '</b></li>'; }).join('') + '</ul>' : '<p class="vo-mut">ไม่มีประชุมจองวันนี้</p>') + '</div></div>' +
      '<div class="vo-macts"><button type="button" class="btn-p" data-vo="toggle-hand">' + (myPref.hand ? '✋ เอามือลง' : '✋ ยกมือในห้องประชุม') + '</button><button type="button" class="btn-g" data-vo="goto-meet">🗓️ เปิดหน้าประชุมเต็ม</button></div>'
    );
  }
  function openLineMonitor(bay) {
    tourSeen('line');
    var st = lineStatus(bay.no), ic = st.ic;
    var andonBadge = LV[st.level].ico + ' ' + (st.bd ? 'เครื่องหยุด (Breakdown)' : LV[st.level].txt);
    var why = st.reasons && st.reasons.length ? st.reasons : [], reasonHtml = why.length > 1 /* a single one is told at the top */
      ? '<div class="vo-psec"><h5>🚨 เรื่องอื่นที่ต้องดู (' + (why.length - 1) + ')</h5><ul class="vo-tlist">' + why.slice(1).map(function (r, ri) { return '<li class="' + (ri + 1 < st.redN ? 'late' : '') + '"><b>' + esc(r) + '</b></li>'; }).join('') + '</ul></div>'
      : '';
    var icHtml = ic
      ? ('<div class="vo-ic-kpis"><div><small>วันที่ล่าสุด</small><b>' + esc((ic.latest && ic.latest.date) || '-') + '</b></div><div><small>%OEE ล่าสุด</small><b>' + (ic.latest && ic.latest.oee != null ? (ic.latest.oee + '%') : '-') + '</b></div><div><small>%NG ล่าสุด</small><b>' + (ic.latest && ic.latest.pctNg != null ? (ic.latest.pctNg + '%') : '-') + '</b></div><div><small>ปัญหาค้าง</small><b style="color:' + (ic.openIssues.length ? '#dc2626' : '#16a34a') + '">' + ic.openIssues.length + ' รายการ</b></div></div>' +
        (ic.openIssues.length ? '<ul class="vo-tlist">' + ic.openIssues.slice(0, 4).map(function (it) { return '<li class="late"><b>' + esc(it.title || 'ปัญหา') + '</b><small>วันที่ ' + esc(it.date || '-') + (it.qty ? (' · NG ' + it.qty) : '') + '</small></li>'; }).join('') + '</ul>' : '<p class="vo-ok">✅ ไม่มีปัญหาค้างใน Initial Control</p>'))
      : '<p class="vo-mut">ไลน์นี้ยังไม่ได้ผูกข้อมูลในแท็บ Initial Control</p>';
    openScreenModal('🏭 หน้าจอมอนิเตอร์ไลน์ · ' + esc(bay.no),
      '<div class="vo-proj-screen vo-proj-line ' + (st.level === 'red' ? 'vo-proj-red' : st.level === 'amber' ? 'vo-proj-amb' : st.level === 'green' ? '' : 'vo-proj-none') + '"><div class="vo-proj-tag">' + andonBadge + ' · ' + esc(bay.grp || 'ABS') + '</div><h4>' + esc(bay.no + ' · ' + (bay.name || 'ABS Production Line')) + '</h4><p>Part / Model: ' + esc(bay.part || '-') + '</p>' + (why.length ? '<p class="vo-why">' + esc(why[0]) + (why.length > 1 ? ' <span>และอีก ' + (why.length - 1) + ' เรื่อง</span>' : '') + '</p>' : '') + '</div>' +
      reasonHtml + lineHours(bay.no, true) + flowHtml(bay.no) +
      '<div class="vo-psec"><h5>📊 ข้อมูล Initial Control ล่าสุด (%OEE / %NG)</h5><p class="vo-mut">' + esc(st.icNote || st.note) + '</p>' + icHtml + '</div>' +
      '<div class="vo-macts"><button type="button" class="btn-p" data-vo="goto-initctl">📈 เปิดหน้า Initial Control เต็ม</button></div>'
    );
  }

  /* ---------- Live 2D Mini-Map Radar Renderer ---------- */
  function renderMiniMap(me) {
    if (!showMiniMap) return;
    var mc = q('#viewVOffice .vo-mm-cv'); if (!mc) return;
    var c = mc.getContext('2d'), Ww = mc.width, Hh = mc.height;
    function mx(wx) { return ((wx - W_MIN_X) / (W_MAX_X - W_MIN_X)) * (Ww - 12) + 6; }
    function mz(wz) { return ((wz - W_MIN_Z) / (W_MAX_Z - W_MIN_Z)) * (Hh - 12) + 6; }
    c.clearRect(0, 0, Ww, Hh);
    c.fillStyle = 'rgba(15,23,42,0.88)'; c.fillRect(0, 0, Ww, Hh);
    /* Draw 5 color-coded zones */
    ZONES.forEach(function (z) {
      var x1 = mx(z.x1), y1 = mz(z.z1), x2 = mx(z.x2), y2 = mz(z.z2);
      c.fillStyle = z.acc + '2e'; c.fillRect(x1, y1, x2 - x1, y2 - y1);
      c.strokeStyle = z.acc + 'bb'; c.lineWidth = 1.2; c.strokeRect(x1, y1, x2 - x1, y2 - y1);
      c.font = '700 8.5px "Segoe UI",sans-serif'; c.fillStyle = '#e2e8f0'; c.textAlign = 'left'; c.textBaseline = 'top';
      var lbl = z.id === 'office' ? 'Office' : z.id === 'meeting' ? 'Co-work' : z.id === 'gemba' ? 'Gemba' : z.id === 'qc' ? 'QC' : 'พัก';
      c.fillText(lbl, x1 + 3, y1 + 2);
    });
    /* Highlight live meeting rooms in red + Gemba lines with live Andon colors */
    HALLS.forEach(function (r) {
      if (!r.room || !mtgData.liveRooms[r.room.id]) return;
      var rx = mx(r.cx - r.w / 2), ry = mz(r.cz - r.d / 2), rw = mx(r.cx + r.w / 2) - rx, rh = mz(r.cz + r.d / 2) - ry;
      c.fillStyle = 'rgba(239,68,68,0.55)'; c.fillRect(rx, ry, rw, rh);
    });
    LINES.forEach(function (bay) {
      var st = lineStatus(bay.no); if (st.level === 'green') return;
      c.fillStyle = st.level === 'red' ? '#ef4444' : st.level === 'amber' ? '#f59e0b' : '#64748b';
      c.beginPath(); c.arc(mx(bay.cx), mz(bay.cz), 2.5, 0, Math.PI * 2); c.fill();
    });
    /* Draw active GPS route on Mini-Map */
    if (me && me.path && me.path.length) {
      c.strokeStyle = '#38bdf8'; c.lineWidth = 1.8; c.setLineDash([3, 2]);
      c.beginPath(); c.moveTo(mx(me.x), mz(me.z));
      me.path.forEach(function (pt) { c.lineTo(mx(pt.x), mz(pt.z)); });
      c.stroke(); c.setLineDash([]);
    }
    /* Draw all teammates */
    actors.forEach(function (a) {
      var px = mx(a.x), py = mz(a.z);
      if (a.isMe) {
        var dir = camMode === 'orbit' ? (a.yaw || 0) : (camRig.fpYaw + Math.PI);
        c.save(); c.translate(px, py); c.rotate(-dir);
        c.fillStyle = '#38bdf8'; c.beginPath(); c.moveTo(0, 6.5); c.lineTo(-4.2, -4.5); c.lineTo(4.2, -4.5); c.closePath(); c.fill();
        c.strokeStyle = '#ffffff'; c.lineWidth = 1.2; c.stroke(); c.restore();
      } else {
        c.fillStyle = a.halo === 'dnd' ? '#ef4444' : a.online ? '#4ade80' : '#94a3b8';
        c.beginPath(); c.arc(px, py, 3.3, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#0f172a'; c.lineWidth = 1; c.stroke();
      }
    });
  }

  /* The guide stays until the avatar arrives, also when the user walks by hand */
  var guide = null, guideMesh = null, guideTxt = '', guidePts = null, guideAt = 0;
  function startGuide(x, z, opts) {
    var ln = opts && opts.lineNo, rm = opts && opts.roomId ? ROOMS.filter(function (r) { return r.id === opts.roomId; })[0] : null;
    guide = (ln || rm) ? { x: x, z: z, lineNo: ln || '', room: rm, label: ln ? '🏭 ' + ln : '🗓️ ' + rm.short, follow: true } : null; guidePts = null;
  }
  function showLineCard(no) { tourSeen('line'); ackAsk = ''; markSeen(no); selectedLineNo = no; selectedId = ''; selectedRoomId = ''; renderInspector(); toggleSide(true); }
  function openGuideCard() {
    if (!guide) return;
    if (guide.lineNo) showLineCard(guide.lineNo); else { selectedRoomId = guide.room.id; selectedId = ''; selectedLineNo = ''; renderInspector(); toggleSide(true); }
  }
  function updateGuideChip(txt) {
    if (txt === guideTxt) return; guideTxt = txt;
    var el = q('#viewVOffice .vo-guide'); if (!el) return;
    el.classList.toggle('show', !!txt); if (!txt) { el.innerHTML = ''; return; }
    if (!el.firstChild) el.innerHTML = '<span></span><button type="button" data-vo-guide="open">ดูข้อมูลเลย</button><button type="button" data-vo-guide="stop" aria-label="หยุดนำทาง" title="หยุดนำทาง">✕</button>';
    el.firstChild.textContent = txt;
  }
  function updateGpsVisual(me, tSec) {
    if (!gpsLine || !gpsBeacon) return;
    gpsLine.visible = false; /* drawn as moving arrows */
    var walking = me && ((me.path && me.path.length) || Math.hypot(me.tx - me.x, me.tz - me.z) >= 2.2);
    if (guide && me && Math.hypot(guide.x - me.x, guide.z - me.z) < 1.6) {
      if (play && play.type !== 'gemba') guide = null; /* the show keeps the camera */
      else {
      if (camMode === 'orbit') { camRig.ttx = guide.x; camRig.ttz = guide.z - (guide.lineNo ? 2.5 : 0); }
      if (!guide.quiet) openGuideCard(); guide = null; }
      walking = false;
    }
    if (!me || (!guide && !walking)) { gpsBeacon.visible = false; if (guideMesh) guideMesh.visible = false; updateGuideChip(''); return; }
    var now = performance.now(), route;
    if (me.path && me.path.length) route = me.path;
    else if (guide) { if (!guidePts || now - guideAt > 350) { guidePts = buildDoorwayPath(me.x, me.z, guide.x, guide.z); guideAt = now; } route = guidePts; }
    else route = [{ x: me.tx, z: me.tz }];
    if (!guideMesh) {
      var sh = new T.Shape(); sh.moveTo(-0.5, -0.32); sh.lineTo(0, 0.12); sh.lineTo(0.5, -0.32); sh.lineTo(0.5, 0.06); sh.lineTo(0, 0.5); sh.lineTo(-0.5, 0.06); sh.closePath();
      var sg = new T.ShapeGeometry(sh); sg.rotateX(Math.PI / 2); sg.scale(1.5, 1, 1.5);
      guideMesh = new T.InstancedMesh(sg, new T.MeshBasicMaterial({ color: '#0a2fd0', side: T.DoubleSide, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false, fog: false }), 90);
      guideMesh.frustumCulled = false; scene.add(guideMesh);
    }
    var GAP = 1.9, left = GAP * ((tSec * 1.6) % 1) + 0.7, n = 0, len = 0, ax = me.x, az = me.z, mx = new T.Matrix4();
    route.forEach(function (p) {
      var dx = p.x - ax, dz = p.z - az, L = Math.hypot(dx, dz); if (L < 0.01) return;
      for (var s = left; s < L && n < 90; s += GAP) { mx.makeRotationY(Math.atan2(dx, dz)); mx.setPosition(ax + dx * s / L, 0.4, az + dz * s / L); guideMesh.setMatrixAt(n++, mx); }
      left = (s === undefined ? left : s) - L; len += L; ax = p.x; az = p.z;
    });
    guideMesh.count = n; guideMesh.instanceMatrix.needsUpdate = true; guideMesh.visible = n > 0;
    gpsBeacon.position.set(ax, 0.42, az); gpsBeacon.scale.setScalar(1.35 + 0.3 * Math.sin(tSec * 6)); gpsBeacon.visible = true;
    updateGuideChip(guide ? '🧭 ไป ' + guide.label + ' · อีก ' + Math.max(1, Math.round(len)) + ' ม.' : '');
  }

  /* ---------- v270: missions from real work, Gemba Walk, Asakai, %OEE replay, Top-defect boss (read only) ---------- */
  var play = null, replay = null, bosses = [], bossKey = null, missions = [], miAll = false, playH = '';
  function meA() { return actors.filter(function (a) { return a.isMe; })[0] || null; }
  function bayOf(no) { return LINES.filter(function (b) { return b.no === no; })[0] || null; }
  function addDays(ymd, n) { var d = new Date(ymd + 'T12:00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function thDay(ymd, wd) { var d = new Date(ymd + 'T12:00:00'); return isFinite(d) ? d.toLocaleDateString('th-TH', wd ? { weekday: 'short', day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short' }) : ymd; }
  function icRaw() { try { var s = JSON.parse(localStorage.getItem('qe_initctl_v1') || 'null'); return s && Array.isArray(s.lines) ? s : null; } catch (e) { return null; } }
  function icLine(s, no) { var c = normLineCode(no); return s ? s.lines.filter(function (l) { return l && normLineCode(l.name || l.id) === c; })[0] || null : null; }
  function alertLines() {
    return LINES.filter(function (b) { var l = liveStatus(b.no).level; return l === 'red' || l === 'amber'; })
      .sort(function (a, b) { return (ackOf(a.no) ? 1 : 0) - (ackOf(b.no) ? 1 : 0) || (liveStatus(b.no).level === 'red' ? 1 : 0) - (liveStatus(a.no).level === 'red' ? 1 : 0); });
  }

  /* Defects of a line: 7 days up to its newest data, compared with the 7 days before. Old data gives nothing. */
  function lineDefects(s, no) {
    var L = icLine(s, no); if (!L) return null;
    var td = todayYmd(), days = (s.days && s.days[L.id]) || {}, iss = ((s.issues && s.issues[L.id]) || []).filter(function (x) { return x && x.date && x.date <= td; });
    var end = Object.keys(days).filter(function (d) { var r = days[d] || {}; return d <= td && (r.oee != null || r.out != null); }).concat(iss.map(function (x) { return x.date; })).sort().pop();
    if (!end || dayGap(end) > OEE_STALE_DAYS) return null;
    var from = addDays(end, -6), prevFrom = addDays(end, -13), by = {}, total = 0;
    iss.forEach(function (x) {
      var n = Number(x.qty) || 0, t = String(x.title || '-').replace(/\s+/g, ' ').trim(), k = t.toLowerCase(); if (n <= 0 || x.date < prevFrom) return;
      var g = by[k] = by[k] || { title: t, qty: 0, prev: 0, n: 0, done: 0 };
      if (x.date < from) { g.prev += n; return; }
      g.qty += n; total += n; g.n++;
      if (Array.isArray(x.actions) && x.actions.length ? x.actions.every(function (a) { return a.done; }) : x.done) g.done++;
    });
    var list = Object.keys(by).map(function (k) { return by[k]; }).filter(function (g) { return g.qty > 0; }).sort(function (a, b) { return b.qty - a.qty; });
    return list.length ? { list: list, total: total, from: from, end: end } : null;
  }
  function trendTxt(g) { return !g.prev ? 'ไม่พบใน 7 วันก่อนหน้า' : g.qty < g.prev ? '▼ ลดจาก ' + g.prev + ' ชิ้น' : g.qty > g.prev ? '▲ เพิ่มจาก ' + g.prev + ' ชิ้น' : 'เท่ากับ 7 วันก่อนหน้า'; }
  function defectHtml(no) {
    var d = lineDefects(icRaw(), no); if (!d) return '';
    return '<div class="vo-psec"><h5>👾 Top defect · ' + esc(thDay(d.from)) + ' – ' + esc(thDay(d.end)) + '</h5><ul class="vo-tlist">' + d.list.slice(0, 3).map(function (g) {
      return '<li><b>' + esc(g.title) + ' · NG ' + g.qty + ' ชิ้น</b><small>' + trendTxt(g) + ' · Action ปิดแล้ว ' + g.done + '/' + g.n + '</small>' + fixedBefore(g.title) + '</li>';
    }).join('') + '</ul></div>';
  }
  function openBossModal(no) {
    openScreenModal('👾 Top defect · ' + esc(no), (defectHtml(no) || '<p class="vo-mut">ไม่มีข้อมูล NG ใน 7 วันล่าสุด</p>') +
      '<p class="vo-mut">ตัวใหญ่ = NG มาก · ตัวจะเล็กลงเมื่อจำนวน NG ลดลง · ข้อมูลจาก Initial Control</p>' +
      '<div class="vo-macts"><button type="button" class="btn-p" data-vo="goto-initctl">📈 เปิด Initial Control</button></div>');
  }
  function bossSize(q) { return Math.max(0.65, Math.min(1.6, 0.55 + 0.2 * Math.log(1 + q) / Math.LN2)); }
  function computeBosses() {
    var s = icRaw(), out = [];
    if (s && !replay) LINES.forEach(function (b) { var d = lineDefects(s, b.no); if (d) out.push({ no: b.no, bay: b, g: d.list[0] }); });
    out.sort(function (a, b) { return b.g.qty - a.g.qty; }); out = out.slice(0, 3);
    var key = JSON.stringify(out.map(function (b) { return [b.no, b.bay.cx, b.bay.cz, b.g]; }));
    if (key === bossKey || !scene || !T) return; bossKey = key;
    bosses.forEach(function (b) { scene.remove(b.grp); disposeObj3D(b.grp); });
    interactables = interactables.filter(function (m) { return !(m.userData && m.userData.voKind === 'boss'); });
    bosses = out.map(function (b, i) {
      var g = new T.Group(), m = function (c, em) { return new T.MeshStandardMaterial({ color: c, emissive: em || '#000000', emissiveIntensity: em ? 0.35 : 0, roughness: 0.45, flatShading: true }); };
      var add = function (geo, mat, x, y, z, rx, rz) { var o = new T.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.x = rx || 0; o.rotation.z = rz || 0; g.add(o); return o; };
      var skin = m('#7c3aed', '#5b21b6'), dark = m('#2e1065'), eye = new T.MeshBasicMaterial({ color: '#fef08a', toneMapped: false }), pup = new T.MeshBasicMaterial({ color: '#1e1b4b' });
      var body = add(new T.IcosahedronGeometry(0.95, 1), skin, 0, 0, 0); body.castShadow = true; body.scale.y = 0.88;
      [-1, 1].forEach(function (sd) {
        add(new T.ConeGeometry(0.2, 0.75, 6), dark, sd * 0.55, 0.92, 0, 0, -sd * 0.42);
        add(new T.SphereGeometry(0.22, 10, 8), eye, sd * 0.36, 0.16, 0.8); add(new T.SphereGeometry(0.1, 8, 6), pup, sd * 0.33, 0.13, 0.99);
        add(new T.ConeGeometry(0.16, 0.5, 5), skin, sd * 1.02, -0.18, 0.1, 0, -sd * 1.9);
      });
      add(new T.BoxGeometry(0.62, 0.1, 0.1), pup, 0, -0.3, 0.86);
      [-0.18, 0.18].forEach(function (x) { add(new T.ConeGeometry(0.07, 0.17, 4), eye, x, -0.4, 0.9, Math.PI); });
      mergeStill(g, [], [], [body]);
      var sc = bossSize(b.g.qty), wrap = new T.Group(); g.scale.setScalar(sc); wrap.add(g);
      var t = b.g.title.length > 22 ? b.g.title.slice(0, 21) + '…' : b.g.title;
      var sg = makeSignSprite('👾 ' + t + ' · NG ' + b.g.qty, 'rgba(76,29,149,0.95)', '#ffffff', '#c4b5fd', 330, 60, 4.6);
      sg.position.set(0, 1.15 + sc * 2.1, 0); wrap.add(sg); addSign(sg, 30, 0.36, 1.5);
      if (b.bay.r % 2) wrap.position.set(b.bay.cx + b.bay.w / 2 + 1.75, 0, b.bay.cz - 1.5); else wrap.position.set(b.bay.cx - b.bay.w / 2 - 1.75, 0, b.bay.cz + 1.5); scene.add(wrap);
      body.userData = { voKind: 'boss', voRef: b.no }; sg.userData = { voKind: 'boss', voRef: b.no }; interactables.push(body, sg);
      return { no: b.no, g: b.g, grp: wrap, m: g, h: 0.55 + sc, ph: i * 1.7 };
    });
  }
  function stepBosses(tSec) { bosses.forEach(function (b) { b.m.position.y = b.h + (tSec ? Math.sin(tSec * 1.9 + b.ph) * 0.16 : 0); b.m.rotation.y = tSec ? Math.sin(tSec * 0.8 + b.ph) * 0.4 : 0; }); }

  /* Missions: rebuilt from the data every time, so one disappears by itself when the real work is closed */
  function buildMissions() {
    var out = [], me = meA(), now = nowMin(), td = todayYmd();
    if (me) {
      me.mtgs.filter(function (m) { return m.s >= 0 && (m.isNow || (m.s > now && m.s - now <= 60)); }).sort(function (a, b) { return a.s - b.s; }).slice(0, 2).forEach(function (m) {
        out.push({ k: 'm' + m.s + m.title, ico: '🗓️', t: m.title, p: me.roomId && me.roomId === m.roomId ? 8 : m.isNow || m.s - now <= 15 ? 0 : 5, d: (m.isNow ? 'กำลังประชุม · ' : 'อีก ' + (m.s - now) + ' นาที · ') + m.roomRaw, room: m.roomId, line: m.lineNo && bayOf(m.lineNo) ? m.lineNo : '' });
      });
      var due = me.tasks.items.filter(function (r) { return r.due && r.due <= td; });
      due.slice(0, 4).forEach(function (r, i) {
        var ln = LINES.filter(function (b) { return r.codes && r.codes[normLineCode(b.no)]; })[0], g = dayGap(r.due);
        out.push({ k: 't' + i + r.issue, p: r.late ? 2 : 4, ico: r.late ? '🔴' : '🟠', t: r.issue, d: 'งานของคุณ · ' + (r.late ? 'เลยกำหนด ' + g + ' วัน' : 'ครบวันนี้') + (ln ? ' · ' + ln.no : ''), line: ln ? ln.no : '', desk: true });
      });
      if (due.length > 4) out.push({ k: 'tmore', p: 7, ico: '📥', t: 'งานของคุณอีก ' + (due.length - 4) + ' รายการ', d: 'ครบหรือเลยกำหนดแล้ว · เปิดหน้างานของฉัน', work: true });
    }
    alertLines().forEach(function (b) {
      var st = liveStatus(b.no);
      out.push({ k: 'l' + b.no, p: ackOf(b.no) ? 6 : st.level === 'red' ? 1 : 3, ico: LV[st.level].ico, t: b.no + ' · ' + (b.name || 'ABS Line'), d: st.reasons[0].replace(/^[^\s]+\s/, '') + (st.reasons.length > 1 ? ' (+' + (st.reasons.length - 1) + ')' : '') + (ackShort(b.no) ? ' · ' + ackShort(b.no) : ''), line: b.no, isLine: true });
    });
    out.forEach(function (m, i) { m.i = i; }); /* soon meeting, red line nobody took, own late work, amber line ... */
    return out.sort(function (a, b) { return a.p - b.p || a.i - b.i; });
  }
  function renderMissions() {
    var bd = q('#viewVOffice .vo-mi-n'), box = q('#viewVOffice .vo-milist'); if (!bd || !box) return;
    missions = buildMissions();
    var n = String(missions.length), al = missions.filter(function (m) { return m.isLine; });
    if (bd.textContent !== n) { bd.textContent = n; bd.hidden = !missions.length; }
    var hasData = (taskCache._total || 0) > 0 || LINES.some(function (b) { return liveStatus(b.no).ic; });
    var h = (miAll ? missions : missions.slice(0, 5)).map(function (m) {
      return '<button type="button" class="vo-mi" data-vo-mi="' + esc(m.k) + '"><b>' + m.ico + '</b><span>' + esc(m.t) + '<small>' + esc(m.d) + '</small></span></button>';
    }).join('') + (missions.length > 5 ? '<button type="button" class="vo-mi vo-mi-all" data-vo-miall aria-expanded="' + miAll + '">' + (miAll ? 'ย่อเหลือ 5 เรื่อง' : 'ดูทั้งหมด (' + missions.length + ')') + '</button>' : '');
    if (!missions.length) h = '<p class="vo-mut">' + (hasData ? '✅ ไม่มีเรื่องค้างตอนนี้' : 'ยังไม่มีข้อมูลงานในเครื่องนี้') + '</p>';
    var gb = q('#viewVOffice [data-vo-play="gemba"] small'), gt = al.length ? 'เดินตรวจไลน์ที่เตือน ' + al.length + ' ไลน์' : 'ไม่มีไลน์ที่เตือน'; if (gb && gb.textContent !== gt) gb.textContent = gt;
    if (box._h === h) return; box._h = h;
    var fk = D.activeElement && box.contains(D.activeElement) ? D.activeElement.getAttribute('data-vo-mi') : ''; box.innerHTML = h;
    if (fk) { var fb = qa('.vo-mi', box).filter(function (b) { return b.getAttribute('data-vo-mi') === fk; })[0] || q('.vo-mi', box); if (fb) fb.focus(); }
  }
  function openWork() { closeOffice(false); var bW = qa('#qe105Sb .qe105-mid .qe105-it').filter(function (b) { return /งานของฉัน/.test(b.textContent || ''); })[0] || D.getElementById('tabW'); if (bW) bW.click(); }
  function goLine(no) {
    var bay = bayOf(no); if (!bay) return;
    walkMeTo(bay.sx, bay.sz, { status: 'gemba', lineNo: no, roomId: '' });
    if (guide) { toggleSide(false); if (camMode === 'orbit') camRig.tdist = 24; }
    else { lookAt3D(bay.cx, bay.cz, 18); showLineCard(no); } /* no own avatar: the camera goes there */
  }
  function lookAt3D(x, z, dist) { if (camMode !== 'orbit') setCamMode('orbit', true); if (guide) guide.follow = false; camRig.ttx = x; camRig.ttz = z; camRig.tdist = dist; camRig.tpitch = 0.5; }
  function goMission(k) {
    var m = missions.filter(function (x) { return x.k === k; })[0]; if (!m) return;
    if (m.line) { goLine(m.line); return; }
    var rm = m.room && ROOMS.filter(function (r) { return r.id === m.room; })[0];
    if (rm) { walkMeTo(rm.cx, rm.cz + 1.4, { status: 'meeting', roomId: rm.id, lineNo: '' }); toggleSide(false); if (camMode === 'orbit') camRig.tdist = 24; return; }
    if (m.work) { openWork(); return; }
    var me = meA(); setMyStatus('office'); if (me) { selectedId = me.id; selectedRoomId = ''; selectedLineNo = ''; renderInspector(); toggleSide(true); }
  }

  /* ---------- v275: third-person zoom, camera that is not blocked, "do next" card, first-time guide ---------- */
  var cam3 = { d: 11, td: 11, seen: false, ky: 0, kp: 0.42, fly: 0, x: null, z: 0, yaw: 0, pit: 0.42, saveTm: 0 }, D3_MIN = 5.5, D3_MAX = 60;
  if (myPref.d3) cam3.d = cam3.td = myPref.d3;
  function segHits(x0, y0, z0, x1, y1, z1, b) { /* where the line avatar -> camera enters box b (0..1), or 2 */
    var t0 = 0, t1 = 1, o = [x0, y0, z0], d = [x1 - x0, y1 - y0, z1 - z0], lo = [b.x1, b.y0 || 0, b.z1], hi = [b.x2, b.h, b.z2];
    for (var i = 0; i < 3; i++) {
      if (Math.abs(d[i]) < 1e-6) { if (o[i] < lo[i] || o[i] > hi[i]) return 2; continue; }
      var a = (lo[i] - o[i]) / d[i], c = (hi[i] - o[i]) / d[i]; if (a > c) { var q0 = a; a = c; c = q0; }
      if (a > t0) t0 = a; if (c < t1) t1 = c; if (t0 > t1) return 2;
    }
    return t0;
  }
  function camHit(x, z, yaw, pitch, d) {
    var cp = Math.cos(pitch) * d, cx = x + Math.sin(yaw) * cp, cy = 1.9 + Math.sin(pitch) * d, cz = z + Math.cos(yaw) * cp, best = 2;
    for (var i = 0; i < OCC.length; i++) {
      var b = OCC[i]; if (b.g && !b.g.visible) continue; /* season off */
      if (!b.y0 && x > b.x1 && x < b.x2 && z > b.z1 && z < b.z2) continue;
      var t = segHits(x, 1.25, z, cx, cy, cz, b); if (t < best) best = t;
    }
    return best;
  }
  /* The user is the only one who turns, tilts and zooms: nothing here may change these three, not even a wall in the way
     (your own name tag shows through walls instead) */
  function stepThirdCam(me, dt, ck) {
    var quick = ck >= 1, k = Math.min(1, dt * 16), c3 = cam3;
    if (c3.x === null) { c3.x = me.x; c3.z = me.z; c3.yaw = camRig.fpYaw; c3.pit = camRig.fpPitch; c3.d = c3.td; c3.fly = 0.9; }
    else if (Math.hypot(me.x - c3.x, me.z - c3.z) > 12) { c3.x = me.x; c3.z = me.z; } /* moved to another place at once: the view goes along */
    c3.x += (me.x - c3.x) * k; c3.z += (me.z - c3.z) * k; c3.d += (c3.td - c3.d) * ck;
    c3.yaw += (camRig.fpYaw - c3.yaw) * k; c3.pit += (camRig.fpPitch - c3.pit) * k; c3.seen = true; c3.ky = camRig.fpYaw; c3.kp = camRig.fpPitch;
    var d = c3.d, cp = Math.cos(c3.pit) * d;
    _v3Tmp.set(c3.x + Math.sin(c3.yaw) * cp, Math.max(0.9, 1.9 + Math.sin(c3.pit) * d), c3.z + Math.cos(c3.yaw) * cp);
    if (c3.fly > 0) { c3.fly -= dt; var f = 1 - Math.max(0, c3.fly) / 0.9; camera.position.lerp(_v3Tmp, quick ? 1 : Math.min(1, dt * (8 + 60 * f * f))); } /* fly in from the other view */
    else camera.position.copy(_v3Tmp);
    camera.lookAt(c3.x, 1.9, c3.z);
  }
  /* One zoom for the wheel, two fingers and the + / - buttons */
  function zoomTo(dist) {
    if (dress) dress.zoom = Math.max(0.55, Math.min(1.7, dist));
    else if (camMode === 'orbit') camRig.tdist = Math.max(9, Math.min(115, dist));
    else if (camMode === 'third') {
      cam3.td = Math.max(D3_MIN, Math.min(D3_MAX, dist)); myPref.d3 = Math.round(cam3.td * 10) / 10;
      clearTimeout(cam3.saveTm); cam3.saveTm = setTimeout(savePref, 700);
    }
  }
  function zoomNow() { return dress ? dress.zoom : camMode === 'third' ? cam3.td : camRig.tdist; }

  /* "Do next": the first item of the same mission list, with one main button */
  var nxSkip = {}, tour = null, stripB = -1, stripH = -1;
  function nextMission() {
    var left = missions.filter(function (m) { return !nxSkip[m.k]; });
    if (!left.length && missions.length) { nxSkip = {}; left = missions; }
    return left[0] || null;
  }
  function putHtml(el, h) { /* rewrite only on change and keep the keyboard focus */
    if (el._h === h) return; el._h = h;
    var f = D.activeElement && el.contains(D.activeElement) ? (D.activeElement.getAttribute('data-vo-nx') || D.activeElement.getAttribute('data-vo-tour')) : '';
    el.innerHTML = h;
    if (f) { var b = q('[data-vo-nx="' + f + '"],[data-vo-tour="' + f + '"]', el) || q('button', el); if (b) b.focus(); }
  }
  function atMission(m) { return !!(m && m.line && nearTarget && nearTarget.kind === 'line' && nearTarget.ref.no === m.line); }
  function renderNext() {
    var el = q('#viewVOffice .vo-next'); if (!el) return;
    var m = nextMission(), hide = !m || !!tour || !!play || !!guide, auto = showSide && small(), fold = auto ? !nxPeek : !!myPref.nxFold;
    el.classList.toggle('show', !hide); el.classList.toggle('fold', fold); if (hide) return;
    var go = m.line ? (atMission(m) ? 'เปิดข้อมูล' : 'พาไป') : m.room ? 'พาไป' : 'เปิดงาน';
    putHtml(el, '<button type="button" class="vo-nx-hd" data-vo-nx="fold" aria-expanded="' + !fold + '" title="สิ่งที่ควรทำต่อ · ย่อ/ขยาย">👉 ' + 'สิ่งที่ควรทำต่อ' + ' <i>' + (fold ? '▸' : '▾') + '</i></button>' +
      (fold ? '' : '<p><b>' + m.ico + '</b><span>' + esc(m.t) + '<small>' + esc(m.d) + '</small></span></p>' +
      '<div class="vo-nx-bt"><button type="button" class="pri" data-vo-nx="go">' + go + '</button>' + (missions.length > 1 ? '<button type="button" data-vo-nx="skip">เรื่องอื่น</button>' : '') + '</div>'));
  }
  function onNext(k) {
    var m = nextMission();
    if (k === 'fold' && showSide && small()) nxPeek = !nxPeek;
    else if (k === 'fold') { myPref.nxFold = myPref.nxFold ? 0 : 1; savePref(); }
    else if (k === 'skip' && m) nxSkip[m.k] = 1;
    else if (k === 'go' && m) { if (atMission(m)) showLineCard(m.line); else goMission(m.k); }
    renderNext();
  }

  /* First-time guide by QE Navi: walk, open a line, find today's missions. Can be skipped, never comes back by itself */
  function isTouch() { try { return W.matchMedia('(pointer:coarse)').matches; } catch (e) { return false; } }
  function startTour() {
    var me = meA(); endPlay(true); toggleSide(false); closeScreenModal(); guide = null;
    tour = { step: me ? 1 : 2, x: me ? me.x : 0, z: me ? me.z : 0, line: '' };
    if (me) setCamMode('third'); /* start behind your own avatar */
    renderTour(); renderNext();
  }
  function endTour(done) {
    if (!tour) return; if (tour.tm) clearTimeout(tour.tm); tour = null; myPref.tour = 1; savePref(); renderTour(); renderNext();
    if (done) showZoneBanner('🎉 พร้อมใช้งานแล้ว');
  }
  function tourLine() {
    var me = meA(), a = alertLines()[0]; if (a) return a.no;
    return LINES.slice().sort(function (p, r) { return me ? Math.hypot(p.cx - me.x, p.cz - me.z) - Math.hypot(r.cx - me.x, r.cz - me.z) : 0; })[0].no;
  }
  function tourSeen(what) {
    if (!tour) return;
    if (what === 'walk' && tour.step === 1) tour.step = 2;
    else if (what === 'line' && tour.step <= 2) { tour.step = 3; if (guide) guide = null; }
    else if (what === 'mission' && tour.step === 3) { tour.step = 4; tour.tm = setTimeout(function () { endTour(false); }, 9000); }
    else return;
    renderTour();
  }
  function renderTour() {
    var vw = D.getElementById('viewVOffice'), el = q('#viewVOffice .vo-coach'); if (!el) return;
    vw.classList.toggle('vo-tour3', !!tour && tour.step === 3); el.classList.toggle('show', !!tour); if (!tour) { putHtml(el, ''); return; }
    var me = meA(), s = tour.step, t = '', d = '', b = '', touch = isTouch(), total = me ? 3 : 2, n = me ? s : s - 1;
    if (s === 1) { t = 'ลองเดินดู'; d = touch ? 'แตะที่พื้นตรงไหนก็ได้ ตัวละครจะเดินไปเอง' : 'คลิกที่พื้นตรงไหนก็ได้ ตัวละครจะเดินไปเอง'; }
    else if (s === 2) {
      var no = nearTarget && nearTarget.kind === 'line' ? nearTarget.ref.no : '';
      if (no && !(me && me._moving)) { t = 'ถึง ' + no + ' แล้ว'; d = touch ? 'แตะปุ่มสีดำด้านล่างเพื่อเปิดข้อมูลไลน์' : 'กดปุ่ม Space บนคีย์บอร์ดเพื่อเปิดข้อมูลไลน์'; }
      else if (guide) { t = 'กำลังเดินไป ' + tour.line; d = 'ลูกศรบนพื้นคือเส้นทาง รอสักครู่'; }
      else { t = 'ไปดูไลน์ผลิต'; d = 'ไฟแดงหรือส้มคือไลน์ที่ต้องช่วยกันดู'; b = '<button type="button" class="pri" data-vo-tour="go">พาไป</button>'; }
    }
    else if (s === 3) { t = 'ดูงานวันนี้'; d = 'กดปุ่ม 🎯 ภารกิจ ด้านบน งานที่ต้องทำรวมอยู่ในนั้น'; }
    else { t = 'พร้อมใช้งานแล้ว 🎉'; d = 'อยากดูวิธีใช้อีกครั้ง กด ☰ เมนู → ❓ สอนใช้'; b = '<button type="button" class="pri" data-vo-tour="end">เริ่มใช้งาน</button>'; }
    putHtml(el, '<div class="vo-co-hd"><b>🚗 QE Navi</b>' + (s < 4 ? '<em>ขั้นที่ ' + n + '/' + total + '</em>' : '') + '</div><h4>' + esc(t) + '</h4><p>' + esc(d) + '</p>' +
      '<div class="vo-nx-bt">' + b + (s < 4 ? '<button type="button" data-vo-tour="skip">ข้าม</button>' : '') + '</div>');
  }
  function onTour(k) {
    if (k === 'start') { setPop(''); startTour(); return; }
    if (k === 'skip') { endTour(false); return; }
    if (k === 'end') { endTour(true); return; }
    if (k === 'go' && tour) { tour.line = tourLine(); goLine(tour.line); if (guide) guide.quiet = true; renderTour(); }
  }
  /* A few times per second, from the frame loop */
  function stepEasy(me) {
    if (tour) {
      if (tour.step === 1 && me && Math.hypot(me.x - tour.x, me.z - tour.z) > 1.4) tourSeen('walk');
      renderTour();
    }
    renderNext(); autoBrief(me);
    var st = q('#viewVOffice .vo-andon-bar'), r = st && st.getBoundingClientRect(), y = r && r.height ? Math.round(r.bottom + 10) : 0;
    var ab = st && st.offsetHeight ? st.offsetTop + st.offsetHeight : 0; if (ab !== stripH) { stripH = ab; D.getElementById('viewVOffice').style.setProperty('--vo-ab', ab + 'px'); }
    if (y !== stripB) { stripB = y; D.body.classList.toggle('vo-strip', !!y); D.body.style.setProperty('--vo-strip', y + 'px'); } /* QE Navi speaks below the Andon strip */
  }

  /* One card for the three modes: Gemba Walk, Asakai, replay */
  function startPlay(type) {
    endPlay(true); closeScreenModal(); toggleSide(false); toggleCustom(false); if (chatOpen) toggleMiniChat(false);
    if (type === 'gemba') startGemba(); else if (type === 'asakai') startAsakai(); else if (type === 'replay') startReplay();
    syncPlayUi(); renderPlay();
    var fb = play && q('#viewVOffice .vo-play [data-vo-pl="next"], #viewVOffice .vo-play input'); if (fb && play.type !== 'gemba') setTimeout(function () { fb.focus(); }, 30);
  }
  function endPlay(silent) {
    if (!play) return; var was = play; play = null; if (was.timer) clearInterval(was.timer);
    if (replay) { replay = null; repaintLines(); computeBosses(); }
    syncPlayUi(); renderPlay(); if (silent) return;
    if (!was.tv && (was.type === 'asakai' || was.type === 'replay')) { if (camBack) backCam(); else focusZone3D('all'); }
    if (was.type === 'gemba') openGembaSummary(was);
  }
  function syncPlayUi() { var vw = D.getElementById('viewVOffice'); if (vw) { vw.classList.toggle('vo-playing', !!play); vw.classList.toggle('vo-show', !!play && play.type !== 'gemba'); } }
  function startGemba() {
    var left = alertLines(), me = meA(), x = me ? me.x : -24, z = me ? me.z : 10, list = [];
    if (!left.length) { showZoneBanner('✅ ตอนนี้ไม่มีไลน์ที่เตือน'); return; }
    while (left.length) { /* overdue lines first, then the nearest one */
      left.sort(function (a, b) { return (liveStatus(b.no).level === 'red' ? 1e4 : 0) - (liveStatus(a.no).level === 'red' ? 1e4 : 0) + Math.hypot(a.cx - x, a.cz - z) - Math.hypot(b.cx - x, b.cz - z); });
      var b = left.shift(); list.push(b.no); x = b.cx; z = b.cz;
    }
    play = { type: 'gemba', list: list, i: 0, seen: {}, at: new Date() }; goLine(list[0]);
  }
  function markSeen(no) { if (play && play.type === 'gemba' && play.list.indexOf(no) >= 0 && !play.seen[no]) { play.seen[no] = 1; renderPlay(); } }
  var GEMBA_HIST_KEY = 'ux_vo_gemba_hist';
  function loadGembaHist() {
    try {
      var arr = JSON.parse(localStorage.getItem(GEMBA_HIST_KEY) || '[]'), cutoff = Date.now() - 7 * 864e5;
      return Array.isArray(arr) ? arr.filter(function (x) { return x && x.ts && x.ts >= cutoff && Array.isArray(x.rows); }).slice(0, 14) : [];
    } catch (e) { return []; }
  }
  function saveGembaRun(p) {
    var d = p.at instanceof Date ? p.at : new Date(), n = Object.keys(p.seen || {}).length;
    var rec = {
      id: 'gw_' + Date.now(), ts: d.getTime(), ymd: todayYmd(), clock: pad(d.getHours()) + ':' + pad(d.getMinutes()),
      seenCount: n, total: p.list.length, by: currentUserNick() || 'ทีม QE',
      rows: p.list.map(function (no) {
        var st = liveStatus(no);
        return { no: no, seen: !!(p.seen && p.seen[no]), level: st.level, reasons: (st.reasons || []).slice(0, 3), ack: ackShort(no) || '' };
      })
    };
    try {
      var hist = [rec].concat(loadGembaHist()).slice(0, 14);
      localStorage.setItem(GEMBA_HIST_KEY, JSON.stringify(hist));
    } catch (e) {}
    return rec;
  }
  function gembaRecText(rec) {
    return 'Gemba Walk ' + thDay(rec.ymd, true) + ' ' + rec.clock + ' (ผู้ตรวจ: ' + (rec.by || 'ทีม QE') + ') · ดูแล้ว ' + rec.seenCount + '/' + rec.total + ' ไลน์\n' +
      (rec.rows || []).map(function (r) {
        return (r.seen ? '✅ ' : '⬜ ') + r.no + ': ' + ((r.reasons && r.reasons.length ? r.reasons.join(' / ') : 'ไม่มีเรื่องค้างแล้ว')) + (r.ack ? ' · ' + r.ack : '');
      }).join('\n');
  }
  function exportGembaPng(rec) {
    if (!rec || !Array.isArray(rec.rows)) return;
    playSfx('shutter');
    try {
      var FONT = '"Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif';
      var rows = rec.rows, Ww = 960, rowH = 68, padX = 32, topH = 166, ftH = 44;
      var Hh = topH + Math.max(1, rows.length) * (rowH + 10) + ftH + 18;
      var cv = D.createElement('canvas'); cv.width = Ww; cv.height = Hh;
      var c = cv.getContext('2d');
      /* Background */
      c.fillStyle = '#f8fafc'; c.fillRect(0, 0, Ww, Hh);
      /* Header Gradient Banner */
      var hg = c.createLinearGradient(0, 0, Ww, 108); hg.addColorStop(0, '#0f172a'); hg.addColorStop(0.55, '#1e3a8a'); hg.addColorStop(1, '#4f46e5');
      c.fillStyle = hg; c.fillRect(0, 0, Ww, 102);
      c.fillStyle = '#ffffff'; c.font = '800 26px ' + FONT; c.textAlign = 'left'; c.textBaseline = 'middle';
      c.fillText('🏭 QE Electronics · สรุปผล Gemba Walk', padX, 38);
      c.fillStyle = '#bae6fd'; c.font = '600 16px ' + FONT;
      c.fillText('วันที่ ' + thDay(rec.ymd, true) + ' เวลา ' + rec.clock + ' น.  ·  ผู้ตรวจ: ' + (rec.by || 'ทีม QE'), padX, 72);
      /* Top-right progress badge */
      c.fillStyle = 'rgba(255,255,255,0.16)'; rr2d(c, Ww - 224, 24, 192, 54, 14); c.fill();
      c.fillStyle = '#fef08a'; c.font = '800 22px ' + FONT; c.textAlign = 'center';
      c.fillText('ตรวจแล้ว ' + rec.seenCount + '/' + rec.total, Ww - 128, 51);
      /* KPI Pills Row */
      var redN = rows.filter(function (r) { return r.level === 'red'; }).length;
      var ambN = rows.filter(function (r) { return r.level === 'amber'; }).length;
      var ackN = rows.filter(function (r) { return !!r.ack; }).length;
      var kpis = [
        { bg: '#fef2f2', bd: '#fca5a5', fg: '#b91c1c', t: '🔴 เลยกำหนด ' + redN + ' ไลน์' },
        { bg: '#fffbeb', bd: '#fcd34d', fg: '#b45309', t: '🟠 เฝ้าระวัง ' + ambN + ' ไลน์' },
        { bg: '#ecfdf5', bd: '#6ee7b7', fg: '#047857', t: '✅ ตรวจครบ ' + rec.seenCount + '/' + rec.total },
        { bg: '#eef2ff', bd: '#a5b4fc', fg: '#3730a3', t: '🙋 รับเรื่องแล้ว ' + ackN + ' ไลน์' }
      ];
      var kw = (Ww - padX * 2 - 30) / 4;
      kpis.forEach(function (kp, ki) {
        var kx = padX + ki * (kw + 10);
        c.fillStyle = kp.bg; rr2d(c, kx, 114, kw, 38, 10); c.fill();
        c.strokeStyle = kp.bd; c.lineWidth = 1.5; rr2d(c, kx, 114, kw, 38, 10); c.stroke();
        c.fillStyle = kp.fg; c.font = '700 15px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(kp.t, kx + kw / 2, 133);
      });
      /* Line Rows */
      rows.forEach(function (r, ri) {
        var ry = topH + ri * (rowH + 10);
        var stripe = r.level === 'red' ? '#dc2626' : r.level === 'amber' ? '#f59e0b' : '#16a34a';
        c.fillStyle = '#ffffff'; rr2d(c, padX, ry, Ww - padX * 2, rowH, 12); c.fill();
        c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.2; rr2d(c, padX, ry, Ww - padX * 2, rowH, 12); c.stroke();
        c.fillStyle = stripe; rr2d(c, padX, ry, 8, rowH, 6); c.fill();
        c.fillStyle = '#0f172a'; c.font = '800 19px ' + FONT; c.textAlign = 'left'; c.textBaseline = 'middle';
        c.fillText((r.seen ? '✅ ' : '⬜ ') + r.no, padX + 20, ry + 24);
        var reasonTxt = (r.reasons && r.reasons.length ? r.reasons.join(' · ') : 'ไม่มีเรื่องค้างแล้ว');
        if (reasonTxt.length > 74) reasonTxt = reasonTxt.slice(0, 73) + '…';
        c.fillStyle = '#475569'; c.font = '600 14.5px ' + FONT;
        c.fillText(reasonTxt, padX + 20, ry + 48);
        if (r.ack) {
          c.fillStyle = '#eef2ff'; rr2d(c, Ww - padX - 210, ry + 16, 196, 34, 17); c.fill();
          c.strokeStyle = '#a5b4fc'; c.lineWidth = 1; rr2d(c, Ww - padX - 210, ry + 16, 196, 34, 17); c.stroke();
          c.fillStyle = '#3730a3'; c.font = '700 13.5px ' + FONT; c.textAlign = 'center';
          c.fillText(r.ack.slice(0, 24), Ww - padX - 112, ry + 33);
        }
      });
      /* Footer Watermark */
      c.fillStyle = '#64748b'; c.font = '600 13px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('Siam Aisin · QE Electronics Daily Job Tracker · Virtual Office 3D', Ww / 2, Hh - 22);
      var a = D.createElement('a');
      a.href = cv.toDataURL('image/png');
      a.download = 'QE-GembaWalk-' + String(rec.ymd || todayYmd()).replace(/-/g, '') + '-' + String(rec.clock || '0000').replace(':', '') + '.png';
      D.body.appendChild(a); a.click(); a.remove();
      say('📷 บันทึกภาพสรุป Gemba Walk (PNG) เรียบร้อยแล้ว!');
    } catch (e) { say('⚠️ ไม่สามารถสร้างภาพ PNG บนเบราว์เซอร์นี้'); }
  }
  function openGembaSummaryRec(rec, fromHist) {
    if (!rec) return;
    openScreenModal('🏭 สรุป Gemba Walk · ดูแล้ว ' + rec.seenCount + '/' + rec.total + ' ไลน์',
      '<p class="vo-mut" style="margin-bottom:8px;">📅 ' + esc(thDay(rec.ymd, true)) + ' เวลา ' + esc(rec.clock) + ' น. · ผู้ตรวจ: <b>' + esc(rec.by || 'ทีม QE') + '</b></p>' +
      '<div class="vo-psec"><ul class="vo-tlist">' + (rec.rows || []).map(function (r) {
        return '<li class="' + (r.level === 'red' ? 'late' : '') + '"><b>' + (r.seen ? '✅ ' : '⬜ ') + esc(r.no) + '</b><small>' + esc((r.reasons && r.reasons.length ? r.reasons.join(' · ') : 'ไม่มีเรื่องค้างแล้ว')) + (r.ack ? ' · ' + esc(r.ack) : '') + '</small></li>';
      }).join('') + '</ul></div>' +
      '<p class="vo-mut">💾 บันทึกประวัติไว้ในเครื่องนี้แล้ว (เก็บย้อนหลัง 7 วัน ไม่ขึ้น Cloud)</p>' +
      '<div class="vo-macts">' +
        '<button type="button" class="btn-p" data-vo-gemba-png>📷 บันทึกภาพสรุป (PNG)</button>' +
        '<button type="button" class="btn-g" data-vo-copy>📋 คัดลอกสรุป</button>' +
        '<button type="button" class="btn-g" data-vo="gemba-hist">' + (fromHist ? '◀ กลับประวัติ 7 วัน' : '📜 ประวัติ 7 วัน') + '</button>' +
      '</div>', 'gemba-sum');
    var cb = q('#viewVOffice [data-vo-copy]'); if (cb) cb._txt = gembaRecText(rec);
    var pb = q('#viewVOffice [data-vo-gemba-png]'); if (pb) pb._rec = rec;
  }
  function openGembaSummary(p) {
    var n = Object.keys(p.seen || {}).length; if (!n) return;
    var rec = saveGembaRun(p); if (n >= p.list.length) earn('gemba', '1');
    openGembaSummaryRec(rec, false);
  }
  function openGembaHistoryModal() {
    var hist = loadGembaHist();
    var body = hist.length
      ? '<div class="vo-psec"><ul class="vo-tlist">' + hist.map(function (r) {
          var redN = (r.rows || []).filter(function (x) { return x.level === 'red'; }).length;
          return '<li style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
            '<div><b>🏭 ' + esc(thDay(r.ymd, true)) + ' · ' + esc(r.clock) + ' น.</b><small>ดูแล้ว ' + r.seenCount + '/' + r.total + ' ไลน์ · 🔴 ' + redN + ' · ผู้ตรวจ: ' + esc(r.by || 'ทีม QE') + '</small></div>' +
            '<button type="button" class="btn-g" style="width:auto!important;flex:0 0 auto;padding:4px 10px!important;" data-vo-gw-open="' + esc(r.id) + '">ดู / โหลด PNG</button></li>';
        }).join('') + '</ul></div><div class="vo-macts"><button type="button" class="btn-g" data-vo="gemba-hist-clr">🗑️ ล้างประวัติในเครื่อง</button><button type="button" class="btn-p" data-vo-play="gemba">🏭 เริ่มเดิน Gemba Walk ใหม่</button></div>'
      : '<p class="vo-mut">ยังไม่มีประวัติ Gemba Walk ใน 7 วันล่าสุด — กดเริ่มเดินตรวจด้านล่าง เมื่อจบรอบระบบจะบันทึกเก็บไว้ในเครื่องนี้ให้อัตโนมัติครับ</p><div class="vo-macts"><button type="button" class="btn-p" data-vo-play="gemba">🏭 เริ่ม Gemba Walk</button></div>';
    openScreenModal('📜 ประวัติ Gemba Walk (7 วันล่าสุด · เฉพาะเครื่องนี้)', body, 'gemba-hist');
  }
  function copyText(b) {
    var ok = function () { b.textContent = '✅ คัดลอกแล้ว'; }, bad = function () { b.textContent = '⚠️ คัดลอกไม่ได้ ลองใหม่'; };
    try { navigator.clipboard.writeText(b._txt || '').then(ok, bad); } catch (e) { bad(); }
  }

  function startAsakai(tv) { play = { type: 'asakai', list: asakaiList(), i: 0, cam: camMode, tv: tv === true }; goSlide(); syncPlayUi(); renderPlay(); }
  function asakaiList() {
    var cnt = { red: 0, amber: 0, green: 0, none: 0 }, al = alertLines(), late = (taskCache._allOpen || []).filter(function (t) { return t.late; }), s = icRaw(), st = [];
    LINES.forEach(function (b) { cnt[liveStatus(b.no).level]++; });
    var mt = mtgData.allToday.slice().sort(function (a, b) { return a.s - b.s; });
    st.push({ t: '☀️ ภาพรวม ' + thDay(todayYmd(), true), zone: 'all', li: ['🔴 ไลน์เลยกำหนด ' + cnt.red + ' ไลน์', '🟠 ไลน์เฝ้าระวัง ' + cnt.amber + ' ไลน์', '🟢 ปกติ ' + cnt.green + ' ไลน์ · ⚪ ไม่มีข้อมูล %OEE ' + cnt.none + ' ไลน์', '📋 งานทีมเลยกำหนด ' + late.length + ' รายการ', '🗓️ ประชุมวันนี้ ' + mt.length + ' รายการ'] });
    al.slice(0, 8).forEach(function (b) {
      var ls = liveStatus(b.no), d = lineDefects(s, b.no);
      st.push({ t: LV[ls.level].ico + ' ' + b.no + ' · ' + (b.name || 'ABS Line'), line: b.no, li: ls.reasons.concat(d ? ['👾 Top defect: ' + d.list[0].title + ' NG ' + d.list[0].qty + ' ชิ้น (' + trendTxt(d.list[0]) + ')'] : []).concat([ackShort(b.no) || '🙋 ยังไม่มีคนรับเรื่อง']), note: [sinceTxt(ls), ls.note].filter(Boolean).join(' · ') });
    });
    if (al.length > 8) st[st.length - 1].note += ' · ยังมีอีก ' + (al.length - 8) + ' ไลน์ที่เตือน';
    if (bosses.length) st.push({ t: '👾 Top defect 7 วันล่าสุด', line: bosses[0].no, li: bosses.map(function (b) { return b.no + ' · ' + b.g.title + ' · NG ' + b.g.qty + ' ชิ้น · ' + trendTxt(b.g); }) });
    st.push({ t: '📋 งานทีมเลยกำหนด ' + late.length + ' รายการ', zone: 'office', li: late.length ? late.slice(0, 7).map(function (t) { return t.owner + ' · ' + (t.issue.length > 60 ? t.issue.slice(0, 59) + '…' : t.issue) + ' · เลย ' + dayGap(t.due) + ' วัน'; }) : [(taskCache._total || 0) ? '✅ ไม่มีงานเลยกำหนด' : 'ยังไม่มีข้อมูลงานในเครื่องนี้'], note: late.length > 7 ? 'อีก ' + (late.length - 7) + ' รายการ ดูในหน้า Tracker' : '' });
    st.push({ t: '🗓️ ประชุมวันนี้', zone: 'meeting', li: mt.length ? mt.slice(0, 7).map(function (m) { return m.time + ' · ' + m.title + ' · ' + shortLoc(m.roomRaw, 24); }) : ['ไม่มีประชุมในตาราง'], note: mt.length > 7 ? 'อีก ' + (mt.length - 7) + ' รายการ' : '' });
    return st;
  }
  function goSlide() {
    if (play.tv) return; /* at the table everyone looks at the TV: the camera stays */
    var s = play.list[play.i], b = s.line && bayOf(s.line);
    if (b) lookAt3D(b.cx, b.cz, 17); else { if (guide) guide.follow = false; focusZone3D(s.zone); }
  }
  function stepPlay(d) {
    if (!play || play.type === 'replay') return;
    var i = play.i + d; if (i < 0) return;
    if (i >= play.list.length) { endPlay(); return; }
    play.i = i; if (play.type === 'gemba') goLine(play.list[i]); else goSlide(); renderPlay();
  }

  function startReplay() {
    var s = icRaw(), set = {}, td = todayYmd(), rows = [];
    LINES.forEach(function (b) {
      var L = icLine(s, b.no), days = L && s.days && s.days[L.id]; if (!days) return; rows.push({ b: b, L: L, days: days });
      Object.keys(days).forEach(function (d) { if (/^\d{4}-\d\d-\d\d$/.test(d) && d <= td && days[d] && days[d].oee != null && days[d].oee !== '') set[d] = 1; });
    });
    var dates = Object.keys(set).sort().slice(-60);
    if (!dates.length) { showZoneBanner('⚪ ยังไม่มีข้อมูล %OEE ให้ย้อนดู'); return; }
    play = { type: 'replay', dates: dates, rows: rows, i: dates.length - 1, timer: 0 }; focusZone3D('gemba'); setReplay(dates.length - 1); computeBosses();
  }
  function setReplay(i) {
    var d = play.dates[i], map = {}, up = 0, low = []; play.i = i;
    LINES.forEach(function (b) { map[b.no] = { level: 'none', reasons: [], redN: 0, ic: null, fresh: false, note: 'ไม่มีข้อมูล %OEE วันที่ ' + d }; });
    play.rows.forEach(function (r) {
      var v = r.days[d]; if (!v || v.oee == null || v.oee === '') return;
      var o = Number(v.oee), t = r.L.tOee != null && r.L.tOee !== '' ? Number(r.L.tOee) : null, bad = t != null && o < t, out = Number(v.out) || 0, ng = v.ng != null && v.ng !== '' && out > 0 ? Number((Number(v.ng) / out * 100).toFixed(2)) : null;
      map[r.b.no] = { level: bad ? 'amber' : 'green', reasons: bad ? ['📉 %OEE ' + o + '% ต่ำกว่าเป้า ' + t + '%'] : [], redN: 0, ic: { line: r.L, latest: { date: d, oee: o, pctNg: ng }, recent: [], openIssues: [], totalIssues: 0 }, fresh: true, note: 'กำลังย้อนดูวันที่ ' + d, oee: o };
      if (bad) low.push({ no: r.b.no, o: o, t: t }); else up++;
    });
    low.sort(function (a, b) { return (a.o - a.t) - (b.o - b.t); });
    replay = { date: d, map: map, up: up, low: low }; repaintLines(); if (selectedLineNo) renderInspector();
  }
  function repaintLines() { lineMeshes.forEach(function (lm) { refreshMachineMiniScreen(lm); }); lastProxKey = ''; }
  function toggleRun() {
    if (play.timer) { clearInterval(play.timer); play.timer = 0; renderPlay(); return; }
    if (play.i >= play.dates.length - 1) setReplay(0);
    play.timer = setInterval(function () {
      if (!play || play.type !== 'replay') return;
      if (play.i >= play.dates.length - 1) { clearInterval(play.timer); play.timer = 0; } else setReplay(play.i + 1);
      renderPlay();
    }, 1000); renderPlay();
  }

  function renderPlay() {
    drawAskTv();
    var box = q('#viewVOffice .vo-play'); if (!box) return;
    if (!play) { if (playH) { playH = ''; box.innerHTML = ''; } box.classList.remove('show'); return; }
    var p = play, btn = function (k, t, c, dis) { return '<button type="button" class="' + (c || '') + '" data-vo-pl="' + k + '"' + (dis ? ' disabled' : '') + '>' + t + '</button>'; }, h, last;
    var hd = function (t) { return '<div class="vo-plhd"><h4>' + t + '</h4><button type="button" class="vo-x" data-vo-pl="end" aria-label="จบ" title="จบ (Esc)">✕</button></div>'; };
    if (p.type === 'replay') {
      if (!q('[data-vo-rp]', box)) { box.innerHTML = hd('⏪ ย้อนดู %OEE') + '<p class="vo-plday"></p><div class="vo-plbody"></div><input type="range" data-vo-rp min="0" max="' + (p.dates.length - 1) + '" aria-label="เลือกวันที่"><div class="vo-plbtn">' + btn('prev', '◀ ก่อนหน้า') + btn('run', '▶ เล่น', 'pri') + btn('next', 'ถัดไป ▶') + '</div>'; }
      var r = replay, inp = q('[data-vo-rp]', box); if (+inp.value !== p.i) inp.value = p.i; inp.setAttribute('aria-valuetext', thDay(r.date, true));
      q('.vo-plday', box).textContent = thDay(r.date, true) + ' · วันที่ ' + (p.i + 1) + '/' + p.dates.length;
      q('.vo-plbody', box).innerHTML = '<p>🟢 ถึงเป้า ' + r.up + ' · 🟠 ต่ำกว่าเป้า ' + r.low.length + ' · ⚪ ไม่มีข้อมูล ' + (LINES.length - r.up - r.low.length) + '</p>' + (r.low.length ? '<ul>' + r.low.slice(0, 3).map(function (x) { return '<li>' + esc(x.no) + ' %OEE ' + x.o + '% (เป้า ' + x.t + '%)</li>'; }).join('') + '</ul>' : '');
      q('[data-vo-pl="run"]', box).textContent = p.timer ? '⏸ หยุด' : '▶ เล่น'; q('[data-vo-pl="prev"]', box).disabled = p.i === 0; q('[data-vo-pl="next"]', box).disabled = p.i === p.dates.length - 1;
      playH = 'replay'; box.classList.add('show', 'big'); return;
    }
    last = p.i === p.list.length - 1;
    if (p.type === 'gemba') {
      var no = p.list[p.i], n = Object.keys(p.seen).length;
      h = hd('🏭 Gemba Walk') + '<p class="vo-plday">' + LV[liveStatus(no).level].ico + ' ' + esc(no) + (p.seen[no] ? ' ✅' : '') + '</p><p>จุดที่ ' + (p.i + 1) + '/' + p.list.length + ' · ดูแล้ว ' + n + ' ไลน์</p><div class="vo-plbar"><i style="width:' + Math.round(n / p.list.length * 100) + '%"></i></div>';
    } else {
      var s = p.list[p.i];
      h = hd(esc(s.t)) + '<div class="vo-plbody"><ul>' + s.li.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' + (s.note ? '<p>' + esc(s.note) + '</p>' : '') + '</div><p class="vo-plpg">☀️ Asakai · เรื่องที่ ' + (p.i + 1) + '/' + p.list.length + '</p>';
    }
    h += '<div class="vo-plbtn">' + btn('prev', '◀ ก่อนหน้า', '', p.i === 0) + btn('next', last ? (p.type === 'gemba' ? '🏁 จบ + สรุป' : '🏁 จบ') : 'ถัดไป ▶', 'pri') + '</div>';
    if (h !== playH) {
      var f = D.activeElement && box.contains(D.activeElement) ? D.activeElement.getAttribute('data-vo-pl') : ''; playH = h; box.innerHTML = h;
      if (f) { var fb = q('[data-vo-pl="' + f + '"]:not(:disabled)', box) || q('[data-vo-pl="next"]', box); if (fb) fb.focus(); }
    }
    box.classList.add('show'); box.classList.toggle('big', p.type === 'asakai');
  }
  function onPlayBtn(k) {
    if (!play) return;
    if (k === 'end') { endPlay(); return; }
    if (play.type !== 'replay') { stepPlay(k === 'next' ? 1 : -1); return; }
    if (k === 'run') { toggleRun(); return; }
    var i = play.i + (k === 'next' ? 1 : -1); if (i >= 0 && i < play.dates.length) setReplay(i); renderPlay();
  }
  function refreshWork() { computeBosses(); renderMissions(); renderPlay(); renderBrief(); }

  /* ---------- v279: team routine (read only) ----------
     Brief of the day: meetings, work due today and lines nobody took, on one screen. Opens by itself once a day.
     Team book: closed problems by defect with the way they were fixed, from Initial control and Tracker. No names are ranked. */
  var openAt = 0, openMs = 0, briefH = '', briefGo = {}, bookQ = '', bookC = null, bookCAt = 0, BRIEF_N = 5;
  function modalOpen() { return !!q('#viewVOffice .vo-modal.open'); }

  function briefData() {
    var me = meA(), td = todayYmd(), now = nowMin(), open = taskCache._allOpen || [];
    var own = function (r) { return !!me && me.tasks.items.indexOf(r) >= 0; }, n01 = function (x) { return x ? 1 : 0; };
    var mt = (mtgData.allToday || []).map(function (m) { return { m: m, me: !!me && m.attendees.indexOf(me.nick) >= 0, past: m.e >= 0 && now > m.e }; })
      .sort(function (a, b) { return n01(a.past) - n01(b.past) || a.m.s - b.m.s; });
    var due = open.filter(function (r) { return r.due === td; }).map(function (r) { return { r: r, me: own(r) }; }).sort(function (a, b) { return n01(b.me) - n01(a.me); });
    var late = open.filter(function (r) { return r.late; });
    return { mt: mt, due: due, late: late.length, lateMe: late.filter(own).length, ln: alertLines().filter(function (b) { return !ackOf(b.no); }), has: (taskCache._total || 0) > 0 };
  }
  function briefHtml(d) {
    var go = {};
    var row = function (k, ico, t, sub, act, cls) {
      var h = '<b>' + ico + '</b><span><strong>' + esc(t) + '</strong><small>' + esc(sub) + '</small></span>';
      if (!act) return '<li class="' + (cls || '') + '"><div>' + h + '</div></li>';
      go[k] = act; return '<li class="' + (cls || '') + '"><button type="button" data-vo-bf="' + k + '">' + h + '<i aria-hidden="true">›</i></button></li>';
    };
    var sec = function (t, n, rows, none, more, foot) {
      return '<section><h5>' + t + ' <em' + (n ? '' : ' class="z"') + '>' + n + '</em></h5>' + (rows.length ? '<ul>' + rows.slice(0, BRIEF_N).join('') + '</ul>' : '<p class="vo-mut">' + none + '</p>') +
        (rows.length > BRIEF_N ? '<p class="vo-mut">' + more + ' ' + (rows.length - BRIEF_N) + ' รายการ</p>' : '') + (foot || '') + '</section>';
    };
    var mt = d.mt.map(function (x, i) {
      var m = x.m, rm = m.roomId && ROOMS.filter(function (r) { return r.id === m.roomId; })[0], ln = m.lineNo && bayOf(m.lineNo);
      return row('m' + i, x.past ? '✅' : m.isNow ? '🟣' : '🗓️', m.time + ' · ' + m.title, (x.past ? 'จบแล้ว · ' : m.isNow ? 'กำลังประชุม · ' : '') + shortLoc(m.roomRaw, 26) + (x.me ? ' · คุณเข้า' : ''), x.past ? null : rm ? { room: rm } : ln ? { line: ln.no } : null, x.past ? 'past' : '');
    });
    var du = d.due.map(function (x, i) { return row('t' + i, x.me ? '🟠' : '📋', x.r.issue, x.r.owner + (x.me ? ' · งานของคุณ' : ''), x.me ? { work: 1 } : null); });
    var ln = d.ln.map(function (b, i) { var st = liveStatus(b.no), g = st.since ? dayGap(st.since) : 0; return row('l' + i, LV[st.level].ico, b.no + ' · ' + (b.name || 'ABS Line'), (g > 0 ? 'ค้างมา ' + g + ' วัน · ' : '') + st.reasons[0].replace(/^[^\s]+\s/, ''), { line: b.no }); });
    briefGo = go;
    return '<div class="vo-bf">' +
      sec('🗓️ ประชุมวันนี้', d.mt.length, mt, 'ไม่มีประชุมในตาราง', 'ยังมีอีก') +
      sec('📋 งานครบกำหนดวันนี้', d.due.length, du, d.has ? '✅ ไม่มีงานครบกำหนดวันนี้' : 'ยังไม่มีข้อมูลงานในเครื่องนี้', 'ยังมีอีก', d.late ? '<p class="vo-bf-late">🔴 เลยกำหนดแล้ว ' + d.late + ' รายการ' + (d.lateMe ? ' · ของคุณ ' + d.lateMe : '') + '</p>' : '') +
      sec('🙋 ไลน์ที่ยังไม่มีคนรับ', d.ln.length, ln, '✅ ไม่มีไลน์ที่รอคนรับ', 'ยังมีอีก') + '</div>';
  }
  function openBrief() {
    if (play) endPlay(true); toggleSide(false); setPop('');
    openScreenModal('🌅 สรุปวันนี้ · ' + esc(thDay(todayYmd(), true)), '<div class="vo-bf-wrap"></div><div class="vo-macts"><span class="vo-bf-tip">เปิดดูอีกครั้งที่ 🎯 ภารกิจ</span><button type="button" class="btn-g" data-vo-play="asakai">☀️ Asakai</button><button type="button" class="btn-p vo-bf-ok" data-vo="close-modal">เริ่มงาน</button></div>', 'brief');
    briefH = ''; renderBrief();
    if (myPref.brief !== todayYmd()) { myPref.brief = todayYmd(); savePref(); }
    var b = q('#viewVOffice .vo-bf-ok'); if (b) setTimeout(function () { b.focus({ preventScroll: true }); }, 30);
  }
  function renderBrief() { /* stays up to date while it is open */
    if (modalKind !== 'brief' || !modalOpen()) return;
    var el = q('#viewVOffice .vo-bf-wrap'), h = briefHtml(briefData()); if (!el || h === briefH) return; briefH = h;
    var f = D.activeElement && el.contains(D.activeElement) ? D.activeElement.getAttribute('data-vo-bf') : ''; el.innerHTML = h;
    if (f) { var b = q('[data-vo-bf="' + f + '"]', el) || q('#viewVOffice .vo-bf-ok'); if (b) b.focus(); }
  }
  function onBrief(k) {
    var a = briefGo[k]; if (!a) return; closeScreenModal();
    if (a.work) { openWork(); return; }
    if (a.line) { goLine(a.line); return; }
    walkMeTo(a.room.cx, a.room.cz + 1.4, { status: 'meeting', roomId: a.room.id, lineNo: '' }); toggleSide(false); if (camMode === 'orbit') camRig.tdist = 24;
  }
  /* Once a day, only just after opening the page and only when nothing else is going on */
  function autoBrief(me) {
    if (!openAt) return; var n = performance.now(); if (openAt < 0) { openMs = 0; openAt = n; }
    var t = openMs += Math.min(500, n - openAt); openAt = n; if (t < 1500) return; /* time with a moving picture: the very first pictures can take many seconds on a slow computer */
    if (myPref.brief === todayYmd() || t > 12000 || !myPref.tour || tour || play || guide || openPopId || showSide || showCustom || chatOpen || modalOpen()) { openAt = 0; return; }
    if (me && me._moving) return;
    var d = briefData(); if (!(d.mt.length + d.due.length + d.late + d.ln.length)) return; /* data may still be on its way */
    openAt = 0; openBrief();
  }

  function cleanTxt(s) { return String(s == null ? '' : s).replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim(); }
  function hasTxt(s) { return /[A-Za-z0-9ก-๙]/.test(s); } /* "-" is not a fix */
  function bookData() {
    if (bookC && performance.now() - bookCAt < 8000) return bookC;
    var s = icRaw(), by = {}, td = todayYmd();
    var grp = function (t) { var k = t.toLowerCase(); return by[k] || (by[k] = { k: k, t: t, items: [], open: 0, last: '' }); };
    var put = function (g, x) { x.hay = [g.other ? '' : g.t, x.t, x.line, x.line.replace(/-/g, ''), x.fix.map(function (f) { return f.t + ' ' + f.by; }).join(' ')].join(' ').toLowerCase(); g.items.push(x); if (x.date > g.last) g.last = x.date; };
    if (s) s.lines.forEach(function (l) {
      if (!l) return; var c = normLineCode(l.name || l.id), bay = LINES.filter(function (b) { return normLineCode(b.no) === c; })[0], no = bay ? bay.no : String(l.name || l.id || '');
      ((s.issues && s.issues[l.id]) || []).forEach(function (x) {
        var t = x && String(x.title || '').replace(/\s+/g, ' ').trim(); if (!t) return;
        var g = grp(t), ac = Array.isArray(x.actions) ? x.actions.filter(Boolean) : [];
        if (!(ac.length ? ac.every(function (a) { return a.done; }) : x.done)) { g.open++; return; }
        if (!ac.length && x.action) ac = [{ text: x.action, owner: x.owner }];
        put(g, { ic: 1, t: t, line: no, bay: !!bay, date: String(x.date || ''), qty: Number(x.qty) || 0, fix: ac.map(function (a) { return { t: cleanTxt(a.text), by: String(a.owner || '') }; }).filter(function (f) { return hasTxt(f.t); }) });
      });
    });
    var names = Object.keys(by).filter(function (k) { return k.length >= 4; }).sort(function (a, b) { return b.length - a.length; }), rest = { k: '~', t: 'งาน Tracker อื่นๆ', items: [], open: 0, last: '', other: true };
    var tr = []; try { tr = typeof data !== 'undefined' && Array.isArray(data) ? data : (Array.isArray(W.data) ? W.data : []); } catch (e) {}
    tr.forEach(function (it) {
      if (!it || it.qpk || !(W.QEData && W.QEData.isDone ? W.QEData.isDone(it) : it.status === 'Done')) return;
      var t = cleanTxt(it.issue); if (!t) return;
      var low = t.toLowerCase(), k = names.filter(function (n) { return low.indexOf(n) >= 0; })[0], codes = lineCodesIn([it.issue, it.cm, it.model, it.line].join(' ')), bay = LINES.filter(function (b) { return codes[normLineCode(b.no)]; })[0], cm = cleanTxt(it.cm);
      put(k ? by[k] : rest, { t: t, line: bay ? bay.no : '', bay: !!bay, date: /^\d{4}-\d\d-\d\d/.test(it.doneDate || '') && it.doneDate.slice(0, 10) <= td ? it.doneDate.slice(0, 10) : '', qty: 0, fix: hasTxt(cm) ? [{ t: cm, by: String(it.owner || '') }] : [] });
    });
    var list = Object.keys(by).map(function (k) { return by[k]; }).filter(function (g) { return g.items.length; }).sort(function (a, b) { return b.items.length - a.items.length || String(b.last).localeCompare(a.last); });
    if (rest.items.length) list.push(rest);
    var n = 0, fx = 0; list.forEach(function (g) { g.items.sort(function (a, b) { return String(b.date).localeCompare(a.date); }); g.items.forEach(function (x) { n++; if (x.fix.length) fx++; }); });
    bookC = { list: list, n: n, fix: fx, kinds: list.filter(function (g) { return !g.other; }).length }; bookCAt = performance.now(); return bookC;
  }
  function bookListHtml() {
    var d = bookData(), w = bookQ.toLowerCase().split(/\s+/).filter(Boolean), hit = 0, MAX = 60;
    if (!d.n) return '<p class="vo-mut">ยังไม่มีปัญหาที่ปิดแล้วในเครื่องนี้ · เมื่อปิดปัญหาใน Initial control หรือ Tracker จะขึ้นที่นี่เอง</p>';
    var h = d.list.map(function (g) {
      var it = g.items.filter(function (x) { return w.every(function (t) { return x.hay.indexOf(t) >= 0; }); }); if (!it.length) return ''; hit += it.length;
      var ng = it.reduce(function (a, x) { return a + x.qty; }, 0), ls = {}; it.forEach(function (x) { if (x.line) ls[x.line] = 1; }); ls = Object.keys(ls);
      return '<details' + (w.length ? ' open' : '') + '><summary><b>' + (g.other ? '📋 ' : '👾 ') + esc(g.t) + '</b><em>' + it.length + ' เรื่อง</em>' + (g.open ? '<em class="op">ยังค้าง ' + g.open + '</em>' : '') +
        '<small>' + [ls.length ? ls.slice(0, 4).join(', ') + (ls.length > 4 ? ' +' + (ls.length - 4) : '') : '', ng ? 'NG รวม ' + ng + ' ชิ้น' : ''].filter(Boolean).map(esc).join(' · ') + '</small></summary><ul>' +
        it.slice(0, MAX).map(function (x) {
          return '<li><p class="hd">' + (x.bay ? '<button type="button" data-vo-bkln="' + esc(x.line) + '" title="เดินไปที่ไลน์นี้">🏭 ' + esc(x.line) + '</button>' : x.line ? '<b>' + esc(x.line) + '</b>' : '') + '<span>' + [x.date ? (x.ic ? 'พบ ' : 'ปิด ') + thDay(x.date) + ' ' + (+x.date.slice(0, 4) + 543) : '', x.qty ? 'NG ' + x.qty + ' ชิ้น' : '', x.ic ? 'Initial control' : 'Tracker'].filter(Boolean).map(esc).join(' · ') + '</span></p>' +
            (x.ic ? '' : '<p class="is">' + esc(x.t) + '</p>') + (x.fix.length ? x.fix.map(function (f) { return '<p class="fx">🔧 ' + esc(f.t) + (f.by ? ' <small>— ' + esc(f.by) + '</small>' : '') + '</p>'; }).join('') : '<p class="fx no">ยังไม่ได้บันทึกวิธีแก้</p>') + '</li>';
        }).join('') + '</ul>' + (it.length > MAX ? '<p class="vo-mut">ยังมีอีก ' + (it.length - MAX) + ' เรื่อง พิมพ์ค้นหาเพื่อดู</p>' : '') + '</details>';
    }).join('');
    return hit ? (w.length ? '<p class="vo-mut" role="status">พบ ' + hit + ' เรื่อง</p>' : '') + h : '<p class="vo-mut" role="status">ไม่พบเรื่องที่ตรงกับ "' + esc(bookQ) + '" · ลองพิมพ์เลขไลน์ ชื่อ Defect หรือคำในวิธีแก้</p>';
  }
  function openBook(find) {
    bookC = null; bookQ = find || ''; var d = bookData(), pc = d.n ? Math.round(d.fix / d.n * 100) : 0;
    if (play) endPlay(true); toggleSide(false);
    openScreenModal('📚 สมุดทีม · ปัญหาที่ปิดแล้ว', (d.n ? '<p class="vo-bk-sum">ปิดแล้ว <b>' + d.n + '</b> เรื่อง · Defect <b>' + d.kinds + '</b> ชนิด · มีวิธีแก้บันทึกไว้ <b>' + d.fix + '/' + d.n + '</b></p><div class="vo-plbar" role="img" aria-label="มีวิธีแก้ ' + pc + '%"><i style="width:' + pc + '%"></i></div>' +
      '<input type="search" class="vo-bk-q" maxlength="60" placeholder="🔍 ค้นหา เลขไลน์ ชื่อ Defect หรือวิธีแก้" aria-label="ค้นหาในสมุดทีม">' : '') + '<div class="vo-bk-list"></div>', 'book');
    var inp = q('#viewVOffice .vo-bk-q'), el = q('#viewVOffice .vo-bk-list'); el.innerHTML = bookListHtml();
    if (!inp) return; inp.value = bookQ;
    inp.addEventListener('input', function () { bookQ = inp.value.trim(); el.innerHTML = bookListHtml(); });
    if (!isTouch()) setTimeout(function () { inp.focus({ preventScroll: true }); }, 30);
  }
  /* On the line card: this defect was closed before, here is how */
  function fixedBefore(title) {
    var k = String(title || '').toLowerCase(), g = bookData().list.filter(function (x) { return x.k === k; })[0], n = g ? g.items.filter(function (x) { return x.fix.length; }).length : 0;
    return n ? '<button type="button" class="vo-bk-btn" data-vo-book="' + esc(title) + '">📚 เคยแก้แล้ว ' + n + ' ครั้ง ดูวิธี</button>' : '';
  }

  /* Real gestures together with the floating emoji: wave, clap, fist up, sip, talk. Nothing moves when motion is off */
  var GEST = { '👋': 'wave', '👏': 'clap', '🔥': 'fist', '☕': 'sip', '💬': 'talk' }, GEST_MS = 2600;
  function waveArm(e, s, t, k) { /* the upper arm to the side, the hand beside the head */
    var d = s === 'L' ? -1 : 1, A = e['arm' + s], F = e['fore' + s]; A.rotation.set(A.rotation.x + (-0.35 - A.rotation.x) * k, 0, A.rotation.z + (d * 1.3 - A.rotation.z) * k); F.rotation.set(F.rotation.x + (-0.2 - F.rotation.x) * k, 0, F.rotation.z + (d * (1.55 + Math.sin(t) * 0.34) - F.rotation.z) * k);
  }
  function typing(e, t) { /* both hands over the keyboard, the palms down */
    var y = 1.27 - e.body.position.y, m = Math.sin(t * 12) * 0.012; reach(e, 'L', 0.13, y + m, 0.66, 0.75, -1, -0.25, 1, 1.35); reach(e, 'R', 0.13, y - m, 0.66, 0.75, -1, -0.25, 1, 1.35);
  }
  function sipping(e, s, w, k) { /* w 0 = the cup in front of the chest, 1 = at the mouth */
    reach(e, s, 0.27 - w * 0.16, 1.62 + w * 0.6, 0.38 - w * 0.09, 0.9, -1, -0.1, k); e.tip = w * 0.75 * k; e.head.rotation.x -= 0.12 * w * k;
  }
  function stepGesture(e, a, now, anim, sitting) {
    var R = e.armR, g = a.gest, t = g ? (now - g.t) / GEST_MS : 1;
    if (a.hand) { R.rotation.set(-0.12, 0, 2.86 + (anim ? Math.sin(now / 480) * 0.06 : 0)); e.foreR.rotation.set(-0.1, 0, 0.1); } /* a raised hand you can see above the head */
    if (!g || t >= 1 || t < 0 || !anim) { if (g && t >= 1) a.gest = null; return; }
    var k = Math.min(1, t * 9, (1 - t) * 7), s = (now - g.t) / 1000, S = a.hand ? 'L' : 'R', y0 = sitting ? 1.62 : 1.68; k = k * k * (3 - 2 * k);
    if (g.k === 'wave') waveArm(e, S, s * 11, k);
    else if (g.k === 'clap') { var c = 0.045 + Math.abs(Math.sin(s * 9)) * 0.12; reach(e, 'R', c, y0 + 0.05, 0.4, 1, -0.7, 0, k); reach(e, 'L', c, y0 + 0.05, 0.4, 1, -0.7, 0, k); }
    else if (g.k === 'fist') { var p = Math.abs(Math.sin(s * 5)); reach(e, S, 0.36, 2.5 + p * 0.36, 0.16, 1, -0.2, 0.3, k); if (!sitting && !a._moving) { e.body.position.y += p * 0.1 * k; } }
    else if (g.k === 'sip') sipping(e, S, Math.min(1, 0.72 + Math.sin(s * 3) * 0.3), k);
    else if (g.k === 'talk') { reach(e, 'R', 0.24 + Math.sin(s * 3.1) * 0.05, y0 + Math.sin(s * 5) * 0.09, 0.42, 0.7, -1, -0.2, k, -0.4); reach(e, 'L', 0.24 - Math.sin(s * 3.1) * 0.05, y0 - Math.sin(s * 5) * 0.09, 0.42, 0.7, -1, -0.2, k, -0.4); }
  }

  /* ---------- v280: contact people outside the office. Everything only OPENS a draft in Teams / LINE; the user presses send there ---------- */
  var TEAMS = 'https://teams.microsoft.com/l/', SITE = 'https://benzbulakorn-aisin.github.io/qe-tracker/';
  function enc(s) { return encodeURIComponent(Array.from(String(s == null ? '' : s)).filter(function (c) { return !/^[\uD800-\uDFFF]$/.test(c); }).join('')); } /* half an emoji would throw */
  function mkUrl(base, o) { return base + '?' + Object.keys(o).filter(function (k) { return o[k]; }).map(function (k) { return k + '=' + (Array.isArray(o[k]) ? o[k].map(enc).join(',') : enc(o[k])); }).join('&'); }
  function isMail(s) { return /^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(s); }
  function mailOf(a) {
    if (!a) return ''; var m = String(a.mail || '').trim(), k = norm(a.nick);
    var p = (W.QE_PEOPLE || []).filter(function (x) { return norm(x.nickname) === k || (m && [x.email].concat(x.altEmails || []).some(function (e) { return norm(e) === norm(m); })); })[0];
    return p && isMail(p.email || '') ? p.email : isMail(m) ? m : '';
  }
  /* The team that works on problems: admin and editors; the person who presses is always part of the chat */
  function teamMails() {
    var me = meA(), mine = norm(me ? mailOf(me) : '');
    return (W.QE_PEOPLE || []).filter(function (p) { return /^(admin|editor)$/.test(p.role || '') && isMail(p.email || '') && norm(p.email) !== mine; }).map(function (p) { return p.email; });
  }
  function openOut(url) { W.open(url, '_blank', 'noopener'); }
  function openTeamsChat(actor, how) {
    if (!actor) return; var mail = mailOf(actor);
    if (!mail) { openOut('https://teams.microsoft.com/'); say('เปิด MS Teams แล้ว (ยังไม่มีอีเมลของ ' + actor.nick + ' ในผังองค์กร)'); return; }
    openOut(how === 'call' ? mkUrl(TEAMS + 'call/0/0', { users: [mail] }) : how === 'video' ? mkUrl(TEAMS + 'call/0/0', { users: [mail], withVideo: 'true' }) : mkUrl(TEAMS + 'chat/0/0', { users: [mail] }));
  }
  function teamsRow(a) {
    if (a.isMe) return ''; var has = !!mailOf(a), b = function (how, t, lbl) { return '<button type="button" class="btn-g" data-vo-teams="' + esc(a.id) + '" data-how="' + how + '" aria-label="' + lbl + ' Teams กับ ' + esc(a.nick) + '">' + t + '</button>'; };
    return '<div class="vo-psec vo-tm"><h5>MS Teams</h5><div class="vo-escb">' + b('chat', '💬 แชต', 'แชต') + (has ? b('call', '📞 โทร', 'โทร') + b('video', '📹 วิดีโอ', 'วิดีโอคอล') : '') + '</div>' + (has ? '' : '<p class="vo-mut">ยังไม่มีอีเมลในผังองค์กร จึงโทรจากที่นี่ไม่ได้</p>') + '</div>';
  }
  /* A link that opens this line in the office (voffice-loader reads it). Test pages on this computer give the real address. */
  function lineLink(no) { return (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) ? SITE : location.origin + location.pathname) + '?vo=' + encodeURIComponent(no); }
  function andonTxt(no, max) {
    var b = bayOf(no), st = liveStatus(no), a = ackOf(no), d = lineDefects(icRaw(), no), g = d && d.list[0], r = st.reasons.slice(0, max), s = sinceTxt(st);
    return ['🚨 [ANDON] ' + no + (b && b.name ? ' · ' + b.name : ''), LV[st.level].ico + ' ' + LV[st.level].txt].concat(r.map(function (x) { return '• ' + x; }),
      st.reasons.length > r.length ? ['• และอีก ' + (st.reasons.length - r.length) + ' เรื่อง'] : [], g ? ['👾 Top defect: ' + g.title + ' NG ' + g.qty + ' ชิ้น'] : [],
      ['🙋 ' + (a ? a.by + ' รับเรื่องแล้ว' : 'ยังไม่มีคนรับเรื่อง')], s ? ['⏱️ ' + s] : [], ['🔗 ' + lineLink(no)]).join('\n');
  }
  /* LINE is outside the company: line number, level, who takes it and a link that needs a login. No defect names, no numbers. */
  function lineTxt(no) {
    var st = liveStatus(no), a = ackOf(no);
    return '🚨 [ANDON] ไลน์ ' + no + '\n' + LV[st.level].ico + ' ' + LV[st.level].txt + '\n🙋 ผู้รับเรื่อง: ' + (a ? a.by : 'ยังไม่มี') + '\n🔗 ' + lineLink(no);
  }
  function lineTxtShort(no) { var a = ackOf(no); return '🚨 ' + no + ' ' + LV[liveStatus(no).level].ico + ' ' + (a ? a.by + ' รับแล้ว' : 'ยังไม่มีคนรับ') + '\n' + lineLink(no); } /* every Thai letter costs 9 characters in the QR */
  function shareUrl(t) { return 'https://line.me/R/share?text=' + enc(t); }
  /* Some programs cut links near 2,000 characters: leave out the last reasons first */
  function fitUrl(make, no) { var n = liveStatus(no).reasons.length, u = make(andonTxt(no, n)); while (u.length > 1900 && n > 0) { n--; u = make(andonTxt(no, n)); } return u; }
  function isoLocal(t) { var p = function (n) { return ('0' + n).slice(-2); }, z = -t.getTimezoneOffset(), y = Math.abs(z); return t.getFullYear() + '-' + p(t.getMonth() + 1) + '-' + p(t.getDate()) + 'T' + p(t.getHours()) + ':' + p(t.getMinutes()) + ':00' + (z < 0 ? '-' : '+') + p(Math.floor(y / 60)) + ':' + p(y % 60); }
  function escUrl(k, no) {
    if (k === 'team') return fitUrl(function (t) { return mkUrl(TEAMS + 'chat/0/0', { users: teamMails(), topicName: 'Andon ' + no, message: t }); }, no);
    var t0 = Math.ceil((Date.now() + 3 * 6e4) / 3e5) * 3e5; /* next 5-minute mark, at least 3 minutes away */
    return fitUrl(function (t) { return mkUrl(TEAMS + 'meeting/new', { subject: '[Andon] ' + no + ' ประชุมด่วน', startTime: isoLocal(new Date(t0)), endTime: isoLocal(new Date(t0 + 18e5)), attendees: teamMails(), content: t }); }, no);
  }
  function escHtml(no) {
    var st = liveStatus(no); if (replay || (st.level !== 'red' && st.level !== 'amber')) return '';
    var b = function (k, t, l) { return '<button type="button" class="btn-g" data-vo-esc="' + k + '" data-no="' + esc(no) + '" title="' + l + '" aria-label="' + l + '">' + t + '</button>'; };
    return '<div class="vo-psec vo-esc"><h5>📣 แจ้งต่อ</h5><div class="vo-escb">' + (teamMails().length ? b('team', '👥 กลุ่ม Teams', 'แชตกลุ่ม Teams ทีม QE เรื่องไลน์ ' + esc(no)) + b('meet', '📅 ประชุม', 'นัดประชุม Teams ด่วนเรื่องไลน์ ' + esc(no)) : '') + b('line', '🟩 LINE', 'ส่งข้อความสั้นเข้า LINE เรื่องไลน์ ' + esc(no)) + '</div><p class="vo-mut">เปิดข้อความร่างให้ตรวจก่อน คุณเป็นคนกดส่งเอง</p></div>';
  }
  function onEscalate(k, no) {
    if (!bayOf(no)) return;
    if (k === 'line') { if (isTouch()) openOut(shareUrl(lineTxt(no))); else openLineShare(no); return; }
    openOut(escUrl(k, no)); say(k === 'team' ? 'เปิดกลุ่ม Teams แล้ว ตรวจข้อความแล้วกดส่งเอง' : 'เปิดหน้านัดประชุม Teams แล้ว ตรวจเวลาแล้วกดส่งเอง');
  }
  /* LINE on a computer cannot be opened by a link (only iOS and Android): copy the text, or scan with the phone */
  function openLineShare(no) {
    var t = lineTxt(no);
    openScreenModal('🟩 ส่งเข้า LINE · ' + esc(no), '<div class="vo-ln"><section><h5>LINE บนคอม</h5><pre class="vo-ln-t">' + esc(t) + '</pre><button type="button" class="btn-p" data-vo-copy>📋 คัดลอกข้อความ</button><p class="vo-mut">แล้ววางในกลุ่ม LINE ด้วย Ctrl+V</p></section>' +
      '<section><h5>LINE บนมือถือ</h5><canvas class="vo-qr" role="img" aria-label="QR สำหรับเปิดหน้าเลือกกลุ่มใน LINE"></canvas><p class="vo-mut">สแกนด้วยกล้องมือถือ แล้วเลือกกลุ่มที่จะส่ง</p></section></div>' +
      '<p class="vo-mut">ข้อความนี้ไม่มีชื่อ Defect และจำนวน NG เพราะ LINE อยู่นอกระบบบริษัท</p>', 'line');
    var cb = q('#viewVOffice .vo-ln [data-vo-copy]'); cb._txt = t; drawQr(q('#viewVOffice .vo-qr'), shareUrl(lineTxtShort(no)), 232);
    setTimeout(function () { cb.focus({ preventScroll: true }); }, 30);
  }

  /* QR code (ISO 18004): bytes, error correction L, versions 1-20 = up to 858 characters */
  var QR_EC = [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28], QR_BL = [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8];
  function qrMake(text) {
    var by = Array.from(new TextEncoder().encode(text)), v, raw, dataLen, i, j, k;
    var rawOf = function (x) { var r = (16 * x + 128) * x + 64; if (x > 1) { var a = Math.floor(x / 7) + 2; r -= (25 * a - 10) * a - 55; if (x > 6) r -= 36; } return r >> 3; };
    for (v = 1; v <= 20; v++) { raw = rawOf(v); dataLen = raw - QR_EC[v - 1] * QR_BL[v - 1]; if (by.length * 8 + 4 + (v < 10 ? 8 : 16) <= dataLen * 8) break; }
    if (v > 20) return null;
    /* data bits, padding */
    var bits = [], put = function (x, n) { for (var b = n - 1; b >= 0; b--) bits.push((x >> b) & 1); };
    put(4, 4); put(by.length, v < 10 ? 8 : 16); by.forEach(function (x) { put(x, 8); }); put(0, Math.min(4, dataLen * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    var cw = []; for (i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (i = 0; cw.length < dataLen; i++) cw.push(i % 2 ? 0x11 : 0xEC);
    /* Reed-Solomon over GF(256), polynomial 0x11D */
    var ec = QR_EC[v - 1], nb = QR_BL[v - 1], mul = function (x, y) { var z = 0; for (var b = 7; b >= 0; b--) { z = (z << 1) ^ ((z >> 7) * 0x11D); z ^= ((y >> b) & 1) * x; } return z; };
    var gen = []; for (i = 0; i < ec - 1; i++) gen.push(0); gen.push(1); var root = 1;
    for (i = 0; i < ec; i++) { for (j = 0; j < ec; j++) { gen[j] = mul(gen[j], root); if (j + 1 < ec) gen[j] ^= gen[j + 1]; } root = mul(root, 2); }
    var short = Math.floor(raw / nb), nShort = nb - raw % nb, blocks = [], at = 0;
    for (i = 0; i < nb; i++) {
      var d = cw.slice(at, at += short - ec + (i < nShort ? 0 : 1)), rem = gen.map(function () { return 0; });
      d.forEach(function (x) { var f = x ^ rem.shift(); rem.push(0); gen.forEach(function (g, y) { rem[y] ^= mul(g, f); }); }); blocks.push([d, rem]);
    }
    var all = []; for (j = 0; j <= short - ec; j++) blocks.forEach(function (b) { if (j < b[0].length) all.push(b[0][j]); }); for (j = 0; j < ec; j++) blocks.forEach(function (b) { all.push(b[1][j]); });
    /* fixed patterns: m = black or white, fx = not part of the data */
    var n = 17 + 4 * v, m = [], fx = []; for (i = 0; i < n; i++) { m.push(new Uint8Array(n)); fx.push(new Uint8Array(n)); }
    var set = function (x, y, b) { m[y][x] = b ? 1 : 0; fx[y][x] = 1; };
    for (i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [n - 4, 3], [3, n - 4]].forEach(function (c) { for (var y = -4; y <= 4; y++) for (var x = -4; x <= 4; x++) { var r = Math.max(Math.abs(x), Math.abs(y)), X = c[0] + x, Y = c[1] + y; if (X >= 0 && Y >= 0 && X < n && Y < n) set(X, Y, r !== 2 && r !== 4); } });
    if (v > 1) {
      var na = Math.floor(v / 7) + 2, st = Math.ceil((v * 4 + 4) / (na * 2 - 2)) * 2, al = [6]; for (k = n - 7; al.length < na; k -= st) al.splice(1, 0, k);
      al.forEach(function (cx, a) { al.forEach(function (cy, b) { if ((a === 0 && b === 0) || (a === 0 && b === na - 1) || (a === na - 1 && b === 0)) return; for (var y = -2; y <= 2; y++) for (var x = -2; x <= 2; x++) set(cx + x, cy + y, Math.max(Math.abs(x), Math.abs(y)) !== 1); }); });
    }
    if (v > 6) { var vr = v; for (i = 0; i < 12; i++) vr = (vr << 1) ^ ((vr >> 11) * 0x1F25); vr |= v << 12; for (i = 0; i < 18; i++) { var vb = (vr >> i) & 1, va = n - 11 + i % 3, vc = Math.floor(i / 3); set(va, vc, vb); set(vc, va, vb); } }
    var fmt = function (mask) {
      var f = (1 << 3) | mask, r = f; for (var b = 0; b < 10; b++) r = (r << 1) ^ ((r >> 9) * 0x537); f = ((f << 10) | r) ^ 0x5412; var g = function (b2) { return (f >> b2) & 1; };
      for (b = 0; b <= 5; b++) set(8, b, g(b)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (b = 9; b < 15; b++) set(14 - b, 8, g(b));
      for (b = 0; b < 8; b++) set(n - 1 - b, 8, g(b)); for (b = 8; b < 15; b++) set(8, n - 15 + b, g(b)); set(8, n - 8, 1);
    };
    fmt(0);
    /* data in the zigzag */
    var bi = 0; for (var right = n - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (var ve = 0; ve < n; ve++) for (j = 0; j < 2; j++) { var x = right - j, y = ((right + 1) & 2) === 0 ? n - 1 - ve : ve; if (!fx[y][x] && bi < all.length * 8) { m[y][x] = (all[bi >> 3] >> (7 - (bi & 7))) & 1; bi++; } } }
    var MASK = [function (x, y) { return (x + y) % 2; }, function (x, y) { return y % 2; }, function (x) { return x % 3; }, function (x, y) { return (x + y) % 3; }, function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2; }, function (x, y) { return x * y % 2 + x * y % 3; }, function (x, y) { return (x * y % 2 + x * y % 3) % 2; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2; }];
    var apply = function (k2) { for (var y2 = 0; y2 < n; y2++) for (var x2 = 0; x2 < n; x2++) if (!fx[y2][x2] && MASK[k2](x2, y2) === 0) m[y2][x2] ^= 1; };
    var score = function () {
      var s = 0, dark = 0, a, b;
      for (var o = 0; o < 2; o++) for (a = 0; a < n; a++) { var ln = ''; for (b = 0; b < n; b++) ln += o ? m[b][a] : m[a][b]; (ln.match(/0{5,}|1{5,}/g) || []).forEach(function (r2) { s += r2.length - 2; }); for (b = 0; b + 11 <= n; b++) { var w = ln.substr(b, 11); if (w === '10111010000' || w === '00001011101') s += 40; } }
      for (a = 0; a < n; a++) for (b = 0; b < n; b++) { dark += m[a][b]; if (a && b && m[a][b] === m[a - 1][b] && m[a][b] === m[a][b - 1] && m[a][b] === m[a - 1][b - 1]) s += 3; }
      return s + Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10;
    };
    var best = 0, bs = 1 / 0; for (k = 0; k < 8; k++) { apply(k); fmt(k); var sc = score(); if (sc < bs) { bs = sc; best = k; } apply(k); }
    apply(best); fmt(best); return m;
  }
  function drawQr(cv, text, size) {
    var m = qrMake(text); if (!cv || !m) { if (cv) cv.hidden = true; return; }
    var n = m.length + 8, u = Math.max(3, Math.round(size / n)); cv.width = cv.height = n * u; cv.style.width = cv.style.height = n * u + 'px'; /* whole pixels keep the squares sharp */
    var g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, n * u, n * u); g.fillStyle = '#000';
    m.forEach(function (r, y) { r.forEach(function (b, x) { if (b) g.fillRect((x + 4) * u, (y + 4) * u, u, u); }); });
  }

  /* ---------- v280: quick find — "/" or 🧭 ไปที่…: a line number, a nickname or a room number, Enter = the camera goes there and the card opens ---------- */
  var findI = 0, findL = [], TH_KB = {};
  '1ๅ2/3-4ภ5ถ6ุ7ึ8ค9ต0จqๆwไeำrพtะyัuีiรoนpยaฟsหdกfดgเh้j่kาlสzผxปcแvอbิnืmท'.replace(/(.)(.)/g, function (_, en, th) { TH_KB[th] = en; });
  function findIn(raw) {
    var s = raw.toLowerCase(), only = '', m;
    if ((m = /^(?:ห้อง(?:ประชุม)?|room|meeting)\s*(.*)$/.exec(s))) { only = 'room'; s = m[1]; }
    else if ((m = /^(?:ไลน์|line|as)[\s-]*(\d.*)$/.exec(s))) { only = 'line'; s = m[1]; }
    var num = /^\d+$/.test(s), out = [], add = function (p, k, id, ico, t, d, o) { if (p >= 0) out.push({ p: p, i: o || out.length, k: k, id: id, ico: ico, t: t, d: d }); }, has = function (t) { return String(t || '').toLowerCase().indexOf(s) >= 0; };
    if (!only && !num) actors.forEach(function (a) { var n = norm(a.nick); add(n === s ? 0 : n.indexOf(s) === 0 ? 1 : has(a.nick) || has(a.name) ? 3 : -1, 'who', a.id, '👤', a.nick + (a.isMe ? ' (คุณ)' : ''), currentLocShort(a)); });
    if (only !== 'room') LINES.forEach(function (b) { var c = b.no.replace(/\D/g, ''), st = lineStatus(b.no); add(s === c ? 0 : num ? (c.indexOf(s) === 0 ? 1 : c.indexOf(s) > 0 ? 3 : -1) : has(b.no) || has(b.name) ? 4 : -1, 'line', b.no, LV[st.level].ico, b.no, b.name || '', 100 + +c); });
    if (only !== 'line') ROOMS.forEach(function (r) { var c = (/(\d+)$/.exec(r.short) || [])[1] || ''; add(!s ? 2 : s === c ? 0 : num ? (c.indexOf(s) === 0 ? 2 : -1) : has(r.short) || has(r.name) || (r.id !== 'other' && s.length > 3 && r.rx.test(raw)) ? 2 : -1, 'room', r.id, '🗓️', r.short, mtgData.liveRooms[r.id] ? 'กำลังประชุม' : 'ว่าง', 1000 + +c); });
    return out.sort(function (a, b) { return a.p - b.p || a.i - b.i; });
  }
  function findRows(txt) {
    var raw = String(txt || '').trim(); if (!raw) return [];
    var r = findIn(raw), en; if (!r.length) { en = raw.replace(/./g, function (c) { return TH_KB[c] || c; }); if (en !== raw) r = findIn(en); } /* typed with the Thai keyboard still on */
    return r.slice(0, 6);
  }
  function renderFind(keep) {
    var inp = q('#viewVOffice .vo-fd-q'), ul = q('#viewVOffice .vo-fd-l'); if (!inp || !ul) return;
    if (!keep) { findL = findRows(inp.value); findI = 0; }
    ul.innerHTML = findL.map(function (r, i) { return '<li role="option" id="voFd' + i + '" data-vo-fd="' + i + '" aria-selected="' + (i === findI) + '" title="' + esc(r.t + (r.d ? ' — ' + r.d : '')) + '"><b>' + r.ico + '</b><span>' + esc(r.t) + '</span><small>' + esc(r.d) + '</small></li>'; }).join('');
    var none = !findL.length && !!inp.value.trim(), nt = q('#viewVOffice .vo-fd-n'); nt.textContent = none ? 'ไม่พบ "' + inp.value.trim() + '" ลองเลขไลน์ ชื่อเล่น หรือเลขห้อง' : ''; nt.hidden = !none;
    ul.hidden = !findL.length; inp.setAttribute('aria-expanded', String(!!findL.length)); if (findL.length) inp.setAttribute('aria-activedescendant', 'voFd' + findI); else inp.removeAttribute('aria-activedescendant');
  }
  /* Only while the office is on screen; everywhere else "/" still opens the main search, and Ctrl+K does so here too */
  function onSlash(e) {
    if (!active || dress || e.ctrlKey || e.altKey || e.metaKey || !((e.code === 'Slash' && !e.shiftKey) || (e.key === '/' && e.code !== 'Digit2'))) return; /* Slash = the same key on the Thai layout */
    var t = e.target, el = t && t.closest ? t : null; if (el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable)) return;
    if ((el && el !== D.body && !el.closest('#viewVOffice,#qe105Sb')) || modalOpen() || D.querySelector('.nv-ov')) return; /* .nv-ov = the main search is open */
    e.preventDefault(); e.stopPropagation(); if (!e.repeat) setPop('go', true);
  }
  function onFindKey(e) {
    if (e.isComposing) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (findL.length) { findI = (findI + (e.key === 'ArrowDown' ? 1 : -1) + findL.length) % findL.length; renderFind(true); } }
    else if (e.key === 'Enter') { e.preventDefault(); pickFind(findI); }
  }
  function pickFind(i) { var r = findL[i]; if (!r) return; var inp = q('#viewVOffice .vo-fd-q'); setPop(''); if (inp) inp.blur(); jumpTo(r.k, r.id); }
  /* The camera goes there, the avatar stays where it is */
  function jumpTo(k, id) {
    var b = k === 'line' ? bayOf(id) : null, r = k === 'room' ? ROOMS.filter(function (x) { return x.id === id; })[0] : null, a = k === 'who' ? actors.filter(function (x) { return x.id === id; })[0] : null;
    if (b) { lookAt3D(b.cx, b.cz, 18); showLineCard(b.no); }
    else if (r) { lookAt3D(r.cx, r.cz, 22); selectedRoomId = r.id; selectedId = ''; selectedLineNo = ''; renderInspector(); toggleSide(true); }
    else if (a) { lookAt3D(a.x, a.z, 16); selectedId = a.id; selectedRoomId = ''; selectedLineNo = ''; renderInspector(); toggleSide(true); }
    return !!(b || r || a);
  }
  /* from a link in Teams / LINE: …?vo=AS-219 (or the older …#vo=AS-219) */
  function openFromLink(no) { if (!active) return; closeMirror(); closeScreenModal(); var b = LINES.filter(function (x) { return x.no.toUpperCase() === no.toUpperCase(); })[0]; if (!b || !jumpTo('line', b.no)) say('ไม่พบไลน์ ' + no + ' ในแผนผัง'); }

  /* ---------- v271: "I take it" on an Andon line. One row per line (countermeasure-voack:<line>), saved at once, closes no work ----------
     This prefix is outside the ones the core loads or removes (countermeasure-presence: rows are removed after 3 days). */
  var ACK_PFX = 'countermeasure-voack:', acks = {}, ackVer = '', ackCycle = 0, ackBusy = '', ackAsk = '';
  function rKey(k) { return hashStr(k).toString(36); }
  /* Counts only while at least one of the accepted problems is still open. A low %OEE counts for 7 days. */
  function ackOf(no) {
    var a = acks[no], st = liveStatus(no); if (!a || a.off || !a.by || !(st.keys || []).length) return null;
    var has = {}; (a.keys || []).forEach(function (k) { has[k] = 1; });
    var old = Date.now() - a.at > 7 * 864e5, oee = rKey('oee');
    if (!st.keys.some(function (k) { return has[k] && !(old && k === oee); })) return null;
    return { by: a.by, at: a.at, mine: norm(a.by) === norm(currentUserNick()), news: st.keys.filter(function (k) { return !has[k]; }).length };
  }
  function agoTxt(ms) { var m = Math.max(0, Math.round((Date.now() - ms) / 60000)); return m < 1 ? 'เมื่อสักครู่' : m < 60 ? m + ' นาที' : m < 1440 ? Math.floor(m / 60) + ' ชม.' : Math.floor(m / 1440) + ' วัน'; }
  function ackShort(no) { var a = ackOf(no); return a ? '🙋 ' + a.by + ' รับเรื่องแล้ว' : ''; }
  function sinceTxt(st) { var g = st.since ? dayGap(st.since) : 0; return g > 0 ? 'เรื่องเก่าสุดค้างมา ' + g + ' วัน (ตั้งแต่ ' + thDay(st.since) + ')' : ''; }
  function ackHtml(no) {
    var st = liveStatus(no); if (replay || (st.level !== 'red' && st.level !== 'amber')) return '';
    var a = ackOf(no), ro = isViewerRole(), dis = ackBusy === no ? ' disabled' : '', b = function (act, t, c) { return ro ? '' : '<button type="button" class="' + c + '" data-vo-ack="' + act + '" data-no="' + esc(no) + '"' + dis + '>' + t + '</button>'; };
    var h = '<div class="vo-psec vo-ack' + (a ? ' on' : '') + '"><h5>🙋 ผู้รับเรื่อง</h5>';
    if (!a) h += '<p><b>ยังไม่มีคนรับเรื่อง</b></p>';
    else h += '<p><b>' + esc(a.by) + (a.mine ? ' (คุณ)' : '') + '</b> รับเรื่อง' + (Date.now() - a.at < 60000 ? '' : 'มาแล้ว ') + agoTxt(a.at) + '<small>' + esc(new Date(a.at).toLocaleString('th-TH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })) + '</small></p>' + (a.news ? '<p class="vo-acknew">⚠️ มีเรื่องใหม่ ' + a.news + ' เรื่องหลังจากรับ</p>' : '');
    var s = sinceTxt(st); if (s) h += '<p class="vo-mut">⏱️ ' + esc(s) + '</p>';
    h += '<div class="vo-ackbt">' + (!a ? b('take', '🙋 รับเรื่อง', 'btn-p') : a.mine ? (a.news ? b('take', '🙋 รับเรื่องใหม่ด้วย', 'btn-p') : '') + b('drop', 'ยกเลิกการรับ', 'btn-g') : b('over', ackAsk === no ? 'กดอีกครั้งเพื่อรับแทน ' + esc(a.by) : 'รับช่วงต่อ', 'btn-g')) + '</div>';
    return h + '</div>';
  }
  function afterAck() { setDuty(); renderAndonStrip(); renderMissions(); renderPlay(); renderBrief(); if (selectedLineNo) renderInspector(); }
  function say(t) { if (typeof W.toast === 'function') W.toast(t); else showZoneBanner(t); }
  async function ackGet(query) {
    var cfg = supaCfg(), tok = await supaToken(); if (!cfg || !tok) return null;
    try {
      var r = await fetch(cfg.supabaseUrl + '/rest/v1/' + encodeURIComponent(cfg.tableName) + '?select=record_key,payload,updated_at&' + query, { method: 'GET', mode: 'cors', cache: 'no-store', headers: { 'apikey': cfg.supabaseKey, 'Authorization': 'Bearer ' + tok } });
      if (!r || !r.ok) return null; var j = await r.json(); return Array.isArray(j) ? j : null;
    } catch (e) { return null; }
  }
  function ackIn(rows) {
    var ch = false;
    rows.forEach(function (r) {
      var no = String((r && r.record_key) || '').slice(ACK_PFX.length), p = r && r.payload; if (!no || !p || p.kind !== 'ack') return;
      if (String(r.updated_at || '') > ackVer) ackVer = String(r.updated_at);
      if (JSON.stringify(acks[no]) !== JSON.stringify(p)) { acks[no] = p; ch = true; }
    });
    return ch;
  }
  /* Only changed rows; everything again every 5 minutes, in case another computer's clock is behind */
  async function pollAcks() {
    var full = !ackVer || ackCycle++ % 20 === 0;
    var rows = await ackGet('record_key=like.' + encodeURIComponent(ACK_PFX + '*') + (full ? '' : '&updated_at=gt.' + encodeURIComponent(ackVer)) + '&limit=60');
    if (rows && ackIn(rows) && active) afterAck();
  }
  async function doAck(act, no) {
    if (ackBusy) return;
    if (act === 'over' && ackAsk !== no) { ackAsk = no; renderInspector(); return; }
    var was = ackOf(no), who = currentUserNick(), st = liveStatus(no); ackAsk = '';
    if (!who) { say('ต้องล็อกอินก่อนจึงจะรับเรื่องได้'); return; }
    ackBusy = no; renderInspector();
    try {
      var rows = await ackGet('record_key=eq.' + encodeURIComponent(ACK_PFX + no)); /* somebody may have taken it a moment ago */
      if (!rows) { say('⚠️ เชื่อมต่อ Cloud ไม่ได้ ยังไม่ได้บันทึก ตรวจการล็อกอินหรืออินเทอร์เน็ต'); return; }
      ackIn(rows); var cur = ackOf(no);
      if (cur && !cur.mine && (act !== 'over' || !was || norm(was.by) !== norm(cur.by))) { say('🙋 ' + cur.by + ' รับเรื่อง ' + no + ' ไปแล้ว'); return; }
      if (act === 'drop' && !cur) return;
      var p = act === 'drop' ? { kind: 'ack', no: no, off: 1, by: who, at: Date.now(), keys: [] } : { kind: 'ack', no: no, by: who, at: cur && cur.mine ? cur.at : Date.now(), keys: (st.keys || []).slice(0, 40) };
      if (!await upsertPresenceKey(ACK_PFX + no, p)) { say('⚠️ บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง'); return; }
      acks[no] = p; say(act === 'drop' ? 'ยกเลิกการรับเรื่อง ' + no + ' แล้ว' : '🙋 คุณรับเรื่อง ' + no + ' แล้ว ทีมจะเห็นชื่อคุณ'); if (act !== 'drop') earn('ack', no);
    } finally { ackBusy = ''; afterAck(); }
  }

  /* ---------- v283: what the team does together ----------
     lunch_<desk key>  one row per person, so two votes at the same moment never overwrite each other
     help_<desk key>   one row per person; ends by itself after 15 minutes
     kaizen            one row with the points of the whole team. No names, no ranking, never goes down */
  var LUNCH = [['order', '🍳', 'ตามสั่ง'], ['curry', '🍛', 'ข้าวแกง'], ['noodle', '🍜', 'ก๋วยเตี๋ยว'], ['deli', '🛵', 'เดลิเวอรี'], ['cafe', '☕', 'กาแฟ ของว่าง']];
  var HELPS = [['look', '👀', 'ช่วยดูงานด้วยกัน'], ['line', '🏭', 'ช่วยที่หน้าไลน์'], ['gauge', '📏', 'ช่วยวัดชิ้นงาน'], ['doc', '📄', 'ช่วยเรื่องเอกสาร']], HELP_MS = 15 * 60000;
  var KZ = { ack: [3, '🙋', 'รับเรื่องไลน์'], gemba: [5, '🏭', 'จบ Gemba Walk'], note: [1, '📝', 'แปะโน้ตทีม'] };
  var GIFTS = [['espresso', 40, '☕', 'เครื่องเอสเปรสโซ'], ['arcade', 100, '🕹️', 'ตู้เกมมุมพัก'], ['koi', 180, '🐟', 'บ่อปลาคาร์ป'], ['lights', 280, '✨', 'ไฟประดับสวน']];
  var CUP_MS = 10 * 60000, BELL_MS = 5 * 60000, COFFEE = { x: 43, z: 10.4 }, BELL_POS = { x: -41.7, z: -32.2 };
  var lunch = {}, helps = {}, kz = null, teamBusy = '', kzBusy = false, brewAt = 0, lastBell = 0, bellSwing = 0, tm3 = null;
  function whole(v) { v = Math.floor(+v); return v > 0 && v < 1e7 ? v : 0; }
  function cleanShop(t) { return String(t || '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 28); }
  function teamIn(n, p) { /* a row that came from the cloud */
    if (n.indexOf('lunch_') === 0) { takeLunch(n.slice(6), p); showLunch(); }
    else if (n.indexOf('help_') === 0) { takeHelp(n.slice(5), p); setHelp(); if (modalKind === 'help') redrawModal('help', openHelp); }
    else if (n === 'kaizen') takeKz(p);
  }
  function redrawModal(kind, fn) { /* only when that window is open and nobody is typing in it; the keyboard stays on the same button */
    var m = q('#viewVOffice .vo-modal'); if (!m || !m.classList.contains('open') || modalKind !== kind) return;
    var i = q('input', m); if (i && i.value) return;
    var a = D.activeElement, k = a && m.contains(a) ? a.getAttribute('data-tm') || (a === i ? '#' : '') : ''; fn();
    if (k) { var b = k === '#' ? q('input', m) : qa('[data-tm]', m).filter(function (x) { return x.getAttribute('data-tm') === k; })[0]; if (b) b.focus(); }
  }
  function teamWho(what) { /* who is writing, or '' with a message */
    var me = meA(), who = currentUserNick();
    if (isViewerRole()) { say('🔒 บัญชีดูอย่างเดียว' + what + 'ไม่ได้'); return ''; }
    if (!me || !who) { say('ต้องล็อกอินก่อน'); return ''; }
    return who;
  }

  /* lunch */
  function takeLunch(k, p) {
    var pick = String((p && p.pick) || ''); if (pick.indexOf('x:') === 0) { pick = cleanShop(pick.slice(2)); pick = pick ? 'x:' + pick : ''; } else if (!LUNCH.some(function (l) { return l[0] === pick; })) pick = '';
    lunch[k] = { day: String((p && p.day) || ''), by: String((p && p.by) || '').slice(0, 24), pick: pick, ts: +((p && p.ts)) || 0 };
  }
  function tally() { /* the choices of today: [value, icon, label, names] */
    var td = todayYmd(), out = LUNCH.map(function (l) { return [l[0], l[1], l[2], []]; });
    Object.keys(lunch).sort(function (a, b) { return lunch[a].ts - lunch[b].ts; }).forEach(function (k) {
      var v = lunch[k]; if (v.day !== td || !v.pick) return;
      var o = out.filter(function (x) { return x[0].toLowerCase() === v.pick.toLowerCase(); })[0]; if (!o) { o = [v.pick, '🏠', v.pick.slice(2), []]; out.push(o); }
      o[3].push(v.by || 'ทีม QE');
    });
    return out;
  }
  function myLunch() { var me = meA(), v = me && lunch[me.deskKey]; return v && v.day === todayYmd() ? v.pick : ''; }
  async function voteLunch(pick) {
    if (teamBusy) return; var who = teamWho('โหวต'); if (!who) return;
    var key = meA().deskKey, old = lunch[key], now = myLunch(), p = { kind: 'lunch', key: key, by: who, day: todayYmd(), pick: now && now.toLowerCase() === pick.toLowerCase() ? '' : pick, ts: Date.now() }, ok = false;
    teamBusy = 'lunch'; shareBusy++; takeLunch(key, p); showLunch();
    try { ok = await upsertPresenceKey(SHARE_PFX + 'lunch_' + key, p); } finally { teamBusy = ''; shareBusy--; }
    if (!ok) { if (old) lunch[key] = old; else delete lunch[key]; say('⚠️ ยังไม่ได้บันทึกโหวต ตรวจการล็อกอินหรืออินเทอร์เน็ต'); }
    showLunch();
  }
  function showLunch() { drawLunch(); redrawModal('lunch', openLunch); }
  function openLunch() {
    var L = tally(), all = L.reduce(function (s, o) { return s + o[3].length; }, 0), mine = myLunch().toLowerCase(), ro = isViewerRole();
    openScreenModal('🍱 วันนี้กินอะไรดี', '<p class="vo-mut">' + (all ? 'โหวตแล้ว ' + all + ' คน' : 'ยังไม่มีคนโหวต') + ' · เริ่มใหม่ทุกวัน' + (ro ? '' : ' · แตะซ้ำเพื่อยกเลิก') + '</p><ul class="vo-lu">' + L.map(function (o) {
      var on = o[0].toLowerCase() === mine;
      return '<li><button type="button" data-tm="vote:' + esc(o[0]) + '" aria-pressed="' + on + '"' + (ro ? ' disabled' : '') + ' style="--p:' + (all ? Math.round(o[3].length / all * 100) : 0) + '%"><i aria-hidden="true">' + o[1] + '</i><span><b>' + esc(o[2]) + '</b><small>' + (o[3].length ? esc(o[3].join(', ')) : 'ยังไม่มีคนเลือก') + '</small></span><em>' + (on ? '✔ ' : '') + o[3].length + '</em></button></li>';
    }).join('') + '</ul>' + (ro ? '<p class="vo-ro-note">👁️ บัญชีดูอย่างเดียวดูผลโหวตได้ แต่โหวตไม่ได้</p>' : '<form class="vo-lu-frm"><input type="text" class="vo-tv-inp" name="shop" maxlength="28" autocomplete="off" aria-label="ชื่อร้านหรือเมนูอื่น" placeholder="ร้านหรือเมนูอื่น…"><button type="submit" class="btn-p">＋ เพิ่มและโหวต</button></form>'), 'lunch');
  }
  function drawLunch() { /* the board behind the canteen counter */
    if (!tm3) return; var L = tally().filter(function (o) { return o[3].length; }).sort(function (a, b) { return b[3].length - a[3].length; }), all = L.reduce(function (s, o) { return s + o[3].length; }, 0), key = JSON.stringify([todayYmd(), L]); if (tm3.lunchKey === key) return; tm3.lunchKey = key;
    var c = tm3.board.getContext('2d'), F = '"Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif'; c.fillStyle = '#14322b'; c.fillRect(0, 0, 920, 320); c.strokeStyle = '#c08a4e'; c.lineWidth = 14; c.strokeRect(7, 7, 906, 306);
    c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillStyle = '#fef3c7'; c.font = '800 44px ' + F; c.fillText('🍱 วันนี้กินอะไรดี', 36, 54);
    c.textAlign = 'right'; c.font = '700 32px ' + F; c.fillStyle = '#a7f3d0'; c.fillText(all ? 'โหวตแล้ว ' + all + ' คน' : '', 884, 54);
    if (!all) { c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.font = '800 46px ' + F; c.fillText('ยังไม่มีคนโหวต', 460, 160); c.fillStyle = '#a7f3d0'; c.font = '700 36px ' + F; c.fillText('คลิกป้ายนี้เพื่อเลือกคนแรก', 460, 228); }
    L.slice(0, 3).forEach(function (o, i) {
      var y = 122 + i * 68; c.fillStyle = 'rgba(255,255,255,.12)'; rr2d(c, 36, y - 27, 848, 54, 12); c.fill(); c.fillStyle = i ? '#0f766e' : '#d97706'; rr2d(c, 36, y - 27, Math.max(70, 848 * o[3].length / all), 54, 12); c.fill();
      c.fillStyle = '#ffffff'; c.font = '800 34px ' + F; c.textAlign = 'left'; c.fillText(o[1] + ' ' + o[2], 54, y + 1); c.textAlign = 'right'; c.fillText(String(o[3].length), 866, y + 1);
    });
    tm3.boardTex.needsUpdate = true;
  }

  /* coffee */
  function cupOn(a) { return a.cup > Date.now() && a.cup < Date.now() + CUP_MS + 60000; }
  function brew() {
    var me = meA(); if (!me) { say('ต้องล็อกอินก่อน'); return; }
    if (cupOn(me)) { showZoneBanner('☕ คุณถือกาแฟอยู่แล้ว'); return; }
    if (Math.hypot(me.x - COFFEE.x, me.z - COFFEE.z) < 2.6) { pour(); return; }
    brewAt = Date.now(); walkMeTo(COFFEE.x, COFFEE.z);
  }
  function pour() {
    brewAt = 0; myPref.cup = Date.now() + CUP_MS; savePref(); playSfx('pour'); syncWorld(false); pushMyLive(true); showZoneBanner('☕ ได้กาแฟแล้ว ถือไว้ 10 นาที');
  }
  function stepTeamMe(me) { /* called a few times a second */
    if (brewAt && Date.now() - brewAt > 45000) brewAt = 0;
    if (brewAt && !me._moving) { if (Math.hypot(me.x - COFFEE.x, me.z - COFFEE.z) < 2.6) pour(); else if (Date.now() - brewAt > 1500) brewAt = 0; }
  }
  function stepTeam(e, a, now, anim) { /* the steam of the cup and the sign of somebody who asks for a hand */
    var on = cupOn(a), h = helpOf(a.deskKey), i;
    if (on && !e.steam) {
      var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(15), 3));
      e.steam = new T.Points(g, new T.PointsMaterial({ color: '#ffffff', map: getDotTex(), size: 0.2, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false })); e.steam.frustumCulled = false; e.group.add(e.steam);
    }
    if (e.steam) {
      e.steam.visible = on && !(a._moving && anim);
      if (e.steam.visible) {
        var arm = a.look.prop === 'auto' || a.look.prop === 'none' || a.look.prop === 'mug' ? e.gripR : e.gripL, P = e.steam.geometry.attributes.position; if (!_sv) _sv = new T.Vector3();
        e.group.worldToLocal(arm.localToWorld(_sv.set(arm === e.gripR ? -0.095 : 0.095, 0.13, 0.03)));
        for (i = 0; i < 5; i++) { var f = anim ? (now / 2600 + i / 5) % 1 : i / 5; P.setXYZ(i, _sv.x + Math.sin(f * 7 + i) * 0.05, _sv.y + f * 0.5, _sv.z); } P.needsUpdate = true;
      }
    }
    if (h && !e.sos) { e.sos = makeSignSprite('🆘', '#ffffff', '#0f172a', '#dc2626', 96, 96, 0.72); e.sos.position.set(-0.8, 2.5, 0); e.body.add(e.sos); }
    if (e.sos) { e.sos.visible = !!h; if (h) e.sos.position.y = 2.5 + (anim ? Math.abs(Math.sin(now / 420)) * 0.16 : 0); }
  }

  /* the bell */
  function ringBell() {
    var who = teamWho('สั่นระฆัง'); if (!who) return;
    var left = BELL_MS - (Date.now() - Math.max(lastBell, myPref.bell || 0)); if (left > 0) { showZoneBanner('🔔 เพิ่งสั่นไป อีก ' + Math.ceil(left / 60000) + ' นาทีสั่นได้อีก'); return; }
    sendReaction('🔔'); ringFx(who);
  }
  function ringFx(who) {
    lastBell = myPref.bell = Date.now(); savePref(); bellSwing = performance.now(); if (myPref.status !== 'dnd') playSfx('bell');
    launchFirework(BELL_POS.x, 4.6, BELL_POS.z + 1);
    setTimeout(salvoInView, 300);
    showZoneBanner('🔔 ' + who + ' สั่นระฆังฉลองให้ทีม 🎉');
  }

  /* a hand, please */
  function takeHelp(k, p) { helps[k] = { by: String((p && p.by) || '').slice(0, 24), at: +((p && p.at)) || 0, m: String((p && p.m) || ''), off: !!(p && p.off) }; }
  function helpOf(k) { var h = helps[k], g = h ? Date.now() - h.at : 0; return h && !h.off && g < HELP_MS && g > -120000 ? h : null; }
  function helpTxt(h) { var x = HELPS.filter(function (o) { return o[0] === h.m; })[0] || HELPS[0]; return x[2]; }
  function setHelp() { actors.forEach(function (a) { var h = helpOf(a.deskKey); if (h) { a.statusTxt = '🆘 ' + helpTxt(h); a.statusCol = '#dc2626'; } }); }
  async function sendHelp(m) { /* m '' = no longer needed */
    if (teamBusy) return; var who = teamWho('ขอแรงช่วย'); if (!who) return;
    var key = meA().deskKey, old = helps[key], p = { kind: 'help', key: key, by: who, at: Date.now(), m: m || (old && old.m) || '', off: m ? 0 : 1 }, ok = false;
    teamBusy = 'help'; shareBusy++; try { ok = await upsertPresenceKey(SHARE_PFX + 'help_' + key, p); } finally { teamBusy = ''; shareBusy--; }
    if (!ok) { say('⚠️ ส่งไม่สำเร็จ ตรวจการล็อกอินหรืออินเทอร์เน็ต'); return; }
    takeHelp(key, p); syncWorld(false); redrawModal('help', openHelp); say(m ? '🆘 ส่งแล้ว ทีมจะเห็นภายในราว 1 นาที' : '🙏 ปิดการขอแรงแล้ว');
  }
  function openHelp() {
    var me = meA(), h = me && helpOf(me.deskKey), ro = isViewerRole(), oth = actors.filter(function (a) { return !a.isMe && helpOf(a.deskKey); });
    openScreenModal('🆘 ขอแรงเพื่อนช่วย', (oth.length ? '<ul class="vo-hp-l">' + oth.map(function (a) { var x = helpOf(a.deskKey); return '<li><span><b>' + esc(a.nick) + '</b><small>' + esc(helpTxt(x)) + ' · ' + agoTxt(x.at) + '</small></span><button type="button" class="btn-g" data-tm="go:' + esc(a.deskKey) + '">🚶 เดินไปหา</button></li>'; }).join('') + '</ul>' : '') +
      (ro ? '<p class="vo-ro-note">👁️ บัญชีดูอย่างเดียวขอแรงช่วยไม่ได้</p>' : h ? '<div class="vo-hp-on"><b>กำลังขอแรง: ' + esc(helpTxt(h)) + '</b><small>ปิดเองในอีก ' + Math.max(1, Math.ceil((h.at + HELP_MS - Date.now()) / 60000)) + ' นาที</small></div><div class="vo-macts"><button type="button" class="btn-p" data-tm="help:">✔ ได้คนช่วยแล้ว</button></div>' :
        '<p class="vo-mut">เลือก 1 ข้อเพื่อส่งทันที ทีมที่เปิด QE Tracker หน้าไหนก็เห็น ปิดเองใน 15 นาที</p><div class="vo-hp">' + HELPS.map(function (o) { return '<button type="button" data-tm="help:' + o[0] + '"><i aria-hidden="true">' + o[1] + '</i>' + o[2] + '</button>'; }).join('') + '</div>'), 'help');
  }

  /* the team bar */
  function cleanKz(p) { var by = (p && p.by) || {}; return { n: whole(p && p.n), by: { ack: whole(by.ack), gemba: whole(by.gemba), note: whole(by.note) } }; }
  function maxKz(a, b) { return { n: Math.max(a.n, b.n), by: { ack: Math.max(a.by.ack, b.by.ack), gemba: Math.max(a.by.gemba, b.by.gemba), note: Math.max(a.by.note, b.by.note) } }; }
  function gotGifts(n) { return GIFTS.filter(function (g) { return n >= g[1]; }); }
  function takeKz(p) {
    var was = kz, c = cleanKz(p); kz = was ? maxKz(was, c) : c; syncGifts(); redrawModal('kaizen', openKaizen);
    if (was && active) gotGifts(kz.n).slice(gotGifts(was.n).length).forEach(function (g) { playSfx('celebrate'); showZoneBanner(g[2] + ' ทีมปลดล็อก' + g[3] + 'แล้ว 🎉'); });
  }
  function kzBook() { var td = todayYmd(), b = myPref.kz; if (!b || typeof b !== 'object') b = {}; if (b.day !== td) b = { day: td, seen: {}, pend: b.pend }; b.seen = b.seen || {}; b.pend = cleanKz({ by: b.pend }).by; myPref.kz = b; return b; }
  /* the same thing counts once a day for one person; notes at most three */
  function earn(kind, id) {
    var me = meA(); if (!me || isViewerRole()) return; var b = kzBook(), pre = me.deskKey + '|' + kind + '|', k = pre + id;
    if (b.seen[k] || (kind === 'note' && Object.keys(b.seen).filter(function (x) { return x.indexOf(pre) === 0; }).length >= 3)) return;
    b.seen[k] = 1; b.pend[kind]++; savePref(); flushKz();
  }
  async function flushKz() { /* points wait on this computer until they are really in the cloud (optimistic PATCH + 1 retry) */
    var b = kzBook(), send = Object.assign({}, b.pend), pts = 0; Object.keys(KZ).forEach(function (k) { pts += send[k] * KZ[k][0]; });
    if (!pts || kzBusy || !canWriteLive()) return; kzBusy = true; shareBusy++; var ok = false, p, key = SHARE_PFX + 'kaizen';
    try {
      for (var attempt = 0; attempt < 2; attempt++) {
        var rows = await ackGet('record_key=eq.' + encodeURIComponent(key)); if (!rows) break;
        var curRow = rows[0] || null;
        p = cleanKz(curRow && curRow.payload); if (kz) p = maxKz(p, kz); p.n += pts; Object.keys(send).forEach(function (k) { p.by[k] += send[k]; });
        var nextPayload = { kind: 'kaizen', v: 283, ts: Date.now(), n: p.n, by: p.by };
        var prevVer = curRow && curRow.updated_at ? String(curRow.updated_at) : '';
        if (prevVer) {
          var st = await patchIfMatch(key, prevVer, nextPayload);
          if (st === 'ok') { ok = true; break; }
          if (st === 'conflict') { voWarn('flushKz:conflict', 'attempt ' + (attempt + 1)); continue; }
          break;
        }
        if (await upsertPresenceKey(key, nextPayload)) { ok = true; break; }
        break;
      }
    } finally { kzBusy = false; shareBusy--; }
    if (!ok) return; b = kzBook(); Object.keys(send).forEach(function (k) { b.pend[k] = Math.max(0, b.pend[k] - send[k]); }); savePref();
    if (!kz) kz = cleanKz({ n: p.n - pts }); if (active) showZoneBanner('⭐ ทีมได้ +' + pts + ' แต้ม Kaizen'); takeKz(p);
  }
  function openKaizen() {
    var k = kz || cleanKz(null), got = gotGifts(k.n).length, nx = GIFTS[got], from = got ? GIFTS[got - 1][1] : 0, pc = nx ? Math.round((k.n - from) / (nx[1] - from) * 100) : 100;
    openScreenModal('⭐ แถบ Kaizen ของทีม', '<div class="vo-kz"><b>' + k.n.toLocaleString() + ' <small>แต้มรวมของทีม</small></b><div class="vo-kz-bar" role="progressbar" aria-label="ความคืบหน้าไปของชิ้นต่อไป" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pc + '"><i style="width:' + pc + '%"></i></div><p>' + (nx ? 'อีก ' + (nx[1] - k.n) + ' แต้ม ได้ ' + nx[2] + ' ' + nx[3] : '🎉 ปลดล็อกครบทุกชิ้นแล้ว') + '</p></div>' +
      '<ul class="vo-kz-g">' + GIFTS.map(function (g, i) { return '<li' + (i < got ? ' class="on"' : '') + '><i aria-hidden="true">' + g[2] + '</i><b>' + g[3] + '</b><small>' + (i < got ? '✔ ปลดล็อกแล้ว' : 'ที่ ' + g[1] + ' แต้ม') + '</small></li>'; }).join('') + '</ul>' +
      '<div class="vo-psec"><h5>แต้มมาจากไหน</h5><ul class="vo-kz-w">' + Object.keys(KZ).map(function (x) { return '<li><span>' + KZ[x][1] + ' ' + KZ[x][2] + '</span><small>+' + KZ[x][0] + ' แต้ม · ทีมทำแล้ว ' + k.by[x].toLocaleString() + ' ครั้ง</small></li>'; }).join('') + '</ul><p class="vo-mut">นับรวมทั้งทีม ไม่เก็บชื่อคน แต้มไม่ลดลง</p></div>', 'kaizen');
  }

  /* one door for every button: data-tm="what:value" */
  function onTeamBtn(v) {
    var i = v.indexOf(':'), k = v.slice(0, i), x = v.slice(i + 1);
    if (k === 'vote') voteLunch(x); else if (k === 'help') sendHelp(x);
    else if (k === 'go') { var a = actors.filter(function (z) { return z.deskKey === x; })[0]; closeScreenModal(); if (a) walkMeTo(a.x + 1.6, a.z + 1.2); }
    else if (k === 'open') { setPop(''); if (x === 'lunch') openLunch(); else if (x === 'help') openHelp(); else openKaizen(); }
    else if (k === 'do') { setPop(''); closeScreenModal(); if (x === 'brew') brew(); else ringBell(); }
  }

  /* the things in the room; built after the campus was merged, so each keeps its own mesh */
  function buildTeam() {
    var g = new T.Group(), p = newPen(), bell = newPen(), cv = D.createElement('canvas'), m, s; scene.add(g); cv.width = 920; cv.height = 320;
    tm3 = { g: g, board: cv, boardTex: new T.CanvasTexture(cv), gifts: {} }; tm3.boardTex.encoding = T.sRGBEncoding; tm3.boardTex.anisotropy = 4;
    m = new T.Mesh(new T.PlaneGeometry(4.6, 1.6), new T.MeshBasicMaterial({ map: tm3.boardTex, toneMapped: false })); m.position.set(46, 3.2, 6.285); m.userData = { voKind: 'team', voRef: 'open:lunch' }; g.add(m); interactables.push(m); drawLunch();
    m = addHit(g, 0.95, 1.5, 2.1, { voKind: 'team', voRef: 'do:brew' }); m.position.x = COFFEE.x; m.position.z = 8.2; interactables.push(m);
    /* bell */
    [-0.72, 0.72].forEach(function (x) { paint(p, 'box', '#7c4a24', [x, 1.2, 0], 0, [0.14, 2.4, 0.14], 0.014); paint(p, 'box', '#5b3416', [x, 0.07, 0], 0, [0.26, 0.14, 0.8], 0.014); }); paint(p, 'box', '#7c4a24', [0, 2.42, 0], 0, [1.9, 0.16, 0.2], 0.014);
    paint(bell, tube([[0, 0.05], [-0.06, 0.19], [-0.2, 0.27], [-0.46, 0.33], [-0.62, 0.45], [-0.68, 0.47]], {}), '#f5b921', 0, 0, 1, 0.016); paint(bell, tube([[-0.5, 0.35], [-0.56, 0.4]], { lift: 0.012 }), '#b7791f'); paint(bell, 'disc', '#4a2f0b', [0, -0.67, 0], [90, 0, 0], 0.45);
    paint(bell, 'ball', '#b7791f', [0, -0.72, 0], 0, 0.11, 0.012); paint(bell, 'box', '#dc2626', [0, -0.98, 0], 0, [0.045, 0.42, 0.045]);
    m = penMesh(p, g, true); m.position.set(BELL_POS.x, 0.22, BELL_POS.z); tm3.bell = penMesh(bell, g, true); tm3.bell.position.set(BELL_POS.x, 2.56, BELL_POS.z);
    m = addHit(g, 0.95, 2.6, 1.5, { voKind: 'team', voRef: 'do:ring' }); m.position.x = BELL_POS.x; m.position.z = BELL_POS.z; interactables.push(m); addCollider(BELL_POS.x - 1, BELL_POS.x + 1, BELL_POS.z - 0.4, BELL_POS.z + 0.4);
    s = makeSignSprite('🔔 ระฆังฉลอง', 'rgba(15,23,42,0.92)', '#fde047', '#f59e0b', 240, 64, 2.9); s.position.set(BELL_POS.x, 3.35, BELL_POS.z + 0.1); g.add(s); addSign(s, 30, 0.36, 1.7); tapSign(s, 'team', 'do:ring');
    syncGifts();
  }
  var GIFT3D = {
    espresso: function (g) {
      var p = newPen(); paint(p, 'box', '#e2e8f0', [0, 0.5, 0], 0, [1.5, 0.7, 0.85], 0.016); paint(p, 'box', '#b91c1c', [0, 0.92, 0], 0, [1.56, 0.16, 0.92], 0.014); paint(p, 'box', '#334155', [0, 0.1, 0.12], 0, [1.5, 0.12, 1.05], 0.014); paint(p, 'box', '#1e293b', [0, 0.52, 0.43], 0, [1.3, 0.34, 0.02]);
      [-0.38, 0.38].forEach(function (x) { paint(p, 'can', '#94a3b8', [x, 0.42, 0.55], 0, [0.11, 0.12, 0.11], 0.01); paint(p, 'can', '#3f2410', [x, 0.41, 0.74], [90, 0, 0], [0.035, 0.3, 0.035], 0.008); paint(p, 'can', '#ffffff', [x, 0.24, 0.55], 0, [0.1, 0.14, 0.1], 0.01); });
      [-0.5, -0.25, 0, 0.25, 0.5].forEach(function (x) { paint(p, 'can', '#ffffff', [x, 1.07, 0], 0, [0.09, 0.13, 0.09], 0.01); }); paint(p, 'bead', '#fde047', [0, 0.72, 0.44], 0, 0.06);
      penMesh(p, g, true).position.set(49.3, 1.61, 8.2);
    },
    arcade: function (g) {
      var p = newPen(), m; paint(p, 'box', '#4338ca', [0, 0.55, 0], 0, [1.05, 1.1, 0.9], 0.016); paint(p, 'box', '#4338ca', [0, 1.6, -0.18], 0, [1.05, 1.1, 0.54], 0.016); paint(p, 'box', '#f472b6', [0, 2.2, -0.06], 0, [1.12, 0.26, 0.8], 0.014); paint(p, 'box', '#0b1020', [0, 1.62, 0.1], [-10, 0, 0], [0.86, 0.74, 0.03]);
      paint(p, 'box', '#1e1b4b', [0, 1.13, 0.22], [14, 0, 0], [1.05, 0.08, 0.6], 0.012); paint(p, 'can', '#e2e8f0', [-0.28, 1.25, 0.24], 0, [0.025, 0.2, 0.025]); paint(p, 'ball', '#ef4444', [-0.28, 1.37, 0.24], 0, 0.07, 0.01); [['#fde047', 0.08], ['#22c55e', 0.24], ['#38bdf8', 0.4]].forEach(function (b) { paint(p, 'can', b[0], [b[1], 1.18, 0.26], [14, 0, 0], [0.055, 0.04, 0.055], 0.008); });
      [[-0.28, 1.8, '#f472b6'], [-0.09, 1.8, '#f472b6'], [0.1, 1.8, '#38bdf8'], [0.29, 1.8, '#38bdf8'], [-0.18, 1.66, '#fde047'], [0.02, 1.66, '#fde047'], [0.2, 1.66, '#fde047'], [0, 1.4, '#4ade80']].forEach(function (b) { paint(p, 'box', b[2], [b[0], b[1], 0.125 + (b[1] - 1.62) * -0.17], [-10, 0, 0], [0.13, 0.08, 0.02]); });
      paint(p, 'box', '#fde047', [0, 0.62, 0.455], 0, [0.5, 0.36, 0.02]); m = penMesh(p, g, true); m.position.set(38.5, 0.28, 10.4); m.rotation.y = Math.PI / 2; m = addHit(g, 0.75, 2.4, 1.4, { voKind: 'team', voRef: 'game:' }); m.position.x = 38.5; m.position.z = 10.4; interactables.push(m); addCollider(37.9, 39.1, 9.8, 11, 2.6);
    },
    koi: function (g) {
      var p = newPen(), f = newPen(), m; paint(p, 'can', '#3aa6c9', [0, 0.06, 0], 0, [2.05, 0.1, 1.45]);
      for (var i = 0; i < 18; i++) { var w = i / 18 * Math.PI * 2, r = 0.3 + (i * 7 % 5) * 0.025; paint(p, 'ball', i % 3 ? '#94a3b8' : '#cbd5e1', [Math.cos(w) * 2.15, 0.12, Math.sin(w) * 1.55], [0, i * 40, 0], [r * 1.15, r * 0.7, r], 0.014); }
      [[-1, -0.6, 0.34], [-0.55, -0.9, 0.24], [1.2, 0.5, 0.3]].forEach(function (l) { paint(p, 'can', '#2f9e55', [l[0], 0.13, l[1]], 0, [l[2], 0.03, l[2]], 0.01); }); paint(p, 'ball', '#f9a8d4', [-1, 0.22, -0.6], 0, [0.15, 0.11, 0.15], 0.01); paint(p, 'bead', '#fde047', [-1, 0.32, -0.6], 0, 0.05);
      m = penMesh(p, g, false); m.position.set(49.8, 0.22, 31.1); m.receiveShadow = true;
      [['#f97316', 0, 1], ['#ffffff', 2.1, 0.82], ['#facc15', 4.2, 0.92]].forEach(function (k) { var x = Math.cos(k[1]) * 0.95, z = Math.sin(k[1]) * 0.95, d = -k[1] * 180 / Math.PI; paint(f, 'ball', k[0], [x, 0, z], [0, d, 0], [0.12 * k[2], 0.06, 0.32 * k[2]], 0.01); paint(f, 'ball', k[0] === '#ffffff' ? '#ef4444' : '#ffffff', [x, 0.035, z], [0, d, 0], [0.08 * k[2], 0.045, 0.12 * k[2]]); paint(f, 'cone', k[0], [x - Math.sin(k[1]) * -0.38 * k[2], 0, z - Math.cos(k[1]) * 0.38 * k[2]], [0, d, 0], [0.12, 0.03, 0.12]); });
      tm3.fish = new T.Group(); tm3.fish.position.set(49.8, 0.36, 31.1); tm3.fish.scale.z = 0.72; g.add(tm3.fish); penMesh(f, tm3.fish, false); addCollider(47.6, 52, 29.6, 32.6);
    },
    lights: function (g) { /* bulbs hanging between the ribs of the pergola, both sides */
      var p = newPen(), c = newPen(), cols = ['#fde047', '#fb923c', '#f472b6', '#7dd3fc', '#86efac'], m, n = 0;
      [-5.85, 5.85].forEach(function (sx) { for (var r = 0; r < 7; r++) { var pts = []; for (var i = 0; i <= 4; i++) { var t = i / 4, y = 4.2 - Math.sin(t * Math.PI) * 0.55, z = 6.2 + (r + t) * 2.55; pts.push([46 + sx, y, z, 0.02]); if (i) paint(p, 'ball', cols[n++ % 5], [46 + sx, y - 0.14, z], 0, 0.115); } paint(c, limb(pts, 4), '#334155'); } });
      penMesh(c, g, false); m = penMesh(p, g, false); m.material = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
    }
  };
  function syncGifts() { if (!tm3 || !kz) return; gotGifts(kz.n).forEach(function (x) { if (tm3.gifts[x[0]]) return; var g = new T.Group(); tm3.g.add(g); tm3.gifts[x[0]] = g; GIFT3D[x[0]](g); }); }
  function stepTeam3D(now, tSec, anim) {
    if (!tm3) return; var s = (now - bellSwing) / 1000; tm3.bell.rotation.z = anim && bellSwing && s < 4 ? Math.sin(s * 9) * 0.5 * (1 - s / 4) : 0; if (tm3.fish && anim) tm3.fish.rotation.y = -tSec * 0.35;
  }

  /* ---------- 60fps 3D Animation & Camera Loop ---------- */
  function stepLoop(now) {
    if (!active || !renderer || !scene || !camera || D.hidden) { rafId = 0; return; }
    if (now - lastRenderAt < (absOpen() ? 1000 : perfMode === 'eco' ? 32 : 0)) { rafId = rAF(stepLoop); return; }
    lastRenderAt = now;
    var dt = lastTs ? Math.min(0.05, (now - lastTs) / 1000) : 0.016; lastTs = now;
    var anim = motionOn(), tSec = anim ? (now / 1000) : 0;

    var me = actors.filter(function (a) { return a.isMe; })[0];
    var inpFwd = (keys.up - keys.down) - joyVec.y, inpStrafe = (keys.right - keys.left) + joyVec.x;
    if (me && (Math.abs(inpFwd) > 0.05 || Math.abs(inpStrafe) > 0.05)) {
      backCam(); var moveYaw = (camMode === 'orbit') ? camRig.yaw : camRig.fpYaw;
      var sinY = Math.sin(moveYaw), cosY = Math.cos(moveYaw);
      var vx = -sinY * inpFwd + cosY * inpStrafe, vz = -cosY * inpFwd - sinY * inpStrafe;
      var len = Math.hypot(vx, vz) || 1, spd = (mv.duck ? 5.5 : 11.5) * Math.min(1, len) * dt;
      var res = resolveMove3D(me.x, me.z, me.x + (vx / len) * spd, me.z + (vz / len) * spd);
      me.x = res.x; me.z = res.z;
      me.tx = me.x; me.tz = me.z; me.path = null; me._moving = true; me.walkPhase += dt * 13; me.yaw = Math.atan2(vx, vz); me.targetYaw = null;
      if (myPref.sit) { myPref.sit = false; myPref.sitAct = ''; activeSeatInfo = null; me.sit = false; updateDockToggles(); renderSeatActionBar(); }
      updateMyZoneFromPos(me);
      myPref.x = Number(me.x.toFixed(1)); myPref.z = Number(me.z.toFixed(1)); myPref.customPos = true; myPref.manual = true;
    }
    if (me && mv.dash) stepDash(me, dt);

    actors.forEach(function (a) {
      if (a.path && a.path.length) {
        var wp = a.path[0], wdx = wp.x - a.x, wdz = wp.z - a.z, wd = Math.hypot(wdx, wdz);
        if (wd < (a.isMe && a.path.length > 1 ? 0.3 : 0.75)) { a.path.shift(); if (a.path.length) { a.tx = a.path[0].x; a.tz = a.path[0].z; } }
        else { a.tx = wp.x; a.tz = wp.z; }
      }
      var dx = a.tx - a.x, dz = a.tz - a.z, dist = Math.hypot(dx, dz);
      if (dist > 0.14) {
        a._moving = true;
        var step = Math.min(dist, a.isMe && !a.sit ? 14 * dt : Math.max(9.5 * dt, dist * dt * 5.2));
        var nx = a.x + (dx / dist) * step, nz = a.z + (dz / dist) * step;
        if (a.isMe && !a.sit) { var rm = resolveMove3D(a.x, a.z, nx, nz), went = Math.hypot(rm.x - a.x, rm.z - a.z); a.x = rm.x; a.z = rm.z;
          if (went < step * 0.3 && a.path && a.path.length && now - (a._replanAt || 0) > 400) { a._replanAt = now; var goal = a.path[a.path.length - 1]; a.path = buildDoorwayPath(a.x, a.z, goal.x, goal.z); a.tx = a.path[0].x; a.tz = a.path[0].z; } } else { a.x = nx; a.z = nz; }
        a.yaw = Math.atan2(dx, dz); a.walkPhase += dt * 13;
      } else {
        if (!(a.isMe && (Math.abs(inpFwd) > 0.05 || Math.abs(inpStrafe) > 0.05))) a._moving = false;
        if (a.targetYaw != null) a.yaw = a.targetYaw;
      }
      var entry = ensureActorMesh(a); if (!entry) return;
      if (dress && a.isMe) { poseMirror(entry, a, now, dt, anim); return; }
      entry.group.position.set(a.x, 0.22, a.z); entry.group.rotation.y += anim ? turnTo(entry.group.rotation.y, a.yaw || 0) * Math.min(1, dt * 12) : turnTo(entry.group.rotation.y, a.yaw || 0);
      entry.group.visible = !(a.isMe && camMode === 'first') && !(dress && (dress.build ? Math.hypot(a.x - dress.slot.x, a.z - dress.slot.z) < 5.5 : Math.hypot(a.x - dress.x, a.z - dress.z) < 2.6)); /* nobody stands in the mirror */

      var sitting = !a._moving && a.sit;
      var seat = sitting ? seatOf(entry, a) : 0; entry.cushion.visible = sitting && !seat;
      entry.handBadge.visible = !!a.hand;
      if (sitting) {
        sitLegs(entry, seat || 0.72); restArms(entry, true);
        if (a.sitAct === 'type') typing(entry, anim ? tSec : 0);
        else if (a.sitAct === 'note') { var pn = anim ? Math.sin(tSec * 7) : 0, py = 1.27 - entry.body.position.y; reach(entry, 'L', 0.2, py, 0.5, 0.75, -1, -0.25, 1, 1.2); reach(entry, 'R', 0.1 + pn * 0.025, py + 0.02 + Math.abs(pn) * 0.01, 0.56, 0.75, -1, -0.25, 1, 0.8); }
      } else gait(entry, a._moving && anim ? a.walkPhase : null, 1);
      holdPose(entry, entry.holds, sitting, 1); if (a.look.prop !== 'auto' && a.look.prop !== 'none') holdPose(entry, a.look.prop, sitting, 1);
      stepRest(entry, a, now, dt, anim, sitting); stepGesture(entry, a, now, anim, sitting);
      stepMood(entry, a, moodOf(a)); stepGear(entry, a, now, anim, false); if (a.isMe) poseMoves(entry, a, now, dt, anim); if (sitting && a.sitAct === 'sip' && !a.hand) sipping(entry, 'R', anim ? Math.pow(0.5 + 0.5 * Math.sin(tSec * 1.7), 2) : 0.3, 1); settle(entry); stepTeam(entry, a, now, anim);
      if (a.isMe) stepSound(a, now);
      entry.haloMat.color.set(a.halo === 'dnd' ? '#dc2626' : a.halo === 'focus' ? '#6366f1' : a.halo === 'meeting' ? '#7c3aed' : a.halo === 'field' ? '#06b6d4' : a.online ? '#22c55e' : '#94a3b8');
      entry.haloMat.opacity = a.online ? 0.56 : 0.18;
      updateActorLabel(entry, a, now);
    });

    if (anim) {
      stepShow(tSec);
      if (skyUniforms && skyUniforms.uTime) skyUniforms.uTime.value = tSec;
      if (futureCarSpin) futureCarSpin.rotation.y = tSec * 0.42;
      stepCity(tSec);
      stepWater(tSec);
      if (xmasGroup && xmasGroup.visible) {
        xmasStars.forEach(function (st) { st.rotation.y = tSec * 1.4; });
        xmasBulbs.forEach(function (b) { var sc = 0.85 + 0.32 * Math.sin(tSec * 4.2 + b.phase); b.mesh.scale.setScalar(sc); });
        xmasSantas.forEach(function (sa) { sa.armR.rotation.z = Math.sin(tSec * 4.0 + sa.phase) * 0.32; });
        if (snowPoints && snowPoints.geometry) {
          var spArr = snowPoints.geometry.attributes.position.array;
          for (var si = 0; si < spArr.length; si += 3) {
            spArr[si + 1] -= dt * 2.4;
            spArr[si] += Math.sin(tSec + si) * dt * 0.4;
            if (spArr[si + 1] < 0.4) spArr[si + 1] = 28;
          }
          snowPoints.geometry.attributes.position.needsUpdate = true;
        }
      }
      if (nyGroup && nyGroup.visible) {
        nySparks.forEach(function (sp) { sp.mesh.rotation.y = tSec * 1.8 + sp.phase; sp.mesh.scale.setScalar(0.9 + 0.22 * Math.sin(tSec * 4 + sp.phase)); });
        nyLanterns.forEach(function (ln) {
          ln.g.position.y += dt * ln.spd;
          ln.g.position.x = ln.bx + Math.sin(tSec * 0.7 + ln.phase) * 1.6;
          if (ln.g.position.y > 34) ln.g.position.y = 5.5;
        });
      }
      if (sakuraGroup && sakuraGroup.visible && sakuraPetals && sakuraPetals.geometry) {
        var skArr = sakuraPetals.geometry.attributes.position.array;
        for (var ski = 0; ski < skArr.length; ski += 3) {
          skArr[ski + 1] -= dt * 1.85;
          skArr[ski] += (1.1 + Math.sin(tSec * 1.4 + ski) * 0.65) * dt;
          if (skArr[ski + 1] < 0.4) { skArr[ski + 1] = 26; skArr[ski] = (Math.random() - 0.5) * 130; }
          if (skArr[ski] > 66) skArr[ski] = -66;
        }
        sakuraPetals.geometry.attributes.position.needsUpdate = true;
      }
      if (trophyMeshes.delayCup && trophyMeshes.delayCup.halo.visible) trophyMeshes.delayCup.halo.rotation.y = tSec * 2.2;
      if (trophyMeshes.oeeCup && trophyMeshes.oeeCup.halo.visible) trophyMeshes.oeeCup.halo.rotation.y = -tSec * 2.2;
      if (perfMode !== 'eco' && (seasonTheme === 'newyear' || trophyState.zeroDelay) && now - lastAutoFwAt > (seasonTheme === 'newyear' ? 3600 : 7500)) {
        lastAutoFwAt = now;
        launchFirework(-18 + Math.random() * 36, 24 + Math.random() * 10, -44 - Math.random() * 6);
      }
      if (fireworks.length) stepFireworks(dt);
      clouds.forEach(function (cl) { var a = cl.ang + tSec * cl.spd; cl.g.position.x = Math.cos(a) * cl.rad; cl.g.position.z = Math.sin(a) * cl.rad; cl.g.rotation.y = -a - Math.PI / 2; });
      if (sunMotes) sunMotes.rotation.y = tSec * 0.015;
      windTrees.forEach(function (wt) { wt.crown.rotation.z = Math.sin(tSec * 1.8 + wt.phase) * 0.08; wt.crown.rotation.x = Math.cos(tSec * 1.4 + wt.phase) * 0.05; });
      steamPuffs.forEach(function (sp) { var ph = (tSec * 0.45 + sp.phase) % 1; sp.mesh.position.y = 2.6 + ph * 2.1; sp.mesh.position.x = 43 + Math.sin(tSec * 2 + sp.phase * 8) * 0.22; sp.mesh.material.opacity = (1 - ph) * 0.52; });
    }
    stepDoors(dt, anim);
    qcSpin.forEach(function (d0) { if (anim && me && Math.hypot(me.x - d0.userData.x, me.z - d0.userData.z) < 7) d0.rotation.y = tSec * 2.4; });
    stepQc(dt, now, tSec, anim);
    qcNpcMeshes.forEach(function (qn) { stepHead(qn.av, { x: qn.x, z: qn.z, yaw: qn.yaw, busy: !!qn.path, others: me ? [me] : [], anim: anim }, now, dt); });
    lineMeshes.forEach(function (lm) {
      var st = lineStatus(lm.bay.no);
      var isRed = st.level === 'red', isAmb = st.level === 'amber', isNone = st.level === 'none';
      var flash = (Math.floor(tSec * 4) % 2) === 0;
      lm.beaconMat.color.set(isRed ? (flash ? '#ef4444' : '#fef08a') : (isAmb ? '#f59e0b' : isNone ? '#94a3b8' : '#22c55e'));
      if (lm.stripMat) {
        lm.stripMat.color.set(isRed ? '#dc2626' : isAmb ? '#d97706' : isNone ? '#94a3b8' : '#16a34a');
        lm.stripMat.emissive.set(isRed ? '#ef4444' : isAmb ? '#f59e0b' : isNone ? '#475569' : '#15803d');
      }
      if (lm.beam && lm.beamMat) {
        lm.beam.visible = (isRed || isAmb);
        if (lm.beam.visible) {
          lm.beamMat.color.set(isRed ? '#ef4444' : '#f59e0b');
          lm.beamMat.opacity = isRed ? (0.20 + 0.16 * Math.abs(Math.sin(tSec * 5 + lm.phase))) : 0.15;
        }
      }
      if (lm.bay.state !== 'breakdown' && anim) { lm.parts.forEach(function (pt, pi) { pt.position.x = lm.dir * (-2.45 + ((tSec * 1.15 + lm.phase + pi * 1.65) % 4.9)); }); lm.arm.rotation.z = Math.sin(tSec * 2.8 + lm.phase) * 0.42; }
    });
    if (anim) {
      Object.keys(deskMeshes).forEach(function (dk) {
        var dm = deskMeshes[dk];
        if (dm && dm.ledAuraMat && dm.lateCount > 0) dm.ledAuraMat.color.set((Math.floor(tSec * 3) % 2) ? '#ef4444' : '#fca5a5');
      });
    }
    if (rippleMesh && rippleStart) {
      var ageR = (now - rippleStart) / 650;
      if (ageR < 1) { rippleMesh.scale.setScalar(1 + ageR * 2.6); rippleMesh.material.opacity = (1 - ageR) * 0.85; } else { rippleMesh.material.opacity = 0; rippleStart = 0; }
    }
    for (var fi = floatEmojis.length - 1; fi >= 0; fi--) {
      var fe = floatEmojis[fi], ageF = (now - fe.t) / 2200;
      if (ageF >= 1) { scene.remove(fe.sp); disposeObj3D(fe.sp); floatEmojis.splice(fi, 1); continue; }
      fe.sp.visible = ageF >= 0;
      if (fe.at) { fe.sp.position.set(fe.at[0] + (anim ? Math.sin(ageF * 7 + fe.seed) * 0.12 : 0), fe.at[1] + (anim ? ageF * 1.3 : 0.4), fe.at[2]); }
      var ac = fe.at ? null : actors.filter(function (a) { return a.id === fe.actorId; })[0];
      if (ac) fe.sp.position.set(ac.x + Math.sin(ageF * 8 + fe.seed) * 0.55, 3.8 + ageF * 3.4, ac.z);
      fe.sp.material.opacity = ageF > 0.7 ? ((1 - ageF) / 0.3) : 1;
    }

    stepBuds(now, anim); stepLight(dt); stepAmb(now, me); stepMus(now); if (camFirst && me) setCamMode('third'); /* the sign-in came a moment later */
    var ck = anim ? Math.min(1, dt * 8.5) : 1;
    if (me && guide && guide.follow && camMode === 'orbit') { camRig.ttx = me.x; camRig.ttz = me.z; }
    if (me && me.path && me.path.length && me._moving && camMode === 'first' && !drag.down) { var dy = me.yaw + Math.PI - camRig.fpYaw; camRig.fpYaw += Math.atan2(Math.sin(dy), Math.cos(dy)) * Math.min(1, dt * 3); }
    if (dress) stepMirrorCam(now, dt, anim);
    else if (camMode === 'orbit') {
      camRig.tx += (camRig.ttx - camRig.tx) * ck; camRig.tz += (camRig.ttz - camRig.tz) * ck;
      camRig.yaw += (camRig.tyaw - camRig.yaw) * ck; camRig.pitch += (camRig.tpitch - camRig.pitch) * ck; camRig.dist += (camRig.tdist - camRig.dist) * ck;
      camera.position.set(camRig.tx + Math.sin(camRig.yaw) * Math.cos(camRig.pitch) * camRig.dist, Math.max(2.2, Math.sin(camRig.pitch) * camRig.dist), camRig.tz + Math.cos(camRig.yaw) * Math.cos(camRig.pitch) * camRig.dist);
      camera.lookAt(camRig.tx, 1.4, camRig.tz);
    } else if (camMode === 'third' && me) {
      stepThirdCam(me, dt, ck);
    } else if (camMode === 'first' && me) {
      var eyeH = myPref.sit ? 1.78 : 2.18;
      _v3Tmp.set(me.x, eyeH, me.z);
      camera.position.lerp(_v3Tmp, Math.min(1, dt * 16));
      camera.lookAt(me.x - Math.sin(camRig.fpYaw) * Math.cos(camRig.fpPitch) * 10, eyeH + Math.sin(camRig.fpPitch) * 10, me.z - Math.cos(camRig.fpYaw) * Math.cos(camRig.fpPitch) * 10);
    }

    stepSides(me, dt, anim); stepLod();
    stepOffset(dt, anim); updateGpsVisual(me, tSec); stepFlow(tSec); stepBosses(tSec); scaleSigns();
    if (me && tickN % 4 === 0) renderMiniMap(me);
    if (me && tickN % 6 === 0) { updateProximityAndInteract(me); stepTeamMe(me); }
    stepTeam3D(now, tSec, anim);
    if (tickN % 12 === 0) stepEasy(me);
    if (++tickN % 240 === 0) { applyLightingMode(false); syncWorld(false); }
    syncInstances(); if (dress && cardTodo.length) drawCard();
    if (tickN % 3 === 0) renderer.shadowMap.needsUpdate = true;
    fitSize(now);
    renderer.render(scene, camera);
    rafId = rAF(stepLoop);
  }

  function updateMyZoneFromPos(me) {
    var z = zoneAt3D(me.x, me.z), rm = roomAt3D(me.x, me.z), ln = lineAt3D(me.x, me.z);
    me.zone = z.id; me.roomId = rm ? rm.id : ''; me.lineNo = ln ? ln.no : ''; if (!rm && hallAt(me.x, me.z)) myPref.roomId = '';
    var zKey = rm ? ('r:' + rm.id) : (ln ? ('l:' + ln.no) : ('z:' + z.id));
    if (zKey !== lastZoneKey) {
      lastZoneKey = zKey;
      if (guide) { /* the guide chip already says where we are going */ }
      else if (rm) showZoneBanner('🗓️ คุณเข้าสู่ ' + rm.name + (mtgData.liveRooms[rm.id] ? ' (🔴 กำลังประชุม)' : ''));
      else if (ln) showZoneBanner('🏭 คุณเข้าสู่ไลน์ ' + ln.no + ' · ' + (ln.name || 'ABS Line'));
      else showZoneBanner('📍 คุณเข้าสู่โซน ' + z.name);
    }
    if (myPref.status !== 'dnd') {
      if (rm) { myPref.status = 'meeting'; myPref.roomId = rm.id; if (!myPref.msg) me.statusTxt = '🗓️ ' + rm.short; me.statusCol = '#7c3aed'; me.halo = 'meeting'; }
      else if (ln) { myPref.status = 'gemba'; myPref.lineNo = ln.no; if (!myPref.msg) me.statusTxt = '🏭 ' + ln.no; me.statusCol = '#15803d'; me.halo = 'field'; }
      else if (z.id === 'gemba') { myPref.status = 'gemba'; if (!myPref.msg) me.statusTxt = '🏭 หน้าไลน์'; me.statusCol = '#15803d'; me.halo = 'field'; }
      else if (z.id === 'qc') { myPref.status = 'qc'; if (!myPref.msg) me.statusTxt = '🔬 QC ABS'; me.statusCol = '#0891b2'; me.halo = 'field'; }
      else if (z.id === 'meeting') { if (myPref.status !== 'focus') { myPref.status = 'office'; me.halo = 'avail'; } if (!myPref.msg) me.statusTxt = '🛋️ Co-working'; me.statusCol = '#7c3aed'; }
      else if (z.id === 'rest') { myPref.status = 'rest'; if (!myPref.msg) me.statusTxt = '🍽️ โรงอาหาร/ลา'; me.statusCol = '#0f766e'; me.halo = 'rest'; }
      else if (myPref.status !== 'focus') { myPref.status = 'office'; if (!myPref.msg) me.statusTxt = '💻 Office'; me.statusCol = '#16a34a'; me.halo = 'avail'; }
      var tg = myPref.msg ? '' : mtgTag(me.mtgs); if (tg) me.statusTxt = tg;
    }
    syncStatusUi();
  }

  /* ---------- v281: looks from the cloud ----------
     One row per person (countermeasure-voshare:profile_<desk>), written only when that person presses the ✔ button.
     Everybody reads it with the other shared rows, so an outfit also shows while its owner is offline and is the same on every computer. */
  var PROF_PFX = SHARE_PFX + 'profile_';
  /* The person at this computer: the newer of the cloud row and this computer. A look saved here by somebody else is left alone and not used */
  function myAv(key) {
    var s = looks[key], mine = !myPref.avKey || myPref.avKey === key;
    if (s && (!mine || s.ts > (myPref.avTs || 0))) { myPref.av = Object.assign({}, AV0, s.av); myPref.avTs = s.ts; myPref.avKey = key; savePref(); mine = true; }
    return mine ? myPref.av : AV0;
  }
  function lookAv(p, isMe, rem) {
    if (isMe) return dress ? dress.av : myAv(p.deskKey);
    return looks[p.deskKey] ? looks[p.deskKey].av : rem && rem.av ? rem.av : null;
  }
  function redress(a) { /* a new look without a full sync of the world */
    a.look = charAppearance(a.nick, a.color, lookAv(a, a.isMe, findRemoteForPerson(a)));
    updateDeskDecor3D(a.deskKey, a.look.deskStyle || 'minimal', a.look.buddy); setBuddy(a.deskKey, a.look.buddy);
  }
  function takeLook(k, p) {
    if (p.kind !== 'profile' || !p.av) return;
    looks[k] = { av: cleanAv(p.av), ts: +p.ts || 0, desk: cleanDesk(p.desk) }; savePref(); actors.forEach(function (a) { if (a.deskKey === k) redress(a); });
  }
  function dropLooks(src) { /* kept from an earlier visit, but the row is gone */
    Object.keys(looks).forEach(function (k) { if (!src['profile_' + k] && !lastSharedVer[PROF_PFX + k]) delete looks[k]; });
  }
  async function pushLook(key, av, ts, desk) { /* what a later version keeps in the same row stays there */
    shareBusy++;
    try {
      if (!canWriteLive()) return false;
      var rk = PROF_PFX + key, rows = await ackGet('record_key=eq.' + encodeURIComponent(rk)); if (!rows) return false;
      var old = rows[0] && rows[0].payload && rows[0].payload.kind === 'profile' ? rows[0].payload : {};
      if (!await upsertPresenceKey(rk, Object.assign({}, old, { kind: 'profile', key: key, by: currentUserNick() || '', ts: ts, v: 282, av: av }, desk ? { desk: desk } : {}))) return false;
      looks[key] = { av: av, ts: ts, desk: desk || cleanDesk(old.desk) }; savePref(); return true;
    } finally { shareBusy--; }
  }

  /* ---------- v281: the face, the helmet and the thing in the hand follow what the person is doing ----------
     Only the status somebody chose, the place, and lines they took on. Never the amount of work or how long somebody was away. */
  function moodOf(a) {
    if (a.zone === 'rest' && (!a._moving || zoneAt3D(a.x, a.z).id === 'rest')) return 'nap';
    if (!a.online) return '';
    return a.halo === 'dnd' || a.duty ? 'firm' : a.halo === 'focus' ? 'focus' : a.halo === 'avail' ? 'glad' : '';
  }
  function stepMood(e, a, m) {
    if (e.mood === m) return; e.mood = m;
    var o = a.look; e.face = faceTex(o, false, m); e.lids = faceTex(o, true, m); setLids(e, !!(e.life && e.life.open));
    if (Object.keys(faceTexCache).length > 40) pruneFaces();
  }
  function setDuty() { /* who took a line that still has the problem */
    var by = {}; Object.keys(acks).forEach(function (no) { var k = ackOf(no); if (k) by[norm(k.by)] = k.by; }); by = Object.keys(by).map(function (n) { return by[n]; });
    actors.forEach(function (a) { a.duty = by.some(function (n) { return matchPerson(a, n); }); });
  }
  var FLOOR = ZONES.filter(function (z) { return z.id === 'gemba'; })[0];
  function stepGear(e, a, now, anim, off) { /* coverall, yellow cap and hood for everybody in the big room, lines and QC alike */
    var m = e.geared ? 0.8 : 0, inR = !off && a.x > FLOOR.x1 - m && a.x < ROOM_X2 + m && a.z > FLOOR.z1 - m && a.z < ROOM_Z2 + m, p;
    var on = inR ? 'qc' : '';
    if (on !== (e.geared || '')) {
      if (on) { wearClean(e, a.look); if (!e.gears[on]) { p = newPen(1); paintGear(p, on, a.look.skin, a.look.isFem); e.gears[on] = penMesh(p, e.head, true); } }
      if (!e.geared || !on) { (e.own || []).forEach(function (x) { x.visible = !on; }); (e.clean || []).forEach(function (x) { x.visible = !!on; }); if (e.top) e.top.visible = !on; e.hair.visible = !on; } /* the own clothes come back at the door */
      e.geared = on; e.gearAt = now; Object.keys(e.gears || {}).forEach(function (k0) { e.gears[k0].visible = k0 === on; });
    }
    if (on) { var k = anim ? Math.min(1, (now - e.gearAt) / 300) : 1; e.gears[on].position.y = (1 - k) * (1 - k) * 0.4; }
    /* "automatic" thing in the hand: a clipboard at the lines and in QC, a coffee in the canteen */
    var free = a.look.prop === 'auto' || a.look.prop === 'none', h = !off && cupOn(a) && a.look.prop !== 'mug' ? (free ? 'mug' : 'mugL') : a.look.prop !== 'auto' ? '' : off ? (dress && dress.view === 'prop' ? 'clip' : '') : a.z < 4 ? '' : a.x < 34 ? 'clip' : a.x > 37 ? 'mug' : '';
    if (e.holds === h) return; e.holds = h; e.hold = e.hold || {};
    if (h && !e.hold[h]) { p = newPen(1); paintProp(p, h === 'mugL' ? 'mug' : h, h === 'mugL' ? -1 : 1); e.hold[h] = penMesh(p, h === 'mugL' ? e.gripL : e.gripR, true); }
    Object.keys(e.hold).forEach(function (n) { e.hold[n].visible = n === h; });
  }

  /* ---------- v281: friends beside the desks ---------- */
  var buds = {};
  function setBuddy(k, id) {
    var dm = deskMeshes[k], b = buds[k]; if (dm && b && b.id === id) b.g.position.y = 0.22 + (dm.petUp || 0); /* on its cushion */
    if (!dm || (b ? b.id : 'none') === (id || 'none')) return;
    if (b) { scene.remove(b.g); disposeObj3D(b.g); interactables = interactables.filter(function (m) { return m !== b.hit; }); delete buds[k]; }
    if (!id || id === 'none') return;
    b = buds[k] = buildBuddy(id); b.hit = addHit(b.g, 0.52, 1.3, 0.62, { voKind: 'buddy', voRef: k }); interactables.push(b.hit);
    b.g.position.set(dm.slot.x + 2.9, 0.22 + (dm.petUp || 0), dm.slot.z + 2.4); scene.add(b.g);
  }
  function petBuddy(k) { /* only on this screen */
    var b = buds[k], n = performance.now(); if (!b) return; b.hopT = n;
    [0, 1, 2].forEach(function (i) {
      var sp = makeSignSprite('❤️', 'rgba(255,255,255,0)', '#e11d48', 'rgba(255,255,255,0)', 112, 112, 0.85 - i * 0.12); sp.visible = false; sp.renderOrder = 5; scene.add(sp);
      floatEmojis.push({ sp: sp, at: [b.g.position.x + (i - 1) * 0.42, 1.55 + (i === 1 ? 0.25 : 0), b.g.position.z + 0.15], t: n + i * 130, seed: i * 2 });
    });
  }
  function stepBuds(now, anim) {
    Object.keys(buds).forEach(function (k) {
      var b = buds[k], s = anim ? now / 1000 + b.seed : 0, p = anim && b.hopT ? (now - b.hopT) / 700 : 1, joy = p < 1;
      b.fig.position.y = (joy ? Math.abs(Math.sin(p * Math.PI * 2)) * (1 - p * 0.5) * 0.36 : 0) + (b.float ? 0.08 + Math.sin(s * 2) * 0.05 : 0);
      if (b.swim) { var w = s * (joy ? 5 : 0.8); b.head.position.set(Math.cos(w) * 0.12, 0.92 + Math.sin(s * 1.7) * 0.035, Math.sin(w) * 0.12); b.head.rotation.y = -w; return; }
      if (b.sway) { b.head.rotation.z = Math.sin(s * (joy ? 14 : 1.1)) * (joy ? 0.16 : 0.045); return; }
      b.head.rotation.set(0, joy ? 0 : Math.sin(s * 0.45) * 0.32, Math.sin(s * (joy ? 9 : 0.8)) * (joy ? 0.16 : 0.06));
      if (b.tail) b.tail.rotation.y = Math.sin(s * (joy ? 17 : b.id === 'shiba' ? 5.5 : 1.5)) * 0.32;
    });
  }
  /* Things on the desk: at x1 (left corner) and x2 (between mouse and files), y = the table top. One mesh for each desk */
  function paintDecor(p, style, x1, x2, y, z) {
    var i;
    if (style === 'cafe') {
      use(p, 'ceramic'); paint(p, tube([[0.29, 0.16], [0.285, 0.168], [0.03, 0.125], [0, 0.115]], { na: 24 }), '#eef0f0', [x1, y, z - 0.05]); use(p, 'clay'); paint(p, 'can', '#40322a', [x1, y + 0.265, z - 0.05], 0, [0.15, 0.02, 0.15]); use(p, 'leaf');
      for (i = 0; i < 13; i++) { var a = i * 137.5 * RAD, o = i % 3 ? 0.25 : 0.1, t = i % 3 ? 0.32 + (i % 4) * 0.07 : 0.55; paint(p, limb([[x1, y + 0.26, z - 0.05, 0.012], [x1 + Math.sin(a) * o * 0.5, y + 0.26 + t * 0.7, z - 0.05 + Math.cos(a) * o * 0.5, 0.034], [x1 + Math.sin(a) * o * 1.15, y + 0.26 + t, z - 0.05 + Math.cos(a) * o * 1.15, 0.003]], 5, 3), i % 2 ? '#2f6a3c' : '#4c8a4a'); }
      use(p, 'ceramic'); paint(p, tube([[0.02, 0.17], [0.012, 0.165], [0, 0.1]], { na: 24 }), '#f1f2f2', [x2, y, z + 0.1]); paint(p, 'can', '#e6e8e8', [x2, y + 0.012, z + 0.1], 0, [0.15, 0.008, 0.15]); paint(p, tube([[0.19, 0.1], [0.12, 0.094], [0.04, 0.066], [0.02, 0.055]], { na: 24 }), '#f1f2f2', [x2, y, z + 0.1]); use(p, 'gloss'); paint(p, 'can', '#4a2a15', [x2, y + 0.178, z + 0.1], 0, [0.093, 0.008, 0.093]); use(p, 'ceramic'); paint(p, 'ring', '#f1f2f2', [x2 + 0.112, y + 0.115, z + 0.1], 0, [0.036, 0.042, 0.07]);
    } else if (style === 'data') {
      use(p, 'metal'); paint(p, 'box', '#a4abb5', [x1, y + 0.1, z - 0.1], [24, 0, 0], [0.12, 0.26, 0.014]); use(p, 'dark'); paint(p, 'box', '#1a1d22', [x1, y + 0.27, z], [-16, 0, 0], [0.66, 0.46, 0.022]); use(p, 'gloss', '#0b2540', 1); paint(p, 'box', '#0a1c30', [x1, y + 0.272, z + 0.013], [-16, 0, 0], [0.62, 0.42, 0.004]);
      [0.12, 0.2, 0.15, 0.28].forEach(function (h, n) { var c = ['#38a9d8', '#3fae86', '#d9a63a', '#8a7fd0'][n]; use(p, 'plastic', dk(c, 0.4), 1); paint(p, 'box', c, [x1 - 0.2 + n * 0.13, y + 0.115 + h / 2, z + 0.062 - h * 0.14], [-16, 0, 0], [0.085, h, 0.004]); });
      use(p, 'dark'); paint(p, 'can', '#2a2d33', [x2, y + 0.03, z + 0.02], 0, [0.1, 0.06, 0.1]); [['#1f9d4d', 0.11], ['#d9a02a', 0.2], ['#c93a34', 0.29]].forEach(function (c, n) { use(p, 'gloss', n ? null : '#1f9d4d', 1); paint(p, 'can', c[0], [x2, y + c[1], z + 0.02], 0, [0.056, 0.082, 0.056]); use(p, 'metal'); paint(p, 'can', '#9aa1aa', [x2, y + c[1] + 0.044, z + 0.02], 0, [0.059, 0.008, 0.059]); }); paint(p, 'dome', '#9aa1aa', [x2, y + 0.338, z + 0.02], 0, [0.056, 0.03, 0.056]);
    } else if (style === 'qc') {
      use(p, 'dark'); paint(p, 'box', '#2b2f36', [x1, y + 0.03, z], 0, [0.44, 0.06, 0.32]); use(p, 'metal'); paint(p, 'can', '#b9bfc7', [x1 - 0.14, y + 0.32, z - 0.06], 0, [0.017, 0.56, 0.017]); paint(p, 'can', '#a4abb5', [x1 - 0.05, y + 0.5, z - 0.06], [0, 0, 90], [0.012, 0.24, 0.012]); paint(p, 'box', '#8d949e', [x1 - 0.14, y + 0.5, z - 0.06], 0, [0.055, 0.055, 0.05]);
      paint(p, 'can', '#a4abb5', [x1 + 0.08, y + 0.44, z - 0.02], [90, 0, 0], [0.118, 0.045, 0.118]); use(p, 'gloss'); paint(p, 'can', '#f4f5f5', [x1 + 0.08, y + 0.44, z + 0.004], [90, 0, 0], [0.104, 0.006, 0.104]); use(p, 'dark'); for (i = 0; i < 20; i++) { var w = i * 18 * RAD, L = i % 5 ? 0.012 : 0.022; paint(p, 'box', '#23272d', [x1 + 0.08 + Math.sin(w) * 0.088, y + 0.44 + Math.cos(w) * 0.088, z + 0.0075], [0, 0, -i * 18], [0.003, L, 0.001]); } use(p, 'plastic'); paint(p, 'box', '#b3261e', [x1 + 0.103, y + 0.472, z + 0.009], [0, 0, -36], [0.005, 0.08, 0.002]); use(p, 'metal'); paint(p, 'can', '#c5cad0', [x1 + 0.08, y + 0.24, z - 0.02], 0, [0.008, 0.2, 0.008]); paint(p, 'bead', '#8f969f', [x1 + 0.08, y + 0.14, z - 0.02], 0, 0.012);
      paint(p, 'can', '#9aa1aa', [x1 + 0.08, y + 0.09, z - 0.02], 0, [0.062, 0.07, 0.062]); use(p, 'plastic'); paint(p, 'box', '#24506e', [x2, y + 0.035, z + 0.06], 0, [0.38, 0.07, 0.3]); use(p, 'clay'); paint(p, 'box', '#1c2126', [x2, y + 0.071, z + 0.06], 0, [0.33, 0.006, 0.25]); [[-0.1, -0.07], [0.02, -0.07], [-0.1, 0.06], [0.02, 0.06], [0.12, 0]].forEach(function (s) { use(p, 'metal'); paint(p, 'can', '#b9bfc7', [x2 + s[0], y + 0.105, z + 0.06 + s[1]], 0, [0.03, 0.066, 0.03]); use(p, 'dark'); paint(p, 'can', '#16181c', [x2 + s[0], y + 0.145, z + 0.06 + s[1]], 0, [0.018, 0.028, 0.018]); });
    }
  }

  /* The places of a desk that are really free of screens, keyboard, mouse and the stack of task files. low = only flat things, else the screen is hidden */
  function deskSpots(ex) {
    var o = {}, cw = ex ? 0.7 : 0.55, rd = ex ? 0.55 : 0.4625, y = ex ? 1.257 : 1.192;
    function sq(r, c, low, dx, dz) { o[r * 8 + c] = { x: (c - 3.5) * cw + (dx || 0), z: (r - 1.5) * rd + (dz || 0), y: y, w: cw, d: rd, low: low, r: r, c: c }; }
    if (ex) {
      [2, 3].forEach(function (r) { sq(r, 0); sq(r, 1); sq(r, 2, 0, -0.03); }); sq(3, 5); [1, 2, 3, 4, 5].forEach(function (c) { sq(1, c, 1, 0, 0.03); });
      [[-3.28, 1.42], [-2.35, 1.42], [-3.28, 1.96], [-2.35, 1.96]].forEach(function (p, i) { o[32 + i] = { x: p[0], z: p[1], y: y, w: 0.72, d: 0.5, r: 5 + (i >> 1), c: i % 2 - 0.5 }; });
    } else {
      [2, 3].forEach(function (r) { sq(r, 0, 0, -0.03); sq(r, 1); sq(r, 5, 0, 0.09); sq(r, 6, 0, 0.09); }); [1, 2, 3, 4, 5].forEach(function (c) { sq(1, c, 1, 0, 0.03); });
      [[-2.84, 1.36], [-2.08, 1.36], [-2.84, 2.1], [-2.08, 2.1]].forEach(function (p, i) { o[32 + i] = { x: p[0], z: p[1], y: y, w: 0.66, d: 0.5, r: 5 + (i >> 1), c: i % 2 - 0.5 }; });
    }
    var L = ex ? -4.62 : -4.0, R = ex ? 4 : 3.45;
    [[L, -0.5], [L, 1.05], [L, 2.6], [R, -0.5], [R, 0.98], [2.9, 2.4]].forEach(function (p, i) { o[40 + i] = { x: p[0], z: p[1], y: 0, w: 1.2, d: 1.2, floor: 1, r: i % 3, c: i < 3 ? 0 : 1 }; });
    return o;
  }
  /* The squares a thing needs at this place, or null when it does not go there */
  function spotsFor(S, it, p, rot) {
    var s = S[p]; if (!s || (it.at === 'floor') !== !!s.floor || (s.low && !it.low)) return null; if (!it.w) return [p];
    var q = rot % 2 ? S[p + 8] : S[p + 1]; if (p >= 32) { if (rot % 2) return null; q = p % 2 ? null : S[p + 1]; } else if (!rot || rot === 2) { if (p % 8 === 7) q = null; }
    if (!q || q.floor) return null; return [p, p >= 32 ? p + 1 : rot % 2 ? p + 8 : p + 1];
  }
  /* Which thing stands where. A friend beside the desk keeps place 45; only the pet cushion goes under it.
     skip = index of the thing that is being moved */
  function takenBy(S, list, pet, skip, id) {
    var t = {}; if (pet && id !== 'bed') t[45] = 'pet';
    list.forEach(function (a, i) { var it = itemOf(a[0]), q = i === skip || it.at === 'mat' ? null : spotsFor(S, it, a[1], a[2]); if (q) q.forEach(function (n) { t[n] = i; }); }); return t;
  }
  function canStand(S, list, pet, id, p, rot, skip) {
    var it = itemOf(id); if (it.at === 'mat') return true;
    var q = spotsFor(S, it, p, rot); if (!q) return false; var t = takenBy(S, list, pet, skip, id); return q.every(function (n) { return t[n] === undefined; });
  }
  var FIRST = { plant: [0, 16, 8], coffee: [29, 21, 24], lamp: [8, 0, 34, 33], photo: [25, 17], cup: [16, 17, 24], car: [13, 12, 11], vernier: [21, 11, 25], sign: [10, 11, 9], tree: [40, 43], light: [43, 40], drawer: [44, 41], shelf: [40, 43, 44], bed: [45, 42], flag: [43, 42, 40] };
  function firstFree(S, list, pet, id, rot, skip) {
    var all = (FIRST[id] || []).concat(Object.keys(S).map(Number)), i; if (itemOf(id).at === 'mat') return 0;
    for (i = 0; i < all.length; i++) if (canStand(S, list, pet, id, all[i], rot, skip)) return all[i]; return -1;
  }
  /* A layout made at the other kind of desk, or before a friend moved in: what no longer fits goes to the next free place */
  function fitDesk(list, ex, pet) {
    var S = deskSpots(ex), out = [], late = [];
    list.forEach(function (a) { if (canStand(S, out, pet, a[0], a[1], a[2], -1)) out.push(a.slice()); else late.push(a); });
    late.forEach(function (a) { var r = a[2], p = firstFree(S, out, pet, a[0], r, -1); if (p < 0) p = firstFree(S, out, pet, a[0], r = 0, -1); if (p >= 0) out.push([a[0], p, r]); });
    return out;
  }
  /* Middle of a thing in the desk's own coordinates */
  function spotMid(S, a, ex) {
    var it = itemOf(a[0]); if (it.at === 'mat') return ex ? { x: 0.17, y: 1.255, z: 0.43 } : { x: -0.17, y: 1.19, z: 0.43 };
    var q = spotsFor(S, it, a[1], a[2]).map(function (n) { return S[n]; }), l = q[q.length - 1]; return { x: (q[0].x + l.x) / 2, y: q[0].y, z: (q[0].z + l.z) / 2 };
  }

  /* --- the 15 things. Origin = middle of the foot, front = +z. Painted once, then copied into the mesh of a desk --- */
  function leafGeo(cuts) { /* heart shape with slits, seen from both sides; stalk at the origin, tip along +z, bent down a little */
    var p = [0, 0.03, 0.42], n = [], idx = [], N = 28, i, up = [], dn;
    for (i = 0; i <= N; i++) {
      var a = -Math.PI + i / N * Math.PI * 2, r = 0.5 + 0.12 * Math.cos(a) - 0.2 * Math.pow(Math.max(0, -Math.cos(a)), 6), s = Math.abs(Math.sin(a)); if (cuts && i % 4 === 2 && s > 0.3) r *= 0.6;
      p.push(Math.sin(a) * r * 0.86, 0.02 - 0.16 * Math.sin(a) * Math.sin(a) * r, 0.42 + Math.cos(a) * r);
    }
    for (i = 1; i <= N; i++) up.push(0, i, i + 1);
    dn = p.length / 3; p = p.concat(p.map(function (v, k) { return k % 3 === 1 ? v - 0.015 : v; }));
    for (i = 0; i < up.length; i += 3) idx.push(up[i], up[i + 1], up[i + 2]); for (i = 0; i < up.length; i += 3) idx.push(dn + up[i], dn + up[i + 2], dn + up[i + 1]);
    return makeGeo(p, null, idx);
  }
  var thingPens = {}, leafG = {};
  function leaf(p, col, at, rot, size, cuts) { var k = cuts ? 'c' : 'p'; paint(p, leafG[k] || (leafG[k] = leafGeo(cuts)), col, at, rot, size, 0); }
  function rgbCol(k) { return '#' + new T.Color().setHSL((k % 1 + 1) % 1, 0.95, 0.56).getHexString(); }
  var THING = {
    mat: function (p) { /* desk mat and the light of the mechanical keyboard */
      use(p, 'cloth'); paint(p, 'box', '#1d2026', [0, 0.006, 0], 0, [1.86, 0.012, 0.72]); var n = 14, i, w = 1.86 / n;
      for (i = 0; i < n; i++) [-1, 1].forEach(function (s) { var c = rgbCol(i / n * 0.85 + (s > 0 ? 0.1 : 0)); use(p, 'plastic', dk(c, 0.45), 1); paint(p, 'box', dk(c, 0.3), [(i + 0.5) * w - 0.93, 0.009, s * 0.355], 0, [w, 0.012, 0.01]); });
      [-1, 1].forEach(function (s) { for (i = 0; i < 4; i++) { var c = rgbCol(s > 0 ? 0.88 + i * 0.03 : 0.02 + i * 0.02); use(p, 'plastic', dk(c, 0.45), 1); paint(p, 'box', dk(c, 0.3), [s * 0.925, 0.009, (i - 1.5) * 0.18], 0, [0.01, 0.012, 0.18]); } });
      use(p, 'dark'); paint(p, 'box', '#15171b', [-0.175, 0.05, -0.01], 0, [1.17, 0.012, 0.42]);
      for (i = 0; i < 48; i++) { var r = i / 12 | 0, k = i % 12, c1 = rgbCol(k / 12 * 0.85 + r * 0.05), on = i === 0 || i === 23; use(p, 'plastic', dk(c1, 0.35), 1); paint(p, 'tile', dk(c1, 0.35), [-0.175 + (k - 5.5) * 0.094, 0.0575, -0.01 + (r - 1.5) * 0.096], 0, [0.09, 1, 0.09]); use(p, 'plastic'); paint(p, 'box', on ? '#c4552d' : k === 11 || k === 0 || r === 3 ? '#3a3e46' : '#26292f', [-0.175 + (k - 5.5) * 0.094, 0.071, -0.012 + (r - 1.5) * 0.096], [-3, 0, 0], [0.076, 0.026, 0.076]); }
    },
    plant: function (p) {
      use(p, 'ceramic'); paint(p, tube([[0.26, 0.17], [0.255, 0.178], [0.14, 0.165], [0.02, 0.128], [0, 0.12]], { na: 24 }), '#eef0f0'); paint(p, tube([[0.26, 0.17], [0.215, 0.16]], { na: 24 }), '#d9dcdc'); use(p, 'clay'); paint(p, 'can', '#40322a', [0, 0.225, 0], 0, [0.158, 0.02, 0.158]);
      [[0, 0.24, 0.3], [62, 0.2, 0.25], [128, 0.21, 0.27], [190, 0.17, 0.33], [246, 0.22, 0.26], [306, 0.19, 0.24], [20, 0.06, 0.44], [200, 0.05, 0.42], [95, 0.12, 0.37], [280, 0.12, 0.38]].forEach(function (l, i) {
        var s = Math.sin(l[0] * RAD), c = Math.cos(l[0] * RAD), y = 0.22 + l[2]; use(p, 'leaf'); paint(p, limb([[0, 0.22, 0, 0.009], [s * l[1] * 0.35, 0.22 + l[2] * 0.7, c * l[1] * 0.35, 0.007], [s * l[1] * 0.75, y, c * l[1] * 0.75, 0.005]], 5, 2), '#4c7a3f');
        leaf(p, i % 3 === 1 ? '#3b7a45' : i % 3 ? '#2a6338' : '#4c8f50', [s * l[1] * 0.72, y, c * l[1] * 0.72], [i > 5 ? 4 : 24, l[0], 0], 0.21 + (i % 3) * 0.022, true);
      });
    },
    coffee: function (p) { /* iced latte in a clear cup */
      use(p, 'wood'); paint(p, 'can', '#9c7448', [0, 0.01, 0], 0, [0.155, 0.02, 0.155]); use(p, 'gloss');
      paint(p, tube([[0.345, 0.118], [0.28, 0.112], [0.2, 0.104], [0.12, 0.096], [0.034, 0.088], [0.033, 0.02]], { na: 22 }), function (y) { return lin(mixHex('#5a321a', '#d9b48a', Math.max(0, Math.min(1, (y - 0.08) / 0.2)))); }); paint(p, 'can', '#dcb990', [0, 0.343, 0], 0, [0.117, 0.006, 0.117]);
      [[-0.05, 0.03, 20], [0.052, -0.03, 50], [0.01, 0.07, -15], [-0.02, -0.06, 70]].forEach(function (b) { paint(p, 'box', '#e9e0d2', [b[0], 0.348, b[1]], [12, b[2], 8], 0.05); });
      var q0 = p.glass = newPen(1); paint(q0, tube([[0.42, 0.13], [0.36, 0.1235], [0.28, 0.1165], [0.2, 0.109], [0.12, 0.101], [0.022, 0.092]], { na: 24 }), '#eef6fa'); paint(q0, 'dome', '#eef6fa', [0, 0.425, 0], 0, [0.132, 0.075, 0.132]); use(p, 'plastic'); paint(p, 'ring', '#e4eaee', [0, 0.422, 0], [90, 0, 0], [0.131, 0.131, 0.05]);
      paint(p, 'can', '#1d3a2a', [0.03, 0.44, -0.02], [-7, 0, -9], [0.009, 0.36, 0.009]); use(p, 'paper'); paint(p, tube([[0.265, 0.1185], [0.13, 0.1055]], { na: 24, lift: 0.001 }), '#8a6746'); paint(p, 'disc', '#f4efe6', [0, 0.2, 0.1165], [-6, 0, 0], [0.034, 0.034, 1]);
    },
    car: function (p) { /* die-cast sedan on a stand */
      var c = '#9b1f2b', B = [[0.232, 0.055, 0.062], [0.226, 0.082, 0.1], [0.19, 0.09, 0.112], [0.1, 0.093, 0.12], [0.03, 0.093, 0.124], [-0.1, 0.093, 0.126], [-0.18, 0.091, 0.128], [-0.222, 0.083, 0.12], [-0.232, 0.06, 0.08]], R = [[0.098, 0.074, 0.12], [0.03, 0.07, 0.172], [-0.03, 0.068, 0.184], [-0.09, 0.066, 0.18], [-0.165, 0.07, 0.127]];
      function hull(L, low) { var P = [], X = [], n = 10, i, j; L.forEach(function (s) { for (i = 0; i <= n; i++) { var a = Math.PI * i / n, w = Math.cos(a); P.push(s[0], low + (s[2] - low) * Math.pow(Math.sin(a), 0.42), (w < 0 ? -1 : 1) * Math.pow(Math.abs(w), 0.55) * s[1]); } }); for (j = 0; j < L.length - 1; j++) for (i = 0; i < n; i++) { var q0 = j * (n + 1) + i; X.push(q0, q0 + n + 2, q0 + n + 1, q0, q0 + 1, q0 + n + 2); } return makeGeo(P, null, X); }
      use(p, 'gloss'); paint(p, 'box', '#15171b', [0, 0.012, 0], 0, [0.56, 0.024, 0.28]); use(p, 'metal'); paint(p, 'box', '#c9ced6', [0.17, 0.0135, 0.141], 0, [0.12, 0.014, 0.003]);
      var g = newPen(1); use(g, 'gloss'); paint(g, hull(B, 0.045), c); paint(g, hull(R, 0.1), '#10141a'); paint(g, hull([[0.024, 0.06, 0.178], [-0.03, 0.06, 0.188], [-0.09, 0.058, 0.184]], 0.165), c);
      [-1, 1].forEach(function (s) { [0.012, -0.075].forEach(function (x) { paint(g, 'box', c, [x, 0.145, s * 0.0685], [s * -12, 0, 0], [0.007, 0.06, 0.006]); }); [-0.135, 0.14].forEach(function (x) { use(g, 'dark'); paint(g, 'can', '#17181b', [x, 0.048, s * 0.078], [90, 0, 0], [0.041, 0.032, 0.041]); use(g, 'metal'); paint(g, 'can', '#c6ccd4', [x, 0.048, s * 0.0935], [90, 0, 0], [0.028, 0.004, 0.028]); paint(g, 'can', '#3a3f47', [x, 0.048, s * 0.0962], [90, 0, 0], [0.008, 0.003, 0.008]); });
        use(g, 'gloss'); paint(g, 'bead', '#f3f5f7', [0.219, 0.088, s * 0.06], [0, s * -24, 0], [0.011, 0.01, 0.022]); paint(g, 'bead', '#d8202c', [-0.222, 0.098, s * 0.058], [0, s * 20, 0], [0.009, 0.009, 0.022]); paint(g, 'bead', c, [0.055, 0.136, s * 0.09], 0, [0.012, 0.009, 0.012]); });
      use(g, 'dark'); paint(g, 'box', '#0f1114', [0.23, 0.062, 0], 0, [0.008, 0.02, 0.08]); stamp(p, g, 0, 0.018, 0, 0);
    },
    vernier: function (p) { /* the digital caliper on its wooden stand */
      use(p, 'wood'); paint(p, 'box', '#6e4a2c', [0, 0.018, 0], 0, [0.5, 0.036, 0.22]); [-0.16, 0.14].forEach(function (x) { paint(p, 'box', '#7d5635', [x, 0.08, -0.03], [-22, 0, 0], [0.03, 0.12, 0.045]); });
      var g = newPen(1), i, st = '#c5cad0'; use(g, 'metal'); paint(g, 'box', st, [0.04, 0, 0], 0, [0.56, 0.034, 0.011]); paint(g, 'box', '#8f969f', [0.05, -0.002, 0.0058], 0, [0.52, 0.011, 0.001]);
      [[-0.236, 0], [-0.142, 1]].forEach(function (j) { paint(g, makeGeo([-0.02, 0, 0.006, 0.02, 0, 0.006, j[1] ? -0.02 : 0.02, -0.135, 0.004, j[1] ? -0.008 : 0.008, -0.135, 0.004, -0.02, 0, -0.006, 0.02, 0, -0.006, j[1] ? -0.02 : 0.02, -0.135, -0.004, j[1] ? -0.008 : 0.008, -0.135, -0.004], null, j[1] ? [0, 2, 3, 0, 3, 1, 4, 7, 6, 4, 5, 7, 0, 4, 6, 0, 6, 2, 1, 3, 7, 1, 7, 5] : [0, 3, 2, 0, 2, 1, 4, 6, 7, 4, 5, 6, 0, 4, 7, 0, 7, 3, 1, 2, 6, 1, 6, 5]), j[1] ? '#b4bac2' : st, [j[0], -0.01, j[1] * 0.004]); paint(g, 'cone', st, [j[0] + (j[1] ? -0.008 : 0.008), 0.05, 0], 0, [0.012, 0.075, 0.005]); });
      paint(g, 'box', '#b9bfc7', [-0.06, 0.001, 0.004], 0, [0.2, 0.058, 0.018]); use(g, 'plastic'); paint(g, 'box', '#24272c', [-0.052, 0.004, 0.016], 0, [0.178, 0.078, 0.02]); use(g, 'gloss'); paint(g, 'box', '#a9b7a4', [-0.066, 0.012, 0.0268], 0, [0.118, 0.04, 0.002]);
      use(g, 'dark'); [-0.104, -0.083, -0.05, -0.029].forEach(function (x, n) { paint(g, 'box', '#14181a', [x, 0.012, 0.0282], 0, [0.012, 0.024, 0.001]); if (n !== 1) paint(g, 'box', '#a9b7a4', [x, 0.012, 0.029], 0, [0.006, 0.008, 0.001]); }); use(g, 'plastic'); [['#c2392f', 0.016], ['#d8a02a', -0.012]].forEach(function (b) { paint(g, 'can', b[0], [0.022, b[1], 0.027], [90, 0, 0], [0.009, 0.005, 0.009]); });
      use(g, 'dark'); for (i = 0; i < 10; i++) paint(g, 'box', '#31363d', [0.06 + i * 0.025, 0.011, 0.0062], 0, [0.002, i % 5 ? 0.009 : 0.014, 0.001]); use(g, 'metal'); paint(g, 'can', '#9aa1aa', [0.012, -0.034, 0.006], [90, 0, 0], [0.015, 0.014, 0.015]); paint(g, 'can', '#aab1ba', [-0.02, 0.042, 0.008], 0, [0.008, 0.02, 0.008]);
      stamp(p, g, 0, 0.17, 0.005, 0, -22);
    },
    photo: function (p) {
      var g = newPen(1); use(g, 'wood'); paint(g, 'box', '#5b3d27', [0, 0, 0], 0, [0.46, 0.36, 0.028]); use(g, 'paper'); paint(g, 'box', '#f3f0e8', [0, 0, 0.012], 0, [0.41, 0.31, 0.01]); use(g, 'gloss'); paint(g, 'box', '#8fb7cf', [0, 0.006, 0.016], 0, [0.33, 0.22, 0.006]);
      use(g, 'silk'); [[-0.07, 0.11, '#6f8aa0'], [0.075, 0.08, '#8ca3b4']].forEach(function (m) { paint(g, new T.CylinderGeometry(0, 1, 1, 4, 1), m[2], [m[0], -0.075 + m[1] / 2, 0.017], 0, [0.11, m[1], 0.006]); });
      paint(g, 'box', '#5d7f4d', [0, -0.085, 0.0185], 0, [0.33, 0.038, 0.004]); [[-0.075, '#1e2024'], [-0.025, '#cdc8bc'], [0.025, '#1c2331'], [0.075, '#cdc8bc']].forEach(function (q) { paint(g, 'bead', '#2a1c14', [q[0], -0.008, 0.0205], 0, [0.0125, 0.0155, 0.004]); paint(g, 'bead', '#d9aa88', [q[0], -0.014, 0.0218], 0, [0.0105, 0.012, 0.004]); paint(g, 'ball', q[1], [q[0], -0.058, 0.021], 0, [0.022, 0.034, 0.005]); });
      stamp(p, g, 0, 0.18, 0.02, 0, -12); use(p, 'wood'); paint(p, 'box', '#4a3120', [0, 0.12, -0.09], [18, 0, 0], [0.08, 0.25, 0.014]);
    },
    cup: function (p) {
      var au = '#d9a520'; use(p, 'gloss'); paint(p, 'box', '#1a1512', [0, 0.045, 0], 0, [0.23, 0.09, 0.2]); paint(p, 'box', '#2a221d', [0, 0.094, 0], 0, [0.19, 0.012, 0.165]); use(p, 'gold'); paint(p, 'box', '#d9b45a', [0, 0.046, 0.1005], 0, [0.14, 0.04, 0.003]);
      paint(p, tube([[0.47, 0.136], [0.462, 0.132], [0.4, 0.127], [0.33, 0.104], [0.27, 0.062], [0.235, 0.026], [0.21, 0.017], [0.185, 0.028], [0.165, 0.018], [0.13, 0.03], [0.11, 0.062], [0.1, 0.07]], { na: 28 }), au); paint(p, tube([[0.47, 0.13], [0.4, 0.118], [0.33, 0.09], [0.3, 0.02]], { na: 24, ex: -1 }), '#a87a14');
      [-1, 1].forEach(function (s) { paint(p, limb([[s * 0.128, 0.435, 0, 0.009], [s * 0.18, 0.45, 0, 0.01], [s * 0.205, 0.39, 0, 0.01], [s * 0.165, 0.32, 0, 0.009], [s * 0.095, 0.3, 0, 0.008]], 8, 4), au); }); var st = new T.CylinderGeometry(1, 1, 1, 5); paint(p, st, '#f0d27a', [0, 0.395, 0.1265], [84, 0, 0], [0.03, 0.006, 0.03]);
    },
    lamp: function (p) { /* black desk lamp, warm after dark */
      var k = '#1b1d21'; use(p, 'dark'); paint(p, 'can', k, [0, 0.016, 0], 0, [0.145, 0.032, 0.145]); use(p, 'metal'); paint(p, 'can', '#8d949e', [0, 0.036, 0], 0, [0.03, 0.012, 0.03]); use(p, 'dark'); paint(p, limb([[0, 0.035, 0, 0.012], [-0.1, 0.42, -0.04, 0.012]], 8), k); paint(p, limb([[-0.1, 0.42, -0.04, 0.011], [0.06, 0.8, 0.02, 0.011]], 8), k);
      use(p, 'metal'); paint(p, 'can', '#a4abb5', [-0.1, 0.42, -0.04], [90, 0, 0], [0.022, 0.04, 0.022]); paint(p, 'can', '#a4abb5', [0.06, 0.8, 0.02], [90, 0, 0], [0.018, 0.036, 0.018]); var g = newPen(1); use(g, 'dark'); paint(g, tube([[0.1, 0.028], [0.085, 0.045], [0.03, 0.062], [-0.07, 0.135], [-0.085, 0.138]], { na: 24 }), k); use(g, 'plastic', '#ffb85c'); paint(g, 'can', '#f6e8cc', [0, -0.078, 0], 0, [0.128, 0.006, 0.128]);
      stamp(p, g, 0.085, 0.8, 0.045, 0, -22);
    },
    sign: function (p) { use(p, 'wood'); paint(p, 'box', '#6e4a2c', [0, 0.022, 0], 0, [0.92, 0.044, 0.15]); paint(p, 'box', '#8a6039', [0, 0.155, -0.012], [-10, 0, 0], [0.97, 0.245, 0.028]); },
    tree: function (p) {
      use(p, 'ceramic'); paint(p, tube([[0.62, 0.4], [0.6, 0.412], [0.3, 0.37], [0.03, 0.3], [0, 0.28]], { na: 28 }), '#e8eaea'); paint(p, tube([[0.62, 0.4], [0.55, 0.385]], { na: 28 }), '#d0d4d4'); use(p, 'clay'); paint(p, 'can', '#3c2f27', [0, 0.57, 0], 0, [0.385, 0.03, 0.385]); use(p, 'wood');
      paint(p, limb([[0, 0.55, 0, 0.04], [0.05, 1.1, 0.02, 0.034], [-0.02, 1.7, -0.02, 0.028], [0.02, 2.2, 0, 0.014]], 8, 3), '#6d5240'); paint(p, limb([[0.04, 1.15, 0.02, 0.024], [0.2, 1.5, 0.12, 0.018], [0.26, 1.8, 0.16, 0.01]], 7, 2), '#6d5240'); use(p, 'leaf');
      for (var i = 0; i < 30; i++) { var a = i * 137.5, k = i / 29, y = 1.05 + k * 1.2, o = 0.05, br = i % 5 === 2 && k < 0.8; leaf(p, ['#2c6239', '#3f7f46', '#245531', '#4f8f4c'][i % 4], [Math.sin(a * RAD) * o + (br ? 0.2 : 0), y, Math.cos(a * RAD) * o + (br ? 0.12 : 0)], [20 - k * 62, a, (i % 3 - 1) * 9], [0.4 - k * 0.1, 0.5, 0.58 - k * 0.14], false); }
    },
    light: function (p) {
      use(p, 'dark'); paint(p, 'can', '#1f2226', [0, 0.02, 0], 0, [0.29, 0.04, 0.29]); use(p, 'metal'); paint(p, 'can', '#8d949e', [0, 1.02, 0], 0, [0.017, 2.0, 0.017]); paint(p, 'can', '#a4abb5', [0, 0.05, 0], 0, [0.034, 0.03, 0.034]);
      use(p, 'paper', '#ffb45a'); paint(p, tube([[2.45, 0.24], [2.18, 0.3], [1.92, 0.355]], { na: 28 }), function (y) { return lin(mixHex('#e9dcc2', '#f6efe0', Math.max(0, Math.min(1, (y - 1.9) / 0.5)))); }); paint(p, 'can', '#f3ead8', [0, 2.44, 0], 0, [0.232, 0.008, 0.232]); use(p, 'paper', '#ffcf8a'); paint(p, 'can', '#f6ead2', [0, 1.93, 0], 0, [0.345, 0.008, 0.345]);
      use(p, 'metal'); paint(p, 'can', '#c0a060', [0, 1.925, 0], 0, [0.357, 0.01, 0.357]); paint(p, 'can', '#c5cad0', [0.2, 1.78, 0.1], 0, [0.005, 0.28, 0.005]); paint(p, 'bead', '#c0a060', [0.2, 1.63, 0.1], 0, 0.018);
    },
    drawer: function (p) { /* steel cabinet on wheels */
      use(p, 'plastic'); paint(p, 'box', '#d5d9de', [0, 0.62, 0], 0, [0.98, 1.1, 0.78]); use(p, 'dark'); [[-0.4, -0.3], [0.4, -0.3], [-0.4, 0.3], [0.4, 0.3]].forEach(function (l) { paint(p, 'can', '#22252a', [l[0], 0.035, l[1]], [0, 0, 90], [0.035, 0.03, 0.035]); });
      [0, 1, 2].forEach(function (i) { use(p, 'dark'); paint(p, 'box', '#8b929b', [0, 0.27 + i * 0.35, 0.3885], 0, [0.9, 0.33, 0.006]); use(p, 'plastic'); paint(p, 'box', '#e6e9ec', [0, 0.27 + i * 0.35, 0.397], 0, [0.885, 0.318, 0.02]); use(p, 'metal'); paint(p, limb([[-0.13, 0.33 + i * 0.35, 0.405, 0.008], [-0.13, 0.33 + i * 0.35, 0.435, 0.008], [0.13, 0.33 + i * 0.35, 0.435, 0.008], [0.13, 0.33 + i * 0.35, 0.405, 0.008]], 6), '#9aa1aa'); use(p, 'paper'); paint(p, 'box', '#f7f7f4', [0.3, 0.37 + i * 0.35, 0.408], 0, [0.16, 0.05, 0.003]); });
      use(p, 'metal'); paint(p, 'can', '#aab1ba', [0.4, 1.12, 0.402], [90, 0, 0], [0.018, 0.012, 0.018]); [['#1f4e79', 0.62, 4], ['#8a2f33', 0.54, -7], ['#3f6b4a', 0.48, 10]].forEach(function (b, i) { use(p, 'cloth'); paint(p, 'box', b[0], [-0.1, 1.205 + i * 0.066, 0], [0, b[2], 0], [b[1], 0.064, 0.42]); use(p, 'paper'); paint(p, 'box', '#efebe0', [-0.1, 1.205 + i * 0.066, 0.008], [0, b[2], 0], [b[1] - 0.03, 0.048, 0.414]); });
    },
    shelf: function (p) {
      var w = '#7d5838', C = ['#1f4e79', '#8a3b34', '#2f6f7a', '#b58a3a', '#3f6b4a', '#5b4a78', '#d9d6cd', '#7a2f45'], r, i, k = 0; use(p, 'dark'); [[-0.56, -0.2], [0.56, -0.2], [-0.56, 0.2], [0.56, 0.2]].forEach(function (q) { paint(p, 'box', '#1f2227', [q[0], 1.1, q[1]], 0, [0.035, 2.2, 0.035]); }); [-0.56, 0.56].forEach(function (x) { [0.06, 2.16].forEach(function (y) { paint(p, 'box', '#1f2227', [x, y, 0], 0, [0.035, 0.035, 0.4]); }); });
      use(p, 'wood'); [0.07, 0.62, 1.16, 1.7, 2.18].forEach(function (y) { paint(p, 'box', w, [0, y, 0], 0, [1.1, 0.045, 0.43]); });
      for (r = 0; r < 4; r++) { var x = -0.48, y0 = 0.095 + r * 0.545; for (i = 0; i < 8; i++) { var bw = 0.062 + (k * 7 % 5) * 0.011, h = 0.31 + (k * 5 % 4) * 0.032, tl = r === 0 && i === 7 ? [0, 0, 10] : 0; if (r === 2 && i > 4) break; if (r === 1 && i === 0) { x += 0.3; } use(p, 'cloth'); paint(p, 'box', C[(k * 3 + r) % 8], [x + bw / 2, y0 + h / 2, 0.02], tl, [bw, h, 0.29]); use(p, 'paper'); paint(p, 'box', '#efe9da', [x + bw / 2, y0 + h * 0.72, 0.167], tl, [bw * 0.6, 0.04, 0.003]); if (!tl) paint(p, 'box', '#e9e4d6', [x + bw / 2, y0 + h - 0.002, 0.015], 0, [bw * 0.76, 0.008, 0.27]); x += bw + 0.014; k++; } }
      use(p, 'ceramic'); paint(p, tube([[0.22, 0.03], [0.2, 0.05], [0.13, 0.1], [0.05, 0.085], [0, 0.05]], { na: 20 }), '#4c6b78', [-0.34, 0.645, 0.03]); paint(p, tube([[0.2, 0.1], [0, 0.075]], { na: 20 }), '#eef0f0', [0.27, 1.19, 0.04]); use(p, 'leaf'); for (i = 0; i < 9; i++) leaf(p, i % 2 ? '#3f7f46' : '#2c6239', [0.27, 1.38, 0.04], [i % 2 ? -34 : -4, i * 40, 0], 0.15, false);
    },
    bed: function (p) { /* cushion for the pet */
      use(p, 'fur'); paint(p, 'dome', '#ded5c6', [0, 0.03, 0], 0, [0.5, 0.11, 0.42]); paint(p, new T.TorusGeometry(1, 0.17, 8, 28), '#8b8f96', [0, 0.1, 0], [90, 0, 0], [0.5, 0.43, 0.62]); use(p, 'cloth'); paint(p, 'can', '#6d727a', [0, 0.03, 0], 0, [0.56, 0.06, 0.485]);
      paint(p, 'disc', '#a69c8b', [0, 0.143, 0.02], [-90, 0, 0], [0.075, 0.06, 1]); [[-0.09, -0.045], [-0.034, -0.09], [0.034, -0.09], [0.09, -0.045]].forEach(function (d) { paint(p, 'disc', '#a69c8b', [d[0], 0.141, d[1]], [-90, 0, 0], [0.027, 0.033, 1]); });
    },
    flag: function (p) {
      use(p, 'dark'); paint(p, 'can', '#22252a', [0, 0.03, 0], 0, [0.28, 0.06, 0.28]); use(p, 'metal'); paint(p, 'can', '#c5cad0', [-0.42, 1.32, 0], 0, [0.017, 2.56, 0.017]); paint(p, 'box', '#8d949e', [-0.21, 0.065, 0], 0, [0.46, 0.03, 0.06]); use(p, 'gold'); paint(p, 'ball', '#d9a520', [-0.42, 2.62, 0], 0, 0.036);
      var P = [], N = 20, i, idx = [], z = function (u) { return Math.sin(u * 7.5) * 0.06 * Math.sqrt(u); }; [0.006, -0.006].forEach(function (o) { for (i = 0; i <= N; i++) { var u = i / N; P.push(-0.4 + u * 1.02, 2.5 - u * 0.03, z(u) + o, -0.4 + u * 1.02, 1.74 - u * 0.05, z(u) + o); } });
      for (i = 0; i < N; i++) { var a = i * 2, b = a + 2 * (N + 1); idx.push(a, a + 1, a + 3, a, a + 3, a + 2, b, b + 3, b + 1, b, b + 2, b + 3); } use(p, 'silk'); paint(p, makeGeo(P, null, idx), NAVY);
      [1, -1].forEach(function (s) { [['Q', -0.17], ['E', 0.19]].forEach(function (L) { GLYPH[L[0]].forEach(function (row, r) { row.split('').forEach(function (c, k) { if (c !== '#') return; var x = s * (L[1] + (k - row.length / 2 + 0.5) * 0.074) + 0.09, u = (x + 0.4) / 1.02; paint(p, 'box', '#f4f6f8', [x, 2.27 - r * 0.074, z(u) + s * 0.007], [0, -Math.atan((z(u + 0.02) - z(u - 0.02)) / 0.0408) / RAD, 0], [0.076, 0.076, 0.006]); }); }); }); });
    }
  };
  /* Copies a painted thing: ry = turn in degrees, rx = lean */
  function stamp(to, from, x, y, z, ry, rx) {
    var cy = Math.cos((ry || 0) * RAD), sy = Math.sin((ry || 0) * RAD), cx = Math.cos((rx || 0) * RAD), sx = Math.sin((rx || 0) * RAD), base = to.p.length / 3, i, P = from.p, N = from.n;
    for (i = 0; i < P.length; i += 3) {
      var b = P[i + 1] * cx - P[i + 2] * sx, c = P[i + 1] * sx + P[i + 2] * cx, d = N[i + 1] * cx - N[i + 2] * sx, e = N[i + 1] * sx + N[i + 2] * cx;
      to.p.push(P[i] * cy + c * sy + x, b + y, c * cy - P[i] * sy + z); to.n.push(N[i] * cy + e * sy, d, e * cy - N[i] * sy);
    }
    if (to.r) { for (i = 0; i < from.r.length; i++) to.r.push(from.r[i]); for (i = 0; i < from.e.length; i++) to.e.push(from.e[i]); } if (from.glass) stamp(to.glass || (to.glass = newPen(1)), from.glass, x, y, z, ry, rx);
    for (i = 0; i < from.c.length; i++) to.c.push(from.c[i]); for (i = 0; i < from.i.length; i++) to.i.push(base + from.i[i]);
  }
  function thingPen(id) { if (!thingPens[id]) { var p = newPen(1); THING[id](p); thingPens[id] = p; } return thingPens[id]; }
  function thingTop(id) { var P = thingPen(id), m = P.top, i; if (!m) { for (m = 0, i = 1; i < P.p.length; i += 3) m = Math.max(m, P.p[i]); P.top = m; } return m; }
  function mottoMesh(txt) {
    var cv = D.createElement('canvas'), c = cv.getContext('2d'), f = 92; cv.width = 512; cv.height = 128; txt = txt || MOTTO0;
    c.fillStyle = '#fffaf0'; c.fillRect(0, 0, 512, 128); c.strokeStyle = '#d6a566'; c.lineWidth = 8; c.strokeRect(9, 9, 494, 110); c.fillStyle = '#312e81'; c.textAlign = 'center'; c.textBaseline = 'middle';
    do { f -= 3; c.font = '800 ' + f + 'px "Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif'; } while (f > 24 && c.measureText(txt).width > 456); c.fillText(txt, 256, 70);
    var m = new T.Mesh(new T.PlaneGeometry(0.92, 0.215), new T.MeshBasicMaterial({ map: mkTex(cv, 0, 0, true), toneMapped: false })); m.rotation.order = 'YXZ'; return m;
  }
  function paintDesk(dm, list, motto) {
    var ex = dm.slot.isExec, S = deskSpots(ex), p = newPen(1);
    list.forEach(function (a) {
      var c = spotMid(S, a, ex); stamp(p, thingPen(a[0]), c.x, c.y, c.z, a[2] * 90);
      if (a[0] === 'sign') { var t = mottoMesh(motto), w = a[2] * Math.PI / 2, o = 0.0085; t.rotation.set(-10 * RAD, w, 0); t.position.set(c.x + Math.sin(w) * o, c.y + 0.158, c.z + Math.cos(w) * o); dm.decorGroup.add(t); }
    });
    penMesh(p, dm.decorGroup, true);
  }
  /* What stands on the desk of a person: the own layout, or null for a ready-made set */
  function deskOf(k) {
    if (dress && dress.build && dress.key === k) return dress.desk;
    var a = looks[k] && looks[k].desk || null, b = myPref.deskKey === k ? myPref.desk : null; return a && b ? (b.ts > a.ts ? b : a) : a || b;
  }

  /* --- arranging: the same screen as the mirror (dress.build), seen from above --- */
  var BD_TABS = [{ id: 'top', ico: '🖥️', t: 'บนโต๊ะ' }, { id: 'floor', ico: '🪴', t: 'รอบโต๊ะ' }, { id: 'set', ico: '🎁', t: 'ชุดสำเร็จ' }], gridG = null, bdRay = null;
  function bdPet() { return !!(dress && dress.av.buddy && dress.av.buddy !== 'none'); }
  function bdNew(me) {
    var d = dress, o = deskOf0(d.key), ex = d.slot.isExec; d.S = deskSpots(ex);
    d.desk = { ts: o ? o.ts : 0, on: !!(o && o.on), it: fitDesk(o ? o.it : [], ex, bdPet()), m: o ? o.m : '' }; d.baseDesk = JSON.stringify(d.desk); d.sel = -1; d.grab = -1; d.hist = []; d.tab = 'top'; d.view = 'top'; d.hid = [];
    deskMeshes[d.key].group.traverse(function (n) { if (n.isSprite && n.visible) { n.visible = false; d.hid.push(n); } }); /* the name sign would cover the desk */
  }
  function deskOf0(k) { var d = dress, o; dress = null; o = deskOf(k); dress = d; return o; }
  function bdEnd(d) { d.hid.forEach(function (n) { n.visible = true; }); if (gridG) { scene.remove(gridG); disposeObj3D(gridG); gridG = null; } }
  function bdKeep() { var d = dress; d.hist.push(JSON.stringify([d.desk, d.av.deskStyle])); if (d.hist.length > 40) d.hist.shift(); }
  function bdUndo() { var d = dress, o = d.hist.pop(); if (!o) return; o = JSON.parse(o); d.desk = o[0]; d.av.deskStyle = o[1]; d.sel = -1; bdShow(); }
  function bdShow(quiet) { /* after every change: the desk, the squares, the panel */
    var d = dress, me = meA(); if (me) redress(me); bdGrid(); if (d.ask) { d.ask = false; drFoot(); } if (!quiet) { drSync(); bdTools(); }
  }
  function bdAdd(id) {
    var d = dress, i = -1, p; if (d.desk.on) d.desk.it.forEach(function (a, n) { if (a[0] === id) i = n; });
    if (i >= 0) { d.sel = i; bdShow(); return; }
    var was = d.desk.on; if (!was) d.desk.it.forEach(function (a, n) { if (a[0] === id) i = n; });
    p = i >= 0 ? 0 : firstFree(d.S, d.desk.it, bdPet(), id, 0, -1); if (p < 0) { say('ที่เต็มแล้ว เก็บของบางชิ้นก่อน แล้วค่อยวางชิ้นนี้'); return; }
    bdKeep(); if (i < 0) { i = d.desk.it.length; d.desk.it.push([id, p, 0]); } d.desk.on = true; d.sel = i; bdShow(); if (id === 'sign') { var m = q('#viewVOffice #voMotto'); if (m) m.scrollIntoView({ block: 'nearest' }); }
  }
  function bdMove(i, p, held) { /* held = the finger is still down: one step back for the whole way */
    var d = dress, a = d.desk.it[i]; if (!a || a[1] === p || itemOf(a[0]).at === 'mat') return false; if (itemOf(a[0]).w && !canStand(d.S, d.desk.it, bdPet(), a[0], p, a[2], i)) { var q0 = a[2] % 2 ? p - 8 : p - 1; if (q0 === a[1] || !canStand(d.S, d.desk.it, bdPet(), a[0], q0, a[2], i)) return false; p = q0; }
    if (!canStand(d.S, d.desk.it, bdPet(), a[0], p, a[2], i)) return false; if (!held || !d.moved) bdKeep(); d.moved = true; a[1] = p; bdShow(held); return true;
  }
  function bdTurn() {
    var d = dress, a = d.desk.on && d.desk.it[d.sel], r, p; if (!a || itemOf(a[0]).at === 'mat') return; r = (a[2] + 1) % 4; p = a[1];
    if (!canStand(d.S, d.desk.it, bdPet(), a[0], p, r, d.sel)) p = [p, p - 8, p - 1, p + 1].filter(function (n) { return canStand(d.S, d.desk.it, bdPet(), a[0], n, r, d.sel); })[0];
    if (p == null) { r = (a[2] + 2) % 4; p = a[1]; } /* no room across: turn it round */
    bdKeep(); a[1] = p; a[2] = r; bdShow();
  }
  function bdDrop() { var d = dress; if (!d.desk.on || !d.desk.it[d.sel]) return; bdKeep(); d.desk.it.splice(d.sel, 1); d.sel = -1; bdShow(); }
  function bdStep(dx, dz) { /* arrow keys: the nearest free place in that direction */
    var d = dress, a = d.desk.on && d.desk.it[d.sel], best = -1, bs = 1e9; if (!a || itemOf(a[0]).at === 'mat') return; var c = d.S[a[1]];
    Object.keys(d.S).map(Number).forEach(function (n) { var s = d.S[n], fx = (s.x - c.x) * dx + (s.z - c.z) * dz, sd = Math.abs((s.x - c.x) * dz) + Math.abs((s.z - c.z) * dx); if (n === a[1] || fx < 0.12 || sd > fx * 2.4 || !canStand(d.S, d.desk.it, bdPet(), a[0], n, a[2], d.sel)) return; if (fx + sd * 1.6 < bs) { bs = fx + sd * 1.6; best = n; } });
    if (best >= 0) bdMove(d.sel, best);
  }
  /* The glowing squares: free = blue, the picked thing = yellow, in use = faint. Two meshes for all of them */
  function bdGrid() {
    var d = dress, s = d.slot, sel = d.desk.on ? d.desk.it[d.sel] : null, F = [[], []], C = [[], []], list = d.desk.on ? d.desk.it : [], floor = d.tab === 'floor', id = sel && sel[0], t = takenBy(d.S, list, bdPet(), -1, id), mine = sel && itemOf(id).at !== 'mat' ? spotsFor(d.S, itemOf(id), sel[1], sel[2]) : [];
    if (gridG) { scene.remove(gridG); disposeObj3D(gridG); gridG = null; } if (d.tab === 'set') return;
    function quad(k, x0, x1, z0, z1, y, c) { F[k].push(x0, y, z1, x1, y, z1, x1, y, z0, x0, y, z1, x1, y, z0, x0, y, z0); for (var n = 0; n < 6; n++) C[k].push(c[0], c[1], c[2]); }
    Object.keys(d.S).map(Number).forEach(function (n) {
      var c = d.S[n]; if (!!c.floor !== floor) return; var on = (mine || []).indexOf(n) >= 0, full = !on && t[n] !== undefined, no = !on && !full && sel && itemOf(id).at !== 'mat' && (c.low && !itemOf(id).low), k = lin(on ? '#facc15' : full || no ? '#94a3b8' : '#38bdf8'), w = c.w / 2 - 0.025, h = c.d / 2 - 0.025, b = floor ? 0.045 : 0.022, y = c.y + (floor ? 0.035 : 0.022);
      quad(0, c.x - w, c.x + w, c.z - h, c.z + h, y, k); quad(1, c.x - w, c.x + w, c.z - h, c.z - h + b, y + 0.002, k); quad(1, c.x - w, c.x + w, c.z + h - b, c.z + h, y + 0.002, k); quad(1, c.x - w, c.x - w + b, c.z - h, c.z + h, y + 0.002, k); quad(1, c.x + w - b, c.x + w, c.z - h, c.z + h, y + 0.002, k);
    });
    gridG = new T.Group(); [0.3, 0.95].forEach(function (o, k) { var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(F[k], 3)); g.setAttribute('color', new T.Float32BufferAttribute(C[k], 3)); gridG.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: o, depthWrite: false, toneMapped: false }))); });
    gridG.position.set(s.x, 0.22, s.z); scene.add(gridG);
  }
  function bdPoint(e) { /* the pointer in the desk's own coordinates */
    var r = q('#viewVOffice .vo-cv').getBoundingClientRect(); raycaster.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), camera);
    if (!bdRay) bdRay = new T.Ray(); bdRay.copy(raycaster.ray); bdRay.origin.sub(_v3Tmp.set(dress.slot.x, 0.22, dress.slot.z)); return bdRay;
  }
  function bdHit(e) { /* the thing under the pointer; small things get a finger-wide edge */
    var d = dress, R = bdPoint(e), best = -1, bd = 1e9, b = new T.Box3(), v = new T.Vector3(); if (!d.desk.on || d.tab === 'set') return -1;
    d.desk.it.forEach(function (a, i) {
      var it = itemOf(a[0]); if ((it.at === 'floor') !== (d.tab === 'floor')) return; var c = spotMid(d.S, a, d.slot.isExec), w = it.at === 'mat' ? 0.95 : it.at === 'floor' ? 0.55 : it.w ? 0.5 : 0.22, h = it.at === 'mat' ? 0.38 : it.at === 'floor' ? 0.5 : it.w ? 0.14 : 0.2; if (a[2] % 2) { var x = w; w = h; h = x; }
      b.min.set(c.x - w, c.y, c.z - h); b.max.set(c.x + w, c.y + Math.max(0.03, thingTop(a[0])), c.z + h); if (!R.intersectBox(b, v)) return; var l = v.distanceTo(R.origin) + (it.at === 'mat' ? 50 : 0); if (l < bd) { bd = l; best = i; }
    }); return best;
  }
  function bdSpot(e) { /* the square under the pointer */
    var d = dress, R = bdPoint(e), fl = d.tab === 'floor', y = fl ? 0 : d.S[Object.keys(d.S)[0]].y, k = (y - R.origin.y) / R.direction.y, x = R.origin.x + R.direction.x * k, z = R.origin.z + R.direction.z * k, best = -1, bs = 1; if (k <= 0 || d.tab === 'set') return -1;
    Object.keys(d.S).map(Number).forEach(function (n) { var s = d.S[n]; if (!!s.floor !== fl) return; var u = Math.max(Math.abs(x - s.x) / (s.w * 0.62), Math.abs(z - s.z) / (s.d * 0.62)); if (u < bs) { bs = u; best = n; } }); return best;
  }
  function bdTap(e) {
    var d = dress, i = bdHit(e), p = bdSpot(e); if (i >= 0 && !(itemOf(d.desk.it[i][0]).at === 'mat' && d.sel >= 0 && d.sel !== i && p >= 0)) { d.sel = d.sel === i ? -1 : i; bdShow(); return; }
    if (d.desk.on && d.desk.it[d.sel] && p >= 0) { if (!bdMove(d.sel, p)) say(d.S[p].low && !itemOf(d.desk.it[d.sel][0]).low ? 'ช่องหน้าจอวางได้เฉพาะของเตี้ย' : 'ช่องนี้ไม่ว่าง'); return; }
    if (d.sel >= 0) { d.sel = -1; bdShow(); } else if (p >= 0 && d.tab !== 'set') say('เลือกของจากคลังก่อน แล้วค่อยแตะช่องเพื่อย้าย');
  }
  function bdDrag(e) { var d = dress, p = bdSpot(e); if (d.sel !== d.grab) { d.sel = d.grab; bdShow(); } if (p >= 0) bdMove(d.grab, p, true); }
  function bdUp() { var d = dress; if (d.grab >= 0 && d.moved) { drSync(); bdTools(); } d.grab = -1; d.moved = false; }
  function bdKey(e) {
    var k = e.key, c = e.code, d = dress;
    if ((e.ctrlKey || e.metaKey) && c === 'KeyZ' && !e.shiftKey && !e.altKey) { e.preventDefault(); bdUndo(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || d.sel < 0) return;
    var a = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
    if (a) { e.preventDefault(); bdStep(a[0], a[1]); } else if (c === 'KeyR') { e.preventDefault(); if (!e.repeat) bdTurn(); } else if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); if (!e.repeat) bdDrop(); }
  }
  function bdTools() { /* the round buttons under the picture */
    var d = dress, bx = q('#viewVOffice .vo-tools'), a = d.desk.on && d.desk.it[d.sel], mat = a && itemOf(a[0]).at === 'mat'; if (!bx) return;
    q('span', bx).textContent = a ? itemOf(a[0]).t : d.tab === 'set' ? 'ลากเพื่อหมุนกล้อง' : 'แตะของเพื่อเลือก'; q('[data-bd="turn"]', bx).disabled = !a || mat; q('[data-bd="drop"]', bx).disabled = !a; q('[data-bd="undo"]', bx).disabled = !d.hist.length;
  }
  function bdBody(id) {
    var d = dress, px = Math.round(76 * Math.min(2, W.devicePixelRatio || 1)), card = function (k, v, t) { return '<button type="button" class="vo-dr-card" data-dr-k="' + k + '" data-dr-v="' + v + '"><canvas width="' + px + '" height="' + px + '" aria-hidden="true"></canvas><span>' + t + '</span></button>'; };
    if (id === 'set') return '<section data-dr-g="deskStyle"><h5 id="voDrG-set">ชุดสำเร็จ</h5><div class="vo-dr-cards" role="group" aria-labelledby="voDrG-set">' + DESK_STYLES.map(function (s) { return card('deskStyle', s.id, s.label); }).join('') + '</div><p>เลือกแล้วของที่จัดเองจะถูกพักไว้ ไม่หาย</p><div class="vo-bd-mw"><button type="button" class="vo-bd-mine" data-bd="mine">🛠️ ใช้โต๊ะที่จัดเอง</button></div></section>';
    var fl = id === 'floor', own = DESK_ITEMS.filter(function (x) { return (x.at === 'floor') === fl; });
    return '<section><h5 id="voDrG-it">' + (fl ? 'ของรอบโต๊ะ' : 'ของบนโต๊ะ') + '</h5><p class="vo-bd-tip"></p><div class="vo-dr-cards" role="group" aria-labelledby="voDrG-it">' + own.map(function (x) { return card('item', x.id, x.t); }).join('') + '</div></section>' +
      (fl ? '' : '<section class="vo-bd-motto"><label for="voMotto">ข้อความบนป้ายคติ</label><input id="voMotto" type="text" maxlength="' + MOTTO_MAX + '" placeholder="' + MOTTO0 + '" autocomplete="off"><p>ทุกคนในทีมเห็นป้ายนี้ ห้ามใส่ข้อมูลลูกค้าหรือข้อมูลภายใน</p></section>');
  }
  function bdSync(box) {
    var d = dress, on = {}, m = q('#voMotto', box), tip = q('.vo-bd-tip', box), mine = q('[data-bd="mine"]', box); if (d.desk.on) d.desk.it.forEach(function (a) { on[a[0]] = 1; });
    qa('[data-dr-k]', box).forEach(function (b) { var v = b.getAttribute('data-dr-v'), it = b.getAttribute('data-dr-k') === 'item', p = String(it ? !!on[v] : !d.desk.on && d.av.deskStyle === v); if (b.getAttribute('aria-pressed') !== p) b.setAttribute('aria-pressed', p); b.classList.toggle('sel', it && !!on[v] && !!d.desk.it[d.sel] && d.desk.it[d.sel][0] === v); });
    if (m) { q('.vo-bd-motto', box).hidden = !on.sign; if (D.activeElement !== m && m.value !== d.desk.m) m.value = d.desk.m; }
    if (tip) { var s = d.desk.on || d.av.deskStyle === 'minimal' ? (d.tab === 'floor' ? 'แตะเพื่อวาง แล้วแตะจุดบนพื้นเพื่อย้าย' : 'แตะเพื่อวาง แล้วแตะช่องบนโต๊ะเพื่อย้าย') : 'ตอนนี้ใช้ชุดสำเร็จอยู่ วางของชิ้นแรกแล้วจะเปลี่ยนเป็นโต๊ะที่จัดเอง'; if (tip.textContent !== s) tip.textContent = s; }
    if (mine) mine.parentNode.classList.toggle('off', d.desk.on || !d.desk.it.length); /* another script of the site takes "hidden" off buttons */
  }
  function bdPick(k, v) {
    var d = dress; if (k === 'item') { bdAdd(v); return; }
    if (!d.desk.on && d.av.deskStyle === v) return; bdKeep(); d.desk.on = false; d.av.deskStyle = v; d.sel = -1; bdShow();
  }
  function onBuild(e) {
    var b = e.target.closest('[data-bd]'), k; if (!b || !dress || !dress.build || b.disabled) return; k = b.getAttribute('data-bd');
    if (k === 'turn') bdTurn(); else if (k === 'drop') bdDrop(); else if (k === 'undo') bdUndo(); else if (k === 'mine') { bdKeep(); dress.desk.on = true; bdShow(); }
  }
  function onMotto(e) { var d = dress; if (!d || !d.build || e.target.id !== 'voMotto') return; if (!d.typing) { bdKeep(); d.typing = 1; } d.desk.m = cleanMotto(e.target.value); clearTimeout(d.tt); d.tt = setTimeout(function () { if (dress === d) bdShow(); }, 160); }
  function onMottoEnd(e) { if (dress && e.target.id === 'voMotto') { dress.typing = 0; e.target.value = dress.desk.m; } }

  /* ---------- v281: dressing up in front of a mirror ----------
     The avatar is only SHOWN beside its desk, facing us. Its real place, its route and what the team sees stay as they are until ✔ is pressed. */
  var dress = null, offX = 0, offY = 0;
  /* What the camera shows for each group: y middle, h and w = what must fit, p = tilt; s 1 = the avatar stands next to the friend; near = how much in front of the middle is still drawn */
  var VIEWS = {
    outfit: { y: 1.56, h: 3.0, w: 1.9, p: 0.05 }, hair: { y: 2.52, h: 1.25, w: 1.25, p: 0.03 }, hat: { y: 2.58, h: 1.3, w: 1.3, p: 0.03 }, prop: { y: 1.7, h: 2.3, w: 1.9, p: 0.06 },
    buddy: { y: 1.62, h: 3.3, w: 3.1, p: 0.1, s: 1, x: 3.42, z: 1.9 }, desk: { y: 1.5, h: 3.1, w: 5.3, p: 0.4, s: 1, x: 0, z: 0.3, near: 4.2 },
    /* arranging the desk; X = the larger desk with the side table */
    top: { y: 1.5, h: 3.4, w: 7.0, p: 0.96, s: 1, x: -0.4, z: 0.35, near: 2.8 }, topX: { y: 1.45, h: 3.6, w: 7.7, p: 0.98, s: 1, x: -0.55, z: 0.35, near: 3 },
    floor: { y: 0.9, h: 5.0, w: 9.6, p: 0.66, s: 1, x: 0, z: 0.8, near: 5 }, floorX: { y: 0.9, h: 6, w: 12.6, p: 0.66, s: 1, x: -0.3, z: 0.9, near: 5 }
  };
  var VIEW_OF = { hairStyle: 'hair', hairCol: 'hair', outfit: 'outfit', shirt: 'outfit', pants: 'outfit', hat: 'hat', glasses: 'hat', prop: 'prop', buddy: 'buddy', deskStyle: 'desk' };
  var DR_TABS = [
    { id: 'fit', ico: '👕', t: 'ชุด', g: [['outfit', 'แบบชุด', AV_FITS], ['shirt', 'สีเสื้อ', AV_SHIRTS], ['pants', 'กางเกง', AV_PANTS]] },
    { id: 'hair', ico: '💇', t: 'ผม', g: [['hairStyle', 'ทรงผม', AV_HAIRS], ['hairCol', 'สีผม', AV_HAIR_COLS]] },
    { id: 'gear', ico: '🎒', t: 'ของใช้', g: [['hat', 'หมวก', AV_HATS, 'เข้าพื้นที่ผลิตจะใส่ชุดคลุม แก๊ป และฮูดให้เอง'], ['glasses', 'แว่นตา', [{ id: '0', label: 'ไม่ใส่' }, { id: '1', label: 'ใส่แว่น' }]], ['prop', 'ของถือ', AV_PROPS, 'อัตโนมัติ: หน้าไลน์ถือแฟ้ม โรงอาหารถือกาแฟ']] },
    { id: 'desk', ico: '🐾', t: 'โต๊ะ', g: [['buddy', 'เพื่อนข้างโต๊ะ', AV_PETS, 'คลิกที่เพื่อนในออฟฟิศได้ มีหัวใจลอย'], ['deskStyle', 'ของบนโต๊ะ', DESK_STYLES]] }
  ];
  var OWN_HAT = { santa: 'santa', happi: 'band' }, FIT_COL = { suit: 'สีเนกไท', esd: 'สีแถบ', shop: 'สีสายคล้องบัตร', shopL: 'สีสายคล้องบัตร', polo: 'สีสายคล้องบัตร' };
  function drSpot() { var s = dress.slot; return VIEWS[dress.view].s ? { x: s.x + 4, z: s.z + 1.5 } : { x: s.x + 1.7, z: s.z + 4.1 }; }
  function drDirty() { return !!dress && (JSON.stringify(dress.av) !== dress.base || (!!dress.build && JSON.stringify(dress.desk) !== dress.baseDesk)); }

  function toggleCustom(open) { if (open && !dress) openMirror(); else if (!open) closeMirror(); }
  function openMirror(build) {
    if (isViewerRole()) { say(build ? '🔒 บัญชีดูอย่างเดียวจัดโต๊ะไม่ได้' : '🔒 บัญชีดูอย่างเดียวแต่งตัวไม่ได้'); return; }
    var me = meA(), dm = me && deskMeshes[me.deskKey], vw = D.getElementById('viewVOffice'), n = performance.now();
    if (!renderer || !dm) { say('ยังไม่พบตัวละครของคุณในทีม ลองล็อกอินแล้วเปิดใหม่อีกครั้ง'); return; }
    if (play && play.type !== 'gemba') endPlay(true);
    toggleSide(false); if (chatOpen) toggleMiniChat(false); closeScreenModal();
    keys.up = keys.down = keys.left = keys.right = 0; joyVec.x = joyVec.y = 0; drag.down = false;
    var av = {}, dir = new T.Vector3(); Object.keys(AV0).forEach(function (k) { av[k] = me.look[k]; }); camera.getWorldDirection(dir);
    dress = { key: me.deskKey, slot: dm.slot, own: charAppearance(me.nick, me.color, null), av: av, base: JSON.stringify(av), tab: 'fit', view: 'outfit', yaw: motionOn() ? -1.3 : 0, tyaw: 0, tilt: 0, zoom: 1, hop: 0, ph: 0, t0: n, from: camera.position.clone(), look0: camera.position.clone().addScaledVector(dir, 8), cam: null, area: null, ask: false };
    if (build) { dress.build = true; bdNew(me); }
    var s = drSpot(); dress.x = s.x; dress.z = s.z; dress.look0.y = Math.max(0.5, dress.look0.y); showCustom = !build;
    var goal = new T.Vector3(s.x, 2, s.z + 6), far = dress.from.distanceTo(goal); if (far > 12) dress.from.sub(goal).multiplyScalar(12 / far).add(goal); /* always a short move, never a flight across the campus */
    vw.classList.add('vo-dress'); vw.classList.toggle('vo-build', !!build); q('.vo-hd', vw).inert = true; q('.vo-dr', vw).classList.add('open');
    renderCustomizer(); mirrorArea(); updateDockToggles(); if (build) bdShow();
    setTimeout(function () { var b = dress && q('#viewVOffice .vo-dr-tabs .on'); if (b) b.focus({ preventScroll: true }); }, 40);
  }
  function closeMirror() {
    var d = dress, vw = D.getElementById('viewVOffice'); if (!d) return; dress = null; showCustom = false; if (d.build) { clearTimeout(d.tt); bdEnd(d); } cardTodo = []; cardPics = {};
    var box = q('.vo-dr', vw), had = box.contains(D.activeElement); box.classList.remove('open'); box.innerHTML = ''; vw.classList.remove('vo-dress', 'vo-build'); q('.vo-hd', vw).inert = false;
    var me = meA(), e = me && actorMeshes[me.id], c = d.cam; if (e) e.labelSprite.visible = true; if (me) redress(me);
    camera.near = 0.25; camera.updateProjectionMatrix();
    if (c && camMode === 'orbit') { camRig.tx = c.x; camRig.tz = c.z; camRig.dist = c.dist; camRig.pitch = c.p; camRig.yaw = camRig.tyaw + turnTo(camRig.tyaw, 0); } /* glides back to the view from before */
    else cam3.x = null;
    updateDockToggles(); setTimeout(pruneFaces, 1500);
    if (had) { var b = q('[data-vo-pop="menu"]', vw); if (b) b.focus({ preventScroll: true }); }
  }
  function pruneFaces() { /* trying ten colours leaves twenty face pictures behind */
    if (!scene || dress) return; var used = {}, keep = function (t) { if (t) used[t.uuid] = 1; };
    scene.traverse(function (n) { if (n.material && n.material.map) keep(n.material.map); });
    Object.keys(actorMeshes).map(function (k) { return actorMeshes[k]; }).concat(qcNpcMeshes.map(function (n) { return n.av; })).forEach(function (e) { keep(e.face); keep(e.lids); });
    Object.keys(faceTexCache).forEach(function (k) { if (!used[faceTexCache[k].uuid]) { faceTexCache[k].dispose(); delete faceTexCache[k]; } });
  }
  function askClose() {
    if (!drDirty()) { closeMirror(); return; }
    dress.ask = !dress.ask; drFoot(); var b = q('#viewVOffice .vo-dr-ft .pri'); if (b) b.focus({ preventScroll: true });
  }
  async function saveDress() {
    var d = dress, av = cleanAv(d.av), s = looks[d.key], mine = !myPref.avKey || myPref.avKey === d.key;
    var dk = myPref.deskKey === d.key && myPref.desk && !(s && s.desk && s.desk.ts >= myPref.desk.ts) ? myPref.desk : null; /* a desk that did not reach the cloud last time goes along */
    if (!drDirty() && s && mine && (myPref.avTs || 0) <= s.ts && !dk) { closeMirror(); return; } /* nothing new */
    var ts = Math.max(Date.now(), s ? s.ts + 1 : 0); myPref.av = Object.assign({}, AV0, av); myPref.avTs = ts; myPref.avKey = d.key;
    if (d.build && drDirty()) { dk = cleanDesk(d.desk); dk.ts = ts; myPref.desk = dk; myPref.deskKey = d.key; } savePref();
    closeMirror(); var me = meA(); if (me) spawnFloatEmoji(me.id, '✨');
    var ok = await Promise.race([pushLook(d.key, av, ts, dk), new Promise(function (r) { setTimeout(function () { r('slow'); }, 12000); })]);
    if (d.build) say(ok === true ? '🛠️ ใช้โต๊ะใหม่แล้ว ทีมเห็นโต๊ะนี้แม้คุณออฟไลน์' : ok ? '⏳ เน็ตช้า โต๊ะใหม่อยู่ในเครื่องนี้แล้ว กำลังส่งขึ้น Cloud ต่อ' : '⚠️ บันทึกขึ้น Cloud ไม่สำเร็จ โต๊ะใหม่อยู่เฉพาะเครื่องนี้ก่อน เปิด 🛠️ จัดโต๊ะ แล้วกด ✔ อีกครั้งเมื่อเน็ตกลับมา');
    else say(ok === true ? '👕 ใช้ชุดใหม่แล้ว ทีมเห็นชุดนี้แม้คุณออฟไลน์' : ok ? '⏳ เน็ตช้า ชุดใหม่อยู่ในเครื่องนี้แล้ว กำลังส่งขึ้น Cloud ต่อ' : '⚠️ บันทึกขึ้น Cloud ไม่สำเร็จ ชุดใหม่อยู่เฉพาะเครื่องนี้ก่อน เปิด 🎨 แต่งตัว แล้วกด ✔ อีกครั้งเมื่อเน็ตกลับมา');
    pushMyLive(true);
  }

  /* The panel */
  function drVal(k) { var v = dress.av[k]; return k === 'glasses' ? (v ? '1' : '0') : v; }
  function renderCustomizer() {
    var d = dress, box = q('#viewVOffice .vo-dr'); if (!d || !box) return;
    box.innerHTML = '<div class="vo-dr-hd"><h4>' + (d.build ? '🛠️ จัดโต๊ะ' : '🎨 แต่งตัว') + '</h4><div class="vo-dr-tabs" role="tablist" aria-label="หมวด">' + drTabs().map(function (t) { return '<button type="button" role="tab" id="voDrT-' + t.id + '" aria-controls="voDrP" data-dr-tab="' + t.id + '"><b aria-hidden="true">' + t.ico + '</b><span>' + t.t + '</span></button>'; }).join('') + '</div><button type="button" class="vo-x" data-dr="close" aria-label="ปิดแต่งตัว">✕</button></div>' +
      '<div class="vo-dr-bd" role="tabpanel" id="voDrP"></div><div class="vo-dr-ft"></div>';
    drTab(d.tab); drFoot();
  }
  function drTabs() { return dress && dress.build ? BD_TABS : DR_TABS; }
  function drTab(id) {
    var d = dress, t = drTabs().filter(function (x) { return x.id === id; })[0], bd = q('#viewVOffice .vo-dr-bd'), px = Math.round(76 * Math.min(2, W.devicePixelRatio || 1)); d.tab = id; d.view = d.build ? (id === 'floor' ? 'floor' : 'top') + (d.slot.isExec ? 'X' : '') : VIEW_OF[t.g[0][0]];
    if (d.build && d.desk.on && d.desk.it[d.sel] && (itemOf(d.desk.it[d.sel][0]).at === 'floor') !== (id === 'floor')) d.sel = -1;
    qa('#viewVOffice .vo-dr-tabs [role="tab"]').forEach(function (b) { var on = b.getAttribute('data-dr-tab') === id; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; }); /* bootstrap-v98 sets aria-selected on every tab from the class on */
    bd.setAttribute('aria-labelledby', 'voDrT-' + id); bd.scrollTop = 0;
    if (d.build) { bd.innerHTML = bdBody(id); bdGrid(); bdTools(); drSync(); return; }
    bd.innerHTML = t.g.map(function (g) {
      var k = g[0], col = k === 'shirt' || k === 'hairCol' || k === 'pants', list = g[2];
      if (k === 'deskStyle' && (deskOf(d.key) || {}).on) return '<section><h5>' + g[1] + '</h5><p>ตอนนี้ใช้โต๊ะที่คุณจัดเอง เปลี่ยนได้ที่ ☰ เมนู → 🛠️ จัดโต๊ะ</p></section>';
      if (col && k !== 'pants' && !list.some(function (c) { return c[0] === d.own[k]; })) list = [[d.own[k], 'สีเดิมของคุณ']].concat(list);
      return '<section data-dr-g="' + k + '"><h5 id="voDrG-' + k + '">' + g[1] + '</h5><div class="' + (col ? 'vo-dr-sws' : 'vo-dr-cards') + '" role="group" aria-labelledby="voDrG-' + k + '">' + list.map(function (o) {
        return col ? '<button type="button" class="vo-dr-sw" data-dr-k="' + k + '" data-dr-v="' + o[0] + '" style="--c:' + o[0] + '" title="' + o[1] + '" aria-label="' + o[1] + '"></button>'
          : '<button type="button" class="vo-dr-card" data-dr-k="' + k + '" data-dr-v="' + o.id + '"><canvas width="' + px + '" height="' + px + '" aria-hidden="true"></canvas><span>' + o.label + '</span></button>';
      }).join('') + '</div>' + (g[3] ? '<p>' + g[3] + '</p>' : '') + '</section>';
    }).join('');
    drSync();
  }
  /* Marks the choice in place, so the keyboard focus stays where it is */
  function drSync() {
    var d = dress, box = q('#viewVOffice .vo-dr');
    if (d.build) bdSync(box); else qa('[data-dr-k]', box).forEach(function (b) { var on = String(drVal(b.getAttribute('data-dr-k')) === b.getAttribute('data-dr-v')); if (b.getAttribute('aria-pressed') !== on) b.setAttribute('aria-pressed', on); });
    var sc = q('[data-dr-g="shirt"]', box); if (sc) { sc.hidden = d.av.outfit === 'santa'; q('h5', sc).textContent = FIT_COL[d.av.outfit] || 'สีเสื้อ'; }
    var pc = q('[data-dr-g="pants"]', box), ft = FIT[d.av.outfit] || FIT.polo; if (pc) { pc.hidden = !!ft.own; q('[data-dr-v=""]', pc).style.setProperty('--c', ft.pants || d.own.pants0); } /* the first one shows what goes with the outfit */
    cardTodo = [];
    qa('.vo-dr-card canvas', box).forEach(function (cv) {
      var b = cv.parentNode, k = b.getAttribute('data-dr-k'), v = b.getAttribute('data-dr-v'), a = d.av, key = k + '|' + v + '|' + (k === 'hairStyle' ? a.hairCol : k === 'outfit' ? a.shirt + (a.pants || '') : k === 'hat' || k === 'glasses' ? a.hairStyle + a.hairCol + a.shirt : '');
      cv._k = key; if (cv._done === key) return;
      if (cardPics[key]) { cv.getContext('2d').drawImage(cardPics[key], 0, 0); cv._done = key; } else cardTodo.push({ cv: cv, key: key, k: k, v: v });
    });
  }
  function drFoot() {
    var d = dress, ft = q('#viewVOffice .vo-dr-ft'), h = d.ask ? '<p role="alert">' + (d.build ? 'โต๊ะ' : 'ชุด') + 'ใหม่ยังไม่ได้ใช้ จะใช้เลยไหม</p>' : '<p>ลองได้ตามใจ ทีมยังไม่เห็นจนกว่าจะกด ✔</p>';
    h += '<button type="button" class="pri" data-dr="save">✔ ใช้' + (d.build ? 'โต๊ะ' : 'ชุด') + 'นี้</button><button type="button" data-dr="drop">' + (d.ask ? 'ไม่ใช้' : 'ยกเลิก') + '</button>';
    if (ft._h !== h) { ft._h = h; ft.innerHTML = h; }
  }
  function drPick(k, v) {
    if (dress.build) { bdPick(k, v); return; }
    var d = dress, me = meA(), was = d.av.outfit; if (!me) return; d.view = VIEW_OF[k];
    if (drVal(k) !== v) {
      d.av[k] = k === 'glasses' ? v === '1' : v;
      if (k === 'outfit') { /* Santa and happi bring their own hat along and take it away again */
        if (OWN_HAT[was] && d.av.hat === OWN_HAT[was]) d.av.hat = 'none';
        if (OWN_HAT[v] && d.av.hat === 'none') d.av.hat = OWN_HAT[v];
      }
      redress(me); d.hop = performance.now(); if (k === 'buddy') petBuddy(d.key);
    }
    if (d.ask) { d.ask = false; drFoot(); } drSync();
  }
  function onDress(e) {
    var b = e.target.closest('button'), k; if (!b || !dress) return;
    if (b.hasAttribute('data-dr-k')) { drPick(b.getAttribute('data-dr-k'), b.getAttribute('data-dr-v')); return; }
    if (b.hasAttribute('data-dr-tab')) { drTab(b.getAttribute('data-dr-tab')); return; }
    k = b.getAttribute('data-dr');
    if (k === 'save') saveDress(); else if (k === 'drop') closeMirror(); else if (k === 'close') askClose(); else if (k === 'left' || k === 'right') dress.tyaw += k === 'left' ? -Math.PI / 4 : Math.PI / 4;
  }
  function onDressKey(e) { /* arrows walk along the tabs */
    var t = e.target; if (!dress || !t.getAttribute || t.getAttribute('role') !== 'tab') return;
    var i = drTabs().map(function (x) { return x.id; }).indexOf(t.getAttribute('data-dr-tab')), n = drTabs().length, j = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i + n - 1) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
    if (i < 0 || j < 0) return; e.preventDefault(); e.stopPropagation(); drTab(drTabs()[j].id); q('#voDrT-' + drTabs()[j].id).focus();
  }

  /* The part of the picture that the panel leaves free; the avatar stands in its middle */
  function mirrorArea() {
    var st = q('#viewVOffice .vo-stage'), bx = q('#viewVOffice .vo-dr'), tn = q('#viewVOffice .vo-turn'); if (!dress || !st || !bx) return;
    var s = st.getBoundingClientRect(), b = bx.getBoundingClientRect(), side = b.left - s.left > s.width * 0.25, w = side ? b.left - s.left : s.width, h = side ? s.height : b.top - s.top;
    dress.area = { W: s.width, H: s.height, cx: w / 2, cy: (h - 40) / 2, w: Math.max(90, w - 20), h: Math.max(90, h - 62) };
    tn.style.left = Math.round(w / 2) + 'px'; tn.style.bottom = Math.round(s.height - h + 10) + 'px'; var tl = q('#viewVOffice .vo-tools'); tl.style.left = tn.style.left; tl.style.bottom = tn.style.bottom;
  }
  function stepMirrorCam(now, dt, anim) {
    var d = dress, A = d.area, v = VIEWS[d.view], f = 2 * Math.tan(camera.fov * Math.PI / 360), k = anim ? Math.min(1, dt * 6) : 1, s = d.slot, sp = drSpot(), c = d.cam; if (!A) return;
    if (d.build && A.w < 440) v = Object.assign({}, v, { p: v.p + 0.24, w: v.w * 0.93 }); /* phone: steeper and closer, so a finger hits one square */
    var g = { x: v.s ? s.x + v.x : sp.x, y: v.y, z: v.s ? s.z + v.z : sp.z, p: Math.max(d.build ? 0.3 : -0.02, Math.min(d.build ? 1.45 : 0.85, v.p + d.tilt)), dist: Math.max(v.h / A.h, v.w / A.w) * A.H / f * d.zoom, near: v.near || 2.5 };
    if (!c) c = d.cam = g; else ['x', 'y', 'z', 'p', 'dist', 'near'].forEach(function (n) { c[n] += (g[n] - c[n]) * k; });
    var b = anim ? Math.min(1, (now - d.t0) / 750) : 1; b = b * b * (3 - 2 * b);
    if (d.build) d.yaw += (d.tyaw - d.yaw) * k; var yw = d.build ? d.yaw : 0;
    _v3Tmp.set(c.x + Math.sin(yw) * Math.cos(c.p) * c.dist, c.y + Math.sin(c.p) * c.dist, c.z + Math.cos(yw) * Math.cos(c.p) * c.dist); camera.position.copy(d.from).lerp(_v3Tmp, b);
    _v3Tmp.set(c.x, c.y, c.z); var far = camera.position.distanceTo(_v3Tmp); _v3Tmp.sub(d.look0).multiplyScalar(b).add(d.look0); camera.lookAt(_v3Tmp);
    camera.near = Math.max(0.25, far - c.near); /* nothing between us and the avatar, not even the Christmas tree */
    offX = (A.W / 2 - A.cx) * b; offY = (A.H / 2 - A.cy) * b; camera.setViewOffset(A.W, A.H, offX, offY, A.W, A.H);
  }
  function stepOffset(dt, anim) { /* after closing, the middle of the picture slides back */
    if (dress || (!offX && !offY)) return; var k = anim ? Math.max(0, 1 - dt * 8) : 0; offX *= k; offY *= k;
    if (Math.abs(offX) + Math.abs(offY) < 1.5) { offX = offY = 0; camera.clearViewOffset(); return; }
    var r = renderer.getSize(new T.Vector2()); camera.setViewOffset(r.x, r.y, offX, offY, r.x, r.y);
  }
  function poseMirror(e, a, now, dt, anim) {
    if (dress.build) { e.group.visible = false; return; } /* the desk is in the picture, not the person */
    var d = dress, s = drSpot(), dx = s.x - d.x, dz = s.z - d.z, far = Math.hypot(dx, dz), walk = anim && far > 0.05, hp = anim && d.hop ? (now - d.hop) / 420 : 1, up = hp < 1 ? Math.sin(hp * Math.PI) : 0, br = anim ? Math.sin(now / 620) : 0, st;
    if (walk) { st = Math.min(far, dt * 8); d.x += dx / far * st; d.z += dz / far * st; d.ph += dt * 11; } else { d.x = s.x; d.z = s.z; }
    d.yaw += (d.tyaw - d.yaw) * (anim && !drag.down ? Math.min(1, dt * 10) : 1);
    e.group.visible = true; e.group.position.set(d.x, 0.22, d.z); e.group.rotation.y += turnTo(e.group.rotation.y, walk ? Math.atan2(dx, dz) : d.yaw) * (anim ? Math.min(1, dt * 16) : 1);
    e.cushion.visible = e.labelSprite.visible = false; if (e.handBadge) e.handBadge.visible = false;
    gait(e, walk ? d.ph : null, 0); e.body.position.y += up * 0.2; e.body.rotation.set(0, anim ? Math.sin(now / 2300) * 0.04 : 0, 0);
    if (!walk) { e.armL.rotation.z -= br * 0.012 + up * 0.6; e.armR.rotation.z += br * 0.012 + up * 0.6; holdPose(e, e.holds, false, 1); if (a.look.prop !== 'auto' && a.look.prop !== 'none') holdPose(e, a.look.prop, false, 1); }
    settle(e);
    stepHead(e, { x: d.x, z: d.z, yaw: d.yaw, busy: true, others: [], anim: anim }, now, dt); stepMood(e, a, 'glad'); stepGear(e, a, now, anim, true); e.haloMat.color.set('#a5b4fc'); e.haloMat.opacity = 0.4;
  }

  /* Pictures on the cards: made by the same renderer, far below the campus, one for each picture frame, always in daylight */
  var cardCam = null, cardClr = null, cardTodo = [], cardPics = {};
  var HEAD_YAW = { pony: -1.15, bun: -0.75, undercut: -0.6, twin: 0, long: -0.3, braid: 0.15, curly: -0.2 };
  function cardObj(k, v) {
    var g = new T.Group(), p = newPen(1), me = meA(), lk = Object.assign({}, me ? me.look : charAppearance('me', '#4f46e5', null), { focusHeadset: false }), o = { g: g, y: 0, h: 1.5, yaw: -0.45 }, b;
    if (k === 'hairStyle' || k === 'hat' || k === 'glasses') {
      if (k === 'hairStyle') { lk.hairStyle = v; lk.hat = 'none'; lk.glasses = false; o.y = -0.03; o.h = 1.92; o.yaw = HEAD_YAW[v] == null ? -0.45 : HEAD_YAW[v]; } else if (k === 'hat') { lk.hat = v; lk.glasses = false; o.y = 0.2; o.h = 1.9; } else { lk.hat = 'none'; lk.glasses = v === '1'; o.h = 1.5; o.yaw = -0.3; }
      faceMesh(faceTex(lk), g, lk.isFem); b = newPen(1); b.warp = p.warp = headWarp(lk.isFem); paintHead(b, p, lk); penMesh(b, g); o.y *= 0.35; o.h *= 0.36;
    } else if (k === 'outfit') {
      lk.outfit = v; lk.hat = 'none'; lk.glasses = false; lk.prop = 'none'; b = buildAvatarMesh3D(lk, false, null); b.body.remove(b.head); disposeObj3D(b.head); b.group.children.filter(function (c) { return c !== b.body; }).forEach(function (c) { b.group.remove(c); disposeObj3D(c); });
      g.add(b.group); o.y = 1.62; o.h = 1.5; o.yaw = -0.25;
    } else if (k === 'prop') { if (v === 'none') return null; if (v === 'auto') { b = newPen(1); paintProp(b, 'mug'); penMesh(b, g).position.set(0.0, -0.06, -0.2); b = newPen(1); paintProp(b, 'clip'); penMesh(b, g).position.set(0.28, -0.1, 0.1); } else paintProp(p, v); o.y = v === 'mug' ? 0 : v === 'pizza' ? 0.05 : 0.06; o.h = v === 'mug' ? 0.27 : v === 'pizza' ? 0.42 : v === 'auto' ? 0.6 : 0.56; o.yaw = v === 'mug' ? 0.35 : v === 'pizza' ? 0 : Math.PI + 0.35; }
    else if (k === 'buddy') { if (v === 'none') return null; b = buildBuddy(v); g.add(b.g); if (b.float) b.fig.position.y = 0.08; if (b.swim) { b.head.rotation.y = 1.1; } o.y = v === 'cactus' ? 0.54 : v === 'bot' ? 0.66 : v === 'fish' ? 0.6 : 0.52; o.h = v === 'cat' ? 1.18 : v === 'shiba' ? 1.35 : 1.4; o.yaw = v === 'cat' ? -0.45 : v === 'shiba' ? 0.5 : -0.2; }
    else if (k === 'item') { b = v === 'mat' ? 55 : 0; stamp(p, thingPen(v), 0, 0, 0, 0, b); if (v === 'sign') { var mt = mottoMesh(dress && dress.desk ? dress.desk.m : ''); mt.position.set(0, 0.158, 0.0085); mt.rotation.x = -10 * RAD; g.add(mt); } var bw = 0; p.p.forEach(function (x, n) { if (n % 3 === 0) bw = Math.max(bw, Math.abs(x)); }); o.y = b ? 0 : thingTop(v) / 2; o.h = Math.max(thingTop(v) * 1.28, bw * 2.5); o.yaw = v === 'mat' ? 0 : v === 'sign' ? -0.25 : -0.5; }
    else { paint(p, 'box', '#efdfc8', [0, -0.07, 0], 0, [1.7, 0.14, 0.95], 0.014); paintDecor(p, v, -0.42, 0.42, 0, 0); o.y = 0.2; o.h = 1.55; o.yaw = -0.3; }
    b = penMesh(p, g); if (b && k === 'prop') b.position.x = v === 'pizza' ? 0.02 : v === 'mug' ? 0.095 : 0.13; return o; /* the middle of the thing, not of the hand */
  }
  function drawCard() {
    var c = null; while (cardTodo.length && !c) { c = cardTodo.shift(); if (!c.cv.isConnected || c.cv._k !== c.key) c = null; } if (!c) return;
    var n = c.cv.width, x = c.cv.getContext('2d'), o = cardObj(c.k, c.v), R = renderer, pr = R.getPixelRatio(), sz = R.getSize(new T.Vector2()), pic = D.createElement('canvas'); pic.width = pic.height = n;
    if (!o) { x.fillStyle = '#e8edfb'; x.fillRect(0, 0, n, n); x.strokeStyle = '#94a3b8'; x.lineWidth = n * 0.045; x.beginPath(); x.arc(n / 2, n / 2, n * 0.2, 0, Math.PI * 2); x.moveTo(n * 0.36, n * 0.64); x.lineTo(n * 0.64, n * 0.36); x.stroke(); }
    else {
      if (!cardCam) { cardCam = new T.PerspectiveCamera(20, 1, 0.5, 30); cardClr = new T.Color(); }
      var dist = o.h / 2 / Math.tan(Math.PI / 18); cardCam.position.set(0, -600 + o.y + dist * 0.14, dist); cardCam.lookAt(0, -600 + o.y, 0); o.g.position.y = -600; o.g.rotation.y = o.yaw; scene.add(o.g);
      var env0 = scene.environment; if (lightCur) paintLight(lightNums('day')); if (envRt.day) scene.environment = envRt.day.texture; R.shadowMap.needsUpdate = false; R.getClearColor(cardClr); var ca = R.getClearAlpha(); R.setClearColor('#e8edfb', 1); R.setViewport(0, 0, n / pr, n / pr); R.setScissor(0, 0, n / pr, n / pr); R.setScissorTest(true);
      R.render(scene, cardCam); x.drawImage(R.domElement, 0, R.domElement.height - n, n, n, 0, 0, n, n);
      R.setScissorTest(false); R.setViewport(0, 0, sz.x, sz.y); R.setClearColor(cardClr, ca); if (lightCur) paintLight(lightCur); scene.environment = env0; scene.remove(o.g); disposeObj3D(o.g);
    }
    pic.getContext('2d').drawImage(c.cv, 0, 0); cardPics[c.key] = pic; c.cv._done = c.key;
  }

  /* ---------- UI Controls, Roster, Mini-Chat & Inspector ---------- */
  function updateRosterAndStats() {
    var roster = q('#viewVOffice .vo-roster');
    if (roster) {
      var sorted = actors.slice().sort(function (a, b) { return (b.online ? 1 : 0) - (a.online ? 1 : 0); });
      var h = sorted.map(function (a) {
        var inner = a.photo ? '<img src="' + esc(a.photo) + '" alt="">' : '<span>' + esc(a.nick.slice(0, 2).toUpperCase()) + '</span>';
        return '<button type="button" class="vo-rav' + (a.online ? ' on' : '') + (a.liveTracked ? ' live' : '') + (a.halo === 'dnd' ? ' dnd' : '') + '" data-vo-fly="' + esc(a.id) + '" style="--rc:' + esc(a.color) + '" title="' + esc(a.nick + ' · ' + a.statusTxt) + '">' + inner + '<i class="vo-rdot"></i></button>';
      }).join('');
      if (roster.getAttribute('data-k') !== h) { roster.setAttribute('data-k', h); roster.innerHTML = h; }
    }
    var onl = actors.filter(function (a) { return a.online; }).length;
    var sbBadge = q('#qe105Sb .vo-sbb .qe105-bd'); if (sbBadge) { sbBadge.textContent = String(onl); sbBadge.hidden = !onl; }
    var infoBtn = q('#viewVOffice .vo-infobtn');
    if (infoBtn) { var liveN = Object.keys(mtgData.liveRooms).length; infoBtn.innerHTML = liveN ? ('🔴 ประชุม ' + liveN) : '📋 สรุป'; infoBtn.classList.toggle('live', liveN > 0); }
  }
  /* ---------- Pop-up panels (one at a time) ---------- */
  var openPopId = '';
  function setPop(id, byKey) {
    var was = openPopId; openPopId = id || ''; if (openPopId === 'mission') tourSeen('mission');
    qa('#viewVOffice .vo-pop').forEach(function (p) { p.classList.toggle('open', p.getAttribute('data-pop') === openPopId); });
    qa('#viewVOffice [data-vo-pop]').forEach(function (b) { var on = b.getAttribute('data-vo-pop') === openPopId; b.classList.toggle('on', on); b.setAttribute('aria-expanded', on ? 'true' : 'false'); });
    if (openPopId === 'go') { var fq = q('#viewVOffice .vo-fd-q'); fq.value = ''; renderFind(); if (byKey) { fq.focus(); return; } if (!isTouch()) setTimeout(function () { fq.focus(); }, 20); }
    else if (was === 'go') q('#viewVOffice .vo-fd-q').blur();
    if (!byKey) return;
    var el = openPopId ? q('#viewVOffice .vo-pop.open button, #viewVOffice .vo-pop.open select') : q('#viewVOffice [data-vo-pop="' + was + '"]');
    var now = openPopId; if (el) setTimeout(function () { if (openPopId === now) el.focus(); }, 20); /* after the click handler has dropped focus */
  }
  function syncStatusUi() {
    qa('#viewVOffice [data-vo-st]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-vo-st') === myPref.status); });
    var sm = STATUS_MODES.filter(function (m) { return m.id === myPref.status; })[0] || STATUS_MODES[0], sb = q('#viewVOffice .vo-stbtn');
    if (sb && sb.getAttribute('data-st') !== sm.id) { sb.setAttribute('data-st', sm.id); sb.querySelector('b').textContent = sm.ico; sb.querySelector('span').textContent = sm.label; }
  }
  function updateCamModeButtons() {
    var vl = q('#viewVOffice .vo-viewlbl'); if (vl) vl.textContent = camMode === 'third' ? 'บุคคลที่ 3' : camMode === 'first' ? 'Personal' : '360°';
    qa('#viewVOffice [data-vo-cmode]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-vo-cmode') === camMode); });
    qa('#viewVOffice [data-vo-cam="in"],#viewVOffice [data-vo-cam="out"]').forEach(function (b) { b.disabled = camMode === 'first'; });
    var fsb = q('#viewVOffice [data-vo-cam="fs"]'); if (fsb) fsb.classList.toggle('on', isFs);
    var topFs = q('#viewVOffice .vo-fsbtn'); if (topFs) { topFs.classList.toggle('on', isFs); topFs.textContent = isFs ? '✕ ออกเต็มจอ' : '⛶ เต็มจอ'; }
    var lBtn = q('#viewVOffice [data-vo-cam="light"]');
    if (lBtn) { lBtn.textContent = LIGHT_BTN[currentLighting()] + (lightPref === 'auto' ? ' (ตามเวลา)' : ''); lBtn.title = 'เปลี่ยนแสง: ตามเวลาจริง → เช้า → กลางวัน → เย็น → กลางคืน'; }
  }
  function updateDockToggles() {
    syncStatusUi();
    var bSit = q('#viewVOffice [data-vo="toggle-sit"]'); if (bSit) bSit.classList.toggle('on', !!myPref.sit);
    var bHand = q('#viewVOffice [data-vo="toggle-hand"]'); if (bHand) bHand.classList.toggle('on', !!myPref.hand);
    var bCust = q('#viewVOffice [data-vo="toggle-custom"]'); if (bCust) bCust.classList.toggle('on', !!showCustom);
    var bChat = q('#viewVOffice [data-vo="toggle-chat"]'); if (bChat) bChat.classList.toggle('on', !!chatOpen);
  }
  function updateChatBadge() { var bd = q('#viewVOffice .vo-chat-bd'); if (bd) { bd.textContent = String(unreadChat); bd.hidden = unreadChat <= 0; } }
  function renderChatFeed() {
    var list = q('#viewVOffice .vo-cfeed'); if (!list) return;
    if (!chatFeed.length) { list.innerHTML = '<div class="vo-cempty">💬 พิมพ์คุยด่วนกับทีมในแคมปัส — ข้อความจะลอยบนหัวตัวละคร 3D ด้วย!</div>'; return; }
    list.innerHTML = chatFeed.map(function (c) {
      return '<div class="vo-cm' + (c.mine ? ' me' : '') + '"><div class="vo-cm-hd"><b>' + esc(c.who) + '</b><span>' + esc(c.z) + ' · ' + fmtClock(c.t) + '</span></div><p>' + esc(c.txt) + '</p></div>';
    }).join('');
    list.scrollTop = list.scrollHeight;
  }
  function cycleLight() { /* the light glides over */ var o = ['auto', 'morn', 'day', 'sunset', 'eve']; lightPref = o[(o.indexOf(lightPref) + 1) % o.length]; savePref(); applyLightingMode(false); updateCamModeButtons(); }

  var homeParent = null, homeNext = null;
  function setFullscreen(on) {
    isFs = !!on; var vw = D.getElementById('viewVOffice');
    if (vw) {
      if (isFs) { if (vw.parentNode && vw.parentNode !== D.body) { homeParent = vw.parentNode; homeNext = vw.nextSibling; D.body.appendChild(vw); } }
      else if (homeParent && vw.parentNode === D.body) { if (homeNext && homeNext.parentNode === homeParent) homeParent.insertBefore(vw, homeNext); else homeParent.appendChild(vw); }
    }
    D.body.classList.toggle('vo-fs', isFs); updateCamModeButtons(); rAF(syncRendererSize); setTimeout(syncRendererSize, 120);
  }
  function toggleSide(open) { showSide = !!open; var side = q('#viewVOffice .vo-side'); if (side) { side.classList.toggle('open', showSide); side.style.setProperty('padding-bottom', showSide && small() ? sideRoom(side) + 'px' : ''); } nxPeek = false; renderNext(); }
  var nxPeek = false; function small() { return W.innerWidth <= 480; }
  function sideRoom(side) { /* the save bar of the app (#cbPill) and the menu at the bottom lie over the end of the card */
    var b = side.getBoundingClientRect().bottom, n = 76; [q('#cbPill'), q('.qe225-nav')].forEach(function (e) { var r = e && e.getBoundingClientRect(); if (r && r.height) n = Math.max(n, b - r.top + 14); });
    return Math.min(170, Math.round(n));
  }
  function toggleMiniChat(open) {
    chatOpen = !!open; var box = q('#viewVOffice .vo-chatbox'); if (box) box.classList.toggle('open', chatOpen);
    if (chatOpen) { unreadChat = 0; updateChatBadge(); renderChatFeed(); var inp = q('#viewVOffice .vo-cinp'); if (inp) setTimeout(function () { inp.focus(); }, 60); }
    updateDockToggles();
  }
  function populateSelectors() {
    var selR = q('#viewVOffice .vo-sel-room'); if (selR && !selR.options.length) selR.innerHTML = '<option value="">🗓️ ห้อง (' + ROOM_DEFS.length + ')</option>' + ROOM_DEFS.map(function (r) { return '<option value="' + r.id + '">' + esc(r.name) + '</option>'; }).join('');
    var selL = q('#viewVOffice .vo-sel-line'); if (selL && selL.options.length <= 1 && LINES.length) selL.innerHTML = '<option value="">🏭 ไลน์ (' + LINES.length + ')</option>' + LINES.map(function (b) { return '<option value="' + esc(b.no) + '">' + esc(b.no + ' · ' + b.name + ' (' + b.grp + ')') + '</option>'; }).join('');
  }

  function renderInspector() {
    var side = q('#viewVOffice .vo-side'); if (!side) return;
    if (selectedLineNo && !selectedId && !selectedRoomId) {
      var bay = LINES.filter(function (b) { return b.no === selectedLineNo; })[0];
      if (bay) {
        var ls = lineStatus(bay.no), lv = LV[ls.level];
        side.innerHTML = '<div class="vo-prof"><div class="vo-phd"><span class="vo-av txt" style="background:' + lv.col + '">🏭</span>' +
          '<div class="vo-pnm"><h4>' + esc(bay.no) + '</h4><span>' + esc(bay.name || 'ABS Production Line') + '</span>' +
          '<div class="vo-pbadge" style="--vc:' + lv.col + '">' + lv.ico + ' ' + (ls.bd ? 'เครื่องหยุด (Breakdown)' : lv.txt) + '</div></div>' +
          '<button type="button" class="vo-x" data-vo="close-card" aria-label="ปิด">✕</button></div>' +
          '<div class="vo-psec"><h5>🚦 สถานะไลน์</h5>' + (ls.reasons.length ? '<ul class="vo-tlist">' + ls.reasons.map(function (r, ri) { return '<li class="' + (ri < ls.redN ? 'late' : '') + '"><b>' + esc(r) + '</b></li>'; }).join('') + '</ul>' : '') + '<p class="vo-mut">' + esc(ls.note) + '</p></div>' + lineHours(bay.no) + ackHtml(bay.no) + escHtml(bay.no) + (replay ? '' : defectHtml(bay.no)) +
          '<div class="vo-psec"><h5>📋 รายละเอียดไลน์ผลิต</h5><ul class="vo-tlist"><li><small>Line Name / Type</small><b>' + esc(bay.name || '-') + '</b></li><li><small>แบบเครื่องจักรในภาพ</small><b>' + MACHINE_TYPES[machineType(bay)].label + '</b></li><li><small>Part / Model</small><b>' + esc(bay.part || '-') + '</b></li><li><small>กลุ่มสินค้า</small><b>' + esc(GROUPS[groupOf(bay)].label) + '</b></li></ul></div>' + flowHtml(bay.no) +
          '<div class="vo-pacts"><button type="button" class="' + (!replay && !isViewerRole() && (ls.level === 'red' || ls.level === 'amber') && !ackOf(bay.no) ? 'btn-g' : 'btn-p') + '" data-vo-open-line="' + esc(bay.no) + '">📈 ดูจอ %OEE / %NG (Space)</button><button type="button" class="btn-g" data-vo-walk-line="' + esc(bay.no) + '">🚶 เดินมาที่ไลน์นี้</button></div></div>';
        return;
      }
    }
    if (selectedRoomId && !selectedId) {
      var rm = ROOMS.filter(function (r) { return r.id === selectedRoomId; })[0];
      if (rm) {
        var rMtgs = mtgData.byRoom[rm.id] || [], inRoom = actors.filter(function (a) { return a.roomId === rm.id; });
        side.innerHTML = '<div class="vo-prof"><div class="vo-phd"><span class="vo-av txt" style="background:#7c3aed">🗓️</span>' +
          '<div class="vo-pnm"><h4>' + esc(rm.name) + '</h4><span>' + (mtgData.liveRooms[rm.id] ? '🔴 กำลังใช้งานอยู่ตอนนี้' : '🟢 ห้องว่างขณะนี้') + '</span></div>' +
          '<button type="button" class="vo-x" data-vo="close-card" aria-label="ปิด">✕</button></div>' +
          '<div class="vo-psec"><h5>👥 อยู่ในห้องตอนนี้ (' + inRoom.length + ')</h5>' + (inRoom.length ? '<p class="vo-ok">' + inRoom.map(function (x) { return esc(x.nick) + (x.hand ? ' ✋' : ''); }).join(' · ') + '</p>' : '<p class="vo-mut">ยังไม่มีคนในห้องนี้</p>') + '</div>' +
          '<div class="vo-psec"><h5>📅 ตารางประชุมวันนี้ (' + rMtgs.length + ')</h5>' + (rMtgs.length ? '<ul class="vo-mlist">' + rMtgs.map(function (m) { return '<li class="' + (m.isNow ? 'now' : '') + '"><span>' + esc(m.time) + '</span><b>' + esc(m.title) + '</b></li>'; }).join('') + '</ul>' : '<p class="vo-mut">ไม่มีประชุมจองห้องนี้วันนี้</p>') + '</div>' +
          '<div class="vo-pacts"><button type="button" class="btn-p" data-vo-open-room="' + rm.id + '">📽️ เปิดจอโปรเจคเตอร์ (Space)</button><button type="button" class="btn-g" data-vo-walk-room="' + rm.id + '">🚶 เดินเข้าไปในห้องนี้</button></div></div>';
        return;
      }
    }
    var a = actors.filter(function (x) { return x.id === selectedId; })[0];
    if (!a) {
      var liveKeys = Object.keys(mtgData.liveRooms);
      var liveHtml = liveKeys.length ? '<div class="vo-psec"><h5>🔴 กำลังประชุมตอนนี้ (' + liveKeys.length + ' ห้อง)</h5><ul class="vo-mlist">' + liveKeys.map(function (rid) { var m = mtgData.liveRooms[rid], rn = (ROOM_DEFS.filter(function (r) { return r.id === rid; })[0] || {}).name || m.roomRaw; return '<li class="now vo-click" data-vo-room="' + rid + '"><span>' + esc(rn) + ' · เหลือ ' + m.leftMin + ' น.</span><b>' + esc(m.title) + '</b></li>'; }).join('') + '</ul></div>' : '';
      side.innerHTML = '<div class="vo-empty"><div class="vo-ehd"><h4>🏢 QE 3D Campus</h4><button type="button" class="vo-x" data-vo="close-card" aria-label="ปิด">✕</button></div>' + liveHtml +
        '<div class="vo-zlist"><button type="button" class="vo-zbtn" data-vo="open-tv"><span>📺 จอ TV แผนงานร่วมกัน</span><b>เปิด</b></button>' +
        '<button type="button" class="vo-zbtn" data-vo="open-oee"><span>📈 จอ %OEE / %NG ไลน์ผลิต</span><b>เปิด</b></button>' +
        '<button type="button" class="vo-zbtn" data-vo="open-mtg"><span>🗓️ วันนี้ประชุมห้องไหน</span><b>เปิด</b></button>' +
        '<button type="button" class="vo-zbtn" data-vo-focus="all"><span>🗺️ ภาพรวมทั้งแคมปัส</span><b>5 โซน</b></button>' +
        ZONES.map(function (z) { var cnt = actors.filter(function (x) { return x.zone === z.id; }).length; return '<button type="button" class="vo-zbtn" data-vo-focus="' + z.id + '"><span>' + z.name + '</span><b>' + cnt + '</b></button>'; }).join('') + '</div>' +
        '<p class="vo-mut" style="margin-top:8px;font-size:11px;">💡 กด Space เพื่อเปิดจอ/เข้าไปด้านใน · กด ESC เพื่อออก · คลิกเก้าอี้เพื่อเดินไปนั่ง + กด Action · กด V สลับกล้อง</p></div>';
      return;
    }
    var zObj = ZONES.filter(function (z) { return z.id === a.zone; })[0] || ZONES[0];
    var rObj = a.roomId ? ROOM_DEFS.filter(function (r) { return r.id === a.roomId; })[0] : null;
    var locLabel = rObj ? rObj.name : (a.lineNo ? ('ไลน์ ' + a.lineNo) : zObj.name);
    var avHtml = a.photo ? '<img class="vo-av" src="' + esc(a.photo) + '" alt="">' : '<span class="vo-av txt" style="background:' + esc(a.color) + '">' + esc(a.nick.slice(0, 2).toUpperCase()) + '</span>';
    var taskHtml = a.tasks.items.length ? '<ul class="vo-tlist">' + a.tasks.items.slice(0, 4).map(function (t) { return '<li class="' + (t.late ? 'late' : '') + '"><b>' + esc(t.issue) + '</b><small>' + (t.late ? '🔴 เลยกำหนด · ' : '🔵 ') + esc(t.due || 'ไม่ระบุ Due') + '</small></li>'; }).join('') + '</ul>' : '<p class="vo-ok">✅ ไม่มีงานค้างใน Tracker</p>';
    side.innerHTML = '<div class="vo-prof"><div class="vo-phd">' + avHtml +
      '<div class="vo-pnm"><h4>' + esc(a.nick) + (a.isMe ? ' <small>(คุณ)</small>' : '') + (a.liveTracked ? ' <small style="color:#16a34a">● Live</small>' : '') + '</h4><span>' + esc(a.name) + '</span>' +
      '<div class="vo-pbadge" style="--vc:' + esc(a.statusCol) + '">' + esc(a.statusTxt) + ' · ' + esc(locLabel) + '</div></div>' +
      '<button type="button" class="vo-x" data-vo="close-card" aria-label="ปิด">✕</button></div>' +
      '<div class="vo-psec"><h5>📊 งาน Tracker (' + a.tasks.open + ' ค้าง' + (a.tasks.late ? ' · เลย ' + a.tasks.late : '') + ')</h5>' + taskHtml + '</div>' +
      teamsRow(a) + '<div class="vo-pacts"><button type="button" class="btn-p" data-vo-desk="' + esc(a.deskKey) + '">🖥️ เปิด/แชร์หน้าจอคอม ' + esc(a.nick) + '</button>' +
        (!a.isMe ? '<button type="button" class="btn-g" data-vo-knock="' + esc(a.nick) + '">👋 เคาะโต๊ะทักทาย ' + esc(a.nick) + '</button>' : '') +
        '<button type="button" class="btn-g" data-vo="open-work">📥 เปิดหน้างานของฉัน</button></div></div>';
  }

  function walkMeTo(wx, wz, opts) {
    var me = actors.filter(function (a) { return a.isMe; })[0]; if (!me) return;
    var nx = Math.max(W_MIN_X, Math.min(W_MAX_X, wx)), nz = Math.max(W_MIN_Z, Math.min(W_MAX_Z, wz));
    var path = buildDoorwayPath(me.x, me.z, nx, nz); backCam();
    startGuide(nx, nz, opts);
    me.path = path; me.tx = path[0].x; me.tz = path[0].z; me.targetYaw = null;
    if (myPref.sit) { myPref.sit = false; myPref.sitAct = ''; activeSeatInfo = null; me.sit = false; updateDockToggles(); renderSeatActionBar(); }
    myPref.x = Number(nx.toFixed(1)); myPref.z = Number(nz.toFixed(1)); myPref.customPos = true; myPref.manual = true;
    if (opts && opts.status) myPref.status = opts.status;
    if (opts && opts.roomId !== undefined) myPref.roomId = opts.roomId;
    if (opts && opts.lineNo !== undefined) myPref.lineNo = opts.lineNo;
    if (rippleMesh) { rippleMesh.position.set(nx, 0.26, nz); rippleStart = performance.now(); }
    savePref(); syncWorld(false); updateMyZoneFromPos({ x: nx, z: nz, zone: me.zone, roomId: me.roomId, lineNo: me.lineNo }); pushMyLive(false);
  }
  function routeMe() {
    var me = actors.filter(function (a) { return a.isMe; })[0]; if (!me || Math.hypot(me.tx - me.x, me.tz - me.z) < 1) return;
    var gx = me.tx, gz = me.tz, p = buildDoorwayPath(me.x, me.z, gx, gz), end = p[p.length - 1];
    if (me.sit && (!end || Math.hypot(end.x - gx, end.z - gz) > 0.1)) p.push({ x: gx, z: gz }); /* the last step onto the seat */
    if (p.length) { me.path = p; me.tx = p[0].x; me.tz = p[0].z; }
  }
  function setMyStatus(modeId) {
    var sm = STATUS_MODES.filter(function (m) { return m.id === modeId; })[0]; if (!sm) return;
    myPref.status = sm.id; myPref.manual = true; myPref.customPos = false; myPref.x = null; myPref.z = null;
    if (myPref.sit) { myPref.sit = false; myPref.sitAct = ''; activeSeatInfo = null; renderSeatActionBar(); }
    guide = null; actors.forEach(function (a) { if (a.isMe) a.path = null; }); savePref(); syncStatusUi();
    syncWorld(false); routeMe(); if (camMode === 'orbit') focusZone3D(sm.zone); pushMyLive(true);
  }

  /* ---------- Build DOM Shell & Interactions ---------- */
  function buildView() {
    var vw = D.getElementById('viewVOffice'); if (vw) return vw;
    if (W.innerWidth <= 768 || W.innerHeight <= 480) showMiniMap = false;
    vw = D.createElement('div'); vw.id = 'viewVOffice'; vw.className = 'vo-view'; vw.style.display = 'none';
    vw.innerHTML =
      '<header class="vo-hd vo-hd-slim">' +
        '<div class="vo-row1">' +
          '<div class="vo-title"><h1>🏢<span> Virtual Office 3D</span></h1><span class="vo-live" title="Live Multi-Browser Tracking"><i></i>Live</span><div class="vo-roster" aria-label="ทีมออนไลน์"></div></div>' +
          '<div class="vo-topbtns">' +
            '<button type="button" class="vo-qbtn vo-mibtn" data-vo-pop="mission" aria-expanded="false" title="ภารกิจวันนี้จากงานจริง · Gemba Walk · Asakai · ย้อนดู %OEE">🎯 <span>ภารกิจ</span><em class="vo-mi-n" hidden>0</em></button>' +
            '<button type="button" class="vo-qbtn" data-vo-pop="go" aria-expanded="false" title="หาไลน์ เพื่อน หรือห้อง (ปุ่ม /) · ไปที่โซน ห้องประชุม หรือไลน์ผลิต">🧭 <span>ไปที่…</span></button>' +
            '<button type="button" class="vo-qbtn" data-vo-pop="view" aria-expanded="false" title="เปลี่ยนมุมมองกล้อง (ปุ่ม V)">🎥 <span class="vo-viewlbl">บุคคลที่ 3</span></button>' +
            '<button type="button" class="vo-qbtn" data-vo-pop="menu" aria-expanded="false" title="จอ TV โน้ต ถ่ายรูป แต่งตัว ตั้งค่า">☰ <span>เมนู</span></button>' +
            '<button type="button" class="vo-qbtn vo-fsbtn" data-vo-cam="fs" title="เต็มจอ (Esc เพื่อออก)">⛶ เต็มจอ</button>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<div class="vo-stage">' +
        '<canvas class="vo-cv" aria-label="โลก 3 มิติ Virtual Office ทีม QE Electronics"></canvas>' +
        '<div class="vo-flash" aria-hidden="true"></div>' +
        '<div class="vo-andon-bar" aria-live="polite" title="สถานะ Digital Andon ของทุกไลน์ผลิต (คลิกเพื่อบินไปดูไลน์ที่มีปัญหา)"></div>' +
        '<div class="vo-mm' + (showMiniMap ? ' open' : '') + '" aria-label="แผนที่ย่อ Mini-Map Radar">' +
          '<button type="button" class="vo-mm-hd" data-vo="toggle-mm" title="พับ/เปิดแผนที่ย่อ">🧭 เรดาร์ <i>▾</i></button>' +
          '<canvas class="vo-mm-cv" width="176" height="114" title="คลิกเพื่อเดินไปยังตำแหน่งนั้น (มีเส้น GPS นำทาง)"></canvas>' +
        '</div>' +
        '<div class="vo-next" role="region" aria-label="สิ่งที่ควรทำต่อ"></div>' +
        '<div class="vo-coach" role="region" aria-label="สอนใช้ Virtual Office" aria-live="polite"></div>' +
        '<div class="vo-joy" aria-label="จอยสติ๊กเดินบนมือถือ"><div class="vo-joy-knob"></div></div>' +
        '<div class="vo-guide" aria-label="เส้นนำทาง"></div>' +
        '<div class="vo-zhud" aria-live="polite"></div>' +
        '<div class="vo-knock-box" aria-live="polite"></div>' +
        '<div class="vo-prox" aria-live="polite"></div>' +
        '<div class="vo-chatbox" aria-label="แชตแคมปัส">' +
          '<div class="vo-chd"><b>💬 แชตแคมปัส (Live)</b><button type="button" class="vo-x" data-vo="toggle-chat" aria-label="ปิดแชต">✕</button></div>' +
          '<div class="vo-cfeed"></div>' +
          '<form class="vo-cfrm"><input type="text" class="vo-cinp" maxlength="120" placeholder="พิมพ์ข้อความ… (ลอยบนหัวตัวละคร 3D)"><button type="submit" class="vo-csend">ส่ง</button></form>' +
        '</div>' +
        '<div class="vo-turn" role="group" aria-label="หมุนตัวละคร"><button type="button" data-dr="left" aria-label="หมุนไปทางซ้าย">↺</button><span>ลากเพื่อหมุน</span><button type="button" data-dr="right" aria-label="หมุนไปทางขวา">↻</button></div>' +
        '<div class="vo-tools" role="group" aria-label="เครื่องมือจัดโต๊ะ"><button type="button" data-bd="undo" title="ย้อนกลับ (Ctrl+Z)">↶ ย้อน</button><span aria-live="polite"></span><button type="button" data-bd="turn" title="หมุน 90 องศา (ปุ่ม R)">↻ หมุน</button><button type="button" data-bd="drop" title="เก็บเข้าคลัง (ปุ่ม Delete)">🗑️ เก็บ</button></div>' +
        '<aside class="vo-dr" aria-label="แต่งตัวละครและโต๊ะทำงาน"></aside>' +
        '<div class="vo-modal" role="dialog" aria-modal="true"></div>' +
        '<div class="vo-dock" role="toolbar" aria-label="ปุ่มหลักของตัวละคร">' +
          '<button type="button" class="vo-kbtn vo-stbtn" data-vo-pop="status" aria-expanded="false" title="สถานะของคุณ และย้ายตัวละครไปโซนนั้น"><b>💻</b><span>Office</span></button>' +
          '<button type="button" class="vo-kbtn" data-vo="toggle-sit" title="นั่ง / ลุกยืน"><b>🪑</b><span>นั่ง</span></button><span class="vo-seatgrp" role="group" aria-label="ท่านั่ง"></span>' +
          '<button type="button" class="vo-kbtn" data-vo="toggle-hand" title="ยกมือค้าง"><b>✋</b><span>ยกมือ</span></button>' +
          '<button type="button" class="vo-kbtn vo-chat-btn" data-vo="toggle-chat" title="แชตแคมปัส (Live)"><b>💬</b><span>แชต</span><em class="vo-chat-bd" hidden>0</em></button>' +
          '<button type="button" class="vo-kbtn" data-vo-pop="emo" aria-expanded="false" title="ส่งอิโมจิลอยบนหัวตัวละคร"><b>😊</b><span>อิโมจิ</span></button>' +
        '</div>' +
        '<div class="vo-cam" aria-label="ซูม">' +
          '<button type="button" data-vo-cam="in" title="ซูมเข้า" aria-label="ซูมเข้า">＋</button>' +
          '<button type="button" data-vo-cam="out" title="ซูมออก" aria-label="ซูมออก">－</button>' +
        '</div>' +
        '<div class="vo-play" role="group" aria-label="โหมดนำชม"></div>' +
        '<div class="vo-pop" data-pop="mission" role="group" aria-label="ภารกิจ">' +
          '<h4>🎯 ภารกิจวันนี้ <small>จากงานจริง หายเองเมื่อปิดงาน</small></h4><div class="vo-milist"></div>' +
          '<h4>🎬 โหมด</h4><div class="vo-plist">' +
            '<button type="button" data-vo="open-brief">🌅 สรุปวันนี้<small>ประชุม งานครบกำหนด ไลน์ที่ยังไม่มีคนรับ</small></button>' +
            '<button type="button" data-vo-play="gemba">🏭 Gemba Walk<small></small></button>' +
            '<button type="button" data-vo="gemba-hist">📜 ประวัติ Gemba Walk<small>บันทึกในเครื่อง 7 วัน + โหลด PNG</small></button>' +
            '<button type="button" data-vo-play="asakai">☀️ Asakai<small>พาดูทีละเรื่อง</small></button>' +
            '<button type="button" data-vo-play="replay">⏪ ย้อนดู %OEE<small>สีไลน์ตามวันที่เลือก</small></button>' +
          '</div>' +
        '</div>' +
        '<div class="vo-pop" data-pop="go" role="group" aria-label="ไปที่">' +
          '<h4>🔎 หาด่วน <small><span class="vo-fd-k">ปุ่ม / · </span>กล้องไปหา ตัวละครไม่ย้าย</small></h4>' +
          '<input type="search" class="vo-fd-q" maxlength="40" autocomplete="off" spellcheck="false" placeholder="เช่น 248 · Mana · ห้อง 11" role="combobox" aria-label="หาไลน์ เพื่อน หรือห้อง" aria-autocomplete="list" aria-expanded="false" aria-controls="voFdL">' +
          '<ul class="vo-fd-l" id="voFdL" role="listbox" aria-label="ผลการค้นหา" hidden></ul><p class="vo-mut vo-fd-n" role="status" hidden></p>' +
          '<h4>🚶 เดินไป</h4>' +
          '<div class="vo-pgrid two"><select class="vo-sel vo-sel-line" aria-label="เดินไปไลน์ Gemba"></select><select class="vo-sel vo-sel-room" aria-label="เดินไปห้องประชุม"></select></div>' +
          '<h4>📷 เลื่อนกล้องไปดู <small>ตัวละครไม่ย้าย</small></h4>' +
          '<div class="vo-pgrid">' +
            '<button type="button" data-vo-focus="all">🗺️ ภาพรวม</button><button type="button" data-vo-focus="office">💻 Office</button><button type="button" data-vo-focus="meeting">🗓️ ประชุม</button>' +
            '<button type="button" data-vo-focus="gemba">🏭 ไลน์</button><button type="button" data-vo-focus="qc">🔬 QC</button><button type="button" data-vo-focus="rest">🍽️ พัก</button>' +
          '</div>' +
          '<h4>🏭 ประเภทเครื่องจักร</h4><p class="vo-legend">' + Object.keys(MACHINE_TYPES).map(function (k) { return '<span><i style="background:' + MACHINE_TYPES[k].acc + '"></i>' + MACHINE_TYPES[k].label + '</span>'; }).join('') + '</p>' +
        '</div>' +
        '<div class="vo-pop" data-pop="view" role="group" aria-label="มุมมองกล้อง">' +
          '<h4>🎥 มุมมอง <small>ปุ่ม V สลับได้</small></h4>' +
          '<div class="vo-plist">' +
            '<button type="button" data-vo-cmode="third">🚶 บุคคลที่ 3<small>ลากหมุนและซูมได้ มุมค้างไว้</small></button>' +
            '<button type="button" data-vo-cmode="orbit">🌐 360°<small>หมุนดูรอบด้าน</small></button>' +
            '<button type="button" data-vo-cmode="first">👁️ Personal<small>มองจากสายตาตัวละคร</small></button>' +
          '</div>' +
          '<p class="vo-keys"><kbd>W A S D</kbd> เดิน · ล้อเมาส์ ซูม · <kbd>Space</kbd> ใช้สิ่งที่อยู่ตรงหน้า ถ้าไม่มีจะกระโดด · <kbd>Ctrl</kbd> ย่อ/ลุก · <kbd>Shift</kbd> พุ่ง · <kbd>/</kbd> หาด่วน · <kbd>Esc</kbd> ปิด/ออก</p>' +
        '</div>' +
        '<div class="vo-pop" data-pop="menu" role="group" aria-label="เมนู">' +
          '<div class="vo-pgrid vo-pbig">' +
            '<button type="button" data-vo="open-oee"><i>📈</i>%OEE/%NG</button><button type="button" class="vo-tvbtn" data-vo="open-tv"><i>📺</i>จอ TV</button><button type="button" class="vo-notebtn" data-vo="open-notes"><i>📝</i>โน้ต</button>' +
          '</div>' +
          '<h4>ทีม</h4><div class="vo-pgrid">' +
            '<button type="button" class="vo-infobtn" data-vo="toggle-side">📋 สรุป</button><button type="button" class="vo-bookbtn" data-vo="open-book">📚 สมุดทีม</button><button type="button" class="vo-photobtn" data-vo="photo">📸 ถ่ายรูป</button>' +
            '<button type="button" data-tm="open:help">🆘 ขอแรง</button><button type="button" data-tm="open:kaizen">⭐ Kaizen</button><button type="button" data-vo="open-trophy">🏆 ถ้วยรางวัล</button>' +
            '<button type="button" data-tm="open:lunch">🍱 มื้อเที่ยง</button><button type="button" data-tm="do:brew">☕ ชงกาแฟ</button><button type="button" class="vo-rw" data-tm="do:ring">🔔 ระฆัง</button>' +
          '</div>' +
          '<h4>ตั้งค่า</h4><div class="vo-pgrid">' +
            '<button type="button" class="vo-custbtn" data-vo="toggle-custom">🎨 แต่งตัว</button><button type="button" class="vo-custbtn" data-vo="build-desk">🛠️ จัดโต๊ะ</button>' +
            '<button type="button" class="vo-sndbtn' + (soundOn ? ' on' : '') + '" data-vo="toggle-sound" title="เปิด/ปิด เสียงแจ้งเตือน (เคาะโต๊ะ/แชต/ประชุม) เสียงเท้า และเสียงปุ่ม">' + (soundOn ? '🔊 เสียง' : '🔇 เงียบ') + '</button>' +
            '<button type="button" class="vo-perfbtn' + (perfMode === 'eco' ? ' eco' : '') + '" data-vo="toggle-perf" title="สลับโหมดภาพคม (60fps) / ประหยัดแบต (30fps)">' + (perfMode === 'eco' ? '⚡ ประหยัด' : '💎 ภาพคม') + '</button>' +
            '<button type="button" data-vo-cam="light" title="เปลี่ยนแสง: ตามเวลาจริง → เช้า → กลางวัน → เย็น → กลางคืน">☀️ กลางวัน</button>' +
            '<button type="button" data-vo-tour="start">❓ สอนใช้</button><button type="button" class="vo-crbtn" data-vo="open-credits">ℹ️ เครดิตโมเดลและภาพ</button>' +
          '</div>' +
          '<div class="vo-pgrid two vo-snd2">' +
            '<button type="button" class="vo-ambbtn' + (ambOn ? ' on' : '') + '" data-vo="toggle-amb" aria-pressed="' + ambOn + '" title="เสียงไลน์ผลิต ดังขึ้นเมื่อเดินเข้าใกล้">' + ambLabel() + '</button>' +
            '<button type="button" class="vo-musbtn' + (musState() !== 'off' ? ' on' : '') + '" data-vo="toggle-mus" aria-pressed="' + (musState() !== 'off') + '" title="เพลงเบาๆ ตามธีมที่เลือก หยุดเองเมื่อประชุม โฟกัส ห้ามกวน หรือสลับแท็บ">' + musLabel(musState()) + '</button></div>' +
          '<div class="vo-pgrid vo-seas"><select class="vo-sel vo-sel-season" aria-label="เลือกธีมฤดูกาล">' +
            SEASON_DEFS.map(function (s) { return '<option value="' + s.id + '"' + (seasonTheme === s.id ? ' selected' : '') + '>' + s.label + '</option>'; }).join('') +
          '</select></div>' +
        '</div>' +
        '<div class="vo-pop low" data-pop="status" role="group" aria-label="สถานะของคุณ">' +
          '<h4>🚶 สถานะของคุณ <small>กดแล้วตัวละครเดินไปโซนนั้น</small></h4>' +
          '<div class="vo-pgrid">' +
            STATUS_MODES.map(function (m) { return '<button type="button" data-vo-st="' + m.id + '">' + m.ico + ' ' + m.label + '</button>'; }).join('') +
          '</div>' +
          '<form class="vo-msgf"><input type="text" class="vo-msginp" maxlength="36" aria-label="ข้อความสถานะ" placeholder="✎ ข้อความสถานะสั้นๆ…" value="' + esc(myPref.msg || '') + '"><button type="button" class="vo-msgclr" data-vo="clr-msg" title="ล้างข้อความ" aria-label="ล้างข้อความ">✕</button></form>' +
        '</div>' +
        '<div class="vo-pop low" data-pop="emo" role="group" aria-label="อิโมจิ">' +
          '<div class="vo-pemo">' + REACTIONS.map(function (r) { return '<button type="button" class="vo-rbtn" data-vo-rx="' + r.e + '" title="' + r.tip + '" aria-label="' + r.tip + '">' + r.e + '</button>'; }).join('') + '</div>' +
        '</div>' +
        '<aside class="vo-side" aria-label="รายละเอียดสมาชิก ห้องประชุม และไลน์ผลิต"></aside>' +
      '</div>';

    var anchor = D.getElementById('viewHoshin') || D.getElementById('viewMainJobs') || D.getElementById('viewTracker');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(vw, anchor.nextSibling); else D.body.appendChild(vw);

    var cv = q('.vo-cv', vw);
    cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    cv.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' || e.isPrimary) activePtrs = {}; /* a new first touch: nothing from before counts */
      activePtrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      var pids = Object.keys(activePtrs);
      if (pids.length === 2) {
        var p1 = activePtrs[pids[0]], p2 = activePtrs[pids[1]];
        pinchStartDist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
        pinchStartCam = zoomNow(); drag.down = false; if (dress) dress.grab = -1; return;
      }
      camFirst = false; drag.down = true; drag.moved = false; drag.right = (e.button === 2 || e.shiftKey);
      drag.sx = e.clientX; drag.sy = e.clientY;
      drag.syaw = dress ? dress.tyaw : camMode === 'orbit' ? camRig.tyaw : camRig.fpYaw;
      drag.spitch = dress ? dress.tilt : camMode === 'orbit' ? camRig.tpitch : camRig.fpPitch;
      drag.stx = camRig.ttx; drag.stz = camRig.ttz;
      cv.setPointerCapture && cv.setPointerCapture(e.pointerId);
      if (dress && dress.build) { var gi = drag.right ? -1 : bdHit(e); dress.moved = false; dress.grab = gi >= 0 && itemOf(dress.desk.it[gi][0]).at !== 'mat' ? gi : -1; }
    });
    cv.addEventListener('pointermove', function (e) {
      if (activePtrs[e.pointerId]) { activePtrs[e.pointerId].x = e.clientX; activePtrs[e.pointerId].y = e.clientY; }
      var pids = Object.keys(activePtrs);
      if (pids.length === 2 && (dress || camMode !== 'first')) {
        var p1 = activePtrs[pids[0]], p2 = activePtrs[pids[1]];
        var curD = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
        zoomTo(pinchStartCam * (pinchStartDist / curD));
        return;
      }
      if (drag.down && e.pointerType === 'mouse' && !e.buttons) { drag.down = drag.moved = false; cv.style.cursor = 'grab'; } /* let go outside the window */
      if (!drag.down) return;
      var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (Math.hypot(dx, dy) > 5) drag.moved = true; if (!drag.moved) return;
      cv.style.cursor = 'grabbing';
      if (dress && dress.build) { if (dress.grab >= 0) bdDrag(e); else { dress.tyaw = Math.max(-1.1, Math.min(1.1, drag.syaw - dx * 0.006)); dress.tilt = Math.max(-0.5, Math.min(0.5, drag.spitch + dy * 0.004)); } return; }
      if (dress) { dress.tyaw = drag.syaw + dx * 0.011; dress.tilt = Math.max(-0.12, Math.min(0.6, drag.spitch + dy * 0.0035)); return; } /* the avatar turns, not the campus */
      if (camMode === 'orbit') {
        if (drag.right) {
          if (guide) guide.follow = false;
          var panS = camRig.tdist * 0.0016, cy = Math.cos(camRig.yaw), sy = Math.sin(camRig.yaw);
          camRig.ttx = Math.max(-56, Math.min(56, drag.stx - (dx * cy + dy * sy) * panS));
          camRig.ttz = Math.max(-36, Math.min(36, drag.stz - (-dx * sy + dy * cy) * panS));
        } else {
          camRig.tyaw = drag.syaw - dx * 0.0065;
          camRig.tpitch = Math.max(0.16, Math.min(1.42, drag.spitch + dy * 0.0055));
        }
      } else {
        camRig.fpYaw = drag.syaw - dx * 0.0055;
        camRig.fpPitch = camMode === 'third' ? Math.max(0.05, Math.min(1.35, drag.spitch + dy * 0.0055)) : Math.max(-0.45, Math.min(0.55, drag.spitch - dy * 0.0045));
      }
    });
    function releasePtr(e) { delete activePtrs[e.pointerId]; }
    cv.addEventListener('pointercancel', function (e) { releasePtr(e); drag.down = false; });
    cv.addEventListener('pointerup', function (e) {
      releasePtr(e);
      if (!drag.down) return;
      var wasDrag = drag.moved; if (wasDrag && !dress && camMode === 'third') { myPref.p3 = Math.round(camRig.fpPitch * 100) / 100; myPref.y3 = Math.round(camRig.fpYaw % (Math.PI * 2) * 100) / 100; savePref(); } drag.down = false; drag.moved = false; cv.style.cursor = 'grab';
      if (dress && dress.build) { bdUp(); if (!wasDrag) bdTap(e); return; }
      if (wasDrag || !raycaster || !camera || openPopId) return;
      var r = cv.getBoundingClientRect();
      var ndc = new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      var hits = raycaster.intersectObjects(interactables, false);
      if (dress && !(hits.length && hits[0].object.userData.voKind === 'buddy')) return;
      if (hits.length) {
        var ud = hits[0].object.userData;
        if (ud.voKind === 'buddy') { petBuddy(ud.voRef); return; }
        if (ud.voKind === 'team') { if (ud.voRef === 'game:') sendReaction('🎮'); else onTeamBtn(ud.voRef); return; }
        if (ud.voKind === 'boss') { openBossModal(ud.voRef); return; }
        if (ud.voKind === 'tv') { openWallTvModal(); return; }
        if (ud.voKind === 'abs') { openAbs(); return; }
        if (ud.voKind === 'notes') { openStickyNotesModal(); return; }
        if (ud.voKind === 'trophy') { openTrophyModal(); return; }
        if (ud.voKind === 'oee-board') { clickOeeBoard(hits[0].uv); return; }
        if (ud.voKind === 'mtg-board') { openMtgBoard(); return; }
        if (ud.voKind === 'qc-tv') { openQcTv(); return; }
        if (ud.voKind === 'npc') { greetNpc(ud.voRef); return; }
        if (ud.voKind === 'as-tv') { askGo(); return; }
        if (ud.voKind === 'fun') { funGo(ud.voRef); return; }
        if (ud.voKind === 'stock') { openStock(); return; }
        if (ud.voKind === 'hall' && !ud.voRef.room) { walkMeTo(ud.voRef.cx, ud.voRef.cz + 3.2); openMtgBoard(); return; }
        if (ud.voKind === 'desk') { openDeskScreenModal(ud.voRef); return; }
        if (ud.voKind === 'seat') { sitAtFurniture(ud.voRef); return; }
        if (ud.voKind === 'actor' || ud.voKind === 'actor-aura') { selectedId = ud.voRef; selectedRoomId = ''; selectedLineNo = ''; renderInspector(); toggleSide(true); return; }
        if (ud.voKind === 'room' || ud.voKind === 'hall') { var rm = ud.voRef.room || ud.voRef; selectedRoomId = rm.id; selectedId = ''; selectedLineNo = ''; walkMeTo(rm.cx, rm.cz + 1.4, { status: 'meeting', roomId: rm.id, lineNo: '' }); renderInspector(); toggleSide(true); return; }
        if (ud.voKind === 'line') { var lb = ud.voRef; selectedLineNo = lb.no; selectedId = ''; selectedRoomId = ''; walkMeTo(lb.sx, lb.sz, { status: 'gemba', lineNo: lb.no, roomId: '' }); renderInspector(); toggleSide(true); return; }
      }
      var pt = new T.Vector3();
      if (raycaster.ray.intersectPlane(floorPlane, pt)) { toggleSide(false); walkMeTo(pt.x, pt.z); }
    });
    cv.addEventListener('wheel', function (e) { e.preventDefault(); var wy = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1); if (wy) zoomTo(zoomNow() * Math.exp(Math.max(-150, Math.min(150, wy)) * 0.001)); }, { passive: false });

    /* Click on Mini-Map Radar to walk with GPS doorway path */
    var mmCv = q('.vo-mm-cv', vw);
    if (mmCv) mmCv.addEventListener('click', function (e) {
      var r = mmCv.getBoundingClientRect();
      var ux = Math.max(0, Math.min(1, (e.clientX - r.left - 6) / Math.max(1, r.width - 12)));
      var uz = Math.max(0, Math.min(1, (e.clientY - r.top - 6) / Math.max(1, r.height - 12)));
      var wx = W_MIN_X + ux * (W_MAX_X - W_MIN_X), wz = W_MIN_Z + uz * (W_MAX_Z - W_MIN_Z);
      walkMeTo(wx, wz);
      showZoneBanner('🧭 กำลังนำทางไปยังตำแหน่งที่เลือกบนเรดาร์');
    });

    /* Mobile Touch Virtual Joystick */
    var joy = q('.vo-joy', vw), joyKnob = q('.vo-joy-knob', vw), joyPid = null;
    if (joy && joyKnob) {
      function updateJoy(e) {
        var r = joy.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, maxR = r.width * 0.38;
        var dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy) || 1, cl = Math.min(maxR, d);
        var nx = (dx / d) * cl, ny = (dy / d) * cl;
        joyKnob.style.transform = 'translate(' + nx.toFixed(1) + 'px,' + ny.toFixed(1) + 'px)';
        joyVec.x = nx / maxR; joyVec.y = ny / maxR;
      }
      function endJoy() { joyPid = null; joyVec.x = 0; joyVec.y = 0; joyKnob.style.transform = ''; if (myPref.customPos) { savePref(); pushMyLive(false); } }
      joy.addEventListener('pointerdown', function (e) { e.stopPropagation(); joyPid = e.pointerId; joy.setPointerCapture && joy.setPointerCapture(e.pointerId); updateJoy(e); });
      joy.addEventListener('pointermove', function (e) { if (joyPid === e.pointerId) { e.stopPropagation(); updateJoy(e); } });
      joy.addEventListener('pointerup', function (e) { if (joyPid === e.pointerId) endJoy(); });
      joy.addEventListener('pointercancel', function (e) { if (joyPid === e.pointerId) endJoy(); });
    }

    /* The dressing panel keeps the keyboard focus on what was pressed, so the listeners below must not see its clicks */
    qa('.vo-dr,.vo-turn', vw).forEach(function (el) { el.addEventListener('click', function (e) { e.stopPropagation(); if (e.target.closest('button')) uiTick(); onDress(e); }); });
    q('.vo-dr', vw).addEventListener('keydown', onDressKey); q('.vo-dr', vw).addEventListener('input', onMotto); q('.vo-dr', vw).addEventListener('focusout', onMottoEnd);
    qa('.vo-dr,.vo-tools', vw).forEach(function (el) { el.addEventListener('click', function (e) { e.stopPropagation(); onBuild(e); }); });

    var msgF = q('.vo-msgf', vw), msgInp = q('.vo-msginp', vw);
    function commitMsg() { myPref.msg = (msgInp.value || '').trim().slice(0, 36); savePref(); syncWorld(false); pushMyLive(true); }
    msgF.addEventListener('submit', function (e) { e.preventDefault(); commitMsg(); msgInp.blur(); });
    msgInp.addEventListener('change', commitMsg);

    var cFrm = q('.vo-cfrm', vw), cInp = q('.vo-cinp', vw);
    cFrm.addEventListener('submit', function (e) { e.preventDefault(); if (cInp.value.trim()) { sendCampusChat(cInp.value); cInp.value = ''; } });

    vw.addEventListener('submit', function (e) {
      if (e.target.classList.contains('vo-tv-frm')) {
        e.preventDefault();
        var inp = q('.vo-tv-inp', e.target), txt = (inp && inp.value || '').trim(); if (!txt) return;
        if (isViewerRole()) return;
        inp.value = ''; addItem('board', { id: 'b' + Date.now(), text: txt, owner: currentUserNick() || 'ทีม QE', done: false, ts: Date.now() });
      } else if (e.target.classList.contains('vo-lu-frm')) {
        e.preventDefault(); var sh = cleanShop(e.target.elements.shop.value), hv = LUNCH.filter(function (l) { return l[2] === sh; })[0]; if (!sh || teamBusy) return;
        e.target.elements.shop.value = ''; sh = hv ? hv[0] : 'x:' + sh; if (myLunch().toLowerCase() !== sh.toLowerCase()) voteLunch(sh);
      } else if (e.target.classList.contains('vo-note-frm')) {
        e.preventDefault();
        if (isViewerRole()) return;
        var nt = (e.target.elements.ntext && e.target.elements.ntext.value || '').trim().slice(0, 70); if (!nt) return;
        var nc = (e.target.elements.ncolor && e.target.elements.ncolor.value) || 'yellow';
        e.target.elements.ntext.value = ''; playSfx('chat'); addItem('notes', { id: 'n' + Date.now(), text: nt, color: nc, by: currentUserNick() || 'ทีม QE', ts: Date.now() });
      } else if (e.target.classList.contains('vo-desk-frm')) {
        e.preventDefault();
        if (isViewerRole()) return;
        var dk = e.target.getAttribute('data-desk-key'), ttl = (e.target.elements.title.value || '').trim(), url = (e.target.elements.url.value || '').trim(), fi = e.target.elements.imgfile, prev = sharedDesks[dk] || {}, prevImg = prev.img || '';
        var sBtn = q('button[type="submit"]', e.target);
        function finish(imgVal, uploadedNew) {
          pushSharedDesk(dk, { title: ttl, url: url, img: imgVal, by: currentUserNick() || 'ทีม QE', ts: Date.now() }).then(function (ok) {
            if (ok && uploadedNew && prevImg && prevImg !== imgVal && isDeskImgPath(prevImg)) deleteDeskImgPath(prevImg);
            say(ok ? '🖥️ อัปเดตหน้าจอคอม 3 มิติเรียบร้อยแล้ว' : '⚠️ ส่งขึ้น Cloud ไม่สำเร็จ เก็บไว้เฉพาะเครื่องนี้ก่อน');
          });
          openDeskScreenModal(dk);
        }
        if (fi && fi.files && fi.files[0]) {
          if (sBtn) { sBtn.disabled = true; sBtn.textContent = 'กำลังอัปโหลดรูป…'; }
          resizeImageToJpeg(fi.files[0], function (blob, du) {
            uploadDeskImgBlob(dk, blob).then(function (upPath) {
              if (upPath) finish(upPath, true);
              else {
                sharedDesks[dk] = { title: ttl, url: url, img: du, by: currentUserNick() || 'ทีม QE', ts: Date.now(), lo: 1 };
                repaint('desk', dk); say('⚠️ อัปโหลดรูปขึ้น Storage ไม่สำเร็จ เก็บไว้เฉพาะเครื่องนี้ก่อน');
              }
            });
          });
        } else finish(prevImg, false);
      }
    });

    vw.addEventListener('keydown', function (e) { if (e.target.classList && e.target.classList.contains('vo-fd-q')) onFindKey(e); });
    vw.addEventListener('change', function (e) {
      if (e.target.hasAttribute('data-tv-tog')) { if (isViewerRole()) return; var tid = e.target.getAttribute('data-tv-tog'); var on = !!e.target.checked; changeItem('board', tid, function (it) { it.done = on; return it; }); return; }
      if (e.target.hasAttribute('data-oe-sort')) { oeeSort = e.target.value; drawOeeBoard(); var og0 = q('#viewVOffice .vo-ogrid'); if (og0) og0.innerHTML = oeeCells(); return; }
      if (e.target.classList.contains('vo-sel-season')) { applySeasonTheme(e.target.value, false); return; }
      if (e.target.classList.contains('vo-sel-room') && e.target.value) {
        var rid = e.target.value, rm = ROOMS.filter(function (r) { return r.id === rid; })[0];
        if (rm) { walkMeTo(rm.cx, rm.cz + 1.4, { status: 'meeting', roomId: rid, lineNo: '' }); selectedId = ''; selectedLineNo = ''; selectedRoomId = rid; renderInspector(); toggleSide(true); if (camMode === 'orbit') { camRig.ttx = rm.cx; camRig.ttz = rm.cz; camRig.tdist = 22; } }
        e.target.value = ''; setPop(''); e.target.blur();
      } else if (e.target.classList.contains('vo-sel-line') && e.target.value) {
        var lno = e.target.value, bay = LINES.filter(function (b) { return b.no === lno; })[0];
        if (bay) { walkMeTo(bay.sx, bay.sz, { status: 'gemba', lineNo: lno, roomId: '' }); selectedId = ''; selectedRoomId = ''; selectedLineNo = lno; renderInspector(); toggleSide(true); if (camMode === 'orbit') { camRig.ttx = bay.cx; camRig.ttz = bay.cz; camRig.tdist = 20; } }
        e.target.value = ''; setPop(''); e.target.blur();
      }
    });

    vw.addEventListener('input', function (e) { if (e.target.classList.contains('vo-fd-q')) { renderFind(); return; } if (e.target.hasAttribute && e.target.hasAttribute('data-vo-rp') && play && play.type === 'replay') { if (play.timer) toggleRun(); setReplay(+e.target.value); renderPlay(); } });
    vw.addEventListener('click', function (e) {
      var pb = e.target.closest && e.target.closest('[data-vo-pop]');
      if (pb) { var pid = pb.getAttribute('data-vo-pop'); setPop(pid === openPopId ? '' : pid, !e.detail); return; }
      if (!openPopId) return;
      var inPop = e.target.closest('.vo-pop');
      if (!inPop) setPop('');
      else if (e.target.closest('button') && !e.target.closest('[data-vo="toggle-sound"],[data-vo="toggle-amb"],[data-vo="toggle-mus"],[data-vo="toggle-perf"],[data-vo="clr-msg"],[data-vo-cam],[data-vo-rx],[data-vo-miall]')) setPop('', !e.detail);
    });
    vw.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('button') && D.activeElement && D.activeElement.tagName === 'BUTTON') {
        setTimeout(function () { if (D.activeElement && D.activeElement.tagName === 'BUTTON') D.activeElement.blur(); }, 0);
      }
      if (e.target.classList && e.target.classList.contains('vo-modal')) { closeScreenModal(); return; }
      if (e.target.classList && e.target.classList.contains('vo-zhud-x')) { var zh = q('.vo-zhud', vw); if (zh) zh.classList.remove('show'); return; }
      var saBtn = e.target.closest && e.target.closest('[data-seat-act]');
      if (saBtn) {
        var actId = saBtn.getAttribute('data-seat-act');
        if (actId === 'stand') { myPref.sit = false; myPref.sitAct = ''; activeSeatInfo = null; savePref(); syncWorld(false); updateDockToggles(); renderSeatActionBar(); pushMyLive(true); return; }
        if (actId === 'hand') { myPref.hand = !myPref.hand; savePref(); syncWorld(false); updateDockToggles(); renderSeatActionBar(); pushMyLive(true); return; }
        myPref.sitAct = actId; savePref(); syncWorld(false); renderSeatActionBar();
        var saObj = SEAT_ACTIONS.filter(function (x) { return x.id === actId; })[0];
        if (saObj && saObj.rx) sendReaction(saObj.rx); else pushMyLive(true); return;
      }
      var tvDel = e.target.closest && e.target.closest('[data-tv-del]');
      if (tvDel) { if (!isViewerRole()) changeItem('board', tvDel.getAttribute('data-tv-del'), function () { return null; }); return; }
      var suB = e.target.closest && e.target.closest('[data-share-up]'); if (suB) { shareUp(suB.getAttribute('data-share-up'), suB); return; }
      var snDel = e.target.closest && e.target.closest('[data-note-del]');
      if (snDel && !isViewerRole()) { changeItem('notes', snDel.getAttribute('data-note-del'), function () { return null; }); return; }
      var dClr = e.target.closest && e.target.closest('[data-desk-clr]');
      if (dClr && !isViewerRole()) {
        var ck2 = dClr.getAttribute('data-desk-clr'), oldImg = (sharedDesks[ck2] && sharedDesks[ck2].img) || '';
        pushSharedDesk(ck2, { title: '', url: '', img: '', by: currentUserNick() || '', ts: Date.now() }).then(function (ok) {
          if (!ok) shareFail();
          else if (isDeskImgPath(oldImg)) deleteDeskImgPath(oldImg);
        });
        openDeskScreenModal(ck2); return;
      }
      var cmBtn = e.target.closest && e.target.closest('[data-vo-cmode]'); if (cmBtn) { setCamMode(cmBtn.getAttribute('data-vo-cmode')); return; }
      var stBtn = e.target.closest && e.target.closest('[data-vo-st]'); if (stBtn) { setMyStatus(stBtn.getAttribute('data-vo-st')); return; }
      var rxBtn = e.target.closest && e.target.closest('[data-vo-rx]'); if (rxBtn) { sendReaction(rxBtn.getAttribute('data-vo-rx')); return; }
      var flyBtn = e.target.closest && e.target.closest('[data-vo-fly]'); if (flyBtn) { flyToActor(flyBtn.getAttribute('data-vo-fly')); return; }
      var akBtn = e.target.closest && e.target.closest('[data-vo-ack]'); if (akBtn) { doAck(akBtn.getAttribute('data-vo-ack'), akBtn.getAttribute('data-no')); return; }
      var knBtn = e.target.closest && e.target.closest('[data-vo-knock]'); if (knBtn) { sendKnock(knBtn.getAttribute('data-vo-knock')); return; }
      var tmBtn = e.target.closest && e.target.closest('[data-vo-teams]'); if (tmBtn) { var ta = actors.filter(function (x) { return x.id === tmBtn.getAttribute('data-vo-teams'); })[0]; openTeamsChat(ta, tmBtn.getAttribute('data-how')); return; }
      var esB = e.target.closest && e.target.closest('[data-vo-esc]'); if (esB) { onEscalate(esB.getAttribute('data-vo-esc'), esB.getAttribute('data-no')); return; }
      var fdB = e.target.closest && e.target.closest('[data-vo-fd]'); if (fdB) { pickFind(+fdB.getAttribute('data-vo-fd')); return; }
      var dkBtn = e.target.closest && e.target.closest('[data-vo-desk]'); if (dkBtn) { openDeskScreenModal(dkBtn.getAttribute('data-vo-desk')); return; }
      var orBtn = e.target.closest && e.target.closest('[data-vo-open-room]'); if (orBtn) { var orm = ROOMS.filter(function (r) { return r.id === orBtn.getAttribute('data-vo-open-room'); })[0]; if (orm) openRoomProjector(orm); return; }
      var oeB = e.target.closest && e.target.closest('[data-oe]'); if (oeB) { clickOeeModal(oeB.getAttribute('data-oe')); return; }
      var skB0 = e.target.closest && e.target.closest('[data-vo-stock]'); if (skB0) { if (skB0.getAttribute('data-vo-stock') === 'go') goStock(); else openStock(); return; }
      var olBtn = e.target.closest && e.target.closest('[data-vo-open-line]'); if (olBtn) { var olb = LINES.filter(function (b) { return b.no === olBtn.getAttribute('data-vo-open-line'); })[0]; if (olb) openLineMonitor(olb); return; }
      var fBtn = e.target.closest && e.target.closest('[data-vo-focus]'); if (fBtn) { focusZone3D(fBtn.getAttribute('data-vo-focus')); return; }
      var cBtn = e.target.closest && e.target.closest('[data-vo-cam]');
      if (cBtn) {
        var cm = cBtn.getAttribute('data-vo-cam');
        if (cm === 'in') zoomTo(zoomNow() * 0.8);
        else if (cm === 'out') zoomTo(zoomNow() * 1.25);
        else if (cm === 'fit') focusZone3D('all');
        else if (cm === 'light') cycleLight();
        else if (cm === 'fs') setFullscreen(!isFs);
        return;
      }
      if (e.target.closest && e.target.closest('[data-vo-miall]')) { miAll = !miAll; renderMissions(); if (!e.detail) { var ma = q('#viewVOffice [data-vo-miall]'); if (ma) setTimeout(function () { ma.focus(); }, 20); } return; }
      var nxB = e.target.closest && e.target.closest('[data-vo-nx]'); if (nxB) { onNext(nxB.getAttribute('data-vo-nx')); return; }
      var bfB = e.target.closest && e.target.closest('[data-vo-bf]'); if (bfB) { onBrief(bfB.getAttribute('data-vo-bf')); return; }
      var bkB = e.target.closest && e.target.closest('[data-vo-book]'); if (bkB) { openBook(bkB.getAttribute('data-vo-book')); return; }
      var blB = e.target.closest && e.target.closest('[data-vo-bkln]'); if (blB) { closeScreenModal(); goLine(blB.getAttribute('data-vo-bkln')); return; }
      var toB = e.target.closest && e.target.closest('[data-vo-tour]'); if (toB) { onTour(toB.getAttribute('data-vo-tour')); return; }
      var miB = e.target.closest && e.target.closest('[data-vo-mi]'); if (miB) { goMission(miB.getAttribute('data-vo-mi')); return; }
      var pyB = e.target.closest && e.target.closest('[data-vo-play]'); if (pyB) { startPlay(pyB.getAttribute('data-vo-play')); return; }
      var plB = e.target.closest && e.target.closest('[data-vo-pl]'); if (plB) { onPlayBtn(plB.getAttribute('data-vo-pl')); return; }
      var cpB = e.target.closest && e.target.closest('[data-vo-copy]'); if (cpB) { copyText(cpB); return; }
      var gpB = e.target.closest && e.target.closest('[data-vo-gemba-png]'); if (gpB && gpB._rec) { exportGembaPng(gpB._rec); return; }
      var gwO = e.target.closest && e.target.closest('[data-vo-gw-open]'); if (gwO) { var wid = gwO.getAttribute('data-vo-gw-open'), rec0 = loadGembaHist().filter(function (x) { return x.id === wid; })[0]; if (rec0) openGembaSummaryRec(rec0, true); return; }
      var lcBtn = e.target.closest && e.target.closest('[data-vo-line-card]'); if (lcBtn) { showLineCard(lcBtn.getAttribute('data-vo-line-card')); return; }
      var gdBtn = e.target.closest && e.target.closest('[data-vo-guide]');
      if (gdBtn) { if (gdBtn.getAttribute('data-vo-guide') === 'open') openGuideCard(); else { guide = null; var gm = actors.filter(function (a) { return a.isMe; })[0]; if (gm) { gm.path = null; gm.tx = gm.x; gm.tz = gm.z; } } return; }
      var rClick = e.target.closest && e.target.closest('[data-vo-room]');
      if (rClick) { var rid = rClick.getAttribute('data-vo-room'), rm = ROOMS.filter(function (r) { return r.id === rid; })[0]; selectedRoomId = rid; selectedId = ''; selectedLineNo = ''; renderInspector(); toggleSide(true); if (rm && camMode === 'orbit') { camRig.ttx = rm.cx; camRig.ttz = rm.cz; camRig.tdist = 22; } return; }
      var wrBtn = e.target.closest && e.target.closest('[data-vo-walk-room]');
      if (wrBtn) { var wrm = ROOMS.filter(function (r) { return r.id === wrBtn.getAttribute('data-vo-walk-room'); })[0]; if (wrm) { closeScreenModal(); toggleSide(false); } if (wrm) walkMeTo(wrm.cx, wrm.cz + 1.4, { status: 'meeting', roomId: wrm.id, lineNo: '' }); return; }
      var wlBtn = e.target.closest && e.target.closest('[data-vo-walk-line]');
      if (wlBtn) { var wbay = LINES.filter(function (b) { return b.no === wlBtn.getAttribute('data-vo-walk-line'); })[0]; if (wbay) walkMeTo(wbay.sx, wbay.sz, { status: 'gemba', lineNo: wbay.no, roomId: '' }); return; }

      if (e.target.closest && e.target.closest('[data-vo-andon-all]')) {
        andonShowAll = !andonShowAll; renderAndonStrip();
        var moreB = q('#viewVOffice [data-vo-andon-all]'); if (moreB && !e.detail) moreB.focus();
        return;
      }
      var jlBtn = e.target.closest && e.target.closest('[data-vo-jump-line]');
      if (jlBtn) {
        var jno = jlBtn.getAttribute('data-vo-jump-line'), jbay = LINES.filter(function (b) { return b.no === jno; })[0];
        if (jbay) {
          if (modalKind !== 'brief') closeScreenModal(); selectedLineNo = jno; selectedId = ''; selectedRoomId = '';
          playSfx('alert');
          walkMeTo(jbay.sx, jbay.sz, { status: 'gemba', lineNo: jbay.no, roomId: '' });
          if (guide) { toggleSide(false); if (camMode === 'orbit') camRig.tdist = 24; }
          else { if (camMode === 'orbit') { camRig.ttx = jbay.cx; camRig.ttz = jbay.cz; camRig.tdist = 18; } openLineMonitor(jbay); }
        }
        return;
      }
      var tmB = e.target.closest && e.target.closest('[data-tm]'); if (tmB) { onTeamBtn(tmB.getAttribute('data-tm')); return; }
      var act = e.target.closest && e.target.closest('[data-vo]'); if (!act) return;
      var k = act.getAttribute('data-vo');
      if (k === 'open-tv') openWallTvModal();
      else if (k === 'open-brief') openBrief();
      else if (k === 'open-book') openBook('');
      else if (k === 'gemba-hist') openGembaHistoryModal();
      else if (k === 'gemba-hist-clr') { try { localStorage.removeItem(GEMBA_HIST_KEY); } catch (e) {} say('🗑️ ล้างประวัติ Gemba Walk ในเครื่องแล้ว'); openGembaHistoryModal(); }
      else if (k === 'open-notes') openStickyNotesModal();
      else if (k === 'open-trophy') openTrophyModal();
      else if (k === 'open-credits') openCredits();
      else if (k === 'photo') { closeScreenModal(); setTimeout(captureCampusPhoto, 60); }
      else if (k === 'fireworks') { closeScreenModal(); triggerCelebrationSalvo(); }
      else if (k === 'toggle-sound') { soundOn = !soundOn; savePref(); act.classList.toggle('on', soundOn); act.textContent = soundOn ? '🔊 เสียง' : '🔇 เงียบ'; if (soundOn) playSfx('chat'); showZoneBanner(soundOn ? '🔊 เปิดเสียงแจ้งเตือนแล้ว' : '🔇 ปิดเสียงแจ้งเตือนแล้ว'); }
      else if (k === 'toggle-mus') toggleMusic();
      else if (k === 'toggle-amb') {
        ambOn = myPref.amb = !ambOn; savePref(); act.classList.toggle('on', ambOn); act.setAttribute('aria-pressed', String(ambOn)); act.textContent = ambLabel(); ambAt = 0;
        showZoneBanner(ambOn ? '🏭 เปิดเสียงไลน์แล้ว · เดินเข้าใกล้ไลน์ผลิต เสียงจะดังขึ้น' : '🏭 ปิดเสียงไลน์แล้ว');
      }
      else if (k === 'toggle-perf') { perfMode = (perfMode === 'eco' ? 'hq' : 'eco'); savePref(); applyPerfMode(); showZoneBanner(perfMode === 'eco' ? '⚡ โหมดประหยัดแบต (30fps · ปิดเงาหนัก)' : '💎 โหมดภาพคมชัด (60fps · เงาเต็ม)'); }
      else if (k === 'toggle-mm') { showMiniMap = !showMiniMap; var mmEl = q('.vo-mm', vw); if (mmEl) mmEl.classList.toggle('open', showMiniMap); }
      else if (k === 'open-oee') openGembaOeeModal();
      else if (k === 'open-mtg') openMtgBoard();
      else if (k === 'line-dir') W.QELineLive.pick();
      else if (k === 'line-conn') W.QELineLive.connect();
      else if (k === 'clr-msg') { msgInp.value = ''; commitMsg(); }
      else if (k === 'toggle-sit') { myPref.sit = !myPref.sit; if (!myPref.sit) { myPref.sitAct = ''; activeSeatInfo = null; } savePref(); syncWorld(false); updateDockToggles(); renderSeatActionBar(); pushMyLive(true); }
      else if (k === 'toggle-hand') { myPref.hand = !myPref.hand; savePref(); syncWorld(false); updateDockToggles(); renderSeatActionBar(); pushMyLive(true); }
      else if (k === 'toggle-custom') toggleCustom(!showCustom);
      else if (k === 'build-desk') { if (!dress) openMirror(true); }
      else if (k === 'toggle-chat') toggleMiniChat(!chatOpen);
      else if (k === 'open-minichat') toggleMiniChat(true);
      else if (k === 'press-x') triggerPressX();
      else if (k === 'close-modal') closeScreenModal();
      else if (k === 'toggle-side') { selectedId = ''; selectedRoomId = ''; selectedLineNo = ''; renderInspector(); toggleSide(!showSide); }
      else if (k === 'close-card') { selectedId = ''; selectedRoomId = ''; selectedLineNo = ''; toggleSide(false); }
      else if (k === 'open-work') openWork();
      else if (k === 'goto-meet') { closeScreenModal(); closeOffice(false); var bM = qa('#qe105Sb .qe105-mid .qe105-it').filter(function (b) { return /ประชุม/.test(b.textContent || ''); })[0]; if (bM) bM.click(); }
      else if (k === 'goto-initctl') {
        closeScreenModal(); closeOffice(false);
        var bJ = D.getElementById('tabJ') || qa('#qe105Sb .qe105-mid .qe105-it').filter(function (b) { return /Main QE Jobs/i.test(b.textContent || ''); })[0];
        if (bJ) bJ.click();
        setTimeout(function () { var icBtn = q('[data-mj-tab="initial"]') || qa('#viewMainJobs button').filter(function (x) { return /Initial control/i.test(x.textContent || ''); })[0]; if (icBtn) icBtn.click(); }, 180);
      }
    });
    return vw;
  }

  function openOffice(no) {
    no = typeof no === 'string' ? no : '';
    if (!renderer && !floorTried) {
      if (myPref.floor) FLOOR_ROW = cleanFloor(myPref.floor);
      say('🗺️ กำลังโหลดผังไลน์…');
      floorWait = true; pullFloor(FLOOR_ROW ? 2500 : 6000).then(function (got) { floorWait = false; if (!got) setTimeout(function () { loadFloor().catch(function () {}); }, 4000); openOffice(no); }); return;
    } else if (!renderer && floorWait) return;
    var vw = buildView();
    if (!active) { prevViewId = ''; for (var i = 0; i < VIEW_IDS.length; i++) { var el0 = D.getElementById(VIEW_IDS[i]); if (el0 && getComputedStyle(el0).display !== 'none') { prevViewId = VIEW_IDS[i]; break; } } }
    VIEW_IDS.forEach(function (id) { var el = D.getElementById(id); if (el) el.style.display = 'none'; });
    qa('#qe105Sb .qe105-it').forEach(function (b) { b.classList.remove('qe105-on'); });
    qa('.nv-tab.on,.tabbtn.on').forEach(function (b) { b.classList.remove('on'); });
    var sbBtn = q('#qe105Sb .vo-sbb'); if (sbBtn) sbBtn.classList.add('qe105-on');
    D.documentElement.classList.remove('qe105-open');
    vw.style.display = 'flex'; D.body.classList.add('vo-on');
    active = true; lastTs = 0; showSide = false; toggleSide(false); toggleCustom(false); closeScreenModal();
    var cv = q('.vo-cv', vw);
    if (!renderer && cv) build3DCampus(cv);
    syncWorld(true); syncRendererSize(); renderChatFeed(); updateDockToggles(); updateCamModeButtons(); renderSeatActionBar();
    if (!ro && W.ResizeObserver) { var stg = q('.vo-stage', vw); if (stg) { ro = new ResizeObserver(syncRendererSize); ro.observe(stg); } }
    if (meA()) setCamMode('third'); else { focusZone3D('all'); camFirst = true; } renderInspector(); startLiveLoops(); openAt = -1;
    if (no) setTimeout(function () { openFromLink(no); }, 500);
    else if (!myPref.tour && !tour) setTimeout(function () { if (active && !tour && !myPref.tour) startTour(); }, 900);
    cAF(rafId); rafId = rAF(stepLoop); W.scrollTo(0, 0); realSoon(2500);
  }
  function closeOffice(restorePrev) {
    if (!active) return;
    closeMirror(); endPlay(true); active = false; ambStop(); musStop(); stopLiveLoops(); setFullscreen(false); D.body.classList.remove('vo-on'); cAF(rafId);
    var vw = D.getElementById('viewVOffice'); if (vw) vw.style.display = 'none';
    var sbBtn = q('#qe105Sb .vo-sbb'); if (sbBtn) sbBtn.classList.remove('qe105-on');
    if (restorePrev !== false && prevViewId) { var prev = D.getElementById(prevViewId); if (prev) prev.style.display = ''; }
  }

  function ensureSidebar() {
    var sb = D.getElementById('qe105Sb'); if (!sb) return;
    if (!sb.querySelector('.vo-sbb')) {
      var items = qa('.qe105-mid .qe105-it', sb), hoshin = null;
      for (var i = 0; i < items.length; i++) { if (/Hoshin/i.test(items[i].textContent || '')) { hoshin = items[i]; break; } }
      var b = D.createElement('button'); b.type = 'button'; b.className = 'qe105-it vo-sbb';
      b.title = 'Virtual Office 3D — Anime-Realism 360° / บุคคลที่ 3 / Personal View + จอ TV แผนทีม & %OEE/%NG';
      b.setAttribute('aria-label', 'Virtual Office');
      b.innerHTML = '<span class="qe105-ic">🏢</span><span class="qe105-tx">Virtual Office</span><span class="qe105-bd" hidden></span>';
      if (hoshin && hoshin.parentNode) hoshin.parentNode.insertBefore(b, hoshin.nextSibling); else { var mid = q('.qe105-mid', sb); if (mid) mid.appendChild(b); }
    }
    qa('.qe105-tl', sb).forEach(function (tl) { if (/^คู่มือ/.test((tl.textContent || '').trim()) && !tl.classList.contains('vo258-sb-hide')) tl.classList.add('vo258-sb-hide'); });
    var menu = D.getElementById('nvMenu');
    if (menu && !D.getElementById('vo258HelpMi')) {
      var hm = D.createElement('button'); hm.type = 'button'; hm.id = 'vo258HelpMi'; hm.className = 'nv-mi';
      hm.innerHTML = '<span>❓ คู่มือการใช้งาน<small>คู่มือและความหมายของเมนูทั้งหมด</small></span>';
      hm.addEventListener('click', function () { var hBtn = D.getElementById('nvHelp'); if (hBtn) hBtn.click(); menu.classList.remove('open'); });
      menu.appendChild(hm);
    }
  }
  D.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null; if (!t) return;
    if (t.closest('.vo-sbb')) { e.preventDefault(); e.stopPropagation(); openOffice(); return; }
    var otherNav = t.closest('#qe105Sb .qe105-mid .qe105-it:not(.vo-sbb):not(.qe105-tl):not(.lk-sbb),.nv-tab,.tabbtn');
    if (otherNav && active) closeOffice(true);
  }, true);

  var ctrlAlone = false, mv = {}; /* kept apart from the actor: every update of the team makes new actors */
  D.addEventListener('pointerdown', function () { ctrlAlone = false; }, true); D.addEventListener('wheel', function () { ctrlAlone = false; }, { capture: true, passive: true });
  function standUp(me) { if (!myPref.sit) return; myPref.sit = false; myPref.sitAct = ''; activeSeatInfo = null; me.sit = false; updateDockToggles(); renderSeatActionBar(); }
  function doJump() { var me = meA(); if (!me || !motionOn() || mv.jump) return; standUp(me); mv.duck = 0; mv.jump = performance.now(); }
  function doDuck() { var me = meA(); if (!me || q('#viewVOffice .vo-modal.open')) return; if (!mv.duck) standUp(me); mv.duck = mv.duck ? 0 : 1; }
  function doDash() {
    var me = meA(), now = performance.now(); if (!me || now < (mv.dashAt || 0) || q('#viewVOffice .vo-modal.open')) return;
    var f = (keys.up - keys.down) - joyVec.y, s = (keys.right - keys.left) + joyVec.x, y = camMode === 'orbit' ? camRig.yaw : camRig.fpYaw, dx = Math.sin(me.yaw || 0), dz = Math.cos(me.yaw || 0);
    if (Math.abs(f) + Math.abs(s) > 0.05) { dx = -Math.sin(y) * f + Math.cos(y) * s; dz = -Math.cos(y) * f - Math.sin(y) * s; } else if (camMode === 'first') { dx = -Math.sin(y); dz = -Math.cos(y); }
    var l = Math.hypot(dx, dz) || 1; standUp(me); guide = null; mv.dash = { x: dx / l, z: dz / l, left: 5.5 }; mv.dashAt = now + 650;
  }
  function stepDash(me, dt) { /* short steps, so that nobody goes through a wall */
    var d = mv.dash, go = Math.min(d.left, 32 * dt), n = Math.max(1, Math.ceil(go / 0.25)), i, r0, x = me.x, z = me.z;
    for (i = 0; i < n; i++) { r0 = resolveMove3D(me.x, me.z, me.x + d.x * go / n, me.z + d.z * go / n); me.x = r0.x; me.z = r0.z; }
    me.tx = me.x; me.tz = me.z; me.path = null; me.targetYaw = null; me._moving = true; me.yaw = Math.atan2(d.x, d.z); me.walkPhase += dt * 20; d.left -= go;
    updateMyZoneFromPos(me); myPref.x = Number(me.x.toFixed(1)); myPref.z = Number(me.z.toFixed(1)); myPref.customPos = true; myPref.manual = true;
    if (d.left <= 0.01 || Math.hypot(me.x - x, me.z - z) < go * 0.2) { mv.dash = null; savePref(); pushMyLive(false); }
  }
  function poseMoves(en, a, now, dt, anim) {
    var p = mv.jump ? (now - mv.jump) / 560 : 1, up = p < 1 && anim ? Math.sin(p * Math.PI) : 0; if (p >= 1) mv.jump = 0;
    var want = mv.duck && !a.sit ? 1 : 0, c = mv.dk || 0, lean = mv.dash ? 0.3 : 0; mv.dk = c = anim ? c + (want - c) * Math.min(1, dt * 14) : want; if (Math.abs(want - c) < 0.01) mv.dk = c = want;
    en.group.position.y = 0.22 + up * 1.35; en.halo.position.y = 0.04 - up * 1.35; if (lean) en.body.rotation.x = lean;
    if (up) { en.legL.rotation.x = -0.95 * up; en.legR.rotation.x = -0.25 * up; en.shinL.rotation.x = 1.35 * up; en.shinR.rotation.x = 0.9 * up; en.armL.rotation.set(-2.3 * up, 0, -0.25); en.foreL.rotation.x = -0.4; if (!a.hand) { en.armR.rotation.set(-2.3 * up, 0, 0.25); en.foreR.rotation.x = -0.4; } }
    else if (mv.dash) { en.armL.rotation.set(0.95, 0, -0.2); en.foreL.rotation.x = -0.35; if (!a.hand) { en.armR.rotation.set(0.95, 0, 0.2); en.foreR.rotation.x = -0.35; } }
    if (c > 0.01 && !up) { /* down on the knees: the feet stay on the floor */
      var w = 0.92 * c; en.body.position.y -= 1.36 * (1 - Math.cos(w)); en.legL.rotation.x -= w; en.legR.rotation.x -= w; en.shinL.rotation.x += 1.92 * w; en.shinR.rotation.x += 1.92 * w; en.legL.rotation.z -= 0.1 * c; en.legR.rotation.z += 0.1 * c; if (!lean) { en.body.rotation.x = 0.3 * c; en.legL.rotation.x -= 0.3 * c; en.legR.rotation.x -= 0.3 * c; }
      if (!a._moving && !a.hand) { reach(en, 'L', 0.26, 1.52, 0.42, 0.9, -0.6, -0.3, c); reach(en, 'R', 0.26, 1.52, 0.42, 0.9, -0.6, -0.3, c); }
    }
  }
  function setKey(e, down) {
    if (!active) return;
    if (down && e.key === 'Escape') {
      e.preventDefault();
      if (openPopId) { setPop('', true); return; }
      if (q('#viewVOffice .vo-modal.open')) { closeScreenModal(); return; }
      if (dress) { askClose(); return; }
      if (chatOpen) { toggleMiniChat(false); return; }
      if (showSide) { toggleSide(false); return; }
      if (play) { endPlay(); return; }
      if (myPref.sit) { myPref.sit = false; myPref.sitAct = ''; activeSeatInfo = null; savePref(); syncWorld(false); updateDockToggles(); renderSeatActionBar(); pushMyLive(true); return; }
      if (camMode === 'first') { setCamMode('third'); return; }
      if (camBack) { backCam(); return; }
      if (isFs) { setFullscreen(false); return; }
      return;
    }
    var ae = D.activeElement;
    if (ae && (/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) || ae.isContentEditable)) return;
    if (down && dress && dress.build) { bdKey(e); return; }
    /* Ctrl pressed and let go by itself ducks or stands up. Not while it is held: Ctrl+W would close the page */
    if (e.key === 'Control') { if (down) { if (!e.repeat) ctrlAlone = !dress && !e.altKey && !e.shiftKey; } else if (ctrlAlone) { ctrlAlone = false; doDuck(); } return; }
    if (down) ctrlAlone = false;
    if (down && e.key === 'Shift' && !e.repeat && !dress && !e.ctrlKey && !e.altKey && !e.metaKey) { doDash(); return; }
    if (down && (dress || e.ctrlKey || e.altKey || e.metaKey)) return; /* leave browser and app shortcuts alone; nobody walks while looking in the mirror */
    var k = e.key || '', cd = e.code || '';
    var isSpace = (cd === 'Space' || k === ' ');
    if (isSpace && ae && ae.closest && ae.closest('button,a[href],summary,[role="button"]')) return; /* Space presses the focused button */
    if (down && (isSpace || cd === 'KeyX' || k === 'x' || k === 'X')) {
      e.preventDefault();
      if (nearTarget) { triggerPressX(); return; }
      if (isSpace && !e.repeat) doJump();
      return;
    }
    if (down && (cd === 'KeyV' || k === 'v' || k === 'V')) { e.preventDefault(); setCamMode(camMode === 'orbit' ? 'third' : (camMode === 'third' ? 'first' : 'orbit')); return; }
    if (down && play && play.type === 'asakai' && (cd === 'ArrowRight' || cd === 'ArrowLeft' || cd === 'PageDown' || cd === 'PageUp')) { e.preventDefault(); if (!e.repeat) stepPlay(cd === 'ArrowRight' || cd === 'PageDown' ? 1 : -1); return; }
    /* Physical key code (KeyW/A/S/D) works seamlessly on BOTH English & Thai keyboard layouts! */
    if (cd === 'KeyW' || cd === 'ArrowUp' || k === 'ArrowUp' || k === 'w' || k === 'W' || k === 'ไ' || k === '"') { keys.up = down; if (down) e.preventDefault(); }
    else if (cd === 'KeyS' || cd === 'ArrowDown' || k === 'ArrowDown' || k === 's' || k === 'S' || k === 'ห' || k === 'ฆ') { keys.down = down; if (down) e.preventDefault(); }
    else if (cd === 'KeyA' || cd === 'ArrowLeft' || k === 'ArrowLeft' || k === 'a' || k === 'A' || k === 'ฟ' || k === 'ฤ') { keys.left = down; if (down) e.preventDefault(); }
    else if (cd === 'KeyD' || cd === 'ArrowRight' || k === 'ArrowRight' || k === 'd' || k === 'D' || k === 'ก' || k === 'ฏ') { keys.right = down; if (down) e.preventDefault(); }
    if (!down && myPref.customPos) { savePref(); pushMyLive(false); }
  }
  /* A mouse click should not leave the button focused, so Space still opens what is in front of the avatar */
  D.addEventListener('click', function (e) {
    if (active && e.target && e.target.closest && e.target.closest('#viewVOffice button')) uiTick();
    if (!active || !e.detail) return;
    var b = e.target && e.target.closest ? e.target.closest('#viewVOffice button,#qe105Sb .vo-sbb') : null; if (!b || b.closest('.vo-modal')) return;
    setTimeout(function () { if (D.activeElement === b) b.blur(); }, 0);
  });
  /* bootstrap-v98 takes a dialog inside a closed overlay for an open one and then swallows every Tab. In the office only a dialog that can be seen may hold the Tab key */
  W.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' && active && !qa('[role="dialog"][aria-modal="true"]').some(function (d) { return d.getClientRects().length && getComputedStyle(d).visibility !== 'hidden'; })) e.stopPropagation();
  }, true);
  W.addEventListener('keydown', onSlash, true); /* before the main search, which also listens to / */
  D.addEventListener('keydown', function (e) { setKey(e, 1); });
  D.addEventListener('keyup', function (e) { setKey(e, 0); });
  W.addEventListener('blur', function () { keys.up = keys.down = keys.left = keys.right = 0; joyVec.x = 0; joyVec.y = 0; });
  D.addEventListener('visibilitychange', function () {
    if (D.hidden) { cAF(rafId); rafId = 0; ambStop(); musStop(); }
    else if (active && !rafId) { lastTs = 0; rafId = rAF(stepLoop); }
  });

  var tm = 0, sbObs = null;
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; ensureSidebar(); if (sbObs && q('#qe105Sb .vo-sbb') && D.getElementById('vo258HelpMi')) { sbObs.disconnect(); sbObs = null; } }, 80); }
  function start() { ensureSidebar(); if (!q('#qe105Sb .vo-sbb') || !D.getElementById('vo258HelpMi')) { sbObs = new MutationObserver(sched); sbObs.observe(D.body, { childList: true, subtree: true }); } }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
  if (W.QELineLive) W.QELineLive.on(onLineLive);
  if (W.QEVNotify) W.QEVNotify.onKnock = function () { if (active) playSfx('knock'); };
  W.QEVOffice = {
    open: openOffice, close: closeOffice, setCamMode: setCamMode, react: sendReaction,
    openTV: openWallTvModal, openBrief: openBrief, openBook: openBook, openOEE: openGembaOeeModal, openDesk: openDeskScreenModal,
    setLineState: function (no, st) { lineStateMap[no] = st === 'breakdown' ? 'breakdown' : 'normal'; syncWorld(false); }
  };
})();
