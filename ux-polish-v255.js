/* ux-polish-v255: Two focused UX tidy-ups (add-on only, no core or Cloud change).
   1) Hides ONLY the "ยังไม่เคยสำรองข้อมูล / Backup ทั้งหมด" notice banner (.td-sys) on Today
      (real Cloud/sync errors stay visible; Backup remains available in ⋯ and the collaboration panel).
   2) Adds a synced "✨ อนิเมชันทั้งเว็บ" switch inside "🎨 ปรับแต่งหน้าตา" (#lkLook) so users can toggle
      motion from any page (uses the same device-local key `ux_motion` and html.tm-off class).
   Rollback: remove the <script src="ux-polish-v255.js"> line from index.html. */
(function () {
  'use strict';
  if (window.__qeUxPolish255) return;
  window.__qeUxPolish255 = true;

  var D = document, W = window, KEY = 'ux_motion', root = D.documentElement;
  var mq = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function pref() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function motionOn() { return pref() !== 'off' && !(mq && mq.matches); }

  /* 1) Hide only the non-error local backup reminder banner on Today */
  var BK_RE = /ยังไม่เคยสำรอง|ยังไม่ได้สำรอง|Backup\s*ทั้งหมด/i;
  var ERR_RE = /ผิดพลาด|ล้มเหลว|ไม่สำเร็จ|ชนกัน|ออฟไลน์|offline|error|fail/i;
  function tidyBackupBanner() {
    var v = D.getElementById('viewToday');
    if (!v) return;
    var nodes = v.querySelectorAll('.td-sys');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
      var hide = BK_RE.test(txt) && !ERR_RE.test(txt);
      if (el.classList.contains('ux255-hide-bk') !== hide) el.classList.toggle('ux255-hide-bk', hide);
    }
  }

  /* 2) Add "✨ อนิเมชันทั้งเว็บ" switch inside #lkLook ("🎨 ปรับแต่งหน้าตา") */
  function syncLookSwitch() {
    var ov = D.getElementById('lkLook');
    if (!ov) return;
    var form = ov.querySelector('form.lk-bd');
    if (!form) return;
    var wrap = form.querySelector('.ux255-msw');
    var forced = !!(mq && mq.matches);
    var on = pref() !== 'off' && !forced;
    if (!wrap) {
      wrap = D.createElement('label');
      wrap.className = 'lk-sw ux255-msw';
      wrap.innerHTML =
        '<input type="checkbox" name="ux255_motion">' +
        '<span class="lk-tg" aria-hidden="true"></span>' +
        '<span class="lk-swt">✨ อนิเมชันทั้งเว็บ (60fps + แสงตามเมาส์)<small></small></span>';
      var inp = wrap.querySelector('input');
      inp.addEventListener('change', function () {
        if (mq && mq.matches) return;
        var nextOn = !!inp.checked;
        try { localStorage.setItem(KEY, nextOn ? 'on' : 'off'); } catch (e) { /* ignore */ }
        root.classList.toggle('tm-off', !nextOn);
        /* Keep Today's button in sync immediately if mounted */
        var swBtn = D.querySelector('#viewToday .tm-sw');
        if (swBtn) {
          var lbl = nextOn ? '✨ อนิเมชัน: เปิด' : '✨ อนิเมชัน: ปิด';
          if (swBtn.textContent !== lbl) swBtn.textContent = lbl;
          swBtn.setAttribute('aria-pressed', String(nextOn));
          swBtn.classList.toggle('tm-sw-on', nextOn);
        }
        syncLookSwitch();
      });
      form.appendChild(wrap);
    }
    var cb = wrap.querySelector('input');
    var sm = wrap.querySelector('small');
    if (cb) {
      if (cb.checked !== on) cb.checked = on;
      if (cb.disabled !== forced) cb.disabled = forced;
    }
    var help = forced ? 'เครื่องนี้เปิดโหมด "ลดการเคลื่อนไหว" ไว้' : 'ใช้ค่าเดียวกับปุ่ม ✨ อนิเมชัน หน้า "วันนี้" (จำไว้เฉพาะเครื่องนี้)';
    if (sm && sm.textContent !== help) sm.textContent = help;
  }

  var tm = 0;
  function run() { tidyBackupBanner(); syncLookSwitch(); }
  function sched() { if (tm) return; tm = setTimeout(function () { tm = 0; try { run(); } catch (e) { /* ignore */ } }, 120); }
  function start() {
    new MutationObserver(sched).observe(D.body, { childList: true, subtree: true });
    run();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
