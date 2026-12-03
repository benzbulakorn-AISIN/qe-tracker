/*! QE Elec. Daily Job Tracker — voice-ai-v188.js (3-Dec-2026)
 *  Voice conversation for the existing QE AI Assistant dialog (replaces voice-ai-v187.js).
 *  v188: fresh login token for Gemini voice (QEAuth.getAccessToken) + one retry after refreshSession on 401.
 *  - Adds ONE button (🎤 พูด) before "ส่ง ➤" in #qeAiOv. Hidden when the browser has no speech recognition.
 *  - Speech → text in #qeAiQuestion (th-TH), then sends with the existing #qeAiRun button.
 *  - Answers to voice questions are read aloud. Typed questions are not read.
 *  - Voice engine (auto):
 *      • browser has a natural Thai voice (Edge: Premwadee / Niwat Online) → browser voice (free)
 *      • otherwise (Chrome) → Gemini TTS via Supabase Edge Function "qe-ai-tts" (logged-in users only)
 *      • Gemini fails → browser voice
 *  - Pressing 🎤 while the AI is speaking stops the voice and listens again. Closing the dialog / Esc stops it.
 *  No changes to AI logic, Supabase data, schema or localStorage keys.
 *  Roll back: point the <script> line in index.html back to voice-ai-v187.js.
 */
(function () {
  'use strict';
  if (window.__qeVoice186 || window.__qeVoice187 || window.__qeVoice188) return;
  window.__qeVoice188 = true;

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var synth = window.speechSynthesis || null;
  var AC = window.AudioContext || window.webkitAudioContext;
  var cloud = window.COUNTERMEASURE_CLOUD_DEFAULTS || {};
  var TTS_URL = String(cloud.supabaseUrl || '').replace(/\/$/, '') + '/functions/v1/qe-ai-tts';
  var MAX_SPOKEN = 1500;          // characters sent to Gemini per answer (cost guard)
  var GEMINI_COOLDOWN = 5 * 60e3; // after a Gemini failure, use the browser voice for 5 minutes

  var rec = null, listening = false, failed = false, finalTxt = '', baseTxt = '';
  var voiceTurn = false, lastAns = 0, lastErr = 0, btn = null;
  var actx = null, curSrc = null, session = 0, aborters = [], geminiDownUntil = 0;

  function $(id) { return document.getElementById(id); }
  function status(t) { var s = $('qeAiStatus'); if (s) s.textContent = t; }
  function note(kind, e) { try { if (window.QE84Error && QE84Error.record) QE84Error.record(kind, e, 'voice-ai-v188'); } catch (_) {} }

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

  /* ---------- text helpers ---------- */
  function clean(t) {
    return String(t || '')
      .replace(/https?:\/\/\S+/g, ' ลิงก์ ')
      .replace(/[*_`#>|~]+/g, ' ')
      .replace(/^\s*[-•·]\s+/gm, '')
      .replace(/[ \t]+/g, ' ')
      .trim();
  }
  // Split into pieces of at most `max` characters, preferring line breaks, then spaces.
  function split(t, max) {
    var out = [];
    t.split(/\n+/).forEach(function (line) {
      line = line.trim(); if (!line) return;
      var cur = '';
      line.split(' ').forEach(function (w) {
        while (w.length > max) { if (cur) { out.push(cur); cur = ''; } out.push(w.slice(0, max)); w = w.slice(max); }
        if ((cur + ' ' + w).length > max) { if (cur) out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
      });
      if (cur) out.push(cur);
    });
    return out;
  }
  // Gemini pieces: a short first piece (fast start), then pieces of ~450 characters.
  function geminiParts(t) {
    var lines = split(t, 450), out = [], cur = '';
    lines.forEach(function (l) {
      var lim = out.length ? 450 : 160;
      if (cur && (cur + '\n' + l).length > lim) { out.push(cur); cur = l; } else cur = cur ? cur + '\n' + l : l;
    });
    if (cur) out.push(cur);
    return out;
  }

  /* ---------- browser voice ---------- */
  var thVoice = null;
  function score(v) { return (/natural|online|neural/i.test(v.name) ? 2 : 0) + (v.localService ? 0 : 1); }
  function pickVoice() {
    if (!synth) return;
    try {
      var vs = synth.getVoices().filter(function (v) { return /^th/i.test(v.lang); });
      vs.sort(function (a, b) { return score(b) - score(a); });
      thVoice = vs[0] || null;
    } catch (e) { note('voice', e); }
  }
  if (synth) { pickVoice(); try { synth.addEventListener('voiceschanged', pickVoice); } catch (_) {} }
  function hasNaturalThai() { if (!thVoice) pickVoice(); return !!(thVoice && /natural|online|neural/i.test(thVoice.name)); }

  function browserSpeak(text, my) {
    if (!synth) { setState('idle'); status('เบราว์เซอร์นี้อ่านออกเสียงไม่ได้'); return; }
    var parts = split(clean(text), 180);
    if (!parts.length) { setState('idle'); return; }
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
        u.onend = function () { if (my === session && btn && btn.dataset.st === 'speak') { setState('idle'); status('พร้อมใช้งาน'); } };
      }
      u.onerror = function (e) { if (e && e.error !== 'canceled' && e.error !== 'interrupted') note('voice', new Error('tts ' + e.error)); };
      synth.speak(u);
    });
  }

  /* ---------- Gemini voice (Edge Function qe-ai-tts) ---------- */
  function unlockAudio() {
    if (!AC) return;
    try { if (!actx) actx = new AC(); if (actx.state === 'suspended') actx.resume(); } catch (e) { note('voice', e); }
  }
  // Fresh login token: getAccessToken() refreshes when it is about to expire.
  function authHeaders(forceRefresh) {
    var key = String(cloud.supabaseKey || '');
    var hdr = function (tok) { return { 'Content-Type': 'application/json', apikey: key, Authorization: 'Bearer ' + (tok || key) }; };
    try {
      if (!(window.QEAuth && QEAuth.enabled && QEAuth.enabled())) return Promise.resolve(hdr(key));
      var p = forceRefresh && QEAuth.refreshSession ? QEAuth.refreshSession().then(function () { return QEAuth.accessToken(); })
        : (QEAuth.getAccessToken ? QEAuth.getAccessToken() : Promise.resolve(QEAuth.accessToken()));
      return Promise.resolve(p).then(hdr, function () { return hdr(QEAuth.accessToken()); });
    } catch (_) { return Promise.resolve(hdr(key)); }
  }
  function fetchAudio(text, my, retried) {
    var ctl = new AbortController();
    aborters.push(ctl);
    var timer = setTimeout(function () { ctl.abort(); }, 45000);
    return authHeaders(!!retried)
      .then(function (h) { return fetch(TTS_URL, { method: 'POST', signal: ctl.signal, headers: h, body: JSON.stringify({ text: text }) }); })
      .then(function (r) {
        if (r.status === 401 && !retried && my === session) { clearTimeout(timer); return fetchAudio(text, my, true); }
        return r.text().then(function (t) {
          var d = {}; try { d = JSON.parse(t); } catch (_) {}
          if (!r.ok || !d.audio) throw new Error(d.error || ('qe-ai-tts HTTP ' + r.status));
          var bin = atob(d.audio), buf = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
          if (my !== session) throw new Error('cancelled');
          return actx.decodeAudioData(buf.buffer);
        });
      })
      .finally(function () { clearTimeout(timer); });
  }
  function play(buffer, my) {
    return new Promise(function (resolve) {
      if (my !== session) return resolve();
      var src = actx.createBufferSource();
      src.buffer = buffer;
      src.connect(actx.destination);
      src.onended = function () { if (curSrc === src) curSrc = null; resolve(); };
      curSrc = src;
      src.start();
    });
  }
  function geminiSpeak(text, my) {
    var t = clean(text);
    if (t.length > MAX_SPOKEN) t = t.slice(0, MAX_SPOKEN).replace(/\s+\S*$/, '') + '\nรายละเอียดเพิ่มเติมดูได้บนหน้าจอครับ';
    var parts = geminiParts(t);
    if (!parts.length) { setState('idle'); return; }
    setState('speak');
    status('กำลังสร้างเสียง Gemini…');
    var i = 0, next = fetchAudio(parts[0], my);
    function step() {
      return next.then(function (buf) {
        if (my !== session) return;
        i++;
        next = i < parts.length ? fetchAudio(parts[i], my) : null;
        if (next) next.catch(function () {}); // handled when awaited
        status('🔊 เสียง Gemini กำลังอ่านคำตอบ… กด 🎤 เพื่อหยุดและถามต่อ');
        return play(buf, my).then(function () {
          if (my !== session) return;
          if (next) return step();
          setState('idle'); status('พร้อมใช้งาน');
        });
      });
    }
    step().catch(function (e) {
      if (my !== session) return;
      note('voice', e);
      geminiDownUntil = Date.now() + GEMINI_COOLDOWN;
      status('เสียง Gemini ใช้ไม่ได้ (' + String(e && e.message || e).slice(0, 80) + ') — ใช้เสียงเบราว์เซอร์แทน');
      var rest = parts.slice(i).join('\n');
      setTimeout(function () { if (my === session) browserSpeak(rest, my); }, 1200);
    });
  }

  function speak(text) {
    var my = ++session;
    try { if (synth) synth.cancel(); } catch (_) {}
    var useGemini = !hasNaturalThai() && AC && actx && TTS_URL.indexOf('http') === 0 && Date.now() > geminiDownUntil;
    if (useGemini) geminiSpeak(text, my); else browserSpeak(text, my);
  }
  function stopSpeak() {
    session++;
    aborters.forEach(function (c) { try { c.abort(); } catch (_) {} });
    aborters = [];
    if (curSrc) { try { curSrc.onended = null; curSrc.stop(); } catch (_) {} curSrc = null; }
    try { if (synth) synth.cancel(); } catch (_) {}
    if (btn && btn.dataset.st === 'speak') setState('idle');
  }

  /* ---------- speech to text ---------- */
  function listen() {
    var ta = $('qeAiQuestion'), run = $('qeAiRun');
    if (!ta || !run) return;
    if (listening) { try { rec.stop(); } catch (_) {} return; }
    stopSpeak();
    unlockAudio(); // user gesture: allow audio playback later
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
      if (ev.error !== 'aborted') {
        status(m || ('ฟังเสียงไม่สำเร็จ (' + ev.error + ')'));
        if (ev.error !== 'not-allowed' && ev.error !== 'no-speech') note('voice', new Error('stt ' + ev.error));
      }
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
    if (!ov || !run || !log || btn || $('qeAiMic')) return;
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
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && (listening || curSrc || (synth && synth.speaking))) stopAll(); });
    window.addEventListener('pagehide', stopAll);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', init);
})();
