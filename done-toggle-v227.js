/* done-toggle-v227: one "hide Done" switch instead of two (all screens).
   - The "🙈 ซ่อน Done" chip is hidden by ui-system-v227.css (it stays in the page, so #who= links can still press it).
   - In "⚙ ตัวเลือกเพิ่มเติม" the old "ซ่อน Done เก่า >7 วัน" box is replaced by "ซ่อนงานที่ Done ทั้งหมด",
     which presses the same switch as the chip (Status filter = In Progress). The old >7-day rule is turned off.
   View/filter only: no job data is changed. */
(function () {
  if (window.__qeDone227) return; window.__qeDone227 = true;
  var D = document, timer = 0;
  function chip() { return D.querySelector('#viewTracker .tk-s[data-k="hide"]'); }
  function apply() {
    timer = 0;
    var old = D.getElementById('uxHide'); if (!old) return;
    /* turn the old ">7 days" rule off (the app saves this choice in its own settings) */
    if (old.checked) { old.checked = false; old.dispatchEvent(new Event('change', { bubbles: true })); }
    var bar = D.getElementById('uxBar'); if (!bar || !bar.parentNode) return;
    var box = D.getElementById('qe227Hide'), lab;
    if (!box) {
      lab = D.createElement('label'); lab.className = 'qe227-hide';
      lab.title = 'ซ่อนงานที่ Done ทั้งหมด (เหลือเฉพาะ In Progress) — ปุ่ม ✅ เสร็จแล้ว ใช้ดูงานที่ Done';
      box = D.createElement('input'); box.type = 'checkbox'; box.id = 'qe227Hide';
      var t = D.createElement('span'); t.className = 'qe227-t';
      lab.appendChild(box); lab.appendChild(t);
      bar.parentNode.insertBefore(lab, bar.nextSibling);
    }
    var c = chip(), on = !!c && c.getAttribute('aria-pressed') === 'true';
    var n = c && c.querySelector('b') ? c.querySelector('b').textContent.trim() : '';
    var text = ' ซ่อนงานที่ Done ทั้งหมด' + (n ? ' (' + n + ')' : '');
    if (box.checked !== on) box.checked = on;
    var span = box.nextSibling;
    if (span && span.textContent !== text) span.textContent = text;
  }
  function sched() { if (!timer) timer = setTimeout(apply, 30); }
  D.addEventListener('change', function (e) {
    if (!e.target || e.target.id !== 'qe227Hide') return;
    var c = chip(), on = !!c && c.getAttribute('aria-pressed') === 'true';
    if (c && on !== e.target.checked) c.click();
    setTimeout(apply, 60);
  });
  function start() {
    new MutationObserver(sched).observe(D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
    sched();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
