/* voffice-abs-v313: how the ABS works, on the show car of the Virtual Office. Loaded by voffice-v313 when the car is opened for the first time.
   A picture of a cut-open car with the signals drawn over it: wheel speed (blue) -> ECU -> motor (purple) -> brakes (orange).
   v310: it opens with six slow steps; one part at a time stands in the light, with its name, its job and where the signal goes next. The car can also be seen in 3D and turned.
   v313: everything stands on one screen: picture with its view buttons, the words beside it, the play buttons below.
   All numbers are made up for teaching. Nothing is read from or written to the cloud.
   QEVOAbs.mount(box, { img: address of the picture, motion: function -> true when things may move,
     car: function(canvas) -> { draw(part, seconds, turn), stop() }, the show car in 3D (optional) }) */
(function () {
  'use strict';
  if (window.QEVOAbs) return;
  var D = document, NS = 'http://www.w3.org/2000/svg', C = '#00C8FF', P = '#C084FC', O = '#FF5500';
  var PULSE = 1.4; /* brake on-off per second: a real ABS is faster, but more than 3 flashes a second can harm people who are sensitive to light */
  var INFO = {
    all: ['Corolla Cross Hybrid · ABS 4 ล้อ', 'แตะจุด 1–4 บนรถ หรือกด “🚨 เบรกฉุกเฉิน ABS” ดูไฟวิ่ง 3 จังหวะ'],
    wire: ['1) ล้อหน้า: Wire-Type Sensor (FL/FR)', 'หัวเซนเซอร์ยึดคอม้าล้อหน้า + สายไฟยืดหยุ่นและ Clamp สีเหลือง ทนการเลี้ยว ส่งรอบล้อเข้า ABS ECU'],
    direct: ['2) ล้อหลัง: Direct-Type Sensor (RL/RR)', 'ตัวเซนเซอร์ทรงสั้นมีปลั๊กในตัว เสียบตรงดุมล้อหลัง (ไม่มีหางสายยาว) ส่งสัญญาณใต้ท้องรถ → ABS ECU'],
    ecu: ['3) ABS ECU (กล่องดำห้องเครื่อง)', 'คำนวณเทียบความเร็วรอบทั้ง 4 ล้อ หากพบล้อเริ่มล็อกตอนเบรกฉุกเฉิน จะสั่งงานสีม่วงไปที่ ABS Motor'],
    motor: ['4) ABS Motor & Modulator (กล่องเงินข้าง ECU)', 'รับคำสั่งแล้วปั๊มแรงดันน้ำมันเบรกจับ–ปล่อยถี่ๆ ส่งตามท่อสีส้มไปยังคาลิปเปอร์ทั้ง 4 ล้อ']
  };
  /* [short name, title, what it does, where it goes next, parts in the light [x, y, rx, ry, name, name dx, dy], blue ways, other signal, part of the 3D car] */
  var STEP_S = 8, STEPS = [
    ['เซนเซอร์หน้า', 'เซนเซอร์ล้อหน้า แบบ Wire (FL / FR)', 'นับรอบล้อหน้าตลอดเวลาที่รถวิ่ง ล้อหมุนเร็วเท่าไร สัญญาณก็ถี่เท่านั้น', 'ส่งความเร็วรอบล้อหน้าไปที่กล่อง ABS ECU (เส้นฟ้า)', [[278, 316, 52, 60, 'เซนเซอร์ FL', 62, 34], [92, 276, 24, 24, 'เซนเซอร์ FR', 0, 44]], [0, 1], '', 'wire'],
    ['เซนเซอร์หลัง', 'เซนเซอร์ล้อหลัง แบบ Direct (RL / RR)', 'ทำหน้าที่เดียวกับล้อหน้า แต่เสียบตรงที่ดุมล้อ ไม่มีหางสายยาว', 'ส่งความเร็วรอบล้อหลังไปที่กล่อง ABS ECU (เส้นฟ้าใต้ท้องรถ)', [[560, 226, 48, 54, 'เซนเซอร์ RL', -10, 76], [494, 198, 22, 22, 'เซนเซอร์ RR', -14, -30]], [2, 3], '', 'direct'],
    ['ล้อเริ่มล็อก', 'เบรกแรง! ล้อหน้าซ้าย (FL) เริ่มล็อก', 'ล้อ FL หมุนช้ากว่ารถมาก ถ้าปล่อยไว้ล้อจะหยุดหมุน รถจะไถลและเลี้ยวไม่ได้', 'เซนเซอร์ FL บอก ECU ทันทีว่าล้อนี้ช้าผิดปกติ', [[296, 332, 56, 68, 'ล้อ FL หมุนช้าลง', 76, 40]], [0], '', 'wire'],
    ['ECU ตัดสินใจ', 'กล่อง ABS ECU คือ “สมอง”', 'เทียบความเร็วทั้ง 4 ล้อ พบว่า FL ช้ากว่าล้ออื่น จึงตัดสินใจว่าต้องคลายเบรกล้อนี้', 'ส่งคำสั่งไปที่ ABS Motor (เส้นม่วง)', [[164, 206, 34, 24, 'ABS ECU', -34, -36]], [], 'purple', 'ecu'],
    ['Motor ปั๊ม', 'ABS Motor คือ “กล้ามเนื้อ”', 'เปิด–ปิดวาล์วและปั๊มน้ำมันเบรก ให้แรงดันลดแล้วเพิ่มสลับกัน (จับ–ปล่อย)', 'ส่งแรงดันน้ำมันไปที่เบรกทั้ง 4 ล้อ (เส้นส้ม)', [[208, 220, 32, 26, 'ABS Motor', 44, -30]], [], 'orange', 'motor'],
    ['จับ–ปล่อย', 'เบรกทั้ง 4 ล้อ จับ–ปล่อยเป็นจังหวะ', 'ล้อไม่ล็อก จึงยังเกาะถนน รถช้าลงเรื่อยๆ และคนขับยังหมุนพวงมาลัยหลบได้', 'เซนเซอร์อ่านรอบล้อใหม่ แล้ววนซ้ำจนรถหยุด', [[276, 326, 44, 54, 'เบรก FL', 64, 40], [92, 276, 24, 24, 'เบรก FR', 0, 44], [564, 222, 42, 50, 'เบรก RL', -10, 72], [494, 198, 20, 20, 'เบรก RR', -14, -28]], [], 'orange', 'brake']
  ];
  /* v313: what the narrator says: the six steps, then normal driving and the emergency brake */
  var NARR = ['ขั้นที่หนึ่ง เซนเซอร์ล้อหน้า ทำหน้าที่นับรอบล้อตลอดเวลาที่รถวิ่ง แล้วส่งความเร็วของล้อไปที่กล่องควบคุมเอบีเอสครับ',
    'ขั้นที่สอง เซนเซอร์ล้อหลัง ทำหน้าที่เดียวกับล้อหน้า แต่เสียบตรงที่ดุมล้อ ไม่มีหางสายยาว แล้วส่งสัญญาณผ่านใต้ท้องรถไปที่กล่องควบคุมครับ',
    'ขั้นที่สาม เมื่อเบรกแรง ล้อหน้าซ้ายเริ่มหมุนช้ากว่ารถ ถ้าปล่อยไว้ล้อจะล็อก รถจะไถล และเลี้ยวไม่ได้ครับ',
    'ขั้นที่สี่ กล่องควบคุมคือสมอง มันเทียบความเร็วของทั้งสี่ล้อ พบว่าล้อหน้าซ้ายช้าผิดปกติ จึงสั่งให้คลายเบรกล้อนี้ครับ',
    'ขั้นที่ห้า มอเตอร์เอบีเอสคือกล้ามเนื้อ มันเปิดปิดวาล์วและปั๊มน้ำมันเบรก ให้แรงดันลดแล้วเพิ่มสลับกันครับ',
    'ขั้นที่หก เบรกจึงจับและปล่อยเป็นจังหวะ ล้อไม่ล็อก รถช้าลงเรื่อยๆ และคนขับยังหมุนพวงมาลัยหลบได้ครับ',
    'ตอนขับปกติ เซนเซอร์ทั้งสี่ล้อส่งความเร็วไปที่กล่องควบคุมตลอดเวลา แต่มอเตอร์เอบีเอสยังไม่ทำงานครับ',
    'เบรกฉุกเฉิน! ล้อเริ่มล็อก กล่องควบคุมจึงสั่งมอเตอร์ให้จับและปล่อยเบรกซ้ำๆ จนรถช้าลงอย่างปลอดภัยครับ'];
  var VIEW = { all: [0, 0, 640, 404], wire: [145, 195, 250, 175], direct: [425, 130, 215, 150], ecu: [85, 145, 220, 140] };
  var WHEELS = [['FL', 'wire', 'Wire'], ['FR', 'wire', 'Wire'], ['RL', 'direct', 'Direct'], ['RR', 'direct', 'Direct']];
  var SPOTS = [['wire', 274, 304, C], ['direct', 546, 224, '#2dd4bf'], ['ecu', 164, 206, P], ['motor', 206, 218, O]];
  var BLUE = [['M274 304C274 282 266 266 240 244L168 212', 1], ['M90 276Q126 236 162 208', 0], ['M546 224L512 216L422 250L350 264L262 252L170 214', 1], ['M494 198L415 222L332 238L248 232L170 210', 0]];
  var ORANGE = [['M204 218L242 248L268 292L272 330', 1], ['M204 218Q148 246 92 276', 0], ['M204 218L275 262L365 278L465 246L562 218', 1], ['M204 218L292 244L396 236L494 200', 0]];

  function lines(list, w) { return list.map(function (p) { return '<path d="' + p[0] + '" stroke-width="' + (p[1] ? w : 2.4) + '"' + (p[1] ? '' : ' stroke-dasharray="4 4" opacity=".8"') + '/>'; }).join(''); }
  function html(img) {
    var glow = function (x, y, a, b, c, o) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + c + '" opacity="' + o + '"/>'; };
    return '<div class="va-steps" role="group" aria-label="6 ขั้นการทำงานของ ABS">' + STEPS.map(function (s, i) { return '<button type="button" data-va-step="' + i + '"><b>' + (i + 1) + '</b><span>' + s[0] + '</span></button>'; }).join('') + '</div>' +
      '<div class="va-pic"><div class="va-views" role="group" aria-label="มุมมอง"><div class="va-pill"><b class="va-spd">80 km/h</b><span class="va-st" role="status">ปกติ</span></div>' +
      [['all', 'ภาพรวม'], ['wire', '🔵 หน้า Wire'], ['direct', '🩵 หลัง Direct'], ['ecu', '⚡ ECU+Motor']].map(function (z) { return '<button type="button" data-va-zoom="' + z[0] + '">' + z[1] + '</button>'; }).join('') +
      '<button type="button" class="va-3d" data-va-3d data-qe84-role-skip="1" aria-pressed="false">🔄 หมุน 3 มิติ</button></div><div class="va-shot">' +
      '<svg viewBox="0 0 640 404" role="group" aria-label="ภาพผ่ารถ Corolla Cross Hybrid แสดงระบบ ABS">' +
      '<defs><filter id="vaGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="vaSoft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter></defs>' +
      '<image href="' + img + '" x="0" y="0" width="640" height="404" preserveAspectRatio="xMidYMid slice"/>' +
      '<mask id="vaHole" maskUnits="userSpaceOnUse" x="-640" y="-404" width="1920" height="1212"><rect x="-640" y="-404" width="1920" height="1212" fill="#fff"/><g class="va-holes" fill="#000" filter="url(#vaSoft)"></g></mask><rect class="va-veil" x="-640" y="-404" width="1920" height="1212" fill="#0b1220" opacity="0" mask="url(#vaHole)"/>' +
      '<g opacity=".55" fill="none" stroke-width="2"><g transform="translate(300 335) rotate(-14)"><ellipse class="va-spin" rx="30" ry="44" stroke="#38bdf8" stroke-dasharray="12 18"/></g><g transform="translate(585 232) rotate(-14)"><ellipse class="va-spin" rx="23" ry="35" stroke="#2dd4bf" stroke-dasharray="10 16"/></g></g>' +
      '<g opacity=".72" fill="none" stroke-width="1.6" stroke-dasharray="3 3"><circle cx="90" cy="276" r="10" stroke="' + C + '"/><circle cx="494" cy="198" r="9" stroke="#2dd4bf"/></g>' +
      '<g class="va-l1" fill="none" stroke="' + C + '" stroke-linecap="round" stroke-linejoin="round" opacity=".82">' + lines(BLUE, 3) + '</g>' +
      '<g fill="#facc15" stroke="#854d0e"><rect x="269" y="282" width="8" height="6" rx="1.5"/><rect x="256" y="261" width="8" height="6" rx="1.5"/></g>' +
      '<g class="va-l2" fill="none" stroke="' + P + '" stroke-linecap="round"><path d="M176 210L200 217" stroke-width="5"/></g>' +
      '<g class="va-l3" fill="none" stroke="' + O + '" stroke-linecap="round" stroke-linejoin="round">' + lines(ORANGE, 3.2) + '</g>' +
      '<g class="va-g2" filter="url(#vaGlow)">' + glow(164, 206, 22, 14, P, 0.48) + '</g>' +
      '<g class="va-g3" filter="url(#vaGlow)">' + glow(272, 330, 14, 20, O, 0.6) + glow(564, 218, 11, 16, O, 0.6) + glow(90, 276, 10, 10, O, 0.5) + glow(494, 198, 9, 9, O, 0.5) + glow(204, 220, 18, 16, O, 0.5) + '</g>' +
      '<g class="va-beads"></g><g class="va-call"></g>' +
      SPOTS.map(function (s, i) { return '<g class="va-spot" data-va-pick="' + s[0] + '" role="button" tabindex="0" aria-label="' + INFO[s[0]][0] + '" transform="translate(' + s[1] + ' ' + s[2] + ')"><circle r="21" fill="transparent"/><circle class="va-ring" r="7" fill="none" stroke="' + s[3] + '" stroke-width="2"/><circle class="va-dot" r="8.5" fill="#0E2A54" stroke="' + s[3] + '" stroke-width="2.2"/><text y="4" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">' + (i + 1) + '</text></g>'; }).join('') +
      '</svg><canvas class="va-cv" width="640" height="404" hidden role="img" aria-label="โมเดลรถ 3 มิติ ลากเพื่อหมุน"></canvas><div class="va-time" aria-hidden="true"><i></i></div></div></div>' +
      '<div class="va-bar"><button type="button" class="va-go" data-qe84-role-skip="1" data-va-run="learn">▶ เล่นทีละขั้น</button><button type="button" data-va-nav="-1">◀ ก่อนหน้า</button><button type="button" data-va-nav="1">ถัดไป ▶</button><i class="va-sep"></i><button type="button" data-va-run="drive">▶ ขับปกติ</button><button type="button" class="va-red" data-va-run="abs">🚨 เบรกฉุกเฉิน ABS</button><span class="va-snd" role="group" aria-label="เสียงบรรยาย"><button type="button" class="va-talk" data-va-talk aria-pressed="false" data-qe84-role-skip="1"></button><button type="button" data-va-vol="-1" aria-label="ลดเสียงบรรยาย">−</button><output>50%</output><button type="button" data-va-vol="1" aria-label="เพิ่มเสียงบรรยาย">+</button></span></div>' +
      '<div class="va-side"><p class="va-tip" aria-live="polite"><b></b><span></span><em class="va-to"></em></p>' +
      '<div class="va-tele">' + WHEELS.map(function (w) { return '<button type="button" data-va-pick="' + w[1] + '"><span><b>' + w[0] + '</b> <i class="va-' + w[1] + '">' + w[2] + '</i><em>80</em></span><u><s></s></u></button>'; }).join('') + '</div>' +
      '<div class="va-leg"><span><i style="background:' + C + '"></i>1. รอบล้อ → ECU</span><span><i style="background:' + P + '"></i>2. ECU → Motor</span><span><i style="background:' + O + '"></i>3. Motor → เบรก 4 ล้อ</span></div>' +
      '<p class="va-note">ค่าจำลองเพื่อการสอน ไม่ใช่สเปกจริง และแสดงจังหวะจับ–ปล่อยช้ากว่าของจริง</p></div>';
  }

  function mount(box, opt) {
    var root = D.createElement('div'); root.className = 'vo-abs'; root.innerHTML = html(opt.img); box.textContent = ''; box.appendChild(root);
    var one = function (s) { return root.querySelector(s); }, all = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
    var svg = one('svg'), spins = all('.va-spin'), l1 = one('.va-l1'), l2 = one('.va-l2'), l3 = one('.va-l3'), g2 = one('.va-g2'), g3 = one('.va-g3'), spdEl = one('.va-spd'), stEl = one('.va-st');
    var nums = all('.va-tele em'), bars = all('.va-tele s'), tipB = one('.va-tip b'), tipS = one('.va-tip span'), tipT = one('.va-to'), holes = one('.va-holes'), veil = one('.va-veil'), call = one('.va-call'), timeEl = one('.va-time i'), goBtn = one('.va-go'), cv3 = one('.va-cv'), btn3 = one('[data-va-3d]'), view3 = null, turn = 0, at3 = 0, absBtn = one('[data-va-run="abs"]');
    var mode = 'learn', step = 0, stepT = 0, playing = true, lit = -2, veilK = 0, absT = 0, dash = 0, last = 0, raf = 0, zoom = 'all', vb = VIEW.all.slice(), still = null, alive = true;
    var talk = opt.talk || null, sndBox = one('.va-snd'), said = -1; /* talk: { can, on, set, busy, vol, stop, say } */
    function talkUi() { sndBox.style.display = talk && talk.can() ? '' : 'none'; if (!talk) return; var on = talk.on(), b = one('.va-talk'); b.setAttribute('aria-pressed', String(on)); put(b, on ? '🔊 เสียงบรรยาย' : '🔇 เสียงบรรยาย'); put(one('.va-snd output'), talk.vol(0) + '%'); }
    function tell(i) { said = i; if (talk && talk.can()) talk.say(i, NARR[i]); }
    function shush() { if (talk) talk.stop(); }
    function tip(a) { tipB.textContent = a[0]; tipS.textContent = a[1]; tipT.textContent = a[2] || ''; }
    function put(el, t) { if (el.textContent !== t) el.textContent = t; }
    function beads(sel, n, color, r) {
      var out = []; all(sel + ' path').forEach(function (path) {
        var len = path.getTotalLength(), i, c; for (i = 0; i < n; i++) { c = D.createElementNS(NS, 'circle'); c.setAttribute('r', r); c.setAttribute('fill', color); c.setAttribute('filter', 'url(#vaGlow)'); one('.va-beads').appendChild(c); out.push({ el: c, path: path, len: len, t: (i + 0.5) / n }); }
      }); return out;
    }
    var bb = beads('.va-l1', 3, '#bae6fd', 4.2), bp = beads('.va-l2', 2, '#f5d0fe', 4.8), bo = beads('.va-l3', 3, '#fed7aa', 4.4);
    function run(list, d, on) { /* on: true, false or a list of the ways that carry a signal now */
      list.forEach(function (b, n) { var o = Array.isArray(on) ? on.indexOf(Math.floor(n / 3)) >= 0 : on; b.el.style.display = o ? '' : 'none'; if (!o) return; b.t = (b.t + d) % 1; var p = b.path.getPointAtLength(b.t * b.len); b.el.setAttribute('cx', p.x.toFixed(1)); b.el.setAttribute('cy', p.y.toFixed(1)); });
    }
    function setZoom(z) {
      zoom = VIEW[z] ? z : 'all'; all('[data-va-zoom]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-va-zoom') === zoom)); });
    }
    function marks() {
      all('[data-va-run]').forEach(function (b) { var k = b.getAttribute('data-va-run'); if (k !== 'learn') b.setAttribute('aria-pressed', String(k === mode)); });
      all('[data-va-step]').forEach(function (b, i) { var on = mode === 'learn' && i === step; b.classList.toggle('done', mode === 'learn' && i < step); if (on) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      goBtn.hidden = !!still; put(goBtn, mode === 'learn' && playing ? '⏸ หยุดไว้ก่อน' : mode === 'learn' && step === STEPS.length - 1 && stepT >= STEP_S ? '↻ เล่นใหม่' : '▶ เล่นทีละขั้น');
    }
    function light(n) { /* everything goes darker except the parts of this step; their names stand beside them */
      if (n === lit) return; lit = n; holes.textContent = ''; call.textContent = ''; if (n < 0) return;
      STEPS[n][4].forEach(function (h) {
        var e = D.createElementNS(NS, 'ellipse'); e.setAttribute('cx', h[0]); e.setAttribute('cy', h[1]); e.setAttribute('rx', h[2]); e.setAttribute('ry', h[3]); holes.appendChild(e);
        var g = D.createElementNS(NS, 'ellipse'); g.setAttribute('cx', h[0]); g.setAttribute('cy', h[1]); g.setAttribute('rx', h[2]); g.setAttribute('ry', h[3]); g.setAttribute('class', 'va-halo'); call.appendChild(g);
        var t = D.createElementNS(NS, 'text'); t.setAttribute('x', h[0] + h[5]); t.setAttribute('y', h[1] + h[6]); t.setAttribute('text-anchor', 'middle'); t.textContent = h[4]; call.appendChild(t);
      });
    }
    function goStep(n, play) { mode = 'learn'; step = Math.max(0, Math.min(STEPS.length - 1, n)); stepT = 0; playing = !!play && !still; var s = STEPS[step]; tip(['ขั้นที่ ' + (step + 1) + '/6 · ' + s[1], s[2], '➡ ' + s[3]]); setZoom('all'); marks(); tell(step); }
    function label() { var m = opt.motion(); if (m === !still && still !== null) return m; still = !m; root.classList.toggle('va-still', still); if (still) playing = false; marks(); return m; }
    function learn(dt, m) { /* slow on purpose: one signal, one part, one sentence */
      if (playing) { stepT += dt; if (stepT >= STEP_S && !(talk && talk.busy())) { if (step < STEPS.length - 1) goStep(step + 1, true); else { stepT = STEP_S; playing = false; marks(); } } }
      var s = STEPS[step], k = m ? Math.min(1, stepT / STEP_S) : 1, w = m ? 0.5 + 0.5 * Math.sin(last / 1000 * Math.PI * 2 * 0.8) : 1, spd = step < 2 ? 80 : step === 2 ? 80 - 14 * k : step < 5 ? 66 - (step - 3) * 6 - 6 * k : 54 - 44 * k;
      var fl = step < 2 ? 1 : step === 2 ? 1 - 0.62 * k : step === 3 ? 0.38 : step === 4 ? 0.38 + 0.3 * k : 0.94 - 0.2 * w;
      veilK += ((s ? 0.6 : 0) - veilK) * (m ? 1 - Math.exp(-6 * dt) : 1); veil.setAttribute('opacity', veilK.toFixed(2)); light(step);
      Array.prototype.forEach.call(l1.children, function (p, i) { p.style.opacity = s[5].indexOf(i) >= 0 ? 1 : 0.12; }); l1.setAttribute('opacity', 1);
      var pu = s[6] === 'purple', or = s[6] === 'orange'; l2.setAttribute('opacity', pu ? 1 : 0.12); l3.setAttribute('opacity', or ? (0.4 + 0.6 * w).toFixed(2) : 0.12); g2.setAttribute('opacity', pu ? 1 : 0); g3.setAttribute('opacity', step === 5 ? w.toFixed(2) : 0);
      run(bb, m ? dt * 0.22 : 0, s[5]); run(bp, m ? dt * 0.6 : 0, pu); run(bo, m ? dt * 0.25 : 0, or); gauges(spd, function (i) { return i ? 1 : fl; });
      if (step < 2) state('ขับปกติ', '#15803d'); else if (step === 2) state('เบรกแรง ล้อ FL ช้าลง', '#b91c1c'); else state('ABS ทำงาน', '#b91c1c');
      timeEl.style.width = (m ? k * 100 : (step + 1) / 6 * 100).toFixed(1) + '%'; return spd;
    }
    function gauges(spd, slip) { put(spdEl, Math.round(spd) + ' km/h'); nums.forEach(function (n, i) { var v = spd * slip(i); put(n, String(Math.round(v))); bars[i].style.width = Math.max(4, v / 80 * 100).toFixed(0) + '%'; bars[i].style.background = slip(i) < 0.8 ? O : '#00A8E8'; }); }
    /* s2, s3: how strong the purple and orange parts are now */
    function draw(spd, s2, s3, slip, dt, fast) {
      light(-1); veilK += (0 - veilK) * (1 - Math.exp(-6 * (dt || 1))); veil.setAttribute('opacity', veilK.toFixed(2)); Array.prototype.forEach.call(l1.children, function (p) { p.style.opacity = ''; }); l1.setAttribute('opacity', 0.82); timeEl.style.width = '0';
      l2.setAttribute('opacity', s2 ? 0.96 : 0.28); l3.setAttribute('opacity', (0.2 + 0.76 * s3).toFixed(2)); g2.setAttribute('opacity', s2); g3.setAttribute('opacity', s3.toFixed(2));
      run(bb, dt * (fast ? 0.4 : 0.25), true); run(bp, dt * 1.0, !!s2); run(bo, dt * 0.45, s3 > 0);
      gauges(spd, function (i) { return i ? 1 - (1 - slip) * 0.25 : slip; });
    }
    function state(t, c) { if (stEl.textContent !== t) { stEl.textContent = t; stEl.style.color = c; } }
    function frame(now) {
      raf = 0; if (!alive) return;
      if (!root.isConnected || !root.getClientRects().length) { alive = false; shush(); show3(false); return; } /* the window was closed */
      raf = requestAnimationFrame(frame);
      var m = label(), dt = last ? Math.min(0.05, (now - last) / 1000) : 0, k = m ? 1 - Math.exp(-8 * dt) : 1, to = VIEW[zoom], i; last = now;
      for (i = 0; i < 4; i++) vb[i] += (to[i] - vb[i]) * k; svg.setAttribute('viewBox', vb.map(function (v) { return v.toFixed(1); }).join(' '));
      if (view3) { if (now - at3 > 30) { var d3 = at3 ? Math.min(0.1, (now - at3) / 1000) : 0; at3 = now; if (m && !hold3) turn += d3 * 0.3; view3.draw(mode === 'learn' ? STEPS[step][7] : mode === 'abs' ? 'all' : '', m ? now / 1000 : 0, turn); } }
      if (mode === 'learn') { dash -= learn(dt, m) / 80 * (m ? 40 : 0) * dt; spins.forEach(function (e) { e.setAttribute('stroke-dashoffset', dash.toFixed(1)); }); return; }
      if (!m) { draw(mode === 'abs' ? 45 : 80, mode === 'abs' ? 1 : 0, mode === 'abs' ? 1 : 0, mode === 'abs' ? 0.6 : 1, 0, false); state(mode === 'abs' ? 'ABS ทำงาน' : 'ปกติ', mode === 'abs' ? '#b91c1c' : '#15803d'); return; }
      var spd = 80, on = 0, slip = 1, s3 = 0;
      if (mode === 'abs') {
        absT = (absT + dt) % 10;
        if (absT < 7.6) { on = 1; spd = Math.max(8, 80 - absT * 9.5); var w = 0.5 + 0.5 * Math.sin(absT * PULSE * Math.PI * 2); s3 = 0.45 + 0.55 * w; slip = 0.92 - 0.4 * w; }
        else spd = Math.min(80, 8 + (absT - 7.6) * 45);
      }
      dash -= spd / 80 * 95 * dt; spins.forEach(function (e) { e.setAttribute('stroke-dashoffset', dash.toFixed(1)); });
      draw(spd, on, s3, slip, dt, mode === 'abs');
      if (on) state('ABS ทำงาน: จับ–ปล่อยเบรก', '#b91c1c'); else if (mode === 'abs') state('เริ่มรอบใหม่…', '#0369a1'); else state('ปกติ', '#15803d');
    }
    function pick(k) { tip(INFO[k]); setZoom(k === 'motor' ? 'ecu' : k); }
    function act(t) {
      var r = t.getAttribute('data-va-run'), z = t.getAttribute('data-va-zoom'), p = t.getAttribute('data-va-pick'), n = t.getAttribute('data-va-nav'), st = t.getAttribute('data-va-step');
      if (t.hasAttribute('data-va-talk')) { talk.set(!talk.on()); talkUi(); if (talk.on()) tell(said); return; }
      if (t.hasAttribute('data-va-vol')) { talk.vol(+t.getAttribute('data-va-vol')); talkUi(); return; }
      if (t.hasAttribute('data-va-3d')) { show3(!view3); return; }
      if (st !== null) goStep(+st, false);
      else if (n) goStep(mode === 'learn' ? step + +n : 0, false);
      else if (r === 'learn') { if (mode === 'learn' && playing) { playing = false; shush(); marks(); } else if (mode !== 'learn' || (step === STEPS.length - 1 && stepT >= STEP_S)) goStep(0, true); else { playing = true; marks(); if (stepT < STEP_S && !(talk && talk.busy())) tell(step); } }
      else if (r) { mode = r; absT = 0; tell(r === 'abs' ? 7 : 6); marks(); setZoom('all'); tip(r === 'abs' ? ['เบรกฉุกเฉินที่ 80 km/h', 'ล้อหน้าซ้าย (FL) เริ่มล็อก ECU จึงสั่ง Motor จับ–ปล่อยเบรกซ้ำๆ จนรถช้าลง', 'กด “เล่นทีละขั้น” เพื่อดูว่าชิ้นไหนทำงานตอนไหน'] : INFO.all); }
      else if (z || p) { if (view3) show3(false); if (mode === 'learn') { mode = 'drive'; marks(); } shush(); if (z) { setZoom(z); tip(INFO[z]); } else pick(p); }
    }
    /* the show car in 3D: turns slowly on its own, or by hand */
    var hold3 = false, dx3 = 0;
    function show3(on) {
      if (on && opt.car && !view3) { try { view3 = opt.car(cv3); } catch (e) { view3 = null; } } if (!on && view3) { view3.stop(); view3 = null; }
      on = !!view3; cv3.hidden = !on; svg.style.display = on ? 'none' : ''; btn3.setAttribute('aria-pressed', String(on)); put(btn3, on ? '🖼️ ภาพผ่ารถ' : '🔄 หมุน 3 มิติ');
    }
    btn3.hidden = !opt.car;
    cv3.addEventListener('pointerdown', function (e) { hold3 = true; dx3 = e.clientX; try { cv3.setPointerCapture(e.pointerId); } catch (x) {} });
    cv3.addEventListener('pointermove', function (e) { if (!hold3) return; turn += (e.clientX - dx3) * 0.01; dx3 = e.clientX; });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv3.addEventListener(n, function () { hold3 = false; }); });
    /* kept inside this window: the office takes the focus away from every button that is clicked */
    root.addEventListener('click', function (e) { e.stopPropagation(); var t = e.target.closest('[data-va-run],[data-va-zoom],[data-va-pick],[data-va-nav],[data-va-step],[data-va-3d],[data-va-talk],[data-va-vol]'); if (t) act(t); });
    root.addEventListener('keydown', function (e) { var t = e.target.closest('.va-spot'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); act(t); } });
    label(); talkUi(); if (window.speechSynthesis && window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', function () { if (alive) talkUi(); }, { once: true }); goStep(0, true); raf = requestAnimationFrame(frame);
    return { stop: function () { alive = false; shush(); cancelAnimationFrame(raf); show3(false); } };
  }
  window.QEVOAbs = { mount: mount };
})();
