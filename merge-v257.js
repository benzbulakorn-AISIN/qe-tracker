/* merge-v257: upgrades merge-v229 with semantic meeting deduplication (uid + start/end/title)
   so email-imported meetings from two devices (which generate different random IDs) never double up,
   plus a safe user-clicked "🧹 ลบรายการซ้ำ (N)" cleanup button on #viewMeet when duplicates exist.
   Rollback: swap merge-v257.js back to merge-v229.js in index.html & service-worker-v98.js. */
(function () {
  'use strict';
  if (window.QEMerge229) return;

  function canon(v) {
    if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
    if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ':' + canon(v[k]); }).join(',') + '}';
    return JSON.stringify(v === undefined ? null : v);
  }
  function eq(a, b) { return canon(a) === canon(b); }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function normTitle(s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function semKey(x) {
    if (!x || typeof x !== 'object') return '';
    if (x.uid) return 'u:' + String(x.uid).toLowerCase().trim();
    var s = String(x.s || '').trim(), e = String(x.e || '').trim(), t = normTitle(x.t);
    return (s && t) ? ('t:' + s + '|' + e + '|' + t) : '';
  }

  /* 3-way set merge of plain values */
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

  function objMerge(b, l, r, opt) {
    b = b || {}; var out = {}, keys = {}, give = false;
    [b, l, r].forEach(function (o) { Object.keys(o).forEach(function (x) { keys[x] = 1; }); });
    Object.keys(keys).forEach(function (f) {
      if (give) return;
      var bv = b[f], lv = l[f], rv = r[f], lc = !eq(lv, bv), rc = !eq(rv, bv), v;
      if (opt.skip && opt.skip.indexOf(f) >= 0) return;
      if (!lc) v = rv; else if (!rc) v = lv; else if (eq(lv, rv)) v = lv;
      else if (opt.sets && opt.sets[f] && Array.isArray(lv || []) && Array.isArray(rv || [])) v = setMerge(bv, lv, rv, opt.sets[f] === true ? null : opt.sets[f]);
      else if (opt.both === 'local') v = lv;
      else { give = true; return; }
      if (v !== undefined) out[f] = v;
    });
    return give ? null : out;
  }

  function parse(s) { if (s == null || s === '') return []; var v = JSON.parse(s); if (!Array.isArray(v)) throw new Error('shape'); return v; }
  function byId(list, idKey) {
    var m = {};
    list.forEach(function (x) { if (!x || typeof x !== 'object' || x[idKey] == null) throw new Error('item'); m[String(x[idKey])] = x; });
    return m;
  }
  function who(v) {
    var arr = Array.isArray(v) ? v.map(String) : [], out = [], seen = {};
    if (arr.indexOf('all') >= 0) return ['all'];
    arr.forEach(function (x) { if (x && !seen[x]) { seen[x] = 1; out.push(x); } });
    return out;
  }

  /* Merge two duplicate meeting records (same uid or same start/end/title, different random IDs) */
  function combinePair(keep, dup) {
    var m = Object.assign({}, dup, keep);
    m.id = keep.id; /* preserve canonical/remote id */
    if (!m.uid && dup.uid) m.uid = dup.uid;
    if (!m.room && dup.room) m.room = dup.room;
    if (!m.note && dup.note) m.note = dup.note;
    m.who = who((keep.who || []).concat(dup.who || []));
    m.inv = who((keep.inv || []).concat(dup.inv || []));
    if (dup.wa === 'manual' && keep.wa !== 'manual') { m.wa = 'manual'; m.who = who(dup.who); }
    return m;
  }

  function dedupList(list) {
    var out = [], bySem = {};
    (list || []).forEach(function (x) {
      if (!x || typeof x !== 'object') return;
      var sk = semKey(x);
      if (sk && has(bySem, sk)) {
        var idx = bySem[sk];
        out[idx] = combinePair(out[idx], x);
      } else {
        if (sk) bySem[sk] = out.length;
        out.push(x);
      }
    });
    return out;
  }

  function mergeMeetings(b, l, r) {
    var B = byId(b, 'id'), L = byId(l, 'id'), R = byId(r, 'id'), out = [], seen = {};
    /* Map semantic keys on remote & base so different random IDs for the same email meeting merge cleanly */
    var rBySem = {}, bBySem = {};
    r.forEach(function (x) { var sk = semKey(x); if (sk && !rBySem[sk]) rBySem[sk] = x; });
    b.forEach(function (x) { var sk = semKey(x); if (sk && !bBySem[sk]) bBySem[sk] = x; });

    r.concat(l).forEach(function (x) {
      var id = String(x.id); if (seen[id]) return; seen[id] = 1;
      var sk = semKey(x);
      var bi = B[id] || (sk && bBySem[sk]) || null;
      var li = L[id], ri = R[id];

      /* If local-only ID matches an existing remote meeting by uid or (s,e,title), merge into remote instead of doubling! */
      if (li && !ri && sk && rBySem[sk]) {
        var rMatch = rBySem[sk];
        var existingIdx = -1;
        for (var i = 0; i < out.length; i++) { if (String(out[i].id) === String(rMatch.id)) { existingIdx = i; break; } }
        if (existingIdx >= 0) { out[existingIdx] = combinePair(out[existingIdx], li); return; }
      }

      if (li && ri) {
        var m = objMerge(bi, li, ri, { sets: { who: true, inv: true }, both: 'local' });
        m.who = who(m.who); out.push(m); return;
      }
      var one = li || ri;
      if (!bi) { out.push(one); return; }
      if (!eq(one, bi)) out.push(one);
    });
    return dedupList(out);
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

  /* ---------- Safe User-Triggered Duplicate Cleanup Button on #viewMeet ---------- */
  var D = document, BTN_ID = 'mgDedup257Btn';
  function activeMeetDate() {
    var inp = D.getElementById('mgDate');
    return inp && /^\d{4}-\d{2}-\d{2}$/.test(inp.value) ? inp.value : '';
  }
  function countDups(ymd) {
    if (!ymd) return 0;
    try {
      var arr = JSON.parse(localStorage.getItem('qe_mtg_d_' + ymd) || '[]');
      if (!Array.isArray(arr) || arr.length < 2) return 0;
      return arr.length - dedupList(arr).length;
    } catch (e) { return 0; }
  }
  function runDedup() {
    var ymd = activeMeetDate();
    if (!ymd) return;
    var arr;
    try { arr = JSON.parse(localStorage.getItem('qe_mtg_d_' + ymd) || '[]'); } catch (e) { return; }
    if (!Array.isArray(arr)) return;
    var clean = dedupList(arr), diff = arr.length - clean.length;
    if (diff <= 0) return;
    if (!window.confirm('ลบรายการประชุมที่ซ้ำ ' + diff + ' รายการของวันที่ ' + ymd + ' (รวมรายชื่อผู้เข้าร่วมไว้ครบ)?')) return;
    try {
      localStorage.setItem('qe_mtg_d_' + ymd, JSON.stringify(clean));
      var inp = D.getElementById('mgDate');
      if (inp) inp.dispatchEvent(new Event('change', { bubbles: true }));
      if (typeof window.toast === 'function') window.toast('🧹 ลบรายการประชุมซ้ำแล้ว ' + diff + ' รายการ');
    } catch (e) { /* ignore */ }
    syncBtn();
  }
  function syncBtn() {
    var vw = D.getElementById('viewMeet');
    if (!vw || getComputedStyle(vw).display === 'none' || D.body.classList.contains('qe-ro')) return;
    var n = countDups(activeMeetDate());
    var btn = D.getElementById(BTN_ID);
    if (n <= 0) { if (btn) btn.remove(); return; }
    var host = vw.querySelector('.m162-tlh') || vw.querySelector('.mg-bar');
    if (!host) return;
    if (!btn) {
      btn = D.createElement('button');
      btn.type = 'button';
      btn.id = BTN_ID;
      btn.className = 'btn-g';
      btn.style.cssText = 'background:#fef2f2;border-color:#fca5a5;color:#b91c1c;font-weight:800;margin-left:6px';
      btn.title = 'รวมและลบรายการประชุมที่ซ้ำกันของวันนี้ (เก็บรายชื่อผู้เข้าร่วมครบ)';
      btn.addEventListener('click', runDedup);
    }
    var lbl = '🧹 ลบรายการซ้ำ (' + n + ')';
    if (btn.textContent !== lbl) btn.textContent = lbl;
    if (btn.parentNode !== host) host.appendChild(btn);
  }
  var tm = 0;
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; syncBtn(); }, 120); }
  function boot() {
    syncBtn();
    new MutationObserver(sched).observe(D.body, { childList: true, subtree: true });
    D.addEventListener('change', function (e) { if (e.target && e.target.id === 'mgDate') sched(); }, true);
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot); else boot();
})();
