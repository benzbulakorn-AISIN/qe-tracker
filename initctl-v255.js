/* initctl-v255: Main QE Jobs → "4 · Initial control status" (upgrades initctl-v243.js).
   New in v255:
   - Multiple photos per issue (it.imgs[] while keeping it.img = imgs[0] for 100% backwards compatibility) + Lightbox gallery
   - View mode switcher: รายวัน · รวมทั้งหมด · ยังไม่ปิด (plus clickable top KPI card "ปัญหายังไม่ปิด")
   - Clickable purple issue-count circles above chart bars (data-ic-day) that jump directly to that day's issues
   Rollback: swap initctl-v255.js back to initctl-v243.js in index.html. */
(function () {
  if (window.__qeInitCtl255) return; window.__qeInitCtl255 = true; window.__qeInitCtl243 = true;
  var D = document, W = window, KEY = 'qe_initctl_v1', BUCKET = 'qe-initctl';
  var cloud = W.COUNTERMEASURE_CLOUD_DEFAULTS || {}, BASE = String(cloud.supabaseUrl || '').replace(/\/$/, ''), ANON = String(cloud.supabaseKey || '');
  var TH = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'], MON = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function say(t) { try { if (typeof toast === 'function') toast(t); } catch (e) { /* ignore */ } }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayYmd() { return ymd(new Date()); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function num(v) { var n = parseFloat(String(v).replace(/,/g, '')); return isFinite(n) ? n : null; }
  function f1(n, d) { return n == null || !isFinite(n) ? '–' : n.toFixed(d == null ? 1 : d); }
  function dmy(s) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ''); return m ? +m[3] + ' ' + MON[+m[2] - 1] + ' ' + String(+m[1] + 543).slice(2) : '–'; }

  /* ---------- data ---------- */
  var raw = '', S = null;
  function blank() { return { v: 1, lines: [], days: {}, issues: {} }; }
  function load() {
    var r = ''; try { r = localStorage.getItem(KEY) || ''; } catch (e) { r = ''; }
    if (S && r === raw) return S;
    raw = r; var s = null; try { s = JSON.parse(r); } catch (e) { s = null; }
    S = s && typeof s === 'object' ? s : blank();
    S.lines = Array.isArray(S.lines) ? S.lines : []; S.days = S.days || {}; S.issues = S.issues || {};
    return S;
  }
  function save() { S.upd = Date.now(); raw = JSON.stringify(S); try { localStorage.setItem(KEY, raw); } catch (e) { say('⚠ บันทึกไม่สำเร็จ: ' + (e && e.message || e)); } }
  function line(id) { return load().lines.filter(function (l) { return l.id === id; })[0] || null; }
  function dayRec(lid, d) { var m = load().days[lid] || {}; return m[d] || null; }
  function setDay(lid, d, k, v) { var s = load(); s.days[lid] = s.days[lid] || {}; var r = s.days[lid][d] || {}; if (v == null || v === '') delete r[k]; else r[k] = v; if (Object.keys(r).length) s.days[lid][d] = r; else delete s.days[lid][d]; save(); }
  function acts(it) {
    if (!Array.isArray(it.actions)) {
      it.actions = (it.action || it.owner || it.due) ? [{ id: uid(), text: it.action || '', owner: it.owner || '', due: it.due || '', done: !!it.done }] : [];
      delete it.action; delete it.owner; delete it.due;
    }
    return it.actions;
  }
  function issueDone(it) { var a = acts(it); return a.length ? a.every(function (x) { return x.done; }) : !!it.done; }
  function issueLate(it) { var t = todayYmd(); return acts(it).some(function (x) { return !x.done && x.due && x.due < t; }); }
  function imgList(it) {
    var out = [];
    if (it && Array.isArray(it.imgs)) it.imgs.forEach(function (p) { if (p && out.indexOf(p) < 0) out.push(p); });
    if (it && it.img && out.indexOf(it.img) < 0) out.unshift(it.img);
    return out;
  }
  function setImgs(it, arr) {
    var clean = [];
    (arr || []).forEach(function (p) { if (p && clean.indexOf(p) < 0) clean.push(p); });
    it.imgs = clean;
    it.img = clean[0] || '';
  }
  function issues(lid) { var s = load(); s.issues[lid] = Array.isArray(s.issues[lid]) ? s.issues[lid] : []; s.issues[lid].forEach(function (it) { acts(it); it.done = issueDone(it); }); return s.issues[lid]; }
  function ngPct(r) { return r && num(r.out) > 0 && num(r.ng) != null ? num(r.ng) / num(r.out) * 100 : null; }

  /* who may edit: guests are anonymous Supabase users */
  function claims() { try { var t = W.QEAuth && W.QEAuth.accessToken && W.QEAuth.accessToken(); var p = t && t.split('.')[1]; return p ? JSON.parse(atob(p.replace(/-/g, '+').replace(/_/g, '/'))) : {}; } catch (e) { return {}; } }
  function viewer() { return !!claims().is_anonymous; }

  /* ---------- UI state ---------- */
  var UI = { line: '', ym: todayYmd().slice(0, 7), day: '', mode: 'day' };
  try { var sv = JSON.parse(localStorage.getItem('ux_initctl_ui') || '{}'); if (sv.line) UI.line = sv.line; } catch (e) { /* ignore */ }
  function keepUi() { try { localStorage.setItem('ux_initctl_ui', JSON.stringify({ line: UI.line })); } catch (e) { /* ignore */ } }
  function monthDays(ym) { var y = +ym.slice(0, 4), m = +ym.slice(5, 7); return new Date(y, m, 0).getDate(); }
  function shiftMonth(ym, n) { var d = new Date(+ym.slice(0, 4), +ym.slice(5, 7) - 1 + n, 1); return ymd(d).slice(0, 7); }

  /* ---------- numbers ---------- */
  function stats(L) {
    var m = load().days[L.id] || {}, keys = Object.keys(m).filter(function (d) { return !L.start || d >= L.start; }).sort();
    var out = 0, ng = 0, oeeSum = 0, oeeN = 0, last = null;
    keys.forEach(function (d) { var r = m[d]; if (num(r.out) > 0) { out += num(r.out); ng += num(r.ng) || 0; } if (num(r.oee) != null) { oeeSum += num(r.oee); oeeN++; } if (num(r.oee) != null || num(r.out) > 0) last = d; });
    var open = issues(L.id).filter(function (i) { return !i.done; }).length;
    return { last: last, lastRec: last ? m[last] : null, accNg: out > 0 ? ng / out * 100 : null, accOee: oeeN ? oeeSum / oeeN : null, days: keys.length, open: open };
  }

  /* ---------- chart (SVG) ---------- */
  function chart(L) {
    var n = monthDays(UI.ym), Wd = 1000, Hh = 196, l = 46, r = 50, t = 32, b = 40, pw = Wd - l - r, ph = Hh - t - b, cw = pw / n;
    var tO = num(L.tOee), tN = num(L.tNg), ngs = [], maxNg = Math.max(tN || 0.5, 0.1);
    for (var i = 1; i <= n; i++) { var p = ngPct(dayRec(L.id, UI.ym + '-' + pad(i))); ngs.push(p); if (p != null) maxNg = Math.max(maxNg, p); }
    maxNg = Math.ceil(Math.max(maxNg * 1.15, (tN || 0.5) / 0.35) * 20) / 20;   /* the %NG target sits at about 1/3 height, well below the %OEE target */
    var y1 = function (v) { return t + ph - v / 100 * ph; }, y2 = function (v) { return t + ph - v / maxNg * ph; };
    var g = '<svg class="ic-svg" viewBox="0 0 ' + Wd + ' ' + Hh + '" role="img" aria-label="กราฟ %OEE และ %NG รายวัน ' + esc(L.name) + '">';
    [0, 20, 40, 60, 80, 100].forEach(function (v) { g += '<line x1="' + l + '" x2="' + (Wd - r) + '" y1="' + y1(v) + '" y2="' + y1(v) + '" class="ic-grid"/><text x="' + (l - 6) + '" y="' + (y1(v) + 4) + '" class="ic-ax" text-anchor="end">' + v + '%</text>'; });
    [0, 0.25, 0.5, 0.75, 1].forEach(function (f) { var v = maxNg * f; g += '<text x="' + (Wd - r + 6) + '" y="' + (y2(v) + 4) + '" class="ic-ax ic-ax2">' + v.toFixed(2) + '</text>'; });
    var pts = [];
    for (i = 1; i <= n; i++) {
      var d = UI.ym + '-' + pad(i), rec = dayRec(L.id, d), x = l + (i - 1) * cw, dow = new Date(+UI.ym.slice(0, 4), +UI.ym.slice(5, 7) - 1, i).getDay();
      var before = L.start && d < L.start, sel = d === UI.day;
      if (before) g += '<rect x="' + x + '" y="' + t + '" width="' + cw + '" height="' + ph + '" class="ic-pre"/>';
      if (sel) g += '<rect x="' + x + '" y="' + t + '" width="' + cw + '" height="' + ph + '" class="ic-sel"/>';
      var o = rec ? num(rec.oee) : null;
      if (o != null) {
        var ok = tO == null || o >= tO, bh = Math.max(1, ph - (y1(Math.min(100, Math.max(0, o))) - t));
        g += '<rect x="' + (x + cw * 0.18) + '" y="' + (t + ph - bh) + '" width="' + (cw * 0.64) + '" height="' + bh + '" class="ic-bar ' + (ok ? 'ok' : 'ng') + '"><title>' + i + ': %OEE ' + f1(o) + '%</title></rect>';
        if (n <= 31 && cw > 22) g += '<text x="' + (x + cw / 2) + '" y="' + (t + ph - bh - 4) + '" class="ic-val" text-anchor="middle">' + Math.round(o) + '</text>';
      }
      var cnt = issues(L.id).filter(function (it) { return it.date === d; }).length;
      if (ngs[i - 1] != null) pts.push([x + cw / 2, y2(ngs[i - 1]), ngs[i - 1], i]);
      g += '<text x="' + (x + cw / 2) + '" y="' + (Hh - b + 16) + '" class="ic-day' + (dow === 0 || dow === 6 ? ' we' : '') + '" text-anchor="middle">' + i + '</text>';
      g += '<rect x="' + x + '" y="0" width="' + cw + '" height="' + Hh + '" class="ic-hit" data-ic-day="' + d + '"><title>' + dmy(d) + (cnt ? ' · ปัญหา ' + cnt + ' รายการ (กดเพื่อดู)' : '') + '</title></rect>';
      if (cnt) g += '<g class="ic-flag" data-ic-day="' + d + '" role="button" tabindex="0" aria-label="' + esc(dmy(d) + ' ปัญหา ' + cnt + ' รายการ กดเพื่อดู') + '"><circle cx="' + (x + cw / 2) + '" cy="' + (t - 21) + '" r="9"/><text x="' + (x + cw / 2) + '" y="' + (t - 17) + '" text-anchor="middle">' + cnt + '</text><title>' + dmy(d) + ' · ปัญหา ' + cnt + ' รายการ (กดเพื่อดู)</title></g>';
    }
    if (tO != null) g += '<line x1="' + l + '" x2="' + (Wd - r) + '" y1="' + y1(tO) + '" y2="' + y1(tO) + '" class="ic-t1"/><text x="' + (Wd - r - 4) + '" y="' + (y1(tO) - 5) + '" class="ic-tl1" text-anchor="end">เป้า %OEE ' + tO + '%</text>';
    if (tN != null) g += '<line x1="' + l + '" x2="' + (Wd - r) + '" y1="' + y2(tN) + '" y2="' + y2(tN) + '" class="ic-t2"/><text x="' + (Wd - r - 4) + '" y="' + (y2(tN) - 5) + '" class="ic-tl2" text-anchor="end">เป้า %NG ' + tN + '%</text>';
    if (pts.length > 1) g += '<polyline class="ic-ngl" points="' + pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' ') + '"/>';
    pts.forEach(function (p) { g += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" class="ic-ngp' + (tN != null && p[2] > tN ? ' over' : ' ok') + '"><title>' + p[3] + ': %NG ' + f1(p[2], 2) + '%</title></circle>'; });
    if (L.start && L.start.slice(0, 7) === UI.ym) { var si = +L.start.slice(8, 10); var sx = l + (si - 0.5) * cw, rt = si > n - 8; g += '<text x="' + (rt ? sx + 6 : sx - 6) + '" y="' + (Hh - b + 32) + '" class="ic-start" text-anchor="' + (rt ? 'end' : 'start') + '">▲ เริ่ม Initial control ' + dmy(L.start) + '</text>'; }   /* under the day numbers, clear of the bars */
    return g + '</svg>';
  }

  /* ---------- page ---------- */
  function host() {   /* the old "Initial control status" link card (.mj-card): the board goes right above it */
    var cards = D.querySelectorAll("#viewMainJobs .mj-card"), k;
    for (k = 0; k < cards.length; k++) if (/ไฟล์สถานะ Initial control/.test(cards[k].textContent || "") && cards[k].getClientRects().length) return cards[k];
    return null;
  }
  function render() {
    var card = host(); if (!card) return;
    var box = D.getElementById('icBoard');
    if (!box || box.nextElementSibling !== card) { if (box) box.remove(); box = D.createElement('section'); box.id = 'icBoard'; box.className = 'ic-board'; card.parentNode.insertBefore(box, card); }
    var s = load(), ro = viewer();
    if (!s.lines.length) {
      box.innerHTML = '<div class="ic-empty"><h3>🧭 Initial control status</h3><p>ยังไม่มีไลน์ — เพิ่มไลน์แรกเพื่อเริ่มบันทึก %OEE และ %NG รายวัน</p>' + (ro ? '' : '<button type="button" class="btn-p" data-ic="addline">＋ เพิ่มไลน์</button>') + '</div>' + impBar(null, ro);
      return;
    }
    if (!line(UI.line)) UI.line = s.lines[0].id;
    var L = line(UI.line), st = stats(L), n = monthDays(UI.ym), last = st.lastRec;
    if (!UI.day || UI.day.slice(0, 7) !== UI.ym) UI.day = st.last && st.last.slice(0, 7) === UI.ym ? st.last : (todayYmd().slice(0, 7) === UI.ym ? todayYmd() : UI.ym + '-01');
    var lastNg = ngPct(last), tO = num(L.tOee), tN = num(L.tNg);
    var cls = function (v, t, lower) { return v == null || t == null ? '' : (lower ? v <= t : v >= t) ? ' ok' : ' ng'; };
    var h = '<header class="ic-hd"><h3>🧭 Initial control status</h3><div class="ic-lines" role="tablist" aria-label="ไลน์">' +
      s.lines.map(function (x) { return '<button type="button" role="tab" class="ic-ln' + (x.id === L.id ? ' on' : '') + '" data-ic-line="' + esc(x.id) + '" aria-selected="' + (x.id === L.id) + '">' + esc(x.name) + '</button>'; }).join('') +
      (ro ? '' : '<button type="button" class="ic-ln ic-add" data-ic="addline" title="เพิ่มไลน์">＋ ไลน์</button>') + '</div>' +
      '<div class="ic-mon"><button type="button" class="btn-g" data-ic="prev" aria-label="เดือนก่อน">◀</button><b>' + MON[+UI.ym.slice(5, 7) - 1] + ' ' + (+UI.ym.slice(0, 4) + 543) + '</b><button type="button" class="btn-g" data-ic="next" aria-label="เดือนถัดไป">▶</button></div></header>' +
      '<div class="ic-row2"><div class="ic-sub"><b>' + esc(L.name) + '</b>' + (L.model ? ' · Model ' + esc(L.model) : '') + ' · เริ่ม Initial control ' + dmy(L.start) + ' · เป้า %OEE ≥ ' + f1(tO, 0) + '% · %NG ≤ ' + f1(tN, 2) + '%' +
      (ro ? '' : ' <button type="button" class="ic-mini" data-ic="editline" aria-label="ตั้งค่าไลน์ ' + esc(L.name) + '">✎ ตั้งค่าไลน์</button>') + '</div>' + impBar(L, ro) + '</div>' +
      '<div class="ic-kpis">' +
      '<div class="ic-k' + cls(last && num(last.oee), tO) + '"><small>%OEE ล่าสุด' + (st.last ? ' · ' + dmy(st.last) : '') + '</small><b>' + f1(last && num(last.oee)) + '%</b></div>' +
      '<div class="ic-k' + cls(lastNg, tN, 1) + '"><small>%NG ล่าสุด</small><b>' + f1(lastNg, 2) + '%</b></div>' +
      '<div class="ic-k' + cls(st.accOee, tO) + '"><small>Accum. %OEE (' + st.days + ' วัน)</small><b>' + f1(st.accOee) + '%</b></div>' +
      '<div class="ic-k' + cls(st.accNg, tN, 1) + '"><small>Accum. %NG ตั้งแต่เริ่ม</small><b>' + f1(st.accNg, 2) + '%</b></div>' +
      '<button type="button" class="ic-k ic-k-btn' + (st.open ? ' ng' : ' ok') + '" data-ic="allopen" title="กดเพื่อดูปัญหายังไม่ปิดทั้งหมดของไลน์นี้"><small>ปัญหายังไม่ปิด</small><b>' + st.open + '</b><span class="ic-k-hint">กดดูทั้งหมด ›</span></button></div>' +
      '<div class="ic-chart">' + chart(L) + '<div class="ic-leg"><span><i class="lg-ok"></i>%OEE ถึงเป้า</span><span><i class="lg-ng"></i>%OEE ไม่ถึงเป้า</span><span><i class="lg-line"></i>%NG (แกนขวา) <i class="lg-dot ok"></i>ผ่าน <i class="lg-dot ng"></i>เกินเป้า</span><span><i class="lg-t"></i>เป้า</span><span><i class="lg-cnt">2</i>= จำนวนปัญหาของวันนั้น · กดเลขหรือกราฟเพื่อดู</span></div></div>';
    /* daily table */
    var rows = [['out', 'ยอดผลิต (ชิ้น)'], ['ng', 'NG (ชิ้น)'], ['oee', '%OEE'], ['pct', '%NG']];
    h += '<div class="ic-tw"><table class="ic-tb"><thead><tr><th scope="col">วันที่</th>';
    for (var i = 1; i <= n; i++) { var d = UI.ym + '-' + pad(i), dow = new Date(+UI.ym.slice(0, 4), +UI.ym.slice(5, 7) - 1, i).getDay(); h += '<th scope="col" class="' + (dow === 0 || dow === 6 ? 'we' : '') + (d === UI.day ? ' sel' : '') + '" data-ic-day="' + d + '">' + i + '<small>' + TH[dow] + '</small></th>'; }
    h += '</tr></thead><tbody>';
    rows.forEach(function (rw) {
      h += '<tr><th scope="row">' + rw[1] + '</th>';
      for (var j = 1; j <= n; j++) {
        var dd = UI.ym + '-' + pad(j), rec = dayRec(L.id, dd), pre = L.start && dd < L.start;
        if (rw[0] === 'pct') { var p = ngPct(rec); h += '<td class="calc' + (p == null ? '' : cls(p, tN, 1)) + (pre ? ' pre' : '') + '">' + (p == null ? '' : f1(p, 2)) + '</td>'; continue; }
        var v = rec && rec[rw[0]] != null ? rec[rw[0]] : '', c = rw[0] === 'oee' && v !== '' ? cls(num(v), tO) : '';
        h += '<td class="' + (pre ? 'pre' : '') + c + '"><input type="text" inputmode="decimal" class="ic-in" data-ic-k="' + rw[0] + '" data-ic-d="' + dd + '" value="' + esc(v) + '" aria-label="' + esc(rw[1] + ' วันที่ ' + j) + '"' + (ro ? ' readonly' : '') + '></td>';
      }
      h += '</tr>';
    });
    h += '</tbody></table></div>';
    /* problems: day / all / open modes */
    var allIs = issues(L.id);
    var dayCnt = allIs.filter(function (it) { return it.date === UI.day; }).length;
    var openCnt = allIs.filter(function (it) { return !it.done; }).length;
    var allCnt = allIs.length;
    var list;
    if (UI.mode === 'all') {
      list = allIs.slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')) || (num(b.qty) || 0) - (num(a.qty) || 0); });
    } else if (UI.mode === 'open') {
      list = allIs.filter(function (it) { return !it.done; }).sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')) || (num(b.qty) || 0) - (num(a.qty) || 0); });
    } else {
      list = allIs.filter(function (it) { return it.date === UI.day; }).sort(function (a, b) { return (num(b.qty) || 0) - (num(a.qty) || 0) || (a.done ? 1 : 0) - (b.done ? 1 : 0); });
    }
    var openOther = allIs.filter(function (it) { return !it.done && it.date !== UI.day; }).length;
    var hdTitle = UI.mode === 'all' ? 'ปัญหารวมทั้งหมด · ' + esc(L.name) + ' <small>เรียงวันล่าสุดก่อน</small>'
      : UI.mode === 'open' ? 'ปัญหายังไม่ปิดทั้งหมด · ' + esc(L.name) + ' <small>เรียงวันล่าสุดก่อน</small>'
      : 'ปัญหา · ' + dmy(UI.day) + ' <small>เรียงตาม Top defect</small>';
    h += '<div class="ic-day"><div class="ic-dayhd"><h4>' + hdTitle + '</h4>' +
      '<div class="ic-modes" role="group" aria-label="มุมมองรายการปัญหา">' +
        '<button type="button" class="ic-mbtn' + (UI.mode === 'day' ? ' on' : '') + '" data-ic="mode-day">รายวัน <b>' + dayCnt + '</b></button>' +
        '<button type="button" class="ic-mbtn' + (UI.mode === 'all' ? ' on' : '') + '" data-ic="mode-all">📋 รวมทั้งหมด <b>' + allCnt + '</b></button>' +
        '<button type="button" class="ic-mbtn' + (UI.mode === 'open' ? ' on' : '') + '" data-ic="mode-open">🔴 ยังไม่ปิด <b>' + openCnt + '</b></button>' +
      '</div>' +
      (ro ? '' : '<button type="button" class="btn-p ic-addis" data-ic="addissue">＋ เพิ่มปัญหา</button>') + '</div>' +
      (list.length ? '<ol class="ic-is">' + list.map(function (it, ix) {
        var late = issueLate(it), a = acts(it), t = todayYmd(), ims = imgList(it);
        var phHtml = ims.length
          ? '<div class="ic-phwrap">' + ims.slice(0, 3).map(function (p, k) {
              var extra = k === 2 && ims.length > 3 ? '<span class="ic-phmore">+' + (ims.length - 2) + '</span>' : '';
              return '<button type="button" class="ic-ph" data-ic-img-id="' + esc(it.id) + '" data-ic-img-idx="' + k + '" aria-label="ดูรูปปัญหา ' + (k + 1) + ' จาก ' + ims.length + '"><img alt="" data-ic-src="' + esc(p) + '">' + extra + '</button>';
            }).join('') + '</div>'
          : '<span class="ic-ph none" aria-hidden="true">📷</span>';
        var dtPill = UI.mode !== 'day' ? '<button type="button" class="ic-dtpill" data-ic-day="' + esc(it.date) + '" title="กดเพื่อไปที่วันที่ ' + dmy(it.date) + '">' + dmy(it.date) + '</button>' : '';
        return '<li class="ic-it' + (it.done ? ' done' : late ? ' late' : '') + '"><span class="ic-rank">' + (ix + 1) + '</span>' +
          phHtml +
          '<div class="ic-txt">' + dtPill + '<b>' + esc(it.title || '-') + '</b><span class="ic-qty">NG ' + esc(it.qty || 0) + ' ชิ้น</span>' + (it.src ? '<span class="ic-src" title="มาจากไฟล์ PDF OEE">📄 PDF</span>' : '') + (it.done ? '<span class="ic-ok">✅ ปิดแล้ว</span>' : '') +
          (a.length ? '<ol class="ic-acts">' + a.map(function (x) {
            var lt = !x.done && x.due && x.due < t;
            return '<li class="' + (x.done ? 'done' : lt ? 'late' : '') + '"><span class="ic-at">' + (x.done ? '✅ ' : '🔧 ') + esc(x.text || '-') + '</span>' +
              '<span class="ic-am">· 👤 ' + esc(x.owner || '–') + ' · Due <b>' + dmy(x.due) + '</b>' + (lt ? ' <em>เลยกำหนด</em>' : '') + '</span></li>';
          }).join('') + '</ol>' : '<div class="ic-meta">ยังไม่มี Action</div>') + '</div>' +
          (ro ? '' : '<button type="button" class="ic-mini" data-ic="editissue" data-id="' + esc(it.id) + '" aria-label="แก้ไขปัญหา">✎</button>') + '</li>';
      }).join('') + '</ol>' : '<p class="ic-none">' + (UI.mode === 'open' ? '🎉 ไม่มีปัญหาที่ค้างอยู่แล้ว' : UI.mode === 'all' ? 'ยังไม่มีปัญหาในไลน์นี้' : 'ไม่มีปัญหาของวันนี้' + (openOther ? ' · ยังมีปัญหาวันอื่นที่ยังไม่ปิด ' + openOther + ' รายการ (กดปุ่ม “รวมทั้งหมด” หรือ “ยังไม่ปิด” ด้านบนได้เลย)' : '')) + '</p>') + '</div>';
    if (box.innerHTML !== h) { var ae = D.activeElement, k = ae && ae.getAttribute && ae.getAttribute('data-ic-k'), dk = k && ae.getAttribute('data-ic-d'); box.innerHTML = h; if (k) { var f = box.querySelector('.ic-in[data-ic-k="' + k + '"][data-ic-d="' + dk + '"]'); if (f) f.focus(); } }
    loadImgs(box);
    var tw = box.querySelector('.ic-tw'), sc = box.querySelector('.ic-tb th.sel'); if (tw && sc && !tw.__ic) { tw.__ic = 1; tw.scrollLeft = Math.max(0, sc.offsetLeft - tw.clientWidth / 2); }
  }

  /* ---------- photos (private bucket) ---------- */
  var imgCache = {};
  function token() { try { return W.QEAuth && W.QEAuth.getAccessToken ? W.QEAuth.getAccessToken() : Promise.resolve(''); } catch (e) { return Promise.resolve(''); } }
  function imgUrl(path) {
    if (imgCache[path]) return Promise.resolve(imgCache[path]);
    return token().then(function (t) {
      return fetch(BASE + '/storage/v1/object/authenticated/' + BUCKET + '/' + path.split('/').map(encodeURIComponent).join('/'), { headers: { Authorization: 'Bearer ' + (t || ANON), apikey: ANON } });
    }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b) { imgCache[path] = URL.createObjectURL(b); return imgCache[path]; });
  }
  function loadImgs(box) {
    Array.prototype.forEach.call(box.querySelectorAll('img[data-ic-src]'), function (im) {
      var p = im.getAttribute('data-ic-src'); im.removeAttribute('data-ic-src');
      imgUrl(p).then(function (u) { im.src = u; }, function () { im.alt = 'โหลดรูปไม่ได้'; im.parentNode.classList.add('err'); });
    });
  }
  function shrink(file) {
    return new Promise(function (res, rej) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var k = Math.min(1, 1280 / Math.max(im.width, im.height)), c = D.createElement('canvas');
        c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u); c.toBlob(function (b) { b ? res(b) : rej(new Error('resize')); }, 'image/jpeg', 0.82);
      };
      im.onerror = function () { URL.revokeObjectURL(u); rej(new Error('ไม่ใช่ไฟล์รูป')); };
      im.src = u;
    });
  }
  function upload(blob, path) {
    return token().then(function (t) {
      if (!t || viewer()) throw new Error('ต้องล็อกอินด้วยบัญชีทีม (ไม่ใช่ Guest) จึงอัปโหลดรูปได้');
      return fetch(BASE + '/storage/v1/object/' + BUCKET + '/' + path.split('/').map(encodeURIComponent).join('/'), { method: 'POST', headers: { Authorization: 'Bearer ' + t, apikey: ANON, 'Content-Type': 'image/jpeg' }, body: blob });
    }).then(function (r) { if (!r.ok) return r.text().then(function (x) { throw new Error(r.status + ' ' + x.slice(0, 120)); }); return path; });
  }
  function removeImg(path) {
    return token().then(function (t) { return fetch(BASE + '/storage/v1/object/' + BUCKET + '/' + path.split('/').map(encodeURIComponent).join('/'), { method: 'DELETE', headers: { Authorization: 'Bearer ' + t, apikey: ANON } }); }).catch(function () { /* ignore */ });
  }

  /* ---------- dialogs ---------- */
  var ov = null, from = null;
  function closeOv() { if (!ov) return; ov.remove(); ov = null; D.removeEventListener('keydown', onKey, true); if (from && from.isConnected) try { from.focus({ preventScroll: true }); } catch (_) { /* ignore */ } }
  function onKey(e) { if (ov && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeOv(); } }
  function dialog(title, body, foot, opener) {
    closeOv(); from = opener || D.activeElement;
    ov = D.createElement('div'); ov.className = 'ic-ov';
    ov.innerHTML = '<form class="ic-md" role="dialog" aria-modal="true" aria-labelledby="icT" novalidate><header><h3 id="icT">' + title + '</h3><button type="button" class="ic-x" data-x aria-label="ปิด">✕</button></header><div class="ic-mb">' + body + '</div><footer>' + foot + '</footer></form>';
    D.body.appendChild(ov);
    ov.addEventListener('click', function (e) { if (e.target === ov || (e.target.closest && e.target.closest('[data-x]'))) closeOv(); });
    D.addEventListener('keydown', onKey, true);
    setTimeout(function () { var f = ov && ov.querySelector('input,textarea,select'); if (f) f.focus(); }, 30);
    return ov.querySelector('form');
  }
  function lineDialog(L, opener) {
    var isNew = !L; L = L || { id: uid(), name: '', model: '', start: todayYmd(), tOee: 85, tNg: 0.5 };
    var f = dialog(isNew ? '＋ เพิ่มไลน์' : '✎ ตั้งค่าไลน์ ' + esc(L.name),
      '<label>ชื่อไลน์<input name="name" required maxlength="30" value="' + esc(L.name) + '" placeholder="เช่น AS0286"></label>' +
      '<label>Model / กลุ่ม<input name="model" maxlength="80" value="' + esc(L.model) + '" placeholder="เช่น 581D, 583D"></label>' +
      '<label>วันเริ่ม Initial control<input name="start" type="date" value="' + esc(L.start) + '"></label>' +
      '<div class="ic-2"><label>เป้า %OEE ≥<input name="tOee" inputmode="decimal" value="' + esc(L.tOee) + '"></label><label>เป้า %NG ≤<input name="tNg" inputmode="decimal" value="' + esc(L.tNg) + '"></label></div>',
      (isNew ? '' : '<button type="button" class="btn-g ic-del" data-del>🗑 ลบไลน์</button>') + '<span class="ic-grow"></span><button type="button" class="btn-g" data-x>ยกเลิก</button><button type="submit" class="btn-p">บันทึก</button>', opener);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var v = function (k) { return String(f.elements[k].value || '').trim(); };
      if (!v('name')) { f.elements.name.focus(); return; }
      L.name = v('name'); L.model = v('model'); L.start = v('start'); L.tOee = num(v('tOee')); L.tNg = num(v('tNg'));
      var s = load(); if (isNew) s.lines.push(L); save(); UI.line = L.id; keepUi(); closeOv(); render();
    });
    var del = f.querySelector('[data-del]');
    if (del) del.addEventListener('click', function () {
      if (!W.confirm('ลบไลน์ “' + L.name + '” พร้อมข้อมูลรายวันและปัญหาทั้งหมดของไลน์นี้?\n(ย้อนกลับได้ด้วยไฟล์ Backup เท่านั้น)')) return;
      var s = load(); s.lines = s.lines.filter(function (x) { return x.id !== L.id; }); delete s.days[L.id]; delete s.issues[L.id]; save(); UI.line = ''; closeOv(); render();
    });
  }
  function actRow(x) {
    return '<div class="ic-arow" data-aid="' + esc(x.id) + '"><textarea class="ic-a-text" rows="1" maxlength="400" placeholder="วิธีแก้ไข / Action" aria-label="Action">' + esc(x.text) + '</textarea>' +
      '<input class="ic-a-owner" list="icOwners" maxlength="120" placeholder="ผู้รับผิดชอบ (หลายคนคั่นด้วย ,)" aria-label="ผู้รับผิดชอบ" value="' + esc(x.owner) + '">' +
      '<input class="ic-a-due" type="date" aria-label="Due date" value="' + esc(x.due) + '">' +
      '<label class="ic-chk ic-a-donew"><input class="ic-a-done" type="checkbox"' + (x.done ? ' checked' : '') + '> เสร็จ</label>' +
      '<button type="button" class="ic-mini ic-a-del" aria-label="ลบ Action นี้">✕</button></div>';
  }
  function issueDialog(it, opener) {
    var isNew = !it; it = it || { id: uid(), date: UI.day, title: '', qty: '', img: '', imgs: [], actions: [] };
    var list = acts(it).length ? acts(it) : [{ id: uid(), text: '', owner: '', due: '', done: false }];
    var owners = Array.prototype.map.call(D.querySelectorAll('#ownerList option'), function (o) { return o.value; }).filter(Boolean);
    var curImgs = imgList(it), dropSet = {};
    var pgrid = curImgs.length ? '<div class="ic-pgrid">' + curImgs.map(function (p, idx) {
      return '<div class="ic-pitem" data-pidx="' + idx + '"><img alt="รูปที่ ' + (idx + 1) + '" data-ic-src="' + esc(p) + '"><button type="button" class="ic-pdel" data-pdel="' + idx + '" title="ลบรูปนี้" aria-label="ลบรูปที่ ' + (idx + 1) + '">✕</button></div>';
    }).join('') + '</div>' : '';
    var f = dialog((isNew ? '＋ เพิ่มปัญหา · ' : '✎ แก้ไขปัญหา · ') + esc(dmy(it.date)),
      '<label>รายละเอียดปัญหา / Defect<textarea name="title" rows="2" maxlength="500" required>' + esc(it.title) + '</textarea></label>' +
      '<label>จำนวน NG (ชิ้น)<input name="qty" inputmode="numeric" value="' + esc(it.qty) + '"></label>' +
      '<div class="ic-ahd"><b>Action (หลายข้อได้ · แต่ละข้อมีผู้รับผิดชอบและ Due date ของตัวเอง)</b></div>' +
      '<div class="ic-alist">' + list.map(actRow).join('') + '</div>' +
      '<button type="button" class="btn-g ic-a-add">＋ เพิ่ม Action</button>' +
      '<datalist id="icOwners">' + owners.map(function (o) { return '<option value="' + esc(o) + '">'; }).join('') + '</datalist>' +
      '<label>รูปปัญหา (เลือกได้หลายรูปพร้อมกัน)<input name="img" type="file" accept="image/*" multiple></label>' + pgrid +
      (curImgs.length ? '<p class="ic-note">มีอยู่แล้ว ' + curImgs.length + ' รูป · กด ✕ บนรูปเพื่อลบออก หรือเลือกไฟล์เพิ่มเพื่อแนบต่อท้าย</p>' : '') +
      '<p class="ic-note">ปัญหาจะปิดเองเมื่อทุก Action เสร็จ · รูปถูกย่อเหลือไม่เกิน 1280 px แล้วเก็บในที่เก็บไฟล์ส่วนตัวของทีม</p>',
      (isNew ? '' : '<button type="button" class="btn-g ic-del" data-del>🗑 ลบ</button>') + '<span class="ic-grow"></span><button type="button" class="btn-g" data-x>ยกเลิก</button><button type="submit" class="btn-p">บันทึก</button>', opener);
    loadImgs(f);
    var pgridEl = f.querySelector('.ic-pgrid');
    if (pgridEl) pgridEl.addEventListener('click', function (e) {
      var delBtn = e.target.closest && e.target.closest('[data-pdel]');
      if (!delBtn) return;
      var idx = +delBtn.getAttribute('data-pdel'), item = delBtn.closest('.ic-pitem');
      dropSet[idx] = !dropSet[idx];
      if (item) item.classList.toggle('drop', !!dropSet[idx]);
      delBtn.textContent = dropSet[idx] ? '↺' : '✕';
      delBtn.title = dropSet[idx] ? 'ยกเลิกการลบรูปนี้' : 'ลบรูปนี้';
    });
    var box = f.querySelector('.ic-alist');
    f.querySelector('.ic-a-add').addEventListener('click', function () {
      box.insertAdjacentHTML('beforeend', actRow({ id: uid(), text: '', owner: '', due: '', done: false }));
      var rows = box.querySelectorAll('.ic-arow'); rows[rows.length - 1].querySelector('textarea').focus();
    });
    box.addEventListener('click', function (e) { var d = e.target.closest && e.target.closest('.ic-a-del'); if (d) { d.closest('.ic-arow').remove(); } });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var g = function (k) { return String(f.elements[k].value || '').trim(); };
      if (!g('title')) { f.elements.title.focus(); return; }
      var files = Array.prototype.slice.call((f.elements.img && f.elements.img.files) || []), btn = f.querySelector('[type=submit]');
      it.title = g('title'); it.qty = num(g('qty')) || 0;
      it.actions = Array.prototype.map.call(box.querySelectorAll('.ic-arow'), function (r) {
        return { id: r.getAttribute('data-aid') || uid(), text: r.querySelector('.ic-a-text').value.trim(),
          owner: r.querySelector('.ic-a-owner').value.split(/\s*[,;]\s*/).filter(Boolean).join(', '), due: r.querySelector('.ic-a-due').value, done: r.querySelector('.ic-a-done').checked };
      }).filter(function (a) { return a.text || a.owner || a.due; });
      it.done = issueDone(it);
      var keep = [], dropped = [];
      curImgs.forEach(function (p, idx) { if (dropSet[idx]) dropped.push(p); else keep.push(p); });
      var finish = function (added) {
        dropped.forEach(function (p) { removeImg(p); });
        setImgs(it, keep.concat(added || []));
        if (isNew) issues(UI.line).push(it);
        save(); closeOv(); render();
      };
      if (files.length) {
        btn.disabled = true;
        var uploaded = [], ts = Date.now().toString(36);
        files.reduce(function (p, file, i) {
          return p.then(function () {
            btn.textContent = 'กำลังอัปโหลดรูป ' + (i + 1) + '/' + files.length + '…';
            var path = UI.line + '/' + it.date + '/' + it.id + '-' + ts + '-' + i + '.jpg';
            return shrink(file).then(function (b) { return upload(b, path); }).then(function (resPath) { uploaded.push(resPath); });
          });
        }, Promise.resolve()).then(function () { finish(uploaded); }, function (err) {
          btn.disabled = false; btn.textContent = 'บันทึก'; say('⚠ อัปโหลดรูปไม่สำเร็จ: ' + (err && err.message || err));
        });
        return;
      }
      finish([]);
    });
    var del = f.querySelector('[data-del]');
    if (del) del.addEventListener('click', function () {
      if (!W.confirm('ลบปัญหานี้?')) return;
      var arr = issues(UI.line), i = arr.indexOf(it); if (i >= 0) arr.splice(i, 1);
      if (it.src) { var sk = load(); sk.skip = sk.skip || {}; (sk.skip[UI.line] = sk.skip[UI.line] || []).push(it.src); }   /* a PDF problem deleted here is not added again */
      imgList(it).forEach(function (p) { removeImg(p); });
      save(); closeOv(); render();
    });
  }
  function photo(paths, startIdx, opener) {
    var list = Array.isArray(paths) ? paths.filter(Boolean) : (paths ? [paths] : []);
    if (!list.length) return;
    var idx = Math.max(0, Math.min(list.length - 1, +startIdx || 0));
    var f = dialog(list.length > 1 ? 'รูปปัญหา (' + (idx + 1) + ' / ' + list.length + ')' : 'รูปปัญหา',
      '<div class="ic-gal-wrap"><div class="ic-gal-stage"><img class="ic-big" alt="รูปปัญหา"></div>' +
      (list.length > 1 ? '<div class="ic-gal-nav"><button type="button" class="btn-g" data-gal="prev">◀ ก่อนหน้า</button><span class="ic-gal-cnt">' + (idx + 1) + ' / ' + list.length + '</span><button type="button" class="btn-g" data-gal="next">ถัดไป ▶</button></div>' +
      '<div class="ic-gal-thumbs">' + list.map(function (p, k) { return '<button type="button" class="ic-gal-th' + (k === idx ? ' on' : '') + '" data-gal-i="' + k + '" aria-label="รูปที่ ' + (k + 1) + '"><img alt="" data-ic-src="' + esc(p) + '"></button>'; }).join('') + '</div>' : '') + '</div>',
      '<button type="button" class="btn-g" data-x>ปิด</button>', opener);
    loadImgs(f);
    var big = f.querySelector('.ic-big'), tit = f.querySelector('#icT'), cntEl = f.querySelector('.ic-gal-cnt');
    function show(n) {
      idx = (n + list.length) % list.length;
      if (tit && list.length > 1) tit.textContent = 'รูปปัญหา (' + (idx + 1) + ' / ' + list.length + ')';
      if (cntEl) cntEl.textContent = (idx + 1) + ' / ' + list.length;
      Array.prototype.forEach.call(f.querySelectorAll('.ic-gal-th'), function (b, k) { b.classList.toggle('on', k === idx); });
      imgUrl(list[idx]).then(function (u) { if (big && big.isConnected) big.src = u; }, function () { say('โหลดรูปไม่ได้ (ต้องล็อกอิน)'); });
    }
    show(idx);
    if (list.length > 1) {
      f.addEventListener('click', function (e) {
        var nav = e.target.closest && e.target.closest('[data-gal]');
        if (nav) { show(idx + (nav.getAttribute('data-gal') === 'prev' ? -1 : 1)); return; }
        var th = e.target.closest && e.target.closest('[data-gal-i]');
        if (th) show(+th.getAttribute('data-gal-i'));
      });
      var onArrow = function (e) {
        if (!ov || !f.isConnected) { D.removeEventListener('keydown', onArrow, true); return; }
        if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
      };
      D.addEventListener('keydown', onArrow, true);
    }
  }

  /* ---------- events ---------- */
  function jumpDay(d, scroll) {
    UI.day = d;
    UI.mode = 'day';
    if (/^\d{4}-\d{2}-\d{2}$/.test(d) && d.slice(0, 7) !== UI.ym) UI.ym = d.slice(0, 7);
    render();
    if (scroll) { var box = D.querySelector('#icBoard .ic-day'); if (box) box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }
  D.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest || !t.closest('#icBoard')) return;
    var b = t.closest('[data-ic],[data-ic-line],[data-ic-day],[data-ic-img],[data-ic-img-id]'); if (!b) return;
    if (b.hasAttribute('data-ic-line')) { UI.line = b.getAttribute('data-ic-line'); keepUi(); UI.day = ''; UI.mode = 'day'; render(); return; }
    if (b.hasAttribute('data-ic-img-id')) {
      var id0 = b.getAttribute('data-ic-img-id'), it0 = issues(UI.line).filter(function (x) { return x.id === id0; })[0];
      if (it0) photo(imgList(it0), +b.getAttribute('data-ic-img-idx') || 0, b);
      return;
    }
    if (b.hasAttribute('data-ic-img')) { photo([b.getAttribute('data-ic-img')], 0, b); return; }
    if (b.hasAttribute('data-ic-day') && !b.hasAttribute('data-ic')) { jumpDay(b.getAttribute('data-ic-day'), !!t.closest('svg,.ic-flag,.ic-dtpill')); return; }
    var a = b.getAttribute('data-ic');
    if (a === 'prev' || a === 'next') { UI.ym = shiftMonth(UI.ym, a === 'prev' ? -1 : 1); UI.day = ''; UI.mode = 'day'; render(); }
    else if (a === 'allopen') { UI.mode = 'open'; render(); var dBox = D.querySelector('#icBoard .ic-day'); if (dBox) dBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    else if (a === 'mode-day') { UI.mode = 'day'; render(); }
    else if (a === 'mode-all') { UI.mode = 'all'; render(); }
    else if (a === 'mode-open') { UI.mode = 'open'; render(); }
    else if (a === 'addline') lineDialog(null, b);
    else if (a === 'editline') lineDialog(line(UI.line), b);
    else if (a === 'addissue') issueDialog(null, b);
    else if (a === 'pdf') pickPdf();
    else if (a === 'dir') pickDir();
    else if (a === 'rescan') scanDir(true);
    else if (a === 'addmiss') {   /* follow a line found in the SharePoint folder, then read its files */
      var code = b.getAttribute('data-code'), sm = load();
      if (!sm.lines.some(function (l) { return codeOf(l.name) === code; })) { var nl = { id: uid(), name: code, model: '', start: '', tOee: 90, tNg: 0.5 }; sm.lines.push(nl); save(); UI.line = nl.id; keepUi(); }
      var sn = lsGet('ux_initctl_seen'); Object.keys(sn).forEach(function (k) { if (k.indexOf(code + '|') === 0) delete sn[k]; }); lsSet('ux_initctl_seen', sn);
      dirMiss = dirMiss.filter(function (c) { return c !== code; }); render(); scanDir(false);
    }
    else if (a === 'editissue') { var id = b.getAttribute('data-id'); issueDialog(issues(UI.line).filter(function (x) { return x.id === id; })[0], b); }
  });
  D.addEventListener('change', function (e) {
    var t = e.target; if (!t || !t.classList || !t.classList.contains('ic-in') || t.readOnly) return;
    var k = t.getAttribute('data-ic-k'), d = t.getAttribute('data-ic-d'), v = String(t.value).trim(), n = v === '' ? null : num(v);
    if (v !== '' && n == null) { say('ใส่ได้เฉพาะตัวเลข'); t.value = ''; return; }
    if (k === 'oee' && n != null && (n < 0 || n > 100)) { say('%OEE ต้องอยู่ระหว่าง 0–100'); return; }
    setDay(UI.line, d, k, n); UI.day = d; render();
  });
  D.addEventListener('keydown', function (e) {   /* Enter moves to the next day, like Excel; Enter/Space opens purple issue badge */
    var t = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && t && t.closest && t.closest('#icBoard .ic-flag[data-ic-day]')) {
      e.preventDefault();
      jumpDay(t.closest('[data-ic-day]').getAttribute('data-ic-day'), true);
      return;
    }
    if (e.key !== 'Enter' || !t || !t.classList || !t.classList.contains('ic-in')) return;
    e.preventDefault(); t.blur();
    setTimeout(function () { var all = Array.prototype.slice.call(D.querySelectorAll('#icBoard .ic-in[data-ic-k="' + t.getAttribute('data-ic-k') + '"]')), i = all.findIndex(function (x) { return x.getAttribute('data-ic-d') === t.getAttribute('data-ic-d'); }); if (all[i + 1]) all[i + 1].focus(); }, 0);
  });

  /* ---------- import the MFG "OEE ASxxx" PDF (drag & drop, file button, or a OneDrive-synced SharePoint folder) ----------
     pdf.js (Mozilla, Apache-2.0) is loaded only when a PDF is read; modulepreload + integrity keeps SRI, and the worker
     module runs on the main thread (globalThis.pdfjsWorker) so no extra Worker or eval is needed. Reading stays in the browser. */
  var PDFJS = 'vendor/pdfjs-6.5.438/', PDF_SRI = {
    'pdf.min.js': 'sha384-8Nzt4NtLKsO5Ksqwrdc+JzLh0297H8590bi0lcBPKcMRxReio/DNZsRsiBMZydqe',
    'pdf.worker.min.js': 'sha384-h2OX4gf3I6e1sZFfB/7wpAKzqaygzUba1e7GWT5x1gZqWrNDRIrSERQHlEFPSfu+'
  }, pdfP = null;
  function preload(name) {
    var href = new URL(PDFJS + name, D.baseURI).href;
    return new Promise(function (res, rej) {
      var l = D.createElement('link'); l.rel = 'modulepreload'; l.href = href; l.integrity = PDF_SRI[name]; l.crossOrigin = 'anonymous';
      l.onload = function () { res(href); }; l.onerror = function () { rej(new Error('โหลดตัวอ่าน PDF ไม่สำเร็จ (' + name + ')')); };
      D.head.appendChild(l);
    });
  }
  function pdfLib() {
    if (!pdfP) pdfP = Promise.all([preload('pdf.min.js'), preload('pdf.worker.min.js')]).then(function (u) {
      return Promise.all([import(u[0]), import(u[1])]);
    }).then(function (m) { globalThis.pdfjsWorker = m[1]; m[0].GlobalWorkerOptions.workerSrc = new URL(PDFJS + 'pdf.worker.min.js', D.baseURI).href; return m[0]; });
    pdfP.catch(function () { pdfP = null; });
    return pdfP;
  }
  function pdfItems(buf) {
    return pdfLib().then(function (lib) {
      var task = lib.getDocument({ data: new Uint8Array(buf), isEvalSupported: false, disableFontFace: true, useSystemFonts: false, disableAutoFetch: true, disableStream: true });
      return task.promise.then(function (doc) { return doc.getPage(1).then(function (p) { return p.getTextContent(); }).then(function (tc) { try { task.destroy(); } catch (e) { /* ignore */ } return tc.items; }); });
    });
  }
  /* parse:start */
  function parseOee(raw) {
    var MO = { 'ม.ค': 1, 'ก.พ': 2, 'มี.ค': 3, 'เม.ย': 4, 'พ.ค': 5, 'มิ.ย': 6, 'ก.ค': 7, 'ส.ค': 8, 'ก.ย': 9, 'ต.ค': 10, 'พ.ย': 11, 'ธ.ค': 12 };
    var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    var it = raw.map(function (i) { return { s: String(i.str || '').trim(), x: i.transform[4], y: i.transform[5], w: i.width || 0 }; }).filter(function (i) { return i.s; });
    it.forEach(function (i) { i.c = i.x + i.w / 2; });
    it.sort(function (a, b) { return b.y - a.y || a.x - b.x; });
    var rows = [];
    it.forEach(function (i) { var r = rows.filter(function (q) { return Math.abs(q.y - i.y) <= 4; })[0]; if (!r) rows.push(r = { y: i.y, it: [] }); r.it.push(i); });
    rows.forEach(function (r) { r.it.sort(function (a, b) { return a.x - b.x; }); });
    var join = function (arr) { var o = '', prev = null; arr.forEach(function (i) { o += (prev && i.x - (prev.x + prev.w) > 1.5 ? ' ' : '') + i.s; prev = i; }); return o.replace(/\s+/g, ' ').trim(); };
    var text = rows.map(function (r) { return join(r.it); }).join(' \n ');
    var flat = text.replace(/\s*\.\s*/g, '.');
    var res = { code: '', month: '', start: '', tOee: null, days: {}, defects: [] };
    var mc = /\(OEE\)\s*([A-Z]{1,4})\s*-?\s*(\d{2,5})/i.exec(text); if (mc) res.code = mc[1].toUpperCase() + (+mc[2]);
    var mm = /(มี\.ค|มิ\.ย|เม\.ย|ม\.ค|ก\.พ|พ\.ค|ก\.ค|ส\.ค|ก\.ย|ต\.ค|พ\.ย|ธ\.ค)\.?\s*'?\s*(\d{2,4})/.exec(flat);
    if (mm) { var yy = +mm[2]; yy = yy < 100 ? (yy >= 60 ? 1957 + yy : 2000 + yy) : yy > 2400 ? yy - 543 : yy; res.month = yy + '-' + p2(MO[mm[1]]); }
    var mt = /Target\s*(\d{2,3}(?:\.\d+)?)\s*%\s*OEE/i.exec(text); if (mt) res.tOee = +mt[1];
    var ms = /เริ่มเดินงานวันที่\s*(\d{1,2})\s*\/\s*(\d{1,2})\s*\/\s*(\d{4})/.exec(text);
    if (ms) { var sy = +ms[3]; res.start = (sy > 2400 ? sy - 543 : sy) + '-' + p2(+ms[2]) + '-' + p2(+ms[1]); }
    if (!res.month) return res;
    var isHead = function (r) { var n = r.it.filter(function (i) { return /^\d{1,2}$/.test(i.s); }).map(function (i) { return +i.s; }); if (n.length < 28) return false; for (var k = 0; k < 28; k++) if (n[k] !== k + 1) return false; return true; };
    var heads = rows.filter(isHead);
    heads.forEach(function (h) {
      h.cols = h.it.filter(function (i) { return /^\d{1,2}$/.test(i.s); }).slice(0, 31).map(function (i) { return { d: +i.s, c: i.c }; });
      h.gap = (h.cols[h.cols.length - 1].c - h.cols[0].c) / (h.cols.length - 1);
    });
    var near = function (h, c) { var b = null; h.cols.forEach(function (q) { if (!b || Math.abs(q.c - c) < Math.abs(b.c - c)) b = q; }); return b && Math.abs(b.c - c) < h.gap * 0.6 ? b.d : 0; };
    heads.forEach(function (h, hi) {
      var nx = heads[hi + 1] ? heads[hi + 1].y : -1e9, left = h.cols[0].c - h.gap * 0.6;
      rows.forEach(function (r) {
        if (!(r.y < h.y && r.y > nx) || r.vals) return;
        var vals = {}, any = false;
        r.it.filter(function (i) { return i.x >= left; }).forEach(function (i) { var v = parseFloat(i.s.replace(/[%,]/g, '')); if (!/^-?[\d.,]+%?$/.test(i.s) || !isFinite(v)) return; var d = near(h, i.c); if (d) { vals[d] = v; any = true; } });
        if (!any) return;
        r.label = join(r.it.filter(function (i) { return i.x < left; })); r.vals = vals; r.table = hi;
      });
    });
    rows.forEach(function (r) { if (r.vals && !r.label) { var o = rows.filter(function (q) { return q !== r && !q.vals && Math.abs(q.y - r.y) <= 8 && q.it.every(function (i) { return i.x < 500; }); })[0]; if (o) r.label = join(o.it); } });
    var by = function (re) { return rows.filter(function (r) { return r.vals && re.test(String(r.label || '').replace(/\s/g, '')); })[0]; };
    var out = by(/^ยอดผลิต/), ae = by(/^%?AE$/i), pe = by(/^%?PE$/i), qe = by(/^%?QE$/i), ng = by(/^จ.{0,2}นวนงานเสีย/);
    var oeeLab = {};
    if (heads[0]) it.filter(function (i) { return i.y > heads[0].y && /^\d{1,3}(\.\d+)?%$/.test(i.s); }).forEach(function (i) {
      var d = near(heads[0], i.c), v = parseFloat(i.s); if (d && v > 0 && (!oeeLab[d] || i.y > oeeLab[d].y)) oeeLab[d] = { v: v, y: i.y };
    });
    for (var d = 1; d <= 31; d++) {
      var o = out && out.vals[d]; if (!o) continue;
      var a = ae && ae.vals[d], p = pe && pe.vals[d], q = qe && qe.vals[d];
      var calc = a != null && p != null && q != null ? Math.round(a * p * q / 100) / 100 : null;
      res.days[res.month + '-' + p2(d)] = { out: o, ng: ng && ng.vals[d] != null ? ng.vals[d] : null, oee: oeeLab[d] ? oeeLab[d].v : calc };
    }
    /* Top defect 1: the per-process table right after "จำนวนงานเสีย" (Loss tables have their own header and are skipped) */
    var tabDays = {};
    if (ng && heads[ng.table + 1]) {
      var th = heads[ng.table + 1], drop = /part\s*drop/i.test(join(th.it));
      rows.filter(function (r) { return r.vals && r.table === ng.table + 1 && r.label && !/^loss/i.test(r.label); }).forEach(function (r) {
        Object.keys(r.vals).forEach(function (k) { if (r.vals[k] > 0) { var dt = res.month + '-' + p2(+k); tabDays[dt] = 1; res.defects.push({ date: dt, title: (drop ? 'Part drop · ' : '') + r.label, qty: r.vals[k] }); } });
      });
    }
    /* Top defect 2: the call-out notes on the %Defect chart, for days the table does not cover */
    if (heads.length >= 3) {
      var top = heads[0].y, bot = heads[1].y;
      var note = it.filter(function (i) { return i.y < top - 6 && i.y > bot + 6 && !/^-?\d+\.\d{2}$|%$|^[.\s:=-]+$/.test(i.s) && !/^%?\s*Defect\b|^Target$|^Axis Title$/i.test(i.s); });
      var trow = rows.filter(function (r) { return /%\s*Defect\s*[A-Z]{1,4}/i.test(join(r.it)) && r.y < top && r.y > bot; })[0];
      if (trow) { var tx = trow.it.filter(function (i) { return /Defect/i.test(i.s); })[0]; note = note.filter(function (i) { return !(trow.it.indexOf(i) >= 0 && i.x >= tx.x - 2); }); }
      var grp = note.map(function (i) { return [i]; }), joined = true;
      var close = function (A, B) { return A.some(function (a) { return B.some(function (b) { return Math.abs(a.y - b.y) <= 22 && Math.max(a.x, b.x) - Math.min(a.x + a.w, b.x + b.w) <= 12; }); }); };
      while (joined) { joined = false; for (var x1 = 0; x1 < grp.length && !joined; x1++) for (var x2 = x1 + 1; x2 < grp.length; x2++) if (close(grp[x1], grp[x2])) { grp[x1] = grp[x1].concat(grp[x2]); grp.splice(x2, 1); joined = true; break; } }
      var ngDays = Object.keys(res.days).filter(function (k) { return res.days[k].ng > 0; });
      var per = {};
      grp.forEach(function (g) {
        var cx = (Math.min.apply(null, g.map(function (i) { return i.x; })) + Math.max.apply(null, g.map(function (i) { return i.x + i.w; }))) / 2, best = '', bd = 1e9;
        ngDays.forEach(function (k) { var col = heads[1].cols.filter(function (q) { return q.d === +k.slice(8); })[0]; if (col && Math.abs(col.c - cx) < bd) { bd = Math.abs(col.c - cx); best = k; } });
        if (!best || bd > heads[1].gap * 5 || tabDays[best]) return;
        var lines = []; g.sort(function (a, b) { return b.y - a.y || a.x - b.x; }).forEach(function (i) { var l = lines.filter(function (q) { return Math.abs(q.y - i.y) <= 4; })[0]; if (!l) lines.push(l = { y: i.y, it: [] }); l.it.push(i); });
        var t = lines.map(function (l) { return join(l.it.sort(function (a, b) { return a.x - b.x; })); }).join(' ').replace(/\s+/g, ' ').trim();
        if (!/[A-Za-z\u0E00-\u0E7F]{2}/.test(t)) return;
        var parts = /(^|\s)\d{1,2}\s?\.(?=\s*\D)/.test(t) ? t.split(/(?:^|\s)\d{1,2}\s?\.(?=\s*\D)/) : t.split(/\s(?=P\s?\.\s?\d)/);
        parts.map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (s) {
          var qm = /(\d+)\s*(?:ชิ้น|ชิ้|ชนิ้|pcs|pc)/i.exec(s) || /[:=]\s*(\d+)/.exec(s);
          (per[best] = per[best] || []).push({ date: best, title: s.replace(/\s*[:=]?\s*\d+\s*(?:ชิ้น|ชิ้|ชนิ้|pcs\.?|pc\.?)\s*$/i, '').replace(/[\s:=]+$/, '') || s, qty: qm ? +qm[1] : null });
        });
      });
      Object.keys(per).forEach(function (k) { var l = per[k]; if (l.length === 1 && l[0].qty == null) l[0].qty = res.days[k].ng; l.forEach(function (x) { res.defects.push({ date: x.date, title: x.title, qty: x.qty || 0 }); }); });
    }
    return res;
  }
  /* parse:end */
  function codeOf(s) { var m = /([A-Z]{1,4})\s*-?\s*0*(\d{1,5})/i.exec(String(s || '')); return m ? m[1].toUpperCase() + (+m[2]) : ''; }
  function keyOf(s) { return String(s || '').toLowerCase().replace(/[\s.:=,;-]+/g, ''); }
  function applyOee(r, file, ask) {
    var s = load(); if (!r.code || !r.month || !Object.keys(r.days).length) throw new Error('ไฟล์ “' + file + '” ไม่ใช่รายงาน OEE ที่อ่านได้');
    var L = s.lines.filter(function (l) { return codeOf(l.name) === r.code; })[0];
    if (!L) {
      if (!ask) return { miss: r.code };
      if (!W.confirm('ยังไม่มีไลน์ ' + r.code + ' — เพิ่มไลน์ใหม่จากไฟล์ “' + file + '”?')) return { miss: r.code, no: 1 };
      var first = Object.keys(r.days).sort()[0];
      L = { id: uid(), name: r.code, model: '', start: r.start || first, tOee: r.tOee || 90, tNg: 0.5 }; s.lines.push(L);
    }
    if (!L.start) L.start = r.start || Object.keys(r.days).sort()[0];
    if (r.tOee && L.tOee == null) L.tOee = r.tOee;
    s.days[L.id] = s.days[L.id] || {};
    Object.keys(r.days).forEach(function (d) { var v = r.days[d], o = s.days[L.id][d] || {}; ['out', 'ng', 'oee'].forEach(function (k) { if (v[k] != null) o[k] = v[k]; }); s.days[L.id][d] = o; });
    var list = issues(L.id), skip = (s.skip && s.skip[L.id]) || [], added = 0;
    r.defects.forEach(function (x) {
      var src = 'pdf|' + x.date + '|' + keyOf(x.title), ex = list.filter(function (i) { return i.src === src; })[0];
      if (ex) { if (+ex.qty !== +x.qty) ex.qty = x.qty; return; }
      if (skip.indexOf(src) >= 0) return;
      list.push({ id: uid(), date: x.date, title: x.title, qty: x.qty, img: '', actions: [], done: false, src: src }); added++;
    });
    s.imp = s.imp || {}; s.imp[L.id] = { file: file, at: Date.now() };
    save(); if (ask) { UI.line = L.id; UI.ym = r.month; UI.day = ''; keepUi(); }   /* a background folder read does not move the view */
    return { line: L.name, days: Object.keys(r.days).length, added: added };
  }
  function importFiles(files, ask) {
    var list = Array.prototype.filter.call(files || [], function (f) { return /\.pdf$/i.test(f.name) || f.type === 'application/pdf'; });
    if (!list.length) { say('เลือกได้เฉพาะไฟล์ PDF รายงาน OEE'); return Promise.resolve([]); }
    say('📄 กำลังอ่าน ' + list.length + ' ไฟล์…');
    var done = [], miss = [];
    return list.reduce(function (p, f) {
      return p.then(function () { return f.arrayBuffer(); }).then(pdfItems).then(function (items) {
        var r = applyOee(parseOee(items), f.name, ask); if (r.miss) miss.push(r.miss); else done.push(r);
      }).catch(function (e) { say('⚠ ' + (e && e.message || e)); });
    }, Promise.resolve()).then(function () {
      render();
      if (done.length) say('✅ นำเข้าแล้ว ' + done.map(function (r) { return r.line + ' (' + r.days + ' วัน' + (r.added ? ', ปัญหาใหม่ ' + r.added : '') + ')'; }).join(' · '));
      return { done: done, miss: miss };
    });
  }
  /* watched folder: the SharePoint library synced to this PC with OneDrive */
  var canDir = typeof W.showDirectoryPicker === 'function' && !!W.indexedDB, dirName = '', dirState = '', dirMiss = [], scanning = false;
  function idb(mode, fn) {
    return new Promise(function (res, rej) {
      var o = indexedDB.open('ux-qe-initctl', 1);
      o.onupgradeneeded = function () { o.result.createObjectStore('kv'); };
      o.onerror = function () { rej(o.error); };
      o.onsuccess = function () { var t = o.result.transaction('kv', mode), st = t.objectStore('kv'), q = fn(st); t.oncomplete = function () { res(q && q.result); o.result.close(); }; t.onerror = function () { rej(t.error); }; };
    });
  }
  function getDir() { return canDir ? idb('readonly', function (st) { return st.get('dir'); }).catch(function () { return null; }) : Promise.resolve(null); }
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  function pickDir() {
    W.showDirectoryPicker({ id: 'qe-initctl', mode: 'read' }).then(function (h) {
      return idb('readwrite', function (st) { return st.put(h, 'dir'); }).then(function () { dirName = h.name; lsSet('ux_initctl_seen', {}); say('📁 ตั้งโฟลเดอร์ “' + h.name + '” แล้ว'); return scanDir(true); });
    }).catch(function (e) { if (e && e.name !== 'AbortError') say('⚠ เลือกโฟลเดอร์นี้ไม่ได้'); });
  }
  function walk(h) {   /* newest year / month folders only; every day, group and line folder below them */
    var found = [], seen = 0;
    function go(dir, path, kind) {
      var subs = [], it = dir.values();
      function next() {
        return it.next().then(function (r) {
          if (r.done || ++seen > 6000) return;
          var e = r.value;
          if (e.kind === 'file' && /^OEE\s*[A-Z]{1,4}\s*-?\s*\d+.*\.pdf$/i.test(e.name)) found.push({ h: e, path: path, code: codeOf(e.name.replace(/^OEE/i, '')) });
          else if (e.kind === 'directory') subs.push(e);
          return next();
        });
      }
      return next().then(function () {
        var yr = subs.filter(function (e) { return /^(20|25)\d\d$/.test(e.name); }).sort(function (a, b) { return +b.name - +a.name; }).slice(0, 2);
        var isMo = function (e) { return /^\d{1,2}\s*[._-]\s*[A-Za-z\u0E00-\u0E7F]{3,}/.test(e.name) || (kind === 'y' && /^\d{1,2}(\D|$)/.test(e.name)); };   /* "12.Dec" anywhere, or a number under a year */
        var mo = subs.filter(isMo).sort(function (a, b) { return parseInt(b.name, 10) - parseInt(a.name, 10); }).slice(0, 2);
        var rest = subs.filter(function (e) { return yr.indexOf(e) < 0 && mo.indexOf(e) < 0 && !/^(20|25)\d\d$/.test(e.name) && !isMo(e) && kind !== 'y'; });   /* under a year only the month folders (not "Master Folder") */
        var all = yr.map(function (e) { return [e, 'y']; }).concat(mo.map(function (e) { return [e, 'm']; }), rest.map(function (e) { return [e, kind === 'm' && /^\d{1,2}$/.test(e.name) ? 'd' : '']; }));
        return all.reduce(function (p, x) { return p.then(function () { return path.length < 9 ? go(x[0], path.concat([{ n: x[0].name, k: x[1] }]), x[1]) : null; }); }, Promise.resolve());
      });
    }
    var rk = /^(20|25)\d\d$/.test(h.name) ? 'y' : /^\d{1,2}\s*[._-]\s*[A-Za-z]{3,}/.test(h.name) ? 'm' : '';   /* the picked folder itself may be a year ("2026") or a month */
    return go(h, rk ? [{ n: h.name, k: rk }] : [], rk).then(function () { return found; });
  }
  function pathDate(path) { var y = '', m = '', d = ''; path.forEach(function (p) { if (p.k === 'y') y = p.n; else if (p.k === 'm') m = pad(parseInt(p.n, 10)); else if (p.k === 'd') d = pad(+p.n); }); return y + m + d; }
  function scanDir(userAsked) {
    if (scanning) return Promise.resolve(); scanning = true;
    return getDir().then(function (h) {
      if (!h) { dirState = ''; return; }
      dirName = h.name;
      return h.queryPermission({ mode: 'read' }).then(function (p) { return p === 'granted' || !userAsked ? p : h.requestPermission({ mode: 'read' }); }).then(function (p) {
        if (p !== 'granted') { dirState = 'ask'; return; }
        dirState = 'ok';
        return walk(h).then(function (found) {
          var best = {}, known = load().lines.map(function (l) { return codeOf(l.name); }), miss = {};
          found.forEach(function (f) {   /* only lines this page follows are read; other lines in the folder are just listed */
            if (known.indexOf(f.code) < 0) { miss[f.code] = 1; return; }
            var pd = pathDate(f.path), k = f.code + '|' + pd.slice(0, 6); if (!best[k] || pd > best[k].pd) best[k] = { h: f.h, pd: pd, k: k };
          });
          dirMiss = Object.keys(miss).sort();
          var keys = Object.keys(best).sort(function (a, b) { return best[a].pd < best[b].pd ? -1 : 1; });   /* older months first, so the newest ends up selected */
          return Promise.all(keys.map(function (k) { return best[k].h.getFile().then(function (f) { return { f: f, k: k, pd: best[k].pd }; }); }));
        }).then(function (list) {
          var seen = lsGet('ux_initctl_seen'), todo = [];
          list.forEach(function (x) { var sig = x.f.name + '|' + x.f.size + '|' + x.f.lastModified + '|' + x.pd; if (userAsked || seen[x.k] !== sig) { todo.push(x.f); seen[x.k] = sig; } });
          if (!todo.length) { if (userAsked) say('ไม่มีไฟล์ OEE ใหม่ในโฟลเดอร์ “' + h.name + '”'); lsSet('ux_initctl_seen', seen); return; }
          lsSet('ux_initctl_seen', seen);
          return importFiles(todo, false);
        });
      });
    }).catch(function () { dirState = 'ask'; }).then(function () { scanning = false; render(); });
  }
  function impBar(L, ro) {
    if (ro) return '';
    var imp = L && load().imp && load().imp[L.id], when = imp ? new Date(imp.at) : null;
    return '<div class="ic-imp"><button type="button" class="btn-g" data-ic="pdf">📄 นำเข้า PDF OEE</button>' +
      (canDir ? '<button type="button" class="btn-g" data-ic="dir" title="เลือกโฟลเดอร์ SharePoint ที่ซิงค์ด้วย OneDrive — ระบบหาไฟล์ “OEE ASxxx.pdf” ล่าสุดของแต่ละไลน์เองทุก 3 นาที">📁 ' + (dirName ? esc(dirName) : 'ตั้งโฟลเดอร์ SharePoint') + '</button>' +
        (dirName ? '<button type="button" class="btn-g" data-ic="rescan">' + (dirState === 'ask' ? '🔓 อนุญาตอ่านโฟลเดอร์' : '🔄 อ่านตอนนี้') + '</button>' : '') : '') +
      '<span class="ic-impst">' + (imp ? 'ล่าสุด: ' + esc(imp.file) + ' · ' + dmy(ymd(when)) + ' ' + pad(when.getHours()) + ':' + pad(when.getMinutes()) : 'หรือลากไฟล์ PDF “OEE ASxxx” มาวางในกรอบนี้') +
      (dirMiss.length ? '<br>ไลน์อื่นในโฟลเดอร์ (กดเพื่อติดตาม): ' + dirMiss.slice(0, 12).map(function (c) { return '<button type="button" class="ic-mini ic-miss" data-ic="addmiss" data-code="' + esc(c) + '">＋ ' + esc(c) + '</button>'; }).join(' ') : '') + '</span></div>';
  }
  function pickPdf() {
    var i = D.createElement('input'); i.type = 'file'; i.accept = '.pdf,application/pdf'; i.multiple = true;
    i.addEventListener('change', function () { importFiles(i.files, true); }); i.click();
  }
  function hasFiles(e) { var t = e.dataTransfer && e.dataTransfer.types; return !!t && Array.prototype.indexOf.call(t, 'Files') >= 0; }
  function inBoard(e) { var b = D.getElementById('icBoard'); return b && e.target && b.contains(e.target) && !viewer() ? b : null; }
  D.addEventListener('dragover', function (e) { var b = inBoard(e); if (!b || !hasFiles(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; b.classList.add('ic-drag'); });
  D.addEventListener('dragleave', function (e) { var b = D.getElementById('icBoard'); if (b && (!e.relatedTarget || !b.contains(e.relatedTarget))) b.classList.remove('ic-drag'); });
  D.addEventListener('drop', function (e) { var b = inBoard(e); if (!b || !hasFiles(e)) return; e.preventDefault(); b.classList.remove('ic-drag'); importFiles(e.dataTransfer.files, true); });
  setInterval(function () { var b = D.getElementById('icBoard'); if (canDir && dirState === 'ok' && !D.hidden && b && b.getClientRects().length && !ov) scanDir(false); }, 180000);
  getDir().then(function (h) { if (!h) return; dirName = h.name; return h.queryPermission({ mode: 'read' }).then(function (p) { dirState = p === 'granted' ? 'ok' : 'ask'; if (dirState === 'ok') scanDir(false); else render(); }); }).catch(function () { /* ignore */ });

  /* ---------- wiring: render when tab 4 is shown, follow data arriving from the Cloud ---------- */
  var tm = 0;
  function sched() { if (!tm) tm = setTimeout(function () { tm = 0; try { if (!D.getElementById('icBoard') || !D.getElementById('icBoard').isConnected || D.getElementById('icBoard').nextElementSibling !== host()) render(); } catch (e) { /* ignore */ } }, 120); }
  setInterval(function () {
    var r = ''; try { r = localStorage.getItem(KEY) || ''; } catch (e) { r = ''; }
    var box = D.getElementById('icBoard'); if (r === raw || !box || !box.getClientRects().length || ov || (D.activeElement && box.contains(D.activeElement))) return;
    load(); render();
  }, 4000);
  function start() { new MutationObserver(sched).observe(D.body, { childList: true, subtree: true }); sched(); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
