/*! QE Elec. Daily Job Tracker — ai-fix-v198.js (4-Dec-2026)
 *  1) QE AI "📅 วิเคราะห์ Meeting": the core asks the Meeting page for its day analysis with only a date
 *     (window.__MTG.analyze(date)), but analyze() expects (meetings of the day, date). It threw
 *     "t.forEach is not a function", so the AI never got the per-person meeting load / overlaps / leave.
 *     This wraps analyze(): when the first argument is a date text, it passes that day's meetings first.
 *  2) AI error for read-only accounts (Guest, P'Pik, P'Jay): the hint under the error said
 *     "ตรวจว่า Edge Function … ถูก Deploy" — replaced with the real reason.
 *  No change to core-v125.min.js, meeting data, storage keys or the AI request.
 *  Roll back: remove the <script> line of this file in index.html.
 */
(function () {
  'use strict';
  if (window.__qeAiFix198) return;
  window.__qeAiFix198 = true;

  /* 1) meeting analysis */
  function patchMtg() {
    var M = window.__MTG;
    if (!M || typeof M.analyze !== 'function' || M.analyze.__v198) return !!(M && M.analyze && M.analyze.__v198);
    var orig = M.analyze;
    var fixed = function (a, b) {
      if (typeof a === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(a)) {
        var day = [];
        try { day = typeof M.getDay === 'function' ? (M.getDay(a) || []) : []; } catch (_) { day = []; }
        return orig.call(this, Array.isArray(day) ? day : [], a);
      }
      return orig.apply(this, arguments);
    };
    fixed.__v198 = true;
    M.analyze = fixed;
    return true;
  }
  if (!patchMtg()) {
    var tries = 0, t = setInterval(function () { if (patchMtg() || ++tries > 60) clearInterval(t); }, 500);
  }

  /* 2) clearer hint for read-only accounts */
  var RO = /ดูอย่างเดียว|เฉพาะสมาชิกทีม|Guest ใช้ไม่ได้/;
  function fixHints() {
    var log = document.getElementById('qeAiLog'); if (!log) return;
    var errs = log.querySelectorAll('.qeai-m.err .qeai-b');
    for (var i = 0; i < errs.length; i++) {
      var b = errs[i], h = b.querySelector('.qeai-hint');
      if (!h || h.dataset.v198) continue;
      if (!RO.test(b.textContent || '')) continue;
      h.textContent = 'บัญชีดูอย่างเดียว (Guest / หัวหน้า) ใช้ AI ไม่ได้ — ต้องเข้าสู่ระบบด้วยบัญชีทีม QE';
      h.dataset.v198 = '1';
    }
  }
  function watch() {
    var log = document.getElementById('qeAiLog');
    if (!log || log.__v198) return !!log;
    log.__v198 = true;
    new MutationObserver(fixHints).observe(log, { childList: true, subtree: true });
    fixHints();
    return true;
  }
  if (!watch()) {
    var n = 0, w = setInterval(function () { if (watch() || ++n > 60) clearInterval(w); }, 500);
  }
})();
