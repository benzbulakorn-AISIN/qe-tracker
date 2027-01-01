/* voffice-tv-v319: films and karaoke on the two screens of the lounge, for everybody at the same time.
   The picture is the ordinary YouTube player (youtube-nocookie.com) in a frame behind the 3D canvas, seen through a hole at the screen, so people stand in front of it.
   Nothing is asked from YouTube until a clip runs and this person is at that screen. No script of YouTube is loaded, only messages go to and from the frame.
   What runs: one small state per screen, { v clip, at when its first second was (clock of the database), p seconds if paused, n version, by who, d length, t title, q queue }.
   It travels with the live row the office already sends; the newest n wins, and everybody in the office carries it on, so the film stays when the one who started it leaves. */
(function () {
  'use strict';
  var D = document, W = window, HOST = 'https://www.youtube-nocookie.com', PW = 1280, PH = 720, QMAX = 20, LEAD = 4000;
  var SCREENS = {
    movie: { x: 46, y: 2.75, z: -21.40, w: 6.9, h: 3.88, x1: 36, x2: 56, z1: -24, z2: -11.1, name: '🎬 จอหนัง' },
    sing: { x: 47.6, y: 2.5, z: -10.93, w: 6.2, h: 3.4875, x1: 38.5, x2: 56, z1: -11.1, z2: 0, name: '🎤 จอคาราโอเกะ' }
  }, KEYS = ['movie', 'sing'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function cut(s, n) { return typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n) : ''; }
  function clock(s) { s = Math.max(0, Math.floor(s || 0)); var h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (x < 10 ? '0' : '') + x; }
  function isId(v) { return typeof v === 'string' && /^[\w-]{11}$/.test(v); }

  /* a link as people copy it, with or without words around it: { v, s seconds, t the words } */
  function parse(txt) {
    txt = String(txt || '').trim(); if (isId(txt) && /[\d_A-Z-]/.test(txt)) return { v: txt, s: 0, t: '' };
    var m = txt.match(/(?:https?:\/\/)?(?:[\w-]+\.)?(?:youtube\.com|youtu\.be|youtube-nocookie\.com)\/\S+/i); if (!m) return null; var u;
    try { u = new URL(/^https?:/i.test(m[0]) ? m[0] : 'https://' + m[0]); } catch (e) { return null; }
    if (!/^(?:[\w-]+\.)?(?:youtube\.com|youtu\.be|youtube-nocookie\.com)$/i.test(u.hostname)) return null;
    var p = u.pathname.split('/').filter(Boolean), v = /youtu\.be$/i.test(u.hostname) ? p[0] : /^(?:shorts|live|embed|v)$/.test(p[0] || '') ? p[1] : u.searchParams.get('v'); if (!isId(v)) return null;
    var t = u.searchParams.get('t') || u.searchParams.get('start') || '', h = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/), s = h ? (+h[1] || 0) * 3600 + (+h[2] || 0) * 60 + (+h[3] || 0) : 0;
    return { v: v, s: Math.min(s, 43200), t: cut(txt.replace(m[0], ' ').replace(/\s+/g, ' '), 60) };
  }
  /* what comes in with somebody's live row is checked field by field */
  function clean(o, now) {
    if (!o || typeof o !== 'object') return null; var n = +o.n, at = +o.at; if (!(n > 1.6e12) || n > now + 60000) return null;
    if (o.v === '') return { v: '', n: n }; if (!isId(o.v) || !isFinite(at) || at < now - 864e5 * 2 || at > now + 60000) return null;
    return { v: o.v, at: at, p: typeof o.p === 'number' && o.p >= 0 && o.p < 172800 ? o.p : null, n: n, by: cut(o.by, 24), d: +o.d > 0 && +o.d < 172800 ? +o.d : 0, t: cut(o.t, 80),
      q: (Array.isArray(o.q) ? o.q : []).slice(0, QMAX).filter(function (i) { return i && isId(i.v); }).map(function (i) { return { v: i.v, by: cut(i.by, 24), t: cut(i.t, 60), i: cut(i.i, 8) }; }) };
  }

  /* ---------- one frame with the player in it ---------- */
  function Player(box, cls, s) {
    var me = this, w = D.createElement('div'), f = D.createElement('iframe'); w.className = 'vo-tvf ' + cls; w.setAttribute('aria-hidden', 'true'); me.v = s.v; me.w = w; me.f = f; me.info = {}; me.at = 0; me.err = 0; me.seekAt = 0; me.wait = 4000; me.vol = -1; me.loud = null; me.stuck = 0; me.kick = 0; me.buf = 0; me.mutAt = 0; me.lead = 0.2; me.learn = false;
    f.width = PW; f.height = PH; f.tabIndex = -1; f.title = 'YouTube'; f.setAttribute('allow', 'autoplay; encrypted-media'); f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.src = HOST + '/embed/' + s.v + '?enablejsapi=1&autoplay=1&mute=1&controls=0&disablekb=1&fs=0&rel=0&playsinline=1&iv_load_policy=3&start=' + Math.floor(s.start) + '&origin=' + encodeURIComponent(W.location.origin);
    me.on = function (e) {
      if (e.origin !== HOST || e.source !== f.contentWindow) return; var d; try { d = JSON.parse(e.data); } catch (x) { return; } if (!d) return;
      if (d.event === 'onError') { me.err = +d.info || +(d.info && d.info.errorCode) || 1; return; }
      if (d.info && typeof d.info === 'object') { Object.assign(me.info, d.info); if (d.info.currentTime != null) me.at = performance.now(); }
    };
    W.addEventListener('message', me.on); w.appendChild(f); box.insertBefore(w, box.firstChild);
    me.hello = setInterval(function () { if (me.at) { clearInterval(me.hello); me.say('addEventListener', ['onError']); return; } me.post({ event: 'listening', id: 1 }); }, 300);
  }
  Player.prototype = {
    post: function (o) { try { this.f.contentWindow.postMessage(JSON.stringify(o), HOST); } catch (e) {} },
    say: function (fn, a) { this.post({ event: 'command', func: fn, args: a || [] }); },
    pos: function () { return (this.info.currentTime || 0) + (this.info.playerState === 1 ? (performance.now() - this.at) / 1000 : 0); },
    len: function () { var d = +this.info.duration; return d > 0 && !this.live() ? d : 0; },
    live: function () { return !!(this.info.videoData && this.info.videoData.isLive); },
    kill: function () { clearInterval(this.hello); W.removeEventListener('message', this.on); this.w.remove(); },
    sound: function (vol) { /* 0-100 */
      if (!this.at) return; vol = Math.round(vol); var loud = vol > 0, t = performance.now(); /* what the player says counts: a word sent too early is lost */
      if (loud !== this.loud || (typeof this.info.muted === 'boolean' && this.info.muted === loud && t - this.mutAt > 2000)) { this.loud = loud; this.mutAt = t; this.vol = -1; this.say(loud ? 'unMute' : 'mute'); } if (loud && Math.abs(vol - this.vol) > 1) { this.vol = vol; this.say('setVolume', [vol]); }
    },
    follow: function (want, paused) { /* want: seconds of the clip at this moment, below 0 while it waits to start */
      var s = this.info.playerState, t = performance.now(); if (!this.at) return; if (this.live()) { if (paused !== (s === 2) && t - this.kick > 1200) { this.kick = t; this.say(paused ? 'pauseVideo' : 'playVideo'); } return; }
      var hold = paused || want < -0.25, to = Math.max(0, want), off = this.pos() - to;
      if (hold) { if (s === 1 || s === 3) { if (t - this.kick > 700) { this.kick = t; this.say('pauseVideo'); } } else if (Math.abs(off) > 0.6 && t - this.seekAt > (s === -1 ? 6000 : 1500)) { this.seekAt = t; this.say('seekTo', [to, true]); } return; }
      if (this.len() && want > this.len() - 0.5) return;
      if (s !== 1 && s !== 3) { if (t - this.kick > 1200) { this.kick = t; this.stuck++; this.say('playVideo'); } return; }
      if (s === 3) { if (!this.buf) this.buf = t; else if (t - this.buf > 7000) { this.buf = t; this.say('seekTo', [to + 1, true]); } return; } this.buf = 0; /* loading for too long: ask for a fresh place */
      if (s === 1 && this.learn && t - this.seekAt > 1200) { this.learn = false; if (Math.abs(off) < 6) this.lead = Math.max(0, Math.min(5, this.lead - off)); if (off < -1.2) this.wait = 1500; } /* how long this computer needs to load after a jump: the next jump goes that much further */
      if (s === 1) { if (Math.abs(off) <= 1.2) { this.wait = 4000; this.stuck = 0; } else if (t - this.seekAt > this.wait) { this.seekAt = t; this.wait = Math.min(20000, this.wait * 1.6 + 1500); this.learn = true; this.say('seekTo', [to + this.lead, true]); } } /* an advertisement does not move: ask again less and less often */
    }
  };

  /* ---------- the two screens. h: what the office lends (see voffice-v319) ---------- */
  function create(h) {
    var st = { movie: null, sing: null }, main = null, wall = null, cur = '', big = false, loud = false, holes = {}, timer = 0, bar = null, seen = {}, farAt = 0, M = null, C = null, shut = '', found = {}, asked = 0, side = null;
    function now() { return h.now(); }
    function live(k) { return st[k] && st[k].v ? st[k] : null; }
    function want(s) { return s.p != null ? s.p : (now() - s.at) / 1000; }
    function next(k, s, n) { /* the queue, the same on every computer: nobody has to be the one who decides */
      var a = s.q && s.q[0]; return a ? { v: a.v, at: (s.d ? s.at + s.d * 1000 : now()) + LEAD, p: null, n: n, by: a.by, d: 0, t: a.t, q: s.q.slice(1) } : { v: '', n: n };
    }
    function set(k, s, mine) { st[k] = s; if (mine) h.push(); paint(true); step(); }
    function put(k, o) { var s = st[k] || {}; set(k, Object.assign({ v: s.v, at: s.at, p: s.p == null ? null : s.p, by: s.by, d: s.d || 0, t: s.t || '', q: s.q || [] }, o, { n: Math.max(now(), (s.n || 0) + 1) }), true); }
    function take(o) { /* from a live row */
      if (!o || typeof o !== 'object') return; var ch = false; KEYS.forEach(function (k) { var a = clean(o[k], now()), b = st[k]; if (!a) return; if (!b || a.n > b.n) { st[k] = a; ch = true; if (k === 'sing') again(a); } else if (a.n === b.n && a.v === b.v) { if (!b.d && a.d) b.d = a.d; if (!b.t && a.t) b.t = a.t; } });
      if (ch) { paint(true); step(); }
    }
    /* two people who pick a song in the same moment: the newer state wins, so the song that fell out of it is put back by the one who picked it */
    var mine = [];
    function ask(c) { var o = { v: c.v, by: cut(h.nick(), 24), t: cut(c.t, 60), i: Math.random().toString(36).slice(2, 10) }; mine = mine.filter(function (x) { return now() - x.n < 30000; }).concat([{ o: o, n: now() }]); return o; }
    function again(a) {
      if (!a.v) { mine = []; return; } var lost = mine.filter(function (x) { return a.n - x.n < 12000 && a.v !== x.o.v && !a.q.some(function (y) { return y.i === x.o.i; }); }); if (!lost.length) return;
      mine = mine.filter(function (x) { return lost.indexOf(x) < 0; }); setTimeout(function () { var s = live('sing'); if (s && s.q.length < QMAX) put('sing', { q: s.q.concat(lost.map(function (x) { return x.o; })).slice(0, QMAX) }); }, 50);
    }
    function send() { var o = {}, any = false; KEYS.forEach(function (k) { if (st[k]) { o[k] = st[k]; any = true; } }); return any ? o : null; }

    function start(k, c) { put(k, { v: c.v, at: now() + LEAD - (c.s || 0) * 1000, p: null, by: cut(h.nick(), 24), d: 0, t: c.t || '' }); loud = true; seen = {}; shut = ''; step(); }
    function control(a, k, v, id) {
      var s = live(k); if (!h.can()) { h.banner('👀 บัญชีผู้ชม ดูได้อย่างเดียว'); return; } if (!s) return; var w = Math.max(0, want(s)), len = s.d || 0;
      if (a === 'play') put(k, s.p != null ? { p: null, at: now() - s.p * 1000 } : { p: Math.round(w * 10) / 10 });
      else if (a === 'seek') { w = Math.max(0, len ? Math.min(len - 2, v) : v); put(k, s.p != null ? { p: w } : { at: now() - w * 1000 }); }
      else if (a === 'next') { var n = next(k, Object.assign({}, s, { d: 0 }), Math.max(now(), s.n + 1)); set(k, n, true); }
      else if (a === 'stop') set(k, { v: '', n: Math.max(now(), s.n + 1) }, true);
      else if (/^(drop|up|down|top)$/.test(a)) { /* the queue may have moved on since it was drawn: the song is found again */
        var q = s.q.slice(), x = q[v] && q[v].v === id ? v : q.map(function (y) { return y.v; }).indexOf(id); if (x < 0) return; var g = q.splice(x, 1)[0];
        if (a === 'drop') mine = mine.filter(function (y) { return y.o.i !== g.i; }); else q.splice(a === 'top' ? 0 : a === 'up' ? Math.max(0, x - 1) : x + 1, 0, g); put(k, { q: q });
      }
    }
    /* one box for both: a name is looked up (our own server asks YouTube, see h.search), a link is taken as it is */
    function pick(k, c) {
      if (!h.can()) return; var s = live(k);
      if (s && k === 'sing') { if (s.q.length >= QMAX) { h.banner('🎶 คิวเต็มแล้ว (' + QMAX + ' เพลง)'); return; } put(k, { q: s.q.concat([ask(c)]) }); h.banner('🎶 ต่อคิวแล้ว · เพลงที่ ' + st[k].q.length); return; }
      if (k === 'sing') { ask(c); start(k, c); h.banner('🎤 เพลงแรกกำลังเริ่ม · เลือกเพลงต่อไปใส่คิวได้เลย'); return; }
      start(k, c); h.close(); h.banner('▶ กำลังเปิดให้ทุกคน · เริ่มพร้อมกันในไม่กี่วินาที');
    }
    function show(f) { var c = f.closest('.vo-mcard'); if (c) c.scrollTop += f.getBoundingClientRect().top - c.getBoundingClientRect().top - 72; }
    function say(k, t, more) { found[k] = { msg: t, more: more || '', list: [] }; list(k); }
    function submit(f) {
      var k = f.getAttribute('data-tvf'), i = f.querySelector('input'), x = i.value.trim(), c = parse(x); if (!h.can()) return;
      if (!x) { say(k, k === 'sing' ? 'พิมพ์ชื่อเพลงก่อนครับ' : 'พิมพ์ชื่อหนังหรือเพลงก่อนครับ'); i.focus(); return; }
      if (c) { i.value = ''; found[k] = null; list(k); pick(k, c); return; }
      if (/^https?:\/\//i.test(x)) { say(k, 'ลิงก์นี้ใช้ไม่ได้ พิมพ์ชื่อแทนได้เลย หรือใช้ลิงก์คลิปจาก YouTube'); return; }
      var my = ++asked; say(k, '🔍 กำลังค้นหา…');
      h.search(cut(x, 80), k).then(function (l) {
        if (my !== asked) return; l = (Array.isArray(l) ? l : []).filter(function (o) { return o && isId(o.v); }).slice(0, 10).map(function (o) { return { v: o.v, t: cut(o.t, 80), c: cut(o.c, 40), d: +o.d > 0 ? +o.d : 0 }; });
        if (!l.length) say(k, 'ไม่พบคลิปที่เล่นในนี้ได้ ลองพิมพ์ชื่ออื่น'); else { found[k] = { msg: '', list: l }; list(k); show(f); }
      }, function (e) { if (my === asked) say(k, e && e.message === 'quota' ? 'วันนี้ค้นหาครบโควตาแล้ว เลือกจากรายการล่าสุด หรือใช้ลิงก์ YouTube' : e && e.message === 'setup' ? 'ช่องค้นหายังไม่เปิดใช้งาน ใช้ลิงก์ YouTube ในช่องเดิมไปก่อนได้' : 'ค้นหาไม่สำเร็จ ลองใหม่อีกครั้ง', x); });
    }
    function row(k, o) { /* a card with the cover. The picture comes from YouTube's picture server by the id of the clip alone */
      var add = k === 'sing' && live(k), what = add ? 'ต่อคิว' : 'เล่นให้ทุกคน', t = esc(o.t || 'คลิป YouTube');
      return '<li><button type="button" data-tv="pick" data-v="' + o.v + '" aria-label="' + what + ': ' + t + '" title="' + t + '"><b class="pic"><i aria-hidden="true">' + (add ? '＋' : '▶') + '</i><img src="https://i.ytimg.com/vi/' + o.v + '/mqdefault.jpg" alt="" width="320" height="180" decoding="async">' + (o.d ? '<u>' + clock(o.d) + '</u>' : '') + (add ? '<em>＋ ต่อคิว</em>' : '') + '</b><span>' + t + '</span>' + (o.c ? '<small>' + esc(o.c) + '</small>' : '') + '</button></li>';
    }
    function listHtml(k) {
      var f = found[k], old = h.recent(k).filter(function (o) { return o && isId(o.v); });
      return (f && f.msg ? '<p class="vo-tver" role="status">' + esc(f.msg) + '</p>' + (f.more ? '<button type="button" class="vo-tvyt" data-tv="yt">↗ เปิดหน้าต่างใหม่ ค้น “' + esc(f.more) + '” ใน YouTube</button>' : '') : '') + (f && f.list.length ? '<ul class="vo-tvr" aria-label="ผลค้นหา">' + f.list.map(function (o) { return row(k, o); }).join('') + '</ul>' : old.length ? '<h4 class="vo-tvh">🕘 เปิดล่าสุด</h4><ul class="vo-tvr">' + old.map(function (o) { return row(k, o); }).join('') + '</ul>' : '');
    }
    function list(k) { var p = D.querySelector('#viewVOffice .vo-tvl[data-k="' + k + '"]'); if (p) p.innerHTML = listHtml(k); }

    /* ---------- where the picture goes ---------- */
    function hole(k) {
      var T = h.T(), sc = h.scene(), o = holes[k]; if (o && o.parent === sc) return o; var s = SCREENS[k];
      o = holes[k] = new T.Mesh(new T.PlaneGeometry(s.w, s.h), new T.MeshBasicMaterial({ color: 0, opacity: 0, transparent: false, blending: T.NoBlending, toneMapped: false, fog: false }));
      o.position.set(s.x, s.y, s.z); o.updateMatrixWorld(true); o.visible = false; o.userData.voMerged = 1; sc.add(o); return o;
    }
    function open(k, on) { if (!holes[k] && !on) return; var o = hole(k), p = h.poster(k); o.visible = on; if (p) p.visible = !on; }
    function frame(cam, cw, ch) { /* after every drawn picture of the office */
      var p = big ? wall : main; if (!cur || !p) return; var T = h.T(), s = SCREENS[cur], ok = !!p.at && !p.err && cam.position.z > s.z; if (holes[cur] ? holes[cur].visible !== ok : ok) open(cur, ok);
      p.w.style.visibility = ok ? 'visible' : 'hidden'; if (!ok) return; if (!M) { M = new T.Matrix4(); C = new T.Matrix4(); }
      M.set(cw / 2, 0, 0, cw / 2, 0, -ch / 2, 0, ch / 2, 0, 0, 1, 0, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(C.copy(cam.matrixWorld).invert()).multiply(holes[cur].matrixWorld).multiply(C.set(s.w / PW, 0, 0, -s.w / 2, 0, -s.h / PH, 0, s.h / 2, 0, 0, 1, 0, 0, 0, 0, 1));
      var e = M.elements; e[2] = e[6] = e[14] = 0; e[10] = 1; e[8] = e[9] = e[11] = 0; p.w.style.transform = 'matrix3d(' + Array.prototype.map.call(e, function (x) { return +x.toFixed(9); }).join() + ')';
    }
    function layBig() {
      if (!big || !main) return; var b = h.stage(), w = b.clientWidth, H = b.clientHeight, sw = cur === 'sing' && w >= 860 ? 320 : 0;
      if (sw && !side) { side = D.createElement('aside'); side.className = 'vo-tvnow vo-tvside'; side.setAttribute('data-k', 'sing'); side.setAttribute('aria-label', 'คิวเพลง'); side.innerHTML = nowHtml('sing'); b.appendChild(side); } else if (!sw) noSide();
      var bh = bar ? bar.offsetHeight : 60, k = Math.min((w - sw - 16) / PW, (H - bh - 24) / PH), y = Math.max(8, (H - bh - 8 - PH * k) / 2), x = Math.max(8, (w - sw - PW * k) / 2);
      main.w.style.visibility = 'visible'; main.w.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px) scale(' + k.toFixed(5) + ')'; if (bar) { bar.style.top = Math.round(y + PH * k + 6) + 'px'; bar.style.bottom = 'auto'; bar.style.left = sw ? Math.round((w - sw) / 2) + 'px' : ''; bar.style.maxWidth = sw ? (w - sw - 16) + 'px' : ''; }
    }
    function noSide() { if (side) { side.remove(); side = null; } }
    function setBig(on) {
      if (on && !main) return; big = on; var b = h.stage(); b.classList.toggle('tvbig', on);
      if (main) { main.w.classList.toggle('big', on); main.f.tabIndex = on ? 0 : -1; if (on) main.w.removeAttribute('aria-hidden'); else main.w.setAttribute('aria-hidden', 'true'); }
      if (on && !h.light()) { var s = live(cur); if (s) wall = new Player(b, 'wall', { v: s.v, start: Math.max(0, want(s)) }); } /* the screen on the wall goes on meanwhile, without sound */
      if (!on && wall) { wall.kill(); wall = null; } if (on && !wall) open(cur, false); if (!on) { noSide(); if (bar) bar.style.top = bar.style.bottom = bar.style.left = bar.style.maxWidth = ''; } paint(true); layBig();
    }
    function drop() { if (big) setBig(false); if (main) { main.kill(); main = null; } if (cur) open(cur, false); cur = ''; h.stage() && h.stage().classList.remove('tv'); paint(true); }

    function inside(k, me, m) { var s = SCREENS[k]; return me.x > s.x1 - m && me.x < s.x2 + m && me.z > (k === 'sing' ? s.z1 : s.z1 - m) && me.z < (k === 'movie' ? s.z2 : s.z2 + m); }
    function step() {
      var t = now(); KEYS.forEach(function (k) { /* the end of a clip, for everybody at the same moment */
        var s = live(k); if (!s) return; if (s.d && s.p == null && t > s.at + s.d * 1000 + 300) { st[k] = next(k, s, s.n + 1); h.changed(); paint(true); }
        else if ((!s.d && s.p == null && t - s.at > 216e5) || (s.p != null && t - s.n > 36e5)) { st[k] = { v: '', n: s.n + 1 }; paint(true); }
      });
      var me = h.active() ? h.me() : null, k = '', s; if (me) KEYS.forEach(function (x) { if (live(x) && shut !== x + st[x].v && inside(x, me, x === cur ? 3 : 0)) k = x; });
      if (!k && cur && me && live(cur) && !big) { if (!farAt) farAt = Date.now(); if (Date.now() - farAt < 6000 && shut !== cur + live(cur).v) k = cur; } else farAt = 0; if (big && live(cur) && shut !== cur + live(cur).v) k = cur;
      if (k !== cur && (cur || k)) { if (cur && !live(cur) && big) setBig(false); if (cur) drop(); }
      s = k && live(k); if (!s) { if (main) drop(); return; }
      if (main && main.v !== s.v) { var wasBig = big; if (wasBig) setBig(false); main.kill(); main = null; open(cur, false); if (wasBig) seen.big = 1; }
      if (!main) { cur = k; h.stage().classList.add('tv'); hole(k); main = new Player(h.stage(), 'main', { v: s.v, start: Math.max(0, want(s)) }); paint(true); if (seen.big) { seen.big = 0; setBig(true); } }
      var w = want(s), i = main.info;
      if (main.err) { if (seen.err !== s.n) { seen.err = s.n; paint(true); } return; }
      main.follow(w, s.p != null); if (wall) { wall.follow(w, s.p != null); wall.sound(0); }
      if (!s.d && main.len()) { s.d = main.len(); h.changed(); paint(true); } if (!s.t && i.videoData && i.videoData.title) { s.t = cut(i.videoData.title, 80); paint(true); }
      if (seen.old !== s.v && main.info.playerState === 1 && s.t) { seen.old = s.v; h.remember(cur, { v: s.v, t: i.videoData && i.videoData.title ? cut(i.videoData.title, 80) : s.t, d: s.d || 0 }); }
      var c = SCREENS[cur], far = Math.hypot(me.x - c.x, me.z - c.z), fall = big ? 1 : Math.max(0.12, Math.min(1, 1 - (far - 6) / 9)), quiet = h.talk() ? 0.15 : 1;
      if (loud && main.stuck > 3) { loud = false; main.stuck = 0; h.banner('🔇 เบราว์เซอร์ยังไม่ให้เปิดเสียง กด 🔊 อีกครั้ง'); paint(true); } /* the browser stops a clip with sound when the page was never touched */
      main.sound(loud && h.soundOn() ? h.vol() * 10 * fall * quiet : 0); paint();
    }

    /* ---------- what people see and press ---------- */
    function label(s) { return s.t || 'คลิป YouTube'; }
    function btn(a, txt, tip, x) { return '<button type="button" data-tv="' + a + '" title="' + tip + '" aria-label="' + tip + '"' + (x || '') + '>' + txt + '</button>'; }
    function barHtml(s) {
      var free = ' data-qe84-role-skip="1"', can = h.can();
      if (main && main.err) return '<span class="vo-tvt">⚠️ คลิปนี้เล่นในเว็บอื่นไม่ได้</span>' + btn('out', '↗ เปิดใน YouTube', 'เปิดใน YouTube', free) + (can ? btn('next', s.q.length ? '⏭ เพลงต่อไป' : '✕ เอาออก', 'ข้ามคลิปนี้') : btn('hide', '✕', 'ปิดเฉพาะเครื่องฉัน', free));
      return '<span class="vo-tvt"><b>' + esc(label(s)) + '</b><small>เปิดโดย ' + esc(s.by || 'ทีม') + ' · <i class="vo-tvc"></i></small>' + (s.q.length ? '<small class="nx">ถัดไป: ' + esc(s.q[0].t || 'เพลงจาก YouTube') + (s.q.length > 1 ? ' · รออีก ' + (s.q.length - 1) : '') + '</small>' : '') + '</span>' +
        (can ? btn('back', '−10', 'ย้อน 10 วินาที (ทุกคน)') + btn('play', s.p != null ? '▶' : '⏸', s.p != null ? 'เล่นต่อให้ทุกคน' : 'พักให้ทุกคน') + btn('fwd', '+10', 'ข้าม 10 วินาที (ทุกคน)') + (s.q.length ? btn('next', '⏭', 'เพลงต่อไป') : '') : '') +
        (can ? btn('find', '🔍', cur === 'sing' ? 'ค้นหาเพลง ต่อคิว' : 'ค้นหาเรื่องใหม่') : '') + btn('snd', loud && h.soundOn() ? '🔊' : '🔇 เปิดเสียง', loud && h.soundOn() ? 'ปิดเสียงเครื่องฉัน' : 'เปิดเสียงเครื่องฉัน', free) + btn('big', big ? '⤡ ย่อ' : '⛶ ขยาย', big ? 'ย่อกลับไปบนจอ (Esc)' : 'ขยายใหญ่ จอในห้องยังเล่นต่อ', free) + btn('hide', '✕', 'ปิดเฉพาะเครื่องฉัน', free);
    }
    function paint(all) {
      var b = h.stage(), s = cur && live(cur); if (!b) return;
      if (!s || !main) { if (bar) { bar.remove(); bar = null; } }
      else {
        if (!bar) { bar = D.createElement('div'); bar.className = 'vo-tvbar'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'ควบคุมจอ'); b.appendChild(bar); all = true; }
        if (all) { var key = D.activeElement && bar.contains(D.activeElement) && D.activeElement.getAttribute('data-tv'); bar.innerHTML = barHtml(s); if (key) { key = bar.querySelector('[data-tv="' + key + '"]'); if (key) key.focus(); } layBig(); }
        var c = bar.querySelector('.vo-tvc'), w = want(s), tx = w < 0 ? 'เริ่มใน ' + Math.ceil(-w) + ' วินาที' : (s.p != null ? 'พักอยู่ ' : '') + clock(w) + (s.d ? ' / ' + clock(s.d) : ''); if (c && c.textContent !== tx) c.textContent = tx;
      }
      if (all) KEYS.forEach(function (k) { var p = D.querySelectorAll('#viewVOffice .vo-tvnow[data-k="' + k + '"]'), a = D.activeElement; Array.prototype.forEach.call(p, function (e) {
        var key = e.contains(a) && a.getAttribute('data-tv'), v = key && a.getAttribute('data-v'), ol = e.querySelector('ol'), top = ol ? ol.scrollTop : 0; e.innerHTML = nowHtml(k); if ((ol = e.querySelector('ol'))) ol.scrollTop = top;
        if (key) { key = e.querySelector('[data-tv="' + key + '"]' + (v ? '[data-v="' + v + '"]' : '') + ':not([disabled])') || e.querySelector('button'); if (key) key.focus({ preventScroll: true }); } }); if (p.length) list(k); });
    }
    function nowHtml(k) {
      var s = live(k); if (!s) return k === 'sing' ? '<div class="vo-tvon"><h4 class="vo-tvh">🎶 คิวเพลง</h4><p class="e">ยังไม่มีเพลง เลือกเพลงแรกแล้วร้องได้เลย เพลงต่อไปจะเข้าคิวให้เอง</p></div>' : ''; var can = h.can(), dis = shut === k + s.v, sing = k === 'sing';
      return '<div class="vo-tvon">' + (sing ? '<h4 class="vo-tvh">🎤 กำลังร้อง</h4><div class="now">' + thumb(s.v) : '') + '<p><b>' + (s.p != null ? '⏸ ' : sing ? '' : '▶ ') + esc(label(s)) + '</b><small>' + (sing ? 'ขอโดย ' : 'เปิดโดย ') + esc(s.by || 'ทีม') + '</small></p>' + (sing ? '</div>' : '') + '<div class="vo-tvbtns">' + (dis ? '<button type="button" data-tv="show" data-qe84-role-skip="1">👀 ดูด้วย</button>' : '') + (can ? '<button type="button" data-tv="play">' + (s.p != null ? '▶ เล่นต่อ' : '⏸ พัก') + '</button>' + (s.q.length ? '<button type="button" data-tv="next">⏭ ' + (sing ? 'ข้าม' : 'เพลงต่อไป') + '</button>' : '') + '<button type="button" data-tv="stop" title="ปิดจอทุกคน" aria-label="ปิดจอทุกคน">⏹ ปิดจอ' + (sing ? '' : 'ทุกคน') + '</button>' : '') + '</div>' +
        (sing ? '<h4 class="vo-tvh q">🎶 คิวเพลง ' + s.q.length + '/' + QMAX + '</h4>' + (s.q.length ? '<ol class="vo-tvq">' + s.q.map(function (x, i) {
          var n = s.q.length, B = function (a, t, tip, off) { return '<button type="button" data-tv="' + a + '" data-i="' + i + '" data-v="' + x.v + '" title="' + tip + '" aria-label="' + tip + ' เพลงที่ ' + (i + 1) + '"' + (off ? ' disabled' : '') + '>' + t + '</button>'; };
          return '<li>' + thumb(x.v) + '<span>' + esc(x.t || 'เพลงจาก YouTube') + '<small>ขอโดย ' + esc(x.by || 'ทีม') + '</small></span>' + (can ? '<div class="b">' + B('top', '⤒', 'ร้องเป็นเพลงถัดไป', !i) + B('up', '▲', 'เลื่อนขึ้น', !i) + B('down', '▼', 'เลื่อนลง', i === n - 1) + B('drop', '✕', 'เอาออกจากคิว') + '</div>' : '') + '</li>'; }).join('') + '</ol>' : '<p class="e">ยังไม่มีเพลงรอ' + (can ? ' แตะเพลงเพื่อต่อคิว' : '') + '</p>') : '') + '</div>';
    }
    function thumb(v) { return h.guest ? '' : '<img class="th" src="https://i.ytimg.com/vi/' + v + '/default.jpg" alt="" width="60" height="45" decoding="async">'; }
    /* one tap instead of typing: the same words are kept by our server, so they rarely cost a search */
    var IDEAS = { movie: ['เพลงฮิตไทยล่าสุด', 'เพลงสากลฮิต', 'ตัวอย่างหนังใหม่', 'หนังสั้นไทย', 'ตลกไทย', 'สารคดีธรรมชาติ', 'ไฮไลต์ฟุตบอล', 'ดนตรีผ่อนคลาย'], sing: ['เพลงฮิตไทยล่าสุด', 'ลูกทุ่ง', 'หมอลำ', 'เพลงช้าอกหัก', 'เพลงสนุก', 'เพลงยุค 90', 'เพื่อชีวิต', 'เพลงสากล'] };
    function ideas(k) { return '<div class="vo-tvi" role="group" aria-label="หมวดยอดนิยม">' + IDEAS[k].map(function (t) { return '<button type="button" data-tv="idea" data-k="' + k + '">' + t + '</button>'; }).join('') + '</div>'; }
    function panel(k) { /* the part for everybody at the top of the window of a screen */
      var now = '<div class="vo-tvnow" data-k="' + k + '">' + nowHtml(k) + '</div>', find = h.can() ? '<h4 class="vo-tvh"><i class="yt" aria-hidden="true">▶</i> YouTube · เล่นบนจอนี้ให้ทุกคน</h4><form class="vo-yt" data-tvf="' + k + '"><input type="search" enterkeyhint="search" autocomplete="off" maxlength="300" placeholder="' + (k === 'sing' ? 'พิมพ์ชื่อเพลงที่อยากร้อง' : 'พิมพ์ชื่อหนัง เพลง หรือรายการ') + '" aria-label="ค้นหาคลิป หรือวางลิงก์ YouTube"><button type="submit" class="btn-p">🔍 ค้นหา</button></form>' + ideas(k) + '<div class="vo-tvl" data-k="' + k + '">' + listHtml(k) + '</div>' : h.guest ? '' : '<p class="vo-mut">บัญชีผู้ชม ดูพร้อมทีมได้ แต่เปิดคลิปเองไม่ได้</p>';
      return k === 'sing' ? '<div class="vo-tvsing">' + now + '<div class="f">' + find + '</div></div>' : now + find;
    }
    function click(e) {
      var b = e.target.closest && e.target.closest('[data-tv]'); if (!b) return false; var a = b.getAttribute('data-tv'), lb = b.closest('.vo-tvl'), lk = lb && lb.getAttribute('data-k');
      if (a === 'idea') { var fm = D.querySelector('#viewVOffice form[data-tvf="' + b.getAttribute('data-k') + '"]'); if (fm) { fm.querySelector('input').value = b.textContent; submit(fm); } return true; }
      if (a === 'pick' && lk) { var id = b.getAttribute('data-v'), o = ((found[lk] && found[lk].list) || []).concat(h.recent(lk)).filter(function (x) { return x.v === id; })[0]; if (o) pick(lk, { v: o.v, t: o.t, s: 0 }); return true; }
      if (a === 'yt' && lk) { if (found[lk]) h.youtube(found[lk].more, lk); return true; }
      var box = b.closest('.vo-tvnow'), k = box ? box.getAttribute('data-k') : cur, s = k && live(k); if (!s) return true;
      if (a === 'find') { h.open(k); var ff = D.querySelector('#viewVOffice form[data-tvf="' + k + '"]'); if (ff) show(ff); }
      else if (a === 'snd') { loud = !(loud && h.soundOn()); if (loud) h.wantSound(); step(); paint(true); }
      else if (a === 'big') setBig(!big);
      else if (a === 'hide') { shut = k + s.v; drop(); h.banner('📺 ปิดเฉพาะเครื่องคุณ · เปิดดูอีกครั้งได้ที่ตัวจอ'); }
      else if (a === 'show') { shut = ''; h.close(); step(); }
      else if (a === 'out') h.out('https://www.youtube.com/watch?v=' + s.v);
      else if (a === 'back') control('seek', k, Math.max(0, want(s)) - 10);
      else if (a === 'fwd') control('seek', k, Math.max(0, want(s)) + 10);
      else control(a, k, +b.getAttribute('data-i'), b.getAttribute('data-v'));
      return true;
    }
    return {
      take: take, send: send, frame: frame, panel: panel, click: click, submit: submit, lay: layBig,
      start: function () { clearInterval(timer); timer = setInterval(step, 500); },
      stop: function () { clearInterval(timer); if (cur) drop(); },
      loud: function () { return !!(main && loud && h.soundOn() && !main.err && live(cur) && live(cur).p == null); },
      near: function () { return !!cur; },
      esc: function () { if (!big) return false; setBig(false); return true; },
      still: function (on) { if (cur && holes[cur] && main && main.at) open(cur, !on && !(big && !wall)); }, /* a photo of the office shows the poster, not a hole */
      peek: function () { return { st: st, cur: cur, big: big, loud: loud, main: main, wall: wall }; }
    };
  }
  W.QEVOTv = { create: create, parse: parse, clean: clean };
})();
