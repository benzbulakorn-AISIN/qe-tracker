/* line-guard-v230: open the app in the phone's main browser, never inside the LINE app.
   LINE's in-app browser keeps its own separate copy of the data. It is opened rarely, so its copy is always old,
   and every visit ended in "ยังไม่บันทึก / ชนกัน". LINE opens a link in Safari / Chrome when the address has
   ?openExternalBrowser=1, so we reload once with that added (the #who=... part is kept).
   Loaded first in index.html (before the app reads any data). */
(function () {
  try {
    var ua = navigator.userAgent || '';
    if (!/\bLine\//i.test(ua)) return;                      /* only the LINE in-app browser */
    var url = new URL(location.href);
    if (url.searchParams.get('openExternalBrowser') === '1') { window.__qeInLine = true; return; } /* already tried: do not loop */
    url.searchParams.set('openExternalBrowser', '1');
    location.replace(url.toString());
  } catch (e) { /* old browser: stay */ }
})();
