/* deeplink-v216: links like .../qe-tracker/#who=Earn (buttons on the LINE daily card) open the Tracker filtered to that person.
   Waits until the login screen is gone, then opens the Tracker tab and selects the name in the existing owner filter (#fOwner).
   Only view filters (the app's own controls): no data or core files are touched. The name is remembered for this tab only
   (sessionStorage "ux_who") so it survives the reload after login. As soon as the user touches the filter we stop. */
(function () {
  if (window.__qeDeep216) return; window.__qeDeep216 = true;
  var D = document, KEY = 'ux_who', who = '', applied = 0, started = 0, timer = 0;
  function fromHash() {
    var m = /[#&]who=([^&]+)/.exec(location.hash); if (!m) return '';
    try { return decodeURIComponent(m[1]).slice(0, 30); } catch (e) { return ''; }
  }
  function stop() {
    if (timer) clearInterval(timer); timer = 0; who = '';
    try { sessionStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    if (fromHash() && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
  }
  function loginOpen() { var a = D.getElementById('qe78Auth'); return !!a && getComputedStyle(a).display !== 'none'; }
  function option(sel) {
    var w = who.toLowerCase(), i;
    for (i = 0; i < sel.options.length; i++) if (sel.options[i].value.toLowerCase() === w) return sel.options[i].value;
    return '';
  }
  function toast(t) { try { if (typeof window.toast === 'function') window.toast(t); } catch (e) { /* ignore */ } }
  /* Press the existing "🙈 ซ่อน Done" button so only open work is listed. The app remembers filters like any manual filtering;
     "ล้างทั้งหมด" above the list (and the same button) brings everything back. */
  function hideDone() {
    var b = D.querySelector('#viewTracker .tk-s[data-k="hide"]');
    if (b && b.getAttribute('aria-pressed') !== 'true') b.click();
  }
  function tick() {
    if (Date.now() - started > 600000) return stop();
    if (loginOpen()) return;
    var sel = D.getElementById('fOwner'), tab = D.getElementById('tabT'); if (!sel || !tab) return;
    var v = option(sel);
    if (!v) { if (++applied > 20) { toast('ไม่พบงานของ ' + who + ' ใน Tracker'); stop(); } return; }
    if (!tab.classList.contains('on')) tab.click();
    if (sel.value !== v) { sel.value = v; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); applied = 0; return; }
    /* keep it for a few seconds: data arriving from the cloud can rebuild the filter */
    if (++applied >= 8) {
      toast('แสดงงานค้างของ ' + v); stop();
      hideDone();
      var list = window.innerWidth < 800 && D.querySelector('#viewTracker table'); /* phone: jump past the filter buttons to the list */
      if (list) list.scrollIntoView({ block: 'start' });
    }
  }
  function start(name) {
    who = name; applied = 0; started = Date.now();
    try { sessionStorage.setItem(KEY, name); } catch (e) { /* ignore */ }
    if (!timer) timer = setInterval(tick, 700);
  }
  D.addEventListener('pointerdown', function (e) { if (who && e.target && e.target.id === 'fOwner') stop(); }, true);
  window.addEventListener('hashchange', function () { var n = fromHash(); if (n) start(n); });
  var first = fromHash();
  if (!first) { try { first = sessionStorage.getItem(KEY) || ''; } catch (e) { first = ''; } }
  if (first) start(first);
})();
