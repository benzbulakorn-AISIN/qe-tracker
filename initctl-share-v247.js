/* initctl-share-v247: "📷 บันทึกรูป" on the Initial control page (also for read-only accounts).
   Draws one picture per line (header · KPIs · %OEE bars + %NG line · daily table · open problems) on a canvas in the browser,
   from qe_initctl_v1 (read only; nothing is uploaded). PC → PNG download; phone → the system share sheet (Photos / LINE / Teams), else download.
   Problem photos (private bucket) are fetched with the signed-in user's own token and drawn as thumbnails; a photo that cannot be read is skipped. Rollback: remove the <script> line from index.html. */
(function () {
  'use strict';
  if (window.__qeInitShare247) return; window.__qeInitShare247 = true;
  var D = document, W = window, KEY = 'qe_initctl_v1';
  var MON = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'], TH = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
  var FONT = '"Segoe UI","Noto Sans Thai","Leelawadee UI",Tahoma,sans-serif';
  function q(s, r) { return (r || D).querySelector(s); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function num(v) { var n = parseFloat(String(v == null ? '' : v).replace(/,/g, '')); return isFinite(n) ? n : null; }
  function f1(n, d) { return n == null || !isFinite(n) ? '–' : n.toFixed(d == null ? 1 : d); }
  function dmy(s) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ''); return m ? +m[3] + ' ' + MON[+m[2] - 1] + ' ' + String(+m[1] + 543).slice(2) : '–'; }
  function say(t) { try { if (typeof toast === 'function') toast(t); } catch (e) { /* ignore */ } }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); return s && Array.isArray(s.lines) && s.lines.length ? s : null; } catch (e) { return null; } }
  function curYm() { var b = q('#icBoard .ic-mon b'), m = b && /(\S+)\s+(\d{4})/.exec((b.textContent || '').trim()), i = m ? MON.indexOf(m[1]) : -1; return i < 0 ? '' : (+m[2] - 543) + '-' + pad(i + 1); }
  function curLine(s) { var b = q('#icBoard .ic-ln.on'), id = b && b.getAttribute('data-ic-line'); return id || s.lines[0].id; }
  function issueDone(it) { var a = Array.isArray(it.actions) ? it.actions : null; return a && a.length ? a.every(function (x) { return x.done; }) : !!it.done; }
  function ngPct(r) { return r && num(r.out) > 0 && num(r.ng) != null ? num(r.ng) / num(r.out) * 100 : null; }

  function calc(s, L, ym) {
    var days = (s.days && s.days[L.id]) || {}, n = new Date(+ym.slice(0, 4), +ym.slice(5, 7), 0).getDate();
    var keys = Object.keys(days).filter(function (d) { return !L.start || d >= L.start; }).sort(), out = 0, ng = 0, os = 0, on = 0, last = '';
    keys.forEach(function (d) { var r = days[d]; if (num(r.out) > 0) { out += num(r.out); ng += num(r.ng) || 0; } if (num(r.oee) != null) { os += num(r.oee); on++; } if (num(r.oee) != null || num(r.out) > 0) last = d; });
    var all = ((s.issues && s.issues[L.id]) || []).slice();
    return { n: n, days: days, nDays: keys.length, accNg: out > 0 ? ng / out * 100 : null, accOee: on ? os / on : null, last: last, lr: last ? days[last] : null,
      all: all, open: all.filter(function (i) { return !issueDone(i); }).sort(function (a, b) { return (num(b.qty) || 0) - (num(a.qty) || 0); }) };
  }

  /* ---------- drawing ---------- */
  function draw(s, L, ym, imgs) {
    var M = calc(s, L, ym), tO = num(L.tOee), tN = num(L.tNg), Wd = 1200, P = 24, IW = Wd - P * 2, SC = 2;
    var open = M.open.slice(0, 6), probH = 34 + (open.length ? open.length * 58 : 30), H = 18 + 92 + 12 + 70 + 12 + 304 + 10 + 152 + 12 + probH + 34;
    var cv = D.createElement('canvas'); cv.width = Wd * SC; cv.height = H * SC;
    var c = cv.getContext('2d'); c.scale(SC, SC); c.textBaseline = 'alphabetic';
    function rr(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    function tx(t, x, y, size, color, weight, align) { c.font = (weight || 500) + ' ' + size + 'px ' + FONT; c.fillStyle = color; c.textAlign = align || 'left'; c.fillText(t, x, y); }
    function fit(t, w, size, weight) { c.font = (weight || 500) + ' ' + size + 'px ' + FONT; t = String(t || ''); if (c.measureText(t).width <= w) return t; while (t.length > 1 && c.measureText(t + '…').width > w) t = t.slice(0, -1); return t + '…'; }
    c.fillStyle = '#f5f7ff'; c.fillRect(0, 0, Wd, H);
    var y = 18;
    /* header */
    var g = c.createLinearGradient(P, y, P + IW, y + 92); g.addColorStop(0, '#e0e7ff'); g.addColorStop(0.6, '#c7d2fe'); g.addColorStop(1, '#bae6fd');
    c.fillStyle = g; rr(P, y, IW, 92, 18); c.fill();
    tx('Initial control status · ' + L.name, P + 22, y + 40, 28, '#1e1b4b', 800);
    tx(fit((L.model ? 'Model ' + L.model + ' · ' : '') + 'เริ่ม Initial control ' + dmy(L.start) + ' · เป้า %OEE ≥ ' + f1(tO, 0) + '% · %NG ≤ ' + f1(tN, 2) + '%', IW - 260, 15, 600), P + 22, y + 68, 15, '#475569', 600);
    tx(MON[+ym.slice(5, 7) - 1] + ' ' + (+ym.slice(0, 4) + 543), P + IW - 22, y + 40, 26, '#4338ca', 800, 'right');
    tx('QE Electronics · บันทึกรูปเมื่อ ' + new Date().toLocaleString('th-TH'), P + IW - 22, y + 68, 13, '#475569', 600, 'right');
    y += 92 + 12;
    /* KPIs */
    var lastNg = ngPct(M.lr), kp = [
      ['%OEE ล่าสุด' + (M.last ? ' · ' + dmy(M.last) : ''), f1(M.lr && num(M.lr.oee)) + '%', M.lr && num(M.lr.oee) != null && tO != null ? num(M.lr.oee) >= tO : null],
      ['%NG ล่าสุด', f1(lastNg, 2) + '%', lastNg == null || tN == null ? null : lastNg <= tN],
      ['Accum. %OEE (' + M.nDays + ' วัน)', f1(M.accOee) + '%', M.accOee == null || tO == null ? null : M.accOee >= tO],
      ['Accum. %NG ตั้งแต่เริ่ม', f1(M.accNg, 2) + '%', M.accNg == null || tN == null ? null : M.accNg <= tN],
      ['ปัญหายังไม่ปิด', String(M.open.length), M.open.length ? false : true]
    ], kw = (IW - 40) / 5;
    kp.forEach(function (k, i) {
      var x = P + i * (kw + 10), col = k[2] == null ? '#94a3b8' : k[2] ? '#16a34a' : '#dc2626';
      c.fillStyle = '#fff'; rr(x, y, kw, 70, 12); c.fill(); c.strokeStyle = '#e2e8f0'; c.lineWidth = 1; c.stroke();
      c.fillStyle = col; rr(x, y, 6, 70, 3); c.fill();
      tx(fit(k[0], kw - 24, 12.5, 600), x + 16, y + 24, 12.5, '#64748b', 600);
      tx(k[1], x + 16, y + 56, 26, k[2] == null ? '#334155' : k[2] ? '#15803d' : '#b91c1c', 800);
    });
    y += 70 + 12;
    /* chart */
    c.fillStyle = '#fff'; rr(P, y, IW, 304, 14); c.fill(); c.strokeStyle = '#e2e8f0'; c.stroke();
    var n = M.n, pl = P + 52, pr = P + IW - 56, pt = y + 58, ph = 304 - 58 - 46, cw = (pr - pl) / n, ngs = [], maxNg = Math.max(tN || 0.5, 0.1), i, d, rec;
    for (i = 1; i <= n; i++) { var pp = ngPct(M.days[ym + '-' + pad(i)]); ngs.push(pp); if (pp != null) maxNg = Math.max(maxNg, pp); }
    maxNg = Math.ceil(Math.max(maxNg * 1.15, (tN || 0.5) / 0.35) * 20) / 20;
    var y1 = function (v) { return pt + ph - v / 100 * ph; }, y2 = function (v) { return pt + ph - v / maxNg * ph; };
    [0, 20, 40, 60, 80, 100].forEach(function (v) { c.strokeStyle = '#e2e8f0'; c.lineWidth = 1; c.beginPath(); c.moveTo(pl, y1(v)); c.lineTo(pr, y1(v)); c.stroke(); tx(v + '%', pl - 8, y1(v) + 4, 12, '#64748b', 500, 'right'); });
    [0, 0.25, 0.5, 0.75, 1].forEach(function (f) { var v = maxNg * f; tx(v.toFixed(2), pr + 8, y2(v) + 4, 12, '#4f46e5', 600); });
    var pts = [];
    for (i = 1; i <= n; i++) {
      d = ym + '-' + pad(i); rec = M.days[d]; var x = pl + (i - 1) * cw, dow = new Date(+ym.slice(0, 4), +ym.slice(5, 7) - 1, i).getDay();
      if (L.start && d < L.start) { c.fillStyle = 'rgba(226,232,240,.55)'; c.fillRect(x, pt, cw, ph); }
      var o = rec ? num(rec.oee) : null;
      if (o != null) {
        var ok = tO == null || o >= tO, bh = Math.max(1, ph - (y1(Math.min(100, Math.max(0, o))) - pt));
        c.fillStyle = ok ? '#a7e8bd' : '#f7b8b8'; c.strokeStyle = ok ? '#5fbf86' : '#e07a7a'; c.lineWidth = 1; c.fillRect(x + cw * 0.18, pt + ph - bh, cw * 0.64, bh); c.strokeRect(x + cw * 0.18, pt + ph - bh, cw * 0.64, bh);
        tx(String(Math.round(o)), x + cw / 2, pt + ph - bh - 5, 12, '#1e293b', 700, 'center');
      }
      var cnt = M.all.filter(function (it) { return it.date === d; }).length;
      if (cnt) { c.fillStyle = '#ede9fe'; c.strokeStyle = '#8b5cf6'; c.lineWidth = 1.2; c.beginPath(); c.arc(x + cw / 2, pt - 16, 9, 0, 7); c.fill(); c.stroke(); tx(String(cnt), x + cw / 2, pt - 12, 12, '#5b21b6', 800, 'center'); }
      if (ngs[i - 1] != null) pts.push([x + cw / 2, y2(ngs[i - 1]), ngs[i - 1]]);
      tx(String(i), x + cw / 2, pt + ph + 18, 12, dow === 0 || dow === 6 ? '#b45309' : '#64748b', dow === 0 || dow === 6 ? 700 : 500, 'center');
    }
    function dash(v, yy, col, lab, labCol) { c.save(); c.setLineDash(v); c.strokeStyle = col; c.lineWidth = 1.8; c.beginPath(); c.moveTo(pl, yy); c.lineTo(pr, yy); c.stroke(); c.restore(); tx(lab, pr - 4, yy - 5, 12, labCol, 700, 'right'); }
    if (tO != null) dash([8, 5], y1(tO), '#64748b', 'เป้า %OEE ' + tO + '%', '#475569');
    if (tN != null) dash([3, 4], y2(tN), '#818cf8', 'เป้า %NG ' + tN + '%', '#4f46e5');
    if (pts.length > 1) { c.strokeStyle = '#6366f1'; c.lineWidth = 2.5; c.beginPath(); pts.forEach(function (p, k) { if (k) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); }
    pts.forEach(function (p) { var bad = tN != null && p[2] > tN; c.fillStyle = bad ? '#fbc9c9' : '#c6f0d4'; c.strokeStyle = bad ? '#dc4b4b' : '#22a35a'; c.lineWidth = 2.5; c.beginPath(); c.arc(p[0], p[1], 4.5, 0, 7); c.fill(); c.stroke(); });
    if (L.start && L.start.slice(0, 7) === ym) { var si = +L.start.slice(8, 10); tx('▲ เริ่ม Initial control ' + dmy(L.start), pl + (si - 0.5) * cw, pt + ph + 38, 12.5, '#4338ca', 800, si > n - 8 ? 'right' : 'left'); }
    /* legend */
    var lx = pl, ly = y + 22; [['#a7e8bd', '%OEE ถึงเป้า'], ['#f7b8b8', '%OEE ไม่ถึงเป้า']].forEach(function (l) { c.fillStyle = l[0]; c.fillRect(lx, ly - 9, 14, 10); tx(l[1], lx + 20, ly, 12, '#475569', 600); lx += 20 + c.measureText(l[1]).width + 18; });
    c.strokeStyle = '#6366f1'; c.lineWidth = 3; c.beginPath(); c.moveTo(lx, ly - 4); c.lineTo(lx + 18, ly - 4); c.stroke(); tx('%NG (แกนขวา) · วงกลมเขียว = ผ่าน แดง = เกินเป้า', lx + 24, ly, 12, '#475569', 600);
    tx('วงกลมม่วง = จำนวนปัญหาของวัน', pr, ly, 12, '#5b21b6', 700, 'right');
    y += 304 + 10;
    /* daily table */
    var lw = 108, tw = IW - 24 - lw, cwT = tw / n, tx0 = P + 12, rows = [['out', 'ยอดผลิต (ชิ้น)'], ['ng', 'NG (ชิ้น)'], ['oee', '%OEE'], ['pct', '%NG']], rh = 26, hh = 36;
    c.fillStyle = '#fff'; rr(P, y, IW, hh + rh * 4 + 16, 14); c.fill(); c.strokeStyle = '#e2e8f0'; c.stroke();
    var ty = y + 8;
    tx('วันที่', tx0 + 6, ty + 22, 12.5, '#334155', 800);
    for (i = 1; i <= n; i++) {
      var xx = tx0 + lw + (i - 1) * cwT, dw = new Date(+ym.slice(0, 4), +ym.slice(5, 7) - 1, i).getDay(), we = dw === 0 || dw === 6;
      c.fillStyle = we ? '#fef3c7' : '#eef2ff'; c.fillRect(xx, ty, cwT, hh);
      tx(String(i), xx + cwT / 2, ty + 16, 12, '#312e81', 800, 'center'); tx(TH[dw], xx + cwT / 2, ty + 30, 10.5, '#64748b', 600, 'center');
    }
    rows.forEach(function (rw, ri) {
      var ry = ty + hh + ri * rh; c.fillStyle = '#f8faff'; c.fillRect(tx0, ry, lw, rh); tx(rw[1], tx0 + 6, ry + 17, 12, '#334155', 700);
      for (var j = 1; j <= n; j++) {
        var dd = ym + '-' + pad(j), r2 = M.days[dd], xx2 = tx0 + lw + (j - 1) * cwT, pre = L.start && dd < L.start, txt = '', bg = pre ? '#f1f5f9' : '#fff', fg = '#1e293b';
        if (rw[0] === 'pct') { var pv = ngPct(r2); if (pv != null) { txt = f1(pv, 2); var okN = tN == null || pv <= tN; bg = okN ? '#e3f6e9' : '#fde4e4'; fg = okN ? '#166534' : '#a12a2a'; } }
        else if (r2 && r2[rw[0]] != null && r2[rw[0]] !== '') { txt = String(r2[rw[0]]); if (rw[0] === 'oee') { var okO = tO == null || num(txt) >= tO; bg = okO ? '#e3f6e9' : '#fde4e4'; fg = okO ? '#166534' : '#a12a2a'; } }
        c.fillStyle = bg; c.fillRect(xx2, ry, cwT, rh); if (txt) tx(txt, xx2 + cwT / 2, ry + 17, rw[0] === 'out' && cwT < 36 ? 11 : 12, fg, rw[0] === 'oee' || rw[0] === 'pct' ? 700 : 500, 'center');
      }
    });
    c.strokeStyle = '#e2e8f0'; c.lineWidth = 1;
    for (i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(tx0, ty + hh + i * rh); c.lineTo(tx0 + lw + tw, ty + hh + i * rh); c.stroke(); }
    for (i = 0; i <= n; i++) { c.beginPath(); c.moveTo(tx0 + lw + i * cwT, ty); c.lineTo(tx0 + lw + i * cwT, ty + hh + rh * 4); c.stroke(); }
    y += hh + rh * 4 + 16 + 12;
    /* open problems */
    c.fillStyle = '#fff'; rr(P, y, IW, probH, 14); c.fill(); c.strokeStyle = '#e2e8f0'; c.stroke();
    tx('ปัญหาที่ยังไม่ปิด · เรียงตาม Top defect (NG)' + (M.open.length > open.length ? ' · แสดง ' + open.length + ' จาก ' + M.open.length : ''), P + 18, y + 26, 14, '#1e1b4b', 800);
    if (!open.length) tx('ไม่มีปัญหาค้าง', P + 18, y + 58, 13, '#15803d', 700);
    var anyImg = !!imgs && open.some(function (it) { return it.img && imgs[it.img]; });   /* keep all rows aligned when at least one photo is shown */
    open.forEach(function (it, k) {
      var yy = y + 34 + k * 58, acts = Array.isArray(it.actions) ? it.actions : [], late = acts.some(function (a) { return !a.done && a.due && a.due < ymdToday(); }), im = imgs && it.img ? imgs[it.img] : null, ox = anyImg ? 76 : 0;
      c.fillStyle = late ? '#dc2626' : '#f59e0b'; c.fillRect(P + 14, yy + 4, 4, 50);
      if (im) {   /* problem photo: 64x48 thumbnail, cover-fit */
        var tw2 = 64, th2 = 48, sc = Math.max(tw2 / im.width, th2 / im.height), sw = tw2 / sc, sh = th2 / sc;
        c.save(); rr(P + 28, yy + 5, tw2, th2, 6); c.clip(); c.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, P + 28, yy + 5, tw2, th2); c.restore();
        c.strokeStyle = '#cbd5e1'; c.lineWidth = 1; rr(P + 28, yy + 5, tw2, th2, 6); c.stroke();
      }
      tx(fit(dmy(it.date) + ' · ' + (it.title || '-'), IW - 190 - ox, 13.5, 800), P + 28 + ox, yy + 24, 13.5, '#1e293b', 800);
      tx('NG ' + (num(it.qty) || 0) + ' ชิ้น', P + IW - 18, yy + 24, 13, '#b91c1c', 800, 'right');
      var al = acts.length ? acts.map(function (a, ai) { return (ai + 1) + '. ' + (a.text || '-') + (a.owner ? ' (' + a.owner + ')' : '') + (a.due ? ' Due ' + dmy(a.due) : '') + (a.done ? ' ✓' : ''); }).join('   ') : 'ยังไม่มี Action';
      tx(fit(al, IW - 60 - ox, 12.5, 500), P + 28 + ox, yy + 44, 12.5, late ? '#b91c1c' : '#475569', 500);
    });
    y += probH + 12;
    tx('ข้อมูลจาก QE Tracker · Initial control status', Wd / 2, y + 12, 12, '#94a3b8', 500, 'center');
    return cv;
  }
  function ymdToday() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  /* ---------- problem photos (private bucket, read with the signed-in user's own token; a photo that fails is just skipped) ---------- */
  function photos(s, lines, ym) {
    var cl = W.COUNTERMEASURE_CLOUD_DEFAULTS || {}, BASE = String(cl.supabaseUrl || '').replace(/\/$/, ''), ANON = String(cl.supabaseKey || ''), map = {};
    var paths = [];
    lines.forEach(function (L) { calc(s, L, ym).open.slice(0, 6).forEach(function (it) { if (it.img && paths.indexOf(it.img) < 0) paths.push(it.img); }); });
    if (!paths.length || !BASE || typeof createImageBitmap !== 'function') return Promise.resolve(map);
    var tok = W.QEAuth && W.QEAuth.getAccessToken ? Promise.resolve(W.QEAuth.getAccessToken()).catch(function () { return ''; }) : Promise.resolve('');
    return tok.then(function (t) {
      return Promise.all(paths.map(function (p) {
        return fetch(BASE + '/storage/v1/object/authenticated/qe-initctl/' + p.split('/').map(encodeURIComponent).join('/'), { headers: { Authorization: 'Bearer ' + (t || ANON), apikey: ANON } })
          .then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b) { return createImageBitmap(b); })
          .then(function (bm) { map[p] = bm; }, function () { /* skip this photo */ });
      }));
    }).then(function () { return map; }, function () { return map; });
  }

  /* ---------- save / share ---------- */
  function toBlob(cv) { return new Promise(function (res, rej) { cv.toBlob(function (b) { b ? res(b) : rej(new Error('สร้างรูปไม่สำเร็จ')); }, 'image/png'); }); }
  function fname(L, ym) { return 'InitialControl_' + String(L.name || 'line').replace(/[^A-Za-z0-9._-]+/g, '') + '_' + ym + '.png'; }
  function download(b, name) { var a = D.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = name; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); }
  function save(which) {
    var s = load(), ym = curYm(); if (!s || !ym) { say('ยังไม่มีข้อมูลให้บันทึกเป็นรูป'); return; }
    var lines = which === 'all' ? s.lines : s.lines.filter(function (l) { return l.id === curLine(s); });
    if (!lines.length) return; say('📷 กำลังสร้างรูป…');
    var items = [];
    photos(s, lines, ym).then(function (imgs) { return lines.reduce(function (p, L) { return p.then(function () { return toBlob(draw(s, L, ym, imgs)).then(function (b) { items.push({ b: b, name: fname(L, ym) }); }); }); }, Promise.resolve()); }).then(function () {
      var files = items.map(function (x) { return new File([x.b], x.name, { type: 'image/png' }); });
      var mobile = W.matchMedia && W.matchMedia('(pointer:coarse)').matches;
      if (mobile && navigator.canShare && navigator.canShare({ files: files }) && navigator.share) {
        return navigator.share({ files: files, title: 'Initial control ' + ym }).then(function () { say('✅ ส่งรูปแล้ว'); }, function (e) { if (e && e.name !== 'AbortError') { items.forEach(function (x) { download(x.b, x.name); }); say('✅ บันทึกรูปแล้ว ' + items.length + ' ไฟล์ (ดูในโฟลเดอร์ดาวน์โหลด)'); } });
      }
      items.forEach(function (x, k) { setTimeout(function () { download(x.b, x.name); }, k * 400); });
      say('✅ บันทึกรูปแล้ว ' + items.length + ' ไฟล์ (ดูในโฟลเดอร์ดาวน์โหลด)');
    }).catch(function (e) { say('⚠ ' + (e && e.message || e)); });
  }

  /* ---------- button + small menu (re-added whenever the board re-renders) ---------- */
  function closeMenu() { var m = q('#icShotMenu'); if (m) m.remove(); }
  function openMenu(btn) {
    closeMenu(); var s = load(); if (!s) return;
    var m = D.createElement('div'); m.id = 'icShotMenu'; m.className = 'ic-shotmenu'; m.setAttribute('role', 'menu');
    var cur = s.lines.filter(function (l) { return l.id === curLine(s); })[0];
    m.innerHTML = '<button type="button" role="menuitem" data-sh="one">📷 ไลน์นี้ (' + (cur ? cur.name : '') + ')</button>' + (s.lines.length > 1 ? '<button type="button" role="menuitem" data-sh="all">🗂 ทุกไลน์ (' + s.lines.length + ' รูป)</button>' : '');
    btn.parentNode.insertBefore(m, btn.nextSibling);
    var first = q('button', m); if (first) first.focus();
  }
  function ensure() {
    var mon = q('#icBoard .ic-mon'); if (!mon || q('.ic-shot', mon)) return;
    var b = D.createElement('button'); b.type = 'button'; b.className = 'btn-g ic-shot'; b.setAttribute('aria-haspopup', 'menu'); b.textContent = '📷 บันทึกรูป';
    b.title = 'บันทึกรูปสรุป Initial control ลงเครื่อง / ส่งต่อจากมือถือ'; mon.insertBefore(b, mon.firstChild);
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.ic-shot'), o = e.target.closest && e.target.closest('#icShotMenu [data-sh]');
    if (b) { if (q('#icShotMenu')) closeMenu(); else openMenu(b); return; }
    if (o) { var w = o.getAttribute('data-sh'); closeMenu(); save(w); return; }
    closeMenu();
  });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && q('#icShotMenu')) { closeMenu(); var b = q('.ic-shot'); if (b) b.focus(); } });
  var tm = 0;
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; try { ensure(); } catch (e) { /* ignore */ } }, 200); }
  function start() { new MutationObserver(sched).observe(D.body, { childList: true, subtree: true }); sched(); }
  W.__qeInitShare247api = { draw: draw, calc: calc };
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
