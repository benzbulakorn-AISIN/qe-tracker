/*! QE Elec. Daily Job Tracker — guest-v320.js (from v312; 1-Jan-2027)
 *  The page guest.html: a guest signs up with an own e-mail and password, waits for an admin, dresses up and walks into the Virtual Office.
 *  - Only the Virtual Office is loaded here, never the tracker (core-v125.min.js). The database gives role "guest" no right to any table:
 *    everything goes through the functions qe_guest_* and qe_office_* (phase 1 and 2 SQL), which choose what is shown. Hiding things on this page is only for tidiness.
 *  - This page sees its own part of localStorage only ("ux_gp_<account>_…"), so a shared computer never shows what the team kept there.
 *  - The key below is the publishable key that is in the tracker as well. Never put a service_role key here.
 *  Roll back: delete guest.html and the link in guest-login-v312.js.
 */
(function () {
  'use strict';
  if (window.QEGuest) return;
  var W = window, D = document, URL0 = 'https://avqprchbdmacbomptxte.supabase.co', KEY = 'sb_publishable_3pH_N9h366PvG0Tr9liQOA_NtNPnEaU';
  var ACC = 'ux_guest_acct_v1', real = null, mem = {}, uid = '', sess = null, me = null, tm = 0, busy = false, refreshing = null, inside = false;
  try { real = W.localStorage; real.getItem(ACC); } catch (e) { real = null; }

  /* ---------- own storage ---------- */
  function rGet(k) { try { if (real) return real.getItem(k); } catch (e) { /* below */ } return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; }
  function rSet(k, v) { v = String(v); try { if (real) { real.setItem(k, v); return; } } catch (e) { /* below */ } mem[k] = v; }
  function rDel(k) { try { if (real) real.removeItem(k); } catch (e) { /* ignore */ } delete mem[k]; }
  function pre(k) { return 'ux_gp_' + uid.slice(0, 8) + '_' + k; }
  var shown = {}, lineRow = null, lineTold = '', boardVer = ''; /* what the screens show: in memory only */
  var own = { getItem: function (k) { return Object.prototype.hasOwnProperty.call(shown, k) ? shown[k] : rGet(pre(k)); }, setItem: function (k, v) { rSet(pre(k), v); }, removeItem: function (k) { rDel(pre(k)); }, key: function () { return null; }, clear: function () {}, length: 0 }, apart = false;
  try { Object.defineProperty(W, 'localStorage', { configurable: true, value: own }); apart = W.localStorage === own; } catch (e) { apart = false; }

  /* ---------- Supabase ---------- */
  function call(path, body, tok, method) {
    var h = { Accept: 'application/json', 'Content-Type': 'application/json', apikey: KEY }; if (tok) h.Authorization = 'Bearer ' + tok;
    return fetch(URL0 + path, { method: method || 'POST', mode: 'cors', cache: 'no-store', headers: h, body: body === undefined ? undefined : JSON.stringify(body) }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = { message: t }; }
        if (!r.ok) { var e = new Error((j && (j.msg || j.error_description || j.message)) || 'HTTP ' + r.status); e.status = r.status; e.code = (j && (j.error_code || j.code)) || ''; throw e; }
        return j;
      });
    });
  }
  function claims(t) { try { var p = String(t).split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; return JSON.parse(decodeURIComponent(escape(atob(p)))); } catch (e) { return {}; } }
  function keep(s) {
    sess = { access_token: s.access_token, refresh_token: s.refresh_token, expires_at: +s.expires_at || Math.floor(Date.now() / 1000) + (+s.expires_in || 3600) };
    uid = String(claims(sess.access_token).sub || ''); rSet(ACC, JSON.stringify(sess)); return sess;
  }
  function stored() { try { var s = JSON.parse(rGet(ACC) || 'null'); return s && s.access_token && s.refresh_token ? s : null; } catch (e) { return null; } }
  function forget() { sess = null; me = null; rDel(ACC); }
  function token() {
    if (!sess) return Promise.reject(new Error('signed_out'));
    if (sess.expires_at * 1000 > Date.now() + 60000) return Promise.resolve(sess.access_token);
    if (refreshing) return refreshing;
    var s = stored(); if (s && s.refresh_token !== sess.refresh_token && claims(s.access_token).sub === uid && s.expires_at * 1000 > Date.now() + 60000) { sess = s; return Promise.resolve(s.access_token); } /* another tab was first */
    refreshing = call('/auth/v1/token?grant_type=refresh_token', { refresh_token: sess.refresh_token }).then(function (n) { refreshing = null; return keep(n).access_token; }, function (e) {
      refreshing = null; if (e.status >= 400 && e.status < 500 && e.status !== 429) { forget(); throw new Error('signed_out'); } throw e;
    });
    return refreshing;
  }
  function rpc(name, args) { return token().then(function (t) { return call('/rest/v1/rpc/' + name, args || {}, t); }); }

  /* ---------- words ---------- */
  var ERR = [
    [/email_address_not_authorized|address not authorized|error sending/i, 'ระบบยังส่งอีเมลไปที่อยู่นี้ไม่ได้ กรุณาแจ้งผู้ดูแลทีม QE'],
    [/invalid login credentials|invalid_credentials/i, 'อีเมลหรือรหัสผ่านไม่ถูกต้อง'], [/email not confirmed|email_not_confirmed/i, 'ยังไม่ได้ยืนยันอีเมล กดลิงก์ในอีเมลก่อน แล้วเข้าสู่ระบบอีกครั้ง'],
    [/rate limit|too many|over_/i, 'ส่งอีเมลหรือลองบ่อยเกินไป รอสักครู่แล้วลองใหม่'], [/already registered|user_already_exists/i, 'อีเมลนี้มีบัญชีแล้ว กด "เข้าสู่ระบบ"'],
    [/weak_password|password should/i, 'รหัสผ่านง่ายเกินไป ใช้อย่างน้อย 8 ตัว มีทั้งตัวอักษรและตัวเลข'], [/same_password|different from the old/i, 'รหัสใหม่ต้องไม่ซ้ำรหัสเดิม'],
    [/email_address_invalid|unable to validate email|invalid format/i, 'รูปแบบอีเมลไม่ถูกต้อง'], [/guest_name_taken/, 'ชื่อนี้มีคนใช้แล้ว ลองชื่ออื่น'], [/guest_queue_full/, 'ตอนนี้มีคนรออนุมัติเต็ม ลองใหม่ภายหลัง'],
    [/guest_has_role/, 'team'], [/violates check constraint/, 'ชื่อใช้ไม่ได้ ใช้ 2–20 ตัว ไม่มีอักขระพิเศษ'], [/otp_expired|expired|invalid.*link/i, 'ลิงก์หมดอายุหรือใช้ไปแล้ว ลองเข้าสู่ระบบ หรือขอลิงก์ใหม่'],
    [/signed_out/, 'หมดเวลาเข้าระบบ กรุณาเข้าสู่ระบบใหม่'], [/failed to fetch|networkerror|load failed/i, 'เชื่อมต่อไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่']
  ];
  function say(e) { var s = String((e && e.code) || '') + ' ' + String((e && e.message) || e || ''), i; for (i = 0; i < ERR.length; i++) if (ERR[i][0].test(s)) return ERR[i][1]; return 'ทำรายการไม่สำเร็จ ลองใหม่อีกครั้ง'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function nameBad(n) { var l = Array.from(n).length; return l < 2 || l > 20 ? 'ใส่ชื่อ 2–20 ตัวอักษร' : /[<>&"`\\\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f]/.test(n) ? 'ชื่อมีอักขระที่ใช้ไม่ได้' : ''; }

  /* ---------- pages ---------- */
  var F = {
    email: function (v) { return '<label for="gEmail">อีเมล</label><input id="gEmail" name="email" type="email" autocomplete="email" maxlength="120" required value="' + esc(v || '') + '">'; },
    pass: function (nw) { return '<label for="gPass">' + (nw ? 'ตั้งรหัสผ่านของตัวเอง <small>อย่างน้อย 8 ตัว</small>' : 'รหัสผ่าน') + '</label><div class="g-pw"><input id="gPass" name="pass" type="password" autocomplete="' + (nw ? 'new-password' : 'current-password') + '" maxlength="72" required><button type="button" data-g="eye" aria-pressed="false">แสดง</button></div>'; },
    who: function (n, s) {
      return '<label for="gName">ชื่อที่ให้คนอื่นเห็น <small>2–20 ตัว</small></label><input id="gName" name="name" type="text" autocomplete="nickname" maxlength="20" required value="' + esc(n || '') + '">' +
        '<fieldset><legend>เพศของตัวละคร <small>เปลี่ยนทีหลังได้</small></legend><div class="g-sex">' + [['m', 'ชาย'], ['f', 'หญิง']].map(function (x) { return '<label><input type="radio" name="sex" value="' + x[0] + '"' + (s === x[0] ? ' checked' : '') + ' required><span>' + x[1] + '</span></label>'; }).join('') + '</div></fieldset>';
    }
  };
  var LAST = { email: '' };
  function show(title, html, note, bad) {
    clearTimeout(tm); var c = D.getElementById('gCard'); if (!c) return;
    c.innerHTML = '<h1 tabindex="-1">' + title + '</h1>' + html; var m = D.createElement('p'), go = c.querySelector('.g-go'), g = go && go.closest('form') ? go : null; /* a message stands right above the button */
    m.className = 'g-msg' + (bad ? ' bad' : ''); m.setAttribute('role', bad ? 'alert' : 'status'); m.textContent = note || ''; if (g) g.parentNode.insertBefore(m, g); else c.appendChild(m);
    var f = c.querySelector('input:not([type="radio"])') || c.querySelector('h1'); if (f && W.innerWidth > 700) f.focus({ preventScroll: true });
  }
  function note(t, bad) { var p = D.querySelector('#gCard .g-msg'); if (p) { p.textContent = t || ''; p.className = 'g-msg' + (bad ? ' bad' : ''); p.setAttribute('role', bad ? 'alert' : 'status'); } }
  var home = '<p class="g-alt"><a href="./index.html">← กลับหน้าหลักของทีม QE</a></p>';
  function pLogin(t, bad) {
    show('เข้าด้วยบัญชี Guest', '<form data-f="login" novalidate>' + F.email(LAST.email) + F.pass() + '<button type="submit" class="g-go">เข้าสู่ระบบ</button></form><p class="g-alt"><button type="button" data-g="signup">ยังไม่มีบัญชี สมัครใหม่</button><button type="button" data-g="forgot">ลืมรหัสผ่าน</button></p>' + home, t, bad);
  }
  function pSignup(t, bad) {
    show('สมัครบัญชี Guest', '<form data-f="signup" novalidate>' + F.who(LAST.name, LAST.sex) + F.email(LAST.email) + F.pass(1) + '<button type="submit" class="g-go">สมัคร</button></form><p class="g-hint">ผู้ดูแลจะเห็นชื่อและอีเมลของคุณ คนอื่นใน Virtual Office เห็นแค่ชื่อและตัวละคร</p><p class="g-alt"><button type="button" data-g="login">มีบัญชีแล้ว เข้าสู่ระบบ</button></p>' + home, t, bad);
  }
  function pForgot(t, bad) { show('ตั้งรหัสผ่านใหม่', '<form data-f="forgot" novalidate>' + F.email(LAST.email) + '<button type="submit" class="g-go">ส่งลิงก์ไปที่อีเมล</button></form><p class="g-alt"><button type="button" data-g="login">กลับไปเข้าสู่ระบบ</button></p>', t, bad); }
  function pNewPass(t, bad) { show('ตั้งรหัสผ่านใหม่', '<form data-f="newpass" novalidate>' + F.pass(1) + '<button type="submit" class="g-go">บันทึกรหัสใหม่</button></form>', t, bad); }
  function pMail(mail) { show('ยืนยันอีเมลก่อน', '<p>ส่งลิงก์ไปที่ <b>' + esc(mail) + '</b> แล้ว เปิดอีเมลแล้วกดลิงก์ยืนยัน จากนั้นกลับมาเข้าสู่ระบบที่หน้านี้</p><p class="g-hint">ไม่เจออีเมล ให้ดูในกล่องจดหมายขยะ ถ้าเคยสมัครด้วยอีเมลนี้แล้ว จะไม่มีอีเมลใหม่ ให้เข้าสู่ระบบได้เลย</p><button type="button" class="g-go" data-g="login">ไปหน้าเข้าสู่ระบบ</button>'); }
  function pApply(t, bad) { show('ตั้งชื่อของคุณ', '<form data-f="apply" novalidate>' + F.who(LAST.name, LAST.sex) + '<button type="submit" class="g-go">ส่งคำขอ</button></form>' + out(), t, bad); }
  function out() { return '<p class="g-alt"><button type="button" data-g="out">ออกจากระบบ</button></p>'; }
  function pWait(t) {
    show('สวัสดี ' + esc(me.name), '<ul class="g-steps"><li class="ok">ยืนยันอีเมลแล้ว</li><li class="now">รอผู้ดูแลอนุมัติ</li><li>เข้า Virtual Office</li></ul><button type="button" class="g-go" data-g="check">ตรวจสถานะอีกครั้ง</button><p class="g-hint">เปิดหน้านี้ทิ้งไว้ได้ จะเข้าให้เองเมื่ออนุมัติแล้ว</p>' + out(), t);
    tm = setTimeout(function look() { if (D.hidden) { tm = setTimeout(look, 30000); return; } enter(true); }, 30000);
  }
  function pBlocked() { show('บัญชีนี้ยังเข้าไม่ได้', '<p>ผู้ดูแลไม่ได้อนุมัติหรือระงับบัญชีนี้ไว้ หากคิดว่าผิดพลาด ติดต่อทีม QE Electronics</p>' + out()); }
  function pTeam() { show('บัญชีนี้เป็นบัญชีทีม', '<p>บัญชีทีมไม่ต้องสมัคร Guest ใช้หน้าหลักได้เลย</p><p><a class="g-go" href="./index.html">ไปหน้าหลัก</a></p>' + out()); }
  function pBusy(t) { show('รอสักครู่', '<div class="g-spin" aria-hidden="true"></div>', t || 'กำลังตรวจบัญชี…'); }

  /* ---------- steps ---------- */
  function enter(quiet) { /* signed in: where does this account stand? */
    if (!quiet) pBusy();
    return rpc('qe_guest_me').then(function (r) {
      if (r) return r;
      var u = claims(sess.access_token).user_metadata || {}; LAST.name = String(u.guest_name || LAST.name || ''); LAST.sex = u.guest_gender === 'f' ? 'f' : u.guest_gender === 'm' ? 'm' : LAST.sex;
      if (!LAST.name || !LAST.sex || nameBad(LAST.name)) return rpc('qe_guest_apply', { p_name: '', p_gender: 'm' }).catch(function (e) { if (say(e) === 'team') pTeam(); else if (/guest_|violates/.test(e.message)) pApply(); else throw e; return null; }); /* an empty name is never accepted: this only asks whether it is a team account */
      return rpc('qe_guest_apply', { p_name: LAST.name, p_gender: LAST.sex }).catch(function (e) { var t = say(e); if (t === 'team') pTeam(); else if (/guest_already_applied/.test(e.message)) return rpc('qe_guest_me'); else pApply(t, true); return null; });
    }).then(function (r) {
      if (!r) return; me = { name: String(r.name || ''), gender: r.gender === 'f' ? 'f' : 'm', look: r.look && typeof r.look === 'object' ? r.look : {}, status: r.status };
      if (me.status === 'approved') return office(); if (me.status === 'blocked') pBlocked(); else pWait(quiet ? 'ยังรออนุมัติอยู่ ตรวจล่าสุด ' + new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) : '');
    }).catch(function (e) { if (!sess) pLogin(say(e), true); else if (quiet && me) pWait(say(e)); else show('เชื่อมต่อไม่ได้', '<button type="button" class="g-go" data-g="check">ลองใหม่</button>' + out(), say(e), true); });
  }
  function load(tpl) { return new Promise(function (ok, bad) { var s = D.createElement('script'); s.integrity = tpl.getAttribute('integrity'); s.crossOrigin = 'anonymous'; s.async = false; s.onload = ok; s.onerror = function () { s.remove(); bad(new Error('Failed to fetch')); }; s.src = tpl.getAttribute('src'); D.body.appendChild(s); }); }
  function office() {
    if (inside) return; if (!apart) { show('เบราว์เซอร์นี้ยังไม่รองรับ', '<p>ลองเปิดด้วย Chrome, Edge หรือ Safari รุ่นใหม่</p>' + out()); return; }
    pBusy('กำลังเปิด Virtual Office…');
    var list = Array.prototype.slice.call(D.getElementById('gOffice').content.querySelectorAll('script'));
    return Promise.all(list.filter(function (s) { return !(/three/.test(s.getAttribute('src')) && W.THREE); }).map(load)).then(function () {
      inside = true; D.body.classList.add('g-in'); W.QEVOffice.open();
    });
  }
  function kicked(e) { /* the admin stopped the account, or the session is over */
    if (!inside || !(/guest_only|office_no_access|signed_out/.test(e && e.message || ''))) return; inside = false; location.reload();
  }
  W.QEGuest = {
    me: function () { return me; },
    world: function () { return rpc('qe_office_world').catch(function (e) { kicked(e); throw e; }); },
    move: function (o) { return rpc('qe_guest_move', { p_x: o.x, p_z: o.z, p_yaw: o.yaw, p_sit: !!o.sit, p_hand: !!o.hand, p_emoji: o.emoji || null }).catch(function (e) { kicked(e); throw e; }); },
    floor: function () { return rpc('qe_office_floor').catch(function (e) { kicked(e); throw e; }); },
    boards: function () { /* null = nothing new */
      return rpc('qe_office_boards', { p_ver: boardVer }).then(function (b) {
        if (!b || !b.day) return null; boardVer = String(b.ver || '');
        shown = { qe_initctl_v1: JSON.stringify(b.init || {}), qe_mainjobs_data_v2: JSON.stringify({ claimPlan: { items: b.plan || [] } }) }; shown['qe_mtg_d_' + b.day] = JSON.stringify(b.meet || []);
        W.data = Array.isArray(b.jobs) ? b.jobs : []; lineRow = b.live || null; return b;
      }).catch(function (e) { kicked(e); throw e; });
    },
    lines: function () { if (!boardVer) return null; var n = lineRow && String(lineRow.updated_at) !== lineTold; if (n) lineTold = String(lineRow.updated_at); return n ? [lineRow] : []; },
    weather: function () { return token().then(function (t) { return call('/functions/v1/office-weather', {}, t); }); }, /* v320 */
    say: function (t) { return rpc('qe_guest_say', { p_text: t }).catch(function (e) { kicked(e); throw e; }); },
    saveLook: function (sex, look) { return rpc('qe_guest_save_look', { p_gender: sex, p_look: look }).then(function () { me.gender = sex; me.look = look; }); },
    out: signOut
  };
  function signOut() {
    var t = sess && sess.access_token, end = function () { forget(); location.replace(location.pathname); };
    if (!t) { end(); return; } var done = call('/auth/v1/logout?scope=local', {}, t).catch(function () {}); Promise.race([done, new Promise(function (r) { setTimeout(r, 2500); })]).then(end);
  }

  var SUB = {
    login: function (v) { return call('/auth/v1/token?grant_type=password', { email: v.email, password: v.pass }).then(function (s) { keep(s); return enter(); }); },
    signup: function (v) {
      return call('/auth/v1/signup?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { email: v.email, password: v.pass, data: { guest_name: v.name, guest_gender: v.sex } }).then(function (s) { if (s && s.access_token) { keep(s); return enter(); } pMail(v.email); });
    },
    apply: function (v) { return rpc('qe_guest_apply', { p_name: v.name, p_gender: v.sex }).then(function () { return enter(); }); },
    forgot: function (v) { return call('/auth/v1/recover?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { email: v.email }).then(function () { pLogin('ถ้าอีเมลนี้มีบัญชี จะได้รับลิงก์ตั้งรหัสใหม่ในไม่กี่นาที'); }); },
    newpass: function (v) { return token().then(function (t) { return call('/auth/v1/user', { password: v.pass }, t, 'PUT'); }).then(function () { return enter(); }); }
  };
  D.addEventListener('submit', function (e) {
    var f = e.target, k = f.getAttribute && f.getAttribute('data-f'); if (!SUB[k]) return; e.preventDefault(); if (busy) return;
    var g = function (n) { var x = f.elements[n]; return x ? String(x.value || '') : null; }, v = { email: (g('email') || '').trim(), pass: g('pass'), name: (g('name') || '').trim().replace(/\s+/g, ' '), sex: g('sex') }, bad = '', at = '';
    if (g('email') !== null) { LAST.email = v.email; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) { bad = 'ใส่อีเมลให้ถูกต้อง'; at = 'email'; } }
    if (g('name') !== null) { LAST.name = v.name; LAST.sex = v.sex; if (nameBad(v.name)) { bad = nameBad(v.name); at = 'name'; } else if (!/^[mf]$/.test(v.sex)) { bad = 'เลือกเพศของตัวละคร'; at = ''; } }
    if (!bad && v.pass !== null && (k === 'login' ? !v.pass : v.pass.length < 8)) { bad = k === 'login' ? 'ใส่รหัสผ่าน' : 'รหัสผ่านต้องมีอย่างน้อย 8 ตัว'; at = 'pass'; }
    if (bad) { note(bad, true); if (at) f.elements[at].focus(); return; }
    busy = true; note('กำลังดำเนินการ…'); var b = f.querySelector('.g-go'); b.disabled = true;
    SUB[k](v).catch(function (x) { if (k === 'apply' && say(x) === 'team') pTeam(); else if (!sess && (k === 'apply' || k === 'newpass')) pLogin(say(x), true); else note(say(x), true); }).then(function () { busy = false; b.disabled = false; });
  });
  D.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('#gCard [data-g]') : null, k = b && b.getAttribute('data-g'); if (!k) return;
    if (k === 'eye') { var i = D.getElementById('gPass'), on = i.type === 'password'; i.type = on ? 'text' : 'password'; b.textContent = on ? 'ซ่อน' : 'แสดง'; b.setAttribute('aria-pressed', String(on)); return; }
    if (busy) return;
    if (k === 'login') pLogin(); else if (k === 'signup') pSignup(); else if (k === 'forgot') pForgot(); else if (k === 'out') signOut(); else if (k === 'check') enter(!!me);
  });

  function start() {
    var h = new URLSearchParams((location.hash || '').replace(/^#/, '')), kind = h.get('type');
    if (h.get('access_token') || h.get('error')) { try { history.replaceState(null, '', location.pathname); } catch (e) { /* ignore */ } }
    if (h.get('error')) { pLogin(say(h.get('error_code') || h.get('error_description')), true); return; }
    if (h.get('access_token') && h.get('refresh_token')) { keep({ access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_at: h.get('expires_at'), expires_in: h.get('expires_in') }); if (kind === 'recovery') pNewPass(); else enter(); return; }
    sess = stored(); if (sess) { uid = String(claims(sess.access_token).sub || ''); enter(); } else if (location.hash === '#signup') pSignup(); else pLogin();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
