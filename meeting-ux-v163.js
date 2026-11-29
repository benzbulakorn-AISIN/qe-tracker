/*! QE Elec. Daily Job Tracker — meeting-ux-v163.js  (แทน meeting-ux-v162.js · โหลดต่อจาก core-v125.min.js · เฉพาะหน้า "🗓️ ประชุม · ลงคนเข้าร่วม" #viewMeet)
    v162: จัดแถวประชุมให้อ่านเป็นประโยคจากซ้ายไปขวา: เวลา → ชื่อประชุม → ห้อง → ใครเข้า → ปุ่ม
      1) ป้ายสถานะ (🌴 ลา / ⚠ ซ้อน / ✉ อีเมล) ย้ายลง "บรรทัดที่สอง" ของแถว ตัวเล็ก — ไม่แย่งที่ชื่อประชุม (ชื่อใช้ความกว้างเต็ม ≤ 2 บรรทัด ชี้เมาส์ดูเต็ม)
      2) ป้าย "<ชื่อ> อบรม/ลา" ที่ซ้ำทุกแถว (คนลาทั้งวัน) ถูกรวมเป็นป้ายเดียวต่อแถว แทนการขึ้นยาวหลายป้ายซ้อนกัน
      3) ปุ่มชื่อผู้เข้าร่วม 3 สถานะชัดเจน (ขนาดเท่ากันทุกปุ่ม · ไม่ขีดฆ่า): ⚪ ยังไม่เลือก (ขอบ) · ✅ เลือกแล้ว (ทึบสีประจำคน + เครื่องหมายถูก) · 🌴 ลา (เทาจาง + ไอคอน)
         คนลา "กดได้" — กดแล้วขึ้นเตือน "ลา… ยืนยันลงชื่อ?" ก่อน (ลาครึ่งวันยังเข้าได้) ใช้หน้าต่างยืนยันเดิมของระบบ
      4) ห้องประชุม: ไอคอน 📍 นำหน้า + ช่องกว้างพอ (ชี้เมาส์ดูเต็ม)
      5) ปุ่มท้ายแถว: [✎ แก้ไข] + เมนู [⋯] (⧉ คัดลอก · 🗑 ลบ — 🗑 สีแดงล่างสุด)
      6) แถบบนสุด: เหลือ [◀][วันที่][▶][วันนี้] [วัน|สัปดาห์] [กะทัดรัด|ปกติ] [+ เพิ่มประชุม] [📋 คัดลอกข้อความ Schedule] [⋯]
         ปุ่มอื่น (เชื่อม Outlook · นำเข้า · วางจากอีเมล · ตั้งค่าทีม · ถังขยะ · JSON · 📁 · ใส่ @) ย้ายเข้าเมนู [⋯] — ปุ่มเดิม ID/ตัวรับคลิกเดิมครบ
      7) ข้อความ "ยังไม่ได้เชื่อม Outlook" เหลือแถบเตือนบางแถบเดียว
      8) แถว "เลือกทั้งหมด / ลบที่เลือก" ซ่อนไว้ จนกว่าจะติ๊กเลือกอย่างน้อย 1 รายการ
      9) ไทม์ไลน์: แก้เลขแกนเวลาที่หมุนเป็นแนวตั้ง · พับ/กางได้
    v163: แถวประชุมกระชับแบบตาราง Excel — เห็นทั้ง 8 ประชุมในจอเดียว (แถวละ ~46px จาก ~95px)
      1) แถวเดียวจบ: เวลา │ ชื่อประชุม (≤2 บรรทัด) │ ป้ายสถานะ │ 📍ห้อง │ ชื่อคน │ ✎ ⋯ — ป้ายย่อเป็นชิปสั้น: 🌴 N (ลา) · ⚠ ซ้อน N · ✉ (รายละเอียด/ชื่อคนอยู่ใน tooltip และบนปุ่มชื่อคนที่มี 🌴 อยู่แล้ว)
      2) ปุ่มชื่อคนเล็กลง (สูง 28px) · ปุ่ม ✎ เหลือไอคอน (มี tooltip) · ช่องห้องแคบลง
      3) ไทม์ไลน์ซ่อนเป็นค่าเริ่มต้น (กด ⏱ แสดงไทม์ไลน์ ได้ · จำค่าด้วย key ใหม่ qe163_tl_open)
      4) การ์ดคน 4 ใบด้านบน + แถบเตือน Outlook + ช่องไฟระหว่างหัว กระชับขึ้น
      จอ ≤1290px กลับไปเป็นแถวสองบรรทัดเพื่อไม่ให้แน่นเกิน
    ย้าย/ซ่อน/จัดเรียงองค์ประกอบเดิม (ไม่คัดลอก — ปุ่ม/ช่อง/ตัวรับเหตุการณ์ของ core ครบ) — ไม่แตะข้อมูลประชุม / การลงชื่อ / ซิงก์ Outlook / อีเมลอัตโนมัติ / ถังขยะ / Cloud / LINE / Teams
    ไม่มี network และไม่มี dependency ภายนอก */
(function () {
  "use strict";
  if (window.__QE163_MEETING_UX) return;
  window.__QE163_MEETING_UX = true;
  window.__QE162_MEETING_UX = true;

  var D = document, V = null, busy = false, raf = 0, tlOpen = true;
  var LS_TL = "qe163_tl_open";
  function $(id) { return D.getElementById(id); }
  function diag(e) { try { window.QE86Diagnostics && window.QE86Diagnostics.capture(e, "meeting-ux-v163"); } catch (_) {} }
  function el(tag, cls, text) { var n = D.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function txt(n) { return String((n && n.textContent) || "").replace(/\s+/g, " ").trim(); }
  tlOpen = false; try { tlOpen = localStorage.getItem(LS_TL) === "1"; } catch (_) {}

  /* ---------- CSS ---------- */
  var P = "#viewMeet ";
  var CSS = [
    /* แถบบนสุด */
    P + ".mg-bar{gap:6px 8px!important}",
    P + ".mg-bar>.m162-hide{display:none!important}",
    P + ".m162-more{position:relative;margin-left:auto}",
    P + ".m162-more>summary{list-style:none;display:inline-flex;align-items:center;justify-content:center;min-width:38px;min-height:36px;padding:0 10px;border:1px solid var(--line,#cbd5e1);border-radius:10px;background:var(--card,#fff);color:var(--txt,#1e293b);font-size:18px;font-weight:900;cursor:pointer;user-select:none}",
    P + ".m162-more>summary::-webkit-details-marker{display:none}",
    P + ".m162-more[open]>summary{border-color:var(--pri,#6d28d9)}",
    P + ".m162-more>summary:focus-visible{outline:3px solid var(--ring,#93c5fd);outline-offset:2px}",
    P + ".m162-pop{position:absolute;right:0;top:calc(100% + 6px);z-index:70;display:flex;flex-direction:column;gap:2px;min-width:250px;max-height:70vh;overflow:auto;padding:6px;border:1px solid var(--line,#cbd5e1);border-radius:12px;background:var(--pop,var(--card,#fff));box-shadow:0 12px 32px rgba(15,23,42,.25)}",
    P + ".m162-pop>*{display:flex!important;align-items:center;justify-content:flex-start!important;gap:8px;width:100%;min-height:38px;margin:0!important;padding:6px 12px!important;border:0!important;border-radius:8px!important;background:transparent!important;color:var(--txt,#1e293b)!important;font-size:13.5px!important;font-weight:600;text-align:left;box-shadow:none!important;animation:none!important;cursor:pointer;box-sizing:border-box}",
    P + ".m162-pop>*:hover{background:var(--soft2,#f1f5f9)!important}",
    P + ".m162-pop hr{min-height:0;height:1px;padding:0!important;margin:4px 0!important;border-top:1px solid var(--line,#cbd5e1)!important}",
    P + ".m162-pop input[type=checkbox]{width:18px;height:18px;margin:0}",
    /* แถบเตือน Outlook */
    P + ".mg-ol.m162-ol{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin:0 0 8px;padding:6px 12px;border:1px solid #f59e0b;border-radius:10px;background:rgba(245,158,11,.12);font-size:12.5px;color:var(--txt,#1e293b)}",
    P + ".mg-ol.m162-ol .btn-g,.mg-ol.m162-ol .btn-p,.mg-ol.m162-ol button{min-height:30px;padding:2px 12px;font-size:12.5px;font-weight:800}",
    /* ไทม์ไลน์ */
    P + ".m162-tlh{display:flex;align-items:center;gap:8px;margin:0 0 6px}",
    P + ".m162-tlh button{min-height:28px!important;padding:1px 10px!important}",
    P + ".m162-tlh button{min-height:32px;padding:2px 12px;border:1px solid var(--line,#cbd5e1);border-radius:999px;background:var(--card,#fff);color:var(--txt,#1e293b);font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}",
    P + ".m162-tlh button:focus-visible{outline:3px solid var(--ring,#93c5fd);outline-offset:2px}",
    P + ".m162-tl-off{display:none!important}",
    P + ".mg-tl-tl{white-space:nowrap!important;writing-mode:horizontal-tb!important;text-orientation:mixed!important;transform:translateX(-50%)!important;overflow:visible}",
    P + ".mg-tl-bar{margin-right:26px!important}",
    P + ".mg-tl-tl:last-of-type{transform:translateX(-85%)!important}",
    /* แถบเลือกทั้งหมด */
    P + ".mg-selbar:not(.on){display:none!important}",
    /* แถวประชุม: บรรทัดเดียวแบบตาราง */
    P + ".mg-list{gap:4px!important}",
    P + ".mg-row{display:grid!important;grid-template-columns:112px minmax(0,1fr) auto 142px auto auto!important;gap:0 10px!important;align-items:center!important;min-height:0!important;padding:5px 10px 5px 36px!important;border-radius:10px!important}",
    P + ".mg-row .mg-t{grid-column:1;grid-row:1;display:flex!important;align-items:baseline;gap:3px;white-space:nowrap;margin:0!important;text-align:left}",
    P + ".mg-row .mg-t *{white-space:nowrap}",
    P + ".mg-row .mg-t b{font-size:13.5px!important}",
    P + ".mg-row .mg-t span{font-size:12px!important}",
    P + ".mg-row .mg-mid{display:contents!important}",
    P + ".mg-row .mg-ti{grid-column:2;grid-row:1;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:13.5px!important;line-height:1.28!important;word-break:normal;overflow-wrap:anywhere;margin:0!important}",
    P + ".mg-row .mg-sub{grid-column:3;grid-row:1;display:flex!important;flex-wrap:nowrap!important;flex-direction:row!important;align-items:center;justify-content:flex-end;gap:4px!important;margin:0!important;max-width:none!important;font-size:11px!important}",
    P + ".mg-row .mg-sub .mg-room{display:none!important}",
    P + ".mg-row .m162-room{grid-column:4;grid-row:1;align-self:center;display:flex;align-items:center;gap:3px;min-width:0}",
    P + ".mg-row .m162-room::before{content:'📍';font-size:12px;flex:0 0 auto}",
    P + ".mg-row .m162-room .mg-room{display:block!important;width:100%!important;min-width:0!important;max-width:100%!important;height:28px;padding:1px 7px!important;font-size:12px!important;box-sizing:border-box}",
    P + ".mg-row .mg-who{grid-column:5;grid-row:1;display:flex!important;flex-wrap:nowrap!important;gap:4px!important;align-items:center}",
    P + ".mg-row .m162-ac{grid-column:6;grid-row:1;display:flex;align-items:center;gap:4px}",
    P + ".mg-row .m162-ac .mg-ac.m162-hide,#viewMeet .m162-hide{display:none!important}",
    P + ".mg-row .mg-sub .mg-bad,.mg-row .mg-sub .mg-un,.mg-row .mg-sub .mg-src,.mg-row .mg-sub .m162-lv{font-size:11px!important;padding:0 7px!important;line-height:1.55!important;white-space:nowrap;flex:0 0 auto}",
    P + ".mg-row .m162-lv{display:inline-block;border-radius:99px;font-weight:800;background:rgba(245,158,11,.20);color:var(--t-warn,#a16207)}",
    P + ".mg-row .m162-lvx{display:none!important}",
    /* การ์ดคน / แถบเตือน */
    P + ".m163-pc{gap:6px!important;margin:0 0 6px!important}",
    P + ".m163-pc>*{padding:4px 10px!important;min-height:0!important;gap:6px!important;row-gap:0!important}",
    P + ".mg-ol.m162-ol{padding:3px 10px!important;margin:0 0 6px!important}",
    P + ".mg-bar{margin-bottom:8px!important}",
    /* ปุ่มชื่อคน: 3 สถานะ ขนาดเท่ากัน */
    P + ".mg-ch{display:inline-flex!important;align-items:center;justify-content:center;gap:4px;min-width:44px;height:28px;padding:0 8px!important;border-width:2px!important;border-style:solid!important;font-size:12px!important;font-weight:800!important;text-decoration:none!important;opacity:1!important;white-space:nowrap;box-sizing:border-box}",
    P + ".mg-ch.inv:not(.on):not(.al){border-style:solid!important}",
    P + ".mg-ch.on::before{content:'✓';font-weight:900;margin-right:1px}",
    P + ".mg-ch.al{background:transparent!important;border-style:dashed!important}",
    P + ".mg-ch.all{min-width:38px}",
    P + ".mg-ch.lv{text-decoration:none!important;background:color-mix(in srgb,var(--mut,#64748b) 14%,var(--card,#fff))!important;border-color:color-mix(in srgb,var(--mut,#64748b) 45%,transparent)!important;color:var(--mut,#64748b)!important;box-shadow:none!important}",
    P + ".mg-ch.lv.on{background:color-mix(in srgb,var(--pc,var(--pri)) 55%,var(--card,#fff))!important;color:var(--txt,#1e293b)!important}",
    P + ".mg-ch:focus-visible,.mg-ac button:focus-visible,.m162-ac button:focus-visible{outline:3px solid var(--ring,#93c5fd);outline-offset:2px}",
    /* ปุ่มท้ายแถว */
    P + ".m162-ac .m162-edit{display:inline-flex;align-items:center;gap:4px;min-width:30px;min-height:28px;padding:2px 7px;border:1px solid var(--line,#cbd5e1);border-radius:8px;background:var(--card,#fff);color:var(--txt,#1e293b);font:inherit;font-size:13px;font-weight:700;cursor:pointer}",
    P + ".m162-ac .m162-edit:hover{border-color:var(--pri,#6d28d9)}",
    P + ".m162-rowmore{position:relative}",
    P + ".m162-rowmore>summary{list-style:none;display:inline-flex;align-items:center;justify-content:center;min-width:30px;min-height:28px;padding:0 6px;border:1px solid var(--line,#cbd5e1);border-radius:8px;background:var(--card,#fff);color:var(--txt,#1e293b);font-size:15px;font-weight:900;cursor:pointer;user-select:none}",
    P + ".m162-rowmore>summary::-webkit-details-marker{display:none}",
    P + ".m162-rowmore[open]>summary{border-color:var(--pri,#6d28d9)}",
    P + ".m162-rowmore>summary:focus-visible{outline:3px solid var(--ring,#93c5fd);outline-offset:2px}",
    ".m162-rpop{position:fixed;z-index:10030;display:flex;flex-direction:column;gap:2px;min-width:190px;padding:6px;border:1px solid var(--line,#cbd5e1);border-radius:12px;background:var(--pop,var(--card,#fff));box-shadow:0 12px 30px rgba(15,23,42,.22);visibility:hidden}",
    ".m162-rowmore[open] .m162-rpop.m162-placed{visibility:visible}",
    ".m162-rpop>button{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:8px;width:100%!important;min-height:38px!important;margin:0!important;padding:6px 12px!important;border:0!important;border-radius:8px!important;background:transparent!important;color:var(--txt,#1e293b)!important;font-size:13.5px!important;font-weight:600!important;text-align:left!important;box-shadow:none!important;white-space:nowrap!important}",
    ".m162-rpop>button:hover{background:var(--soft2,#f1f5f9)!important}",
    ".m162-rpop>button.m162-danger{margin-top:4px!important;border-top:1px solid var(--line,#cbd5e1)!important;border-radius:0 0 8px 8px!important;color:var(--t-dang,#b91c1c)!important}",
    /* จอแคบ ≤1290px → สองบรรทัด */
    "@media(max-width:1290px){" + P + ".mg-row{grid-template-columns:100px minmax(0,1fr) auto!important;gap:2px 10px!important;padding:7px 10px 7px 34px!important}" + P + ".mg-row .mg-t{grid-row:1/3}" + P + ".mg-row .mg-sub{grid-column:2;grid-row:2;justify-content:flex-start;flex-wrap:wrap!important}" + P + ".mg-row .m162-room{grid-column:2;grid-row:3}" + P + ".mg-row .mg-who{grid-column:2/4;grid-row:4;flex-wrap:wrap!important}" + P + ".mg-row .m162-ac{grid-column:3;grid-row:1/3}}",
    "@media(max-width:700px){" + P + ".mg-row{grid-template-columns:78px minmax(0,1fr)!important;padding-left:32px!important}" + P + ".mg-row .m162-ac{grid-column:2;grid-row:5;justify-content:flex-end}" + P + ".mg-row .m162-room{grid-column:2}" + P + ".mg-row .mg-who{grid-column:1/-1}}",
    "@media print{" + P + ".m162-more,.m162-rowmore{display:none!important}}"
  ].join("\n");
  function injectCss() {
    if ($("qe163Css")) return;
    var st = D.createElement("style"); st.id = "qe163Css"; st.textContent = CSS; D.head.appendChild(st);
  }

  /* ---------- แถบบนสุด: เหลือปุ่มหลัก ที่เหลือเข้าเมนู ⋯ ---------- */
  var KEEP_BAR = /^(◀|▶|วันนี้|วัน|สัปดาห์|กะทัดรัด|ปกติ|\W*เพิ่มประชุม|\W*คัดลอกข้อความ\s*Schedule)/;
  function isKeep(n) {
    if (n.matches && n.matches("input[type=date],.mg-seg,.mg-sep,.mg-grow,.m162-more")) return true;
    if (n.tagName === "BUTTON" || n.tagName === "LABEL") { var t = txt(n); if (/^\W*(ใส่\s*@)/.test(t)) return false; return KEEP_BAR.test(t); }
    return false;
  }
  function tidyBar() {
    var bar = V.querySelector(".mg-bar"); if (!bar || bar.__m162) { if (bar) refreshMore(bar); return; }
    bar.__m162 = true;
    var more = el("details", "m162-more");
    more.innerHTML = '<summary aria-label="เมนูเพิ่มเติม" title="เมนูเพิ่มเติม">⋯</summary><div class="m162-pop" role="menu"></div>';
    var pop = more.querySelector(".m162-pop");
    Array.prototype.slice.call(bar.children).forEach(function (n) {
      if (n === more || isKeep(n)) return;
      if (n.matches && n.matches(".mg-sep,.mg-grow")) { n.classList.add("m162-hide"); return; }
      n.setAttribute("role", "menuitem"); pop.appendChild(n);
    });
    // กลุ่มปุ่มที่อยู่ในกล่องย่อย (เช่น .mg-bar > span > button)
    Array.prototype.slice.call(bar.querySelectorAll(":scope > span:not(.mg-seg):not(.mg-grow):not(.mg-sep)")).forEach(function (sp) {
      Array.prototype.slice.call(sp.querySelectorAll("button,label")).forEach(function (b) { if (!isKeep(b)) pop.appendChild(b); });
    });
    var hr = D.createElement("hr"); pop.insertBefore(hr, pop.firstChild); if (pop.children.length < 2) hr.remove();
    bar.appendChild(more);
  }
  function refreshMore(bar) {
    var more = bar.querySelector(".m162-more"), pop = more && more.querySelector(".m162-pop"); if (!pop) return;
    Array.prototype.slice.call(bar.children).forEach(function (n) {
      if (n === more || n.classList.contains("m162-hide") || isKeep(n)) return;
      if (n.matches && n.matches(".mg-sep,.mg-grow")) { n.classList.add("m162-hide"); return; }
      n.setAttribute("role", "menuitem"); pop.appendChild(n);
    });
    if (more.parentNode === bar && bar.lastElementChild !== more) bar.appendChild(more);
  }

  function tidyPeople() {
    var cand = null, all = V.querySelectorAll("div,section");
    for (var i = 0; i < all.length; i++) {
      var n = all[i];
      if (n.closest(".mg-list,.mg-bar,.mg-tl,.m162-more,.mg-selbar")) continue;
      var t = txt(n);
      if (/Earn/.test(t) && /Natcha/.test(t) && /Mana/.test(t) && /Benz/.test(t) && /ชม\./.test(t) && /ประชุม/.test(t) && t.length < 600) cand = n;
    }
    if (cand && !cand.classList.contains("m163-pc")) cand.classList.add("m163-pc");
  }
  function tidyHead() {
    tidyPeople();
    var ol = V.querySelector(".mg-ol");
    if (ol && !ol.classList.contains("m162-ol")) ol.classList.add("m162-ol");
    var tl = V.querySelector(".mg-tl");
    if (tl) {
      var h = V.querySelector(".m162-tlh");
      if (!h) {
        h = el("div", "m162-tlh");
        var b = el("button", null, tlOpen ? "⏱ ซ่อนไทม์ไลน์" : "⏱ แสดงไทม์ไลน์"); b.type = "button"; b.setAttribute("aria-expanded", String(tlOpen));
        b.addEventListener("click", function () {
          tlOpen = !tlOpen; try { localStorage.setItem(LS_TL, tlOpen ? "1" : "0"); } catch (_) {}
          b.textContent = tlOpen ? "⏱ ซ่อนไทม์ไลน์" : "⏱ แสดงไทม์ไลน์"; b.setAttribute("aria-expanded", String(tlOpen));
          var t2 = V.querySelector(".mg-tl"); if (t2) t2.classList.toggle("m162-tl-off", !tlOpen);
        });
        h.appendChild(b); tl.parentNode.insertBefore(h, tl);
      }
      tl.classList.toggle("m162-tl-off", !tlOpen);
    }
  }

  /* ---------- แถวประชุม ---------- */
  function lvPersonsOf(row) {
    var names = [];
    Array.prototype.forEach.call(row.querySelectorAll(".mg-sub .mg-bad,.mg-sub [class*=bad],.mg-sub .mg-flag"), function (n) {
      var t = txt(n), m = /^\W*([^\s]+)\s*(ลา|อบรม|ไปข้างนอก|อบรม\/ไปข้างนอก|ลาครึ่งวัน)/.exec(t);
      if (m && names.indexOf(m[1]) < 0 && !/ซ้อน/.test(t)) names.push(m[1]);
    });
    return names;
  }
  function tidyRow(row) {
    if (row.__m162) { syncChips(row); return; }
    var sub = row.querySelector(".mg-sub"), who = row.querySelector(".mg-who"), ac = row.querySelector(".mg-ac"), ti = row.querySelector(".mg-ti");
    if (!sub || !who || !ac) return;
    row.__m162 = true;
    if (ti && !ti.title) ti.title = txt(ti);
    // ห้อง: ย้ายช่องกรอกออกมาเป็นคอลัมน์ของมันเอง (ย้าย ไม่คัดลอก → ตัวรับเหตุการณ์เดิมของ core อยู่ครบ)
    var room = sub.querySelector(".mg-room");
    if (room) {
      var w = el("div", "m162-room");
      room.parentNode.insertBefore(w, room); w.appendChild(room);
      row.insertBefore(w, who);
      if (!room.title) room.title = room.value || room.placeholder || "ห้องประชุม";
      room.addEventListener("input", function () { room.title = room.value || "ห้องประชุม"; });
    }
    // ป้ายสถานะ → ชิปสั้น: 🌴 N · ⚠ ซ้อน N · ✉ (รายละเอียดอยู่ใน tooltip)
    var all = Array.prototype.slice.call(sub.children).filter(function (n) { return !n.classList.contains("mg-room") && !n.classList.contains("m162-room"); });
    var lvBadges = all.filter(function (n) { return /(ลา|อบรม|ไปข้างนอก|ไม่อยู่)/.test(txt(n)) && !/ซ้อน/.test(txt(n)) && !/อีเมล/.test(txt(n)); });
    if (lvBadges.length) {
      var names = [], det = [];
      lvBadges.forEach(function (n) { var t = txt(n); det.push(t); var m = /^\W*([^\s]+)/.exec(t); if (m && names.indexOf(m[1]) < 0) names.push(m[1]); });
      var sum = el("span", "m162-lv", "🌴 " + names.length); sum.title = "ไม่อยู่: " + names.join(", ") + "\n" + det.join("\n");
      lvBadges[0].parentNode.insertBefore(sum, lvBadges[0]);
      lvBadges.forEach(function (n) { n.classList.add("m162-lvx"); });
    }
    all.forEach(function (n) {
      var t = txt(n);
      if (/ซ้อน/.test(t) && !n.__m163) {
        n.__m163 = true; n.title = t;
        var list = (/[:：]\s*(.+)$/.exec(t) || [])[1], k = list ? list.split(/[,،、]\s*/).filter(Boolean).length : 0;
        n.textContent = "⚠ ซ้อน" + (k ? " " + k : "");
      } else if (/(^|\s)อีเมล/.test(t) && !n.__m163) {
        n.__m163 = true; n.title = "ที่มา: อีเมล"; n.textContent = "✉";
      }
    });
    // ปุ่มท้ายแถว → [✎ แก้ไข] + [⋯]
    var btns = Array.prototype.slice.call(ac.querySelectorAll("button"));
    if (btns.length >= 2) {
      var box = el("div", "m162-ac"), edit = null, rest = [];
      btns.forEach(function (b) {
        var t = (txt(b) + " " + (b.title || "") + " " + (b.getAttribute("aria-label") || "")).trim();
        if (!edit && /(✎|✏|แก้ไข|edit)/i.test(t) && !/ลบ|🗑/.test(t)) edit = b; else rest.push(b);
      });
      if (edit) {
        var tt = edit.title || "แก้ไขประชุม"; edit.classList.add("m162-edit");
        edit.textContent = ""; edit.appendChild(el("span", null, "✎")); edit.appendChild(el("span", null, "แก้ไข"));
        edit.title = tt; edit.setAttribute("aria-label", tt); box.appendChild(edit);
      }
      if (rest.length) {
        var det = el("details", "m162-rowmore"), sm = el("summary", null, "⋯"); sm.title = "เพิ่มเติม"; sm.setAttribute("aria-label", "เมนูเพิ่มเติมของประชุมนี้");
        var pp = el("div", "m162-rpop"); pp.setAttribute("role", "menu"); var del = [];
        rest.forEach(function (b) {
          var full = txt(b), icon = (/^\S+/.exec(full) || ["•"])[0], name = (b.title || b.getAttribute("aria-label") || "").replace(/\s*\(.*$/, "");
          var isDel = /🗑|ลบ/.test(full + name);
          b.textContent = icon + "  " + (name || (isDel ? "ลบ" : /⧉|คัดลอก/.test(full) ? "คัดลอก" : "เพิ่มเติม")); b.setAttribute("role", "menuitem");
          if (isDel) { b.classList.add("m162-danger"); del.push(b); } else pp.appendChild(b);
        });
        del.forEach(function (b) { pp.appendChild(b); });
        det.appendChild(sm); det.appendChild(pp); box.appendChild(det);
      }
      ac.classList.add("m162-hide");
      row.appendChild(box);
      box.appendChild(ac);   // เก็บกล่องเดิมไว้ใน DOM (ซ่อน) เพื่อให้ตัวรับเหตุการณ์ที่ผูกกับ .mg-ac ยังหาเจอ
    }
    syncChips(row);
  }
  function syncChips(row) {
    Array.prototype.forEach.call(row.querySelectorAll(".mg-ch"), function (c) {
      if (c.classList.contains("lv") && !c.title) c.title = "คนนี้ลา/อบรม — กดเพื่อลงชื่อได้ (จะถามยืนยันก่อน)";
      c.setAttribute("aria-pressed", c.classList.contains("on") ? "true" : "false");
    });
  }

  function placePop(det) {
    var pop = det.querySelector(".m162-rpop"), sum = det.querySelector("summary"); if (!pop || !sum) return;
    pop.classList.remove("m162-placed");
    var r = sum.getBoundingClientRect(), vw = D.documentElement.clientWidth, vh = window.innerHeight, w = pop.offsetWidth, h = pop.offsetHeight;
    var left = Math.max(8, Math.min(vw - 8 - w, r.right - w)), top = r.bottom + 4;
    if (top + h > vh - 8) top = Math.max(8, r.top - 4 - h);
    pop.style.left = Math.round(left) + "px"; pop.style.top = Math.round(top) + "px"; pop.classList.add("m162-placed");
  }
  function closePops(except) {
    Array.prototype.forEach.call(D.querySelectorAll("#viewMeet .m162-rowmore[open],#viewMeet .m162-more[open]"), function (o) { if (o !== except) o.open = false; });
  }

  /* ---------- ลาแต่กดได้: ขึ้นเตือนยืนยันก่อน ---------- */
  function confirmDlg(msg, okTxt) {
    return new Promise(function (res) {
      var ov = el("div"), box = el("div");
      ov.style.cssText = "position:fixed;inset:0;z-index:10080;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px";
      box.style.cssText = "width:100%;max-width:420px;padding:18px 20px;border:1px solid var(--line,#cbd5e1);border-radius:16px;background:var(--pop,#fff);color:var(--txt,#1e293b);box-shadow:0 24px 70px rgba(0,0,0,.4);font-size:14px;line-height:1.6";
      box.setAttribute("role", "alertdialog"); box.setAttribute("aria-modal", "true");
      var m = el("div", null, msg); m.style.cssText = "white-space:pre-wrap;margin-bottom:14px";
      var row = el("div"); row.style.cssText = "display:flex;gap:8px;justify-content:flex-end";
      var no = el("button", "btn-g", "ยกเลิก"), ok = el("button", "btn-p", okTxt || "ตกลง"); no.type = ok.type = "button";
      var done = function (v) { D.removeEventListener("keydown", kd, true); ov.remove(); res(v); };
      var kd = function (e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); done(false); } };
      no.onclick = function () { done(false); }; ok.onclick = function () { done(true); };
      D.addEventListener("keydown", kd, true);
      row.appendChild(no); row.appendChild(ok); box.appendChild(m); box.appendChild(row); ov.appendChild(box); D.body.appendChild(ov); ok.focus();
    });
  }
  var passLv = false;
  function onChipClick(e) {
    var c = e.target && e.target.closest && e.target.closest("#viewMeet .mg-ch.lv");
    if (!c || passLv || c.classList.contains("on")) return;      // ถอดชื่อออก (กดซ้ำ) ไม่ต้องถาม
    var row = c.closest(".mg-row"), who = txt(c).replace(/[🌴✓]/g, "").trim() || "คนนี้", t = row && row.querySelector(".mg-ti");
    e.preventDefault(); e.stopImmediatePropagation();
    confirmDlg("🌴 " + who + " ลา/อบรม/ไปข้างนอกในวันนี้\nยืนยันลงชื่อเข้าประชุม" + (t ? "\n“" + txt(t).slice(0, 80) + "”" : "") + " ?\n(ถ้าลาครึ่งวัน หรือเข้าประชุมได้ ให้กด “ลงชื่อ”)", "ลงชื่อ").then(function (ok) {
      if (!ok) return;
      passLv = true; try { c.click(); } finally { passLv = false; }
    });
  }

  /* ---------- รวม ---------- */
  function run() {
    if (busy || !V) return;
    busy = true;
    try {
      tidyBar(); tidyHead();
      Array.prototype.forEach.call(V.querySelectorAll(".mg-list .mg-row"), tidyRow);
    } catch (e) { diag(e); }
    finally { busy = false; }
  }
  function schedule() { if (raf) return; raf = (window.requestAnimationFrame || setTimeout)(function () { raf = 0; run(); }); }

  function boot() {
    V = $("viewMeet");
    if (!V) return false;
    injectCss();
    new MutationObserver(schedule).observe(V, { childList: true, subtree: true });
    D.addEventListener("click", onChipClick, true);
    D.addEventListener("toggle", function (e) {
      var d = e.target; if (!d || !d.classList) return;
      if (d.classList.contains("m162-rowmore")) { if (d.open) { closePops(d); placePop(d); } }
      else if (d.classList.contains("m162-more")) { if (d.open) closePops(d); }
    }, true);
    D.addEventListener("click", function (e) {
      var inRow = e.target && e.target.closest && e.target.closest("#viewMeet .m162-rowmore"), inMore = e.target && e.target.closest && e.target.closest("#viewMeet .m162-more");
      var item = e.target && e.target.closest && e.target.closest(".m162-rpop>button,.m162-pop>*:not(hr)");
      if (item && !(item.tagName === "INPUT")) { setTimeout(function () { closePops(null); }, 0); return; }
      if (!inRow && !inMore) closePops(null);
    });
    window.addEventListener("scroll", function () { closePops(null); }, { passive: true, capture: true });
    window.addEventListener("resize", function () { closePops(null); });
    D.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var o = D.querySelector("#viewMeet .m162-rowmore[open],#viewMeet .m162-more[open]");
      if (o) { o.open = false; var s = o.querySelector("summary"); if (s) s.focus(); e.preventDefault(); }
    }, true);
    run();
    [500, 1500].forEach(function (ms) { setTimeout(schedule, ms); });
    window.QE163MeetingUX = Object.freeze({ version: "v163", refresh: run });
    return true;
  }
  function start() { if (!boot()) { var n = 0, t = setInterval(function () { if (boot() || ++n > 80) clearInterval(t); }, 250); } }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start, { once: true }); else start();
})();
