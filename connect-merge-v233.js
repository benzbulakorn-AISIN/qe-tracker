/* connect-merge-v233: stop silent overwrites when the app opens with unsaved edits.
   Problem (found 12-Dec from audit "conflict" with decisions [null]): device A edits but does not press 💾, device B saves the
   same record, then A opens the app again. The core connect step (Le) kept A's copy, logged "ชนกัน", and took B's version as
   the new baseline - so A's next 💾 wrote over B's change without any dialog. v229 auto-merge only ran inside save (De).
   This add-on:
   1) Keeps the cloud copy each unsaved record was edited from ("base"), only for records with unsaved edits, in
      localStorage "qe233_base" (new key; removed again once the record is saved or discarded).
      Uses two small read-only hooks added to core v233: SPDB.collab.changed() and SPDB.collab.base(key).
   2) window.QEConnect233(key, local, remote, cloudMap) is called by core when, at connect, both this device and the cloud
      changed the same record:
      - returns a merged payload (3-way, same rules as v229 QEMerge229) -> core keeps the merged record (pending save);
      - otherwise (no base, or both changed the same Tracker field) returns null and puts the old base back as this record's
        baseline in cloudMap, so the next 💾 sees the newer cloud copy and shows the normal "เลือกฉบับ" dialog
        instead of overwriting silently. */
(function () {
  if (window.__qe233) return; window.__qe233 = true;
  var KEY = 'qe233_base', MAX = 300;

  function read() { try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function write(o) {
    try {
      var keys = Object.keys(o);
      if (!keys.length) { localStorage.removeItem(KEY); return; }
      localStorage.setItem(KEY, JSON.stringify(o));
    } catch (e) { /* quota: merge just falls back to the dialog */ }
  }
  function stat(name) {
    try {
      var s = JSON.parse(localStorage.getItem('qe228_sync_stats') || '{}') || {};
      s[name] = (s[name] || 0) + 1; localStorage.setItem('qe228_sync_stats', JSON.stringify(s));
    } catch (e) { /* ignore */ }
  }
  function api() { var c = window.SPDB && SPDB.collab; return c && typeof c.changed === 'function' && typeof c.base === 'function' ? c : null; }

  /* ---------- 1) remember the base of every unsaved record ---------- */
  function capture() {
    var c = api(); if (!c) return;
    var keys; try { keys = c.changed(); } catch (e) { return; }
    if (!Array.isArray(keys)) return; /* not connected yet: keep what we have */
    var cur = read(), next = {}, dirty = false, i;
    for (i = 0; i < keys.length && i < MAX; i++) {
      var k = keys[i], b = null;
      try { b = c.base(k); } catch (e) { b = null; }
      if (!b || typeof b.json !== 'string') continue; /* new record: nothing to merge against */
      var old = cur[k];
      if (old && old.updatedAt === String(b.updatedAt || '') && old.json === b.json) { next[k] = old; continue; }
      next[k] = { key: k, type: b.type, payload: b.payload, json: b.json, updatedAt: String(b.updatedAt || ''), date: b.date == null ? null : b.date };
      dirty = true;
    }
    if (Object.keys(cur).length !== Object.keys(next).length) dirty = true;
    if (dirty) write(next);
  }
  setInterval(capture, 2000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') capture(); });
  window.addEventListener('pagehide', capture);

  /* ---------- 2) merge at connect ---------- */
  window.QEConnect233 = function (k, local, remote, cloudMap) {
    try {
      var b = read()[k];
      if (!b || !local || !remote || b.type !== local.type || local.type !== remote.type) { stat('connect-nobase'); return null; }
      var merged = window.QEMerge229 ? window.QEMerge229({ kind: 'write', k: k, local: local, remote: remote, base: { type: b.type, json: b.json } }) : null;
      if (merged) { stat('connect-merged'); return merged; }
      /* cannot merge: make the next save compare against the old base, so the core shows its choice dialog */
      if (cloudMap && typeof cloudMap.set === 'function') cloudMap.set(k, { key: k, type: b.type, payload: b.payload, json: b.json, updatedAt: b.updatedAt, date: b.date });
      stat('connect-dialog');
      try { window.SPDB && SPDB.collab && SPDB.collab.audit && SPDB.collab.audit('connect-hold', { key: String(k).replace(/^countermeasure-cloud:/, '').slice(0, 60) }); } catch (e) { /* ignore */ }
      return null;
    } catch (e) { return null; }
  };
})();
