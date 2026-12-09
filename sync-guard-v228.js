/* sync-guard-v228: "check before use" for every device (Pokayoke, phase 1).
   1) New app version: checked on open and whenever the tab comes back. Unless someone is typing / has a form open,
      the update is applied and the page reloads by itself (pending items stay in this browser and survive the reload).
   2) Back to the tab after 1+ minute: the latest data is loaded from the cloud first, behind a short
      "กำลังโหลดข้อมูลล่าสุด…" cover that blocks editing until it is done (10 s at most).
   3) False "ยังไม่บันทึก" on meetings: if the only pending items are meetings and every meeting day on this
      device is exactly the same as the cloud copy, the pending state is stale -> load the cloud copy (nothing is lost).
   4) The "⚠ ชนกัน" history (already decided records) is cleared once every entry is older than 24 h.
   Stats for phase 2 are kept on this device only: localStorage "qe228_sync_stats" (counts + field names, no content).
   v230 adds: 5) meeting edits made in this session are saved by themselves (uses the v229 merge; no deletes;
      once per 10 min; key "qe230_autosave_at"), 6) the 👥 panel shows which fields differ from the cloud,
      7) a note when the page is still inside the LINE app (see line-guard-v230.js).
   No core change. */
(function () {
  if (window.__qeSync228) return; window.__qeSync228 = true;
  var D = document, STAT = 'qe228_sync_stats', AWAY = 60000, hiddenAt = 0, busy = false, veilEl = null;
  function C() { return window.SPDB && window.SPDB.collab; }
  function ready() { var c = C(); try { return !!(c && c.state && c.state().ready); } catch (e) { return false; } }
  function pending() { var c = C(), d = c && c.dirty && c.dirty(); return d && d.n ? d : null; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  /* someone is typing or has a form / dialog open */
  function typing() {
    var a = D.activeElement;
    if (a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) return true;
    var f = D.querySelectorAll('#mgF, #viewTracker.tk-form, dialog[open], [role="dialog"], [role="alertdialog"]'), i;
    for (i = 0; i < f.length; i++) if (f[i].offsetParent || f[i].getClientRects().length) return true;
    return false;
  }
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
    /* v230: pending items are kept in this browser's storage and survive a reload, so only typing / an open form holds the update */
    if (typing()) { stat('update-held'); return false; }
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

  /* ---------- v230: save meeting edits made in this session by itself ----------
     Only when: this session has been clean at least once (so the edit is new, not an old leftover), only meetings are
     pending, nothing is deleted, the v229 merge is loaded, nobody is typing, at most once per 10 minutes. */
  var sessionClean = false, SAVED = 'qe230_autosave_at', lastSave = 0;
  async function autoSaveMeetings() {
    var c = C(), d = pending();
    if (!d) { sessionClean = true; return; }
    if (!sessionClean || !ready() || busy || D.hidden) return;
    var by = Object.keys(d.by || {});
    if (d.del || by.length !== 1 || by[0] !== 'ประชุม' || !window.QEMerge229 || typing()) return;
    try { if (c.newDev && c.newDev()) return; } catch (e) { return; }
    var last = lastSave; try { last = Math.max(last, +localStorage.getItem(SAVED) || 0); } catch (e) { /* ignore */ }
    if (Date.now() - last < 600000) return;
    lastSave = Date.now(); /* kept in memory too: the limit holds even if storage is not writable */
    try { localStorage.setItem(SAVED, String(lastSave)); } catch (e) { /* ignore */ }
    try { await c.save(); stat('meeting-autosave', d.n); } catch (e) { stat('meeting-autosave-fail', String(e && e.message || e).slice(0, 80)); return; }
    await wait(3000);
    var a = pending(); if (a && (a.by || {})['ประชุม']) stat('meeting-autosave-stuck', a.n);
  }
  setInterval(function () { autoSaveMeetings().catch(function () { /* ignore */ }); }, 20000);

  /* ---------- v230: show why items are pending (field names only) in the 👥 panel ---------- */
  function whyText() {
    if (!pending()) return '';
    try {
      var s = JSON.parse(localStorage.getItem(STAT) || '{}') || {}, l = (s.last || []).filter(function (x) { return x.kind === 'meeting-real-change' && Date.now() - Date.parse(x.at) < 864e5; }).pop();
      if (!l || !Array.isArray(l.x)) return '';
      return 'ต่างจาก Cloud: ' + l.x.map(function (d) { return d.k + ' (' + (d.f || []).join(', ') + ')'; }).join(' · ');
    } catch (e) { return ''; }
  }
  var whyTimer = 0;
  function showWhy() {
    whyTimer = 0;
    var old0 = D.querySelector('.qe230-why');
    if (!pending()) { if (old0) old0.remove(); return; }
    var hs = D.querySelectorAll('.cb-r b'), h = null, i;   /* 👥 panel: <div class="cb-r"><div><b>✎ ยังไม่บันทึก N รายการ</b><small>… */
    for (i = 0; i < hs.length; i++) if (/^\s*✎?\s*ยังไม่บันทึก\s+\d+\s+รายการ\s*$/.test(hs[i].textContent)) { h = hs[i]; break; }
    var old = old0, t = h ? whyText() : '';
    if (!t) { if (old) old.remove(); return; }
    if (old && old.parentNode !== h.parentNode) { old.remove(); old = null; }
    if (!old) { old = D.createElement('small'); old.className = 'qe230-why'; h.parentNode.appendChild(old); }
    if (old.textContent !== t) old.textContent = t;
  }
  new MutationObserver(function (m) {
    for (var i = 0; i < m.length; i++) if (m[i].target.closest && m[i].target.closest('.qe230-why')) return;
    if (!whyTimer) whyTimer = setTimeout(showWhy, 300);
  }).observe(D.body, { childList: true, subtree: true });

  /* ---------- v230: still inside LINE (it did not switch to Safari / Chrome) ---------- */
  if (window.__qeInLine) {
    var n = D.createElement('div'); n.className = 'qe230-line'; n.setAttribute('role', 'status');
    n.textContent = 'กำลังเปิดในแอป LINE — ข้อมูลในนี้แยกจาก Safari/Chrome และมักเก่า กด ⋯ มุมขวาบน แล้วเลือก "เปิดในเบราว์เซอร์"';
    var x = D.createElement('button'); x.type = 'button'; x.textContent = 'ปิด'; x.addEventListener('click', function () { n.remove(); });
    n.appendChild(x);
    (D.body ? Promise.resolve() : new Promise(function (r) { D.addEventListener('DOMContentLoaded', r); })).then(function () { D.body.appendChild(n); });
  }
  /* first run: wait until the app has connected to the cloud */
  var tries = 0;
  (function boot() {
    if (ready()) { refresh(false); return; }
    if (++tries < 60) setTimeout(boot, 2000);
  })();
})();
