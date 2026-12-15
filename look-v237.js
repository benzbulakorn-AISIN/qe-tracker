/* look-v237: "🎨 ปรับแต่งหน้าตา" — per-device look settings, live preview.
   - Theme: Holo / Sky / Calm / Classic / Neo / Ember (presses core #themeBtn; Sky uses theme-sky-v183's flag)
   - Auto dark mode: follows the device light/dark setting (light theme by day, dark theme by night)
   - Accent colour: 12 presets + any colour (contrast is fixed automatically); status colours never change
   - Background, text size, spacing, solid cards, focus mode, ready-made styles
   Stored in localStorage "ux_look_v1" only. Names that start with "qe_" / "issue_tracker_" are synced
   to the shared Cloud DB by core, so this key must stay "ux_". The theme itself stays in core's "ui_theme".
   Loaded in <head> without defer so the html attributes are set before the first paint.
   No data / Supabase changes. Rollback: remove the <script> line from index.html. */
(function () {
  'use strict';
  if (window.__qeLook237) return; window.__qeLook237 = true;
  var D = document, H = D.documentElement, KEY = 'ux_look_v1';

  var THEMES = [
    ['holo', 'Holo', 'สว่าง · ค่าเริ่มต้น', 'linear-gradient(135deg,#eef2ff,#c7d2fe 55%,#fbcfe8)', 0],
    ['sky', 'Sky', 'สว่าง · ฟ้าสบายตา', 'linear-gradient(135deg,#f4f8fd,#bfdbfe 60%,#e0f2fe)', 0],
    ['calm', 'Calm', 'สว่าง · เรียบ', 'linear-gradient(135deg,#ffffff,#e2e8f0)', 0],
    ['classic', 'Classic', 'สว่าง · ชมพู', 'linear-gradient(135deg,#fdf2f8,#f9a8d4)', 0],
    ['neo', 'Neo', 'มืด · นีออน', 'linear-gradient(135deg,#060a16,#0e7490 70%,#7c3aed)', 1],
    ['ember', 'Ember', 'มืด · ถ่านไฟ', 'linear-gradient(135deg,#0b0605,#9a3412 70%,#f43f5e)', 1]
  ];
  /* id, name, light-theme colour (white text ≥ 4.5:1), dark-theme colour (≥ 4.5:1 on dark), 2nd colour */
  var ACC = [
    ['indigo', 'คราม', '#4f46e5', '#818cf8', '#ec4899'],
    ['violet', 'ม่วง', '#6d28d9', '#a78bfa', '#3b82f6'],
    ['grape', 'องุ่น', '#7e22ce', '#c084fc', '#ec4899'],
    ['fuchsia', 'บานเย็น', '#a21caf', '#e879f9', '#6366f1'],
    ['pink', 'ชมพู', '#be185d', '#f472b6', '#a855f7'],
    ['blue', 'น้ำเงิน', '#1d4ed8', '#60a5fa', '#06b6d4'],
    ['sky', 'ฟ้า', '#0369a1', '#38bdf8', '#6366f1'],
    ['cyan', 'น้ำทะเล', '#0e7490', '#22d3ee', '#8b5cf6'],
    ['teal', 'หัวเป็ด', '#0f766e', '#2dd4bf', '#3b82f6'],
    ['navy', 'กรมท่า', '#1e3a8a', '#93c5fd', '#0ea5e9'],
    ['slate', 'เทา', '#475569', '#cbd5e1', '#6366f1'],
    ['ink', 'กราไฟต์', '#27272a', '#e4e4e7', '#71717a']
  ];
  var BGS = [['', 'ตามธีม'], ['plain', 'เรียบ'], ['soft', 'ไล่สี'], ['dots', 'ลายจุด'], ['grid', 'ตาราง'], ['aurora', 'ออโรร่า']];
  var SIZES = [['s', 'เล็ก'], ['', 'ปกติ'], ['l', 'ใหญ่'], ['xl', 'ใหญ่มาก']];
  var DENSE = [['c', 'กระชับ'], ['', 'ปกติ'], ['r', 'โปร่ง']];
  var PRESETS = [
    ['🌊', 'ทะเลสดใส', { theme: 'sky', acc: 'sky', bg: 'soft' }],
    ['🌸', 'ซากุระ', { theme: 'classic', acc: 'pink', bg: 'dots' }],
    ['🍇', 'องุ่นพาสเทล', { theme: 'holo', acc: 'grape', bg: 'aurora' }],
    ['🌿', 'มินต์สบายตา', { theme: 'calm', acc: 'teal', bg: 'soft', solid: 1 }],
    ['🌙', 'กลางคืน', { theme: 'neo', acc: 'indigo', bg: 'soft' }],
    ['🔥', 'ถ่านไฟ', { theme: 'ember', acc: '', bg: '' }],
    ['👓', 'อ่านง่าย', { theme: 'calm', acc: 'navy', bg: 'plain', size: 'l', solid: 1, calm: 1 }],
    ['✨', 'ค่าเริ่มต้น', { theme: 'holo', acc: '', bg: '', size: '', dense: '', solid: 0, calm: 0, custom: '' }]
  ];
  var DEF = { acc: '', custom: '', bg: '', size: '', dense: '', solid: 0, calm: 0, auto: 0, light: 'holo', dark: 'neo' };

  /* ---------- state ---------- */
  function load() {
    var s = {}, k;
    try { s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (_) { s = {}; }
    for (k in DEF) if (!Object.prototype.hasOwnProperty.call(s, k)) s[k] = DEF[k];
    return s;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (_) {} }
  var ST = load();

  /* ---------- colour helpers ---------- */
  function rgb(hex) { var h = String(hex || '').replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); var n = parseInt(h, 16); return isFinite(n) && h.length === 6 ? [n >> 16 & 255, n >> 8 & 255, n & 255] : null; }
  function hex(c) { return '#' + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function lum(c) { var a = c.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mix(c, t, p) { return c.map(function (v, i) { return v + (t[i] - v) * p; }); }
  function fit(c, against, toward) { var i = 0; while (contrast(c, against) < 4.6 && i++ < 40) c = mix(c, toward, 0.08); return c; }
  function custom(h) {
    var c = rgb(h); if (!c) return null;
    var l = fit(c, [255, 255, 255], [0, 0, 0]), d = fit(c, [14, 22, 48], [255, 255, 255]);
    var two = [c[2], c[0], c[1]];                       /* rotate channels: a related second colour */
    return [hex(l), hex(d), hex(two)];
  }
  function accent() {
    if (ST.acc === 'custom') { var c = custom(ST.custom); return c ? ['custom', 'เลือกเอง', c[0], c[1], c[2]] : null; }
    for (var i = 0; i < ACC.length; i++) if (ACC[i][0] === ST.acc) return ACC[i];
    return null;
  }

  /* ---------- apply to <html> (CSS in ui-system-v237.css does the rest) ---------- */
  function attr(n, v) { if (v) { if (H.getAttribute(n) !== String(v)) H.setAttribute(n, v); } else if (H.hasAttribute(n)) H.removeAttribute(n); }
  function applyLook() {
    var a = accent();
    if (a) {
      H.style.setProperty('--lk-pl', a[2]); H.style.setProperty('--lk-pd', a[3]);
      H.style.setProperty('--lk-al', rgb(a[2]).join(',')); H.style.setProperty('--lk-ad', rgb(a[3]).join(','));
      H.style.setProperty('--lk-a2', rgb(a[4]).join(','));
    } else ['--lk-pl', '--lk-pd', '--lk-al', '--lk-ad', '--lk-a2'].forEach(function (p) { H.style.removeProperty(p); });
    attr('data-lk-acc', a ? a[0] : '');
    attr('data-lk-bg', ST.bg); attr('data-lk-size', ST.size); attr('data-lk-dense', ST.dense);
    attr('data-lk-solid', ST.solid ? '1' : ''); attr('data-lk-calm', ST.calm ? '1' : '');
  }
  applyLook();

  /* ---------- theme (core owns it; we press its own button) ---------- */
  var SKY = 'ux_theme_sky_v1';
  function B() { return D.body; }
  function coreTheme() {
    var c = B() && B().classList; if (!c) return '';
    if (c.contains('calm')) return 'calm';
    if (c.contains('neo')) return c.contains('holo') ? 'holo' : c.contains('ember') ? 'ember' : 'neo';
    return 'classic';
  }
  function curTheme() { var t = coreTheme(); return t === 'holo' && B().classList.contains('qe-sky') ? 'sky' : t; }
  function isDark(id) { return id === 'neo' || id === 'ember'; }
  function setTheme(id) {
    var btn = D.getElementById('themeBtn'), want = id === 'sky' ? 'holo' : id, i = 0;
    if (!btn || !B()) return false;
    while (coreTheme() !== want && i++ < 6) btn.click();
    if (coreTheme() !== want) return false;
    if (want === 'holo') {
      try { if (id === 'sky') localStorage.setItem(SKY, '1'); else localStorage.removeItem(SKY); } catch (_) {}
      B().classList.toggle('qe-sky', id === 'sky');
    }
    return true;
  }
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function autoTarget() { return mq && mq.matches ? ST.dark : ST.light; }
  function autoApply() { if (ST.auto && curTheme() !== autoTarget()) setTheme(autoTarget()); }
  if (mq) { var onMq = function () { autoApply(); syncForm(); }; if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq); }

  /* ---------- panel ---------- */
  var ov = null, opener = null, bodyOv = '';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function radio(name, val, inner, cls, label) {
    return '<label class="lk-opt ' + (cls || '') + '"' + (label ? ' title="' + esc(label) + '"' : '') + '><input type="radio" name="' + name + '" value="' + esc(val) + '"' + (label ? ' aria-label="' + esc(label) + '"' : '') + '><span>' + inner + '</span></label>';
  }
  function sw(on, label, help) {
    return '<label class="lk-sw"><input type="checkbox" name="' + on + '"><span class="lk-tg" aria-hidden="true"></span><span class="lk-swt">' + label + (help ? '<small>' + help + '</small>' : '') + '</span></label>';
  }
  function html() {
    var h = '<section class="lk-pn" role="dialog" aria-modal="true" aria-labelledby="lkLookT">' +
      '<header class="lk-hd"><h2 id="lkLookT">🎨 ปรับแต่งหน้าตา</h2><button type="button" class="lk-x" data-lk="close" aria-label="ปิดหน้าต่างปรับแต่งหน้าตา">✕</button></header>' +
      '<form class="lk-bd" novalidate>' +
      '<p class="lk-note">เห็นผลทันที · เก็บไว้ในเครื่องนี้เท่านั้น ไม่กระทบเครื่องอื่นหรือคนอื่น</p>' +
      '<h3 id="lkH0">⚡ สไตล์สำเร็จรูป</h3><div class="lk-pre" role="group" aria-labelledby="lkH0">' +
      PRESETS.map(function (p, i) { return '<button type="button" class="lk-pb" data-pre="' + i + '"><span aria-hidden="true">' + p[0] + '</span>' + esc(p[1]) + '</button>'; }).join('') + '</div>' +
      '<h3 id="lkH1">🖼 ธีม</h3><div class="lk-th" role="radiogroup" aria-labelledby="lkH1">' +
      THEMES.map(function (t) {
        return radio('theme', t[0], '<i class="lk-prev" style="background:' + t[3] + '"></i><b>' + t[1] + '</b><small>' + t[2] + '</small><em class="lk-slot" data-slot="' + t[0] + '"></em>', 'lk-tc', t[1] + ' — ' + t[2]);
      }).join('') + '</div>' +
      sw('auto', '🌓 สลับมืด/สว่างอัตโนมัติตามเครื่อง', 'กลางวันใช้ธีมสว่างที่เลือก · เมื่อเครื่องเป็นโหมดมืดใช้ธีมมืดที่เลือก') +
      '<p class="lk-hint" id="lkAutoHint" hidden></p>' +
      '<h3 id="lkH2">🎨 สีหลัก</h3><div class="lk-acc" role="radiogroup" aria-labelledby="lkH2">' +
      radio('acc', '', '<i class="lk-dot lk-def" aria-hidden="true"></i><small>ตามธีม</small>', 'lk-ac', 'สีตามธีม') +
      ACC.map(function (a) { return radio('acc', a[0], '<i class="lk-dot" style="background:' + a[2] + '"></i><small>' + a[1] + '</small>', 'lk-ac', 'สี' + a[1]); }).join('') +
      radio('acc', 'custom', '<i class="lk-dot lk-cus" aria-hidden="true"></i><small>เลือกเอง</small>', 'lk-ac', 'สีที่เลือกเอง') +
      '</div><div class="lk-cusrow" id="lkCusRow" hidden><label for="lkCus">เลือกสีของคุณ</label><input type="color" id="lkCus" name="custom" value="#4f46e5"><small>ระบบปรับความเข้มให้อ่านออกเองทั้งธีมสว่างและมืด</small></div>' +
      '<p class="lk-hint">สีสถานะงาน 🔴 เลยกำหนด · 🟠 ใกล้ครบ · 🟢 เสร็จ คงเดิมเสมอ</p>' +
      '<h3 id="lkH3">🌈 พื้นหลัง</h3><div class="lk-seg" role="radiogroup" aria-labelledby="lkH3">' + BGS.map(function (b) { return radio('bg', b[0], esc(b[1]), 'lk-bgo lk-bg-' + (b[0] || 'def')); }).join('') + '</div>' +
      '<h3 id="lkH4">🔠 ขนาดตัวอักษร</h3><div class="lk-seg" role="radiogroup" aria-labelledby="lkH4">' + SIZES.map(function (b) { return radio('size', b[0], esc(b[1])); }).join('') + '</div>' +
      '<h3 id="lkH5">📏 ระยะห่าง</h3><div class="lk-seg" role="radiogroup" aria-labelledby="lkH5">' + DENSE.map(function (b) { return radio('dense', b[0], esc(b[1])); }).join('') + '</div>' +
      '<h3>✨ อื่น ๆ</h3>' +
      sw('solid', '🧱 การ์ดทึบ อ่านง่ายขึ้น', 'ปิดความโปร่งใสของการ์ดและตาราง') +
      sw('calm', '🧘 โหมดโฟกัส', 'ซ่อนน้อง QE Navi ดาว และลดภาพเคลื่อนไหวทั้งหมด') +
      '</form>' +
      '<footer class="lk-ft"><button type="button" class="btn-g" data-lk="reset">↺ คืนค่าเริ่มต้น</button><button type="button" class="btn-p" data-lk="close">เสร็จ</button></footer>' +
      '</section>';
    return h;
  }
  function form() { return ov && ov.querySelector('form'); }
  function setRadio(f, name, val) { var r = f.querySelectorAll('input[name="' + name + '"]'); for (var i = 0; i < r.length; i++) r[i].checked = r[i].value === String(val || ''); }
  function syncForm() {
    var f = form(); if (!f) return;
    var cur = curTheme();
    setRadio(f, 'theme', cur); setRadio(f, 'acc', ST.acc); setRadio(f, 'bg', ST.bg); setRadio(f, 'size', ST.size); setRadio(f, 'dense', ST.dense);
    f.elements.auto.checked = !!ST.auto; f.elements.solid.checked = !!ST.solid; f.elements.calm.checked = !!ST.calm;
    var row = ov.querySelector('#lkCusRow'); row.hidden = ST.acc !== 'custom';
    if (ST.custom && rgb(ST.custom)) ov.querySelector('#lkCus').value = ST.custom;
    var slots = ov.querySelectorAll('.lk-slot');
    for (var i = 0; i < slots.length; i++) {
      var id = slots[i].getAttribute('data-slot'), t = !ST.auto ? '' : id === ST.light ? '☀ กลางวัน' : id === ST.dark ? '🌙 กลางคืน' : '';
      if (slots[i].textContent !== t) slots[i].textContent = t;
    }
    var hint = ov.querySelector('#lkAutoHint');
    hint.hidden = !ST.auto;
    hint.textContent = ST.auto ? 'ตอนนี้เครื่องเป็นโหมด' + (mq && mq.matches ? 'มืด' : 'สว่าง') + ' · เลือกธีมสว่างหรือมืดด้านบน ระบบจะจำไว้ใช้ตามช่วงนั้น' : '';
  }
  function pickTheme(id) {
    if (ST.auto) {
      if (isDark(id)) ST.dark = id; else ST.light = id;
      save(); autoApply();
    } else setTheme(id);
  }
  function onChange(e) {
    var t = e.target, n = t && t.name; if (!n) return;
    if (n === 'theme') pickTheme(t.value);
    else if (n === 'auto') {
      ST.auto = t.checked ? 1 : 0;
      if (ST.auto) { var c = curTheme(); if (isDark(c)) ST.dark = c; else ST.light = c; }
      save(); autoApply();
    }
    else if (n === 'custom') { ST.custom = t.value; ST.acc = 'custom'; save(); applyLook(); }
    else if (n === 'acc') { ST.acc = t.value; if (ST.acc === 'custom' && !ST.custom) ST.custom = ov.querySelector('#lkCus').value; save(); applyLook(); }
    else if (n === 'solid' || n === 'calm') { ST[n] = t.checked ? 1 : 0; save(); applyLook(); }
    else if (n === 'bg' || n === 'size' || n === 'dense') { ST[n] = t.value; save(); applyLook(); }
    syncForm();
  }
  function preset(i) {
    var p = PRESETS[i] && PRESETS[i][2]; if (!p) return;
    for (var k in p) if (k !== 'theme') ST[k] = p[k];
    save(); applyLook();
    if (p.theme) pickTheme(p.theme);
    syncForm();
    toast('ใช้สไตล์ “' + PRESETS[i][1] + '” แล้ว');
  }
  function reset() {
    ST = JSON.parse(JSON.stringify(DEF));
    save(); applyLook(); setTheme('holo'); syncForm(); toast('คืนค่าหน้าตาเริ่มต้นแล้ว');
  }
  function toast(msg) {
    var s = ov && ov.querySelector('.lk-live'); if (!s) return;
    s.textContent = ''; setTimeout(function () { s.textContent = msg; }, 30);
  }
  var FOC = 'button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])';
  function focusables() { return Array.prototype.filter.call(ov.querySelectorAll(FOC), function (n) { return n.getClientRects().length && !(n.type === 'radio' && !n.checked && hasChecked(n)); }); }
  function hasChecked(r) { return !!ov.querySelector('input[name="' + r.name + '"]:checked'); }
  function onKey(e) {
    if (!ov) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key !== 'Tab') return;
    var f = focusables(); if (!f.length) return;
    var a = D.activeElement, first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (a === first || !ov.contains(a))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (a === last || !ov.contains(a))) { e.preventDefault(); first.focus(); }
  }
  function open(from) {
    if (ov) return;
    opener = from || D.activeElement;
    ov = D.createElement('div'); ov.className = 'lk-ov'; ov.id = 'lkLook';
    ov.innerHTML = html();
    var live = D.createElement('div'); live.className = 'lk-live'; live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite');
    ov.querySelector('.lk-pn').appendChild(live);
    D.body.appendChild(ov);
    bodyOv = D.body.style.overflow; D.body.style.overflow = 'hidden';
    syncForm();
    form().addEventListener('change', onChange);
    form().addEventListener('input', function (e) { if (e.target && e.target.name === 'custom') onChange(e); });
    ov.addEventListener('click', function (e) {
      if (e.target === ov) { close(); return; }
      var b = e.target.closest && e.target.closest('[data-lk],[data-pre]'); if (!b) return;
      if (b.getAttribute('data-pre') != null) preset(+b.getAttribute('data-pre'));
      else if (b.getAttribute('data-lk') === 'close') close();
      else if (b.getAttribute('data-lk') === 'reset') reset();
    });
    D.addEventListener('keydown', onKey, true);
    setTimeout(function () { var c = ov && ov.querySelector('input[name="theme"]:checked') || ov && ov.querySelector('.lk-x'); if (c) c.focus(); }, 30);
  }
  function close() {
    if (!ov) return;
    D.removeEventListener('keydown', onKey, true);
    ov.remove(); ov = null;
    D.body.style.overflow = bodyOv;
    if (opener && opener.isConnected && opener.getClientRects().length) try { opener.focus({ preventScroll: true }); } catch (_) {}
  }

  /* ---------- entry points: sidebar button + item in the "เครื่องมือ" menu ---------- */
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.8-.5-1.2 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/></svg>';
  function addSidebar() {
    var sb = D.getElementById('qe105Sb'); if (!sb || sb.querySelector('.lk-sbb')) return;
    var tools = sb.querySelectorAll('.qe105-tl'), help = null, i;
    for (i = 0; i < tools.length; i++) if (/คู่มือ/.test(tools[i].getAttribute('aria-label') || '')) help = tools[i];
    if (!help) return;
    var b = D.createElement('button'); b.type = 'button'; b.className = 'qe105-it qe105-tl lk-sbb';
    b.title = 'ปรับแต่งหน้าตา — ธีม สี พื้นหลัง ขนาดตัวอักษร'; b.setAttribute('aria-label', 'ปรับแต่งหน้าตา — ธีม สี พื้นหลัง ขนาดตัวอักษร');
    b.innerHTML = '<span class="qe105-ic">' + ICON + '</span><span class="qe105-tx">หน้าตา</span>';
    help.parentNode.insertBefore(b, help.nextSibling);
  }
  function addMenu() {
    var m = D.getElementById('nvMenu'); if (!m || m.querySelector('.lk-mi')) return;
    var nxt = m.querySelector('.nv-mi[data-a="nxt"]'); if (!nxt) return;
    var b = D.createElement('button'); b.type = 'button'; b.className = 'nv-mi lk-mi'; b.setAttribute('role', 'menuitem');
    b.innerHTML = '<span class="mi-ic" aria-hidden="true">🖌️</span><span>ปรับแต่งหน้าตา<small>ธีม · สี · พื้นหลัง · ขนาดตัวอักษร · โหมดมืด</small></span>';
    nxt.parentNode.insertBefore(b, nxt.nextSibling);
  }
  var t0 = 0;
  function later() { if (!t0) t0 = setTimeout(function () { t0 = 0; addSidebar(); addMenu(); }, 60); }
  D.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.lk-sbb,.lk-mi'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var fromMenu = b.classList.contains('lk-mi');
    if (fromMenu) D.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    var mb = D.getElementById('nvMenuBtn');
    open(fromMenu && mb && mb.getClientRects().length ? mb : b);
  }, true);

  function start() {
    addSidebar(); addMenu();
    new MutationObserver(later).observe(D.body, { childList: true, subtree: true });
    /* auto dark: wait until core has wired its theme button */
    var n = 0;
    (function wait() {
      var btn = D.getElementById('themeBtn');
      if (btn && typeof btn.onclick === 'function' && coreTheme()) { autoApply(); return; }
      if (n++ < 40) setTimeout(wait, 250);
    })();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
  window.QELook = { open: open, close: close };
})();
