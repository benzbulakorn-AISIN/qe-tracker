/*! QE Elec. Daily Job Tracker — avatars-v198.js (4-Dec-2026) — replaces avatars-v195.js (same code + v198 below)
 *  v198: · pictures on "☀️ วันนี้" (owner name in each line, meetings) and "📥 งานของฉัน" (👤 owner, header)
 *        · more names recognised: P'/พี่/คุณ prefix, e-mail, (nick) in the short name, and the team alias
 *          lists of Meeting › ตั้งค่าทีม (new members added there are matched automatically)
 *  Roll back v198 only: in index.html change avatars-v198.js back to avatars-v195.js (old SRI hash).
 *
 *  (original v195 header)
 *  Face pictures for people, taken from Main QE Jobs › 6 Organization (same pictures, same storage).
 *  - Tracker › "ผู้แจ้ง": small round picture + name. No picture → first letter in the person's colour.
 *    "QE All" → the app logo ("QE").
 *  - Bottom-left account circle shows your own picture. The 📷 button on the circle lets you change
 *    or remove YOUR picture (matched by your login e-mail / name with the Organization chart).
 *  - Pictures are stored exactly like the Organization page: localStorage "qe_org_photo_<key>"
 *    (160×160 JPEG). That key prefix is already synced to the Cloud by the core, so everyone sees the
 *    same picture (in "ต้องกดบันทึก" mode: after 💾 บันทึก). No new storage key, table or API.
 *  Also (same release): pictures next to people's names on other pages (Main QE Jobs PCR I/C + workload,
 *  Organization line table, Hoshin / report owners, Dashboard owner column, Checklist owner tabs, Meeting people),
 *  and "🔑 เปลี่ยนรหัสผ่าน" in the 📷 menu (Supabase Auth PUT /auth/v1/user with the user's own token).
 *  core-v125.min.js, mainjobs-v98.min.js and sidebar-v118.js are not modified.
 *  Roll back: remove the <script> line of this file in index.html.
 */
(function () {
  'use strict';
  if (window.__qeAvatars195) return;
  window.__qeAvatars195 = true; // same guard: v198 replaces v195 (never both)

  var PFX = 'qe_org_photo_';
  var OK = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/;
  function $(id) { return document.getElementById(id); }
  function norm(s) { return String(s || '').toLowerCase().replace(/^(mr|ms|mrs|miss)\.?\s*/, '').trim(); }
  function keyOf(k) { return PFX + String(k).toLowerCase().replace(/[^a-z0-9_-]+/g, '_'); }
  function photo(k) {
    try { var v = localStorage.getItem(keyOf(k)); return typeof v === 'string' && v.length < 120000 && OK.test(v) ? v : ''; } catch (_) { return ''; }
  }
  function nickOf(s) { var m = /\(([^)]+)\)\s*$/.exec(String(s || '')); return m ? m[1].trim() : ''; }

  /* ---------- people from the Organization chart ---------- */
  var cache = { sig: '', list: [] };
  function people() {
    var raw = '';
    try { raw = localStorage.getItem('qe_mainjobs_data_v2') || ''; } catch (_) {}
    var sig = raw.length + ':' + raw.slice(-40);
    if (sig === cache.sig) return cache.list;
    var list = [];
    try {
      var d = JSON.parse(raw) || {}, org = d.org || (d.data && d.data.org) || null;
      if (org && org.chart) {
        var s = org.chart.sect || {}, p = org.chart.dept || {};
        if (s.rep || s.name) list.push({ key: 'sect', nick: nickOf(s.rep) || nickOf(s.name), name: s.rep || s.name, mail: s.mail || '', color: '#0ea5e9' });
        if (p.rep || p.name) list.push({ key: 'dept', nick: nickOf(p.rep) || nickOf(p.name), name: p.rep || p.name, mail: p.mail || '', color: '#2563eb' });
      }
      ((org && org.members) || []).forEach(function (m) {
        list.push({ key: 'm:' + m.id, nick: m.nick || '', short: m.short || '', name: m.name || '', mail: m.mail || '', color: m.color || '#64748b' });
      });
    } catch (_) {}
    cache = { sig: sig, list: list };
    return list;
  }
  // Thai first names used on the 7 Mission pages (leave / OT) → nickname in the Organization chart
  var ALIAS = { 'มานะ': 'mana', 'บุลากร': 'benz', 'เบนซ์': 'benz', 'ชลกานต์': 'earn', 'เอิร์น': 'earn', 'เอิน': 'earn',
    'ณัฐชา': 'natcha', 'ณัฐ': 'natcha', 'จำเนียร': 'jay', 'เจ': 'jay' };
  // v198: more names are recognised automatically —
  //  · the alias lists already kept on the Meeting page (Meeting › ตั้งค่าทีม), so a new member added there works here too
  //  · "P'Mana", "พี่มานะ", "คุณมานะ", "Owner: Mana", "👤 Mana"
  //  · e-mail or its first part ("mana_ku"), the name in brackets ("Chonlakarn H.(Earn)" → Earn)
  var mtgCache = { raw: null, map: {} };
  function mtgAlias() {
    var raw = '';
    try { raw = localStorage.getItem('qe_mtg_cfg') || ''; } catch (_) {}
    if (raw === mtgCache.raw) return mtgCache.map;
    var map = {};
    try {
      ((JSON.parse(raw) || {}).people || []).forEach(function (m) {
        var to = norm(m.name || m.out || m.id); if (!to) return;
        [m.id, m.name, m.out, m.mail, String(m.mail || '').split('@')[0]].concat(Array.isArray(m.alias) ? m.alias : [])
          .forEach(function (a) { a = norm(a); if (a && a.length >= 2) map[a] = to; });
      });
    } catch (_) {}
    mtgCache = { raw: raw, map: map };
    return map;
  }
  function clean(text) {
    return norm(String(text || '').replace(/^[\s👤]+/, '').replace(/^(owner|ผู้รับผิดชอบ|ผู้แจ้ง)\s*:\s*/i, ''))
      .replace(/^(p['’]\s*|พี่\s*|คุณ\s*|k\.\s*|khun\s+)/, '').trim();
  }
  function matchOne(t) {
    var list = people(), i, p;
    for (i = 0; i < list.length; i++) {
      p = list[i];
      if (norm(p.nick) === t || norm(p.short) === t || norm(p.name) === t || nickOf(p.short).toLowerCase() === t ||
          (p.mail && (norm(p.mail) === t || norm(p.mail).split('@')[0] === t))) return p;
    }
    for (i = 0; i < list.length; i++) { p = list[i]; if (p.name && norm(p.name).split(/\s+/)[0] === t) return p; }
    return null;
  }
  function findPerson(text) {
    var raw = norm(text); if (!raw) return null;
    var t = clean(text); if (!t) return null;
    var first = t.split(/\s+/)[0], th = ALIAS[first] || ALIAS[t];
    var p = matchOne(raw) || matchOne(t) || (th && matchOne(th));
    if (!p) { var m = mtgAlias(), to = m[t] || m[first]; if (to) p = matchOne(to) || (ALIAS[to] && matchOne(ALIAS[to])); }
    return p || null;
  }
  function me() {
    var list = people(), email = '', name = '';
    try { var u = window.QEAuth && QEAuth.user && QEAuth.user(); email = (u && u.email) || ''; } catch (_) {}
    try { var n = document.querySelector('.qe105-un'); name = n ? n.textContent : ''; } catch (_) {}
    var e = norm(email);
    if (e) for (var i = 0; i < list.length; i++) if (list[i].mail && norm(list[i].mail) === e) return list[i];
    return name ? findPerson(name) : null;
  }

  /* ---------- avatar element ---------- */
  function avatar(text, size) {
    var el;
    if (/^qe\s*all$/i.test(String(text || '').trim())) {
      el = document.createElement('i'); el.className = 'qa-av qa-all'; el.textContent = 'QE';
    } else {
      var p = findPerson(text), src = p ? photo(p.key) : '';
      if (src) {
        el = document.createElement('img'); el.className = 'qa-av'; el.src = src; el.alt = ''; el.decoding = 'async';
      } else {
        el = document.createElement('i'); el.className = 'qa-av qa-ini';
        el.textContent = (norm(text).charAt(0) || '?').toUpperCase();
        el.style.setProperty('--c', (p && p.color) || '#64748b');
      }
    }
    el.setAttribute('aria-hidden', 'true');
    if (size) el.style.setProperty('--s', size + 'px');
    return el;
  }

  /* ---------- Tracker › ผู้แจ้ง ---------- */
  var gen = 0;
  function reporterCol() {
    var ths = document.querySelectorAll('#viewTracker thead th');
    for (var i = 0; i < ths.length; i++) if (/ผู้แจ้ง/.test(ths[i].textContent)) { ths[i].classList.add('qa-th'); return i; }
    return -1;
  }
  function decorateTracker() {
    var tb = $('tb'); if (!tb) return;
    var col = reporterCol(); if (col < 0) return;
    [].forEach.call(tb.children, function (tr) {
      var td = tr.children[col]; if (!td) return;
      if (td.dataset.qaGen === String(gen) && td.querySelector('.qa-rep')) return;
      var done = td.querySelector('.qa-rep');
      if (!done && td.children.length) return; // not plain text: leave as is
      var name = done ? (td.dataset.qaName || '') : td.textContent.trim();
      if (!name) return;
      td.dataset.qaName = name; td.dataset.qaGen = String(gen);
      var wrap = document.createElement('span'); wrap.className = 'qa-rep';
      var nm = document.createElement('span'); nm.className = 'qa-nm'; nm.textContent = name;
      wrap.appendChild(avatar(name, 24)); wrap.appendChild(nm);
      td.textContent = ''; td.appendChild(wrap);
    });
  }

  /* ---------- account circle (bottom-left) ---------- */
  var toastT = 0;
  function toast(msg, err) {
    var t = $('qaToast');
    if (!t) { t = document.createElement('div'); t.id = 'qaToast'; t.className = 'qa-toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.toggle('err', !!err); t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 5000);
  }
  function manualMode() { try { return localStorage.getItem('ux_savemode') === 'manual'; } catch (_) { return false; } }
  function savePhoto(p, dataUrl) {
    try { if (dataUrl) localStorage.setItem(keyOf(p.key), dataUrl); else localStorage.removeItem(keyOf(p.key)); }
    catch (_) { toast('⚠ พื้นที่เบราว์เซอร์เต็ม — บันทึกรูปไม่ได้', true); return; }
    var m = manualMode();
    toast(dataUrl ? (m ? '📷 เปลี่ยนรูปแล้ว — กด 💾 บันทึก มุมซ้ายล่าง เพื่อให้ทุกคนเห็น' : '📷 เปลี่ยนรูปแล้ว — กำลังซิงก์ให้ทุกคน')
                  : (m ? 'ลบรูปแล้ว — กด 💾 บันทึก เพื่อให้ทุกคนเห็น' : 'ลบรูปแล้ว — กำลังซิงก์ให้ทุกคน'));
    refresh();
  }
  function pickFile(p) {
    var inp = $('qaFile');
    if (!inp) {
      inp = document.createElement('input'); inp.type = 'file'; inp.id = 'qaFile'; inp.accept = 'image/*'; inp.hidden = true;
      inp.setAttribute('data-ro-ok', '');
      document.body.appendChild(inp);
      inp.addEventListener('change', function () {
        var f = inp.files && inp.files[0], who = inp.__who; inp.value = '';
        if (!f || !who) return;
        if (!/^image\//i.test(f.type || '') && !/\.(jpe?g|png|webp|gif|bmp)$/i.test(f.name || '')) { toast('ไฟล์นี้ไม่ใช่รูปภาพ — เลือก JPG / PNG', true); return; }
        if (f.size > 15 * 1024 * 1024) { toast('รูปใหญ่เกิน 15 MB — เลือกรูปที่เล็กกว่านี้', true); return; }
        var url = URL.createObjectURL(f), img = new Image();
        img.onload = function () {
          try {
            var w = img.naturalWidth, h = img.naturalHeight; if (!w || !h) throw new Error('size');
            var s = Math.min(w, h), x = (w - s) / 2, y = h > w ? 0.2 * (h - s) : (h - s) / 2, L = 160;
            var c = document.createElement('canvas'); c.width = L; c.height = L;
            var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, L, L); g.imageSmoothingQuality = 'high';
            g.drawImage(img, x, y, s, s, 0, 0, L, L);
            var out = c.toDataURL('image/jpeg', 0.86);
            if (!OK.test(out) || out.length >= 120000) throw new Error('big');
            savePhoto(who, out);
          } catch (_) { toast('ประมวลผลรูปไม่สำเร็จ — ลองรูปอื่น', true); }
          finally { URL.revokeObjectURL(url); }
        };
        img.onerror = function () { URL.revokeObjectURL(url); toast('เปิดรูปไม่ได้ — ลองไฟล์ JPG หรือ PNG (ไม่รองรับ HEIC)', true); };
        img.src = url;
      });
    }
    inp.__who = p; inp.click();
  }
  function closeMenu(back) { var m = $('qaMenu'); if (m) m.remove(); if (back) { var b = $('qaCam'); if (b) b.focus(); } }
  function openMenu() {
    closeMenu(false);
    var p = me(), cam = $('qaCam');
    var has = !!(p && photo(p.key));
    var m = document.createElement('div'); m.id = 'qaMenu'; m.className = 'qa-menu'; m.setAttribute('role', 'menu');
    m.setAttribute('aria-label', 'รูปของฉัน');
    function item(txt, fn, cls) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'menuitem'); b.textContent = txt;
      if (cls) b.className = cls;
      b.addEventListener('click', function () { closeMenu(false); fn(); }); m.appendChild(b);
    }
    if (p) {
      item('📷 เปลี่ยนรูป…', function () { pickFile(p); });
      if (has) item('🗑 ลบรูป', function () { savePhoto(p, ''); }, 'd');
    }
    item('🔑 เปลี่ยนรหัสผ่าน…', openPw);
    var note = document.createElement('small');
    note.textContent = p ? 'รูปของ ' + (p.nick || p.name) + ' · ทุกคนในทีมจะเห็นรูปนี้' : 'เปลี่ยนรูปได้เมื่อมีชื่อ + อีเมลของคุณใน Main QE Jobs › 6 Organization';
    m.appendChild(note);
    document.body.appendChild(m);
    var r = cam.getBoundingClientRect();
    m.style.left = Math.max(6, r.left) + 'px';
    m.style.top = Math.max(6, r.top - m.offsetHeight - 6) + 'px';
    m.addEventListener('keydown', function (e) {
      var items = [].slice.call(m.querySelectorAll('button')), i = items.indexOf(document.activeElement);
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeMenu(true); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
      else if (e.key === 'Tab') closeMenu(false);
    });
    var f = m.querySelector('button'); if (f) f.focus();
  }
  document.addEventListener('mousedown', function (e) {
    var m = $('qaMenu'); if (m && !m.contains(e.target) && e.target !== $('qaCam')) closeMenu(false);
  }, true);

  function decorateAccount() {
    var foot = document.querySelector('.qe105-foot'), user = foot && foot.querySelector('.qe105-user'), av = user && user.querySelector('.qe105-av');
    if (!av) return;
    var p = me(), src = p ? photo(p.key) : '';
    var img = av.querySelector('img.qa-me');
    if (src) {
      if (!img) { img = document.createElement('img'); img.className = 'qa-me'; img.alt = ''; img.setAttribute('aria-hidden', 'true'); av.insertBefore(img, av.firstChild); }
      if (img.getAttribute('src') !== src) img.src = src;
      av.classList.add('qa-has');
    } else {
      if (img) img.remove();
      av.classList.remove('qa-has');
    }
    var cam = $('qaCam');
    if (!cam) {
      cam = document.createElement('button'); cam.type = 'button'; cam.id = 'qaCam'; cam.className = 'qa-cam';
      cam.setAttribute('aria-haspopup', 'menu'); cam.title = 'เปลี่ยนรูปของฉัน'; cam.setAttribute('aria-label', 'เปลี่ยนรูปของฉัน');
      cam.innerHTML = '<span aria-hidden="true">📷</span>';
      cam.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if ($('qaMenu')) closeMenu(true); else openMenu(); });
    }
    if (cam.parentNode !== foot) foot.insertBefore(cam, user);
    // place the button over the account circle
    var fr = foot.getBoundingClientRect(), ar = av.getBoundingClientRect();
    if (ar.width) { cam.style.left = (ar.left - fr.left) + 'px'; cam.style.top = (ar.top - fr.top) + 'px'; cam.style.width = ar.width + 'px'; cam.style.height = ar.height + 'px'; }
  }


  /* ---------- other pages: picture before the name ---------- */
  var TARGETS = [
    { sel: '#viewMainJobs td.nm', size: 22, any: false },
    { sel: '#viewMainJobs .mj-ic > b', size: 20, any: false },
    { sel: '#viewMainJobs .og-qe', size: 20, any: false, dot: true },
    { sel: '#viewHoshin td.ow', size: 22, any: true },
    { sel: '.sh-owner-tab > b', size: 20, any: false },
    { sel: '#viewMeet b', size: 22, any: false, meet: true },
    { sel: '#qdTable td', size: 22, any: true, qd: true }
  ];
  function ownText(el) {
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && n.nodeValue.trim()) return n.nodeValue.trim();
    }
    return '';
  }
  function qdOwnerCol() {
    var t = $('qdTable'); if (!t) return -1;
    var ths = t.querySelectorAll('thead th');
    for (var i = 0; i < ths.length; i++) if (/owner|ผู้รับผิดชอบ|ผู้แจ้ง|ผู้ดูแล|i\/c/i.test(ths[i].textContent)) return i;
    return -1;
  }
  function decorateOthers() {
    var qdCol = -2;
    TARGETS.forEach(function (tg) {
      var list = document.querySelectorAll(tg.sel);
      for (var k = 0; k < list.length; k++) {
        var el = list[k];
        if (tg.qd) { if (qdCol === -2) qdCol = qdOwnerCol(); if (qdCol < 0 || el.cellIndex !== qdCol) continue; }
        if (tg.meet) { var sm = el.nextElementSibling; if (!sm || !/ประชุม/.test(sm.textContent || '')) continue; }
        var name = ownText(el); if (!name) continue;
        var has = el.querySelector(':scope > .qa-av');
        if (has && el.dataset.qaAv === name + '#' + gen) continue;
        var known = /^qe\s*all$/i.test(name) || !!findPerson(name);
        if (!known && !tg.any) continue;
        if (has) has.remove();
        var av = avatar(name, tg.size); av.classList.add('qa-inl');
        el.insertBefore(av, el.firstChild);
        if (tg.dot) el.classList.add('qa-nodot');
        el.dataset.qaAv = name + '#' + gen;
      }
    });
  }
  // 7 Mission (leave / OT): the existing coloured letter circle (.ot-av) gets the photo
  function nameNear(av) {
    var n = av.nextSibling;
    while (n && n.nodeType === 3 && !n.nodeValue.trim()) n = n.nextSibling;
    if (!n) return '';
    if (n.nodeType === 3) return n.nodeValue.trim();
    var b = n.matches && n.matches('b') ? n : (n.querySelector && n.querySelector('b'));
    return b ? b.textContent.trim() : (n.textContent || '').trim();
  }
  function decorateMission() {
    var list = document.querySelectorAll('#viewMission .ot-av');
    for (var i = 0; i < list.length; i++) {
      var av = list[i], name = nameNear(av);
      if (av.dataset.qaAv === name + '#' + gen) continue;
      av.dataset.qaAv = name + '#' + gen;
      var p = name ? findPerson(name) : null, src = p ? photo(p.key) : '';
      if (src) { av.style.backgroundImage = 'url("' + src + '")'; av.classList.add('qa-photo'); }
      else { av.style.backgroundImage = ''; av.classList.remove('qa-photo'); }
    }
  }
  /* ---------- v198: วันนี้ / งานของฉัน — picture before the person's name inside a line of text ---------- */
  var INLINE = [
    { sel: '#viewToday .td-it .td-tx small', size: 18 },
    { sel: '#viewMyWork .mw-meta > span', size: 18 },
    { sel: '#viewMyWork .mw-user', size: 22 }
  ];
  function tokenHit(part) {
    var c = String(part).replace(/^[\s👤]+/, '').trim();
    if (!c || c.length > 40) return null;
    if (/^qe\s*all$/i.test(c)) return { name: c };
    return findPerson(c) ? { name: c } : null;
  }
  function decorateInline() {
    INLINE.forEach(function (tg) {
      var list = document.querySelectorAll(tg.sel);
      for (var k = 0; k < list.length; k++) {
        var el = list[k], old = el.querySelector('.qa-pp');
        if (old) {                                   // already done: only refresh the picture after a photo change
          if (old.dataset.qaGen === String(gen)) continue;
          var nm = old.dataset.qaName || '';
          var o = old.querySelector('.qa-av'); if (o) o.replaceWith(mk(nm, tg.size));
          old.dataset.qaGen = String(gen);
          continue;
        }
        if (el.dataset.qaNo === String(gen) + ':' + el.textContent.length) continue; // checked, no name inside
        var done = false;
        for (var n = el.firstChild; n && !done; n = n.nextSibling) {
          if (n.nodeType !== 3) continue;
          var txt = n.nodeValue, parts = txt.split(' · '), pos = 0;
          for (var i = 0; i < parts.length && !done; i++) {
            var hit = tokenHit(parts[i]);
            if (hit) {
              var lead = parts[i].match(/^[\s👤]*/)[0], start = pos, end = pos + parts[i].length;
              var before = txt.slice(0, start) + (lead.replace(/👤/g, '')); if (!before.trim()) before = ''; var name = parts[i].slice(lead.length).replace(/\s+$/, '');
              var after = txt.slice(start + lead.length + name.length);
              var wrap = document.createElement('span'); wrap.className = 'qa-pp';
              wrap.dataset.qaName = hit.name.replace(/^[\s👤]+/, '').trim(); wrap.dataset.qaGen = String(gen);
              wrap.appendChild(mk(wrap.dataset.qaName, tg.size));
              wrap.appendChild(document.createTextNode(name));
              var frag = document.createDocumentFragment();
              if (before) frag.appendChild(document.createTextNode(before));
              frag.appendChild(wrap);
              if (after) frag.appendChild(document.createTextNode(after));
              el.replaceChild(frag, n);
              done = true;
            }
            pos += parts[i].length + 3;
          }
        }
        if (!done) el.dataset.qaNo = String(gen) + ':' + el.textContent.length;
      }
    });
  }
  function mk(name, size) { var a = avatar(name, size); a.classList.add('qa-inl'); return a; }

  var othersT = 0;
  function scheduleOthers() { if (othersT) return; othersT = setTimeout(function () { othersT = 0; try { decorateOthers(); decorateMission(); decorateInline(); } catch (_) {} }, 120); }

  /* ---------- change my password ---------- */
  function closePw() { var d = $('qaPwDlg'); if (d) d.remove(); var b = $('qaCam'); if (b) b.focus(); }
  function openPw() {
    if ($('qaPwDlg')) return;
    var ov = document.createElement('div'); ov.id = 'qaPwDlg'; ov.className = 'qa-pw-ov';
    ov.innerHTML = '<form class="qa-pw" role="dialog" aria-modal="true" aria-labelledby="qaPwT" novalidate>' +
      '<h3 id="qaPwT">🔑 เปลี่ยนรหัสผ่าน</h3>' +
      '<p class="qa-pw-sub">ใช้กับบัญชีที่เข้าสู่ระบบอยู่ตอนนี้</p>' +
      '<label for="qaPw1">รหัสผ่านใหม่ <small>(อย่างน้อย 6 ตัว)</small></label>' +
      '<input id="qaPw1" type="password" autocomplete="new-password" minlength="6" required>' +
      '<label for="qaPw2">พิมพ์รหัสผ่านใหม่อีกครั้ง</label>' +
      '<input id="qaPw2" type="password" autocomplete="new-password" minlength="6" required>' +
      '<label class="qa-pw-show"><input type="checkbox" id="qaPwShow"> แสดงรหัสผ่าน</label>' +
      '<p class="qa-pw-msg" id="qaPwMsg" role="alert"></p>' +
      '<div class="qa-pw-act"><button type="button" class="qa-pw-cancel">ยกเลิก</button><button type="submit" class="qa-pw-ok">บันทึกรหัสใหม่</button></div>' +
      '</form>';
    document.body.appendChild(ov);
    var f = ov.querySelector('form'), p1 = $('qaPw1'), p2 = $('qaPw2'), msg = $('qaPwMsg'), ok = ov.querySelector('.qa-pw-ok');
    function say(t, good) { msg.textContent = t; msg.classList.toggle('good', !!good); }
    $('qaPwShow').addEventListener('change', function () { var t = this.checked ? 'text' : 'password'; p1.type = t; p2.type = t; });
    ov.querySelector('.qa-pw-cancel').addEventListener('click', closePw);
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) closePw(); });
    ov.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closePw(); }
      else if (e.key === 'Tab') { var fs = [].slice.call(f.querySelectorAll('input,button')); var a = fs[0], z = fs[fs.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var a = p1.value, b = p2.value;
      if (a.length < 6) { say('รหัสผ่านต้องมีอย่างน้อย 6 ตัว'); p1.focus(); return; }
      if (a !== b) { say('รหัสผ่านทั้ง 2 ช่องไม่ตรงกัน'); p2.focus(); return; }
      var base = String((window.COUNTERMEASURE_CLOUD_DEFAULTS || {}).supabaseUrl || '').replace(/\/$/, '');
      if (!base || !window.QEAuth || !QEAuth.getAccessToken || !QEAuth.headers) { say('ยังเชื่อมต่อระบบเข้าสู่ระบบไม่ได้ — ลองใหม่ภายหลัง'); return; }
      ok.disabled = true; say('กำลังบันทึก…', true);
      Promise.resolve(QEAuth.getAccessToken()).then(function (tok) {
        if (!tok) throw new Error('login');
        return fetch(base + '/auth/v1/user', { method: 'PUT', headers: QEAuth.headers(tok), body: JSON.stringify({ password: a }) });
      }).then(function (r) {
        if (r.ok) { p1.value = ''; p2.value = ''; closePw(); toast('🔑 เปลี่ยนรหัสผ่านแล้ว — ครั้งหน้าใช้รหัสใหม่เข้าสู่ระบบ'); return; }
        return r.json().catch(function () { return {}; }).then(function (j) {
          var t = String((j && (j.msg || j.message || j.error_description || j.error_code)) || r.status);
          if (/same|different from the old/i.test(t)) say('รหัสใหม่ต้องไม่ซ้ำกับรหัสเดิม');
          else if (/weak|short|characters/i.test(t)) say('รหัสผ่านง่ายเกินไป — ใช้ตัวอักษรผสมตัวเลขให้ยาวขึ้น');
          else if (/reauth/i.test(t)) say('ระบบต้องการยืนยันตัวตนอีกครั้ง — ออกจากระบบแล้วเข้าใหม่ แล้วลองอีกครั้ง');
          else if (r.status === 401 || r.status === 403) say('เซสชันหมดอายุ — ออกจากระบบแล้วเข้าใหม่ แล้วลองอีกครั้ง');
          else say('เปลี่ยนรหัสผ่านไม่สำเร็จ (' + t.slice(0, 80) + ')');
        });
      }).catch(function () { say('เปลี่ยนรหัสผ่านไม่สำเร็จ — ตรวจการเชื่อมต่อแล้วลองใหม่'); })
        .then(function () { ok.disabled = false; });
    });
    p1.focus();
  }

  /* ---------- refresh ---------- */
  function photoSig() {
    var t = [];
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PFX) === 0) { var v = localStorage.getItem(k) || ''; t.push(k + ':' + v.length + ':' + v.slice(-16)); } } } catch (_) {}
    return t.sort().join('|') + '#' + people().length;
  }
  var lastSig = '';
  function refresh() { gen++; lastSig = photoSig(); decorateTracker(); decorateAccount(); try { decorateOthers(); decorateMission(); decorateInline(); } catch (_) {} }

  function init() {
    var tb = $('tb');
    if (tb && !tb.__qa) { tb.__qa = true; new MutationObserver(function () { decorateTracker(); }).observe(tb, { childList: true, subtree: true }); }
    var foot = document.querySelector('.qe105-foot');
    if (foot && !foot.__qa) { foot.__qa = true; new MutationObserver(function () { decorateAccount(); }).observe(foot, { childList: true, subtree: true }); }
    if (!document.body.__qa) { document.body.__qa = true; new MutationObserver(scheduleOthers).observe(document.body, { childList: true, subtree: true }); }
    refresh();
  }
  setInterval(function () {
    try { if (!$('tb') || !$('tb').__qa || !document.querySelector('.qe105-foot') || !document.querySelector('.qe105-foot').__qa) init(); var s = photoSig(); if (s !== lastSig) refresh(); else decorateAccount(); } catch (_) {}
  }, 2500);
  window.addEventListener('resize', function () { decorateAccount(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', init);
})();
