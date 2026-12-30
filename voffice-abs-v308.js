/* voffice-abs-v308: how the ABS works, on the show car of the Virtual Office. Loaded by voffice-v308 when the car is opened for the first time.
   A picture of a cut-open car with the signals drawn over it: wheel speed (blue) -> ECU -> motor (purple) -> brakes (orange).
   All numbers are made up for teaching. Nothing is read from or written to the cloud.
   QEVOAbs.mount(box, { img: address of the picture, motion: function -> true when things may move }) */
(function () {
  'use strict';
  if (window.QEVOAbs) return;
  var D = document, NS = 'http://www.w3.org/2000/svg', C = '#00C8FF', P = '#C084FC', O = '#FF5500';
  var PULSE = 2.5; /* brake on-off per second: a real ABS is faster, but more than 3 flashes a second can harm people who are sensitive to light */
  var INFO = {
    all: ['Corolla Cross Hybrid · ABS 4 ล้อ', 'แตะจุด 1–4 บนรถ หรือกด “🚨 เบรกฉุกเฉิน ABS” ดูไฟวิ่ง 3 จังหวะ'],
    wire: ['1) ล้อหน้า: Wire-Type Sensor (FL/FR)', 'หัวเซนเซอร์ยึดคอม้าล้อหน้า + สายไฟยืดหยุ่นและ Clamp สีเหลือง ทนการเลี้ยว ส่งรอบล้อเข้า ABS ECU'],
    direct: ['2) ล้อหลัง: Direct-Type Sensor (RL/RR)', 'ตัวเซนเซอร์ทรงสั้นมีปลั๊กในตัว เสียบตรงดุมล้อหลัง (ไม่มีหางสายยาว) ส่งสัญญาณใต้ท้องรถ → ABS ECU'],
    ecu: ['3) ABS ECU (กล่องดำห้องเครื่อง)', 'คำนวณเทียบความเร็วรอบทั้ง 4 ล้อ หากพบล้อเริ่มล็อกตอนเบรกฉุกเฉิน จะสั่งงานสีม่วงไปที่ ABS Motor'],
    motor: ['4) ABS Motor & Modulator (กล่องเงินข้าง ECU)', 'รับคำสั่งแล้วปั๊มแรงดันน้ำมันเบรกจับ–ปล่อยถี่ๆ ส่งตามท่อสีส้มไปยังคาลิปเปอร์ทั้ง 4 ล้อ']
  };
  var STEPS = [ /* for people who turned movement off: one still picture per step */
    ['จังหวะ 1 · รอบล้อ → ECU', 'เซนเซอร์ทั้ง 4 ล้อส่งความเร็วรอบล้อเข้า ABS ECU (เส้นฟ้า) ล้อหน้าซ้าย FL เริ่มหมุนช้ากว่ารถ', 60],
    ['จังหวะ 2 · ECU → Motor', 'ECU พบว่าล้อกำลังจะล็อก จึงสั่ง ABS Motor (เส้นม่วง)', 45],
    ['จังหวะ 3 · Motor → เบรก 4 ล้อ', 'Motor จับ–ปล่อยแรงดันน้ำมันเบรก (เส้นส้ม) ล้อจึงไม่ล็อกและยังเลี้ยวได้', 30]
  ];
  var VIEW = { all: [0, 0, 640, 404], wire: [145, 195, 250, 175], direct: [425, 130, 215, 150], ecu: [85, 145, 220, 140] };
  var WHEELS = [['FL', 'wire', 'Wire'], ['FR', 'wire', 'Wire'], ['RL', 'direct', 'Direct'], ['RR', 'direct', 'Direct']];
  var SPOTS = [['wire', 274, 304, C], ['direct', 546, 224, '#2dd4bf'], ['ecu', 164, 206, P], ['motor', 206, 218, O]];
  var BLUE = [['M274 304C274 282 266 266 240 244L168 212', 1], ['M90 276Q126 236 162 208', 0], ['M546 224L512 216L422 250L350 264L262 252L170 214', 1], ['M494 198L415 222L332 238L248 232L170 210', 0]];
  var ORANGE = [['M204 218L242 248L268 292L272 330', 1], ['M204 218Q148 246 92 276', 0], ['M204 218L275 262L365 278L465 246L562 218', 1], ['M204 218L292 244L396 236L494 200', 0]];

  function lines(list, w) { return list.map(function (p) { return '<path d="' + p[0] + '" stroke-width="' + (p[1] ? w : 2.4) + '"' + (p[1] ? '' : ' stroke-dasharray="4 4" opacity=".8"') + '/>'; }).join(''); }
  function html(img) {
    var glow = function (x, y, a, b, c, o) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + c + '" opacity="' + o + '"/>'; };
    return '<div class="va-bar"><button type="button" data-va-run="drive">▶ ขับปกติ</button><button type="button" class="va-red" data-va-run="abs">🚨 เบรกฉุกเฉิน ABS</button>' +
      '<span class="va-sep"></span>' + [['all', 'ภาพรวม'], ['wire', '🔵 หน้า Wire'], ['direct', '🩵 หลัง Direct'], ['ecu', '⚡ ECU+Motor']].map(function (z) { return '<button type="button" data-va-zoom="' + z[0] + '">' + z[1] + '</button>'; }).join('') + '</div>' +
      '<div class="va-pic"><svg viewBox="0 0 640 404" role="group" aria-label="ภาพผ่ารถ Corolla Cross Hybrid แสดงระบบ ABS">' +
      '<defs><filter id="vaGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
      '<image href="' + img + '" x="0" y="0" width="640" height="404" preserveAspectRatio="xMidYMid slice"/>' +
      '<g opacity=".55" fill="none" stroke-width="2"><g transform="translate(300 335) rotate(-14)"><ellipse class="va-spin" rx="30" ry="44" stroke="#38bdf8" stroke-dasharray="12 18"/></g><g transform="translate(585 232) rotate(-14)"><ellipse class="va-spin" rx="23" ry="35" stroke="#2dd4bf" stroke-dasharray="10 16"/></g></g>' +
      '<g opacity=".72" fill="none" stroke-width="1.6" stroke-dasharray="3 3"><circle cx="90" cy="276" r="10" stroke="' + C + '"/><circle cx="494" cy="198" r="9" stroke="#2dd4bf"/></g>' +
      '<g class="va-l1" fill="none" stroke="' + C + '" stroke-linecap="round" stroke-linejoin="round" opacity=".82">' + lines(BLUE, 3) + '</g>' +
      '<g fill="#facc15" stroke="#854d0e"><rect x="269" y="282" width="8" height="6" rx="1.5"/><rect x="256" y="261" width="8" height="6" rx="1.5"/></g>' +
      '<g class="va-l2" fill="none" stroke="' + P + '" stroke-linecap="round"><path d="M176 210L200 217" stroke-width="5"/></g>' +
      '<g class="va-l3" fill="none" stroke="' + O + '" stroke-linecap="round" stroke-linejoin="round">' + lines(ORANGE, 3.2) + '</g>' +
      '<g class="va-g2" filter="url(#vaGlow)">' + glow(164, 206, 22, 14, P, 0.48) + '</g>' +
      '<g class="va-g3" filter="url(#vaGlow)">' + glow(272, 330, 14, 20, O, 0.6) + glow(564, 218, 11, 16, O, 0.6) + glow(90, 276, 10, 10, O, 0.5) + glow(494, 198, 9, 9, O, 0.5) + glow(204, 220, 18, 16, O, 0.5) + '</g>' +
      '<g class="va-beads"></g>' +
      SPOTS.map(function (s, i) { return '<g class="va-spot" data-va-pick="' + s[0] + '" role="button" tabindex="0" aria-label="' + INFO[s[0]][0] + '" transform="translate(' + s[1] + ' ' + s[2] + ')"><circle r="21" fill="transparent"/><circle class="va-ring" r="7" fill="none" stroke="' + s[3] + '" stroke-width="2"/><circle class="va-dot" r="8.5" fill="#0E2A54" stroke="' + s[3] + '" stroke-width="2.2"/><text y="4" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">' + (i + 1) + '</text></g>'; }).join('') +
      '</svg><div class="va-pill"><b class="va-spd">80 km/h</b> · <span class="va-st" role="status">ปกติ</span></div></div>' +
      '<div class="va-side"><p class="va-tip" aria-live="polite"><b></b> — <span></span></p>' +
      '<div class="va-tele">' + WHEELS.map(function (w) { return '<button type="button" data-va-pick="' + w[1] + '"><span><b>' + w[0] + '</b> <i class="va-' + w[1] + '">' + w[2] + '</i><em>80</em></span><u><s></s></u></button>'; }).join('') + '</div>' +
      '<div class="va-leg"><span><i style="background:' + C + '"></i>1. รอบล้อ → ECU</span><span><i style="background:' + P + '"></i>2. ECU → Motor</span><span><i style="background:' + O + '"></i>3. Motor → เบรก 4 ล้อ</span></div>' +
      '<p class="va-note">ค่าจำลองเพื่อการสอน ไม่ใช่สเปกจริง และแสดงจังหวะจับ–ปล่อยช้ากว่าของจริง</p></div>';
  }

  function mount(box, opt) {
    var root = D.createElement('div'); root.className = 'vo-abs'; root.innerHTML = html(opt.img); box.textContent = ''; box.appendChild(root);
    var one = function (s) { return root.querySelector(s); }, all = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
    var svg = one('svg'), spins = all('.va-spin'), l1 = one('.va-l1'), l2 = one('.va-l2'), l3 = one('.va-l3'), g2 = one('.va-g2'), g3 = one('.va-g3'), spdEl = one('.va-spd'), stEl = one('.va-st');
    var nums = all('.va-tele em'), bars = all('.va-tele s'), tipB = one('.va-tip b'), tipS = one('.va-tip span'), absBtn = one('[data-va-run="abs"]');
    var mode = 'drive', step = -1, absT = 0, dash = 0, last = 0, raf = 0, zoom = 'all', vb = VIEW.all.slice(), still = null, alive = true;
    function tip(a) { tipB.textContent = a[0]; tipS.textContent = a[1]; }
    function put(el, t) { if (el.textContent !== t) el.textContent = t; }
    function beads(sel, n, color, r) {
      var out = []; all(sel + ' path').forEach(function (path) {
        var len = path.getTotalLength(), i, c; for (i = 0; i < n; i++) { c = D.createElementNS(NS, 'circle'); c.setAttribute('r', r); c.setAttribute('fill', color); c.setAttribute('filter', 'url(#vaGlow)'); one('.va-beads').appendChild(c); out.push({ el: c, path: path, len: len, t: (i + 0.5) / n }); }
      }); return out;
    }
    var bb = beads('.va-l1', 3, '#bae6fd', 4.2), bp = beads('.va-l2', 2, '#f5d0fe', 4.8), bo = beads('.va-l3', 3, '#fed7aa', 4.4);
    function run(list, d, on) {
      list.forEach(function (b) { b.el.style.display = on ? '' : 'none'; if (!on) return; b.t = (b.t + d) % 1; var p = b.path.getPointAtLength(b.t * b.len); b.el.setAttribute('cx', p.x.toFixed(1)); b.el.setAttribute('cy', p.y.toFixed(1)); });
    }
    function setZoom(z) {
      zoom = VIEW[z] ? z : 'all'; all('[data-va-zoom]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-va-zoom') === zoom)); });
    }
    function marks() { all('[data-va-run]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-va-run') === mode)); }); }
    function label() { var m = opt.motion(); if (m === !still && still !== null) return m; still = !m; root.classList.toggle('va-still', still); absBtn.textContent = still ? '🚨 เบรกฉุกเฉิน ABS ทีละจังหวะ' : '🚨 เบรกฉุกเฉิน ABS'; if (mode === 'abs') { mode = 'drive'; step = -1; marks(); tip(INFO.all); } return m; }
    /* s2, s3: how strong the purple and orange parts are now */
    function draw(spd, s2, s3, slip, dt, fast) {
      l2.setAttribute('opacity', s2 ? 0.96 : 0.28); l3.setAttribute('opacity', (0.2 + 0.76 * s3).toFixed(2)); g2.setAttribute('opacity', s2); g3.setAttribute('opacity', s3.toFixed(2));
      run(bb, dt * (fast ? 0.92 : 0.45), true); run(bp, dt * 2.4, !!s2); run(bo, dt * 1.15, s3 > 0);
      put(spdEl, Math.round(spd) + ' km/h');
      nums.forEach(function (n, i) { var v = spd * (i ? 1 - (1 - slip) * 0.25 : slip); put(n, String(Math.round(v))); bars[i].style.width = Math.max(4, v / 80 * 100).toFixed(0) + '%'; bars[i].style.background = !i && slip < 0.8 ? O : '#00A8E8'; });
    }
    function state(t, c) { if (stEl.textContent !== t) { stEl.textContent = t; stEl.style.color = c; } }
    function frame(now) {
      raf = 0; if (!alive) return;
      if (!root.isConnected || !root.getClientRects().length) { alive = false; return; } /* the window was closed */
      raf = requestAnimationFrame(frame);
      var m = label(), dt = last ? Math.min(0.05, (now - last) / 1000) : 0, k = m ? 1 - Math.exp(-8 * dt) : 1, to = VIEW[zoom], i; last = now;
      for (i = 0; i < 4; i++) vb[i] += (to[i] - vb[i]) * k; svg.setAttribute('viewBox', vb.map(function (v) { return v.toFixed(1); }).join(' '));
      if (!m) {
        var s = mode === 'abs' ? step : -1; draw(s < 0 ? 80 : STEPS[s][2], s === 1 || s === 2 ? 1 : 0, s === 2 ? 1 : 0, s < 0 ? 1 : s === 2 ? 0.84 : 0.52, 0, false);
        state(s < 0 ? 'ปกติ' : 'ABS จังหวะ ' + (s + 1) + ' / 3', s < 0 ? '#15803d' : '#b91c1c'); return;
      }
      var spd = 80, on = 0, slip = 1, s3 = 0;
      if (mode === 'abs') {
        absT = (absT + dt) % 6;
        if (absT < 4.4) { on = 1; spd = Math.max(8, 80 - absT * 16.5); var w = 0.5 + 0.5 * Math.sin(absT * PULSE * Math.PI * 2); s3 = 0.45 + 0.55 * w; slip = 0.92 - 0.4 * w; }
        else spd = Math.min(80, 8 + (absT - 4.4) * 45);
      }
      dash -= spd / 80 * 95 * dt; spins.forEach(function (e) { e.setAttribute('stroke-dashoffset', dash.toFixed(1)); });
      draw(spd, on, s3, slip, dt, mode === 'abs');
      if (on) state('ABS ทำงาน: จับ–ปล่อยเบรก', '#b91c1c'); else if (mode === 'abs') state('เริ่มรอบใหม่…', '#0369a1'); else state('ปกติ', '#15803d');
    }
    function pick(k) { tip(INFO[k]); setZoom(k === 'motor' ? 'ecu' : k); }
    function act(t) {
      var r = t.getAttribute('data-va-run'), z = t.getAttribute('data-va-zoom'), p = t.getAttribute('data-va-pick');
      if (r) { if (r === 'abs' && still) { step = mode === 'abs' ? (step + 1) % 3 : 0; tip(STEPS[step]); } else { tip(r === 'abs' ? ['เบรกฉุกเฉินที่ 80 km/h', 'ล้อหน้าซ้าย (FL) เริ่มล็อก ECU จึงสั่ง Motor จับ–ปล่อยเบรกซ้ำๆ จนรถช้าลง'] : INFO.all); step = -1; }
        mode = r; absT = 0; marks(); setZoom('all'); }
      else if (z) { setZoom(z); tip(INFO[z]); } else if (p) pick(p);
    }
    /* kept inside this window: the office takes the focus away from every button that is clicked */
    root.addEventListener('click', function (e) { e.stopPropagation(); var t = e.target.closest('[data-va-run],[data-va-zoom],[data-va-pick]'); if (t) act(t); });
    root.addEventListener('keydown', function (e) { var t = e.target.closest('.va-spot'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); act(t); } });
    tip(INFO.all); marks(); setZoom('all'); label(); raf = requestAnimationFrame(frame);
    return { stop: function () { alive = false; cancelAnimationFrame(raf); } };
  }
  window.QEVOAbs = { mount: mount };
})();
