/* startup-v250: three small tidy-ups, add-on only (nothing in core is changed, nothing is deleted — controls are hidden, not removed)
   1) blank page on open: the web re-opens the last used tab, but Hoshin / Main QE Jobs / 7 Mission draw their content only when their tab is
      clicked → the active view stayed empty. If an active lazy view is still empty, its tab is clicked once more (≤3 tries per view, ≤30 s).
   2) the "ทำงานร่วมกัน" popup no longer shows " · เวอร์ชัน v125" (text node only; the admin "force version" setting is untouched)
   3) Tracker toolbar: the whole "⚙ ตัวเลือกเพิ่มเติม" box (ของฉัน · ฉันคือ · ย้อนกลับ · กู้ข้อมูลเดิม · ซ่อน Done เก่า) is hidden, only the
      "แสดง N / M รายการ" counter stays; "ซ่อนงานที่ Done ทั้งหมด" is moved to the right of the type filter and shortened to "ซ่อน Done" (CSS).
   Rollback: remove the <script> line from index.html. */
(function () {
  'use strict';
  if (window.__qeStartup250) return; window.__qeStartup250 = true;
  var D = document, tm = 0;
  function q(s, r) { return (r || D).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }

  /* ---- 1) empty active view ---- */
  var PAIRS = [['viewHoshin', 'tabH'], ['viewMainJobs', 'tabJ'], ['viewMission', 'tabM']], tries = {}, t0 = Date.now();
  function emptyActive(v) { return !!v && v.style.display !== 'none' && getComputedStyle(v).display !== 'none' && v.children.length === 0 && !(v.textContent || '').trim(); }
  function kick() {
    PAIRS.forEach(function (p) {
      var v = D.getElementById(p[0]), t = D.getElementById(p[1]);
      if (!t || !emptyActive(v) || (tries[p[0]] || 0) >= 3) return;
      if (!t.classList.contains('on')) return;   /* only the tab the page itself opened */
      tries[p[0]] = (tries[p[0]] || 0) + 1; t.click();
    });
  }
  var poll = setInterval(function () { if (Date.now() - t0 > 30000) { clearInterval(poll); return; } try { kick(); } catch (e) { /* ignore */ } }, 1200);

  /* ---- 2) version text in the collaboration popup ---- */
  var VER = /\s*·\s*เวอร์ชัน v\d+/;
  function stripVer(root) {
    if (!root || root.nodeType !== 1 || (root.textContent || '').indexOf('เวอร์ชัน v') < 0) return;
    var w = D.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) { if (VER.test(n.nodeValue) && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) list.push(n); }
    list.forEach(function (x) { var nv = x.nodeValue.replace(VER, ''); if (nv !== x.nodeValue) x.nodeValue = nv; });
  }

  /* ---- 3) Tracker toolbar ---- */
  function tidyTracker() {
    var v = D.getElementById('viewTracker'); if (!v) return;
    qa('.tk-optbody button, .tk-optbody label, .tk-optbody .ux-chip', v).forEach(function (e) {
      var t = (e.textContent || '').replace(/\s+/g, ' ').trim();
      if (e.querySelector && e.querySelector('#qe227Hide')) return;
      var hit = /^(👤\s*)?ของฉัน/.test(t) || /^👤\s*ฉันคือ/.test(t) || /^↩?\s*ย้อนกลับ/.test(t) || e.hasAttribute('data-uxu') || e.hasAttribute('data-uxm') || !!q('#uxMe', e);
      if (hit && !e.classList.contains('v250-x')) e.classList.add('v250-x');
    });
    /* the whole "ตัวเลือกเพิ่มเติม" box goes: its title row and every control in it, except the "แสดง N / M รายการ" counter */
    var opt = q('.tk-opt', v);
    if (opt) {
      var sum = q('summary', opt); if (sum && !sum.classList.contains('v250-x')) sum.classList.add('v250-x');
      qa('.tk-optbody > *', opt).forEach(function (blk) {
        if (blk.classList.contains('ux-bar')) qa(':scope > *', blk).forEach(function (el) { if (!el.classList.contains('ux-cnt') && !el.classList.contains('v250-x')) el.classList.add('v250-x'); });
        else if (!blk.classList.contains('v250-x') && !q('.ux-cnt', blk) && !q('#qe227Hide', blk) && blk.id !== 'qe227Hide' && !blk.classList.contains('qe227-hide')) blk.classList.add('v250-x');
      });
    }
    var lab = D.getElementById('qe227Hide'); lab = lab && lab.closest('label');
    if (lab && lab.classList.contains('v250-x')) lab.classList.remove('v250-x');   /* it started life inside the hidden options box */
    var type = q('.tk-seg .tk-type', v);
    if (lab && type && lab.previousElementSibling !== type) type.insertAdjacentElement('afterend', lab);
  }

  function run() { tidyTracker(); }
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; try { run(); } catch (e) { /* ignore */ } }, 150); }
  function start() {
    new MutationObserver(function (muts) {
      muts.forEach(function (m) { for (var i = 0; i < m.addedNodes.length; i++) { var n = m.addedNodes[i]; if (n.nodeType === 1) { try { stripVer(n); } catch (e) { /* ignore */ } } } });
      sched();
    }).observe(D.body, { childList: true, subtree: true });
    stripVer(D.body); sched();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
