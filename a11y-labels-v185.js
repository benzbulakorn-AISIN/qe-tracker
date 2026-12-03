/*! QE Elec. Daily Job Tracker — a11y-labels-v185.js
 *  Gives accessible names (aria-label) to form controls that have no visible label,
 *  so screen readers announce them (WCAG 2.2 · 4.1.2 Name, Role, Value).
 *  Only adds aria-label when none exists. No data, IDs, handlers or layout are changed.
 *  Rollback: remove this <script> line from index.html.
 */
(function () {
  "use strict";
  if (window.__qeA11y185) return;
  window.__qeA11y185 = true;
  var LABELS = {
    mgDate: "วันที่ประชุม",
    mgJson: "นำเข้าไฟล์ JSON ของประชุม",
    plDate: "วันที่ของแผนงานประจำวัน"
  };
  function apply() {
    for (var id in LABELS) {
      if (!Object.prototype.hasOwnProperty.call(LABELS, id)) continue;
      var el = document.getElementById(id);
      if (el && !el.getAttribute("aria-label") && !el.getAttribute("aria-labelledby")) {
        el.setAttribute("aria-label", LABELS[id]);
      }
    }
  }
  var t = 0;
  function later() { if (t) return; t = setTimeout(function () { t = 0; apply(); }, 300); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
  window.addEventListener("load", apply);
  try { new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
})();
