/* remember-login-v235: optional "จำการเข้าสู่ระบบในเครื่องนี้" switch on the login screen.
   The app keeps the Supabase session in sessionStorage (one tab only), so every link tapped in LINE opened a new tab and
   asked to log in again. When the user turns the switch on, a copy of that session (tokens only - never the password) is
   kept in localStorage "qe234_auth_remember" for 30 days since last use, and copied into a new tab before the
   app's login check runs. Off (default) = behaves exactly as before. Logout (or a rejected token) forgets it.
   Supabase rotates refresh tokens, so refreshes are serialised across tabs and always use the newest stored token.
   v235: the name must NOT start with "qe_" or "issue_tracker_" - core syncs every such key to the shared Cloud DB.
   v234 used "qe_supabase_auth_remember_v1"; it is moved to the new name (and removed) on load.
   Must be loaded synchronously BEFORE core (no core change). */
(function () {
  if (window.__qe234r) return; window.__qe234r = true;
  var D = document, KEY = 'qe_supabase_auth_session_v1', SAVED = 'qe234_auth_remember', OLD = 'qe_supabase_auth_remember_v1', DAYS = 30;
  var want = null; /* {on, email, at} from the last login form submit */

  function parse(s) { try { return JSON.parse(s || 'null'); } catch (e) { return null; } }
  function uid(s) { return s && s.user && s.user.id || ''; }
  function saved() {
    var r = null; try { r = parse(localStorage.getItem(SAVED)); } catch (e) { return null; }
    if (!r || !r.session || !(r.until > Date.now())) { if (r) forget(); return null; }
    return r;
  }
  function forget() { try { localStorage.removeItem(SAVED); } catch (e) { /* ignore */ } }
  function keep(json) { try { localStorage.setItem(SAVED, JSON.stringify({ until: Date.now() + DAYS * 864e5, session: json })); } catch (e) { /* ignore */ } }

  var proto = Storage.prototype, set = proto.setItem, del = proto.removeItem, get = proto.getItem;
  proto.setItem = function (k, v) {
    set.apply(this, arguments);
    if (k !== KEY || this !== window.sessionStorage) return;
    var s = parse(String(v)); if (!s || !s.refresh_token) return;
    var login = want && Date.now() - want.at < 60000 && s.user && String(s.user.email || '').toLowerCase() === want.email;
    if (login) { if (want.on) keep(String(v)); else forget(); want = null; return; }
    var r = saved(); if (r && uid(parse(r.session)) === uid(s)) keep(String(v)); /* token refresh: keep the newest */
  };
  proto.removeItem = function (k) {
    if (k === KEY && this === window.sessionStorage) {
      var cur = parse(get.call(this, KEY)), r = cur && saved();
      if (r && uid(parse(r.session)) === uid(cur)) forget(); /* logout / rejected token */
    }
    del.apply(this, arguments);
  };

  /* v234 -> v235: move the old entry out of the synced name space (keep the newer one) */
  try {
    var o = localStorage.getItem(OLD);
    if (o) {
      var op = parse(o), np = parse(localStorage.getItem(SAVED));
      if (op && op.session && (!np || op.until > np.until)) set.call(localStorage, SAVED, o);
      del.call(localStorage, OLD);
    }
  } catch (e) { /* ignore */ }

  /* new tab: hand the remembered session to the app before it checks for one */
  try { var r0 = saved(); if (r0 && !sessionStorage.getItem(KEY)) set.call(sessionStorage, KEY, r0.session); } catch (e) { /* ignore */ }

  var realFetch = window.fetch;
  window.fetch = function (input, opt) {
    var url = String(input && input.url || input);
    if (url.indexOf('/auth/v1/token?grant_type=refresh_token') < 0 || !saved()) return realFetch.apply(this, arguments);
    var self = this, args = arguments;
    var run = function () {
      var r = saved(), mine = parse(sessionStorage.getItem(KEY)), latest = r && parse(r.session), body = opt && parse(opt.body);
      if (!latest || !mine || !body || uid(latest) !== uid(mine)) return realFetch.apply(self, args);
      if (latest.refresh_token !== body.refresh_token && 1000 * latest.expires_at > Date.now() + 60000) /* another tab already refreshed */
        return Promise.resolve(new Response(JSON.stringify(latest), { status: 200, headers: { 'content-type': 'application/json' } }));
      var o = Object.assign({}, opt, { body: JSON.stringify({ refresh_token: latest.refresh_token }) });
      return realFetch.call(self, input, o).then(function (res) {
        if (!res.ok) return res;
        return res.clone().json().then(function (n) {
          if (n && n.refresh_token) { n.expires_at = n.expires_at || Math.floor(Date.now() / 1000) + (n.expires_in || 3600); keep(JSON.stringify(n)); }
          return res;
        }, function () { return res; });
      });
    };
    return navigator.locks && navigator.locks.request ? navigator.locks.request('qe234-auth', run) : run();
  };

  /* ---------- the switch on the login screen ---------- */
  function addSwitch() {
    var form = D.getElementById('qe78LoginForm'); if (!form || D.getElementById('qe234Remember')) return;
    var btn = form.querySelector('.qe78-submit'); if (!btn) return;
    var lab = D.createElement('label'); lab.className = 'qe234-remember'; lab.setAttribute('for', 'qe234Remember');
    lab.innerHTML = '<span class="qe234-ic" aria-hidden="true">📱</span>' +
      '<span class="qe234-tx"><b>จำการเข้าสู่ระบบในเครื่องนี้</b><small>เฉพาะมือถือ/คอมส่วนตัว · จำ 30 วัน · ไม่เก็บรหัสผ่าน</small></span>' +
      '<input type="checkbox" id="qe234Remember" role="switch"><span class="qe234-sw" aria-hidden="true"></span>';
    btn.parentNode.insertBefore(lab, btn);
  }
  D.addEventListener('submit', function (e) {
    var f = e.target; if (!f || f.id !== 'qe78LoginForm') return;
    var c = D.getElementById('qe234Remember'), m = D.getElementById('qe78Email');
    want = { on: !!(c && c.checked), email: String(m && m.value || '').trim().toLowerCase(), at: Date.now() };
  }, true);
  new MutationObserver(addSwitch).observe(D.documentElement, { childList: true, subtree: true });
  addSwitch();
})();
