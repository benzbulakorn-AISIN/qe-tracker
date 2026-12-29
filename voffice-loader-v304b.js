/* voffice-loader-v304b (from v293): puts the Virtual Office button in the sidebar and loads the 3D files (three.js + voffice) only when the office is
   first opened. The file names and their SRI hashes live in <template id="voScripts"> in index.html, which the browser does not run.
   A link with ?vo=AS-219 opens the office at that line, after the user has signed in.
   v304b: Teams on iPhone drops everything after "#", so new links use ?vo=. Older #vo=AS-219 links still work, and win when both are there.
   v293: caps unauthenticated #vo= polling after 5 minutes and retries once when the tab becomes visible or hash changes.
   v280b: v280 waited for a hidden login page, but the core removes that page, so the link never opened the line. */
(function () {
  'use strict';
  if (window.__qeVOLoader304b || window.__qeVOLoader293 || window.__qeVOLoader280 || window.__qeVOLoader268) return; window.__qeVOLoader304b = window.__qeVOLoader293 = window.__qeVOLoader280 = window.__qeVOLoader268 = true;
  var D = document, W = window, state = '', stub = null, tm = 0, want = '', linkTm = 0, keepTm = 0, linkTries = 0, LINK_MAX_TRIES = 500;

  function ready() { return !!(W.QEVOffice && W.QEVOffice !== stub); }
  function setLabel(txt, busy) {
    var b = D.querySelector('#qe105Sb .vo-sbb'), t = b && b.querySelector('.qe105-tx'); if (!t) return;
    if (t.textContent !== txt) t.textContent = txt;
    if (busy) b.setAttribute('aria-busy', 'true'); else b.removeAttribute('aria-busy');
  }
  function addScript(tpl) {
    return new Promise(function (ok, bad) {
      var s = D.createElement('script');
      s.src = tpl.getAttribute('src'); s.integrity = tpl.getAttribute('integrity'); s.crossOrigin = 'anonymous'; s.async = false;
      s.onload = ok; s.onerror = function () { s.remove(); bad(new Error(s.src)); };
      D.head.appendChild(s);
    });
  }
  function goIn() { var no = want; want = ''; W.QEVOffice.open(no); }
  function openOffice(no) {
    if (typeof no === 'string') want = no;
    if (ready()) { goIn(); return; }
    if (state === 'loading') return;
    var tpl = D.getElementById('voScripts'); if (!tpl || !tpl.content) return;
    state = 'loading'; setLabel('กำลังโหลด 3D…', true);
    var list = Array.prototype.slice.call(tpl.content.querySelectorAll('script'));
    list.reduce(function (p, s) { return p.then(function () { return (W.THREE && /three/.test(s.getAttribute('src'))) ? null : addScript(s); }); }, Promise.resolve()).then(function () {
      state = 'done'; setLabel('Virtual Office', false);
      if (ready()) goIn();
    }).catch(function () {
      state = ''; setLabel('Virtual Office', false);
      var msg = 'โหลด Virtual Office ไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วกดอีกครั้ง';
      if (typeof W.toast === 'function') W.toast(msg); else W.alert(msg);
    });
  }

  function ensureSidebar() {
    var sb = D.getElementById('qe105Sb'); if (!sb) return;
    if (!sb.querySelector('.vo-sbb')) {
      var items = Array.prototype.slice.call(sb.querySelectorAll('.qe105-mid .qe105-it')), hoshin = items.filter(function (x) { return /Hoshin/i.test(x.textContent || ''); })[0];
      var b = D.createElement('button'); b.type = 'button'; b.className = 'qe105-it vo-sbb';
      b.title = 'Virtual Office 3D — Anime-Realism 360° / บุคคลที่ 3 / Personal View + จอ TV แผนทีม & %OEE/%NG';
      b.setAttribute('aria-label', 'Virtual Office');
      b.innerHTML = '<span class="qe105-ic">🏢</span><span class="qe105-tx">Virtual Office</span><span class="qe105-bd" hidden></span>';
      if (hoshin && hoshin.parentNode) hoshin.parentNode.insertBefore(b, hoshin.nextSibling); else { var mid = sb.querySelector('.qe105-mid'); if (mid) mid.appendChild(b); }
      if (state === 'loading') setLabel('กำลังโหลด 3D…', true);
    }
    Array.prototype.forEach.call(sb.querySelectorAll('.qe105-tl'), function (tl) { if (/^คู่มือ/.test((tl.textContent || '').trim()) && !tl.classList.contains('vo258-sb-hide')) tl.classList.add('vo258-sb-hide'); });
    var menu = D.getElementById('nvMenu');
    if (menu && !D.getElementById('vo258HelpMi')) {
      var hm = D.createElement('button'); hm.type = 'button'; hm.id = 'vo258HelpMi'; hm.className = 'nv-mi';
      hm.innerHTML = '<span>❓ คู่มือการใช้งาน<small>คู่มือและความหมายของเมนูทั้งหมด</small></span>';
      hm.addEventListener('click', function () { var h = D.getElementById('nvHelp'); if (h) h.click(); menu.classList.remove('open'); });
      menu.appendChild(hm);
    }
  }
  /* After loading, voffice handles its own button */
  D.addEventListener('click', function (e) {
    if (ready() || !e.target || !e.target.closest || !e.target.closest('.vo-sbb')) return;
    e.preventDefault(); e.stopPropagation(); openOffice();
  }, true);

  /* ---------- links from Teams / LINE ---------- */
  /* The core removes the login page after a sign-in, and never builds it while the last session is still good: the role tells who is in */
  function signedIn() {
    var A = W.QEAuth, a = D.getElementById('qe78Auth');
    if (!D.querySelector('#qe105Sb .vo-sbb') || !A || (A.enabled() && !A.role())) return false;
    return !a || !a.getClientRects().length;
  }
  function linkNo() {
    var re = /[#?&]vo=([A-Za-z0-9-]{2,12})(?:&|$)/, m = re.exec(location.hash || '') || re.exec(location.search || '');
    return m ? m[1].toUpperCase() : '';
  }
  /* the address without the link; other parameters (such as openExternalBrowser from line-guard) stay */
  function cleanUrl() {
    var q = (location.search || '').replace(/^\?/, '').split('&').filter(function (p) { return p && !/^vo=/.test(p); }).join('&');
    return location.pathname + (q ? '?' + q : '');
  }
  function readLink() {
    clearTimeout(linkTm); var no = linkNo(); if (!no) { linkTries = 0; return; }
    if (!signedIn()) {
      if (++linkTries >= LINK_MAX_TRIES) return; /* stop polling after ~5 min until hashchange or tab returns */
      linkTm = setTimeout(readLink, 600); return; /* the address keeps the link while the login page is open */
    }
    linkTries = 0; openOffice(no); clearInterval(keepTm); keepTm = setInterval(watchLink(no), 1000);
  }
  function retryLink() { if (!linkNo()) return; linkTries = 0; readLink(); }
  /* The link stays in the address as long as the card of that line is open: after a new version the page reloads by itself once
     (auto-update), and the same card must open again. Any other card or page: the link is taken away, so a later reload is a normal one. */
  function watchLink(no) {
    var seen = false, n = 0;
    return function () {
      if (linkNo() !== no) { clearInterval(keepTm); return; }
      if (!ready()) { if (state !== 'loading') clearInterval(keepTm); return; } /* could not load: F5 tries the link again */
      var c = D.body.classList.contains('vo-on') && D.querySelector('#viewVOffice .vo-side.open .vo-pnm h4');
      if (c && c.textContent.trim().toUpperCase() === no) { seen = true; return; }
      if (!seen && ++n < 5) return; /* the card opens half a second after the office */
      clearInterval(keepTm); try { history.replaceState(null, '', cleanUrl()); } catch (e) { /* ignore */ }
    };
  }

  function sched() { if (tm || ready()) return; tm = setTimeout(function () { tm = 0; ensureSidebar(); }, 80); }
  function start() { ensureSidebar(); new MutationObserver(sched).observe(D.body, { childList: true, subtree: true }); }
  W.addEventListener('hashchange', retryLink);
  D.addEventListener('visibilitychange', function () { if (!D.hidden && linkTries >= LINK_MAX_TRIES && linkNo()) retryLink(); });
  linkTm = setTimeout(readLink, 900);
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
  stub = W.QEVOffice = { open: openOffice };
})();
