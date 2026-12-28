/* dashboard-v301: same as dashboard-v253.js plus:
   - Chart filter uses the corrected status (data-st254: Delay = past due) instead of the raw text; same label in the saved picture
   - Redraws once when the background modules finish loading (qe98:planning-ready) while the Dashboard is open
   - Phone: stacked bars / Pareto also as HTML rows; month names under the trend; full module names under Pareto
   Rollback: swap back to dashboard-v253.js in index.html.
   --- dashboard-v253: QE Executive Dashboard (#qeDash, built by core) — upgrades dashboard-v249.js:
   - Smooth 60fps draw-in animations (matched with v252/v253 Control Room concept; off with .tm-off / reduced motion)
   - Readable tooltip on bars / donut / trend points AND Pareto bars
   - Click bar segment, donut slice, legend item, or trend point to filter "รายละเอียดที่ต้องติดตาม" table (click again or ✕ to clear)
   - "📷 บันทึกรูป": complete PNG export including KPIs, Donut (สัดส่วนสถานะ), Pareto (พาเรโต้), Stacked Bar (สถานะตามหมวด), Trend, and visible table rows (≤12)
   Read-only on data; table filtered with hidden attribute only. Rollback: swap dashboard-v253.js back to dashboard-v249.js in index.html. */
(function () {
  'use strict';
  if (window.__qeDash253) return;
  window.__qeDash253 = true;
  window.__qeDash249 = true;

  var D = document, W = window;
  var ST = { done: 'Done', progress: 'In Progress', delay: 'Delay', blocked: 'Blocked' };
  var NORM = { done: 'done', progress: 'inprogress', delay: 'delay', blocked: 'blocked' };
  var F = { cat: '', st: '', ym: '' }, lastSig = '', playT = 0;

  var RAW = { onplan: 'inprogress', done: 'done', delay: 'delay', blocked: 'blocked' };
  var RAWTH = { onplan: 'On-plan', done: 'Done', delay: 'Delay', blocked: 'Blocked' };
  var MON = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  function q(s, r) { return (r || D).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function say(t) { try { if (typeof toast === 'function') toast(t); } catch (e) { /* ignore */ } }
  function root() { var d = D.getElementById('qeDash'); return d && d.classList.contains('open') ? d : null; }

  /* ---------- tooltip data + filter keys ---------- */
  function prepare(dash) {
    var bar = q('#qdBar svg', dash);
    if (bar) qa('rect', bar).forEach(function (r) {
      var t = q('title', r), m = t && /^(\w+):\s*(\d+)/.exec(t.textContent || ''); if (!m) return;
      var prev = r.previousElementSibling, cat = '';
      while (prev) { if (prev.tagName.toLowerCase() === 'text' && prev.getAttribute('text-anchor') === 'end') { cat = prev.textContent.trim(); break; } prev = prev.previousElementSibling; }
      var y = r.getAttribute('y'), tot = 0;
      qa('rect', bar).forEach(function (x) { if (x.getAttribute('y') === y) { var mm = /:\s*(\d+)/.exec((q('title', x) || {}).textContent || x.getAttribute('data-n') || ''); tot += mm ? +mm[1] : +x.getAttribute('data-n') || 0; } });
      r.setAttribute('data-n', m[2]);
      r.setAttribute('data-dq', 'bar'); r.setAttribute('data-cat', cat); r.setAttribute('data-st', m[1]); r.__tot = tot;
    });
    if (bar) qa('rect[data-dq="bar"]', bar).forEach(function (r) {
      var y = r.getAttribute('y'), tot = 0;
      qa('rect[data-dq="bar"]', bar).forEach(function (x) { if (x.getAttribute('y') === y) tot += +x.getAttribute('data-n') || 0; });
      var n = +r.getAttribute('data-n'), key = r.getAttribute('data-st');
      r.setAttribute('data-t', r.getAttribute('data-cat') + '\n' + (ST[key] || key) + ' · ' + n + ' รายการ' + (tot ? ' (' + Math.round(n / tot * 100) + '% ของหมวด)' : ''));
      r.setAttribute('aria-label', r.getAttribute('data-t').replace('\n', ' · ')); r.setAttribute('tabindex', '0'); r.setAttribute('role', 'button');
      var t = q('title', r); if (t) t.remove();
    });

    var circles = qa('#qdDonut svg circle', dash), legend = qa('#qdLegend > span', dash);
    circles.forEach(function (c, i) {
      var sp = legend[i]; if (!sp) return;
      var m = /^\s*(\w+)\s+(\d+)/.exec(sp.textContent || ''), pc = q('b', sp);
      if (!m) return;
      c.setAttribute('data-dq', 'donut'); c.setAttribute('data-st', m[1]); c.setAttribute('tabindex', '0'); c.setAttribute('role', 'button');
      c.setAttribute('data-t', (ST[m[1]] || m[1]) + ' · ' + m[2] + ' รายการ' + (pc ? ' (' + pc.textContent.trim() + ')' : ''));
      c.setAttribute('aria-label', c.getAttribute('data-t'));
    });
    legend.forEach(function (sp) {
      var m = /^\s*(\w+)\s+\d+/.exec(sp.textContent || '');
      if (m) { sp.setAttribute('data-dq', 'legend'); sp.setAttribute('data-st', m[1]); sp.setAttribute('tabindex', '0'); sp.setAttribute('role', 'button'); }
    });

    qa('#qdPareto svg rect', dash).forEach(function (r) {
      var t = q('title', r);
      if (t) {
        var txt = (t.textContent || '').trim();
        if (txt) { r.setAttribute('data-t', txt.replace(' · ', '\n')); r.setAttribute('aria-label', txt); r.setAttribute('tabindex', '0'); }
        t.remove();
      }
    });
    var pl = q('#qdPareto svg polyline', dash);
    if (pl && !pl.getAttribute('pathLength')) pl.setAttribute('pathLength', '1');

    qa('#qdTrend svg circle', dash).forEach(function (c) {
      var t = q('title', c), m = t && /^(\d{4}-\d{2}):\s*(\d+)/.exec(t.textContent || ''); if (!m) return;
      c.setAttribute('data-dq', 'trend'); c.setAttribute('data-ym', m[1]);
      c.setAttribute('data-t', 'เดือน ' + m[1] + ' · ' + m[2] + ' รายการที่มีวันกำหนด');
      c.setAttribute('aria-label', c.getAttribute('data-t')); c.setAttribute('tabindex', '0'); c.setAttribute('role', 'button');
      t.remove();
    });
    var tr = q('#qdTrend svg polyline', dash);
    if (tr && !tr.getAttribute('pathLength')) tr.setAttribute('pathLength', '1');
  }

  /* v301: phone rows + readable labels (write only when changed) */
  function setHtml(box, cls, html) {
    var e = q('.' + cls, box);
    if (!html) { if (e) e.remove(); return; }
    if (!e) { e = D.createElement('div'); e.className = cls; box.appendChild(e); }
    if (e.__k !== html) { e.__k = html; e.innerHTML = html; }
  }
  function phoneRows(dash) {
    var box = q('#qdBar', dash), cats = {}, order = [];
    if (box) {
      qa('svg rect[data-dq="bar"]', box).forEach(function (r) { var k = r.getAttribute('data-cat'); if (!cats[k]) { cats[k] = []; order.push(k); } cats[k].push(r); });
      setHtml(box, 'dq-bars', order.map(function (k) {
        var tot = cats[k].reduce(function (a, r) { return a + (+r.getAttribute('data-n') || 0); }, 0);
        return '<div class="dq-br"><b>' + esc(k) + '</b><span>' + tot + ' รายการ</span><div>' + cats[k].map(function (r) {
          var n = r.getAttribute('data-n');
          return '<button type="button" data-dq="bar" data-cat="' + esc(k) + '" data-st="' + esc(r.getAttribute('data-st')) + '" data-t="' + esc(r.getAttribute('data-t')) + '" aria-label="' + esc(r.getAttribute('aria-label')) + '" style="--n:' + (+n || 0) + ';--c:' + esc(r.getAttribute('fill')) + '">' + esc(n) + '</button>';
        }).join('') + '</div></div>';
      }).join(''));
    }
    var pb = q('#qdPareto', dash), ps = pb && q('svg', pb);
    if (pb) {
      var rs = ps ? qa('rect', ps) : [], tx = ps ? qa('text', ps) : [], mx = rs.reduce(function (a, r) { return Math.max(a, +r.getAttribute('height') || 0); }, 1);
      setHtml(pb, 'dq-plist', rs.map(function (r, i) {
        var nm = (r.getAttribute('data-t') || '').split('\n')[0], st = tx[i * 2 + 1] ? tx[i * 2 + 1].textContent : '', nt = tx[i * 2];
        if (nt && nm && !nt.__v301) {
          nt.__v301 = 1; var x = nt.getAttribute('x'), cut = nm.length > 9 ? nm.indexOf(' ', 2) : -1, last = nm.lastIndexOf(' ');
          if (cut > 0) { if (nm.slice(cut + 1, cut + 3) === '/ ') cut += 2; var p = [nm.slice(0, cut), nm.slice(cut)]; nt.textContent = ''; p.forEach(function (s, j) { var t = D.createElementNS('http://www.w3.org/2000/svg', 'tspan'); t.setAttribute('x', x); if (j) t.setAttribute('dy', '14'); t.textContent = s; nt.appendChild(t); }); }
          else nt.textContent = nm;
          if (tx[i * 2 + 1]) tx[i * 2 + 1].setAttribute('y', '238');
        }
        return '<div class="dq-pr" style="--c:' + esc(r.getAttribute('fill')) + ';--w:' + Math.round((+r.getAttribute('height') || 0) / mx * 100) + '%"><span>' + esc(nm) + '</span><i></i><b>' + esc(st) + '</b></div>';
      }).join(''));
    }
    var cs = qa('#qdTrend svg circle[data-ym]', dash), tt = qa('#qdTrend svg text', dash);
    cs.forEach(function (c, i) { var t = tt[i]; if (t && /^\d\d$/.test(t.textContent)) t.textContent = MON[+t.textContent - 1] || t.textContent; });
  }

  /* ---------- filter ---------- */
  function rowsOf(dash) { return qa('#qdTable tbody tr', dash); }
  function apply(dash) {
    var rows = rowsOf(dash), shown = 0, any = !!(F.cat || F.st || F.ym);
    rows.forEach(function (tr) {
      var tds = tr.children;
      var cat = (tds[1] && tds[1].textContent || '').trim();
      var pill = q('.qd-pill', tr);
      var st = ((pill ? pill.textContent : tds[3] && tds[3].textContent) || '').toLowerCase().replace(/\s+/g, '');
      var fx = pill && pill.getAttribute('data-st254'); if (fx && RAW[fx]) st = RAW[fx];
      var due = (tds[4] && tds[4].textContent || '').trim();
      var ok = (!F.cat || cat === F.cat) && (!F.st || st === NORM[F.st] || st.indexOf(F.st) >= 0) && (!F.ym || due.slice(0, 7) === F.ym);
      if (tr.hidden === ok) tr.hidden = !ok;
      if (ok) shown++;
    });
    dash.classList.toggle('dq-filtering', any);
    qa('[data-dq]', dash).forEach(function (e) {
      var k = e.getAttribute('data-dq'), sel = false;
      if (any) {
        if (k === 'bar') sel = (!F.cat || e.getAttribute('data-cat') === F.cat) && (!F.st || e.getAttribute('data-st') === F.st) && !F.ym;
        else if (k === 'donut' || k === 'legend') sel = !!F.st && e.getAttribute('data-st') === F.st && !F.cat && !F.ym;
        else if (k === 'trend') sel = !!F.ym && e.getAttribute('data-ym') === F.ym && !F.cat && !F.st;
      }
      e.classList.toggle('dq-sel', sel);
    });
    var tbl = q('#qdTable', dash), card = tbl && tbl.closest('.qd-card'), chip = q('.dq-chip', dash);
    if (!any) { if (chip) chip.remove(); return; }
    if (!card) return;
    var parts = [];
    if (F.cat) parts.push('หมวด: ' + esc(F.cat));
    if (F.st) parts.push('สถานะ: ' + esc(ST[F.st] || F.st));
    if (F.ym) parts.push('เดือน: ' + esc(F.ym));
    var html = '<span>กรองจากกราฟ · ' + parts.join(' · ') + ' · แสดง ' + shown + ' จาก ' + rows.length + ' รายการ' + (shown === 0 ? ' <i>(ตารางนี้แสดงเฉพาะงานที่ยังไม่เสร็จ)</i>' : '') + '</span><button type="button" data-dq-clear aria-label="ล้างตัวกรองจากกราฟ">✕ ล้าง</button>';
    if (!chip) { chip = D.createElement('div'); chip.className = 'dq-chip'; chip.setAttribute('role', 'status'); tbl.parentNode.insertBefore(chip, tbl); }
    if (chip.getAttribute('data-k') !== html) { chip.setAttribute('data-k', html); chip.innerHTML = html; }
  }
  function toggle(e, dash) {
    var k = e.getAttribute('data-dq');
    if (k === 'bar') { var c = e.getAttribute('data-cat'), s = e.getAttribute('data-st'); if (F.cat === c && F.st === s && !F.ym) F = { cat: '', st: '', ym: '' }; else F = { cat: c, st: s, ym: '' }; }
    else if (k === 'donut' || k === 'legend') { var s2 = e.getAttribute('data-st'); if (F.st === s2 && !F.cat && !F.ym) F = { cat: '', st: '', ym: '' }; else F = { cat: '', st: s2, ym: '' }; }
    else if (k === 'trend') { var y = e.getAttribute('data-ym'); if (F.ym === y && !F.cat && !F.st) F = { cat: '', st: '', ym: '' }; else F = { cat: '', st: '', ym: y }; }
    apply(dash);
    var t = q('#qdTable', dash);
    if (t && (F.cat || F.st || F.ym)) { try { t.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (x) { /* ignore */ } }
  }

  /* ---------- tooltip ---------- */
  var tip = null;
  function tipEl() { if (!tip) { tip = D.createElement('div'); tip.className = 'dq-tip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true; D.body.appendChild(tip); } return tip; }
  function showTip(e, x, y) {
    var t = tipEl(), txt = e.getAttribute('data-t'); if (!txt) return;
    var h = txt.split('\n').map(function (l, i) { return i === 0 && txt.indexOf('\n') >= 0 ? '<b>' + esc(l) + '</b>' : esc(l); }).join('<br>');
    if (t.getAttribute('data-k') !== h) { t.setAttribute('data-k', h); t.innerHTML = h; }
    t.hidden = false;
    var r = t.getBoundingClientRect(), nx = Math.min(Math.max(8, x + 14), innerWidth - r.width - 8), ny = y - r.height - 12;
    if (ny < 8) ny = y + 18;
    t.style.left = nx + 'px'; t.style.top = ny + 'px';
  }
  function hideTip() { if (tip) tip.hidden = true; }
  D.addEventListener('mouseover', function (ev) { var e = ev.target.closest && ev.target.closest('#qeDash [data-t]'); if (e) showTip(e, ev.clientX, ev.clientY); });
  D.addEventListener('mousemove', function (ev) { if (tip && !tip.hidden) { var e = ev.target.closest && ev.target.closest('#qeDash [data-t]'); if (e) showTip(e, ev.clientX, ev.clientY); else hideTip(); } });
  D.addEventListener('mouseout', function (ev) { if (ev.target.closest && ev.target.closest('#qeDash [data-t]')) hideTip(); });
  D.addEventListener('focusin', function (ev) { var e = ev.target.closest && ev.target.closest('#qeDash [data-t]'); if (e) { var r = e.getBoundingClientRect(); showTip(e, r.left + r.width / 2, r.top); } });
  D.addEventListener('focusout', hideTip);
  D.addEventListener('click', function (ev) {
    var dash = root(); if (!dash || !dash.contains(ev.target)) return;
    if (ev.target.closest('[data-dq-clear]')) { F = { cat: '', st: '', ym: '' }; apply(dash); return; }
    if (ev.target.closest('.dq-shot')) { var b = ev.target.closest('.dq-shot'); save(dash, b); return; }
    var e = ev.target.closest('[data-dq]'); if (e) toggle(e, dash);
  });
  D.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    var e = ev.target.closest && ev.target.closest('#qeDash [data-dq]');
    if (e) { ev.preventDefault(); toggle(e, root()); }
  });

  /* ---------- extract Donut & Pareto from live SVG ---------- */
  function readDonut(dash) {
    var leg = qa('#qdLegend > span', dash);
    var items = [];
    leg.forEach(function (sp) {
      var d = q('.qd-dot', sp);
      var raw = sp.textContent.replace(/\s+/g, ' ').trim();
      var m = /^(\w+)\s+(\d+)/.exec(raw);
      if (!m) return;
      items.push({ key: m[1], label: ST[m[1]] || m[1], n: +m[2] || 0, c: (d && d.style.background) || '#94a3b8' });
    });
    var total = items.reduce(function (a, x) { return a + x.n; }, 0);
    return { items: items, total: total };
  }
  function readPareto(dash) {
    var svg = q('#qdPareto svg', dash);
    if (!svg) return { bars: [], pts: [] };
    var rects = qa('rect', svg), texts = qa('text', svg), bars = [];
    rects.forEach(function (r, idx) {
      var h = parseFloat(r.getAttribute('height')) || 0;
      var fill = r.getAttribute('fill') || '#6366f1';
      var name = texts[idx * 2] ? texts[idx * 2].textContent.trim() : '';
      var badge = texts[idx * 2 + 1] ? texts[idx * 2 + 1].textContent.trim() : '';
      bars.push({ name: name, badge: badge, h: h, c: fill });
    });
    var pl = q('polyline', svg), pts = [];
    if (pl) {
      (pl.getAttribute('points') || '').trim().split(/\s+/).forEach(function (pair) {
        var xy = pair.split(',');
        if (xy.length === 2) {
          var yv = parseFloat(xy[1]);
          if (isFinite(yv)) pts.push(Math.max(0, Math.min(1, (190 - yv) / 145)));
        }
      });
    }
    return { bars: bars, pts: pts };
  }

  /* ---------- save picture (KPIs + Donut + Pareto + Category Bars + Trend + Table) ---------- */
  var FONT = '"Segoe UI","Noto Sans Thai","Leelawadee UI",Tahoma,sans-serif';
  function draw(dash) {
    var Wd = 1200, P = 24, IW = Wd - P * 2, SC = 2;
    var kp = qa('#qdKpis .qd-kpi', dash).map(function (k) {
      var sp = qa('span', k), b = q('b', k);
      return { l: sp[0] ? sp[0].textContent.trim() : '', v: b ? b.textContent.trim() : '', u: sp[1] ? sp[1].textContent.trim() : '', c: (k.getAttribute('style') || '').replace(/.*--ac:\s*([^;]+).*/, '$1').trim() || '#6366f1' };
    });
    var bar = q('#qdBar svg', dash), rowsB = [], cats = {};
    if (bar) qa('rect[data-dq="bar"]', bar).forEach(function (r) { var k = r.getAttribute('data-cat'); (cats[k] = cats[k] || []).push({ st: r.getAttribute('data-st'), n: +r.getAttribute('data-n') || 0, c: r.getAttribute('fill') || '#6366f1' }); });
    Object.keys(cats).forEach(function (k) { rowsB.push({ name: k, segs: cats[k] }); });
    var donut = readDonut(dash);
    var pareto = readPareto(dash);
    var hasVizRow = donut.total > 0 || pareto.bars.length > 0;
    var vizH = hasVizRow ? 256 : 0;
    var tr = qa('#qdTrend svg circle[data-dq="trend"]', dash).map(function (c) { return { ym: c.getAttribute('data-ym'), n: +(/·\s*(\d+)/.exec(c.getAttribute('data-t') || '') || [0, 0])[1] }; });
    var tb = rowsOf(dash).filter(function (r) { return !r.hidden; }), shownRows = tb.slice(0, 12);
    var catH = 40 + rowsB.length * 34 + 16;
    var H = 18 + 92 + 12 + 78 + (hasVizRow ? 12 + vizH : 0) + 12 + catH + 12 + 30 + 12 + 34 + shownRows.length * 30 + 34 + 30;

    var cv = D.createElement('canvas'); cv.width = Wd * SC; cv.height = H * SC;
    var c = cv.getContext('2d'); c.scale(SC, SC);
    function rr(x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    }
    function tx(t, x, y, size, col, wt, al) { c.font = (wt || 500) + ' ' + size + 'px ' + FONT; c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(t, x, y); }
    function fit(t, w, size, wt) { c.font = (wt || 500) + ' ' + size + 'px ' + FONT; t = String(t || ''); if (c.measureText(t).width <= w) return t; while (t.length > 1 && c.measureText(t + '…').width > w) t = t.slice(0, -1); return t + '…'; }

    c.fillStyle = '#f5f7ff'; c.fillRect(0, 0, Wd, H);

    /* Header */
    var y = 18, g = c.createLinearGradient(P, y, P + IW, y + 92);
    g.addColorStop(0, '#e0e7ff'); g.addColorStop(0.6, '#c7d2fe'); g.addColorStop(1, '#bae6fd');
    c.fillStyle = g; rr(P, y, IW, 92, 18); c.fill();
    tx('QE Executive Dashboard', P + 22, y + 42, 28, '#1e1b4b', 800);
    var st = q('#qdStamp', dash), sel = q('#qdCategory', dash);
    tx(fit((sel && sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].textContent : '') + ' · ' + (st ? st.textContent.replace(/\s+/g, ' ').trim() : ''), IW - 60, 14, 600), P + 22, y + 70, 14, '#475569', 600);
    if (F.cat || F.st || F.ym) tx('กรอง: ' + [F.cat, ST[F.st] || F.st, F.ym].filter(Boolean).join(' · '), P + IW - 22, y + 42, 15, '#4338ca', 800, 'right');
    y += 92 + 12;

    /* KPIs */
    var kw = (IW - 50) / 6;
    kp.slice(0, 6).forEach(function (k, i) {
      var x = P + i * (kw + 10);
      c.fillStyle = '#fff'; rr(x, y, kw, 78, 12); c.fill();
      c.strokeStyle = '#e2e8f0'; c.lineWidth = 1; c.stroke();
      c.fillStyle = k.c; rr(x, y, 6, 78, 3); c.fill();
      tx(fit(k.l, kw - 24, 12.5, 700), x + 16, y + 24, 12.5, '#64748b', 700);
      tx(k.v, x + 16, y + 54, 26, '#1e293b', 800);
      tx(fit(k.u, kw - 24, 11.5, 500), x + 16, y + 70, 11.5, '#64748b', 500);
    });
    y += 78 + 12;

    /* Donut + Pareto row */
    if (hasVizRow) {
      var dw = 420, gap = 12, pw = IW - dw - gap;
      /* Left: Donut card */
      c.fillStyle = '#fff'; rr(P, y, dw, vizH, 14); c.fill();
      c.strokeStyle = '#e2e8f0'; c.lineWidth = 1; c.stroke();
      tx('สัดส่วนสถานะ (Donut)', P + 18, y + 26, 14, '#1e1b4b', 800);
      if (donut.total > 0) {
        var cx = P + 114, cy = y + 144, rad = 66, ang = -Math.PI / 2;
        c.lineWidth = 24;
        donut.items.forEach(function (it) {
          if (!it.n) return;
          var sweep = (it.n / donut.total) * Math.PI * 2;
          c.beginPath(); c.strokeStyle = it.c; c.arc(cx, cy, rad, ang, ang + sweep); c.stroke();
          ang += sweep;
        });
        c.lineWidth = 1;
        tx(String(donut.total), cx, cy + 4, 28, '#1e1b4b', 800, 'center');
        tx('รายการ', cx, cy + 23, 12, '#64748b', 600, 'center');
        var ly = y + 78;
        donut.items.forEach(function (it) {
          var pct = Math.round(it.n / donut.total * 100);
          c.fillStyle = it.c; rr(P + 214, ly - 10, 12, 12, 3); c.fill();
          tx(it.label, P + 234, ly, 12.5, '#334155', 700);
          tx(it.n + ' (' + pct + '%)', P + dw - 18, ly, 12.5, '#1e293b', 800, 'right');
          ly += 34;
        });
      } else {
        tx('ยังไม่มีข้อมูล', P + dw / 2, y + 140, 13, '#94a3b8', 600, 'center');
      }

      /* Right: Pareto card */
      var px = P + dw + gap;
      c.fillStyle = '#fff'; rr(px, y, pw, vizH, 14); c.fill();
      c.strokeStyle = '#e2e8f0'; c.lineWidth = 1; c.stroke();
      tx('พาเรโต้ตามความเร่งด่วน (Pareto)', px + 18, y + 26, 14, '#1e1b4b', 800);
      if (pareto.bars.length > 0) {
        var bx0 = px + 24, bwTot = pw - 48, baseY = y + 198, maxBarH = 138;
        var slot = bwTot / pareto.bars.length, bw = Math.min(54, slot * 0.64);
        var maxH = Math.max.apply(null, pareto.bars.map(function (b) { return b.h; }).concat([1]));
        c.strokeStyle = '#e2e8f0'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(bx0, baseY); c.lineTo(bx0 + bwTot, baseY); c.stroke();
        var linePts = [];
        pareto.bars.forEach(function (b, i) {
          var bh = Math.max(4, (b.h / maxH) * maxBarH);
          var x = bx0 + i * slot + (slot - bw) / 2;
          c.fillStyle = b.c; rr(x, baseY - bh, bw, bh, 6); c.fill();
          tx(fit(b.name, slot - 4, 11, 700), x + bw / 2, baseY + 17, 11, '#334155', 700, 'center');
          tx(b.badge, x + bw / 2, baseY + 33, 10.5, b.c, 700, 'center');
          if (pareto.pts[i] != null) linePts.push({ x: x + bw / 2, y: baseY - pareto.pts[i] * maxBarH });
        });
        if (linePts.length > 1) {
          c.strokeStyle = '#334155'; c.lineWidth = 2.4;
          c.beginPath();
          linePts.forEach(function (pt, i) { if (i === 0) c.moveTo(pt.x, pt.y); else c.lineTo(pt.x, pt.y); });
          c.stroke();
          linePts.forEach(function (pt) {
            c.fillStyle = '#fff'; c.beginPath(); c.arc(pt.x, pt.y, 4, 0, Math.PI * 2); c.fill();
            c.strokeStyle = '#334155'; c.lineWidth = 2; c.stroke();
          });
          c.lineWidth = 1;
        }
      } else {
        tx('ยังไม่มีข้อมูลสถานะจากหน้าต้นทาง', px + pw / 2, y + 140, 13, '#94a3b8', 600, 'center');
      }
      y += vizH + 12;
    }

    /* Stacked bar by category */
    c.fillStyle = '#fff'; rr(P, y, IW, catH, 14); c.fill();
    c.strokeStyle = '#e2e8f0'; c.lineWidth = 1; c.stroke();
    tx('สถานะงานตามหมวด', P + 18, y + 26, 14, '#1e1b4b', 800);
    var lx = P + IW - 18;
    donut.items.slice().reverse().forEach(function (l) {
      var lbl = l.label + ' ' + l.n;
      c.font = '600 12px ' + FONT; var w = c.measureText(lbl).width;
      tx(lbl, lx, y + 26, 12, '#475569', 600, 'right');
      c.fillStyle = l.c; c.fillRect(lx - w - 16, y + 17, 10, 10);
      lx -= w + 34;
    });
    rowsB.forEach(function (rw, i) {
      var yy = y + 44 + i * 34, tot = rw.segs.reduce(function (a, s) { return a + s.n; }, 0) || 1;
      var x0 = P + 190, bw2 = IW - 190 - 90, x = x0;
      tx(fit(rw.name, 160, 13, 700), P + 176, yy + 17, 13, '#334155', 700, 'right');
      rw.segs.forEach(function (s) {
        var w = bw2 * s.n / tot;
        c.fillStyle = s.c; c.fillRect(x, yy, w, 22);
        if (w > 26) tx(String(s.n), x + w / 2, yy + 16, 12, '#fff', 800, 'center');
        x += w;
      });
      tx(String(tot), x0 + bw2 + 12, yy + 17, 13, '#334155', 800);
    });
    y += catH + 12;

    /* Trend summary */
    tx('แนวโน้มตามกำหนด: ' + (tr.length ? tr.map(function (t) { return t.ym + ' = ' + t.n; }).join('   ') : '–'), P + 4, y + 18, 12.5, '#475569', 600);
    y += 30 + 12;

    /* Detail table */
    c.fillStyle = '#fff'; rr(P, y, IW, 34 + shownRows.length * 30 + 4, 14); c.fill();
    c.strokeStyle = '#e2e8f0'; c.stroke();
    tx('รายละเอียดที่ต้องติดตาม' + (tb.length > shownRows.length ? ' · แสดง ' + shownRows.length + ' จาก ' + tb.length : ''), P + 18, y + 24, 14, '#1e1b4b', 800);
    shownRows.forEach(function (r, i) {
      var yy = y + 34 + i * 30;
      var t = qa('td', r).map(function (td) { var cl = td.cloneNode(true); qa('i', cl).forEach(function (x) { x.remove(); }); return cl.textContent.replace(/\s+/g, ' ').trim(); });
      c.fillStyle = i % 2 ? '#f8faff' : '#fff'; c.fillRect(P + 8, yy, IW - 16, 30);
      tx(fit(t[0], 560, 12.5, 600), P + 18, yy + 20, 12.5, '#1e293b', 600);
      tx(fit(t[1], 110, 12, 500), P + 600, yy + 20, 12, '#475569', 500);
      tx(fit(t[2], 110, 12, 500), P + 720, yy + 20, 12, '#475569', 500);
      var pl2 = q('.qd-pill', r), fx2 = pl2 && pl2.getAttribute('data-st254'); if (fx2 && RAWTH[fx2]) t[3] = RAWTH[fx2];
      tx(t[3], P + 840, yy + 20, 12, '#4338ca', 700);
      tx(t[4], P + IW - 18, yy + 20, 12, '#475569', 500, 'right');
    });
    tx('ข้อมูลจาก QE Tracker · QE Executive Dashboard · ' + new Date().toLocaleString('th-TH'), Wd / 2, H - 12, 12, '#94a3b8', 500, 'center');
    return cv;
  }

  function save(dash) {
    say('📷 กำลังสร้างรูป…');
    try {
      var cv = draw(dash), d = new Date();
      var name = 'QE_Executive_Dashboard_' + d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '.png';
      cv.toBlob(function (b) {
        if (!b) { say('⚠ สร้างรูปไม่สำเร็จ'); return; }
        var f = new File([b], name, { type: 'image/png' });
        var mobile = W.matchMedia && W.matchMedia('(pointer:coarse)').matches;
        function dl() {
          var a = D.createElement('a'), u = URL.createObjectURL(b);
          a.href = u; a.download = name; D.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
          say('✅ บันทึกรูปแล้ว (ดูในโฟลเดอร์ดาวน์โหลด)');
        }
        if (mobile && navigator.canShare && navigator.canShare({ files: [f] }) && navigator.share) {
          navigator.share({ files: [f], title: 'QE Executive Dashboard' }).then(function () { say('✅ ส่งรูปแล้ว'); }, function (e) { if (e && e.name !== 'AbortError') dl(); });
        } else dl();
      }, 'image/png');
    } catch (e) { say('⚠ ' + (e && e.message || e)); }
  }

  /* ---------- wiring ---------- */
  function ensureBtn(dash) {
    if (q('.dq-shot', dash)) return;
    var pr = q('#qdPrint', dash); if (!pr) return;
    var b = D.createElement('button');
    b.type = 'button'; b.className = pr.className + ' dq-shot';
    b.textContent = '📷 บันทึกรูป';
    b.title = 'บันทึกรูปสรุป Dashboard (ครบ KPI · Donut · Pareto · กราฟแท่ง · ตาราง)';
    pr.parentNode.insertBefore(b, pr);
  }
  function play(dash) {
    dash.classList.add('dq-in');
    clearTimeout(playT);
    playT = setTimeout(function () { dash.classList.remove('dq-in'); }, 1450);
  }
  function run() {
    var dash = root();
    if (!dash) { lastSig = ''; if (F.cat || F.st || F.ym) F = { cat: '', st: '', ym: '' }; hideTip(); return; }
    var sig = (q('#qdKpis', dash) || {}).innerText + '|' + rowsOf(dash).length + '|' + ((q('#qdCategory', dash) || {}).value || '') + '|' + ((q('#qdStamp', dash) || {}).textContent || '');
    var fresh = sig !== lastSig;
    prepare(dash); phoneRows(dash); ensureBtn(dash);
    if (fresh) { lastSig = sig; play(dash); }
    apply(dash);
  }
  var tm = 0, dashObs = null, dashTarget = null;
  function watchDash() {
    var d = D.getElementById('qeDash');
    if (d && dashTarget !== d) {
      if (dashObs) dashObs.disconnect();
      dashTarget = d;
      dashObs = new MutationObserver(sched);
      dashObs.observe(d, { attributes: true, attributeFilter: ['class'] });
    }
  }
  function sched() { watchDash(); if (tm) return; tm = setTimeout(function () { tm = 0; try { run(); } catch (e) { /* ignore */ } }, 90); }
  function start() {
    new MutationObserver(sched).observe(D.body, { childList: true, subtree: true });
    sched();
  }
  /* v301: numbers were drawn before mission/hoshin/mainjobs/report modules were ready → draw once more */
  W.addEventListener('qe98:planning-ready', function () { setTimeout(function () { var dash = root(), b = dash && q('#qdRefresh', dash); if (b) b.click(); }, 60); });
  W.__qeDash253api = { draw: draw, state: function () { return F; } };
  W.__qeDash249api = W.__qeDash253api;
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
