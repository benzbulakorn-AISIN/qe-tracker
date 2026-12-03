/*! QE Elec. Daily Job Tracker — ai-attach-v188.js (3-Dec-2026)
 *  File / image attachments for the existing QE AI Assistant dialog (#qeAiOv).
 *  - ONE new button (📎 แนบ) next to 🎤. Also: paste images (Ctrl+V) and drag & drop files onto the dialog.
 *  - Images (jpg/png/webp/gif/bmp, pasted screenshots) → resized in the browser (max 1600 px, JPEG).
 *  - PDF → sent as-is (max 6 MB).  xlsx / docx / csv / txt / md / json → converted to text in the browser
 *    (built-in ZIP + XML reader, no new library).
 *  - Attachments are added to the next request to Edge Function "qe-ai-assistant" (v3 handles them).
 *    Requests without attachments are not touched. core-v125.min.js is not modified.
 *  - One-time consent per browser: localStorage "ux_ai_attach_consent_v1" (local only, not synced).
 *  - Files are used for that one question only and are never stored; the question text records "📎 แนบ: <names>".
 *  Roll back: remove the <script> line for this file in index.html.
 */
(function () {
  'use strict';
  if (window.__qeAttach188) return;
  window.__qeAttach188 = true;

  var CONSENT = 'ux_ai_attach_consent_v1';
  var MAX_FILES = 6, MAX_IMG = 4, MAX_PDF = 6 * 1024 * 1024, MAX_TOTAL_B64 = 9500000, MAX_TEXT = 60000, IMG_SIDE = 1600;
  var ENDPOINT = '/functions/v1/qe-ai-assistant';
  var items = [];          // {id, name, kind:'file'|'text', mime, data, text, thumb, size, busy, err}
  var lastSent = null;     // {question, attachments} — reused by the dialog's 🔁 retry
  var seq = 0, btn = null, chips = null, input = null;

  function $(id) { return document.getElementById(id); }
  function status(t) { var s = $('qeAiStatus'); if (s) s.textContent = t; }
  function note(e) { try { if (window.QE84Error && QE84Error.record) QE84Error.record('ai-attach', e, 'ai-attach-v188'); } catch (_) {} }
  function kb(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  function ext(name) { var m = /\.([a-z0-9]+)$/i.exec(name || ''); return m ? m[1].toLowerCase() : ''; }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }

  /* ---------------- consent ---------------- */
  function consent() {
    if (lsGet(CONSENT) === '1') return true;
    var ok = window.confirm(
      'แนบไฟล์ / รูปภาพให้ QE AI\n\n' +
      '• ไฟล์ที่แนบจะถูกส่งไปยังผู้ให้บริการ AI (Google Gemini) ผ่าน Supabase Edge Function “qe-ai-assistant” เพื่อวิเคราะห์\n' +
      '• ใช้เฉพาะคำถามนั้น ไม่ถูกบันทึกในระบบ\n' +
      '• เอกสารลูกค้า / ข้อมูลลับ: ตรวจนโยบายบริษัทก่อนแนบ\n\n' +
      'กด OK = ยินยอม (ไม่ถามซ้ำในเครื่องนี้) · Cancel = ไม่แนบ');
    if (ok) lsSet(CONSENT, '1');
    return ok;
  }

  /* ---------------- helpers: base64 ---------------- */
  function bufToB64(buf) {
    var bytes = new Uint8Array(buf), s = '';
    for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function blobToB64(blob) { return blob.arrayBuffer().then(bufToB64); }

  /* ---------------- images ---------------- */
  function loadImage(file) {
    if (window.createImageBitmap) return createImageBitmap(file);
    return new Promise(function (res, rej) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () { URL.revokeObjectURL(url); res(img); };
      img.onerror = function () { URL.revokeObjectURL(url); rej(new Error('เปิดรูปไม่ได้')); };
      img.src = url;
    });
  }
  function prepImage(file) {
    return loadImage(file).then(function (img) {
      var w = img.width, h = img.height, k = Math.min(1, IMG_SIDE / Math.max(w, h));
      var c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
      var g = c.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
      g.drawImage(img, 0, 0, c.width, c.height);
      if (img.close) try { img.close(); } catch (_) {}
      var t = document.createElement('canvas'), tk = Math.min(1, 96 / Math.max(c.width, c.height));
      t.width = Math.max(1, Math.round(c.width * tk)); t.height = Math.max(1, Math.round(c.height * tk));
      t.getContext('2d').drawImage(c, 0, 0, t.width, t.height);
      var thumb = t.toDataURL('image/jpeg', 0.7);
      return new Promise(function (res) { c.toBlob(res, 'image/jpeg', 0.85); }).then(function (blob) {
        if (!blob) throw new Error('ย่อรูปไม่สำเร็จ');
        return blobToB64(blob).then(function (b64) {
          return { kind: 'file', mime: 'image/jpeg', data: b64, thumb: thumb, size: blob.size };
        });
      });
    });
  }

  /* ---------------- minimal ZIP reader (xlsx / docx) ---------------- */
  function unzip(buf) {
    var dv = new DataView(buf), n = buf.byteLength, eocd = -1;
    for (var i = n - 22; i >= Math.max(0, n - 65557); i--) { if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; } }
    if (eocd < 0) throw new Error('ไฟล์ไม่ใช่รูปแบบ Office (zip)');
    var count = dv.getUint16(eocd + 10, true), off = dv.getUint32(eocd + 16, true), dec = new TextDecoder();
    var entries = {};
    for (var e = 0; e < count; e++) {
      if (dv.getUint32(off, true) !== 0x02014b50) break;
      var method = dv.getUint16(off + 10, true), csize = dv.getUint32(off + 20, true);
      var nlen = dv.getUint16(off + 28, true), xlen = dv.getUint16(off + 30, true), clen = dv.getUint16(off + 32, true);
      var local = dv.getUint32(off + 42, true);
      var name = dec.decode(new Uint8Array(buf, off + 46, nlen));
      entries[name] = { method: method, csize: csize, local: local };
      off += 46 + nlen + xlen + clen;
    }
    return {
      has: function (name) { return !!entries[name]; },
      names: function () { return Object.keys(entries); },
      text: function (name) {
        var en = entries[name];
        if (!en) return Promise.resolve('');
        var lo = en.local, start = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true);
        var data = new Uint8Array(buf, start, en.csize);
        if (en.method === 0) return Promise.resolve(dec.decode(data));
        if (en.method !== 8 || typeof DecompressionStream === 'undefined') return Promise.reject(new Error('เบราว์เซอร์นี้แตกไฟล์ Office ไม่ได้'));
        var ds = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        return new Response(ds).text();
      }
    };
  }
  function xml(s) { return new DOMParser().parseFromString(s, 'application/xml'); }
  function colIndex(ref) {
    var m = /^([A-Z]+)/.exec(ref || ''), n = 0;
    if (!m) return -1;
    for (var i = 0; i < m[1].length; i++) n = n * 26 + (m[1].charCodeAt(i) - 64);
    return n - 1;
  }
  function xlsxToText(buf) {
    var z = unzip(buf);
    return Promise.all([z.text('xl/workbook.xml'), z.text('xl/_rels/workbook.xml.rels'), z.text('xl/sharedStrings.xml')]).then(function (r) {
      var wb = xml(r[0]), rels = xml(r[1] || '<x/>'), ss = [];
      if (r[2]) { var si = xml(r[2]).getElementsByTagName('si'); for (var i = 0; i < si.length; i++) ss.push(si[i].textContent); }
      var relMap = {};
      var rl = rels.getElementsByTagName('Relationship');
      for (var j = 0; j < rl.length; j++) relMap[rl[j].getAttribute('Id')] = rl[j].getAttribute('Target');
      var sheets = [].slice.call(wb.getElementsByTagName('sheet')).map(function (s) {
        var rid = s.getAttribute('r:id') || s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
        var t = String(relMap[rid] || '').replace(/^\/?xl\//, '').replace(/^\//, '');
        return { name: s.getAttribute('name'), path: 'xl/' + t };
      }).filter(function (s) { return z.has(s.path); });
      var out = [], total = 0;
      return sheets.reduce(function (p, sh) {
        return p.then(function () {
          if (total > MAX_TEXT) return;
          return z.text(sh.path).then(function (sx) {
            var rows = xml(sx).getElementsByTagName('row'), lines = ['### Sheet: ' + sh.name];
            for (var i = 0; i < rows.length && total < MAX_TEXT; i++) {
              var cells = rows[i].getElementsByTagName('c'), vals = [];
              for (var k = 0; k < cells.length; k++) {
                var c = cells[k], t = c.getAttribute('t'), v = c.getElementsByTagName('v')[0], val = '';
                if (t === 's' && v) val = ss[+v.textContent] || '';
                else if (t === 'inlineStr') val = c.textContent;
                else if (t === 'b' && v) val = v.textContent === '1' ? 'TRUE' : 'FALSE';
                else if (v) val = v.textContent;
                var ci = colIndex(c.getAttribute('r'));
                if (ci >= 0) { while (vals.length < ci) vals.push(''); vals[ci] = val.replace(/\s+/g, ' ').trim(); }
                else vals.push(val.replace(/\s+/g, ' ').trim());
              }
              while (vals.length && !vals[vals.length - 1]) vals.pop();
              if (vals.length) { var line = (rows[i].getAttribute('r') || (i + 1)) + '\t' + vals.join('\t'); lines.push(line); total += line.length; }
            }
            out.push(lines.join('\n'));
          });
        });
      }, Promise.resolve()).then(function () {
        return out.join('\n\n') + (total > MAX_TEXT ? '\n…(ตัดข้อมูลส่วนที่เกิน)' : '') +
          '\n(หมายเหตุ: วันที่ใน Excel อาจแสดงเป็นตัวเลข serial)';
      });
    });
  }
  function docxToText(buf) {
    var z = unzip(buf);
    return z.text('word/document.xml').then(function (s) {
      if (!s) throw new Error('ไม่พบเนื้อหาในไฟล์ Word');
      var doc = xml(s), body = doc.getElementsByTagName('w:body')[0] || doc.documentElement, lines = [];
      function para(p) {
        var t = '', runs = p.getElementsByTagName('*');
        for (var i = 0; i < runs.length; i++) {
          var n = runs[i].nodeName;
          if (n === 'w:t') t += runs[i].textContent; else if (n === 'w:tab') t += '\t'; else if (n === 'w:br') t += '\n';
        }
        return t;
      }
      [].forEach.call(body.childNodes, function (n) {
        if (n.nodeName === 'w:p') lines.push(para(n));
        else if (n.nodeName === 'w:tbl') {
          [].forEach.call(n.getElementsByTagName('w:tr'), function (tr) {
            lines.push([].map.call(tr.getElementsByTagName('w:tc'), function (tc) {
              return [].map.call(tc.getElementsByTagName('w:p'), para).join(' ').replace(/\s+/g, ' ').trim();
            }).join(' | '));
          });
        }
      });
      var txt = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
      return txt.length > MAX_TEXT ? txt.slice(0, MAX_TEXT) + '\n…(ตัดข้อความส่วนที่เกิน)' : txt;
    });
  }

  /* ---------------- add files ---------------- */
  function totalB64() { return items.reduce(function (s, it) { return s + (it.data ? it.data.length : 0); }, 0); }
  function addFiles(list, source) {
    list = [].slice.call(list || []).filter(Boolean);
    if (!list.length) return;
    if (!consent()) { status('ยังไม่ได้ยินยอม — ไม่ได้แนบไฟล์'); return; }
    list.forEach(function (f) {
      if (items.length >= MAX_FILES) { status('แนบได้สูงสุด ' + MAX_FILES + ' ไฟล์ต่อคำถาม'); return; }
      var name = f.name || (source === 'paste' ? 'ภาพที่วาง.jpg' : 'file');
      var e = ext(name), type = String(f.type || '').toLowerCase();
      var it = { id: ++seq, name: name, busy: true, size: f.size };
      var job;
      if (/^image\//.test(type) || /^(jpe?g|png|webp|gif|bmp)$/.test(e)) {
        if (items.filter(function (x) { return x.mime && /^image/.test(x.mime); }).length >= MAX_IMG) { status('แนบรูปได้สูงสุด ' + MAX_IMG + ' รูปต่อคำถาม'); return; }
        it.mime = 'image/jpeg';
        job = prepImage(f);
      } else if (type === 'application/pdf' || e === 'pdf') {
        if (f.size > MAX_PDF) { status('PDF ใหญ่เกิน 6 MB: ' + name); return; }
        it.mime = 'application/pdf';
        job = blobToB64(f).then(function (b64) { return { kind: 'file', mime: 'application/pdf', data: b64 }; });
      } else if (e === 'xlsx' || e === 'xlsm') {
        job = f.arrayBuffer().then(xlsxToText).then(function (t) { return { kind: 'text', text: t }; });
      } else if (e === 'docx') {
        job = f.arrayBuffer().then(docxToText).then(function (t) { return { kind: 'text', text: t }; });
      } else if (/^(csv|txt|md|json|log|tsv)$/.test(e) || /^text\//.test(type)) {
        job = f.text().then(function (t) { return { kind: 'text', text: t.length > MAX_TEXT ? t.slice(0, MAX_TEXT) + '\n…(ตัดส่วนที่เกิน)' : t }; });
      } else if (/^(xls|doc|ppt|pptx)$/.test(e)) {
        status('ยังไม่รองรับ .' + e + ' — บันทึกเป็น .xlsx / .docx / PDF แล้วแนบใหม่'); return;
      } else {
        status('ไม่รองรับไฟล์ชนิดนี้: ' + name); return;
      }
      items.push(it); render();
      status('กำลังเตรียมไฟล์ ' + name + '…');
      job.then(function (r) {
        if (items.indexOf(it) < 0) return;
        Object.keys(r).forEach(function (k) { it[k] = r[k]; });
        it.busy = false;
        if (it.kind === 'text' && !String(it.text || '').trim()) { it.err = 'ไม่พบข้อความในไฟล์'; }
        if (totalB64() > MAX_TOTAL_B64) { it.err = 'ไฟล์รวมใหญ่เกินไป'; it.data = null; }
        render();
        status(it.err ? ('แนบไม่ได้: ' + name + ' — ' + it.err) : ('แนบแล้ว: ' + name + ' · พิมพ์หรือพูดคำถามได้เลย'));
      }).catch(function (err) {
        note(err);
        it.busy = false; it.err = String(err && err.message || err).slice(0, 80);
        render(); status('แนบไม่ได้: ' + name + ' — ' + it.err);
      });
    });
  }

  /* ---------------- chips ---------------- */
  function render() {
    if (!chips) return;
    chips.textContent = '';
    chips.hidden = !items.length;
    items.forEach(function (it) {
      var c = document.createElement('span');
      c.className = 'qeai-att-chip' + (it.err ? ' err' : '') + (it.busy ? ' busy' : '');
      if (it.thumb) { var im = document.createElement('img'); im.src = it.thumb; im.alt = ''; c.appendChild(im); }
      else { var ic = document.createElement('b'); ic.textContent = it.mime === 'application/pdf' ? '📕' : /^xls/.test(ext(it.name)) ? '📊' : '📄'; ic.setAttribute('aria-hidden', 'true'); c.appendChild(ic); }
      var nm = document.createElement('span');
      nm.className = 'nm';
      nm.textContent = it.name;
      nm.title = it.name + (it.err ? ' — ' + it.err : it.busy ? ' — กำลังเตรียม…' : '');
      c.appendChild(nm);
      var meta = document.createElement('small');
      meta.textContent = it.err ? it.err : it.busy ? 'กำลังเตรียม…' : it.kind === 'text' ? (String(it.text || '').length.toLocaleString() + ' ตัวอักษร') : kb(Math.round((it.data || '').length * 0.75));
      c.appendChild(meta);
      var x = document.createElement('button');
      x.type = 'button'; x.className = 'x'; x.textContent = '✕';
      x.setAttribute('aria-label', 'เอาไฟล์ ' + it.name + ' ออก'); x.title = 'เอาออก';
      x.addEventListener('click', function () { items = items.filter(function (y) { return y !== it; }); render(); status('เอาไฟล์ออกแล้ว'); });
      c.appendChild(x);
      chips.appendChild(c);
    });
  }
  function ready() { return items.filter(function (it) { return !it.busy && !it.err; }); }

  /* ---------------- send hook ---------------- */
  // Runs before the dialog's own send handler (capture phase): records file names in the question.
  function beforeSend(e) {
    if (!items.length) return;
    if (items.some(function (it) { return it.busy; })) {
      e.preventDefault(); e.stopImmediatePropagation(); status('รอเตรียมไฟล์ให้เสร็จก่อน แล้วส่งอีกครั้ง'); return;
    }
    var ok = ready();
    if (!ok.length) return;
    var ta = $('qeAiQuestion');
    var q = ta.value.trim() || 'ช่วยอ่านและสรุปไฟล์ที่แนบให้หน่อย';
    var tag = '📎 แนบ: ' + ok.map(function (it) { return it.name; }).join(', ');
    if (q.indexOf(tag) < 0) q = q + '\n' + tag;
    ta.value = q.slice(0, 4000);
    pending = { question: ta.value.trim(), attachments: ok.map(function (it) {
      return it.kind === 'text' ? { kind: 'text', name: it.name, text: it.text } : { kind: 'file', name: it.name, mime: it.mime, data: it.data };
    }) };
  }
  var pending = null;

  var origFetch = window.fetch;
  window.fetch = function (url, opts) {
    try {
      var u = typeof url === 'string' ? url : (url && url.url) || '';
      if (u.indexOf(ENDPOINT) >= 0 && opts && typeof opts.body === 'string') {
        var body = JSON.parse(opts.body), use = null;
        if (pending && String(body.question || '').trim() === pending.question.slice(0, 4000).trim()) use = pending;
        else if (lastSent && String(body.question || '').trim() === lastSent.question) use = lastSent; // 🔁 retry
        if (use) {
          body.attachments = use.attachments;
          lastSent = use;
          if (use === pending) { pending = null; items = []; render(); }
          status('กำลังส่งไฟล์ให้ AI อ่าน… (อาจใช้เวลา 10–40 วินาที)');
          var self = this, args = opts;
          return freshAuth(args.headers).then(function (h) {
            var o = Object.assign({}, args, { headers: h, body: JSON.stringify(body) });
            return origFetch.call(self, url, o).then(function (r) {
              if (r.status !== 401 || !(window.QEAuth && QEAuth.refreshSession)) return r;
              return QEAuth.refreshSession().then(function () { return freshAuth(h); }).then(function (h2) {
                return origFetch.call(self, url, Object.assign({}, o, { headers: h2 }));
              }, function () { return r; });
            });
          });
        }
      }
    } catch (e) { note(e); }
    return origFetch.apply(this, arguments);
  };
  function freshAuth(headers) {
    var h = Object.assign({}, headers || {});
    try {
      if (window.QEAuth && QEAuth.enabled && QEAuth.enabled() && QEAuth.getAccessToken) {
        return Promise.resolve(QEAuth.getAccessToken()).then(function (t) { if (t) h.Authorization = 'Bearer ' + t; return h; }, function () { return h; });
      }
    } catch (_) {}
    return Promise.resolve(h);
  }

  /* ---------------- init ---------------- */
  function init() {
    var ov = $('qeAiOv'), run = $('qeAiRun'), ta = $('qeAiQuestion');
    if (!ov || !run || !ta || btn || $('qeAiAttach')) return;
    var composer = ta.parentNode;

    chips = document.createElement('div');
    chips.className = 'qeai-att-list';
    chips.setAttribute('aria-label', 'ไฟล์แนบ');
    chips.hidden = true;
    composer.insertBefore(chips, ta);

    input = document.createElement('input');
    input.type = 'file'; input.multiple = true; input.hidden = true; input.id = 'qeAiAttachInput';
    input.accept = 'image/*,.pdf,.xlsx,.xlsm,.docx,.csv,.txt,.md,.json,.tsv,.log';
    input.setAttribute('aria-hidden', 'true'); input.tabIndex = -1;
    input.addEventListener('change', function () { addFiles(input.files, 'pick'); input.value = ''; });
    composer.appendChild(input);

    btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'qeAiAttach'; btn.className = 'qeai-copy qeai-mic qeai-att';
    btn.textContent = '📎 แนบ';
    btn.title = 'แนบรูปหรือไฟล์ให้ AI อ่าน (รูป, PDF, Excel .xlsx, Word .docx, CSV, TXT) · วางรูปด้วย Ctrl+V หรือลากไฟล์มาวางก็ได้';
    btn.setAttribute('aria-label', 'แนบไฟล์หรือรูปภาพ');
    btn.addEventListener('click', function () { input.click(); });
    var mic = $('qeAiMic');
    composer.insertBefore(btn, mic ? mic.nextSibling : run);

    run.addEventListener('click', beforeSend, true);
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) beforeSend(e); }, true);
    ta.addEventListener('paste', function (e) {
      var cd = e.clipboardData; if (!cd) return;
      var files = [].slice.call(cd.files || []).filter(function (f) { return /^image\//.test(f.type); });
      if (!files.length) return;
      if (!(cd.getData('text/plain') || '').trim()) e.preventDefault();
      addFiles(files, 'paste');
    });
    var md = ov.querySelector('.qeai-md') || ov;
    md.addEventListener('dragover', function (e) { if (e.dataTransfer && [].indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) { e.preventDefault(); md.classList.add('qeai-drop'); } });
    md.addEventListener('dragleave', function (e) { if (e.target === md) md.classList.remove('qeai-drop'); });
    md.addEventListener('drop', function (e) {
      md.classList.remove('qeai-drop');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) { e.preventDefault(); addFiles(e.dataTransfer.files, 'drop'); }
    });
    // 🧹 clear conversation also clears attachments
    var clr = $('qeAiClear'); if (clr) clr.addEventListener('click', function () { items = []; pending = null; lastSent = null; render(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', init);
})();
