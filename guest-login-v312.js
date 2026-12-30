/*! QE Elec. Daily Job Tracker — guest-login-v312.js (v196 + a link to guest.html)
 *  One-click READ-ONLY login on the login screen: the P'Pik / P'Jay cards. (v312: Guest needs an own account, see guest.html.)
 *  - Uses Supabase Anonymous sign-in (no password anywhere in the code). The database trigger
 *    qe_v196_anon_viewer (v196 SQL) gives each anonymous user role 'viewer' with the chosen name.
 *  - Viewer = read only (existing RLS). LINE / Teams send and AI reject anonymous users (Edge Functions v196).
 *  - This device remembers the guest login: localStorage "ux_guest_sess_v1" (local only, "ux_" keys are
 *    not synced to the Cloud) so the next click logs in again without creating a new user.
 *  - P'Pik / P'Jay can still log in with their own e-mail + password by typing the e-mail.
 *  core-v125.min.js is not modified (the login session is written in the same sessionStorage key the core reads).
 *  Roll back: remove the <script> line of this file in index.html.
 */
(function () {
  'use strict';
  if (window.__qeGuest196) return;
  window.__qeGuest196 = true;

  var SESS = 'qe_supabase_auth_session_v1', KEEP = 'ux_guest_sess_v1', LAST = 'ux_guest_last_v1';
  /* v312: "Guest" without a password is closed, here and in the database (phase 3 SQL): a guest signs up on guest.html and waits for the admin.
     The cards of P'Pik / P'Jay still open with one click, read only. */
  var NAMES = { "P'Pik": 1, "P'Jay": 1 };
  function cfg() {
    var c = window.COUNTERMEASURE_CLOUD_DEFAULTS || {}, a = window.QE_AUTH_CONFIG || {};
    return { url: String(a.supabaseUrl || c.supabaseUrl || '').replace(/\/$/, ''), key: String(a.publishableKey || c.supabaseKey || '') };
  }
  function closeOld() { /* a computer that still remembers the old Guest */
    var was = false, k = readKeep(), c, n;
    try {
      c = jwtClaims((JSON.parse(sessionStorage.getItem(SESS) || 'null') || {}).access_token); n = c.user_metadata && c.user_metadata.display_name || localStorage.getItem(LAST) || 'Guest'; was = !!c.is_anonymous && !NAMES[n];
      if (was) { sessionStorage.removeItem(SESS); localStorage.removeItem('ux_me'); } if (localStorage.getItem(LAST) === 'Guest') localStorage.removeItem(LAST);
    } catch (_) {}
    if (k.Guest) { delete k.Guest; writeKeep(k); }
    return was;
  }
  function readKeep() { try { return JSON.parse(localStorage.getItem(KEEP) || '{}') || {}; } catch (_) { return {}; } }
  function writeKeep(o) { try { localStorage.setItem(KEEP, JSON.stringify(o)); } catch (_) {} }
  function jwtClaims(t) {
    try { var p = String(t || '').split('.')[1]; return JSON.parse(atob(p.replace(/-/g, '+').replace(/_/g, '/').padEnd(4 * Math.ceil(p.length / 4), '='))); } catch (_) { return {}; }
  }
  function call(path, body) {
    var c = cfg();
    if (!/^https:\/\//.test(c.url) || !c.key) return Promise.reject(new Error('config'));
    return fetch(c.url + path, {
      method: 'POST', cache: 'no-store', mode: 'cors',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', apikey: c.key },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = {}; try { j = t ? JSON.parse(t) : {}; } catch (_) { j = { message: t }; }
        if (!r.ok) { var e = new Error(j.msg || j.error_description || j.message || ('HTTP ' + r.status)); e.status = r.status; throw e; }
        return j;
      });
    });
  }
  function status(t, err) {
    var el = document.getElementById('qgStatus'); if (!el) return;
    el.textContent = t || ''; el.classList.toggle('err', !!err); el.hidden = !t;
  }
  if (closeOld()) { location.reload(); return; }
  var busy = false;
  function oneClick(name) {
    if (busy || !NAMES[name]) return; busy = true;
    status('กำลังเข้าสู่ระบบ (ดูอย่างเดียว) ในชื่อ ' + name + ' …');
    var keep = readKeep(), rt = keep[name];
    var first = rt ? call('/auth/v1/token?grant_type=refresh_token', { refresh_token: rt }) : Promise.reject(new Error('none'));
    first.catch(function () { return call('/auth/v1/signup', { data: { display_name: name } }); })
      .then(function (s) {
        if (!s || !s.access_token || !s.refresh_token) throw new Error('no session');
        if (!jwtClaims(s.access_token).is_anonymous) throw new Error('not anonymous');
        s.expires_at = s.expires_at || Math.floor(Date.now() / 1000) + (s.expires_in || 3600);
        sessionStorage.setItem(SESS, JSON.stringify(s));
        keep[name] = s.refresh_token; writeKeep(keep);
        try { localStorage.setItem(LAST, name); } catch (_) {}
        status('เข้าสู่ระบบแล้ว — กำลังเปิดหน้าเว็บ…');
        location.reload();
      })
      .catch(function (e) {
        busy = false;
        var m = String(e && e.message || e);
        if (/anonymous.*disabled|signups? not allowed/i.test(m)) status('ยังไม่ได้เปิดการเข้าแบบไม่ใช้รหัสในระบบ — ติดต่อ Admin', true);
        else if (e && e.status === 429) status('มีการเข้าระบบถี่เกินไป — รอสักครู่แล้วลองใหม่', true);
        else if (/failed to fetch|network/i.test(m)) status('เชื่อมต่อระบบไม่ได้ — ตรวจอินเทอร์เน็ตแล้วลองใหม่', true);
        else status('เข้าสู่ระบบไม่สำเร็จ (' + m.slice(0, 80) + ')', true);
      });
  }

  // keep this device's remembered refresh token up to date (the core refreshes the session every hour)
  setInterval(function () {
    try {
      var s = JSON.parse(sessionStorage.getItem(SESS) || 'null'), name = localStorage.getItem(LAST) || '';
      if (!s || !s.refresh_token || !NAMES[name] || !jwtClaims(s.access_token).is_anonymous) return;
      var keep = readKeep(); if (keep[name] !== s.refresh_token) { keep[name] = s.refresh_token; writeKeep(keep); }
    } catch (_) {}
  }, 20000);

  // Show the guest name (Guest / P'Pik / P'Jay) instead of "ผู้ใช้ Supabase" / the user id.
  function guestName() {
    try {
      var s = JSON.parse(sessionStorage.getItem(SESS) || 'null'); if (!s || !s.access_token) return null;
      var c = jwtClaims(s.access_token); if (!c.is_anonymous) return null;
      var n = String((c.user_metadata && c.user_metadata.display_name) || localStorage.getItem(LAST) || 'Guest');
      return { name: NAMES[n] ? n : 'Guest', id: String(c.sub || '') };
    } catch (_) { return null; }
  }
  (function wrapPeople() {
    var g = guestName(); if (!g) return;
    var P = window.QEPeople; if (!P || P.__qg) return;
    function isMe(v) {
      var t = String(v == null ? '' : v).trim().toLowerCase();
      return !t || t === 'ผู้ใช้ supabase' || t === 'ผู้ใช้' || (g.id && (t === g.id.toLowerCase() || t.replace(/[\s_-]+/g, '') === g.id.toLowerCase().replace(/-/g, '')));
    }
    var W = {};
    Object.keys(P).forEach(function (k) { W[k] = P[k]; });
    W.display = function (v) { return isMe(v) ? g.name : P.display(v); };
    W.full = function (v) { return isMe(v) ? g.name + ' (ดูอย่างเดียว)' : P.full(v); };
    W.__qg = true;
    try { window.QEPeople = Object.freeze(W); } catch (_) {}
    try { localStorage.setItem('ux_me', g.name); } catch (_) {}
  })();
  function fixNames() {
    var g = guestName();
    document.documentElement.classList.toggle('qg-anon', !!g); // hides the 📷 / password menu for guests
    if (!g) return;
    var un = document.querySelector('.qe105-un');
    if (un && un.textContent !== g.name) un.textContent = g.name;
    var av = document.querySelector('.qe105-av');
    if (av && av.firstChild && av.firstChild.nodeType === 3 && av.firstChild.nodeValue !== g.name.replace(/^P'/, '').charAt(0)) av.firstChild.nodeValue = g.name.replace(/^P'/, '').charAt(0);
  }
  setInterval(fixNames, 1500);
  fixNames();

  function decorate() {
    var auth = document.getElementById('qe78Auth'); if (!auth) return;
    var quick = auth.querySelector('.qe78-quick'); if (!quick) return;
    // P'Pik / P'Jay cards → one click
    [].forEach.call(quick.querySelectorAll('button[data-qe-email]'), function (b) {
      var nick = (b.querySelector('.qe82-nick') || {}).textContent || '';
      nick = nick.trim();
      if (nick !== "P'Pik" && nick !== "P'Jay") return;
      if (b.__qg) return; b.__qg = true;
      b.classList.add('qg-card');
      var role = b.querySelector('.qe82-role'); if (role) role.textContent = 'กดเข้าได้เลย';
      b.title = nick + ' · กดเข้าได้เลย (ดูอย่างเดียว) — ถ้าจะใช้บัญชีตัวเอง ให้พิมพ์อีเมลในช่องด้านล่าง';
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopImmediatePropagation(); oneClick(nick); }, true);
    });
    if (!document.getElementById('qgRow')) {
      var row = document.createElement('div'); row.id = 'qgRow'; row.className = 'qg-row';
      var st = document.createElement('p'); st.id = 'qgStatus'; st.className = 'qg-status'; st.setAttribute('role', 'status'); st.hidden = true;
      var own = document.createElement('a'); own.className = 'qg-guest qg-own'; own.href = './guest.html'; own.style.cssText = 'text-decoration:none;text-align:center;box-sizing:border-box'; /* v312 */
      own.innerHTML = '<span aria-hidden="true">🎫</span> เข้าด้วยบัญชี Guest <small>สมัครครั้งแรก รอผู้ดูแลอนุมัติ</small>';
      row.appendChild(own); row.appendChild(st);
      quick.parentNode.insertBefore(row, quick.nextSibling);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', decorate); else decorate();
  new MutationObserver(function () { if (document.getElementById('qe78Auth') && (!document.getElementById('qgRow') || document.querySelector('#qe78Auth .qe78-quick button[data-qe-email]:not(.qg-card)'))) decorate(); })
    .observe(document.documentElement, { childList: true, subtree: true });
})();
