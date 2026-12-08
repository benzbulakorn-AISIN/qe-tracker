/* quiet-dom-v217 (performance, stage 1): ignore DOM writes that would not change anything.
   Several modules re-apply the same values over and over (core's role UI rewrites every button, the sidebar, tab ARIA, tracker row
   classes). In the browser even "remove a class that is not there" or "set the same title again" counts as a change, wakes the ~90
   MutationObservers in this app, and they write again: thousands of changes per second while nothing happens.
   Here a write is skipped ONLY when the element already has exactly that value, so what you see is identical.
   Loaded first. No data / storage / network changes. Remove this one <script> line to switch it off. */
(function () {
  if (window.__qeQuiet217) return; window.__qeQuiet217 = true;
  var T = window.DOMTokenList && DOMTokenList.prototype, E = Element.prototype, H = HTMLElement.prototype;
  if (!T) return;
  var add = T.add, remove = T.remove, toggle = T.toggle, setAttr = E.setAttribute;
  T.add = function () {
    for (var i = 0; i < arguments.length; i++) if (!this.contains(arguments[i])) return add.apply(this, arguments);
  };
  T.remove = function () {
    for (var i = 0; i < arguments.length; i++) if (this.contains(arguments[i])) return remove.apply(this, arguments);
  };
  T.toggle = function (token, force) {
    if (arguments.length > 1 && force !== undefined && this.contains(token) === !!force) return !!force;
    return toggle.apply(this, arguments);
  };
  E.setAttribute = function (name, value) {
    if (this.getAttribute(name) === String(value)) return;
    return setAttr.apply(this, arguments);
  };
  function guard(proto, prop, same) {
    var d = Object.getOwnPropertyDescriptor(proto, prop); if (!d || !d.set || !d.configurable) return;
    Object.defineProperty(proto, prop, {
      configurable: true, enumerable: d.enumerable, get: d.get,
      set: function (v) { if (same(this, v)) return; d.set.call(this, v); }
    });
  }
  guard(H, 'title', function (el, v) { return el.getAttribute('title') === String(v); });
  guard(H, 'hidden', function (el, v) { return v ? el.getAttribute('hidden') === '' : !el.hasAttribute('hidden'); });
  guard(E, 'className', function (el, v) { return el.getAttribute('class') === String(v); });
})();
