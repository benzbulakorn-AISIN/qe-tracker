/* voffice-vr-v321: NEON SLASH, the game behind the VR glasses. Own code, own shapes, nothing is fetched, saved or sent.
   QEVOVr.start({ T, box, aspect, best, tone(freq, seconds, volume), onBest(n), onEnd() }) -> { scene, camera, step(dt), size(aspect), stop() }.
   The office draws scene/camera with its own renderer, so a second graphics context is never needed.
   Mouse, one or two fingers, or the arrow keys / WASD move the blades; Space starts, Esc takes the glasses off. */
(function () {
  'use strict';
  var W = window, D = document, SEC = 60, HEARTS = 5, KEYS = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd' };
  var COL = ['#22d3ee', '#f472b6'];
  function start(o) {
    var T = o.T, sc = new T.Scene(), cam = new T.PerspectiveCamera(72, o.aspect || 1.7, 0.05, 140), BG = '#0b0b24', bits = [], parts = [], trash = [];
    sc.background = new T.Color(BG); sc.fog = new T.Fog(BG, 24, 78); cam.position.set(0, 1.62, 0);
    var keep = function (x) { trash.push(x); return x; }, mat = function (c, p) { return keep(new T.MeshBasicMaterial(Object.assign({ color: c, toneMapped: false }, p || {}))); };
    var box = keep(new T.BoxGeometry(1, 1, 1)), edge = keep(new T.EdgesGeometry(box)), put = function (g, m, x, y, z, sx, sy, sz, to) { var b = new T.Mesh(g, m); b.position.set(x, y, z); b.scale.set(sx, sy, sz); (to || sc).add(b); return b; };
    /* the track: a dark floor with lines, gates that come closer, a sun at the end and stars */
    var gp = [], i, GR = 2; for (i = -6; i <= 6; i++) gp.push(i, 0, 2, i, 0, -80); for (i = 0; i <= 41; i++) gp.push(-6, 0, 2 - i * GR, 6, 0, 2 - i * GR);
    var gg = keep(new T.BufferGeometry()); gg.setAttribute('position', new T.Float32BufferAttribute(gp, 3)); var grid = new T.LineSegments(gg, keep(new T.LineBasicMaterial({ color: '#4f46e5' }))); sc.add(grid);
    put(box, mat('#11112f'), 0, -0.07, -39, 2.9, 0.1, 82); [-1.45, 1.45].forEach(function (x) { put(box, mat(x < 0 ? COL[0] : COL[1]), x, 0.02, -39, 0.05, 0.05, 82); });
    var gates = []; for (i = 0; i < 7; i++) { var g = new T.Group(), c = mat(i % 2 ? '#a855f7' : '#6366f1'); put(box, c, -3.4, 1.9, 0, 0.09, 3.8, 0.09, g); put(box, c, 3.4, 1.9, 0, 0.09, 3.8, 0.09, g); put(box, c, 0, 3.8, 0, 6.9, 0.09, 0.09, g); g.position.z = -i * 11; sc.add(g); gates.push(g); }
    var sun = new T.Mesh(keep(new T.CircleGeometry(15, 48)), mat('#fb7185', { fog: false })); sun.position.set(0, 9, -120); sc.add(sun); for (i = 0; i < 6; i++) put(box, mat(BG, { fog: false }), 0, 1.5 + i * 2.1, -119, 32, 0.5 + (5 - i) * 0.18, 0.1);
    var sp = []; for (i = 0; i < 340; i++) { var a = Math.random() * Math.PI, r = 60 + Math.random() * 50; sp.push(Math.cos(a) * r, 4 + Math.sin(a) * r * 0.75, -30 - Math.random() * 85); } var sg = keep(new T.BufferGeometry()); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); sc.add(new T.Points(sg, keep(new T.PointsMaterial({ color: '#c7d2fe', size: 0.42, fog: false }))));
    sc.add(new T.HemisphereLight('#c7d2fe', '#312e81', 1.1)); var sl = new T.DirectionalLight('#ffffff', 0.9); sl.position.set(1, 3, 2); sc.add(sl);
    /* blades: handle and light, they point from the hand to the spot */
    var blades = [-1, 1].map(function (s, k) { var g = new T.Group(); put(box, mat('#e2e8f0'), 0, 0, 0.02, 0.045, 0.045, 0.22, g); put(box, mat('#ffffff'), 0, 0, -0.56, 0.022, 0.022, 0.92, g); put(box, mat(COL[k], { transparent: true, opacity: 0.45, depthWrite: false }), 0, 0, -0.57, 0.07, 0.07, 0.98, g); g.position.set(s * 0.42, 1.18, -0.75); sc.add(g); return { g: g, s: s, x: s * 0.5, y: 1.35, tx: s * 0.5, ty: 1.35, on: null }; });
    var solid = COL.map(function (c) { return keep(new T.MeshLambertMaterial({ color: c })); }), line = mat('#ffffff'), gold = keep(new T.MeshLambertMaterial({ color: '#fbbf24', emissive: '#7c4a03' })), dark = keep(new T.MeshLambertMaterial({ color: '#334155' })), spike = keep(new T.ConeGeometry(0.07, 0.17, 6)), ballG = keep(new T.SphereGeometry(0.2, 14, 10)), red = mat('#ef4444'), lm = keep(new T.LineBasicMaterial({ color: '#ffffff' }));
    function piece(kind, side) { /* 0 block, 1 gold, 2 mine */
      var g = new T.Group(); if (kind < 2) { put(box, kind ? gold : solid[side], 0, 0, 0, 0.44, 0.44, 0.44, g); var l = new T.LineSegments(edge, lm); l.scale.setScalar(0.445); g.add(l); put(box, line, 0, 0, 0.225, 0.17, 0.17, 0.01, g); }
      else { g.add(new T.Mesh(ballG, dark)); [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0.7, 0.7, 0], [-0.7, 0.7, 0], [0.7, -0.7, 0], [-0.7, -0.7, 0]].forEach(function (v) { var m = new T.Mesh(spike, red); m.position.set(v[0], v[1], v[2]).multiplyScalar(0.24); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(v[0], v[1], v[2]).normalize()); g.add(m); }); } return g;
    }
    /* what stands over the picture */
    var el = D.createElement('div'), st = { on: false, t: 0, score: 0, combo: 0, hp: HEARTS, next: 0, beat: 0 }, keys = {}, best = +o.best || 0, hud = '', shake = 0, dead = false; el.className = 'vo-vr'; el.tabIndex = -1;
    el.innerHTML = '<div class="tp" aria-hidden="true"><b class="sc">0</b><span class="cb"></span><i class="hp"></i><span class="tm"></span></div><button type="button" class="ex" data-vrx="1">🥽 ถอดแว่น</button><div class="md" role="group" aria-label="NEON SLASH"></div>'; o.box.appendChild(el);
    var q = function (s) { return el.querySelector(s); };
    function menu(over) {
      q('.md').hidden = false; q('.md').innerHTML = '<h3>NEON SLASH</h3>' + (over ? '<p class="rs" role="status">ได้ <b>' + st.score + '</b> คะแนน' + (over === 2 ? ' · สถิติใหม่ 🎉' : '') + '</p>' : '<p>ฟันกล่องที่ลอยเข้ามา กล่องทองได้คะแนนเยอะ หลบลูกหนาม</p><p class="k">' + (W.matchMedia && W.matchMedia('(pointer:coarse)').matches ? 'ลากนิ้วเพื่อฟัน ใช้สองนิ้วพร้อมกันได้' : 'ขยับเมาส์เพื่อฟัน หรือใช้ปุ่มลูกศร') + '</p>') + '<button type="button" class="go" data-vrg="1">' + (over ? 'เล่นอีกครั้ง' : 'เริ่มเล่น') + '</button><p class="k">สถิติของคุณ ' + best + '</p>';
      var b = q('.go'); setTimeout(function () { if (!dead) b.focus({ preventScroll: true }); }, 30);
    }
    function begin() { bits.forEach(function (b) { sc.remove(b.g); }); bits = []; st = { on: true, t: 0, score: 0, combo: 0, hp: HEARTS, next: 0.9, beat: 0 }; q('.md').hidden = true; el.focus({ preventScroll: true }); o.tone(523, 0.12, 0.05); o.tone(784, 0.2, 0.05); }
    function over() { st.on = false; var nb = st.score > best; if (nb) { best = st.score; o.onBest(best); } o.tone(nb ? 1046 : 330, 0.4, 0.06); menu(nb ? 2 : 1); }
    function burst(x, y, z, c, n) { for (var k = 0; k < n; k++) { var m = put(box, c, x, y, z, 0.06, 0.06, 0.06); parts.push({ m: m, v: [(Math.random() - 0.5) * 5, Math.random() * 4, (Math.random() - 0.3) * 4], t: 0.55, s: 0.06 }); } }
    function cut(b) {
      var p = b.g.position; if (b.k === 2) { st.hp--; st.combo = 0; shake = o.calm ? 0 : 0.35; burst(p.x, p.y, p.z, red, 12); o.tone(110, 0.3, 0.09); }
      else { st.combo++; st.score += (b.k ? 50 : 10) * (1 + Math.min(4, Math.floor(st.combo / 10))); if (st.combo % 20 === 0 && st.hp < HEARTS) st.hp++; var c = b.k ? gold : solid[b.s]; [-1, 1].forEach(function (e) { var m = put(box, c, p.x + e * 0.12, p.y, p.z, 0.2, 0.42, 0.42); parts.push({ m: m, v: [e * 2.4, 1.6, 1.2], t: 0.6, spin: e * 7 }); }); burst(p.x, p.y, p.z, line, 5); o.tone(b.k ? 1175 : [523, 587, 659, 784, 880][st.combo % 5], 0.12, 0.05); }
      b.dead = true; sc.remove(b.g);
    }
    function spawn() {
      var hard = Math.min(1, st.t / 45), side = Math.random() < 0.5 ? 0 : 1, lane = [-0.95, -0.38, 0.38, 0.95], n = Math.random() < 0.15 + hard * 0.3 ? 2 : 1, used = []; for (var k = 0; k < n; k++) { var L = k ? (used[0] < 2 ? 2 : 0) + (Math.random() * 2 | 0) : side * 2 + (Math.random() * 2 | 0); used.push(L); var rr = Math.random(), kind = rr < 0.07 ? 1 : rr < 0.13 + hard * 0.14 ? 2 : 0, g = piece(kind, L < 2 ? 0 : 1); g.position.set(lane[L] * Math.min(1, 0.3 + cam.aspect * 0.7), /* a narrow phone: closer to the middle */ [1.05, 1.5, 1.95][Math.random() * 3 | 0], -46); sc.add(g); bits.push({ g: g, k: kind, s: L < 2 ? 0 : 1 }); }
      st.next = 0.74 - hard * 0.3;
    }
    /* aim: where the finger or mouse is, measured on a plane in front of the eyes */
    var PZ = 1.75, v = new T.Vector3(); function aim(e) { var r = el.getBoundingClientRect(), h = Math.tan(cam.fov * Math.PI / 360) * PZ; return [((e.clientX - r.left) / r.width * 2 - 1) * h * cam.aspect, 1.62 + (1 - (e.clientY - r.top) / r.height * 2) * h]; }
    function onMove(e) { if (e.pointerType !== 'mouse' && !e.buttons && e.type === 'pointermove') return; var p = aim(e), b = blades.filter(function (x) { return x.on === e.pointerId; })[0]; if (e.pointerType === 'mouse' || !b) { var own = e.pointerType === 'mouse' ? null : e.pointerId; if (own == null) { b = blades[p[0] < -0.02 ? 0 : p[0] > 0.02 ? 1 : st.last || 0]; st.last = blades.indexOf(b); } else { b = blades.filter(function (x) { return x.on == null; }).sort(function (x, y) { return Math.abs(x.tx - p[0]) - Math.abs(y.tx - p[0]); })[0]; if (!b) return; b.on = own; b.x = p[0]; b.y = p[1]; } } b.tx = p[0]; b.ty = p[1]; b.live = 0.25; }
    function onUp(e) { blades.forEach(function (b) { if (b.on === e.pointerId) b.on = null; }); }
    function onKey(e) { var k = KEYS[e.code]; if (k) { keys[k] = e.type === 'keydown' ? 1 : 0; e.preventDefault(); e.stopPropagation(); return; } if (e.type !== 'keydown') return; if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); quit(); } else if (e.key !== 'Tab' && !/^F\d/.test(e.key) && !e.ctrlKey && !e.altKey && !e.metaKey) { e.stopPropagation(); if (e.code === 'Space' && !st.on && !(D.activeElement && D.activeElement.closest && D.activeElement.closest('.vo-vr button'))) { e.preventDefault(); begin(); } } }
    function onClick(e) { var b = e.target.closest('button'); if (!b) return; e.stopPropagation(); if (b.hasAttribute('data-vrg')) begin(); else quit(); }
    function quit() { if (!dead) { api.stop(); o.onEnd(st.score); } }
    el.addEventListener('pointermove', onMove); el.addEventListener('pointerdown', onMove); el.addEventListener('pointerup', onUp); el.addEventListener('pointercancel', onUp); el.addEventListener('click', onClick); W.addEventListener('keydown', onKey, true); W.addEventListener('keyup', onKey, true);
    function step(dt) {
      var sp = st.on ? 15 + Math.min(8, st.t * 0.16) : 6, kx = (keys.r || 0) - (keys.l || 0), ky = (keys.u || 0) - (keys.d || 0), n = [];
      grid.position.z = (grid.position.z + sp * dt) % GR; gates.forEach(function (g) { g.position.z += sp * dt; if (g.position.z > 3) g.position.z -= 77; });
      if (kx || ky) { var kb = blades[st.kb == null ? 1 : st.kb]; kb.tx = Math.max(-1.2, Math.min(1.2, kb.tx + kx * 3.2 * dt)); kb.ty = Math.max(0.8, Math.min(2.25, kb.ty + ky * 2.6 * dt)); kb.live = 0.3; }
      blades.forEach(function (b) { var ox = b.x, oy = b.y, k = Math.min(1, dt * 26); b.x += (b.tx - b.x) * k; b.y += (b.ty - b.y) * k; b.px = ox; b.py = oy; b.live = Math.max(0, (b.live || 0) - dt); var hx = b.s * 0.3 + b.x * 0.35, hy = 1.12 + (b.y - 1.5) * 0.35; b.g.position.set(hx, hy, -0.72); b.g.lookAt(v.set(2 * hx - b.x, 2 * hy - b.y, -0.72 + (PZ - 0.72))); });
      if (st.on) {
        st.t += dt; st.next -= dt; if (st.next <= 0 && st.t < SEC - 2.4) spawn();
        bits.forEach(function (b) {
          var p = b.g.position, z0 = p.z; p.z += sp * dt; b.g.rotation.z += b.k ? dt * 1.6 : 0; if (p.z > -3.8 && z0 < -0.7) { /* seen from the eyes the blade covers this spot: the way it went since the last picture counts */
            var f = PZ / Math.max(0.5, -Math.min(-0.75, (p.z + z0) / 2)), cx = p.x * f, cy = 1.62 + (p.y - 1.62) * f, R = (b.k === 2 ? 0.17 : 0.3) * f + 0.05; if (blades.some(function (s) { if (b.k === 2 && !s.live) return false; var dx = s.x - s.px, dy = s.y - s.py, l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((cx - s.px) * dx + (cy - s.py) * dy) / l)) : 0; return s.live && Math.hypot(s.px + dx * t - cx, s.py + dy * t - cy) < R; })) { cut(b); return; } }
          if (p.z > 0.6) { b.dead = true; sc.remove(b.g); if (b.k !== 2) { st.combo = 0; if (!b.k) { st.hp--; o.tone(196, 0.16, 0.05); } } }
        }); bits = bits.filter(function (b) { return !b.dead; }); if (st.hp <= 0 || st.t >= SEC) over();
      }
      parts.forEach(function (p) { p.t -= dt; p.v[1] -= 9 * dt; p.m.position.x += p.v[0] * dt; p.m.position.y += p.v[1] * dt; p.m.position.z += p.v[2] * dt; if (p.spin) p.m.rotation.z += p.spin * dt; else p.m.scale.setScalar(Math.max(0.001, 0.06 * p.t / 0.55)); if (p.t <= 0) sc.remove(p.m); else n.push(p); }); parts = n;
      shake = Math.max(0, shake - dt); cam.position.set(Math.sin(shake * 70) * shake * 0.12, 1.62 + Math.cos(shake * 83) * shake * 0.1, 0); el.classList.toggle('hit', shake > 0);
      var h = [st.score, st.combo, st.hp, Math.ceil(SEC - st.t)].join(); if (h !== hud) { hud = h; q('.sc').textContent = st.score; q('.cb').textContent = st.combo > 4 ? 'ต่อเนื่อง ' + st.combo + (st.combo > 9 ? ' · ×' + (1 + Math.min(4, Math.floor(st.combo / 10))) : '') : ''; q('.hp').textContent = '❤️'.repeat(Math.max(0, st.hp)) + '🖤'.repeat(Math.max(0, HEARTS - st.hp)); q('.tm').textContent = Math.max(0, Math.ceil(SEC - st.t)) + ' วิ'; }
    }
    var api = { scene: sc, camera: cam, step: step, size: function (a) { cam.aspect = a; cam.fov = a < 1 ? 88 : 72; cam.updateProjectionMatrix(); }, state: function () { return st; }, bits: function () { return bits; }, blades: blades,
      stop: function () { if (dead) return; dead = true; W.removeEventListener('keydown', onKey, true); W.removeEventListener('keyup', onKey, true); el.remove(); trash.forEach(function (x) { x.dispose(); }); } };
    api.size(o.aspect || 1.7); menu(0); return api;
  }
  W.QEVOVr = { start: start };
})();
