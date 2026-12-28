/* mj-tidy-v242: Main QE Jobs small fixes (view only — no data, storage or core changes).
   1) Words: "I/C" → "In charge" (PCR Status card title, table header, ＋ เพิ่มผู้รับผิดชอบ, the 👥 chip, labels).
   2) Claim · แผน Q-patrol timeline: no inner vertical scroll any more (CSS in ui-system-v242.css removes the
      .cp-wrap height limit); the two header rows stay at the top of the screen while the PAGE scrolls.
      The header cells are already position:sticky inside .cp-wrap, so we only raise their `top` by how far the
      table has gone above the window top (sticky keeps them inside the table automatically).
   Name column width of "ภาระงาน PCR รายบุคคล" is CSS only. Rollback: remove the <script> line from index.html. */
(function () {
  if (window.__qeMjTidy242) return; window.__qeMjTidy242 = true;
  var D = document, W = window;

  /* ---------- 1) I/C → In charge ---------- */
  function words() {
    var root = D.getElementById('viewMainJobs'); if (!root) return;
    var w = D.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) if (n.nodeValue.indexOf('I/C') >= 0) list.push(n);
    /* v298: Organization is tab 7, the card title still said 6 */
    var og = root.querySelector('.ot-chip.on[data-mj-tab="org"]') && root.querySelector('#mjBody .mj-title .mj-no');
    if (og && og.textContent.trim() === '6') og.textContent = '7';
    list.forEach(function (t) { var v = t.nodeValue.replace(/I\/C/g, 'In charge'); if (v !== t.nodeValue) t.nodeValue = v; });
  }

  /* ---------- 2) Q-patrol header follows the page ---------- */
  function topBar() {   /* a fixed bar at the very top (phones / top-nav mode) would cover the header */
    var nv = D.getElementById('nvNav'); if (!nv) return 0;
    var cs = getComputedStyle(nv), r = nv.getBoundingClientRect();
    return (cs.position === 'fixed' || cs.position === 'sticky') && r.top <= 1 && r.height < 140 && r.width > W.innerWidth / 2 ? Math.round(r.bottom) : 0;
  }
  function stick() {
    var wraps = D.querySelectorAll('#viewMainJobs .cp-wrap'), i;
    for (i = 0; i < wraps.length; i++) {
      var wr = wraps[i]; if (!wr.querySelector('thead th') || !wr.getClientRects().length) continue;
      var dy = Math.max(0, topBar() - wr.getBoundingClientRect().top);
      /* each header row sits right under the real height of the rows above it (core assumed 26px; the month row is ~46px) */
      var base = 0;
      Array.prototype.forEach.call(wr.querySelectorAll('thead tr'), function (tr) {
        var v = (base + dy) + 'px';
        Array.prototype.forEach.call(tr.children, function (th) { if (th.style.top !== v) th.style.top = v; });
        base += tr.offsetHeight;
      });
      wr.classList.toggle('qa-stuck', dy > 0);
    }
  }
  W.addEventListener('scroll', stick, { passive: true });
  W.addEventListener('resize', stick);

  /* ---------- 3) v298 phone: the OEE chart scrolls sideways, start at the latest day that has a value ---------- */
  function chart() {
    var c = D.querySelector('#icBoard .ic-chart'); if (!c || c.__qe298 || c.scrollWidth <= c.clientWidth + 4) return;
    var v = c.querySelectorAll('.ic-val'); c.__qe298 = 1;
    if (v.length) c.scrollLeft += v[v.length - 1].getBoundingClientRect().right - c.getBoundingClientRect().right + 60;
  }

  var tm = 0;
  function sched() { if (!tm) tm = setTimeout(function () { tm = 0; words(); stick(); chart(); }, 80); }
  function start() {
    /* watch the whole page: core can replace #viewMainJobs when the module loads */
    new MutationObserver(sched).observe(D.body, { childList: true, subtree: true, characterData: true });
    sched();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
