/*! QE Elec. Daily Job Tracker — theme-sky-v183.js
 *  Adds a "Sky" theme (light blue page that matches the navy sidebar) WITHOUT changing core-v125.
 *  How it works:
 *   - Sky = the existing Holo theme + body class "qe-sky". Colors live in ui-system-v183.css (section 8).
 *   - The core theme value (localStorage "ui_theme") is untouched; Sky is remembered per browser in
 *     localStorage "ux_theme_sky_v1" (ux_ keys are local only, never synced to Cloud).
 *   - Menu "🎨 เปลี่ยนธีมสี" cycle becomes: Neo → Holo → Sky → Ember → Classic.
 *   - Leaving Holo (any way) turns Sky off. Choosing "ธีม Holo" in the Ctrl+K search turns Sky off.
 *  Rollback: remove this <script> line from index.html.
 */
(function () {
  "use strict";
  var KEY = "ux_theme_sky_v1";
  var D = document;
  var B = D.body;
  if (!B || window.__qeSky183) return;
  window.__qeSky183 = true;

  function isHolo() { var c = B.classList; return c.contains("neo") && c.contains("holo"); }
  function flag() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function setFlag(v) { try { if (v) localStorage.setItem(KEY, "1"); else localStorage.removeItem(KEY); } catch (e) {} }

  function label() {
    var b = D.querySelector('#nvMenu .nv-mi[data-a="nxt"]');
    if (!b) return;
    var sky = B.classList.contains("qe-sky");
    var w = D.createTreeWalker(b, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var t = n.nodeValue;
      var r = sky ? t.replace(/ตอนนี้:\s*Holo/, "ตอนนี้: Sky") : t.replace(/ตอนนี้:\s*Sky/, "ตอนนี้: Holo");
      if (r !== t) n.nodeValue = r;
    }
  }

  // Core re-renders the menu text after theme/class changes; keep the label in sync.
  var menuObs = null;
  function watchMenu() {
    var m = D.getElementById("nvMenu");
    if (!m || menuObs) return;
    menuObs = new MutationObserver(function () { label(); });
    menuObs.observe(m, { childList: true, subtree: true, characterData: true });
  }

  function apply() {
    var want = flag() && isHolo();
    if (B.classList.contains("qe-sky") !== want) B.classList.toggle("qe-sky", want);
    watchMenu();
    label();
  }

  // Leaving Holo turns Sky off (theme button, menu, search palette, other scripts).
  new MutationObserver(function () {
    if (!isHolo() && flag()) setFlag(false);
    apply();
  }).observe(B, { attributes: true, attributeFilter: ["class"] });

  // Capture phase: runs before core's own menu handler.
  D.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var nxt = t.closest('#nvMenu .nv-mi[data-a="nxt"]');
    if (nxt) {
      if (isHolo() && !flag()) {
        // Holo → Sky: stay on Holo in core, just switch the Sky layer on.
        e.stopImmediatePropagation();
        e.preventDefault();
        setFlag(true);
        apply();
        setTimeout(label, 0);
        setTimeout(label, 120);
        return;
      }
      if (flag()) setFlag(false); // Sky → let core continue to the next theme (Ember)
    } else {
      // "ธีม Holo" chosen in the Ctrl+K search: show plain Holo.
      var item = t.closest('button,[role="option"],li,a');
      if (item && /ธีม\s*Holo/.test(item.textContent || "") && flag()) { setFlag(false); apply(); }
    }
    setTimeout(label, 0);
    setTimeout(label, 120);
  }, true);

  apply();
  D.addEventListener("DOMContentLoaded", apply);
  window.addEventListener("load", apply);
})();
