/* dashboard-v249: QE Executive Dashboard (#qeDash, built by core) gets
   - charts that draw themselves when the dashboard opens or is refreshed (CSS, once, ≤1.1 s; off with .tm-off / reduced motion)
   - a readable tooltip on bars / donut / trend points (native <title> is moved to data-t so it does not double up)
   - click a bar segment, donut slice, legend item or trend point to filter the "รายละเอียดที่ต้องติดตาม" table (click again or ✕ to clear)
   - "📷 บันทึกรูป": one PNG of the current dashboard view (KPIs, status bars, donut, visible table rows)
   Read-only on the data; the table is filtered with the hidden attribute only. Rollback: remove the <script> line from index.html. */
(function () {
  'use strict';
  if (window.__qeDash249) return; window.__qeDash249 = true;
  var D = document, W = window, ST = { done: 'Done', progress: 'In Progress', delay: 'Delay', blocked: 'Blocked' }, NORM = { done: 'done', progress: 'inprogress', delay: 'delay', blocked: 'blocked' };
  var F = { cat: '', st: '', ym: '' }, lastSig = '', playT = 0;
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
      var y = r.getAttribute('y'), tot = 0; qa('rect', bar).forEach(function (x) { if (x.getAttribute('y') === y) { var mm = /:\s*(\d+)/.exec((q('title', x) || {}).textContent || x.getAttribute('data-n') || ''); tot += mm ? +mm[1] : +x.getAttribute('data-n') || 0; } });
      r.setAttribute('data-n', m[2]);
      r.setAttribute('data-dq', 'bar'); r.setAttribute('data-cat', cat); r.setAttribute('data-st', m[1]); r.__tot = tot;
    });
    if (bar) qa('rect[data-dq="bar"]', bar).forEach(function (r) {
      var y = r.getAttribute('y'), tot = 0; qa('rect[data-dq="bar"]', bar).forEach(function (x) { if (x.getAttribute('y') === y) tot += +x.getAttribute('data-n') || 0; });
      var n = +r.getAttribute('data-n'), key = r.getAttribute('data-st');
      r.setAttribute('data-t', r.getAttribute('data-cat') + '\n' + (ST[key] || key) + ' · ' + n + ' รายการ' + (tot ? ' (' + Math.round(n / tot * 100) + '% ของหมวด)' : ''));
      r.setAttribute('aria-label', r.getAttribute('data-t').replace('\n', ' · ')); r.setAttribute('tabindex', '0'); r.setAttribute('role', 'button');
      var t = q('title', r); if (t) t.remove();
    });
    var circles = qa('#qdDonut svg circle', dash), legend = qa('#qdLegend > span', dash);
    circles.forEach(function (c, i) {
      var sp = legend[i]; if (!sp) return; var m = /^\s*(\w+)\s+(\d+)/.exec(sp.textContent || ''), pc = q('b', sp);
      if (!m) return; c.setAttribute('data-dq', 'donut'); c.setAttribute('data-st', m[1]); c.setAttribute('tabindex', '0'); c.setAttribute('role', 'button');
      c.setAttribute('data-t', (ST[m[1]] || m[1]) + ' · ' + m[2] + ' รายการ' + (pc ? ' (' + pc.textContent.trim() + ')' : '')); c.setAttribute('aria-label', c.getAttribute('data-t'));
    });
    legend.forEach(function (sp) { var m = /^\s*(\w+)\s+\d+/.exec(sp.textContent || ''); if (m) { sp.setAttribute('data-dq', 'legend'); sp.setAttribute('data-st', m[1]); sp.setAttribute('tabindex', '0'); sp.setAttribute('role', 'button'); } });
    qa('#qdTrend svg circle', dash).forEach(function (c) {
      var t = q('title', c), m = t && /^(\d{4}-\d{2}):\s*(\d+)/.exec(t.textContent || ''); if (!m) return;
      c.setAttribute('data-dq', 'trend'); c.setAttribute('data-ym', m[1]); c.setAttribute('data-t', 'เดือน ' + m[1] + ' · ' + m[2] + ' รายการที่มีวันกำหนด'); c.setAttribute('aria-label', c.getAttribute('data-t')); c.setAttribute('tabindex', '0'); c.setAttribute('role', 'button'); t.remove();
    });
    var tr = q('#qdTrend svg polyline', dash); if (tr && !tr.getAttribute('pathLength')) tr.setAttribute('pathLength', '1');
  }

  /* ---------- filter ---------- */
  function rowsOf(dash) { return qa('#qdTable tbody tr', dash); }
  function apply(dash) {
    var rows = rowsOf(dash), shown = 0, any = !!(F.cat || F.st || F.ym);
    rows.forEach(function (tr) {
      var tds = tr.children, cat = (tds[1] && tds[1].textContent || '').trim(), pill = q('.qd-pill', tr), st = ((pill ? pill.textContent : tds[3] && tds[3].textContent) || '').toLowerCase().replace(/\s+/g, ''), due = (tds[4] && tds[4].textContent || '').trim();
      var ok = (!F.cat || cat === F.cat) && (!F.st || st === NORM[F.st] || st.indexOf(F.st) >= 0) && (!F.ym || due.slice(0, 7) === F.ym);
      if (tr.hidden === ok) tr.hidden = !ok; if (ok) shown++;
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
    var parts = []; if (F.cat) parts.push('หมวด: ' + esc(F.cat)); if (F.st) parts.push('สถานะ: ' + esc(ST[F.st] || F.st)); if (F.ym) parts.push('เดือน: ' + esc(F.ym));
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
    var t = q('#qdTable', dash); if (t && (F.cat || F.st || F.ym)) { try { t.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (x) { /* ignore */ } }
  }

  /* ---------- tooltip ---------- */
  var tip = null;
  function tipEl() { if (!tip) { tip = D.createElement('div'); tip.className = 'dq-tip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true; D.body.appendChild(tip); } return tip; }
  function showTip(e, x, y) {
    var t = tipEl(), txt = e.getAttribute('data-t'); if (!txt) return;
    var h = txt.split('\n').map(function (l, i) { return i === 0 && txt.indexOf('\n') >= 0 ? '<b>' + esc(l) + '</b>' : esc(l); }).join('<br>');
    if (t.getAttribute('data-k') !== h) { t.setAttribute('data-k', h); t.innerHTML = h; }
    t.hidden = false; var r = t.getBoundingClientRect(), nx = Math.min(Math.max(8, x + 14), innerWidth - r.width - 8), ny = y - r.height - 12; if (ny < 8) ny = y + 18;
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
    if (ev.key !== 'Enter' && ev.key !== ' ') return; var e = ev.target.closest && ev.target.closest('#qeDash [data-dq]'); if (e) { ev.preventDefault(); toggle(e, root()); }
  });

  /* ---------- save picture ---------- */
  var FONT = '"Segoe UI","Noto Sans Thai","Leelawadee UI",Tahoma,sans-serif';
  function draw(dash) {
    var Wd = 1200, P = 24, IW = Wd - P * 2, SC = 2, kp = qa('#qdKpis .qd-kpi', dash).map(function (k) { var sp = qa('span', k), b = q('b', k); return { l: sp[0] ? sp[0].textContent.trim() : '', v: b ? b.textContent.trim() : '', u: sp[1] ? sp[1].textContent.trim() : '', c: (k.getAttribute('style') || '').replace(/.*--ac:\s*([^;]+).*/, '$1').trim() || '#6366f1' }; });
    var bar = q('#qdBar svg', dash), rowsB = [], cats = {};
    if (bar) qa('rect[data-dq="bar"]', bar).forEach(function (r) { var k = r.getAttribute('data-cat'); (cats[k] = cats[k] || []).push({ st: r.getAttribute('data-st'), n: +r.getAttribute('data-n') || 0, c: r.getAttribute('fill') || '#6366f1' }); });
    Object.keys(cats).forEach(function (k) { rowsB.push({ name: k, segs: cats[k] }); });
    var leg = qa('#qdLegend > span', dash).map(function (s) { var d = q('.qd-dot', s); return { t: s.textContent.replace(/\s+/g, ' ').trim().replace(/^(\w+)/, function (m) { return ST[m] || m; }), c: d ? d.style.background || '#94a3b8' : '#94a3b8' }; });
    var tr = qa('#qdTrend svg circle[data-dq="trend"]', dash).map(function (c) { return { ym: c.getAttribute('data-ym'), n: +(/·\s*(\d+)/.exec(c.getAttribute('data-t') || '') || [0, 0])[1] }; });
    var tb = rowsOf(dash).filter(function (r) { return !r.hidden; }), shownRows = tb.slice(0, 12);
    var H = 18 + 92 + 12 + 78 + 12 + (40 + rowsB.length * 34 + 16) + 12 + 30 + 12 + 34 + shownRows.length * 30 + 34 + 30;
    var cv = D.createElement('canvas'); cv.width = Wd * SC; cv.height = H * SC; var c = cv.getContext('2d'); c.scale(SC, SC);
    function rr(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    function tx(t, x, y, size, col, wt, al) { c.font = (wt || 500) + ' ' + size + 'px ' + FONT; c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(t, x, y); }
    function fit(t, w, size, wt) { c.font = (wt || 500) + ' ' + size + 'px ' + FONT; t = String(t || ''); if (c.measureText(t).width <= w) return t; while (t.length > 1 && c.measureText(t + '…').width > w) t = t.slice(0, -1); return t + '…'; }
    c.fillStyle = '#f5f7ff'; c.fillRect(0, 0, Wd, H);
    var y = 18, g = c.createLinearGradient(P, y, P + IW, y + 92); g.addColorStop(0, '#e0e7ff'); g.addColorStop(0.6, '#c7d2fe'); g.addColorStop(1, '#bae6fd');
    c.fillStyle = g; rr(P, y, IW, 92, 18); c.fill();
    tx('QE Executive Dashboard', P + 22, y + 42, 28, '#1e1b4b', 800);
    var st = q('#qdStamp', dash), sel = q('#qdCategory', dash);
    tx(fit((sel && sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].textContent : '') + ' · ' + (st ? st.textContent.replace(/\s+/g, ' ').trim() : ''), IW - 60, 14, 600), P + 22, y + 70, 14, '#475569', 600);
    if (F.cat || F.st || F.ym) tx('กรอง: ' + [F.cat, ST[F.st] || F.st, F.ym].filter(Boolean).join(' · '), P + IW - 22, y + 42, 15, '#4338ca', 800, 'right');
    y += 92 + 12;
    var kw = (IW - 50) / 6; kp.slice(0, 6).forEach(function (k, i) { var x = P + i * (kw + 10); c.fillStyle = '#fff'; rr(x, y, kw, 78, 12); c.fill(); c.strokeStyle = '#e2e8f0'; c.lineWidth = 1; c.stroke(); c.fillStyle = k.c; rr(x, y, 6, 78, 3); c.fill(); tx(fit(k.l, kw - 24, 12.5, 700), x + 16, y + 24, 12.5, '#64748b', 700); tx(k.v, x + 16, y + 54, 26, '#1e293b', 800); tx(fit(k.u, kw - 24, 11.5, 500), x + 16, y + 70, 11.5, '#64748b', 500); });
    y += 78 + 12;
    var ch = 40 + rowsB.length * 34 + 16; c.fillStyle = '#fff'; rr(P, y, IW, ch, 14); c.fill(); c.strokeStyle = '#e2e8f0'; c.stroke(); tx('สถานะงานตามหมวด', P + 18, y + 26, 14, '#1e1b4b', 800);
    var lx = P + IW - 18; leg.slice().reverse().forEach(function (l) { c.font = '600 12px ' + FONT; var w = c.measureText(l.t).width; tx(l.t, lx, y + 26, 12, '#475569', 600, 'right'); c.fillStyle = l.c; c.fillRect(lx - w - 16, y + 17, 10, 10); lx -= w + 34; });
    rowsB.forEach(function (rw, i) { var yy = y + 44 + i * 34, tot = rw.segs.reduce(function (a, s) { return a + s.n; }, 0) || 1, x0 = P + 190, bw = IW - 190 - 90, x = x0; tx(fit(rw.name, 160, 13, 700), P + 176, yy + 17, 13, '#334155', 700, 'right'); rw.segs.forEach(function (s) { var w = bw * s.n / tot; c.fillStyle = s.c; c.fillRect(x, yy, w, 22); if (w > 26) tx(String(s.n), x + w / 2, yy + 16, 12, '#fff', 800, 'center'); x += w; }); tx(String(tot), x0 + bw + 12, yy + 17, 13, '#334155', 800); });
    y += ch + 12;
    tx('แนวโน้มตามกำหนด: ' + (tr.length ? tr.map(function (t) { return t.ym + ' = ' + t.n; }).join('   ') : '–'), P + 4, y + 18, 12.5, '#475569', 600); y += 30 + 12;
    c.fillStyle = '#fff'; rr(P, y, IW, 34 + shownRows.length * 30 + 4, 14); c.fill(); c.strokeStyle = '#e2e8f0'; c.stroke();
    tx('รายละเอียดที่ต้องติดตาม' + (tb.length > shownRows.length ? ' · แสดง ' + shownRows.length + ' จาก ' + tb.length : ''), P + 18, y + 24, 14, '#1e1b4b', 800);
    shownRows.forEach(function (r, i) { var yy = y + 34 + i * 30, t = qa('td', r).map(function (td) { var cl = td.cloneNode(true); qa('i', cl).forEach(function (x) { x.remove(); }); return cl.textContent.replace(/\s+/g, ' ').trim(); }); c.fillStyle = i % 2 ? '#f8faff' : '#fff'; c.fillRect(P + 8, yy, IW - 16, 30); tx(fit(t[0], 560, 12.5, 600), P + 18, yy + 20, 12.5, '#1e293b', 600); tx(fit(t[1], 110, 12, 500), P + 600, yy + 20, 12, '#475569', 500); tx(fit(t[2], 110, 12, 500), P + 720, yy + 20, 12, '#475569', 500); tx(t[3], P + 840, yy + 20, 12, '#4338ca', 700); tx(t[4], P + IW - 18, yy + 20, 12, '#475569', 500, 'right'); });
    tx('ข้อมูลจาก QE Tracker · QE Executive Dashboard · ' + new Date().toLocaleString('th-TH'), Wd / 2, H - 12, 12, '#94a3b8', 500, 'center');
    return cv;
  }
  function save(dash) {
    say('📷 กำลังสร้างรูป…');
    try {
      var cv = draw(dash), d = new Date(), name = 'QE_Executive_Dashboard_' + d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '.png';
      cv.toBlob(function (b) {
        if (!b) { say('⚠ สร้างรูปไม่สำเร็จ'); return; }
        var f = new File([b], name, { type: 'image/png' }), mobile = W.matchMedia && W.matchMedia('(pointer:coarse)').matches;
        function dl() { var a = D.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = name; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); say('✅ บันทึกรูปแล้ว (ดูในโฟลเดอร์ดาวน์โหลด)'); }
        if (mobile && navigator.canShare && navigator.canShare({ files: [f] }) && navigator.share) navigator.share({ files: [f], title: 'QE Executive Dashboard' }).then(function () { say('✅ ส่งรูปแล้ว'); }, function (e) { if (e && e.name !== 'AbortError') dl(); });
        else dl();
      }, 'image/png');
    } catch (e) { say('⚠ ' + (e && e.message || e)); }
  }

  /* ---------- wiring ---------- */
  function ensureBtn(dash) {
    if (q('.dq-shot', dash)) return; var pr = q('#qdPrint', dash); if (!pr) return;
    var b = D.createElement('button'); b.type = 'button'; b.className = pr.className + ' dq-shot'; b.textContent = '📷 บันทึกรูป'; b.title = 'บันทึกรูปสรุป Dashboard (ตามตัวกรองที่เลือก)'; pr.parentNode.insertBefore(b, pr);
  }
  function play(dash) { dash.classList.add('dq-in'); clearTimeout(playT); playT = setTimeout(function () { dash.classList.remove('dq-in'); }, 1300); }
  function run() {
    var dash = root(); if (!dash) { lastSig = ''; if (F.cat || F.st || F.ym) F = { cat: '', st: '', ym: '' }; hideTip(); return; }
    var sig = (q('#qdKpis', dash) || {}).innerText + '|' + rowsOf(dash).length + '|' + ((q('#qdCategory', dash) || {}).value || '') + '|' + ((q('#qdStamp', dash) || {}).textContent || '');
    var fresh = sig !== lastSig;
    prepare(dash); ensureBtn(dash);
    if (fresh) { lastSig = sig; play(dash); }
    apply(dash);
  }
  var tm = 0;
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; try { run(); } catch (e) { /* ignore */ } }, 120); }
  function start() { new MutationObserver(sched).observe(D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); sched(); }
  W.__qeDash249api = { draw: draw, state: function () { return F; } };
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
