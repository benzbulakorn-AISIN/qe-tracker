/* status-link-v254: Unified Done / On-plan / Delay status across Tracker & Dashboard + complete Dashboard linkage.
   Add-on only (no core change, no DB/localStorage writes).
   1) Tracker (#viewTracker):
      - Unified 3-color status pills in table (#tb): Done (green) · On-plan (blue) · Delay (red) · Blocked (purple),
        preserving underlying textContent for core & existing add-ons.
      - Single merged English filter bar on the existing .tk-seg row (All · Delay · On-plan · Today · Soon 3d · Done · Type · Hide Done) — no duplicate bar.
   2) Dashboard (#qeDash):
      - Appends the 2 missing live source cards into #qdModules: Claim & Complaint (qe_mainjobs_data_v2) & Initial control (qe_initctl_v1)
      - Direct sub-tab deep-link when clicking PCR / Q-patrol / PV / Claim / Initial control / OT Control / แผนลา in #qdModules
      - Fixes QE Tracker rows in #qdTable by looking up real QEData.currentDue(task) / isDone / isOverdue from global `data`
        (core's Dashboard falls back to report date / pre-postponement due, causing false Delay), and unifies pill labels & colors.
   Rollback: remove the <script src="status-link-v254.js"> line from index.html. */
(function () {
  'use strict';
  if (window.__qeStatusLink254) return;
  window.__qeStatusLink254 = true;

  var D = document, W = window;
  function q(s, r) { return (r || D).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayYmd() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function addDays(s, n) { var d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function normTxt(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  /* =====================================================================
     1) TRACKER: Unified Done / On-plan / Delay pills + single merged English bar
     ===================================================================== */
  var onplanOnly = false, selfClick = false;

  function trackerDataCounts() {
    var all = null;
    try { if (typeof data !== 'undefined' && Array.isArray(data)) all = data; } catch (e) { all = null; }
    if (!all) return null;
    var QD = W.QEData || {}, t = todayYmd(), onplan = 0;
    all.forEach(function (x) {
      if (!x) return;
      var done = QD.isDone ? QD.isDone(x) : x.status === 'Done';
      if (done) return;
      var over = QD.isOverdue ? QD.isOverdue(x, t) : (function () { var d = String((QD.currentDue ? QD.currentDue(x) : x.due) || '').slice(0, 10); return !!d && d < t; })();
      if (!over) onplan++;
    });
    return { onplan: onplan };
  }

  function classifyTrackerRow(tr) {
    var tds = tr.children;
    if (!tds || tds.length < 6) return null;
    var dueTd = tds[4], stTd = tds[5];
    var badge = q('.tk-st > :first-child', stTd);
    if (!badge) {
      badge = Array.prototype.filter.call(stTd.children, function (c) {
        return /^(In Progress|Done|Delay|Blocked|ติดปัญหา|On-plan)/i.test((c.textContent || '').trim());
      })[0] || null;
    }
    if (!badge || badge.tagName === 'SELECT' || badge.tagName === 'INPUT') return null;
    var raw = (badge.textContent || '').trim();
    var dueTxt = (dueTd.textContent || '').trim();
    var st = 'onplan', tip = 'On-plan · ตามแผน (In Progress)';
    if (/^done$/i.test(raw) || /เสร็จ/.test(raw)) {
      st = 'done'; tip = 'Done · เสร็จแล้ว';
    } else if (/blocked|ติดปัญหา/i.test(raw)) {
      st = 'blocked'; tip = 'Blocked · ติดปัญหา';
    } else if (/delay|เลยกำหนด/i.test(raw) || /เลย\s*\d+\s*วัน|เลยกำหนด|เกินกำหนด|overdue/i.test(dueTxt)) {
      st = 'delay'; tip = 'Delay · เลยกำหนด (ยัง In Progress)';
    }
    if (badge.getAttribute('data-st254') !== st) {
      badge.setAttribute('data-st254', st);
      badge.setAttribute('title', tip);
      badge.setAttribute('aria-label', tip);
    }
    if (tr.getAttribute('data-st254-row') !== st) tr.setAttribute('data-st254-row', st);
    return st;
  }

  function ensureOnplanChip(v, onplanCount) {
    var seg = q('.tk-seg', v);
    if (!seg) return;
    /* Bind once to clear onplanOnly when user clicks any native .tk-s chip */
    if (!seg.getAttribute('data-st254-seg')) {
      seg.setAttribute('data-st254-seg', '1');
      seg.addEventListener('click', function (e) {
        var b = e.target && e.target.closest ? e.target.closest('.tk-s') : null;
        if (!b || selfClick || b.getAttribute('data-k') === 'hide') return;   /* v297: our own click on All, and Hide Done, keep On-plan */
        if (onplanOnly) { onplanOnly = false; setTimeout(syncTracker, 40); }
      }, true);
    }
    var btn = q('.st254-onplan-btn', seg);
    if (!btn) {
      btn = D.createElement('button');
      btn.type = 'button';
      btn.className = 'st254-onplan-btn';
      btn.innerHTML = '<span>🔵 On-plan</span><b>0</b>';
      btn.addEventListener('click', function () {
        onplanOnly = !onplanOnly;
        if (onplanOnly) {
          /* Make sure core isn't locked on "Done" or "Delay" only */
          var allBtn = q('.tk-s[data-k="all"]', seg);
          if (allBtn && allBtn.getAttribute('aria-pressed') !== 'true') { selfClick = true; try { allBtn.click(); } finally { selfClick = false; } }
        }
        setTimeout(syncTracker, 30);
      });
      var lateBtn = q('.tk-s[data-k="late"]', seg);
      if (lateBtn && lateBtn.parentNode === seg) lateBtn.insertAdjacentElement('afterend', btn);
      else seg.appendChild(btn);
    }
    var bEl = q('b', btn);
    var cntTxt = String(onplanCount);
    if (bEl && bEl.textContent !== cntTxt) bEl.textContent = cntTxt;
    var pressed = onplanOnly ? 'true' : 'false';
    if (btn.getAttribute('aria-pressed') !== pressed) btn.setAttribute('aria-pressed', pressed);
    /* When On-plan is active, visually soften the native All button's active state via class */
    if (seg.classList.contains('st254-onplan-on') !== onplanOnly) seg.classList.toggle('st254-onplan-on', onplanOnly);
  }

  function syncTracker() {
    var v = D.getElementById('viewTracker');
    if (!v || v.style.display === 'none' || !v.getClientRects().length) return;
    /* Remove any old standalone bar if present */
    var oldBar = q('.st254-bar', v); if (oldBar) oldBar.remove();
    var tb = D.getElementById('tb');
    if (!tb) return;

    var rowOnplan = 0;
    qa('tr', tb).forEach(function (tr) {
      var hadOurs = tr.getAttribute('data-st254-hide') === '1';
      if (!hadOurs && tr.style.display === 'none') return;
      var st = classifyTrackerRow(tr);
      if (!st) return;
      if (st === 'onplan') rowOnplan++;
      var hide = !!(onplanOnly && st !== 'onplan');
      if (hide !== hadOurs) {
        if (hide) tr.setAttribute('data-st254-hide', '1');
        else tr.removeAttribute('data-st254-hide');
      }
    });

    var ux = W.QE177TrackerUX, dc = ux && ux.count ? { onplan: ux.count('onplan') } : trackerDataCounts();
    ensureOnplanChip(v, dc ? dc.onplan : rowOnplan);
    if (ux && ux.refresh) ux.refresh();   /* v297: numbers and the "no job" message follow On-plan */
  }

  /* =====================================================================
     2) DASHBOARD: Missing Claim & Initial control cards + sub-tab deep-link + TRUE status/due
     ===================================================================== */
  function readClaimMod() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem('qe_mainjobs_data_v2') || 'null'); } catch (e) { s = null; }
    var items = s && s.claimPlan && Array.isArray(s.claimPlan.items) ? s.claimPlan.items : null;
    if (!items) return { level: 'N', detail: 'ยังไม่มีข้อมูล Claim' };
    var t = todayYmd(), t14 = addDays(t, 14), late = 0, soon = 0, n = 0;
    items.forEach(function (it) {
      (it.evs || []).forEach(function (e) {
        n++;
        if (e.st === 'plan' && e.pd) {
          if (e.pd < t) late++;
          else if (e.pd <= t14) soon++;
        }
      });
    });
    if (!n) return { level: 'N', detail: 'ยังไม่มีกิจกรรม Claim' };
    return {
      level: late ? 'R' : soon ? 'Y' : 'G',
      detail: 'เลยกำหนด ' + late + ' · ภายใน 14 วัน ' + soon + ' · กิจกรรม ' + n
    };
  }

  function readInitCtlMod() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem('qe_initctl_v1') || 'null'); } catch (e) { s = null; }
    if (!s || !Array.isArray(s.lines) || !s.lines.length) return { level: 'N', detail: 'ยังไม่มีข้อมูล Initial control' };
    var t = todayYmd(), open = 0, low = 0;
    s.lines.forEach(function (L) {
      var days = (s.days && s.days[L.id]) || {};
      var ks = Object.keys(days).filter(function (d) { return d <= t && days[d] && days[d].oee != null && days[d].oee !== ''; }).sort();
      if (ks.length && L.tOee != null && L.tOee !== '') {
        var oee = parseFloat(days[ks[ks.length - 1]].oee), tg = parseFloat(L.tOee);
        if (isFinite(oee) && isFinite(tg) && oee < tg) low++;
      }
      ((s.issues && s.issues[L.id]) || []).forEach(function (it) {
        var a = Array.isArray(it.actions) ? it.actions : null;
        var done = a && a.length ? a.every(function (x) { return x.done; }) : !!it.done;
        if (!done) open++;
      });
    });
    return {
      level: (open || low) ? 'R' : 'G',
      detail: 'ไลน์ ' + s.lines.length + ' · ปัญหาค้าง ' + open + (low ? ' · %OEE ต่ำกว่าเป้า ' + low : ' · %OEE ถึงเป้า')
    };
  }

  var LEVEL_TH = { G: 'ปกติ', Y: 'เฝ้าระวัง', R: 'เร่งด่วน', N: 'ไม่มีข้อมูล' };

  function ensureDashModules(dash) {
    var wrap = q('#qdModules', dash);
    if (!wrap || !q('.qd-module', wrap)) return;

    var extras = [
      { key: 'claim', icon: '📣', name: 'Claim & Complaint', page: 'Main QE Jobs', info: readClaimMod() },
      { key: 'initial', icon: '🧪', name: 'Initial control', page: 'Main QE Jobs', info: readInitCtlMod() }
    ];
    extras.forEach(function (ex) {
      var btn = q('.qd-module[data-st254-mod="' + ex.key + '"]', wrap);
      var lv = ex.info.level;
      var inner = '<span class="qd-mi" aria-hidden="true">' + ex.icon + '</span>' +
        '<span><span class="qd-mname">' + esc(ex.name) + '</span><span class="qd-mdetail">' + esc(ex.info.detail) + '</span></span>' +
        '<span class="qd-state ' + (lv === 'N' ? 'na' : '') + '">' + LEVEL_TH[lv] + '</span>';
      if (!btn) {
        btn = D.createElement('button');
        btn.type = 'button';
        btn.className = 'qd-module';
        btn.setAttribute('data-st254-mod', ex.key);
        btn.setAttribute('data-page', ex.page);
        wrap.appendChild(btn);
      }
      if (btn.getAttribute('data-level') !== lv) btn.setAttribute('data-level', lv);
      if (btn.getAttribute('data-k') !== inner) { btn.setAttribute('data-k', inner); btn.innerHTML = inner; }
    });
  }

  /* Match Dashboard #qdTable rows to real global `data` so postponed due dates & blank dues are NOT falsely labeled Delay */
  function buildTrackerLookup() {
    var map = {};
    var all = null;
    try { if (typeof data !== 'undefined' && Array.isArray(data)) all = data; } catch (e) { all = null; }
    if (!all) return map;
    all.forEach(function (x) {
      if (!x || !x.issue) return;
      var k = normTxt(x.issue);
      if (!map[k]) map[k] = [];
      map[k].push(x);
    });
    return map;
  }

  function matchTrackerItem(map, name, owner) {
    var list = map[normTxt(name)];
    if (!list || !list.length) return null;
    if (list.length === 1) return list[0];
    var ow = normTxt(owner).toLowerCase();
    for (var i = 0; i < list.length; i++) {
      var xow = normTxt(list[i].owner).toLowerCase();
      if (xow && ow && (ow.indexOf(xow) >= 0 || xow.indexOf(ow) >= 0)) return list[i];
    }
    return list[0];
  }

  function unifyDashPills(dash) {
    var t = todayYmd(), QD = W.QEData || {}, trMap = buildTrackerLookup();
    qa('#qdTable tbody tr', dash).forEach(function (tr) {
      var tds = tr.children;
      if (!tds || tds.length < 5) return;
      var pill = q('.qd-pill', tr);
      if (!pill) return;
      var name = normTxt(tds[0].textContent);
      var cat = normTxt(tds[1].textContent);
      var owner = normTxt(tds[2].textContent);
      var raw = normTxt(pill.textContent);
      var dueTd = tds[4];

      var st = 'onplan', tip = 'On-plan · ตามแผน';
      if (/tracker/i.test(cat)) {
        var item = matchTrackerItem(trMap, name, owner);
        if (item) {
          var realDue = String((QD.currentDue ? QD.currentDue(item) : item.due) || '').slice(0, 10);
          var dispDue = realDue || '-';
          if (normTxt(dueTd.textContent) !== dispDue) dueTd.textContent = dispDue;
          var done = QD.isDone ? QD.isDone(item) : item.status === 'Done';
          var over = !done && (QD.isOverdue ? QD.isOverdue(item, t) : (!!realDue && realDue < t));
          if (done) { st = 'done'; tip = 'Done · เสร็จแล้ว'; }
          else if (/blocked|ติดปัญหา/i.test(raw)) { st = 'blocked'; tip = 'Blocked · ติดปัญหา'; }
          else if (over) { st = 'delay'; tip = 'Delay · เลยกำหนด (' + realDue + ')'; }
          else { st = 'onplan'; tip = realDue ? 'On-plan · กำหนด ' + realDue : 'On-plan · ยังไม่ระบุวันกำหนด'; }
        } else {
          if (/^done$|ok|เสร็จ/i.test(raw)) { st = 'done'; tip = 'Done · เสร็จแล้ว'; }
          else if (/blocked|ติดปัญหา/i.test(raw)) { st = 'blocked'; tip = 'Blocked · ติดปัญหา'; }
          else if (/delay|overdue|เลยกำหนด/i.test(raw)) { st = 'delay'; tip = 'Delay · ล่าช้า'; }
          else { st = 'onplan'; tip = 'On-plan · ตามแผน'; }
        }
      } else {
        /* Non-Tracker sources (Hoshin, PCR, etc.): trust source status (core already uses Hoshin effectiveDue) */
        if (/^done$|ok|เสร็จ/i.test(raw)) { st = 'done'; tip = 'Done · เสร็จแล้ว'; }
        else if (/blocked|ติดปัญหา/i.test(raw)) { st = 'blocked'; tip = 'Blocked · ติดปัญหา'; }
        else if (/delay|overdue|เลยกำหนด|ng|^x$/i.test(raw)) { st = 'delay'; tip = 'Delay · ล่าช้า'; }
        else { st = 'onplan'; tip = 'On-plan · ตามแผน'; }
      }

      if (pill.getAttribute('data-st254') !== st) {
        pill.setAttribute('data-st254', st);
        pill.setAttribute('title', tip);
        pill.setAttribute('aria-label', tip);
      }
    });
  }

  /* Direct sub-tab deep-link when clicking module cards inside Dashboard */
  function openSubTab(parentTabId, viewId, btnSel, textRe) {
    var cl = D.getElementById('qdClose');
    if (cl) cl.click();
    var p = D.getElementById(parentTabId);
    if (p) p.click();
    var tries = 0;
    (function waitSub() {
      var vw = D.getElementById(viewId);
      var b = vw && btnSel ? q(btnSel, vw) : null;
      if (!b && vw && textRe) {
        b = qa('button', vw).filter(function (x) { return textRe.test((x.textContent || '').trim()); })[0] || null;
      }
      if (b) { b.click(); return; }
      if (++tries < 22) setTimeout(waitSub, 120);
    })();
  }

  D.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('#qdModules .qd-module') : null;
    if (!btn) return;
    var mod = btn.getAttribute('data-st254-mod') || '';
    var name = ((q('.qd-mname', btn) || {}).textContent || '').trim();
    var target = null;
    if (mod === 'claim' || /Claim/i.test(name)) target = ['tabJ', 'viewMainJobs', '[data-mj-tab="claim"]', null];
    else if (mod === 'initial' || /Initial control/i.test(name)) target = ['tabJ', 'viewMainJobs', '[data-mj-tab="initial"]', /^4\s*·\s*Initial control/];
    else if (/^PCR$/i.test(name)) target = ['tabJ', 'viewMainJobs', '[data-mj-tab="pcr"]', null];
    else if (/Q-patrol/i.test(name)) target = ['tabJ', 'viewMainJobs', '[data-mj-tab="claim"]', null];
    else if (/PV\s*\/\s*New/i.test(name)) target = ['tabJ', 'viewMainJobs', '[data-mj-tab="new"]', null];
    else if (/OT Control/i.test(name)) target = ['tabM', 'viewMission', '[data-act="vw"][data-v="ot"]', null];
    else if (/แผนลา/.test(name)) target = ['tabM', 'viewMission', '[data-act="vw"][data-v="lv"]', null];
    else if (/7 Mission/i.test(name)) target = ['tabM', 'viewMission', '[data-act="vw"][data-v="sum"]', null];
    if (!target) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    openSubTab(target[0], target[1], target[2], target[3]);
  }, true);

  function syncDashboard() {
    var dash = D.getElementById('qeDash');
    if (!dash || !dash.classList.contains('open')) return;
    ensureDashModules(dash);
    unifyDashPills(dash);
  }

  /* =====================================================================
     3) SCHEDULER (zero subtree attribute observation)
     ===================================================================== */
  var tm = 0, dashObs = null, dashTarget = null, trObs = null, trTarget = null;
  function watchContainers() {
    var d = D.getElementById('qeDash');
    if (d && dashTarget !== d) {
      if (dashObs) dashObs.disconnect();
      dashTarget = d;
      dashObs = new MutationObserver(sched);
      dashObs.observe(d, { attributes: true, attributeFilter: ['class'] });
    }
    var tr = D.getElementById('viewTracker');
    if (tr && trTarget !== tr) {
      if (trObs) trObs.disconnect();
      trTarget = tr;
      trObs = new MutationObserver(sched);
      trObs.observe(tr, { attributes: true, attributeFilter: ['style', 'hidden'] });
    }
  }
  function run() {
    watchContainers();
    syncTracker();
    syncDashboard();
  }
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; try { run(); } catch (e) { /* ignore */ } }, 110); }
  function start() {
    new MutationObserver(sched).observe(D.body, { childList: true, subtree: true });
    sched();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
