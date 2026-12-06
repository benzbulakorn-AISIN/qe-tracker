/* report-a11y-v208: executive report dialog (#xrMod, executive-report-v98).
   1) tabs: ids + aria-controls / aria-labelledby, roving tabindex, ArrowLeft/Right/Home/End
   2) "send now" confirm also shows the reporting period and slide count
   (fix for weekday checkboxes shown for non-weekly schedules is in ui-system-v208.css)
   Sending, schedules and stored data are unchanged; executive-report-v98.min.js untouched. */
(function () {
  if (window.__qeReport208) return; window.__qeReport208 = true;
  var D = document;
  function tabs(m) { return [].slice.call(m.querySelectorAll('.xr-tabs [role="tab"][data-xrt]')); }
  function syncTabs(m) {
    tabs(m).forEach(function (t) {
      var k = t.getAttribute('data-xrt'), p = m.querySelector('[data-xrp="' + k + '"][role="tabpanel"]');
      if (!t.id) t.id = 'xrTab-' + k;
      if (p) { if (!p.id) p.id = 'xrPanel-' + k; t.setAttribute('aria-controls', p.id); p.setAttribute('aria-labelledby', t.id); }
      var sel = t.getAttribute('aria-selected') === 'true';
      t.setAttribute('tabindex', sel ? '0' : '-1');
    });
  }
  function setup(m) {
    if (m.__qe208) return; m.__qe208 = true;
    syncTabs(m);
    new MutationObserver(function () { syncTabs(m); }).observe(m, { subtree: true, attributes: true, attributeFilter: ['aria-selected'], childList: true });
    m.addEventListener('keydown', function (e) {
      var t = e.target; if (!t || !t.matches || !t.matches('.xr-tabs [role="tab"]')) return;
      var list = tabs(m), i = list.indexOf(t), j = -1;
      if (e.key === 'ArrowRight') j = (i + 1) % list.length;
      else if (e.key === 'ArrowLeft') j = (i - 1 + list.length) % list.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = list.length - 1;
      if (j < 0 || j === i) return;
      e.preventDefault(); list[j].click(); list[j].focus();
    });
  }
  /* confirm: add period + slide count to the existing "send now" question only */
  var nativeConfirm = window.confirm;
  window.confirm = function (msg) {
    try {
      if (typeof msg === 'string' && msg.indexOf('ส่งรายงานผู้บริหารตอนนี้?') === 0) {
        var per = D.getElementById('xrPer'), cnt = D.getElementById('xrCount'), extra = [];
        var pv = per && String(per.value || '').trim();
        extra.push('📅 ช่วงรายงาน: ' + (pv || '(ไม่ได้ระบุ)'));
        var mt = cnt && /(\d+)\s*สไลด์/.exec(cnt.textContent || '');
        if (mt) extra.push('📊 ' + mt[1] + ' สไลด์');
        msg = msg + '\n\n' + extra.join('\n');
      }
    } catch (_) {}
    return nativeConfirm.call(window, msg);
  };
  function start() {
    var m = D.getElementById('xrMod'); if (m) setup(m);
    new MutationObserver(function () { var x = D.getElementById('xrMod'); if (x) setup(x); }).observe(D.body, { childList: true });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
