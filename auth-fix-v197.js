/*! QE Elec. Daily Job Tracker — auth-fix-v197.js (4-Dec-2026)
 *  1) Login error message: newer Supabase Auth returns { code, error_code, msg } but the core login screen
 *     reads only error_description / message → it showed "HTTP 400". This copies msg into "message" so the
 *     core's own Thai messages appear (e.g. "อีเมลหรือรหัสผ่านไม่ถูกต้อง…"). Only for /auth/v1/token errors.
 *  2) QE AI (qe-ai-assistant): every call now needs a team login (Edge Function v198). The core sends the
 *     cached token, which can be expired → this sends a fresh token (QEAuth.getAccessToken) and, on 401,
 *     refreshes the session once and retries.
 *  No change to core-v125.min.js, data, storage keys or the AI request body.
 *  Roll back: remove the <script> line of this file in index.html.
 */
(function () {
  'use strict';
  if (window.__qeAuthFix197) return;
  window.__qeAuthFix197 = true;
  var orig = window.fetch;
  if (typeof orig !== 'function') return;

  function urlOf(input) { try { return typeof input === 'string' ? input : (input && input.url) || String(input); } catch (_) { return ''; } }
  function hdrs(h) {
    var o = {};
    try {
      if (!h) return o;
      if (typeof Headers !== 'undefined' && h instanceof Headers) { h.forEach(function (v, k) { o[k] = v; }); return o; }
      if (Array.isArray(h)) { h.forEach(function (p) { o[p[0]] = p[1]; }); return o; }
      for (var k in h) if (Object.prototype.hasOwnProperty.call(h, k)) o[k] = h[k];
    } catch (_) {}
    return o;
  }
  function fresh(h) {
    try {
      if (window.QEAuth && QEAuth.enabled && QEAuth.enabled() && QEAuth.getAccessToken) {
        return Promise.resolve(QEAuth.getAccessToken()).then(function (t) {
          if (t) { delete h.authorization; h.Authorization = 'Bearer ' + t; }
          return h;
        }, function () { return h; });
      }
    } catch (_) {}
    return Promise.resolve(h);
  }

  window.fetch = function (input, init) {
    var url = urlOf(input), self = this;
    try {
      // 1) readable login errors
      if (/\/auth\/v1\/token\?grant_type=password/.test(url)) {
        return orig.apply(self, arguments).then(function (r) {
          if (r.ok) return r;
          return r.clone().text().then(function (t) {
            var j; try { j = JSON.parse(t); } catch (_) { return r; }
            if (!j || j.message || j.error_description) return r;
            var m = j.msg || j.error_code || j.code;
            if (!m) return r;
            j.message = String(m);
            return new Response(JSON.stringify(j), { status: r.status, statusText: r.statusText, headers: r.headers });
          }, function () { return r; });
        });
      }
      // 2) fresh token for QE AI
      if (/\/functions\/v1\/qe-ai-assistant(\?|$)/.test(url) && init && String(init.method || 'GET').toUpperCase() === 'POST') {
        var base = Object.assign({}, init);
        return fresh(hdrs(init.headers)).then(function (h) {
          var o = Object.assign({}, base, { headers: h });
          return orig.call(self, input, o).then(function (r) {
            if (r.status !== 401 || !(window.QEAuth && QEAuth.refreshSession)) return r;
            return Promise.resolve(QEAuth.refreshSession()).then(function () { return fresh(h); }).then(function (h2) {
              return orig.call(self, input, Object.assign({}, base, { headers: h2 }));
            }, function () { return r; });
          });
        });
      }
    } catch (_) {}
    return orig.apply(self, arguments);
  };
})();
