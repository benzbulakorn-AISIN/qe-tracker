/* panel-steady-v251: the "👥 ทำงานร่วมกัน" panel (#cbPanel) is rebuilt by core every 5 s (setInterval → paint → panel.innerHTML = html),
   even when nothing changed. Each rebuild blinks, throws the scroll position back to the top and removes the "ต่างจาก Cloud: …" line
   that sync-guard adds (it comes back ~0.3 s later). This add-on skips a rebuild when core assigns exactly the same HTML as last time;
   a changed HTML is applied as before. Nothing in core is modified; the rule is a property override on that single element.
   Rollback: remove the <script> line from index.html. */
(function () {
  'use strict';
  if (window.__qePanelSteady251) return; window.__qePanelSteady251 = true;
  var D = document, tries = 0, done = false;
  function install(P) {
    var d = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML'); if (!d || !d.set || !d.get) return false;
    var last = null, skipped = 0;
    Object.defineProperty(P, 'innerHTML', {
      configurable: true,
      get: function () { return d.get.call(this); },
      set: function (v) {
        var s = String(v);
        if (s === last && this.firstChild) { skipped++; return; }   /* same HTML as the previous assignment and the panel is not empty → keep the DOM as is */
        last = s; d.set.call(this, s);
      }
    });
    window.__qePanelSteady251api = { skipped: function () { return skipped; } };
    return true;
  }
  function find() {
    if (done) return;
    var P = D.getElementById('cbPanel');
    if (P) { done = install(P); if (done) return; }
    if (++tries < 40) setTimeout(find, 500);
  }
  find();
})();
