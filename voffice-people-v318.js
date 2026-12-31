/* QE Virtual Office v310: the people made in VRoid Studio.
   Loaded by voffice-v310.js after the first picture, never in the light mode. Gives window.QEPeople3D(T, pictures) with:
     paint(canvas, look, size)  the one picture of a person (face, eyes, skin, clothes), drawn from a small grey sheet
     person(body, look, hair)   the 3D person: 2 draws + hair, 6 recorded moves, eyelids, hands and legs that can be placed
   Every person has a picture and materials of their own; shapes are shared. free() gives everything back. */
(function () {
  'use strict';
  var D = document;
  /* cell in the picture of 1024: x, y, w, h, then the part of the old VRoid picture it holds: u0, v0, u1, v1 */
  var CELL = { face: [0, 0, 512, 512, 0, 0, 1, 1], tops: [512, 0, 512, 464, 0.188, 0, 0.812, 0.565], pants: [0, 512, 320, 320, 0.01, 0, 0.99, 0.96], shoes: [0, 832, 192, 192, 0.055, 0, 0.945, 1], white: [192, 832, 128, 64, 0.01, 0.15, 0.99, 0.91],
    hands: [320, 512, 288, 240, 0.235, 0.57, 0.765, 1], armL: [608, 512, 128, 192, 0, 0.142, 0.24, 0.488], armR: [736, 512, 128, 192, 0.76, 0.142, 1, 0.488], neck: [320, 752, 288, 120, 0.235, 0, 0.765, 0.215],
    iris: [320, 872, 384, 140, 0.125, 0.24, 0.875, 0.785], line: [608, 704, 384, 80, 0.075, 0, 0.925, 0.6], brow: [608, 784, 384, 60, 0.075, 0.24, 0.925, 0.76], card: [708, 872, 128, 140, 0, 0, 1, 1] }, EDGE = 2;
  var MORPH = ['Close', 'Angry', 'Fun', 'Sorrow', 'Spread', 'Sleeve'];
  /* What each shape of eye does to the lids (0..1) and how its line is drawn */
  var EYES = {
    cool: { m: { Angry: 0.35 }, up: 9, wing: 5, w: 1 }, bright: { m: { Spread: 0.7 }, up: 15, wing: 2, w: 1.15 }, calm: { m: { Close: 0.16, Fun: 0.12 }, up: 8, wing: 1, w: 0.8 }, gentle: { m: { Sorrow: 0.55 }, up: 11, wing: -5, w: 0.9 },
    lashes: { m: { Spread: 0.3 }, up: 13, wing: 9, w: 1.15, lash: 3 }, sharp: { m: { Angry: 0.8, Close: 0.06 }, up: 10, wing: 10, w: 1.1 }, smile: { m: { Fun: 0.6 }, up: 11, wing: -2, w: 1 }, chill: { m: { Close: 0.22, Angry: 0.25 }, up: 9, wing: 4, w: 1.2 },
    cute: { m: { Spread: 0.55, Sorrow: 0.3 }, up: 15, wing: -1, w: 1.05, lash: 2 }, adult: { m: { Close: 0.12, Angry: 0.12 }, up: 9, wing: 7, w: 0.95, lash: 1 }
  };

  function rgb(h) { var n = parseInt(String(h || '#000000').slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function hex(c) { return '#' + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function mix(a, b, k) { a = rgb(a); b = rgb(b); return hex(a.map(function (v, i) { return v + (b[i] - v) * k; })); }
  function dim(a, k) { return hex(rgb(a).map(function (v) { return v * k; })); }
  function al(a, k) { return 'rgba(' + rgb(a).join(',') + ',' + k + ')'; }
  function lum(a) { a = rgb(a); return (a[0] * 0.3 + a[1] * 0.59 + a[2] * 0.11) / 255; }

  /* Draw with the coordinates of the old picture (W x H of the whole of it) into its cell */
  function into(c, S, cell, W, H, fn) {
    var q = CELL[cell], e = EDGE, kx = (q[2] - 2 * e) / (q[6] - q[4]) / W, ky = (q[3] - 2 * e) / (q[7] - q[5]) / H;
    c.save(); c.setTransform(S, 0, 0, S, 0, 0); c.beginPath(); c.rect(q[0], q[1], q[2], q[3]); c.clip();
    c.transform(kx, 0, 0, ky, q[0] + e - q[4] * W * kx, q[1] + e - q[5] * H * ky); fn(c); c.restore();
  }
  function tint(c, S, sheet, cell, col, part) { /* the grey sheet times one colour; part: only x, y, w, h of the old picture (1000) */
    var q = CELL[cell], k = sheet.width / 1024; c.save(); c.setTransform(S, 0, 0, S, 0, 0); if (part) { var ax = (q[2] - 2 * EDGE) / (q[6] - q[4]) / 1000, ay = (q[3] - 2 * EDGE) / (q[7] - q[5]) / 1000; c.beginPath(); c.rect(Math.max(q[0], q[0] + EDGE + (part[2] - q[4] * 1000) * ax), Math.max(q[1], q[1] + EDGE + (part[3] - q[5] * 1000) * ay), part[4] * ax, part[5] * ay); c.clip(); } c.fillStyle = col; c.fillRect(q[0], q[1], q[2], q[3]);
    c.globalCompositeOperation = 'multiply'; c.drawImage(sheet, q[0] * k, q[1] * k, q[2] * k, q[3] * k, q[0], q[1], q[2], q[3]); c.restore();
  }
  function glow(c, x, y, rx, ry, col, a) { c.save(); c.translate(x, y); c.scale(rx, ry); var g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, al(col, a)); g.addColorStop(0.5, al(col, a * 0.55)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); }
  function path(c, p) { c.beginPath(); c.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 4) c.quadraticCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3]); }
  function both(c, W, fn) { fn(1); c.save(); c.translate(W, 0); c.scale(-1, 1); fn(-1); c.restore(); }

  /* ---------- the parts of a face; each draws in the size its VRoid picture has (iris 512x256, line and brow 512x128, face 512x512) ---------- */
  function drawIris(c, lk) {
    [[128, lk.eyeR || lk.eyeL], [384, lk.eyeL]].forEach(function (s, n) {
      var x = s[0], y = 130, col = s[1], k = (lk.isz || 100) / 100, rx = 52 * k, ry = 60 * k, st = lk.iris, g, i, a;
      c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.clip();
      g = c.createLinearGradient(x, y - ry, x, y + ry);
      if (st === 'deep') { g.addColorStop(0, dim(col, 0.16)); g.addColorStop(0.6, dim(col, 0.6)); g.addColorStop(1, dim(col, 1.05)); }
      else if (st === 'soft') { g.addColorStop(0, dim(col, 0.6)); g.addColorStop(0.5, mix(col, '#ffffff', 0.12)); g.addColorStop(1, mix(col, '#ffffff', 0.45)); }
      else if (st === 'duo') { var b = rgb(col), o = hex([b[2], b[0], b[1]]); g.addColorStop(0, dim(col, 0.35)); g.addColorStop(0.45, col); g.addColorStop(0.62, mix(col, o, 0.5)); g.addColorStop(1, mix(o, '#ffffff', 0.3)); }
      else { g.addColorStop(0, dim(col, 0.28)); g.addColorStop(0.5, dim(col, 0.95)); g.addColorStop(1, mix(col, '#ffffff', 0.32)); }
      c.fillStyle = g; c.fillRect(x - rx, y - ry, rx * 2, ry * 2);
      c.strokeStyle = al(dim(col, 0.4), 0.3); c.lineWidth = 1.5; for (i = 0; i < 26; i++) { a = i / 26 * 6.2832; c.beginPath(); c.moveTo(x + Math.cos(a) * rx * 0.36, y + Math.sin(a) * ry * 0.36); c.lineTo(x + Math.cos(a) * rx * 0.9, y + Math.sin(a) * ry * 0.9); c.stroke(); }
      if (st !== 'deep') glow(c, x, y + ry * 0.55, rx * 0.8, ry * 0.5, mix(col, '#ffffff', 0.7), st === 'soft' ? 0.45 : 0.6);
      if (st === 'ring') { c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 3.4; c.beginPath(); c.ellipse(x, y, rx * 0.66, ry * 0.66, 0, 0, 7); c.stroke(); }
      if (st === 'gem') { for (i = 0; i < 8; i++) { a = i / 8 * 6.2832 + 0.39; c.fillStyle = i % 2 ? 'rgba(255,255,255,0.3)' : al(dim(col, 0.4), 0.3); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * rx, y + Math.sin(a) * ry); c.lineTo(x + Math.cos(a + 0.785) * rx, y + Math.sin(a + 0.785) * ry); c.fill(); } }
      c.fillStyle = dim(col, 0.13); c.beginPath(); if (st === 'cat') c.ellipse(x, y, rx * 0.17, ry * 0.6, 0, 0, 7); else { var p = st === 'deep' ? 0.46 : st === 'star' ? 0.4 : 0.36; c.ellipse(x, y, rx * p, ry * p, 0, 0, 7); } c.fill();
      g = c.createLinearGradient(x, y - ry, x, y); g.addColorStop(0, 'rgba(12,8,14,0.62)'); g.addColorStop(1, 'rgba(12,8,14,0)'); c.fillStyle = g; c.fillRect(x - rx, y - ry, rx * 2, ry);
      c.strokeStyle = dim(col, 0.14); c.lineWidth = st === 'ring' ? 8 : 5.5; c.beginPath(); c.ellipse(x, y, rx - 2, ry - 2, 0, 0, 7); c.stroke();
      /* the shine: always from the same side */
      c.fillStyle = 'rgba(255,255,255,0.95)';
      if (st === 'star') { star(c, x - 15, y - 20, 17); star(c, x + 19, y + 24, 9); c.beginPath(); c.arc(x + 17, y - 12, 4.5, 0, 7); c.fill(); }
      else if (st === 'deep' || st === 'cat') { c.beginPath(); c.ellipse(x - 17, y - 21, 7.5, 9, 0.3, 0, 7); c.fill(); }
      else { c.beginPath(); c.ellipse(x - 17, y - 21, 11, 14, 0.3, 0, 7); c.fill(); c.globalAlpha = 0.75; c.beginPath(); c.ellipse(x + 17, y + 23, 5.5, 7, 0.3, 0, 7); c.fill(); }
      c.restore();
    });
  }
  function star(c, x, y, r) { c.beginPath(); for (var i = 0; i < 8; i++) { var a = i * 0.7854 - 1.5708, q = i % 2 ? r * 0.32 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q * 1.15); } c.fill(); }
  function drawLine(c, lk) { /* the inner corner is at x 236, the outer one at 52 */
    var e = EYES[lk.eye] || EYES.cool, k = 0.6 + (lk.edge == null ? 50 : lk.edge) / 125, ink = mix(dim(lk.hairCol, 0.3), '#1c1210', 0.55), y = 55, h = e.up * 1.55 * k * e.w, i;
    both(c, 512, function () {
      c.fillStyle = ink; path(c, [238, y + 4, 196, y - h * 0.95 - 3, 142, y - h - 3, 92, y - h - 2, 56, y - e.wing * 0.7 - 3, 50, y - e.wing - 3, 42, y - e.wing * 1.5 - 4, 48, y, 58, y + 11, 74, y + 3, 100, y - 3, 146, y - 5, 192, y - 3, 238, y + 4]); c.fill();
      c.strokeStyle = ink; c.lineCap = 'round'; c.lineWidth = 3.4 * k; for (i = 0; i < (e.lash || 0); i++) { c.beginPath(); c.moveTo(66 + i * 22, y - 8 - i * 3); c.quadraticCurveTo(56 + i * 22, y - 15 - i * 3, 46 + i * 23, y - 22 - i * 3.4); c.stroke(); }
      c.strokeStyle = al('#7a4636', 0.5); c.lineWidth = 2.6; path(c, [212, 31, 150, 17 - e.up * 0.3, 84, 32 - e.wing * 0.4]); c.stroke();
    });
  }
  function drawBrow(c, lk) {
    var st = lk.brow, col = lk.browCol || mix(lk.hairCol, '#2b1c14', lum(lk.hairCol) > 0.55 ? 0.42 : 0.2);
    var P = { straight: [230, 75, 168, 59, 60, 69, 164, 73, 228, 83], thick: [232, 78, 178, 50, 56, 66, 172, 76, 229, 90], arched: [230, 80, 150, 40, 58, 78, 152, 58, 227, 88], slim: [226, 74, 150, 55, 64, 74, 150, 63, 225, 79], bold: [232, 84, 164, 58, 54, 52, 160, 70, 230, 92], soft: [226, 74, 152, 61, 68, 71, 152, 69, 225, 79], heavy: [234, 82, 170, 44, 52, 56, 168, 78, 230, 96], short: [222, 74, 172, 50, 122, 66, 170, 74, 220, 88] }[st] || [230, 75, 168, 59, 60, 69, 164, 73, 228, 83];
    both(c, 512, function () { c.fillStyle = al(col, st === 'soft' ? 0.72 : 0.94); path(c, P); c.closePath(); c.fill(); });
  }
  function drawMouth(c, lk, x, y) {
    var s = lk.mouth, sk = lk.skin, dark = lum(sk) < 0.5, lip = lk.lip || mix(sk, '#c0525a', dark ? 0.35 : 0.42), ln = mix(dim(lip, 0.5), '#5a2320', 0.4), red = lk.lip ? 0.85 : 0.42;
    c.save(); c.translate(x, y); c.lineCap = c.lineJoin = 'round';
    var up = function (w, dy) { c.fillStyle = al(lip, red); path(c, [-w, dy, -w * 0.5, dy - 5.5, -4, dy - 5.5, 0, dy - 3.5, 4, dy - 5.5, w * 0.5, dy - 5.5, w, dy, 0, dy + 4, -w, dy]); c.fill(); }, low = function (w, dy, h) { c.fillStyle = al(mix(lip, '#ffffff', 0.12), red * 0.9); path(c, [-w * 0.8, dy, 0, dy + h * 2, w * 0.8, dy, 0, dy + 3, -w * 0.8, dy]); c.fill(); }, line = function (p, w) { c.strokeStyle = ln; c.lineWidth = w; path(c, p); c.stroke(); }, open = function (w, t, h, teeth) {
      c.fillStyle = '#8c3038'; path(c, [-w, t, 0, t + 5, w, t, w * 0.7, h, 0, h, -w * 0.7, h, -w, t]); c.fill(); c.save(); c.clip(); if (teeth) { c.fillStyle = '#fffaf6'; path(c, [-w, t - 2, 0, t + 4, w, t - 2, 0, t + 15, -w, t - 2]); c.fill(); } glow(c, 0, h, w * 0.6, 8, '#e8767c', 0.95); c.restore(); line([-w - 1, t - 1, 0, t + 5, w + 1, t - 1], 2.8); line([w * 0.92, t + 3, w * 0.66, h, 0, h, -w * 0.66, h, -w * 0.92, t + 3], 1.6);
    };
    if (s === 'happy') { low(26, 12, 5); open(30, -5, 15, 1); }
    else if (s === 'sweet') { up(23, -1); low(23, 0, 6); line([-25, -5, -14, 3, 0, 1, 14, 3, 25, -5], 2.8); }
    else if (s === 'play') { up(24, 0); line([-24, -1, 0, 7, 28, -7], 3); c.fillStyle = '#ea7d86'; path(c, [6, 4, 8, 15, 15, 12, 20, 9, 18, 0, 10, 4, 6, 4]); c.fill(); c.strokeStyle = al(ln, 0.7); c.lineWidth = 1.4; c.stroke(); }
    else if (s === 'smirk') { up(23, 1); low(23, 1, 5); line([-24, 3, 4, 7, 28, -7], 3); line([28, -9, 32, -6, 31, -1], 1.6); }
    else if (s === 'cute') { c.fillStyle = al(lk.lip || '#e57f8c', 0.8); path(c, [-15, 0, -8, -6, 0, -3, 8, -6, 15, 0, 0, 13, -15, 0]); c.fill(); line([-14, 0, 0, 4, 14, 0], 2.2); }
    else if (s === 'firm') { up(24, 2); low(23, 2, 4); line([-25, 5, 0, -1, 25, 5], 3.2); }
    else if (s === 'neutral') { up(23, 0); low(23, 0, 5); line([-25, 1, 0, 2, 25, 1], 2.7); }
    else { up(25, 0); low(25, 0, 5); line([-28, -4, 0, 9, 28, -4], 2.9); }
    if (s !== 'happy') glow(c, 0, 17, 17, 4, dim(sk, 0.72), 0.5);
    c.restore();
  }
  function drawFace(c, lk) { /* over the tinted grey sheet */
    var sk = lk.skin, sh = mix(dim(sk, 0.74), '#a8503a', 0.22), m = lk.marks || [], has = function (k) { return m.indexOf(k) >= 0; }, hc = mix(lk.hairCol, '#1c1512', 0.45), i;
    [176, 336].forEach(function (x) { glow(c, x, 268, 42, 24, sh, 0.32); });
    glow(c, 246, 322, 13, 34, sh, 0.34); glow(c, 256, 345, 11, 6, sh, 0.85); c.fillStyle = al(dim(sh, 0.62), 0.6); [-5, 5].forEach(function (d) { c.beginPath(); c.ellipse(256 + d, 345, 2.3, 1.3, 0, 0, 7); c.fill(); }); glow(c, 259, 328, 5, 12, '#ffffff', 0.4);
    if (lk.blush) [168, 344].forEach(function (x) { glow(c, x, 324, 50, 29, lk.blushCol || '#ee767c', [0, 0.26, 0.42, 0.66][lk.blush]); if (lk.blush === 3) { c.strokeStyle = al(lk.blushCol || '#ee767c', 0.55); c.lineWidth = 2.2; for (i = -1; i < 2; i++) { c.beginPath(); c.moveTo(x + i * 10 + 3, 317); c.lineTo(x + i * 10 - 3, 328); c.stroke(); } } });
    var dots = function (n, x0, y0, w, h, r, col, a, seed) { c.fillStyle = al(col, a); for (var k = 0; k < n; k++) { var u = Math.abs(Math.sin(k * 12.99 + seed) * 43758.5) % 1, v = Math.abs(Math.sin(k * 78.23 + seed) * 12543.1) % 1; c.beginPath(); c.arc(x0 + (u - 0.5) * w, y0 + (v - 0.5) * h, r * (0.7 + u * 0.6), 0, 7); c.fill(); } };
    if (has('beard')) { c.save(); c.fillStyle = al(hc, 0.62); path(c, [84, 290, 112, 366, 172, 404, 214, 428, 256, 426, 298, 428, 340, 404, 400, 366, 428, 290, 440, 420, 340, 492, 256, 508, 172, 492, 72, 420, 84, 290]); c.filter = 'blur(5px)'; c.fill(); c.filter = 'none'; c.restore(); dots(260, 256, 440, 300, 90, 1.1, hc, 0.4, 3); }
    if (has('goatee')) { c.save(); c.filter = 'blur(1.6px)'; c.fillStyle = al(hc, 0.72); path(c, [236, 424, 256, 416, 276, 424, 284, 452, 256, 468, 228, 452, 236, 424]); c.fill(); c.fillStyle = al(hc, 0.6); path(c, [222, 378, 240, 366, 254, 371, 256, 373, 258, 371, 272, 366, 290, 378, 270, 376, 256, 379, 242, 376, 222, 378]); c.fill(); c.restore(); }
    if (has('stubble')) { glow(c, 256, 432, 78, 34, hc, 0.22); glow(c, 256, 371, 36, 7, hc, 0.36); dots(130, 256, 432, 120, 48, 1.1, hc, 0.4, 7); dots(46, 256, 371, 58, 8, 1, hc, 0.45, 5); }
    drawMouth(c, lk, 256, 389);
    if (has('freckle')) { dots(15, 176, 318, 66, 24, 1.8, mix(sk, '#7a3a1e', 0.62), 0.6, 1); dots(15, 336, 318, 66, 24, 1.8, mix(sk, '#7a3a1e', 0.62), 0.6, 2); dots(6, 256, 316, 34, 14, 1.6, mix(sk, '#7a3a1e', 0.62), 0.5, 4); }
    c.fillStyle = '#4a2820'; if (has('moleEye')) { c.beginPath(); c.arc(358, 306, 3.3, 0, 7); c.fill(); } if (has('moleLip')) { c.beginPath(); c.arc(298, 404, 3.1, 0, 7); c.fill(); }
    if (has('plaster')) { c.save(); c.translate(170, 334); c.rotate(-0.32); c.fillStyle = '#e8b98d'; c.beginPath(); c.moveTo(-22, -8); c.lineTo(22, -8); c.arc(22, 0, 8, -1.57, 1.57); c.lineTo(-22, 8); c.arc(-22, 0, 8, 1.57, 4.71); c.fill(); c.strokeStyle = '#c08d60'; c.lineWidth = 1.4; c.stroke(); c.fillStyle = '#f6dcbd'; c.fillRect(-9, -7.4, 18, 14.8); c.fillStyle = '#c99a70'; [[-16, -3], [-16, 3], [16, -3], [16, 3]].forEach(function (q) { c.beginPath(); c.arc(q[0], q[1], 1.2, 0, 7); c.fill(); }); c.restore(); }
  }

  /* ---------- clothes: colours first, then what is sewn on. The picture of a shirt is 1000 x 1000; its front has the middle at 500 ---------- */
  var ROOM = '#97c7ea'; /* the light blue of the clean room */
  /* long: sleeves, legs: trousers of the outfit itself, part: [where, colour, x, y, w, h] = another colour under the same folds, draw: what is sewn on */
  function cloth(lk) {
    var o = lk.outfit, c = lk.top, s = lk.shirt || '#4f46e5', W = '#f3f4f6', wrist = function (y, col) { return [['armL', col, 0, y, 240, 500 - y], ['armR', col, 760, y, 240, 500 - y]]; }, neck = function (col) { return ['tops', col, 396, 108, 208, 95]; };
    if (o === 'esd' || o === 'clean') { c = o === 'esd' && c || ROOM; return { top: c, long: 1, trim: null, ink: '#1d4f91', legs: c, band: 1 }; }
    if (o === 'suit') { c = c || '#28324a'; return { top: c, long: 1, ink: W, legs: c, plain: 1, part: [neck(W), ['tops', W, 446, 205, 108, 250]].concat(wrist(479, W)), draw: drawSuit }; }
    if (o === 'santa') return { top: '#b81f2c', long: 1, legs: '#b81f2c', plain: 1, part: [neck(W), ['tops', W, 474, 205, 52, 360], ['tops', W, 188, 526, 624, 40]].concat(wrist(446, W)), draw: drawSanta };
    if (o === 'hawaii') return { top: s, plain: 1, draw: drawHawaii };
    if (o === 'happi') return { top: s, plain: 1, part: [['tops', '#f7f7f5', 462, 205, 76, 360]], draw: drawHappi };
    return o === 'shop' ? { top: c || '#cdc8bc', trim: '#0e2a54', ink: '#0e2a54' } : o === 'shopL' ? { top: c || '#25304a', long: 1, trim: null, ink: '#e8edf5' } : o === 'shirt' ? { top: c || s, trim: null, ink: '#ffffff', plain: 1 } : { top: c || '#26292e', trim: null, ink: '#ffffff', polo: 1 };
  }
  function poly(c, p, col) { c.fillStyle = col; c.beginPath(); for (var i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); }
  function back(c, fn) { [812, 188].forEach(function (x) { c.save(); c.beginPath(); c.rect(x > 500 ? 660 : 188, 205, 152, 360); c.clip(); c.translate(x, 0); fn(); c.restore(); }); } /* the middle of the back is at both ends of the picture */
  function drawSuit(c, lk, f) {
    var t = lk.shirt || '#4f46e5', la = lum(f.top) < 0.3 ? mix(f.top, '#ffffff', 0.09) : dim(f.top, 0.9), ed = dim(f.top, 0.55);
    poly(c, [440, 205, 452, 205, 498, 458, 498, 570, 440, 570], f.top); poly(c, [560, 205, 548, 205, 502, 458, 502, 570, 560, 570], f.top); c.fillStyle = f.top; c.fillRect(490, 455, 22, 112);
    poly(c, [485, 224, 515, 224, 509, 254, 491, 254], dim(t, 0.82)); poly(c, [491, 254, 509, 254, 515, 385, 500, 432, 485, 385], t); c.strokeStyle = al('#ffffff', 0.35); c.lineWidth = 4; [285, 320, 355].forEach(function (y) { c.beginPath(); c.moveTo(488, y + 12); c.lineTo(512, y - 6); c.stroke(); });
    [-1, 1].forEach(function (s) { var x = function (v) { return 500 + s * v; }, L = [x(50), 205, x(88), 205, x(84), 282, x(104), 292, x(86), 316, x(1), 460]; c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 8; poly(c, L, la); c.shadowBlur = 0; c.strokeStyle = ed; c.lineWidth = 2.4; c.stroke(); c.beginPath(); c.moveTo(x(84), 282); c.lineTo(x(58), 268); c.stroke(); poly(c, s > 0 ? [548, 478, 606, 474, 606, 489, 548, 493] : [394, 474, 452, 478, 452, 493, 394, 489], la); c.strokeRect(s > 0 ? 548 : 394, 476, 58, 1); });
    c.strokeStyle = ed; c.lineWidth = 2.6; c.beginPath(); c.moveTo(501, 458); c.lineTo(492, 566); c.stroke(); [478, 520].forEach(function (y) { c.fillStyle = dim(f.top, 0.4); c.beginPath(); c.arc(508, y, 5.4, 0, 7); c.fill(); }); poly(c, [566, 334, 604, 330, 604, 341, 566, 345], t);
    back(c, function () { c.strokeStyle = ed; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, 205); c.lineTo(0, 565); c.stroke(); });
  }
  function drawSanta(c) {
    c.fillStyle = '#17171c'; c.fillRect(188, 458, 624, 38); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(188, 461, 624, 3); c.fillStyle = '#d9a514'; c.fillRect(466, 450, 68, 54); c.fillStyle = '#17171c'; c.fillRect(478, 461, 44, 32); c.fillStyle = '#f0c84a'; c.fillRect(497, 472, 30, 9);
    c.fillStyle = 'rgba(120,130,145,.16)'; for (var i = 0; i < 260; i++) { var u = Math.abs(Math.sin(i * 12.99) * 43758.5) % 1, v = Math.abs(Math.sin(i * 78.23) * 12543.1) % 1; c.beginPath(); if (i % 3) c.arc(188 + u * 624, 528 + v * 36, 3.2, 0, 7); else c.arc(476 + u * 48, 208 + v * 240, 3.2, 0, 7); c.fill(); }
  }
  function drawHawaii(c, lk, f) {
    var i, k, a, W = ['#fbfaf5', '#f7d154', '#f58ba0'], leaf = lum(f.top) > 0.6 ? '#2f7d4f' : mix(f.top, '#0b3b2a', 0.45); for (i = 0; i < 64; i++) {
      var x = 190 + (i % 11) * 62 + (Math.floor(i / 11) % 2) * 31, y = 24 + Math.floor(i / 11) * 98 + ((i * 7) % 5) * 7, r = 13 + (i * 5 % 4) * 2.4; c.save(); c.translate(x, y); c.rotate(i * 1.7);
      c.fillStyle = al(leaf, 0.85); [0.4, 2.6].forEach(function (q) { c.save(); c.rotate(q); c.beginPath(); c.ellipse(r * 1.75, 0, r * 1.05, r * 0.36, 0, 0, 7); c.fill(); c.restore(); });
      c.fillStyle = W[i % 3]; for (k = 0; k < 5; k++) { a = k * 1.2566; c.beginPath(); c.ellipse(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72, r * 0.66, r * 0.46, a, 0, 7); c.fill(); } c.fillStyle = i % 3 === 1 ? '#d9622b' : '#e59a24'; c.beginPath(); c.arc(0, 0, r * 0.3, 0, 7); c.fill(); c.restore();
    }
  }
  function drawHappi(c, lk, f) {
    var W = '#f3f4f2', d = dim(f.top, 0.42), i, F = '"Arial Black","Segoe UI",Arial,sans-serif'; c.fillStyle = W; c.fillRect(276, 0, 15, 205); c.fillRect(709, 0, 15, 205);
    [-1, 1].forEach(function (s) { var x = function (v) { return 500 + s * v; }; poly(c, [x(24), 205, x(72), 205, x(76), 570, x(28), 570], W); poly(c, [x(30), 205, x(66), 205, x(70), 570, x(34), 570], d); });
    c.fillStyle = W; for (i = 0; i < 12; i++) { var x0 = 188 + i * 52; if (x0 > 410 && x0 < 560) continue; poly(c, [x0, 556, x0 + 26, 518, x0 + 52, 556], W); } c.fillRect(188, 556, 236, 6); c.fillRect(576, 556, 236, 6);
    c.fillStyle = W; c.fillRect(188, 436, 624, 32); c.fillStyle = 'rgba(70,80,95,.25)'; c.fillRect(188, 466, 624, 3); c.fillRect(188, 451, 624, 2);
    back(c, function () { c.fillStyle = W; c.beginPath(); c.ellipse(0, 325, 66, 74, 0, 0, 7); c.fill(); c.fillStyle = '#c62836'; c.font = '900 62px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('QE', 0, 328); });
    c.fillStyle = W; c.font = '900 20px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle'; [-1, 1].forEach(function (s) { 'QE'.split('').forEach(function (t, n) { c.fillText(t, 500 + s * 50, 300 + n * 26); }); });
  }
  function drawTop(c, lk, f) {
    var dk = lum(f.top) < 0.4, edge = dk ? mix(f.top, '#ffffff', 0.2) : dim(f.top, 0.76), x, F = '"Arial Black","Segoe UI",Arial,sans-serif';
    if (f.trim) { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = f.trim; c.fillRect(385, 100, 230, 105); c.fillRect(255, 0, 34, 205); c.fillRect(711, 0, 34, 205); c.restore(); c.fillStyle = al(f.trim, 0.92); c.fillRect(370, 312, 110, 7); c.fillRect(520, 312, 110, 7); c.fillRect(190, 312, 135, 7); c.fillRect(675, 312, 135, 7); }
    if (f.draw) f.draw(c, lk, f); else if (f.polo) { c.fillStyle = al(edge, 0.5); c.fillRect(488, 236, 24, 100); c.fillStyle = f.top; c.fillRect(480, 338, 40, 230); [258, 290, 322].forEach(function (y) { c.fillStyle = '#c9ced6'; c.beginPath(); c.arc(500, y, 4, 0, 7); c.fill(); }); }
    else if (!f.band) [[538, 1], [398, 0]].forEach(function (p) { x = p[0]; c.strokeStyle = al(edge, 0.95); c.lineWidth = 2.6; c.fillStyle = al(dk ? '#ffffff' : '#000000', 0.05); c.beginPath(); c.rect(x, 334, 64, 74); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x, 334); c.lineTo(x, 350); c.lineTo(x + 32, 360); c.lineTo(x + 64, 350); c.lineTo(x + 64, 334); c.stroke(); c.fillStyle = edge; c.beginPath(); c.arc(x + 32, 351, 3, 0, 7); c.fill(); });
    else { c.fillStyle = al('#8aa4b8', 0.5); c.fillRect(190, 505, 620, 9); c.fillRect(496, 210, 8, 360); [[-1, 1], [1, 1]].forEach(function (s) { c.strokeStyle = al('#7f97aa', 0.5); c.lineWidth = 2; c.beginPath(); c.moveTo(500 + s[0] * 62, 214); c.lineTo(500 + s[0] * 82, 560); c.stroke(); }); }
    if (!f.plain) { c.fillStyle = f.ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 25px ' + F; c.fillText('AISIN', 570, f.trim ? 297 : f.band ? 330 : 316, 66); if (f.polo) { c.fillStyle = '#38bdf8'; c.fillRect(540, 331, 60, 3); } }
    if (lk.badge) { c.strokeStyle = lk.strap || '#1d4ed8'; c.lineWidth = 9; c.lineCap = 'butt'; [-1, 1].forEach(function (s) { c.beginPath(); c.moveTo(500 + s * 46, 214); c.lineTo(500 + s * 4, 402); c.stroke(); }); c.fillStyle = '#e8edf5'; c.font = '900 10px ' + F; }
  }
  function drawCard(c, lk) { /* 128 x 140 */
    c.fillStyle = '#f7f9fb'; c.fillRect(0, 0, 128, 140); c.fillStyle = '#1d4ed8'; c.fillRect(0, 0, 128, 34); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 24px "Arial Black",Arial,sans-serif'; c.fillText('AISIN', 64, 19);
    c.fillStyle = '#c7d5e6'; c.fillRect(38, 42, 52, 56); c.fillStyle = lk.skin; c.beginPath(); c.arc(64, 66, 14, 0, 7); c.fill(); c.fillStyle = lk.hairCol; c.beginPath(); c.arc(64, 62, 15, 3.1, 6.3); c.fill(); c.fillStyle = '#5b6b80'; c.beginPath(); c.arc(64, 100, 20, 3.14, 6.29); c.fill(); c.fillStyle = '#64748b'; c.fillRect(24, 108, 80, 7); c.fillRect(36, 121, 56, 6);
  }
  function paint(cv, sheet, lk, size) {
    var S = size / 1024, c, f = cloth(lk), sk = lk.skin, arm = f.long ? f.top : sk, sole; if (cv.width !== size) cv.width = cv.height = size; c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, size, size);
    tint(c, S, sheet, 'face', sk); tint(c, S, sheet, 'neck', sk); tint(c, S, sheet, 'hands', f.band && lk.glove ? '#eef2f5' : sk); if (f.band && lk.glove) [300, 570].forEach(function (x) { tint(c, S, sheet, 'neck', '#eef2f5', [0, 0, x, 0, 130, 215]); }); /* the palms */ tint(c, S, sheet, 'armL', arm); tint(c, S, sheet, 'armR', arm); tint(c, S, sheet, 'tops', f.top); (f.part || []).forEach(function (p) { tint(c, S, sheet, p[0], p[1], p); }); tint(c, S, sheet, 'pants', f.legs || lk.pants); tint(c, S, sheet, 'shoes', lk.shoes); tint(c, S, sheet, 'white', '#ffffff');
    /* under the hair the head has the colour of the hair: no skin between the locks */
    into(c, S, 'hands', 1000, 1000, function () { var h = mix(dim(lk.hairCol, 0.72), sk, lk.thin ? 0.35 : 0), g = c.createLinearGradient(0, 770, 0, 1000); g.addColorStop(0, h); g.addColorStop(0.8, h); g.addColorStop(1, al(h, 0)); c.fillStyle = g; c.beginPath(); c.moveTo(375, 1000); c.lineTo(375, 900); c.quadraticCurveTo(385, 775, 500, 772); c.quadraticCurveTo(615, 775, 625, 900); c.lineTo(625, 1000); c.fill(); });
    into(c, S, 'face', 512, 512, function () { drawFace(c, lk); });
    into(c, S, 'tops', 1000, 1000, function () { drawTop(c, lk, f); });
    if (lum(lk.shoes) < 0.75) into(c, S, 'shoes', 512, 512, function () { sole = lk.shoes; c.globalAlpha = 0.5; c.strokeStyle = mix(sole, '#ffffff', 0.4); c.lineWidth = 5; c.globalAlpha = 1; });
    into(c, S, 'iris', 512, 256, function () { drawIris(c, lk); }); into(c, S, 'line', 512, 128, function () { drawLine(c, lk); }); into(c, S, 'brow', 512, 128, function () { drawBrow(c, lk); }); into(c, S, 'card', 128, 140, function () { drawCard(c, lk); });
    return cv;
  }

  /* ---------- small pictures for the buttons, without 3D ---------- */
  function chip(cv, kind, lk) {
    var n = cv.width, c = cv.getContext('2d'), k; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = lk.skin; c.fillRect(0, 0, n, n);
    if (kind === 'eye' || kind === 'iris') {
      k = n / (kind === 'iris' ? 128 : 210); c.setTransform(k, 0, 0, k, 0, 0);
      if (kind === 'iris') { c.fillStyle = '#fff'; c.fillRect(0, 0, 128, 128); c.translate(-384 + 64, -130 + 64); drawIris(c, lk); return; }
      var e = EYES[lk.eye] || EYES.cool, o = 1 - (e.m.Close || 0) * 1.3 + (e.m.Spread || 0) * 0.22, lift = (e.m.Fun || 0) * 16, tl = (e.m.Angry || 0) * 10 - (e.m.Sorrow || 0) * 11;
      c.save(); path(c, [16, 118 - tl, 100, 118 - 62 * o, 192, 112 + tl, 104, 142 + 14 * o - lift * 2.4, 16, 118 - tl]); c.fillStyle = '#fbf9f8'; c.fill(); c.clip(); c.translate(104 - 384, 108 - 130 - lift * 0.3); drawIris(c, lk); c.restore();
      c.save(); c.translate(-38, 72 - 27 * o - tl * 0.4); c.scale(0.98, 1.0); c.translate(0, (1 - o) * -10); var lk2 = {}; for (var q in lk) lk2[q] = lk[q]; c.beginPath(); c.rect(0, -60, 256, 260); c.clip(); drawLineFlip(c, lk2); c.restore(); return;
    }
    if (kind === 'brow') { k = n / 200; c.setTransform(k, 0, 0, k, -42 * k, 28 * k); c.beginPath(); c.rect(30, -40, 224, 260); c.clip(); drawBrow(c, lk); return; }
    if (kind === 'mouth') { k = n / 92; c.setTransform(k, 0, 0, k, 0, 0); drawMouth(c, lk, 46, 42); return; }
    k = n / 330; c.setTransform(k, 0, 0, k, -91 * k, -190 * k); drawFace(c, lk); /* marks */
  }
  function drawLineFlip(c, lk) { c.save(); c.translate(288, 0); c.scale(-1, 1); drawLine(c, lk); c.restore(); }

  /* ---------- the person ---------- */
  window.QEPeople3D = function (T, pic) { /* pic: { sheet: Image, hair: Texture, aniso } */
    var V = T.Vector3, Q = T.Quaternion, _a = new V(), _b = new V(), _q = new Q(), _r = new Q(), _s = new Q(), I = new Q();
    var hairM = {}; /* one material per hair colour in use */
    function lin(h) { return new T.Color(h).convertSRGBToLinear(); }
    function clone(o) { return T.SkeletonUtils.clone(o); }
    function setUv(g, cell, u0, v0, u1, v1) { var q = CELL[cell], u = g.attributes.uv, i; for (i = 0; i < u.count; i++) u.setXY(i, (q[0] + 2 + (u0 + (u1 - u0) * u.getX(i)) * (q[2] - 4)) / 1024, (q[1] + 2 + (v0 + (v1 - v0) * (1 - u.getY(i))) * (q[3] - 4)) / 1024); return g; }
    function hair(col) {
      var m = hairM[col]; if (!m) { m = hairM[col] = new T.MeshStandardMaterial({ map: pic.hair, color: new T.Color(mix(col, '#ffffff', 0.09)).convertSRGBToLinear(), roughness: 0.62, metalness: 0, alphaTest: 0.5, side: T.DoubleSide, envMapIntensity: 0.55 }); m.n = 0; } m.n++; return m;
    }
    function hairFree(col) { var m = hairM[col]; if (m && --m.n <= 0) { m.dispose(); delete hairM[col]; } }
    function press(geo, d) { /* a hat on: what would stick out of it goes in. d: middle (y, z) and half sizes of the hat */
      var g = geo.clone(), p = g.attributes.position; g.userData = { k: geo.userData.k, fi: geo.userData.fi }; var a = new Float32Array(p.count * 3), i, x, y, z, r, k; for (i = 0; i < p.count; i++) {
        x = p.getX(i) * geo.userData.k; y = p.getY(i) * geo.userData.k; z = p.getZ(i) * geo.userData.k; r = Math.sqrt(Math.pow(x / d.x, 2) + Math.pow(Math.max(0, y - d.cy) / d.y, 2) + Math.pow((z - d.cz) / d.z, 2));
        k = Math.max(0, Math.min(1, (y - d.cy + 0.035) / 0.035)); if (r > 0.94 && k > 0) { r = 1 + (0.94 / r - 1) * k; x *= r; z = d.cz + (z - d.cz) * r; if (y > d.cy) y = d.cy + (y - d.cy) * r; }
        a[i * 3] = x; a[i * 3 + 1] = y; a[i * 3 + 2] = z;
      } g.setAttribute('position', new T.BufferAttribute(a, 3)); g.computeBoundingSphere(); return g;
    }
    function frame(kind, w, h) { /* the shape of one lens, as points */
      var a = [], n = 20, e = kind === 'square' ? 0.42 : kind === 'round' ? 1 : 0.6, i; for (i = 0; i < n; i++) { var t = i / n * 6.2832, x = Math.cos(t), y = Math.sin(t); a.push(new V(Math.sign(x) * Math.pow(Math.abs(x), e) * w, Math.sign(y) * Math.pow(Math.abs(y), e) * h * (kind === 'sun' && y < 0 ? 1.12 : 1), 0)); } return a;
    }
    function glasses(kind, eye) { /* eye: middle of the left eye, seen from the head */
      var g = new T.Group(), rim = new T.MeshStandardMaterial({ color: lin(kind === 'clear' ? '#b8c7d4' : kind === 'round' ? '#4a3626' : '#17191e'), roughness: 0.3, metalness: kind === 'round' ? 0.5 : 0.1 }), lens = new T.MeshStandardMaterial({ color: lin(kind === 'sun' ? '#15181d' : '#dcefff'), roughness: 0.05, transparent: true, opacity: kind === 'sun' ? 0.88 : kind === 'clear' ? 0.24 : 0.1, depthWrite: false, side: T.DoubleSide });
      var w = kind === 'round' ? 0.0255 : 0.029, h = kind === 'round' ? 0.0255 : kind === 'clear' ? 0.025 : 0.0205, t = kind === 'clear' ? 0.0011 : 0.0017, z = eye.z + 0.021, y = eye.y - 0.003, ps = [], L = frame(kind, w, h);
      [-1, 1].forEach(function (s) {
        var at = function (p) { return new V(p.x + s * (eye.x + 0.002), p.y + y, z - Math.pow(Math.abs(p.x * s + eye.x), 2) * 2.6); };
        ps.push(new T.TubeGeometry(new T.CatmullRomCurve3(L.map(at), true), 28, t, 5, true)); ps.push(new T.TubeGeometry(new T.CatmullRomCurve3([at(new V(s * w, h * 0.4, 0)), new V(s * 0.083, y + h * 0.42, z - 0.05), new V(s * 0.088, y + h * 0.3, -0.005)]), 8, t, 4, false));
        var f = new T.BufferGeometry(), v = [at(new V(0, 0, 0))].concat(L.map(at)), a = [], ix = [], i; v.forEach(function (p) { a.push(p.x, p.y, p.z); }); for (i = 1; i <= L.length; i++) ix.push(0, i, i % L.length + 1); f.setAttribute('position', new T.Float32BufferAttribute(a, 3)); f.setIndex(ix); f.computeVertexNormals(); var m = new T.Mesh(f, lens); m.renderOrder = 3; g.add(m);
      });
      var bx = eye.x - w + 0.002; ps.push(new T.TubeGeometry(new T.QuadraticBezierCurve3(new V(-bx, y + h * 0.25, z - bx * bx * 2.6), new V(0, y + h * 0.55, z + 0.003), new V(bx, y + h * 0.25, z - bx * bx * 2.6)), 6, t, 4, false));
      ps.forEach(function (p) { g.add(new T.Mesh(p, rim)); }); return g;
    }

    var FING = ['Index1', 'Index2', 'Middle1', 'Middle2', 'Ring1', 'Ring2', 'Pinky1', 'Pinky2'];
    /* body: a loaded .glb (shared). hg: the shape of the hair or null. o: { size, hat(group, dims) } */
    /* The same corners with fewer triangles: the .glb brings a second list of them, made ready by lodReady */
    function farOf(g) {
      var u = g.userData, k; if (!u.fi) return g; if (u.fg) return u.fg; var f = new T.BufferGeometry(); for (k in g.attributes) f.setAttribute(k, g.attributes[k]);
      if (g.morphAttributes.position) { f.morphAttributes.position = g.morphAttributes.position; f.morphTargetsRelative = g.morphTargetsRelative; } f.setIndex(u.fi); f.boundingBox = g.boundingBox; f.boundingSphere = g.boundingSphere; f.userData = { keep: u.keep }; return (u.fg = f);
    }
    function lodReady(gl) { /* after loading: fetches the short lists; answers with the same file */
      var jobs = []; gl.scene.traverse(function (n) { var g = n.geometry; if (g && g.userData.far) jobs.push(gl.parser.getDependency('accessor', g.userData.far).then(function (a) { g.userData.fi = a; })); }); return Promise.all(jobs).then(function () { return gl; });
    }
    function person(gl, lk, hg, o) {
      var root = clone(gl.scene), B = {}, meshes = [], cv = D.createElement('canvas'), tex, solid, clear, P = { root: root, B: B, lk: lk }, acts = {}, mx = new T.AnimationMixer(root), cur = '', rest = {}, eye, eyeM, _m = new T.Matrix4(), _e = new T.Euler(), extras = [], hm = null, hgOwn = null, wt = { arm: { L: 0, R: 0 }, leg: 0, sit: 0 };
      paint(cv, pic.sheet, lk, o.size); tex = new T.CanvasTexture(cv); tex.flipY = false; tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.encoding = T.sRGBEncoding; tex.anisotropy = pic.aniso || 1;
      solid = new T.MeshStandardMaterial({ map: tex, roughness: 0.78, metalness: 0, envMapIntensity: 0.5, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.09 }); clear = new T.MeshStandardMaterial({ map: tex, roughness: 0.5, metalness: 0, transparent: true, depthWrite: false, envMapIntensity: 0.3, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.12 });
      root.traverse(function (n) {
        if (n.isBone) { B[n.name] = n; rest[n.name] = n.position.clone(); }
        if (n.isSkinnedMesh) { var c = n.material.name === 'clear'; n.frustumCulled = false; n.material = c ? clear : solid; n.castShadow = !c; n.renderOrder = c ? 1 : 0; n.userData.voMerged = 1; n.userData.g0 = n.geometry; meshes.push(n); if (c) eyeM = n; }
      });
      /* the bones have axes of their own; an anchor stands upright at the joint, as the person was modelled */
      function bindOf(n) { var s = meshes[0].skeleton; return s.boneInverses[s.bones.indexOf(B[n])]; }
      function anchor(n) { var g = new T.Group(), i = bindOf(n), at = new V().setFromMatrixPosition(_m.copy(i).invert()); g.matrixAutoUpdate = false; g.matrix.copy(i).multiply(_m.makeTranslation(at.x, at.y, at.z)); B[n].add(g); g.userData.at = at; return g; }
      function stand(n) { return new Q().setFromRotationMatrix(_m.copy(bindOf(n)).invert()); }
      var hd = anchor('Head'), sp = anchor('Spine2'), up = { Left: stand('LeftFoot'), Right: stand('RightFoot') }; eye = eyeAt(eyeM);
      P.rest = rest; gl.animations.forEach(function (a) { acts[a.name] = mx.clipAction(a); });
      function eyeAt(m) { var g = m.userData.g0; if (g.userData.eye) return g.userData.eye; var u = g.attributes.uv, p = g.attributes.position, q = CELL.iris, s = new V(), n = 0, i; for (i = 0; i < u.count; i++) if (u.getX(i) * 1024 > q[0] && u.getX(i) * 1024 < q[0] + q[2] && u.getY(i) * 1024 > q[1] && p.getX(i) > 0) { s.add(_a.fromBufferAttribute(p, i)); n++; } s.divideScalar(n || 1).sub(hd.userData.at); return (g.userData.eye = s.clone()); }
      function mark(cell, x0, y0, x1, y1, from) { /* the box round all corners whose picture lies here (0..1 of the cell), seen from an anchor */
        var b = new T.Box3(), q = CELL[cell]; b.makeEmpty(); meshes.forEach(function (m) { if (m.material !== solid) return; var u = m.geometry.attributes.uv, p = m.geometry.attributes.position, i, x, y; for (i = 0; i < u.count; i++) { x = (u.getX(i) * 1024 - q[0]) / q[2]; y = (u.getY(i) * 1024 - q[1]) / q[3]; if (x >= x0 && x <= x1 && y >= y0 && y <= y1) b.expandByPoint(_a.fromBufferAttribute(p, i)); } }); b.min.sub(from.userData.at); b.max.sub(from.userData.at); return b;
      }
      function size() { /* where the ears, the mouth, the crown and the collar are; the same for everybody with this body */
        var k = gl.userData.size; if (k) return k; var e = mark('face', 0, 0, 0.23, 0.17, hd), e2 = mark('face', 0.77, 0, 1, 0.17, hd), m = mark('face', 0.46, 0.73, 0.54, 0.79, hd), h = mark('hands', 0.26, 0.4, 0.74, 1, hd), n = mark('tops', 0.345, 0.2, 0.655, 0.35, sp), ear = e.max.x > 0.02 ? e : e2, fr = []; meshes.forEach(function (x) { if (x.material !== solid) return; var p = x.geometry.attributes.position, i; for (i = 0; i < p.count; i++) if (Math.abs(p.getX(i)) < 0.16) fr.push([p.getY(i) - sp.userData.at.y, p.getZ(i) - sp.userData.at.z, p.getX(i)]); });
        return (gl.userData.size = { ear: ear.getCenter(new V()), earX: ear.max.x, mouth: new V(0, (m.min.y + m.max.y) / 2, m.max.z), top: h.max.y, neck: n, eye: eye, front: function (y, x) { x = x || 0; for (var z = -9, i = 0; i < fr.length; i++) if (Math.abs(fr[i][0] - y) < 0.03 && Math.abs(fr[i][2] - x) < 0.03 && fr[i][1] > z) z = fr[i][1]; return z > -9 ? z : 0.05; } });
      }
      function morphs() { var e = EYES[lk.eye] || EYES.cool, f = cloth(lk); P.lid = e.m.Close || 0; meshes.forEach(function (m) { MORPH.forEach(function (k, i) { m.morphTargetInfluences[i] = k === 'Sleeve' ? (f.long ? 1 : 0) : (e.m[k] || 0); }); }); }
      function dress() { /* what is not part of the body: hair, hat, glasses, card */
        extras.forEach(function (x) { x.parent && x.parent.remove(x); x.traverse(function (n) { if (n.geometry && !n.geometry.userData.keep) n.geometry.dispose(); if (n.material && n.material !== solid && !(n.material.userData || {}).keep && !hairM[n.userData.hc]) n.material.dispose(); }); }); extras = [];
        if (hm) { hd.remove(hm); hairFree(hm.userData.hc); hm = null; } if (hgOwn) { hgDrop(); }
        var H = null; if (o.hat) H = o.hat(lk, size(), P.hg); if (H) { hd.add(H.g); extras.push(H.g); } var wr = o.wear && o.wear(lk, size()); if (wr) { sp.add(wr); extras.push(wr); }
        if (P.hg && !(H && H.bald)) { var gm = P.hg; if (H && H.press) gm = hgOwn = press(P.hg, H.press); hm = new T.Mesh(gm, hair(lk.hairCol)); hm.userData.hc = lk.hairCol; hm.userData.g0 = gm; hm.castShadow = true; if (gm === P.hg) hm.scale.setScalar(gm.userData.k); hd.add(hm); hairLod(); }
        if (lk.glasses && lk.glasses !== 'none' && !(H && H.bald && lk.glasses === 'sun')) { var gs = glasses(lk.glasses, eye); hd.add(gs); extras.push(gs); }
        if (lk.badge) { var z = P.chest || (P.chest = chestZ()), cg = setUv(new T.PlaneGeometry(0.062, 0.068), 'card', 0, 0, 1, 1), cm = new T.Mesh(cg, solid); cm.position.set(0, z.y, z.z); cm.rotation.x = z.t; cm.castShadow = false; sp.add(cm); extras.push(cm); }
      }
      function chestZ() { /* where the card lies: on the front of the shirt */
        var m = meshes.filter(function (x) { return x.material === solid; })[0], p = m.geometry.attributes.position, y0 = sp.userData.at, Y = y0.y - 0.055, hi = -9, lo = -9, k; for (k = 0; k < p.count; k++) { if (Math.abs(p.getX(k)) > 0.05) continue; var y = p.getY(k), zz = p.getZ(k); if (Math.abs(y - Y - 0.03) < 0.03 && zz > hi) hi = zz; if (Math.abs(y - Y + 0.03) < 0.03 && zz > lo) lo = zz; } return { y: Y - y0.y, z: Math.max(hi, lo) - y0.z + 0.007, t: Math.atan2(hi - lo, 0.06) * -1 };
      }
      function hgDrop() { if (hgOwn.userData.fg) hgOwn.userData.fg.dispose(); hgOwn.dispose(); hgOwn = null; }
      function hairLod() { if (hm) hm.geometry = P.far ? farOf(hm.userData.g0) : hm.userData.g0; }
      P.lod = function (far) { P.far = far; meshes.forEach(function (m) { m.geometry = far ? farOf(m.userData.g0) : m.userData.g0; }); hairLod(); };
      function footY(S) { var b = B[S + 'Foot'], v = _a.set(0, 0, 0); for (; b && b !== root; b = b.parent) v.multiply(b.scale).applyQuaternion(b.quaternion).add(b.position); return v.applyQuaternion(root.quaternion).y; }
      P.hg = hg; morphs(); dress();
      P.redress = function (n, g2, size) { lk = P.lk = n; if (g2 !== undefined) P.hg = g2; if (size && size !== cv.width) { tex.dispose(); } paint(cv, pic.sheet, lk, size || cv.width); tex.needsUpdate = true; morphs(); dress(); };
      P.play = function (n, k) { if (cur === n || !acts[n]) return; var a = acts[n], b = acts[cur]; a.enabled = true; a.setEffectiveTimeScale(1).setEffectiveWeight(1); if (n === 'thumb') { a.reset(); a.setLoop(T.LoopOnce); a.clampWhenFinished = true; } a.play(); if (!k && /wave|talk|thumb/.test(n)) a.time = a.getClip().duration * 0.5; if (b && k > 0) { a.time = n === 'thumb' ? 0 : a.time; b.crossFadeTo(a, k, false); } else if (b) b.stop(); cur = n; };
      P.speed = function (k) { if (acts[cur]) acts[cur].setEffectiveTimeScale(k); };
      function qRoot(b, out) { out.copy(b.quaternion); for (var p = b.parent; p && p !== root; p = p.parent) out.premultiply(p.quaternion); return out; }
      function aim(b, child, x, y, z, k) { /* turns a bone so that its child lies in this direction, seen from the person */
        var p = qRoot(b.parent, _q); _a.copy(rest[child]).normalize().applyQuaternion(b.quaternion).applyQuaternion(p); _b.set(x, y, z).normalize(); _r.setFromUnitVectors(_a, _b); if (k < 1) _r.slerpQuaternions(I, _r, k); b.quaternion.premultiply(p).premultiply(_r).premultiply(_s.copy(p).invert());
      }
      function level(b, to, k) { var p = qRoot(b.parent, _q); _s.copy(p).invert().multiply(to); b.quaternion.slerp(_s, k); }
      var jy = function (n) { return new V().setFromMatrixPosition(_m.copy(bindOf(n)).invert()).y; }; P.hip = jy('LeftUpLeg'); P.knee = jy('LeftLeg'); P.head = jy('Head'); P.hipUp = P.hip - jy('Hips'); P.sole = jy('LeftFoot');
      /* f: { dt, arm: { L: [upper dir, fore dir] or null, R }, leg: { L: [thigh, shin], R } or null, hip: height of the hip joint or null, drop, yaw, pitch, shut, calm (no motion) }
         L is the side of +x here (their own left hand) */
      P.step = function (f) {
        var s = f.calm || !P.on ? 1 : Math.min(1, f.dt * 9), h = B.Hips; P.on = true; /* somebody new starts in the right pose */
        if (P.pure) { P.pure.forEach(function (b) { b[0].quaternion.copy(b[1]); }); h.position.copy(P.h0); } /* the mixer writes a bone only when its own value changes: first take back what the last picture added, or it adds up and the person floats */
        mx.update(f.calm ? 0 : f.dt); if (!P.pure) { P.pure = Object.keys(B).map(function (n) { return [B[n], new Q()]; }); P.h0 = new V(); } P.pure.forEach(function (b) { b[1].copy(b[0].quaternion); }); P.h0.copy(h.position);
        wt.lean = (wt.lean || 0) + ((f.lean || 0) - (wt.lean || 0)) * (f.crouch ? 1 : s); if (Math.abs(wt.lean) > 0.004) { var ps = qRoot(B.Spine.parent, new Q()), rl = new Q().setFromAxisAngle(new V(1, 0, 0), wt.lean); B.Spine.quaternion.premultiply(ps).premultiply(rl).premultiply(ps.invert()); }
        ['L', 'R'].forEach(function (k) {
          var S = k === 'L' ? 'Left' : 'Right', d = f.arm && f.arm[k], w = wt.arm[k] += ((d ? 1 : 0) - wt.arm[k]) * s; if (d) P['a' + k] = d; d = P['a' + k]; if (!d || w < 0.02) return; if (w > 0.98) w = 1;
          aim(B[S + 'Arm'], S + 'ForeArm', d[0].x, d[0].y, d[0].z, w); aim(B[S + 'ForeArm'], S + 'Hand', d[1].x, d[1].y, d[1].z, w); B[S + 'Hand'].quaternion.slerp(I, w * 0.8);
          var g = f.grip && f.grip[k]; if (g) { var X = g.N.clone().multiplyScalar(k === 'L' ? 1 : -1); level(B[S + 'Hand'], new Q().setFromRotationMatrix(new T.Matrix4().makeBasis(X, g.F, X.clone().cross(g.F))), w); } /* v318: the palm lies against what the hand holds */
        });
        wt.press = (wt.press || 0) + ((f.press ? 1 : 0) - (wt.press || 0)) * s; if (f.press) P.pr = f.press; if (P.pr && wt.press > 0.02) { root.updateWorldMatrix(true, true); ['L', 'R'].forEach(function (k) {
          var S = k === 'L' ? 'Left' : 'Right', z = k === 'L' ? 1 : -1, pr = P.pr, fa = B[S + 'ForeArm'], hd = B[S + 'Hand'], e0 = root.worldToLocal(fa.getWorldPosition(new V())), w0 = root.worldToLocal(hd.getWorldPosition(new V())).sub(e0), L0 = w0.length(), dx = Math.max(-L0 * 0.95, Math.min(L0 * 0.95, z * pr[0] - e0.x)), m = Math.sqrt((L0 * L0 - dx * dx) / Math.max(1e-6, w0.y * w0.y + w0.z * w0.z));
          aim(fa, S + 'Hand', dx, w0.y * m, w0.z * m, wt.press); fa.updateWorldMatrix(true, true);
          var F = new V(0, pr[1], pr[2]).normalize(), M = new T.Matrix4().makeBasis(new V(-1, 0, 0), F, new V(0, F.z, -F.y)); level(hd, new Q().setFromRotationMatrix(M), wt.press);
        }); }
        if (f.grip) ['L', 'R'].forEach(function (k) { if (!f.grip[k]) return; var z = k === 'L' ? -1 : 1; FING.forEach(function (n, i) { var b = B[(k === 'L' ? 'Left' : 'Right') + 'Hand' + n]; if (b) b.quaternion.setFromAxisAngle(_b.set(0, 0, 1), z * f.grip[k].c[i % 2]); if (i % 2 && (b = B[(k === 'L' ? 'Left' : 'Right') + 'Hand' + n.replace('2', '3')])) b.quaternion.setFromAxisAngle(_b, z * f.grip[k].c[1] * 0.6); }); if (f.grip[k].flat && (z = B[(k === 'L' ? 'Left' : 'Right') + 'HandThumb1'])) z.quaternion.premultiply(_r.setFromAxisAngle(_b.set(0, 0, 1), k === 'L' ? 0.4 : -0.4)); });
        wt.leg += ((f.leg ? 1 : 0) - wt.leg) * (f.crouch ? Math.min(1, s * 3) : s); if (f.leg) P.lg = f.leg; if (P.lg && wt.leg > 0.02) { var lw = wt.leg > 0.98 ? 1 : wt.leg; [['L', 'Left'], ['R', 'Right']].forEach(function (k) { var d = P.lg[k[0]], S = k[1]; aim(B[S + 'UpLeg'], S + 'Leg', d[0].x, d[0].y, d[0].z, lw); aim(B[S + 'Leg'], S + 'Foot', d[1].x, d[1].y, d[1].z, lw); level(B[S + 'Foot'], up[S], lw); }); if (f.crouch) P.cz = -((P.lg.L[0].z + P.lg.R[0].z) * (P.hip - P.knee) + (P.lg.L[1].z + P.lg.R[1].z) * (P.knee - P.sole)) / 2; if (P.cz) h.position.z += (P.cz *= f.crouch ? 1 : 1 - s) * lw; }
        wt.sit += ((f.hip != null ? 1 : 0) - wt.sit) * s; if (f.hip != null) P.hp = f.hip; if (wt.sit > 0.02) { h.position.y += (P.hp - P.hipUp - h.position.y) * wt.sit; h.position.x *= 1 - wt.sit; h.position.z *= 1 - wt.sit; } if (f.drop) h.position.y -= f.drop;
        if (f.floor != null && (wt.sit > 0.02 || wt.leg > 0.02)) { var sink = f.floor + P.sole - Math.min(footY('Left'), footY('Right')); if (sink > 0) h.position.y += sink; } /* while somebody sits down or gets up the legs bend and the body moves at their own speed */
        if (f.yaw || f.pitch) { _r.setFromEuler(_e.set(f.pitch || 0, (f.yaw || 0) * 0.6, 0)); B.Head.quaternion.multiply(_r); _r.setFromEuler(_e.set(0, (f.yaw || 0) * 0.4, 0)); B.Neck.quaternion.multiply(_r); }
        var c = f.shut ? 1 : P.lid; if (P.shut !== c) { P.shut = c; meshes.forEach(function (m) { m.morphTargetInfluences[0] = c; }); }
      };
      P.hand = function (k, out) { return B[k === 'L' ? 'LeftHandMiddle1' : 'RightHandMiddle1'].getWorldPosition(out); };
      P.free = function () { mx.stopAllAction(); mx.uncacheRoot(root); if (hm) hairFree(hm.userData.hc); if (hgOwn) hgDrop(); P.hg = null; hm = null; hgOwn = null; extras.forEach(function (x) { x.traverse(function (n) { if (n.geometry) n.geometry.dispose(); if (n.material && !(n.material.userData || {}).keep) n.material.dispose(); }); }); tex.dispose(); solid.dispose(); clear.dispose(); meshes.forEach(function (m) { m.skeleton.dispose(); }); if (root.parent) root.parent.remove(root); cv.width = cv.height = 1; };
      P.eye = eye; P.play('idle', 0); return P;
    }
    function hairShape(gl) { var g = null, k = 1; gl.scene.traverse(function (n) { if (n.isMesh) { g = n.geometry; k = n.scale.x * (n.parent && n.parent.scale ? n.parent.scale.x : 1); n.material.dispose(); } }); g.userData.k = k; g.userData.keep = 1; return g; }
    return { person: person, lodReady: lodReady, farOf: farOf, hairShape: hairShape, paint: paint, chip: chip, cloth: cloth, free: function () { Object.keys(hairM).forEach(function (k) { hairM[k].dispose(); }); hairM = {}; pic.hair.dispose(); } };
  };
  window.QEPeople3D.chip = chip; window.QEPeople3D.EYES = Object.keys(EYES);
})();
