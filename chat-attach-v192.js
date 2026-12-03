/*! QE Elec. Daily Job Tracker — chat-attach-v192.js (3-Dec-2026)
 *  Pictures & files in the web chat panels (replaces chat-attach-v191.js).
 *  v192: after a picture / file is shown under a message, the stand-alone "🖼" / "📎" marker in the
 *        message text is removed from the screen only (the saved message is not changed).
 *  - QE Line Chat (#qeChatPanel), room "ทีมทั้งหมด" (qe-team) → Edge Function line-send-message v2.
 *  - QE Teams Chat (#qeTeamsPanel), room teams-qe → Edge Function teams-send-message-v94 (v95 code).  [NEW in v191]
 *  - ONE new button (📎) next to "ส่ง" in each panel. Also paste a picture (Ctrl+V) or drop a file on the panel.
 *  - 1 file per message. Pictures → resized in the browser (max 1600 px JPEG). Other files ≤ 8 MB.
 *  - Pictures / files under the message bubble (fixed 220×160 picture box; click = full size).
 *    Files shared in Teams show as a link (needs the company Microsoft login to open).
 *  - The chat lists are rebuilt every few seconds; the reading position (or bottom) is kept (v190 fix).
 *  - Needs the 5 attachment_* columns (v189 SQL). Without them the chats keep working without attachments.
 *  - One-time notice per browser: localStorage "ux_chat_attach_consent_v1" (local only, not synced).
 *  core-v125.min.js and teams-chat-v98.js are not modified.
 *  Roll back: point the <script> line in index.html back to chat-attach-v191.js.
 */
(function () {
  'use strict';
  if (window.__qeChatAttach189 || window.__qeChatAttach190 || window.__qeChatAttach191 || window.__qeChatAttach192) return;
  window.__qeChatAttach192 = true;

  var CONSENT = 'ux_chat_attach_consent_v1';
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
  var columnsOk = true; // false when the v189 SQL has not been run

  function $(id) { return document.getElementById(id); }
  function note(e) { try { if (window.QE84Error && QE84Error.record) QE84Error.record('chat-attach', e, 'chat-attach-v192'); } catch (_) {} }
  function kb(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  function ext(name) { var m = /\.([a-z0-9]+)$/i.exec(name || ''); return m ? m[1].toLowerCase() : ''; }
  function safeUrl(u) { u = String(u || ''); return (u.indexOf(PUBLIC_PREFIX) === 0 || /^https:\/\//.test(u)) ? u : ''; }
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
      var t = document.createElement('canvas'), tk = Math.min(1, 64 / Math.max(c.width, c.height));
      t.width = Math.max(1, Math.round(c.width * tk)); t.height = Math.max(1, Math.round(c.height * tk));
      t.getContext('2d').drawImage(c, 0, 0, t.width, t.height);
      var thumb = t.toDataURL('image/jpeg', 0.7);
      return new Promise(function (res) { c.toBlob(res, 'image/jpeg', 0.85); }).then(function (blob) {
        if (!blob) throw new Error('ย่อรูปไม่สำเร็จ');
        return blob.arrayBuffer().then(function (b) { return { mime: 'image/jpeg', data: bufToB64(b), size: blob.size, thumb: thumb }; });
      });
    });
  }
  // v192: remove the stand-alone marker (🖼 or 📎) from the message text on screen
  function stripMarker(bubble, mark) {
    if (!bubble || !document.createTreeWalker) return;
    var re = mark === '🖼' ? /(^|\s)🖼\uFE0F?(?=\s|$)/g : /(^|\s)📎(?=\s|$)/g;
    var w = document.createTreeWalker(bubble, NodeFilter.SHOW_TEXT, null), t, list = [];
    while ((t = w.nextNode())) { if (!(t.parentNode && t.parentNode.closest && t.parentNode.closest('.qec-att'))) list.push(t); }
    list.forEach(function (n) { var v = n.nodeValue, nv = v.replace(re, '$1'); if (nv !== v) n.nodeValue = nv; });
    for (var i = 0; i < list.length; i++) {
      var v = list[i].nodeValue, nv = v.replace(/^\s+/, '');
      if (nv !== v) list[i].nodeValue = nv;
      if (nv) break;
    }
  }
  function consent() {
    try { if (localStorage.getItem(CONSENT) === '1') return true; } catch (_) {}
    var ok = window.confirm(
      'ส่งรูป / ไฟล์เข้าแชตทีม (LINE / Teams)\n\n' +
      '• ไฟล์จะถูกเก็บใน Supabase Storage และส่งเข้าแชตของทีม\n' +
      '• ไฟล์เปิดได้ด้วยลิงก์ (ลิงก์สุ่ม เดาไม่ได้) — ผู้ที่ได้ลิงก์สามารถเปิดดูได้\n' +
      '• เอกสารลูกค้า / ข้อมูลลับ: ตรวจนโยบายบริษัทก่อนส่ง\n\n' +
      'กด OK = รับทราบ (ไม่ถามซ้ำในเครื่องนี้) · Cancel = ไม่แนบ');
    if (ok) try { localStorage.setItem(CONSENT, '1'); } catch (_) {}
    return ok;
  }

  /* ---------------- one chat channel ---------------- */
  function Channel(cfg) {
    var ch = this;
    ch.cfg = cfg;
    ch.atts = {};        // message id → {url, type, name, size}
    ch.pending = null;   // {name, mime, data, size, thumb, busy, err}
    ch.btn = null; ch.chip = null; ch.input = null;
    ch.lastTop = 0; ch.lastBottom = true; ch.lastRoom = '';
  }
  Channel.prototype.el = function (k) { return $(this.cfg[k]); };
  Channel.prototype.status = function (t) { var s = this.el('status'); if (s) s.textContent = t; };
  Channel.prototype.roomOk = function () { return this.cfg.roomOk(); };
  Channel.prototype.trackScroll = function () {
    var box = this.el('msgs'); if (!box) return;
    this.lastTop = box.scrollTop;
    this.lastBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
  };
  Channel.prototype.decorate = function () {
    var ch = this, box = ch.el('msgs'); if (!box) return;
    var added = 0;
    [].forEach.call(box.querySelectorAll(ch.cfg.row + '[data-message-id]'), function (row) {
      var a = ch.atts[+row.dataset.messageId];
      if (!a || row.querySelector('.qec-att')) return;
      var url = safeUrl(a.url); if (!url) return;
      var el = document.createElement('a');
      el.href = url; el.target = '_blank'; el.rel = 'noopener noreferrer';
      if (/^image\//.test(a.type) && url.indexOf(PUBLIC_PREFIX) === 0) {
        el.className = 'qec-att qec-att-img';
        el.title = 'เปิดรูปขนาดเต็ม' + (a.size ? ' (' + kb(a.size) + ')' : '');
        var img = document.createElement('img');
        img.loading = 'lazy'; img.decoding = 'async'; img.alt = 'รูปภาพ: ' + a.name; img.src = url;
        el.appendChild(img);
      } else {
        el.className = 'qec-att qec-att-file';
        el.textContent = '📎 ' + a.name + (a.size ? ' · ' + kb(a.size) : '');
        el.title = a.type === 'link/teams-file' ? 'เปิดไฟล์ใน SharePoint / OneDrive (ต้อง Login Microsoft ของบริษัท)' : 'เปิด / ดาวน์โหลดไฟล์';
      }
      var bubble = row.querySelector(ch.cfg.bubble);
      (bubble || row).appendChild(el);
      try { stripMarker(bubble, /qec-att-img/.test(el.className) ? '🖼' : '📎'); } catch (e) { note(e); }
      added++;
    });
    var room = ch.cfg.roomKey();
    if (added && room === ch.lastRoom) {
      box.scrollTop = ch.lastBottom ? box.scrollHeight : ch.lastTop;
      ch.trackScroll();
    }
    ch.lastRoom = room;
  };
  Channel.prototype.renderChip = function () {
    var ch = this, p = ch.pending;
    if (!ch.chip) return;
    ch.chip.textContent = '';
    ch.chip.hidden = !p;
    if (!p) return;
    var c = document.createElement('span');
    c.className = 'qec-att-chip' + (p.err ? ' err' : '');
    if (p.thumb) { var im = document.createElement('img'); im.src = p.thumb; im.alt = ''; c.appendChild(im); }
    else { var b = document.createElement('b'); b.textContent = '📎'; b.setAttribute('aria-hidden', 'true'); c.appendChild(b); }
    var nm = document.createElement('span'); nm.className = 'nm'; nm.textContent = p.name; nm.title = p.name; c.appendChild(nm);
    var sm = document.createElement('small'); sm.textContent = p.err ? p.err : p.busy ? 'กำลังเตรียม…' : kb(p.size || 0); c.appendChild(sm);
    var x = document.createElement('button'); x.type = 'button'; x.className = 'x'; x.textContent = '✕';
    x.setAttribute('aria-label', 'เอาไฟล์ ' + p.name + ' ออก');
    x.addEventListener('click', function () { ch.pending = null; ch.renderChip(); ch.status('เอาไฟล์ออกแล้ว'); });
    c.appendChild(x);
    ch.chip.appendChild(c);
  };
  Channel.prototype.addFile = function (f, source) {
    var ch = this;
    if (!f) return;
    if (!ch.roomOk()) { ch.status(ch.cfg.roomMsg); return; }
    if (!columnsOk) { ch.status('ระบบไฟล์แนบยังไม่พร้อม (ยังไม่ได้อัปเดตฐานข้อมูล)'); return; }
    if (!consent()) { ch.status('ยังไม่ได้แนบไฟล์'); return; }
    var name = f.name || (source === 'paste' ? 'ภาพที่วาง.jpg' : 'file');
    var e = ext(name), type = String(f.type || '').toLowerCase();
    var it = { name: name, busy: true, size: f.size }, job;
    if (/^image\/(jpeg|png|webp|gif|bmp)$/.test(type) || /^(jpe?g|png|webp|gif|bmp)$/.test(e)) {
      it.name = name.replace(/\.[a-z0-9]+$/i, '') + '.jpg';
      job = prepImage(f);
    } else {
      var mime = EXT_MIME[e];
      if (!mime) { ch.status('ไม่รองรับไฟล์ชนิดนี้: ' + name); return; }
      if (f.size > MAX_FILE) { ch.status('ไฟล์ใหญ่เกิน 8 MB: ' + name); return; }
      job = f.arrayBuffer().then(function (b) { return { mime: mime, data: bufToB64(b), size: f.size }; });
    }
    ch.pending = it; ch.renderChip(); ch.status('กำลังเตรียมไฟล์…');
    job.then(function (r) {
      if (ch.pending !== it) return;
      Object.keys(r).forEach(function (k) { it[k] = r[k]; });
      it.busy = false; ch.renderChip();
      ch.status('แนบแล้ว: ' + it.name + ' · พิมพ์ข้อความ (ไม่บังคับ) แล้วกด ส่ง');
      var inp = ch.el('input'); if (inp) inp.focus();
    }).catch(function (err) {
      note(err); if (ch.pending !== it) return;
      it.busy = false; it.err = String(err && err.message || err).slice(0, 80); ch.renderChip();
      ch.status('แนบไม่ได้: ' + it.err);
    });
  };
  // Before the panel's own send handler: allow sending a file without typing.
  Channel.prototype.beforeSend = function (e) {
    var ch = this, p = ch.pending;
    if (!p) return;
    if (p.busy) { e.preventDefault(); e.stopImmediatePropagation(); ch.status('รอเตรียมไฟล์ให้เสร็จก่อน'); return; }
    if (p.err) return;
    if (!ch.roomOk()) { ch.status(ch.cfg.roomMsg + ' — ไฟล์จะไม่ถูกส่ง'); return; }
    var inp = ch.el('input');
    if (inp && !inp.value.trim()) inp.value = (/^image\//.test(p.mime) ? '📷 รูปภาพ: ' : '📎 ไฟล์: ') + p.name;
  };
  Channel.prototype.syncState = function () {
    var ch = this; if (!ch.btn) return;
    var send = ch.el('send'), inRoom = ch.roomOk();
    var ro = !!(send && send.disabled && !(ch.el('input') || {}).value);
    var viewer = !!(ch.el('input') && ch.el('input').disabled);
    ch.btn.disabled = viewer || !inRoom || !columnsOk;
    ch.btn.title = !inRoom ? ch.cfg.roomMsg
      : viewer ? 'บัญชีนี้ส่งข้อความไม่ได้'
      : !columnsOk ? 'ระบบไฟล์แนบยังไม่พร้อม'
      : 'แนบรูปหรือไฟล์ส่งเข้า ' + ch.cfg.label + ' (รูป, PDF, Excel, Word) · วางรูปด้วย Ctrl+V ก็ได้';
    return ro;
  };
  Channel.prototype.init = function () {
    var ch = this, cfg = ch.cfg;
    var panel = $(cfg.panel), send = ch.el('send'), inp = ch.el('input'), box = ch.el('msgs');
    if (!panel || !send || !inp || !box || ch.btn || $(cfg.btnId)) return !!ch.btn;
    var row = send.parentNode, compose = row.parentNode;

    ch.chip = document.createElement('div');
    ch.chip.className = 'qec-att-pending'; ch.chip.hidden = true; ch.chip.setAttribute('aria-label', 'ไฟล์แนบ');
    compose.insertBefore(ch.chip, row);

    ch.input = document.createElement('input');
    ch.input.type = 'file'; ch.input.hidden = true; ch.input.tabIndex = -1; ch.input.setAttribute('aria-hidden', 'true');
    ch.input.accept = 'image/*,.pdf,.xlsx,.docx,.pptx,.csv,.txt,.xls,.doc,.ppt,.zip';
    ch.input.addEventListener('change', function () { ch.addFile(ch.input.files && ch.input.files[0], 'pick'); ch.input.value = ''; });
    compose.appendChild(ch.input);

    ch.btn = document.createElement('button');
    ch.btn.type = 'button'; ch.btn.id = cfg.btnId; ch.btn.className = 'qec-attach';
    ch.btn.textContent = '📎'; ch.btn.setAttribute('aria-label', 'แนบรูปหรือไฟล์');
    ch.btn.addEventListener('click', function () { ch.input.click(); });
    row.insertBefore(ch.btn, send);

    send.addEventListener('click', function (e) { ch.beforeSend(e); }, true);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) ch.beforeSend(e); }, true);
    inp.addEventListener('paste', function (e) {
      var cd = e.clipboardData; if (!cd || !cd.files || !cd.files.length) return;
      var f = [].filter.call(cd.files, function (x) { return /^image\//.test(x.type); })[0];
      if (!f) return;
      if (!(cd.getData('text/plain') || '').trim()) e.preventDefault();
      ch.addFile(f, 'paste');
    });
    panel.addEventListener('dragover', function (e) { if (e.dataTransfer && [].indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) { e.preventDefault(); panel.classList.add('qec-drop'); } });
    panel.addEventListener('dragleave', function (e) { if (e.target === panel) panel.classList.remove('qec-drop'); });
    panel.addEventListener('drop', function (e) {
      panel.classList.remove('qec-drop');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) { e.preventDefault(); ch.addFile(e.dataTransfer.files[0], 'drop'); }
    });

    box.addEventListener('scroll', function () { ch.trackScroll(); }, { passive: true });
    new MutationObserver(function () { ch.decorate(); }).observe(box, { childList: true, subtree: true });
    if (cfg.rooms && $(cfg.rooms)) new MutationObserver(function () { ch.syncState(); }).observe($(cfg.rooms), { attributes: true, subtree: true, attributeFilter: ['class'] });
    new MutationObserver(function () { ch.syncState(); }).observe(inp, { attributes: true, attributeFilter: ['disabled'] });
    ch.syncState();
    ch.decorate();
    return true;
  };

  var lineRoom = function () { var r = document.querySelector('#qeChatRooms .qec-room.on'); return r ? r.dataset.r : ''; };
  var channels = [
    new Channel({
      label: 'กลุ่ม LINE', panel: 'qeChatPanel', msgs: 'qeChatMessages', input: 'qeChatInput', send: 'qeChatSend',
      status: 'qeChatStatus', rooms: 'qeChatRooms', btnId: 'qeChatAttach', row: '.qec-row', bubble: '.qec-bubble',
      select: 'select=id,room_key,sender_name,message,created_at', fn: '/functions/v1/line-send-message',
      roomOk: function () { return lineRoom() === 'qe-team'; },
      roomKey: function () { var b = $('qeChatMessages'); return (b && b.dataset.room) || lineRoom(); },
      roomMsg: 'แนบไฟล์ได้เฉพาะห้อง "ทีมทั้งหมด" (เชื่อมกลุ่ม LINE)'
    }),
    new Channel({
      label: 'Microsoft Teams', panel: 'qeTeamsPanel', msgs: 'qetMsgs', input: 'qetInput', send: 'qetSend',
      status: 'qetStatus', rooms: '', btnId: 'qeTeamsAttach', row: '.qet-row', bubble: '.qet-bubble',
      select: 'select=id,sender_name,message,created_at,source', fn: '/functions/v1/teams-send-message-v94',
      roomOk: function () { return true; },
      roomKey: function () { return 'teams-qe'; },
      roomMsg: ''
    })
  ];

  /* ---------------- fetch wrapper: read attachment columns + send attachment ---------------- */
  var origFetch = window.fetch;
  window.fetch = function (url, opts) {
    var u = typeof url === 'string' ? url : (url && url.url) || '';
    var self = this, args = arguments;
    try {
      for (var i = 0; i < channels.length; i++) {
        var ch = channels[i], sel = ch.cfg.select + '&';
        // 1) the panel's chat list query → also read attachment columns
        if (columnsOk && u.indexOf('/rest/v1/chat_messages?') >= 0 && u.indexOf(sel) >= 0 && (!opts || !opts.method || opts.method === 'GET')) {
          return (function (ch) {
            var u2 = u.replace(sel, ch.cfg.select + EXTRA + '&');
            return origFetch.call(self, u2, opts).then(function (r) {
              if (r.status === 400) { columnsOk = false; channels.forEach(function (c) { c.syncState(); }); return origFetch.apply(self, args); }
              if (r.ok) {
                r.clone().json().then(function (rows) {
                  (Array.isArray(rows) ? rows : []).forEach(function (row) {
                    if (row && row.attachment_url) ch.atts[+row.id] = { url: row.attachment_url, type: row.attachment_type || '', name: row.attachment_name || 'file', size: +row.attachment_size || 0 };
                  });
                  ch.decorate();
                }).catch(note);
              }
              return r;
            });
          })(ch);
        }
        // 2) send with a pending attachment
        var p = ch.pending;
        if (p && !p.busy && !p.err && u.indexOf(ch.cfg.fn) >= 0 && u.indexOf(ch.cfg.fn + '-') < 0 && opts && typeof opts.body === 'string' && ch.roomOk()) {
          return (function (ch, p) {
            var body = JSON.parse(opts.body);
            body.attachment = { name: p.name, mime: p.mime, data: p.data };
            ch.status('กำลังส่งไฟล์ ' + p.name + ' เข้า ' + ch.cfg.label + '…');
            return origFetch.call(self, url, Object.assign({}, opts, { body: JSON.stringify(body) })).then(function (r) {
              if (r.ok && ch.pending === p) { ch.pending = null; ch.renderChip(); }
              return r;
            });
          })(ch, p);
        }
      }
    } catch (e) { note(e); }
    return origFetch.apply(self, args);
  };

  /* ---------------- init (Teams panel is created later by teams-chat-v98.js) ---------------- */
  var tries = 0;
  function initAll() {
    var done = channels.map(function (c) { try { return c.init(); } catch (e) { note(e); return false; } });
    if (done.indexOf(false) >= 0 && ++tries < 30) setTimeout(initAll, 1000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll); else initAll();
  window.addEventListener('load', function () { tries = 0; initAll(); });
})();
