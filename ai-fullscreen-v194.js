/*! QE Elec. Daily Job Tracker — ai-fullscreen-v194.js (4-Dec-2026)
 *  Replaces ai-fullscreen-v193.js (v193 notes below still apply). Styles: ui-system-v194.css sections 18–19.
 *  v194 — more reading space once a conversation has started:
 *  - "⚡ ปุ่มลัด" button in the input box opens a menu with the same 7 quick actions (each item calls
 *    .click() on the original #qeAiQuick button, so the AI logic is unchanged). Arrow keys / Esc work.
 *  - The footer note is moved into the bar under the input box (one line) while a conversation is shown,
 *    and moved back under the input box on the empty screen.
 *  - Adds class "qeai-empty" on #qeAiOv .qeai-md while there is no conversation yet (same as v192).
 *  - Welcome text → one short greeting.
 *  - Mode hint line (#qeAiModeHint) is kept for screen readers and copied to the mode switch tooltip.
 *  - Footer note (#qeAiNote) → one short line + "ข้อมูลที่ส่งให้ AI" button that shows the full original
 *    text and the "ยกเลิกการยินยอม" button (same nodes, moved, so their handlers are kept).
 *  No changes to AI logic, data, Edge Functions or localStorage.
 *  Roll back: point the <script> line in index.html back to ai-fullscreen-v193.js.
 */
(function () {
  'use strict';
  if (window.__qeAiFull194) return;
  window.__qeAiFull194 = true;
  window.__qeAiFull193 = true; // keep v193 from running too if both are listed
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

  // v194: quick-action menu
  function closeMenu(focusBtn) {
    var m = $('qeAiQuickMenu'), b = $('qeAiQuickBtn');
    if (m) m.hidden = true;
    if (b) { b.setAttribute('aria-expanded', 'false'); if (focusBtn) b.focus(); }
  }
  function openMenu() {
    var m = $('qeAiQuickMenu'), b = $('qeAiQuickBtn'), src = $('qeAiQuick');
    if (!m || !b || !src) return;
    m.textContent = '';
    [].forEach.call(src.querySelectorAll('button'), function (chip) {
      var it = document.createElement('button');
      it.type = 'button'; it.className = 'qeai-qk-item'; it.setAttribute('role', 'menuitem');
      it.textContent = (chip.textContent || '').trim();
      if (chip.title) it.title = chip.title;
      it.addEventListener('click', function () { closeMenu(false); chip.click(); var q = $('qeAiQuestion'); if (q) q.focus(); });
      m.appendChild(it);
    });
    m.hidden = false;
    b.setAttribute('aria-expanded', 'true');
    var f = m.querySelector('button'); if (f) f.focus();
  }
  function buildMenu() {
    var comp = document.querySelector('#qeAiOv .fx-composer'), run = $('qeAiRun');
    if (!comp || !run || $('qeAiQuickBtn')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'qeAiQuickBtn'; b.className = 'qeai-qk';
    b.setAttribute('aria-haspopup', 'menu'); b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', 'qeAiQuickMenu'); b.title = 'ปุ่มลัด (สรุปงานวันนี้ · Meeting · 5 Why …)';
    b.textContent = '⚡ ปุ่มลัด';
    var m = document.createElement('div');
    m.id = 'qeAiQuickMenu'; m.className = 'qeai-qk-menu'; m.setAttribute('role', 'menu');
    m.setAttribute('aria-label', 'ปุ่มลัด'); m.hidden = true;
    comp.insertBefore(b, run);
    comp.appendChild(m);
    b.addEventListener('click', function (e) { e.stopPropagation(); if (m.hidden) openMenu(); else closeMenu(true); });
    m.addEventListener('keydown', function (e) {
      var items = [].slice.call(m.querySelectorAll('button')), i = items.indexOf(document.activeElement);
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeMenu(true); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
      else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
      else if (e.key === 'Tab') { closeMenu(false); }
    });
    document.addEventListener('click', function (e) { if (!m.hidden && !m.contains(e.target) && e.target !== b) closeMenu(false); });
  }
  // v194: footer note inside the bar (one line) during a conversation; back under the input when empty
  function placeNote(empty) {
    var n = $('qeAiNote'), bar = document.querySelector('#qeAiOv .qeai-bar'), inBox = document.querySelector('#qeAiOv .qeai-in');
    if (!n || !bar || !inBox) return;
    if (empty) { if (n.parentNode !== inBox.parentNode) inBox.parentNode.insertBefore(n, inBox.nextSibling); }
    else if (n.parentNode !== bar) bar.insertBefore(n, bar.firstChild);
  }

  function init() {
    var md = document.querySelector('#qeAiOv .qeai-md'), log = $('qeAiLog');
    if (!md || !log || md.__v194) return;
    md.__v194 = true;
    var update = function () {
      var empty = !log.querySelector('.qeai-m');
      md.classList.toggle('qeai-empty', empty);
      fixWelcome(log);
      placeNote(empty);
      if (empty) closeMenu(false);
    };
    buildMenu();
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
