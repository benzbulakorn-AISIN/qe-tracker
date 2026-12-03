/*! QE Elec. Daily Job Tracker — ai-fullscreen-v193.js (3-Dec-2026)
 *  Replaces ai-fullscreen-v192.js. Simple / clean QE AI screen (styles in ui-system-v193.css section 18).
 *  - Adds class "qeai-empty" on #qeAiOv .qeai-md while there is no conversation yet (same as v192).
 *  - Welcome text → one short greeting.
 *  - Mode hint line (#qeAiModeHint) is kept for screen readers and copied to the mode switch tooltip.
 *  - Footer note (#qeAiNote) → one short line + "ข้อมูลที่ส่งให้ AI" button that shows the full original
 *    text and the "ยกเลิกการยินยอม" button (same nodes, moved, so their handlers are kept).
 *  No changes to AI logic, data, Edge Functions or localStorage.
 *  Roll back: point the <script> line in index.html back to ai-fullscreen-v192.js.
 */
(function () {
  'use strict';
  if (window.__qeAiFull193) return;
  window.__qeAiFull193 = true;
  window.__qeAiFull192 = true; // keep v192 from running too if both are listed

  function $(id) { return document.getElementById(id); }

  function fixWelcome(log) {
    var w = log.querySelector('.qeai-welcome');
    if (!w || w.dataset.v193 === '1') return;
    w.dataset.v193 = '1';
    w.textContent = '';
    var h = document.createElement('p'); h.className = 'qeai-hello'; h.textContent = 'มีอะไรให้ช่วยครับ?';
    var s = document.createElement('p'); s.className = 'qeai-hello-sub';
    s.textContent = 'ถามเรื่องงานใน Tracker ได้เลย หรือสลับเป็น General เพื่อถามทั่วไป';
    w.appendChild(h); w.appendChild(s);
  }

  function fixNote() {
    var n = $('qeAiNote');
    if (!n) return;
    var kids = n.children;
    if (kids.length === 2 && kids[0].classList.contains('qeai-note-short') && kids[1].classList.contains('qeai-note-long')) return;
    var oldLong = n.querySelector('.qeai-note-long'), oldShort = n.querySelector('.qeai-note-short');
    if (oldShort) oldShort.remove();
    var long = document.createElement('div');
    long.className = 'qeai-note-long'; long.id = 'qeAiNoteLong'; long.hidden = true;
    if (oldLong) { while (oldLong.firstChild) long.appendChild(oldLong.firstChild); oldLong.remove(); }
    while (n.firstChild) long.appendChild(n.firstChild);
    var short = document.createElement('div'); short.className = 'qeai-note-short';
    short.appendChild(document.createTextNode('AI อาจตอบผิดได้ โปรดตรวจสอบก่อนใช้ · '));
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'qeai-note-more';
    b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'qeAiNoteLong');
    b.textContent = 'ข้อมูลที่ส่งให้ AI';
    b.addEventListener('click', function () {
      var open = long.hidden;
      long.hidden = !open;
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    short.appendChild(b);
    n.appendChild(short); n.appendChild(long);
  }

  function fixModeHint() {
    var hint = $('qeAiModeHint'), box = hint && hint.parentNode;
    if (!hint || !box) return;
    var copy = function () { box.title = (hint.textContent || '').trim(); };
    copy();
    if (!hint.__v193) { hint.__v193 = true; new MutationObserver(copy).observe(hint, { childList: true, characterData: true, subtree: true }); }
  }

  function init() {
    var md = document.querySelector('#qeAiOv .qeai-md'), log = $('qeAiLog');
    if (!md || !log || md.__v193) return;
    md.__v193 = true;
    var update = function () {
      md.classList.toggle('qeai-empty', !log.querySelector('.qeai-m'));
      fixWelcome(log);
    };
    update();
    new MutationObserver(update).observe(log, { childList: true });
    fixNote();
    var note = $('qeAiNote');
    if (note) new MutationObserver(fixNote).observe(note, { childList: true });
    fixModeHint();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', init);
})();
