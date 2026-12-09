/* sync-guard-v228: "check before use" for every device (Pokayoke, phase 1).
   1) New app version: checked on open and whenever the tab comes back. If nothing is waiting to be saved,
      the update is applied and the page reloads by itself (no "อัปเดตตอนนี้" press needed).
   2) Back to the tab after 1+ minute: the latest data is loaded from the cloud first, behind a short
      "กำลังโหลดข้อมูลล่าสุด…" cover that blocks editing until it is done (10 s at most).
   3) False "ยังไม่บันทึก" on meetings: if the only pending items are meetings and every meeting day on this
      device is exactly the same as the cloud copy, the pending state is stale -> load the cloud copy (nothing is lost).
   4) The "⚠ ชนกัน" history (already decided records) is cleared once every entry is older than 24 h.
   Stats for phase 2 are kept on this device only: localStorage "qe228_sync_stats" (counts + field names, no content).
   No core change, no data written to the cloud. */
(function () {
  if (window.__qeSync228) return; window.__qeSync228 = true;
  var D = document, STAT = 'qe228_sync_stats', AWAY = 60000, hiddenAt = 0, busy = false, veilEl = null;
  function C() { return window.SPDB && window.SPDB.collab; }
  function ready() { var c = C(); try { return !!(c && c.state && c.state().ready); } catch (e) { return false; } }
  function pending() { var c = C(), d = c && c.dirty && c.dirty(); return d && d.n ? d : null; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function stat(kind, extra) {
    try {
      var s = JSON.parse(localStorage.getItem(STAT) || '{}') || {};
      s[kind] = (s[kind] || 0) + 1;
      if (extra) { s.last = s.last || []; s.last.push({ at: new Date().toISOString(), kind: kind, x: extra }); s.last = s.last.slice(-20); }
      localStorage.setItem(STAT, JSON.stringify(s));
    } catch (e) { /* ignore */ }
  }
  /* full-screen cover: blocks taps while the latest data / version loads */
  function veil(text) {
    if (!veilEl) {
      veilEl = D.createElement('div'); veilEl.className = 'qe228-veil'; veilEl.setAttribute('role', 'status'); veilEl.setAttribute('aria-live', 'polite');
      var b = D.createElement('div'); b.className = 'qe228-box'; veilEl.appendChild(b);
    }
    veilEl.firstChild.textContent = text;
    if (!veilEl.parentNode) D.body.appendChild(veilEl);
  }
  function unveil() { if (veilEl && veilEl.parentNode) veilEl.parentNode.removeChild(veilEl); }

  /* ---------- 1) app version ---------- */
  async function checkVersion() {
    if (!('serviceWorker' in navigator) || !navigator.serviceWorker.controller) return false;
    var reg = null;
    try { reg = await navigator.serviceWorker.getRegistration(); if (reg) await reg.update(); } catch (e) { /* offline */ }
    var w = reg && reg.waiting; if (!w) return false;
    if (pending()) { stat('update-held'); return false; } /* keep the app's own banner; never reload over unsaved work */
    try { if (Date.now() - (+sessionStorage.getItem('qe228_reload') || 0) < 30000) return false; sessionStorage.setItem('qe228_reload', String(Date.now())); } catch (e) { /* ignore */ }
    veil('กำลังอัปเดตเป็นเวอร์ชันใหม่…');
    var done = false, go = function () { if (!done) { done = true; location.reload(); } };
    navigator.serviceWorker.addEventListener('controllerchange', go, { once: true });
    w.postMessage({ type: 'SKIP_WAITING' });
    setTimeout(go, 4000);
    stat('auto-update');
    return true;
  }

  /* ---------- 3) stale meeting changes ---------- */
  function server() {
    var c = window.COUNTERMEASURE_CLOUD_DEFAULTS || {}, a = window.QE_AUTH_CONFIG || {}, s = (window.SPDB && SPDB.config && SPDB.config()) || {};
    return { url: String(s.supabaseUrl || a.supabaseUrl || c.supabaseUrl || '').replace(/\/$/, ''), key: String(s.supabaseKey || a.publishableKey || c.supabaseKey || ''), table: String(s.tableName || 'countermeasure_records') };
  }
  function canon(v) {
    if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
    if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ':' + canon(v[k]); }).join(',') + '}';
    return JSON.stringify(v === undefined ? null : v);
  }
  function same(a, b) { try { return canon(JSON.parse(a)) === canon(JSON.parse(b)); } catch (e) { return a === b; } }
  /* field names that differ between two meeting-day lists (for the phase-2 stats; no content) */
  function diffFields(a, b) {
    var out = [];
    try {
      var x = JSON.parse(a) || [], y = JSON.parse(b) || [], m = {};
      if (!Array.isArray(x) || !Array.isArray(y)) return ['(shape)'];
      y.forEach(function (r) { if (r && r.id != null) m[r.id] = r; });
      if (x.length !== y.length) out.push('(count ' + x.length + '/' + y.length + ')');
      x.forEach(function (r) {
        var o = r && m[r.id]; if (!o) { if (out.indexOf('(new)') < 0) out.push('(new)'); return; }
        Object.keys(Object.assign({}, r, o)).forEach(function (k) { if (canon(r[k]) !== canon(o[k]) && out.indexOf(k) < 0) out.push(k); });
      });
    } catch (e) { out.push('(parse)'); }
    return out;
  }
  async function clearStaleMeetings() {
    var d = pending(); if (!d) return false;
    var by = Object.keys(d.by || {});
    if (d.del || by.length !== 1 || by[0] !== 'ประชุม') { stat('pending-other', by.join(',') + (d.del ? ' del' + d.del : '')); return false; }
    var A = window.QEAuth, s = server(); if (!A || !A.getAccessToken || !s.url) return false;
    var t = await A.getAccessToken();
    var r = await fetch(s.url + '/rest/v1/' + encodeURIComponent(s.table) + '?select=record_key,payload&record_key=like.' + encodeURIComponent('countermeasure-cloud:local:qe_mtg_*'),
      { headers: { apikey: s.key, Authorization: 'Bearer ' + t, Accept: 'application/json' }, cache: 'no-store' });
    if (!r.ok) return false;
    var rows = await r.json(), cloud = {}, i, k, diffs = [];
    (rows || []).forEach(function (x) { var p = x && x.payload; if (p && p.storageKey) cloud[p.storageKey] = String(p.value == null ? '' : p.value); });
    for (i = 0; i < localStorage.length; i++) {
      k = localStorage.key(i);
      if (!k || k.indexOf('qe_mtg_') !== 0) continue;
      if (!(k in cloud)) { diffs.push({ k: k, f: ['(not in cloud)'] }); continue; }
      var v = localStorage.getItem(k);
      if (!same(v, cloud[k])) diffs.push({ k: k.replace('qe_mtg_d_', ''), f: k.indexOf('qe_mtg_d_') === 0 ? diffFields(v, cloud[k]) : ['(cfg)'] });
    }
    if (diffs.length) { stat('meeting-real-change', diffs.slice(0, 8)); return false; }
    var c = C(); if (!pending()) return false; /* saved meanwhile */
    veil('กำลังโหลดข้อมูลล่าสุด…'); /* block taps so nothing new is typed during the reload of data */
    await c.pull();
    stat('meeting-stale-cleared', d.n);
    return true;
  }

  /* ---------- 4) old conflict history ---------- */
  function pruneConflicts() {
    try {
      var list = (window.SPDB && SPDB.conflicts && SPDB.conflicts()) || [];
      if (!list.length) return;
      var old = Date.now() - 864e5;
      if (list.every(function (x) { return Date.parse(x.at || 0) < old; })) { SPDB.clearConflicts(); stat('conflict-log-cleared', list.length); }
    } catch (e) { /* ignore */ }
  }

  /* ---------- 2) back to the tab ---------- */
  async function refresh(cover) {
    if (busy || !ready()) return; busy = true;
    var updating = false;
    try {
      if (await checkVersion()) { updating = true; return; } /* keep the cover until the page reloads */
      if (cover) veil('กำลังโหลดข้อมูลล่าสุด…');
      try { await Promise.race([clearStaleMeetings(), wait(8000)]); } catch (e) { /* ignore */ }
      var c = C();
      if (!pending() && c && c.checkRemote) { try { await Promise.race([c.checkRemote(), wait(10000)]); } catch (e) { /* the app shows its own status */ } }
      pruneConflicts();
    } finally { busy = false; if (!updating) unveil(); }
  }
  D.addEventListener('visibilitychange', function () {
    if (D.hidden) { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt > AWAY) refresh(true);
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) refresh(true); }); /* iOS back/forward cache */
  /* first run: wait until the app has connected to the cloud */
  var tries = 0;
  (function boot() {
    if (ready()) { refresh(false); return; }
    if (++tries < 60) setTimeout(boot, 2000);
  })();
})();
