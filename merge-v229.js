/* merge-v229: automatic 3-way merge when two devices changed the same record (Pokayoke, phase 2).
   core-v125.min.js calls window.QEMerge229(conflict) right before it would ask "keep this device / keep cloud".
   conflict = { kind, k, local, remote, base } (records: { key, type, payload, json }).
   Returns the merged payload, or null -> the core asks the person exactly as before (never worse than today).
   Rules
   - Meeting day (LocalStorageData qe_mtg_d_*): merge meeting by meeting (id). Fields changed on one side win;
     who / inv lists merge as sets (adds and removals from both sides kept); a field changed on both sides
     -> this device (the later save). Deleted on one side but edited on the other -> keep the edited one.
   - Meeting trash (qe_mtg_trash): set merge by tid.
   - Tracker job (TrackerItem): field by field. Rev. history (revs) merges as a set; updAt/updBy take the newest.
     The same field changed on both sides -> null (the person decides).
   Everything else -> null. Any surprise in the data -> null. */
(function () {
  if (window.QEMerge229) return;
  function canon(v) {
    if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
    if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ':' + canon(v[k]); }).join(',') + '}';
    return JSON.stringify(v === undefined ? null : v);
  }
  function eq(a, b) { return canon(a) === canon(b); }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  /* 3-way set merge of plain values: base + both sides' adds - both sides' removals (order: remote, then local) */
  function setMerge(b, l, r, keyOf) {
    keyOf = keyOf || canon;
    var B = {}, L = {}, R = {}, out = [], seen = {};
    (b || []).forEach(function (x) { B[keyOf(x)] = 1; });
    (l || []).forEach(function (x) { L[keyOf(x)] = 1; });
    (r || []).forEach(function (x) { R[keyOf(x)] = 1; });
    function keep(k) { return B[k] ? (L[k] && R[k]) : (L[k] || R[k]); }
    (r || []).concat(l || []).forEach(function (x) { var k = keyOf(x); if (!seen[k] && keep(k)) { seen[k] = 1; out.push(x); } });
    return out;
  }
  /* field-by-field merge of two objects against their common base.
     arrays: optional set merge; both-changed scalar -> onBoth(field) decides ('local' | null = give up) */
  function objMerge(b, l, r, opt) {
    b = b || {}; var out = {}, keys = {}, k, give = false;
    [b, l, r].forEach(function (o) { Object.keys(o).forEach(function (x) { keys[x] = 1; }); });
    Object.keys(keys).forEach(function (f) {
      if (give) return;
      var bv = b[f], lv = l[f], rv = r[f], lc = !eq(lv, bv), rc = !eq(rv, bv), v;
      if (opt.skip && opt.skip.indexOf(f) >= 0) return;
      if (!lc) v = rv; else if (!rc) v = lv; else if (eq(lv, rv)) v = lv;
      else if (opt.sets && opt.sets[f] && Array.isArray(lv || []) && Array.isArray(rv || [])) v = setMerge(bv, lv, rv, opt.sets[f] === true ? null : opt.sets[f]);
      else if (opt.both === 'local') v = lv;
      else { give = true; return; }
      if (v !== undefined) out[f] = v; else if (has(l, f) || has(r, f)) { /* removed field */ }
    });
    return give ? null : out;
  }
  function parse(s) { if (s == null || s === '') return []; var v = JSON.parse(s); if (!Array.isArray(v)) throw new Error('shape'); return v; }
  function byId(list, idKey) {
    var m = {};
    list.forEach(function (x) { if (!x || typeof x !== 'object' || x[idKey] == null) throw new Error('item'); m[String(x[idKey])] = x; });
    return m;
  }
  function who(v) { v = Array.isArray(v) ? v.map(String) : []; return v.indexOf('all') >= 0 ? ['all'] : v; }
  function mergeMeetings(b, l, r) {
    var B = byId(b, 'id'), L = byId(l, 'id'), R = byId(r, 'id'), out = [], seen = {};
    r.concat(l).forEach(function (x) {
      var id = String(x.id); if (seen[id]) return; seen[id] = 1;
      var bi = B[id], li = L[id], ri = R[id];
      if (li && ri) {
        var m = objMerge(bi, li, ri, { sets: { who: true, inv: true }, both: 'local' });
        m.who = who(m.who); out.push(m); return;
      }
      var one = li || ri;
      if (!bi) { out.push(one); return; }              /* new on one side */
      if (!eq(one, bi)) out.push(one);                  /* deleted on the other side but edited here -> keep */
      /* unchanged on this side and deleted on the other -> stays deleted */
    });
    return out;
  }
  var TRACK = { sets: { revs: function (x) { return canon([x && x.date, x && x.at]); } }, skip: ['updAt', 'updBy'] };
  function mergeTracker(b, l, r) {
    var m = objMerge(b, l, r, TRACK); if (!m) return null;
    var lt = String(l.updAt || ''), rt = String(r.updAt || ''), w = lt >= rt ? l : r;
    if (w.updAt != null) m.updAt = w.updAt; if (w.updBy != null) m.updBy = w.updBy;
    if (Array.isArray(m.revs)) m.revs.sort(function (x, y) { return String(x && x.at || '').localeCompare(String(y && y.at || '')); });
    return m;
  }
  function note(kind, n) {
    try {
      var s = JSON.parse(localStorage.getItem('qe228_sync_stats') || '{}') || {};
      s['auto-merged-' + kind] = (s['auto-merged-' + kind] || 0) + 1;
      localStorage.setItem('qe228_sync_stats', JSON.stringify(s));
    } catch (e) { /* ignore */ }
    try { window.SPDB && SPDB.collab && SPDB.collab.audit && SPDB.collab.audit('merge', { n: n || 1, what: kind }); } catch (e) { /* ignore */ }
  }
  window.QEMerge229 = function (t) {
    try {
      if (!t || t.kind !== 'write' || !t.local || !t.remote || t.local.type !== t.remote.type) return null;
      /* base: use its saved JSON text. base.payload can be the same object as the live data (already edited here) */
      var lp = t.local.payload, rp = t.remote.payload, bp = null;
      if (t.base && t.base.type === t.local.type) {
        if (typeof t.base.json !== 'string') return null;
        bp = JSON.parse(t.base.json);
      }
      if (!lp || !rp || typeof lp !== 'object' || typeof rp !== 'object') return null;
      if (t.local.type === 'LocalStorageData') {
        var key = String(lp.storageKey || ''); if (key !== String(rp.storageKey || '')) return null;
        var bv = bp && bp.storageKey === key ? bp.value : null, merged;
        if (key.indexOf('qe_mtg_d_') === 0) merged = mergeMeetings(parse(bv), parse(lp.value), parse(rp.value));
        else if (key === 'qe_mtg_trash') merged = setMerge(parse(bv), parse(lp.value), parse(rp.value), function (x) { return String(x && x.tid); });
        else return null;
        note(key === 'qe_mtg_trash' ? 'trash' : 'meeting');
        return Object.assign({}, lp, { value: JSON.stringify(merged) });
      }
      if (t.local.type === 'TrackerItem') {
        if (String(lp.id) !== String(rp.id)) return null;
        var m = mergeTracker(bp || {}, lp, rp); if (!m) return null;
        note('tracker');
        return m;
      }
      return null;
    } catch (e) { return null; }
  };
})();
