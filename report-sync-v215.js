/* report-sync-v215: share the executive-report sender settings (localStorage "xr_send_cfg": Web App URL, secret, recipients, schedules)
   between team devices through the Supabase table qe_report_server (docs/report-sync-v215.sql; RLS: signed-in admin / editor only).
   - Runs only for admin / editor accounts; never for guests / viewers.
   - A change made on this device is sent up; a newer change from another device is brought down.
   - An EMPTY url / secret / recipients / schedules never overwrites a filled one (disable a schedule instead of deleting the last one).
   - Does nothing while the report dialog is open. Local marker: "ux_xr_sync_v1" ("ux_" keys are not synced by core).
   - The secret is never logged. core / executive-report files untouched. */
(function () {
  if (window.__qeReportSync215) return;
  var CFG = 'xr_send_cfg', MARK = 'ux_xr_sync_v1', TABLE = '/rest/v1/qe_report_server';
  var KEYS = ['url', 'secret', 'to', 'cc', 'testTo', 'chLine', 'chMail', 'auto', 'maxAgeH', 'schedules'];
  var KEEP = ['url', 'secret', 'to', 'schedules'], busy = false, off = false;
  function read(k) { try { var v = JSON.parse(localStorage.getItem(k) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
  function empty(v) { return v == null || v === '' || (Array.isArray(v) && !v.length); }
  function pick(o) { var r = {}; KEYS.forEach(function (k) { if (o[k] !== undefined) r[k] = o[k]; }); return r; }
  function stamp(o) { return JSON.stringify(pick(o)); }
  /* base wins, except that an empty protected field never replaces a filled one */
  function merge(base, other) {
    var r = pick(other), b = pick(base);
    Object.keys(b).forEach(function (k) { if (!(KEEP.indexOf(k) >= 0 && empty(b[k]) && !empty(r[k]))) r[k] = b[k]; });
    return r;
  }
  function server() {
    var c = window.COUNTERMEASURE_CLOUD_DEFAULTS || {}, a = window.QE_AUTH_CONFIG || {};
    return { url: String(a.supabaseUrl || c.supabaseUrl || '').replace(/\/$/, ''), key: String(a.publishableKey || c.supabaseKey || '') };
  }
  function allowed() {
    var A = window.QEAuth; if (!A || !A.role || !A.getAccessToken) return false;
    var r = A.role(); return r === 'admin' || r === 'editor';
  }
  function api(path, opt) {
    var s = server();
    return window.QEAuth.getAccessToken().then(function (t) {
      var h = { apikey: s.key, Authorization: 'Bearer ' + t, Accept: 'application/json', 'Content-Type': 'application/json' };
      if (opt && opt.prefer) h.Prefer = opt.prefer;
      return fetch(s.url + path, { method: (opt && opt.method) || 'GET', headers: h, body: opt && opt.body, cache: 'no-store' });
    }).then(function (r) {
      if (r.status === 404) off = true; /* table not created yet */
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }
  function done(local, at) {
    localStorage.setItem(CFG, JSON.stringify(Object.assign({}, read(CFG), local)));
    localStorage.setItem(MARK, JSON.stringify({ at: at, was: stamp(read(CFG)) }));
  }
  function run() {
    var m = document.getElementById('xrMod');
    if (busy || off || document.hidden || (m && !m.hidden) || !server().url || !allowed()) return Promise.resolve('skip');
    busy = true;
    return api(TABLE + '?id=eq.1&select=cfg,updated_at').then(function (rows) {
      var row = rows && rows[0], remote = (row && row.cfg) || {}, local = read(CFG), mark = read(MARK);
      var changedHere = mark.was ? stamp(local) !== mark.was : (!row && !empty(local.url) && !empty(local.secret));
      if (changedHere) {
        var up = merge(local, remote);
        return api(TABLE, { method: 'POST', prefer: 'resolution=merge-duplicates,return=representation', body: JSON.stringify({ id: 1, cfg: up, updated_at: new Date().toISOString() }) })
          .then(function (res) { done(up, res && res[0] && res[0].updated_at); return 'pushed'; });
      }
      if (row && row.updated_at !== mark.at) {
        /* first time on this device: keep filled local values where the shared copy is still empty (they are sent up on the next pass) */
        var down = merge(remote, local);
        done(down, row.updated_at);
        if (!mark.was && stamp(down) !== stamp(remote)) localStorage.setItem(MARK, JSON.stringify({ at: row.updated_at, was: stamp(remote) }));
        return 'pulled';
      }
      return 'same';
    }).catch(function () { return 'error'; }).then(function (r) { busy = false; return r; });
  }
  window.__qeReportSync215 = { run: run };
  setTimeout(run, 8000);
  setInterval(run, 30000);
})();
