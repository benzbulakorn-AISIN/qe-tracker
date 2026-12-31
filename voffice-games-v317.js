/* voffice-games-v317: five small games for the screens of the game corner. Our own code and pictures, nothing is fetched or sent.
   QEVOGames.open(box, id, { best: number, onBest: fn(id, score) }) draws into box and returns a function that ends the game.
   Keys: arrows or WASD, Space / Enter; on a phone the buttons under the screen. Esc stays with the window around it. */
(function () {
  'use strict';
  var D = document, W = window, CW = 640, CH = 400, FONT = '"Segoe UI","Leelawadee UI",sans-serif';
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function rr(c, x, y, w, h, r, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.fill(); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  function txt(c, s, x, y, size, col, al) { c.fillStyle = col; c.font = '800 ' + size + 'px ' + FONT; c.textAlign = al || 'center'; c.fillText(s, x, y); }

  /* Each game: start() sets it up, step(dt, k) moves it (k = keys held), press(key) one key down, draw(c). g.score counts, g.end() ends it */
  var GAMES = {
    race: { name: '🏎️ RACE', how: 'กด ◀ ▶ หลบรถ เก็บเหรียญ', pad: ['left', 'right'], make: function (g) {
      var x, cars, coins, road, t, lx = 170, lw = 300;
      return {
        start: function () { x = 320; cars = []; coins = []; road = 0; t = 0; },
        step: function (dt, k) {
          var v = 210 + Math.min(330, g.time * 7); road += v * dt; g.score += v * dt / 30; x += ((k.right ? 1 : 0) - (k.left ? 1 : 0)) * 330 * dt; x = Math.max(lx + 24, Math.min(lx + lw - 24, x)); t -= dt;
          if (t < 0) { t = Math.max(0.42, 1.05 - g.time * 0.012); var ln = Math.floor(rnd(0, 4)), px = Math.random() < 0.4 ? Math.max(lx + 26, Math.min(lx + lw - 26, x + rnd(-12, 12))) : lx + 37.5 + ln * 75; /* some come right at you: standing still never wins */ cars.push({ x: px, y: -60, v: v * rnd(0.45, 0.7), c: ['#ef4444', '#f59e0b', '#a855f7', '#e2e8f0'][ln] }); if (Math.random() < 0.6) coins.push({ x: lx + 37.5 + (ln + 2) % 4 * 75, y: -40 }); }
          cars.forEach(function (o) { o.y += (v - o.v * 0.5) * dt; if (Math.abs(o.x - x) < 34 && Math.abs(o.y - 330) < 58) g.end(); }); cars = cars.filter(function (o) { return o.y < 480; });
          coins = coins.filter(function (o) { o.y += v * dt; if (Math.abs(o.x - x) < 34 && Math.abs(o.y - 330) < 42) { g.score += 25; return false; } return o.y < 440; });
        },
        draw: function (c) {
          c.fillStyle = '#14532d'; c.fillRect(0, 0, CW, CH); for (var i = 0; i < 12; i++) { var ty = (i * 80 + road) % 480 - 40; dot(c, i % 2 ? 90 : 560, ty, 20, '#166534'); dot(c, i % 2 ? 40 : 610, ty + 30, 14, '#15803d'); }
          c.fillStyle = '#334155'; c.fillRect(lx, 0, lw, CH); c.fillStyle = '#f8fafc'; c.fillRect(lx, 0, 5, CH); c.fillRect(lx + lw - 5, 0, 5, CH); c.fillStyle = 'rgba(248,250,252,.7)'; for (i = 1; i < 4; i++) for (var y = -60; y < CH; y += 60) c.fillRect(lx + i * 75 - 2, y + road % 60, 4, 30);
          coins.forEach(function (o) { dot(c, o.x, o.y, 13, '#f59e0b'); dot(c, o.x, o.y, 8, '#fde047'); });
          var car = function (a, b, col, me) { [-24, 18].forEach(function (e) { rr(c, a + e, b - 28, 6, 16, 2, '#0b1020'); rr(c, a + e, b + 14, 6, 16, 2, '#0b1020'); }); rr(c, a - 20, b - 36, 40, 72, 11, col); rr(c, a - 14, b - 16, 28, 15, 4, '#0f172a'); rr(c, a - 13, b + 14, 26, 9, 3, '#0f172a'); c.fillStyle = me ? '#fef08a' : '#fecaca'; c.fillRect(a - 16, b - 35, 9, 4); c.fillRect(a + 7, b - 35, 9, 4); };
          cars.forEach(function (o) { car(o.x, o.y, o.c); }); car(x, 330, '#38bdf8', 1);
        }
      };
    } },
    puzzle: { name: '🧩 PUZZLE', how: 'กดลูกศรเลื่อนเลข เลขเท่ากันจะรวมกัน', pad: ['left', 'up', 'down', 'right'], make: function (g) {
      var b, COL = { 2: '#e0e7ff', 4: '#c7d2fe', 8: '#a5b4fc', 16: '#818cf8', 32: '#a78bfa', 64: '#c084fc', 128: '#e879f9', 256: '#f472b6', 512: '#fb7185', 1024: '#fb923c', 2048: '#fbbf24' };
      function add() { var e = []; b.forEach(function (v, i) { if (!v) e.push(i); }); if (e.length) b[e[Math.floor(rnd(0, e.length))]] = Math.random() < 0.9 ? 2 : 4; }
      function line(d, i) { return [0, 1, 2, 3].map(function (n) { return d === 'left' ? i * 4 + n : d === 'right' ? i * 4 + 3 - n : d === 'up' ? n * 4 + i : (3 - n) * 4 + i; }); }
      function slide(d, dry) { var moved = false; for (var i = 0; i < 4; i++) { var ix = line(d, i), v = ix.map(function (q) { return b[q]; }).filter(Boolean), o = []; for (var n = 0; n < v.length; n++) if (v[n] === v[n + 1]) { o.push(v[n] * 2); if (!dry) g.score += v[n] * 2; n++; } else o.push(v[n]); ix.forEach(function (q, m) { if (b[q] !== (o[m] || 0)) moved = true; if (!dry) b[q] = o[m] || 0; }); } return moved; }
      return {
        start: function () { b = []; for (var i = 0; i < 16; i++) b.push(0); add(); add(); }, step: function () {},
        press: function (k) { if (!/^(left|right|up|down)$/.test(k) || !slide(k)) return; add(); if (!['left', 'right', 'up', 'down'].some(function (d) { return slide(d, true); })) g.end(); },
        draw: function (c) { c.fillStyle = '#1e1b4b'; c.fillRect(0, 0, CW, CH); rr(c, 145, 40, 350, 350, 14, '#312e81'); b.forEach(function (v, i) { var x = 153 + (i % 4) * 85, y = 48 + (i >> 2) * 85; rr(c, x, y, 79, 79, 10, v ? COL[v] || '#fde047' : 'rgba(255,255,255,.09)'); if (v) txt(c, v, x + 39.5, y + (v > 999 ? 49 : 52), v > 999 ? 27 : v > 99 ? 32 : 38, '#1e1b4b'); }); }
      };
    } },
    soccer: { name: '⚽ SOCCER', how: 'ลูกศรเล็ง · Space ยิง · พลาดได้ 3 ครั้ง', pad: ['left', 'go', 'right'], make: function (g) {
      var aim, ball, keep, miss, msg, wait;
      function reset() { ball = { x: 320, y: 345, f: 0 }; keep = { x: 320, v: 1, to: null }; }
      return {
        start: function () { aim = 320; miss = 0; msg = ''; wait = 0; reset(); },
        step: function (dt, k) {
          if (wait > 0) { wait -= dt; if (wait <= 0) { msg = ''; if (miss >= 3) { g.end(); return; } reset(); } return; }
          aim = Math.max(130, Math.min(510, aim + ((k.right ? 1 : 0) - (k.left ? 1 : 0)) * 300 * dt)); var sp = 95 + Math.min(190, g.score * 12);
          if (!ball.f) { keep.x += keep.v * sp * dt; if (keep.x > 445) keep.v = -1; if (keep.x < 195) keep.v = 1; return; }
          ball.f = Math.min(1, ball.f + dt * 1.9); ball.x = 320 + (ball.to - 320) * ball.f; ball.y = 345 - 215 * ball.f; keep.x += Math.max(-sp * dt, Math.min(sp * dt, ball.to - keep.x));
          if (ball.f === 1) { if (ball.to < 158 || ball.to > 482) { miss++; msg = 'ออกข้าง!'; } else if (Math.abs(keep.x - ball.to) < 42) { miss++; msg = 'ผู้รักษาประตูรับได้!'; } else { g.score++; msg = '⚽ เข้า!'; } wait = 0.95; }
        },
        press: function (k) { if (k === 'go' && !ball.f && wait <= 0) { ball.to = aim; ball.f = 0.001; } },
        draw: function (c) {
          for (var i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#15803d' : '#16a34a'; c.fillRect(0, 150 + i * 32, CW, 32); } c.fillStyle = '#0c4a6e'; c.fillRect(0, 0, CW, 150); for (i = 0; i < 90; i++) dot(c, (i * 47) % CW, 52 + (i * 29) % 62, 5, ['#f87171', '#fde047', '#93c5fd', '#f1f5f9'][i % 4]);
          c.fillStyle = 'rgba(15,23,42,.55)'; c.fillRect(145, 58, 350, 112); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; for (i = 0; i < 18; i++) { c.beginPath(); c.moveTo(145 + i * 20.6, 58); c.lineTo(145 + i * 20.6, 170); c.stroke(); } for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(145, 58 + i * 20); c.lineTo(495, 58 + i * 20); c.stroke(); } c.strokeStyle = '#fff'; c.lineWidth = 7; c.strokeRect(145, 58, 350, 114);
          rr(c, keep.x - 15, 104, 30, 42, 8, '#f97316'); dot(c, keep.x, 92, 13, '#fcd9b6'); rr(c, keep.x - 42, 106, 84, 11, 5, '#f97316'); dot(c, keep.x - 42, 111, 8, '#f8fafc'); dot(c, keep.x + 42, 111, 8, '#f8fafc'); rr(c, keep.x - 13, 144, 10, 28, 4, '#1e293b'); rr(c, keep.x + 3, 144, 10, 28, 4, '#1e293b');
          if (!ball.f) { c.strokeStyle = '#fde047'; c.lineWidth = 3; c.setLineDash([9, 8]); c.beginPath(); c.moveTo(320, 330); c.lineTo(aim, 130); c.stroke(); c.setLineDash([]); c.beginPath(); c.arc(aim, 130, 13, 0, 7); c.stroke(); }
          var r = 19 - ball.f * 8; dot(c, ball.x, ball.y, r, '#f8fafc'); for (i = 0; i < 5; i++) dot(c, ball.x + Math.cos(i * 1.257 + ball.f * 9) * r * 0.62, ball.y + Math.sin(i * 1.257 + ball.f * 9) * r * 0.62, r * 0.2, '#0f172a'); txt(c, 'พลาด ' + miss + '/3', CW - 16, 388, 18, '#fff', 'right'); if (msg) txt(c, msg, 320, 250, 38, '#fef08a');
        }
      };
    } },
    snake: { name: '🐍 SNAKE', how: 'กดลูกศรบังคับงูกินแอปเปิล', pad: ['left', 'up', 'down', 'right'], make: function (g) {
      var s, dir, q, food, t, N = 25, M = 14, Z = 25, OX = 7, OY = 42;
      function put() { do food = [Math.floor(rnd(0, N)), Math.floor(rnd(0, M))]; while (s.some(function (p) { return p[0] === food[0] && p[1] === food[1]; })); }
      return {
        start: function () { s = [[8, 7], [7, 7], [6, 7]]; dir = [1, 0]; q = []; t = 0; put(); },
        press: function (k) { var d = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[k], l = q[q.length - 1] || dir; if (d && q.length < 2 && d[0] !== -l[0] && d[1] !== -l[1]) q.push(d); },
        step: function (dt) {
          t += dt; var w = Math.max(0.065, 0.15 - g.score * 0.0025); if (t < w) return; t = 0; if (q.length) dir = q.shift(); var h = [s[0][0] + dir[0], s[0][1] + dir[1]], eat = h[0] === food[0] && h[1] === food[1]; if (!eat) s.pop();
          if (h[0] < 0 || h[1] < 0 || h[0] >= N || h[1] >= M || s.some(function (p) { return p[0] === h[0] && p[1] === h[1]; })) { g.end(); return; } s.unshift(h); if (eat) { g.score++; put(); }
        },
        draw: function (c) { c.fillStyle = '#0f172a'; c.fillRect(0, 0, CW, CH); for (var i = 0; i < N * M; i++) { c.fillStyle = (i % N + (i / N | 0)) % 2 ? '#1e293b' : '#23324a'; c.fillRect(OX + i % N * Z, OY + (i / N | 0) * Z, Z, Z); } var P = function (p) { return [OX + p[0] * Z + Z / 2, OY + p[1] * Z + Z / 2]; }, f = P(food); dot(c, f[0], f[1] + 1, 10, '#ef4444'); rr(c, f[0] - 1, f[1] - 13, 9, 5, 2, '#22c55e'); s.forEach(function (p, n) { var a = P(p); rr(c, a[0] - 11.5, a[1] - 11.5, 23, 23, 7, n ? (n % 2 ? '#4ade80' : '#34d399') : '#fde047'); }); var h = P(s[0]); dot(c, h[0] - 4 + dir[0] * 3, h[1] - 3 + dir[1] * 3, 2.6, '#0f172a'); dot(c, h[0] + 5 + dir[0] * 3, h[1] - 3 + dir[1] * 3, 2.6, '#0f172a'); }
      };
    } },
    bricks: { name: '🧱 BRICKS', how: 'กด ◀ ▶ รับลูกบอล ทุบอิฐให้หมด', pad: ['left', 'right'], make: function (g) {
      var p, b, br, life, lvl; function wall() { br = []; for (var i = 0; i < 50; i++) br.push({ x: 25 + (i % 10) * 59, y: 52 + (i / 10 | 0) * 24, c: ['#f472b6', '#fb923c', '#fde047', '#4ade80', '#38bdf8'][i / 10 | 0] }); } function serve() { b = { x: p, y: 340, vx: rnd(-130, 130), vy: -(250 + lvl * 30) }; }
      return {
        start: function () { p = 320; life = 3; lvl = 1; wall(); serve(); },
        step: function (dt, k) {
          p = Math.max(55, Math.min(585, p + ((k.right ? 1 : 0) - (k.left ? 1 : 0)) * 470 * dt)); for (var n = 0; n < 2; n++) {
            b.x += b.vx * dt / 2; b.y += b.vy * dt / 2; if (b.x < 9) { b.x = 9; b.vx = Math.abs(b.vx); } if (b.x > 631) { b.x = 631; b.vx = -Math.abs(b.vx); } if (b.y < 44) { b.y = 44; b.vy = Math.abs(b.vy); }
            if (b.vy > 0 && b.y > 362 && b.y < 380 && Math.abs(b.x - p) < 58) { b.vy = -Math.abs(b.vy); b.vx = (b.x - p) * 6; b.y = 362; }
            for (var i = 0; i < br.length; i++) { var o = br[i]; if (b.x > o.x - 8 && b.x < o.x + 63 && b.y > o.y - 8 && b.y < o.y + 28) { br.splice(i, 1); g.score += 10; if (b.x < o.x || b.x > o.x + 55) b.vx = -b.vx; else b.vy = -b.vy; break; } }
          }
          if (!br.length) { lvl++; wall(); serve(); } if (b.y > 420) { if (--life <= 0) g.end(); else serve(); }
        },
        draw: function (c) { c.fillStyle = '#052e2b'; c.fillRect(0, 0, CW, CH); br.forEach(function (o) { rr(c, o.x, o.y, 55, 20, 5, o.c); }); rr(c, p - 50, 368, 100, 13, 6, '#e2e8f0'); dot(c, b.x, b.y, 8, '#fff'); for (var i = 0; i < life; i++) dot(c, CW / 2 - 18 + i * 18, 20, 6, '#ef4444'); }
      };
    } }
  };
  var KEY = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'go', Enter: 'go' }, LBL = { left: ['◀', 'ซ้าย'], right: ['▶', 'ขวา'], up: ['▲', 'ขึ้น'], down: ['▼', 'ลง'], go: ['⚽ ยิง', 'ยิง'] };
  var stopLast = null;
  function open(box, id, opt) {
    if (stopLast) stopLast(); var G = GAMES[id]; if (!G) return null; opt = opt || {};
    var g = { score: 0, time: 0, state: 'ready', best: +opt.best || 0, end: function () { g.state = 'over'; var s = Math.floor(g.score); endAt = performance.now(); if (s > g.best) { g.best = s; g.rec = true; if (opt.onBest) opt.onBest(id, s); } say.textContent = 'จบเกม ได้ ' + s + ' คะแนน สูงสุด ' + g.best; } }, m = G.make(g), k = {}, raf = 0, last = 0, endAt = 0, dead = false;
    box.innerHTML = '<canvas class="vo-gcv" tabindex="0" role="img" aria-label="' + G.name + ' ' + G.how + '"></canvas><div class="vo-gpad">' + G.pad.map(function (p) { return '<button type="button" data-g="' + p + '" aria-label="' + LBL[p][1] + '">' + LBL[p][0] + '</button>'; }).join('') + '</div><p class="vo-gsay" role="status"></p>';
    var cv = box.querySelector('canvas'), c = cv.getContext('2d'), say = box.querySelector('.vo-gsay'), pad = box.querySelector('.vo-gpad'), R = Math.min(2, W.devicePixelRatio || 1); cv.width = CW * R; cv.height = CH * R; m.start();
    function begin() { g.score = 0; g.time = 0; g.rec = false; m.start(); g.state = 'play'; say.textContent = ''; }
    function press(key) { if (g.state === 'ready' || (g.state === 'over' && performance.now() - endAt > 450)) { if (g.state === 'ready' || key === 'go' || key === 'tap') begin(); return; } if (g.state === 'play' && m.press) m.press(key); }
    function down(e) { var a = e.target, n = KEY[e.code]; if (!n || e.ctrlKey || e.altKey || e.metaKey || dead) return; if (a && a.closest && (a.closest('input,textarea,select') || (n === 'go' && a.closest('button,a') && !a.closest('.vo-gpad')))) return; e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) { k[n] = 1; press(n); } }
    function up(e) { var n = KEY[e.code]; if (n) k[n] = 0; }
    function clear() { k = {}; }
    function pDown(e) { var b = e.target.closest('[data-g]'); if (!b) return; e.preventDefault(); if (b.setPointerCapture) try { b.setPointerCapture(e.pointerId); } catch (x) {} var n = b.getAttribute('data-g'); k[n] = 1; press(g.state === 'play' ? n : 'go'); }
    function pUp() { clear(); }
    var sx = 0, sy = 0; function cDown(e) { sx = e.clientX; sy = e.clientY; if (g.state !== 'play') press('tap'); else if (id === 'soccer') press('go'); }
    function cUp(e) { var dx = e.clientX - sx, dy = e.clientY - sy; if (g.state === 'play' && Math.max(Math.abs(dx), Math.abs(dy)) > 24) press(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up'); }
    W.addEventListener('keydown', down, true); W.addEventListener('keyup', up, true); W.addEventListener('blur', clear); pad.addEventListener('pointerdown', pDown); pad.addEventListener('pointerup', pUp); pad.addEventListener('pointercancel', pUp); cv.addEventListener('pointerdown', cDown); cv.addEventListener('pointerup', cUp);
    function stop() { if (dead) return; dead = true; cancelAnimationFrame(raf); W.removeEventListener('keydown', down, true); W.removeEventListener('keyup', up, true); W.removeEventListener('blur', clear); if (stopLast === stop) stopLast = null; }
    function frame(now) {
      if (dead) return; if (!cv.isConnected || !cv.getClientRects().length) { stop(); return; } /* the window was closed */
      var dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; if (g.state === 'play') { g.time += dt; m.step(dt, k); }
      c.setTransform(R, 0, 0, R, 0, 0); m.draw(c); c.fillStyle = 'rgba(2,6,23,.62)'; c.fillRect(0, 0, 190, 36); c.fillRect(CW - 190, 0, 190, 36); txt(c, 'คะแนน ' + Math.floor(g.score), 12, 25, 19, '#fff', 'left'); txt(c, 'สูงสุด ' + g.best, CW - 12, 25, 19, '#fde047', 'right');
      if (g.state !== 'play') { c.fillStyle = 'rgba(2,6,23,.68)'; c.fillRect(0, 100, CW, 200); txt(c, g.state === 'over' ? (g.rec ? '🏆 สถิติใหม่ ' : 'จบเกม ได้ ') + Math.floor(g.score) : G.name, 320, 175, 46, '#fff'); txt(c, g.state === 'over' ? 'กด Space หรือแตะจอเพื่อเล่นใหม่' : G.how, 320, 222, 22, '#fde047'); if (g.state === 'ready') txt(c, 'กด Space หรือแตะจอเพื่อเริ่ม', 320, 262, 20, '#e2e8f0'); }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame); cv.focus({ preventScroll: true }); stop.g = g; stop.m = m; stopLast = stop; return stop;
  }
  W.QEVOGames = { open: open, list: Object.keys(GAMES).map(function (k) { return { id: k, name: GAMES[k].name }; }) };
})();
