/*! QE Elec. Daily Job Tracker — chat-attach-v190.js (3-Dec-2026)
 *  v190: fix — the chat jumped up to a picture while reading. The chat list is rebuilt every few seconds;
 *        pictures are now added in a fixed-size box and the reading position (or bottom) is restored.
 *  Pictures & files in the QE Line Chat panel (#qeChatPanel), room "ทีมทั้งหมด" (qe-team) only.
 *  - ONE new button (📎) next to "ส่ง". Also paste a picture (Ctrl+V) or drop a file on the panel.
 *  - 1 file per message. Pictures → resized in the browser (max 1600 px JPEG). Other files ≤ 8 MB.
 *  - Sent through Edge Function "line-send-message" v2 (stores the file in Storage bucket "chat-files",
 *    pushes it to the LINE group). Messages from LINE with pictures/files (line-webhook v2) are shown too.
 *  - Shows pictures/links under the message bubble. core-v125.min.js is not modified.
 *  - Needs the 5 attachment_* columns (v189 SQL). If they are missing, the chat keeps working without attachments.
 *  - One-time notice per browser: localStorage "ux_chat_attach_consent_v1" (local only, not synced).
 *  Roll back: point the <script> line in index.html back to chat-attach-v189.js.
 */
(function () {
  'use strict';
  if (window.__qeChatAttach189 || window.__qeChatAttach190) return;
  window.__qeChatAttach190 = true;

  var CONSENT = 'ux_chat_attach_consent_v1';
  var ROOM = 'qe-team';
  var CORE_SELECT = 'select=id,room_key,sender_name,message,created_at';
  var EXTRA = ',attachment_url,attachment_type,attachment_name,attachment_size';
  var MAX_FILE = 8 * 1024 * 1024, IMG_SIDE = 1600;
  var cloud = window.COUNTERMEASURE_CLOUD_DEFAULTS || {};
  var BASE = String(cloud.supabaseUrl || '').replace(/\/$/, '');
  var PUBLIC_PREFIX = BASE + '/storage/v1/object/public/chat-files/';
  var EXT_MIME = {
    pdf: 'application/pdf', txt: 'text/plain', csv: 'text/csv',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    xls: 'application/vnd.ms-excel', doc: 'application/msword', ppt: 'application/vnd.ms-powerpoint', zip: 'application/zip'
  };

  var atts = {};            // message id → {url, type, name, size}
  var columnsOk = true;     // false when the v189 SQL has not been run yet
  var pending = null;       // {name, mime, data, size, thumb, busy, err}
  var btn = null, chip = null, input = null;

  function $(id) { return document.getElementById(id); }
  function status(t) { var s = $('qeChatStatus'); if (s) s.textContent = t; }
  function note(e) { try { if (window.QE84Error && QE84Error.record) QE84Error.record('chat-attach', e, 'chat-attach-v190'); } catch (_) {} }
  function kb(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  function ext(name) { var m = /\.([a-z0-9]+)$/i.exec(name || ''); return m ? m[1].toLowerCase() : ''; }
  function currentRoom() { var r = document.querySelector('#qeChatRooms .qec-room.on'); return r ? r.dataset.r : ''; }
  function safeUrl(u) { u = String(u || ''); return (u.indexOf(PUBLIC_PREFIX) === 0 || /^https:\/\//.test(u)) ? u : ''; }

  /* ---------------- fetch wrapper: read attachment columns + send attachment ---------------- */
  var origFetch = window.fetch;
  window.fetch = function (url, opts) {
    var u = typeof url === 'string' ? url : (url && url.url) || '';
    var self = this, args = arguments;
    try {
      // 1) chat list query of the LINE panel → also read attachment columns
      if (columnsOk && u.indexOf('/rest/v1/chat_messages?') >= 0 && u.indexOf(CORE_SELECT + '&') >= 0 && (!opts || !opts.method || opts.method === 'GET')) {
        var u2 = u.replace(CORE_SELECT + '&', CORE_SELECT + EXTRA + '&');
        return origFetch.call(self, u2, opts).then(function (r) {
          if (r.status === 400) { // columns not there yet → original query
            columnsOk = false; syncState();
            return origFetch.apply(self, args);
          }
          if (r.ok) {
            r.clone().json().then(function (rows) {
              (Array.isArray(rows) ? rows : []).forEach(function (row) {
                if (row && row.attachment_url) atts[+row.id] = { url: row.attachment_url, type: row.attachment_type || '', name: row.attachment_name || 'file', size: +row.attachment_size || 0 };
              });
              decorate();
            }).catch(note);
          }
          return r;
        });
      }
      // 2) send to LINE with a pending attachment
      if (pending && !pending.busy && !pending.err && u.indexOf('/functions/v1/line-send-message') >= 0 && opts && typeof opts.body === 'string') {
        var body = JSON.parse(opts.body);
        body.attachment = { name: pending.name, mime: pending.mime, data: pending.data };
        var sent = pending;
        status('กำลังส่งไฟล์ ' + sent.name + ' เข้า LINE…');
        return origFetch.call(self, url, Object.assign({}, opts, { body: JSON.stringify(body) })).then(function (r) {
          if (r.ok && pending === sent) { pending = null; renderChip(); }
          return r;
        });
      }
    } catch (e) { note(e); }
    return origFetch.apply(self, args);
  };

  /* ---------------- show attachments under bubbles ---------------- */
  // The core rebuilds the whole list on every poll and restores scrollTop before our pictures are added
  // (the shorter list clamps it). Remember where the reader was and put them back after adding.
  var lastTop = 0, lastBottom = true, lastRoom = '';
  function trackScroll() {
    var box = $('qeChatMessages'); if (!box) return;
    lastTop = box.scrollTop;
    lastBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
  }
  function decorate() {
    var box = $('qeChatMessages'); if (!box) return;
    var added = 0;
    [].forEach.call(box.querySelectorAll('.qec-row[data-message-id]'), function (row) {
      var a = atts[+row.dataset.messageId];
      if (!a || row.querySelector('.qec-att')) return;
      var url = safeUrl(a.url); if (!url) return;
      var el;
      if (/^image\//.test(a.type)) {
        el = document.createElement('a');
        el.className = 'qec-att qec-att-img';
        el.href = url; el.target = '_blank'; el.rel = 'noopener noreferrer';
        el.title = 'เปิดรูปขนาดเต็ม' + (a.size ? ' (' + kb(a.size) + ')' : '');
        var img = document.createElement('img');
        img.loading = 'lazy'; img.decoding = 'async'; img.alt = 'รูปภาพ: ' + a.name; img.src = url;
        el.appendChild(img);
      } else {
        el = document.createElement('a');
        el.className = 'qec-att qec-att-file';
        el.href = url; el.target = '_blank'; el.rel = 'noopener noreferrer';
        el.textContent = '📎 ' + a.name + (a.size ? ' · ' + kb(a.size) : '');
        el.title = 'เปิด / ดาวน์โหลดไฟล์';
      }
      var bubble = row.querySelector('.qec-bubble');
      (bubble || row).appendChild(el);
      added++;
    });
    var room = box.dataset.room || '';
    if (added && room === lastRoom) {
      box.scrollTop = lastBottom ? box.scrollHeight : lastTop;
      trackScroll();
    }
    lastRoom = room;
  }

  /* ---------------- prepare a file ---------------- */
  function bufToB64(buf) {
    var bytes = new Uint8Array(buf), s = '';
    for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function prepImage(file) {
    var load = window.createImageBitmap ? createImageBitmap(file) : Promise.reject(new Error('เบราว์เซอร์นี้ย่อรูปไม่ได้'));
    return load.then(function (img) {
      var k = Math.min(1, IMG_SIDE / Math.max(img.width, img.height));
      var c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
      var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      if (img.close) try { img.close(); } catch (_) {}
      var thumb = (function () { var t = document.createElement('canvas'), tk = Math.min(1, 64 / Math.max(c.width, c.height)); t.width = Math.max(1, Math.round(c.width * tk)); t.height = Math.max(1, Math.round(c.height * tk)); t.getContext('2d').drawImage(c, 0, 0, t.width, t.height); return t.toDataURL('image/jpeg', 0.7); })();
      return new Promise(function (res) { c.toBlob(res, 'image/jpeg', 0.85); }).then(function (blob) {
        if (!blob) throw new Error('ย่อรูปไม่สำเร็จ');
        return blob.arrayBuffer().then(function (b) { return { mime: 'image/jpeg', data: bufToB64(b), size: blob.size, thumb: thumb }; });
      });
    });
  }
  function consent() {
    try { if (localStorage.getItem(CONSENT) === '1') return true; } catch (_) {}
    var ok = window.confirm(
      'ส่งรูป / ไฟล์เข้ากลุ่ม LINE\n\n' +
      '• ไฟล์จะถูกเก็บใน Supabase Storage และส่งเข้ากลุ่ม LINE ของทีม\n' +
      '• ไฟล์เปิดได้ด้วยลิงก์ (ลิงก์สุ่ม เดาไม่ได้) — ผู้ที่ได้ลิงก์สามารถเปิดดูได้\n' +
      '• เอกสารลูกค้า / ข้อมูลลับ: ตรวจนโยบายบริษัทก่อนส่ง\n\n' +
      'กด OK = รับทราบ (ไม่ถามซ้ำในเครื่องนี้) · Cancel = ไม่แนบ');
    if (ok) try { localStorage.setItem(CONSENT, '1'); } catch (_) {}
    return ok;
  }
  function addFile(f, source) {
    if (!f) return;
    if (currentRoom() !== ROOM) { status('แนบไฟล์ได้เฉพาะห้อง "ทีมทั้งหมด" (เชื่อมกลุ่ม LINE)'); return; }
    if (!columnsOk) { status('ระบบไฟล์แนบยังไม่พร้อม (ยังไม่ได้อัปเดตฐานข้อมูล)'); return; }
    if (!consent()) { status('ยังไม่ได้แนบไฟล์'); return; }
    var name = f.name || (source === 'paste' ? 'ภาพที่วาง.jpg' : 'file');
    var e = ext(name), type = String(f.type || '').toLowerCase();
    var it = { name: name, busy: true, size: f.size };
    var job;
    if (/^image\/(jpeg|png|webp|gif|bmp)$/.test(type) || /^(jpe?g|png|webp|gif|bmp)$/.test(e)) {
      it.name = name.replace(/\.[a-z0-9]+$/i, '') + '.jpg';
      job = prepImage(f);
    } else {
      var mime = EXT_MIME[e];
      if (!mime) { status('ไม่รองรับไฟล์ชนิดนี้: ' + name); return; }
      if (f.size > MAX_FILE) { status('ไฟล์ใหญ่เกิน 8 MB: ' + name); return; }
      job = f.arrayBuffer().then(function (b) { return { mime: mime, data: bufToB64(b), size: f.size }; });
    }
    pending = it; renderChip(); status('กำลังเตรียมไฟล์…');
    job.then(function (r) {
      if (pending !== it) return;
      Object.keys(r).forEach(function (k) { it[k] = r[k]; });
      it.busy = false; renderChip();
      status('แนบแล้ว: ' + it.name + ' · พิมพ์ข้อความ (ไม่บังคับ) แล้วกด ส่ง');
      var inp = $('qeChatInput'); if (inp) inp.focus();
    }).catch(function (err) {
      note(err); if (pending !== it) return;
      it.busy = false; it.err = String(err && err.message || err).slice(0, 80); renderChip();
      status('แนบไม่ได้: ' + it.err);
    });
  }
  function renderChip() {
    if (!chip) return;
    chip.textContent = '';
    chip.hidden = !pending;
    if (!pending) return;
    var c = document.createElement('span');
    c.className = 'qec-att-chip' + (pending.err ? ' err' : '');
    if (pending.thumb) { var im = document.createElement('img'); im.src = pending.thumb; im.alt = ''; c.appendChild(im); }
    else { var b = document.createElement('b'); b.textContent = '📎'; b.setAttribute('aria-hidden', 'true'); c.appendChild(b); }
    var nm = document.createElement('span'); nm.className = 'nm'; nm.textContent = pending.name; nm.title = pending.name; c.appendChild(nm);
    var sm = document.createElement('small'); sm.textContent = pending.err ? pending.err : pending.busy ? 'กำลังเตรียม…' : kb(pending.size || 0); c.appendChild(sm);
    var x = document.createElement('button'); x.type = 'button'; x.className = 'x'; x.textContent = '✕';
    x.setAttribute('aria-label', 'เอาไฟล์ ' + pending.name + ' ออก');
    x.addEventListener('click', function () { pending = null; renderChip(); status('เอาไฟล์ออกแล้ว'); });
    c.appendChild(x);
    chip.appendChild(c);
  }

  /* ---------------- send hook: allow sending a file without text ---------------- */
  function beforeSend(e) {
    if (!pending) return;
    if (pending.busy) { e.preventDefault(); e.stopImmediatePropagation(); status('รอเตรียมไฟล์ให้เสร็จก่อน'); return; }
    if (pending.err) return;
    if (currentRoom() !== ROOM) { status('ไฟล์แนบส่งได้เฉพาะห้อง "ทีมทั้งหมด" — เปลี่ยนห้องแล้ว ไฟล์จะไม่ถูกส่ง'); return; }
    var inp = $('qeChatInput');
    if (inp && !inp.value.trim()) inp.value = (/^image\//.test(pending.mime) ? '📷 รูปภาพ: ' : '📎 ไฟล์: ') + pending.name;
  }

  function syncState() {
    if (!btn) return;
    var send = $('qeChatSend'), inRoom = currentRoom() === ROOM;
    btn.disabled = !!(send && send.disabled) || !inRoom || !columnsOk;
    btn.title = !inRoom ? 'แนบไฟล์ได้เฉพาะห้อง "ทีมทั้งหมด" (เชื่อมกลุ่ม LINE)'
      : (send && send.disabled) ? 'บัญชีนี้ส่งข้อความไม่ได้'
      : !columnsOk ? 'ระบบไฟล์แนบยังไม่พร้อม'
      : 'แนบรูปหรือไฟล์ส่งเข้ากลุ่ม LINE (รูป, PDF, Excel, Word) · วางรูปด้วย Ctrl+V ก็ได้';
  }

  /* ---------------- init ---------------- */
  function init() {
    var panel = $('qeChatPanel'), send = $('qeChatSend'), inp = $('qeChatInput'), box = $('qeChatMessages');
    if (!panel || !send || !inp || !box || btn) return;
    var row = send.parentNode, compose = row.parentNode;

    chip = document.createElement('div');
    chip.className = 'qec-att-pending'; chip.hidden = true; chip.setAttribute('aria-label', 'ไฟล์แนบ');
    compose.insertBefore(chip, row);

    input = document.createElement('input');
    input.type = 'file'; input.hidden = true; input.tabIndex = -1; input.setAttribute('aria-hidden', 'true');
    input.accept = 'image/*,.pdf,.xlsx,.docx,.pptx,.csv,.txt,.xls,.doc,.ppt,.zip';
    input.addEventListener('change', function () { addFile(input.files && input.files[0], 'pick'); input.value = ''; });
    compose.appendChild(input);

    btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'qeChatAttach'; btn.className = 'qec-attach';
    btn.textContent = '📎'; btn.setAttribute('aria-label', 'แนบรูปหรือไฟล์');
    btn.addEventListener('click', function () { input.click(); });
    row.insertBefore(btn, send);

    send.addEventListener('click', beforeSend, true);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) beforeSend(e); }, true);
    inp.addEventListener('paste', function (e) {
      var cd = e.clipboardData; if (!cd || !cd.files || !cd.files.length) return;
      var f = [].filter.call(cd.files, function (x) { return /^image\//.test(x.type); })[0];
      if (!f) return;
      if (!(cd.getData('text/plain') || '').trim()) e.preventDefault();
      addFile(f, 'paste');
    });
    panel.addEventListener('dragover', function (e) { if (e.dataTransfer && [].indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) { e.preventDefault(); panel.classList.add('qec-drop'); } });
    panel.addEventListener('dragleave', function (e) { if (e.target === panel) panel.classList.remove('qec-drop'); });
    panel.addEventListener('drop', function (e) {
      panel.classList.remove('qec-drop');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) { e.preventDefault(); addFile(e.dataTransfer.files[0], 'drop'); }
    });

    box.addEventListener('scroll', trackScroll, { passive: true });
    new MutationObserver(decorate).observe(box, { childList: true, subtree: true });
    var rooms = $('qeChatRooms');
    if (rooms) new MutationObserver(syncState).observe(rooms, { attributes: true, subtree: true, attributeFilter: ['class'] });
    new MutationObserver(syncState).observe(send, { attributes: true, attributeFilter: ['disabled'] });
    syncState();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', init);
})();
