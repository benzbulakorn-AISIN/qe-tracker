/*! QE Elec. Daily Job Tracker — voice-ai-v186.js (3-Dec-2026)
 *  Voice conversation for the existing QE AI Assistant dialog.
 *  - Adds ONE button (🎤 พูด) before "ส่ง ➤" in #qeAiOv. Hidden when the browser has no speech recognition.
 *  - Speech → text in #qeAiQuestion (th-TH), then sends with the existing #qeAiRun button.
 *  - Answers to voice questions are read aloud (speechSynthesis). Typed questions are not read.
 *  - Pressing 🎤 while the AI is speaking stops the voice and listens again. Closing the dialog / Esc stops it.
 *  No changes to AI logic, Edge Functions, Supabase, data or localStorage.
 *  Roll back: remove the <script> line for this file in index.html.
 */
(function () {
  'use strict';
  if (window.__qeVoice186) return;
  window.__qeVoice186 = true;

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var synth = window.speechSynthesis || null;
  var rec = null, listening = false, failed = false, finalTxt = '', baseTxt = '';
  var voiceTurn = false, lastAns = 0, lastErr = 0, btn = null;

  function $(id) { return document.getElementById(id); }
  function status(t) { var s = $('qeAiStatus'); if (s) s.textContent = t; }
  function note(kind, e) { try { if (window.QE84Error && QE84Error.record) QE84Error.record(kind, e, 'voice-ai-v186'); } catch (_) {} }

  function answers() { return document.querySelectorAll('#qeAiLog .qeai-m.a:not(.err):not(.load)'); }
  function errors() { return document.querySelectorAll('#qeAiLog .qeai-m.a.err').length; }

  function setState(st) {
    if (!btn) return;
    btn.dataset.st = st;
    if (st === 'listen') {
      btn.textContent = '⏹ หยุด';
      btn.setAttribute('aria-pressed', 'true');
      btn.title = 'หยุดฟัง แล้วส่งคำถามที่พูดไป';
      btn.setAttribute('aria-label', 'หยุดฟัง');
    } else {
      btn.textContent = '🎤 พูด';
      btn.setAttribute('aria-pressed', 'false');
      btn.title = st === 'speak' ? 'หยุดเสียงอ่าน แล้วถามใหม่ด้วยเสียง' : 'ถามด้วยเสียง — พูดภาษาไทยแล้วระบบส่งให้อัตโนมัติ และอ่านคำตอบให้ฟัง';
      btn.setAttribute('aria-label', st === 'speak' ? 'หยุดเสียงอ่านและถามใหม่' : 'ถามด้วยเสียง');
    }
  }

  /* ---------- text to speech ---------- */
  var thVoice = null;
  function pickVoice() {
    if (!synth) return;
    try {
      var vs = synth.getVoices().filter(function (v) { return /^th/i.test(v.lang); });
      vs.sort(function (a, b) { return score(b) - score(a); });
      thVoice = vs[0] || null;
    } catch (e) { note('voice', e); }
  }
  function score(v) { return (/natural|online|neural/i.test(v.name) ? 2 : 0) + (v.localService ? 0 : 1); }
  if (synth) { pickVoice(); try { synth.addEventListener('voiceschanged', pickVoice); } catch (_) {} }

  function clean(t) {
    return String(t || '')
      .replace(/https?:\/\/\S+/g, ' ลิงก์ ')
      .replace(/[*_`#>|~]+/g, ' ')
      .replace(/^\s*[-•·]\s+/gm, '')
      .replace(/📋 คัดลอก/g, '')
      .replace(/[ \t]+/g, ' ')
      .trim();
  }
  function chunks(t) {
    var out = [];
    t.split(/\n+/).forEach(function (line) {
      line = line.trim(); if (!line) return;
      var cur = '';
      line.split(' ').forEach(function (w) {
        while (w.length > 180) { if (cur) { out.push(cur); cur = ''; } out.push(w.slice(0, 180)); w = w.slice(180); }
        if ((cur + ' ' + w).length > 180) { if (cur) out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
      });
      if (cur) out.push(cur);
    });
    return out;
  }
  function stopSpeak() { try { if (synth) synth.cancel(); } catch (_) {} if (btn && btn.dataset.st === 'speak') setState('idle'); }
  function speak(text) {
    if (!synth) { status('เบราว์เซอร์นี้อ่านออกเสียงไม่ได้'); return; }
    var parts = chunks(clean(text));
    if (!parts.length) return;
    try { synth.cancel(); } catch (_) {}
    if (!thVoice) pickVoice();
    setState('speak');
    status(thVoice ? 'กำลังอ่านคำตอบ… กด 🎤 เพื่อหยุดและถามต่อ' : 'กำลังอ่านคำตอบ (เครื่องนี้อาจไม่มีเสียงภาษาไทย)');
    parts.forEach(function (p, i) {
      var u = new SpeechSynthesisUtterance(p);
      u.lang = 'th-TH';
      if (thVoice) u.voice = thVoice;
      u.rate = 1.05;
      if (i === parts.length - 1) {
        u.onend = function () { if (btn && btn.dataset.st === 'speak') { setState('idle'); status('พร้อมใช้งาน'); } };
      }
      u.onerror = function (e) { if (e && e.error !== 'canceled' && e.error !== 'interrupted') note('voice', new Error('tts ' + e.error)); };
      synth.speak(u);
    });
  }

  /* ---------- speech to text ---------- */
  function listen() {
    var ta = $('qeAiQuestion'), run = $('qeAiRun');
    if (!ta || !run) return;
    if (listening) { try { rec.stop(); } catch (_) {} return; }
    stopSpeak();
    failed = false; finalTxt = ''; baseTxt = ta.value.trim();
    rec = new SR();
    rec.lang = 'th-TH';
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onresult = function (ev) {
      var interim = '';
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        var r = ev.results[i];
        if (r.isFinal) finalTxt += r[0].transcript; else interim += r[0].transcript;
      }
      ta.value = ((baseTxt ? baseTxt + ' ' : '') + finalTxt + interim).slice(0, 4000);
    };
    rec.onerror = function (ev) {
      failed = true;
      var m = {
        'not-allowed': 'ใช้ไมโครโฟนไม่ได้ — อนุญาตไมค์ที่ไอคอน 🔒 ข้างช่อง URL',
        'service-not-allowed': 'ใช้ไมโครโฟนไม่ได้ — อนุญาตไมค์ที่ไอคอน 🔒 ข้างช่อง URL',
        'audio-capture': 'ไม่พบไมโครโฟนในเครื่องนี้',
        'no-speech': 'ไม่ได้ยินเสียง — กด 🎤 แล้วพูดอีกครั้ง',
        'network': 'แปลงเสียงไม่ได้ — ต้องเชื่อมต่ออินเทอร์เน็ต',
        'language-not-supported': 'เบราว์เซอร์นี้ไม่รองรับการฟังภาษาไทย'
      }[ev.error];
      if (ev.error !== 'aborted') { status(m || ('ฟังเสียงไม่สำเร็จ (' + ev.error + ')')); note('voice', new Error('stt ' + ev.error)); }
    };
    rec.onend = function () {
      listening = false;
      setState('idle');
      var said = finalTxt.trim();
      if (failed) return;
      if (!said) { status('ไม่ได้ยินเสียง — กด 🎤 แล้วพูดอีกครั้ง'); return; }
      ta.value = ((baseTxt ? baseTxt + ' ' : '') + said).slice(0, 4000);
      if (run.disabled) { status('รอ AI ตอบคำถามก่อนหน้า แล้วกด ส่ง ➤'); return; }
      voiceTurn = true;
      lastAns = answers().length;
      lastErr = errors();
      run.click();
    };
    try {
      rec.start();
      listening = true;
      setState('listen');
      status('กำลังฟัง… พูดได้เลย (หยุดพูดแล้วระบบจะส่งให้)');
    } catch (e) { note('voice', e); status('เริ่มฟังเสียงไม่ได้ — ลองกดอีกครั้ง'); }
  }

  /* ---------- wiring ---------- */
  function onLogChange() {
    if (!voiceTurn) return;
    if (document.querySelector('#qeAiLog .qeai-m.a.load')) return;
    var a = answers();
    if (a.length > lastAns) {
      voiceTurn = false;
      var b = a[a.length - 1].querySelector('.qeai-b');
      if (b) speak(b.textContent);
    } else if (errors() > lastErr) {
      voiceTurn = false;
    }
  }

  function stopAll() {
    voiceTurn = false;
    if (listening && rec) { try { rec.abort(); } catch (_) {} }
    stopSpeak();
  }

  function init() {
    var ov = $('qeAiOv'), run = $('qeAiRun'), log = $('qeAiLog');
    if (!ov || !run || !log || btn) return;
    if (!SR) return; // Firefox etc.: no button
    btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'qeAiMic';
    btn.className = 'qeai-copy qeai-mic';
    setState('idle');
    run.parentNode.insertBefore(btn, run);
    btn.addEventListener('click', listen);

    // A question sent by typing / quick chips is not a voice turn.
    run.addEventListener('click', function (e) { if (e.isTrusted) voiceTurn = false; });
    var q = $('qeAiQuick'); if (q) q.addEventListener('click', function (e) { if (e.isTrusted) voiceTurn = false; });
    var ta = $('qeAiQuestion');
    if (ta) ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) voiceTurn = false; });

    new MutationObserver(onLogChange).observe(log, { childList: true, subtree: true });
    new MutationObserver(function () { if (!ov.classList.contains('on')) stopAll(); })
      .observe(ov, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && (listening || (synth && synth.speaking))) stopAll(); });
    window.addEventListener('pagehide', stopAll);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', init);
})();
