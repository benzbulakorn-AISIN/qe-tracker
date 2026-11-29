/*! QE Elec. Daily Job Tracker — meeting-ux-v164.js  (แทน meeting-ux-v162/v163.js · โหลดต่อจาก core-v125.min.js · เฉพาะหน้า "🗓️ ประชุม · ลงคนเข้าร่วม" #viewMeet)
    v162: ป้ายสถานะไม่เบียดชื่อประชุม · ปุ่มชื่อคน 3 สถานะ · ปุ่มท้ายแถว [✎]+[⋯] · แถบบนสุดเหลือปุ่มหลัก + เมนู [⋯] · แถบเลือกทั้งหมดซ่อนจนกว่าจะติ๊ก
    v163: แถวกระชับบรรทัดเดียวแบบตาราง · ป้ายเป็นชิปสั้น (🌴 N · ⚠ ซ้อน N · ✉) · ไทม์ไลน์ซ่อนเป็นค่าเริ่มต้น
    v164: 1) คนที่ลา / อบรม / ไปข้างนอก "เข้าร่วมไม่ได้อัตโนมัติ"
             - ปุ่มชื่อคนนั้นกดไม่ได้ (เทา + 🌴 + tooltip "ลา/อบรม — ไม่สามารถเข้าร่วมได้")
             - ถ้าคนนั้นถูกลงชื่อไว้ในประชุมวันนั้นอยู่แล้ว → ถอดชื่อออกให้เอง 1 ครั้งต่อรายการ ผ่านปุ่มเดิมของ core (บันทึก/ซิงก์ตามปกติ) แล้วแจ้งผลด้วย toast
               ปิดการถอดชื่ออัตโนมัติ: เปลี่ยน AUTO_UNASSIGN เป็น false ด้านล่าง (ปุ่มจะยังกดไม่ได้)
             - (เลิกใช้กล่องถามยืนยันของ v162)
          2) ตารางจัดคอลัมน์ตรงกันทุกแถว เป็นแนวตั้งมีเส้นคั่น: เวลา │ ประชุม │ สถานะ │ ห้อง │ ผู้เข้าร่วม │ ปุ่ม
             - กำหนดความกว้างคอลัมน์ตายตัวเท่ากันทุกแถว · ป้ายสถานะมีช่องประจำ (🌴 · ⚠ · ✉) ไม่เลื่อนตามกัน
             - ปุ่มชื่อคนกว้างเท่ากันทุกปุ่ม → ชื่อคนเรียงตรงเป็นคอลัมน์
             - แถวหัวตาราง (เวลา / ประชุม / สถานะ / ห้อง / ผู้เข้าร่วม) ตรงกับคอลัมน์ด้านล่าง
    ย้าย/ซ่อน/จัดเรียงองค์ประกอบเดิม (ไม่คัดลอก — ปุ่ม/ช่อง/ตัวรับเหตุการณ์ของ core ครบ) — ไม่แตะข้อมูลประชุมนอกจากการถอดชื่อคนลาด้านบน / ซิงก์ Outlook / อีเมลอัตโนมัติ / ถังขยะ / Cloud / LINE / Teams
    ไม่มี network และไม่มี dependency ภายนอก */
(function () {
  "use strict";
  if (window.__QE164_MEETING_UX) return;
  window.__QE164_MEETING_UX = true;
  window.__QE163_MEETING_UX = window.__QE162_MEETING_UX = true;

  /* ===== ตั้งค่า ===== */
  var AUTO_UNASSIGN = true;      // ถอดชื่อคนลา/อบรมออกจากประชุมที่ถูกลงชื่อไว้ให้อัตโนมัติ
  var CHIP_W = 62;               // ความกว้างปุ่มชื่อคน (px)
  var ALL_W = 44;                // ปุ่ม All

  var D = document, V = null, busy = false, raf = 0, tlOpen = false, passAuto = false, unTimer = 0;
  var LS_TL = "qe163_tl_open";
  var tried = {}, doneN = 0, doneNames = {};
  function $(id) { return D.getElementById(id); }
  function diag(e) { try { window.QE86Diagnostics && window.QE86Diagnostics.capture(e, "meeting-ux-v164"); } catch (_) {} }
  function el(tag, cls, text) { var n = D.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function txt(n) { return String((n && n.textContent) || "").replace(/\s+/g, " ").trim(); }
  function say(m, c) { try { toast(m, c); } catch (_) {} }
  try { tlOpen = localStorage.getItem(LS_TL) === "1"; } catch (_) {}

  /* ---------- CSS ---------- */
  var P = "#viewMeet ";
  var LINE = "1px solid var(--line,#d6d3e6)";
  var CSS = [
    /* แถบบนสุด */
    P + ".mg-bar{gap:6px 8px!important;margin-bottom:8px!important}",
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
    P + ".mg-ol.m162-ol{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin:0 0 6px;padding:3px 10px;border:1px solid #f59e0b;border-radius:10px;background:rgba(245,158,11,.12);font-size:12.5px;color:var(--txt,#1e293b)}",
    P + ".mg-ol.m162-ol .btn-g,.mg-ol.m162-ol .btn-p,.mg-ol.m162-ol button{min-height:28px;padding:1px 12px;font-size:12.5px;font-weight:800}",
    P + ".m163-pc{gap:6px!important;margin:0 0 6px!important}",
    P + ".m163-pc>*{padding:4px 10px!important;min-height:0!important;gap:6px!important;row-gap:0!important}",
    /* ไทม์ไลน์ */
    P + ".m162-tlh{display:flex;align-items:center;gap:8px;margin:0 0 6px}",
    P + ".m162-tlh button{min-height:28px;padding:1px 10px;border:1px solid var(--line,#cbd5e1);border-radius:999px;background:var(--card,#fff);color:var(--txt,#1e293b);font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}",
    P + ".m162-tlh button:focus-visible{outline:3px solid var(--ring,#93c5fd);outline-offset:2px}",
    P + ".m162-tl-off{display:none!important}",
    P + ".mg-tl-tl{white-space:nowrap!important;writing-mode:horizontal-tb!important;text-orientation:mixed!important;transform:translateX(-50%)!important;overflow:visible}",
    P + ".mg-tl-bar{margin-right:26px!important}",
    P + ".mg-tl-tl:last-of-type{transform:translateX(-85%)!important}",
    P + ".mg-selbar:not(.on){display:none!important}",
    /* ===== ตาราง: คอลัมน์ตายตัวเท่ากันทุกแถว (กว้างตัวแปรตามจำนวนคน) ===== */
    P + "{--m-who:calc(var(--m-n,4) * " + CHIP_W + "px + var(--m-n,4) * 4px + " + ALL_W + "px + 18px)}",
    P + ".mg-list{gap:0!important;border:" + LINE + ";border-radius:12px;overflow:hidden;background:var(--card,#fff)}",
    P + ".m163-head,.mg-row{display:grid!important;grid-template-columns:104px minmax(0,1fr) 138px 160px var(--m-who) 74px!important;column-gap:0!important;align-items:stretch!important;box-sizing:border-box}",
    P + ".m163-head{margin:0;padding:4px 10px 4px 36px;border:" + LINE + ";border-bottom:2px solid var(--line,#d6d3e6);border-radius:12px 12px 0 0;background:var(--soft2,#f1f5f9);color:var(--mut,#64748b);font-size:11.5px;font-weight:800;letter-spacing:.02em;position:relative}",
    P + ".m163-head>div{padding:0 8px;border-left:" + LINE + ";display:flex;align-items:center;min-height:22px}",
    P + ".m163-head>div:first-child{border-left:0;padding-left:0}",
    P + ".mg-row{min-height:0!important;margin:0!important;padding:0 10px 0 36px!important;border-radius:0!important;border-width:0 0 1px 0!important;border-bottom:" + LINE + "!important;border-left:5px solid var(--rc,var(--line,#d6d3e6))!important;box-shadow:none!important;position:relative}",
    P + ".mg-row:last-child{border-bottom:0!important}",
    P + ".mg-row:hover{background:color-mix(in srgb,var(--pri,#6d28d9) 5%,var(--card,#fff))!important}",
    P + ".mg-row>*{min-width:0}",
    P + ".mg-row .mg-t{grid-column:1;display:flex!important;align-items:center;gap:4px;white-space:nowrap;margin:0!important;padding:5px 8px 5px 0;text-align:left}",
    P + ".mg-row .mg-t *{white-space:nowrap}",
    P + ".mg-row .mg-t b{font-size:13.5px!important}",
    P + ".mg-row .mg-t span{font-size:12px!important}",
    P + ".mg-row .mg-mid{display:contents!important}",
    P + ".mg-row .mg-ti{grid-column:2;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;align-self:center;font-size:13.5px!important;line-height:1.28!important;word-break:normal;overflow-wrap:anywhere;margin:0!important;padding:5px 10px;border-left:" + LINE + ";align-content:center}",
    P + ".mg-row .mg-sub{grid-column:3;display:grid!important;grid-template-columns:44px 58px 30px;gap:0 4px;align-items:center;justify-content:center;margin:0!important;max-width:none!important;padding:5px 8px;border-left:" + LINE + ";font-size:11px!important}",
    P + ".mg-row .mg-sub .mg-room{display:none!important}",
    P + ".mg-row .mg-sub>*{grid-row:1}" + P + ".mg-row .m164-lv{grid-column:1}" + P + ".mg-row .m164-ov{grid-column:2}" + P + ".mg-row .m164-ml{grid-column:3}",
    P + ".mg-row .mg-sub .mg-bad,.mg-row .mg-sub .mg-un,.mg-row .mg-sub .mg-src,.mg-row .mg-sub .m162-lv{font-size:11px!important;padding:0 6px!important;line-height:1.55!important;white-space:nowrap;text-align:center;justify-self:center}",
    P + ".mg-row .m162-lv{display:inline-block;border-radius:99px;font-weight:800;background:rgba(245,158,11,.20);color:var(--t-warn,#a16207)}",
    P + ".mg-row .m162-lvx{display:none!important}",
    P + ".mg-row .m162-room{grid-column:4;align-self:stretch;display:flex;align-items:center;gap:3px;padding:5px 8px;border-left:" + LINE + "}",
    P + ".mg-row .m162-room::before{content:'📍';font-size:12px;flex:0 0 auto}",
    P + ".mg-row .m162-room .mg-room{display:block!important;width:100%!important;min-width:0!important;max-width:100%!important;height:28px;padding:1px 7px!important;font-size:12px!important;box-sizing:border-box}",
    P + ".mg-row .mg-who{grid-column:5;display:flex!important;flex-wrap:nowrap!important;gap:4px!important;align-items:center;padding:5px 8px;border-left:" + LINE + "}",
    P + ".mg-row .m162-ac{grid-column:6;display:flex;align-items:center;justify-content:center;gap:4px;padding:5px 0 5px 8px;border-left:" + LINE + "}",
    P + ".m162-hide{display:none!important}",
    /* ปุ่มชื่อคน: กว้างเท่ากันทุกปุ่ม */
    P + ".mg-ch{display:inline-flex!important;align-items:center;justify-content:center;gap:3px;flex:0 0 " + CHIP_W + "px;width:" + CHIP_W + "px;min-width:0;height:28px;padding:0 4px!important;border-width:2px!important;border-style:solid!important;font-size:12px!important;font-weight:800!important;text-decoration:none!important;opacity:1!important;white-space:nowrap;overflow:hidden;box-sizing:border-box}",
    P + ".mg-ch.all{flex-basis:" + ALL_W + "px;width:" + ALL_W + "px}",
    P + ".mg-ch.inv:not(.on):not(.al){border-style:solid!important}",
    P + ".mg-ch.on::before{content:'✓';font-weight:900;margin-right:1px}",
    P + ".mg-ch.al{background:transparent!important;border-style:dashed!important}",
    /* คนลา/อบรม: เข้าร่วมไม่ได้ */
    P + ".mg-ch.lv{background:color-mix(in srgb,var(--mut,#64748b) 14%,var(--card,#fff))!important;border-color:color-mix(in srgb,var(--mut,#64748b) 40%,transparent)!important;border-style:solid!important;color:var(--mut,#64748b)!important;box-shadow:none!important;pointer-events:none;cursor:not-allowed;text-decoration:none!important}",
    P + ".mg-ch.lv.on{background:color-mix(in srgb,var(--mut,#64748b) 14%,var(--card,#fff))!important}",
    P + ".mg-ch.lv.on::before{content:none}",
    P + ".mg-ch:focus-visible,.m162-ac button:focus-visible{outline:3px solid var(--ring,#93c5fd);outline-offset:2px}",
    /* ปุ่มท้ายแถว */
    P + ".m162-ac .m162-edit{display:inline-flex;align-items:center;justify-content:center;min-width:30px;min-height:28px;padding:2px 7px;border:1px solid var(--line,#cbd5e1);border-radius:8px;background:var(--card,#fff);color:var(--txt,#1e293b);font:inherit;font-size:13px;font-weight:700;cursor:pointer}",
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
    /* จอแคบ ≤1290px → การ์ดสองบรรทัด (ไม่มีหัวตาราง) */
    "@media(max-width:1290px){" + P + ".m163-head{display:none!important}" + P + ".mg-list{border:0;background:transparent;gap:6px!important;overflow:visible}" + P + ".mg-row{grid-template-columns:100px minmax(0,1fr) auto!important;gap:2px 10px!important;padding:7px 10px 7px 34px!important;border:" + LINE + "!important;border-left:5px solid var(--rc,var(--line))!important;border-radius:10px!important;background:var(--card,#fff)}" + P + ".mg-row .mg-t{grid-row:1/3;padding:0}" + P + ".mg-row .mg-ti{grid-column:2;grid-row:1;border-left:0;padding:0}" + P + ".mg-row .mg-sub{grid-column:2;grid-row:2;display:flex!important;flex-wrap:wrap;justify-content:flex-start;border-left:0;padding:0}" + P + ".mg-row .m162-room{grid-column:2;grid-row:3;border-left:0;padding:2px 0}" + P + ".mg-row .mg-who{grid-column:2/4;grid-row:4;flex-wrap:wrap!important;border-left:0;padding:2px 0}" + P + ".mg-row .m162-ac{grid-column:3;grid-row:1/3;border-left:0;padding:0}}",
    "@media(max-width:700px){" + P + ".mg-row{grid-template-columns:78px minmax(0,1fr)!important;padding-left:32px!important}" + P + ".mg-row .m162-ac{grid-column:2;grid-row:5;justify-content:flex-end}" + P + ".mg-row .m162-room{grid-column:2}" + P + ".mg-row .mg-who{grid-column:1/-1}}",
    "@media print{" + P + ".m162-more,.m162-rowmore{display:none!important}}"
  ].join("\n");
  function injectCss() {
    if ($("qe164Css")) return;
    var st = D.createElement("style"); st.id = "qe164Css"; st.textContent = CSS; D.head.appendChild(st);
  }

  /* ---------- แถบบนสุด: เหลือปุ่มหลัก ที่เหลือเข้าเมนู ⋯ ---------- */
  var KEEP_BAR = /^(◀|▶|วันนี้|วัน|สัปดาห์|กะทัดรัด|ปกติ|\W*เพิ่มประชุม|\W*คัดลอกข้อความ\s*Schedule)/;
  function isKeep(n) {
    if (n.matches && n.matches("input[type=date],.mg-seg,.mg-sep,.mg-grow,.m162-more")) return true;
    if (n.tagName === "BUTTON" || n.tagName === "LABEL") { var t = txt(n); if (/^\W*(ใส่\s*@)/.test(t)) return false; return KEEP_BAR.test(t); }
    return false;
  }
  function tidyBar() {
    var bar = V.querySelector(".mg-bar"); if (!bar) return;
    if (bar.__m162) { refreshMore(bar); return; }
    bar.__m162 = true;
    var more = el("details", "m162-more");
    more.innerHTML = '<summary aria-label="เมนูเพิ่มเติม" title="เมนูเพิ่มเติม">⋯</summary><div class="m162-pop" role="menu"></div>';
    var pop = more.querySelector(".m162-pop");
    Array.prototype.slice.call(bar.children).forEach(function (n) {
      if (n === more || isKeep(n)) return;
      if (n.matches && n.matches(".mg-sep,.mg-grow")) { n.classList.add("m162-hide"); return; }
      n.setAttribute("role", "menuitem"); pop.appendChild(n);
    });
    Array.prototype.slice.call(bar.querySelectorAll(":scope > span:not(.mg-seg):not(.mg-grow):not(.mg-sep)")).forEach(function (sp) {
      Array.prototype.slice.call(sp.querySelectorAll("button,label")).forEach(function (b) { if (!isKeep(b)) pop.appendChild(b); });
    });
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
    var ol = V.querySelector(".mg-ol"); if (ol && !ol.classList.contains("m162-ol")) ol.classList.add("m162-ol");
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

  /* ---------- หัวตาราง ---------- */
  function ensureHead(list) {
    var first = list.querySelector(".mg-row"), head = V.querySelector(".m163-head");
    if (!first) { if (head) head.hidden = true; return; }
    if (!head) {
      head = el("div", "m163-head"); head.setAttribute("aria-hidden", "true");
      ["เวลา", "ประชุม", "สถานะ", "ห้อง", "ผู้เข้าร่วม", ""].forEach(function (t) { head.appendChild(el("div", null, t)); });
      list.parentNode.insertBefore(head, list);
    }
    head.hidden = false;
    var n = Math.max(1, first.querySelectorAll(".mg-who .mg-ch:not(.all)").length);
    if (V.style.getPropertyValue("--m-n") !== String(n)) V.style.setProperty("--m-n", String(n));
    var cs = getComputedStyle(first);                         // ให้หัวตารางกว้างเท่าแถว (เส้นขอบ/ระยะซ้าย)
    var pl = parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth) - 1;
    var cur = head.style.paddingLeft;
    if (cur !== pl + "px") head.style.paddingLeft = pl + "px";
    var rr = first.getBoundingClientRect(), lr = list.getBoundingClientRect();
    if (lr.width && rr.width && Math.abs(lr.width - rr.width) > 2) head.style.marginRight = Math.round(lr.width - rr.width) + "px";
  }

  /* ---------- แถวประชุม ---------- */
  function rowColor(row) {
    try {
      var c = getComputedStyle(row).borderLeftColor;
      if (c && !row.style.getPropertyValue("--rc")) row.style.setProperty("--rc", c);
    } catch (_) {}
  }
  function tidyRow(row) {
    if (row.__m164) { syncChips(row); return; }
    var sub = row.querySelector(".mg-sub"), who = row.querySelector(".mg-who"), ac = row.querySelector(".mg-ac"), ti = row.querySelector(".mg-ti");
    if (!sub || !who || !ac) return;
    row.__m164 = true;
    rowColor(row);
    if (ti && !ti.title) ti.title = txt(ti);
    var room = sub.querySelector(".mg-room");
    if (room) {
      var w = el("div", "m162-room");
      room.parentNode.insertBefore(w, room); w.appendChild(room);
      row.insertBefore(w, who);
      if (!room.title) room.title = room.value || room.placeholder || "ห้องประชุม";
      room.addEventListener("input", function () { room.title = room.value || "ห้องประชุม"; });
    }
    // ป้ายสถานะ → ช่องประจำ: 🌴 N · ⚠ ซ้อน N · ✉
    var all = Array.prototype.slice.call(sub.children).filter(function (n) { return !n.classList.contains("mg-room") && !n.classList.contains("m162-room"); });
    var lvBadges = all.filter(function (n) { return /(ลา|อบรม|ไปข้างนอก|ไม่อยู่)/.test(txt(n)) && !/ซ้อน/.test(txt(n)) && !/อีเมล/.test(txt(n)); });
    if (lvBadges.length) {
      var names = [], det = [];
      lvBadges.forEach(function (n) { var t = txt(n); det.push(t); var m = /^\W*([^\s]+)/.exec(t); if (m && names.indexOf(m[1]) < 0) names.push(m[1]); });
      var sum = el("span", "m162-lv m164-lv", "🌴 " + names.length); sum.title = "ไม่อยู่: " + names.join(", ") + "\n" + det.join("\n");
      lvBadges[0].parentNode.insertBefore(sum, lvBadges[0]);
      lvBadges.forEach(function (n) { n.classList.add("m162-lvx"); });
    }
    all.forEach(function (n) {
      var t = txt(n);
      if (/ซ้อน/.test(t) && !n.__m163) {
        n.__m163 = true; n.title = t; n.classList.add("m164-ov");
        var list = (/[:：]\s*(.+)$/.exec(t) || [])[1], k = list ? list.split(/[,،、]\s*/).filter(Boolean).length : 0;
        n.textContent = "⚠ ซ้อน" + (k ? " " + k : "");
      } else if (/(^|\s)อีเมล/.test(t) && !n.__m163) {
        n.__m163 = true; n.title = "ที่มา: อีเมล"; n.textContent = "✉"; n.classList.add("m164-ml");
      }
    });
    // ปุ่มท้ายแถว → [✎] + [⋯]
    var btns = Array.prototype.slice.call(ac.querySelectorAll("button"));
    if (btns.length >= 2) {
      var box = el("div", "m162-ac"), edit = null, rest = [];
      btns.forEach(function (b) {
        var t = (txt(b) + " " + (b.title || "") + " " + (b.getAttribute("aria-label") || "")).trim();
        if (!edit && /(✎|✏|แก้ไข|edit)/i.test(t) && !/ลบ|🗑/.test(t)) edit = b; else rest.push(b);
      });
      if (edit) {
        var tt = edit.title || "แก้ไขประชุม"; edit.classList.add("m162-edit");
        edit.textContent = "✎"; edit.title = tt; edit.setAttribute("aria-label", tt); box.appendChild(edit);
      }
      if (rest.length) {
        var det2 = el("details", "m162-rowmore"), sm = el("summary", null, "⋯"); sm.title = "เพิ่มเติม"; sm.setAttribute("aria-label", "เมนูเพิ่มเติมของประชุมนี้");
        var pp = el("div", "m162-rpop"); pp.setAttribute("role", "menu"); var del = [];
        rest.forEach(function (b) {
          var full = txt(b), icon = (/^\S+/.exec(full) || ["•"])[0], name = (b.title || b.getAttribute("aria-label") || "").replace(/\s*\(.*$/, "");
          var isDel = /🗑|ลบ/.test(full + name);
          b.textContent = icon + "  " + (name || (isDel ? "ลบ" : /⧉|คัดลอก/.test(full) ? "คัดลอก" : "เพิ่มเติม")); b.setAttribute("role", "menuitem");
          if (isDel) { b.classList.add("m162-danger"); del.push(b); } else pp.appendChild(b);
        });
        del.forEach(function (b) { pp.appendChild(b); });
        det2.appendChild(sm); det2.appendChild(pp); box.appendChild(det2);
      }
      ac.classList.add("m162-hide");
      row.appendChild(box);
      box.appendChild(ac);
    }
    syncChips(row);
  }
  function syncChips(row) {
    Array.prototype.forEach.call(row.querySelectorAll(".mg-ch"), function (c) {
      if (c.classList.contains("lv")) {
        var nm = txt(c).replace(/[🌴✓]/g, "").trim();
        c.title = nm + " ลา/อบรม/ไปข้างนอก — ไม่สามารถเข้าร่วมได้";
        c.setAttribute("aria-disabled", "true"); c.tabIndex = -1; c.removeAttribute("aria-pressed");
      } else c.setAttribute("aria-pressed", c.classList.contains("on") ? "true" : "false");
    });
  }

  /* ---------- คนลา: กดไม่ได้ + ถอดชื่อออกให้เอง ---------- */
  function onChipClick(e) {
    var c = e.target && e.target.closest && e.target.closest("#viewMeet .mg-ch.lv");
    if (!c || passAuto) return;
    e.preventDefault(); e.stopImmediatePropagation();
    say("🌴 " + (txt(c).replace(/[🌴✓]/g, "").trim() || "คนนี้") + " ลา/อบรม/ไปข้างนอก — ไม่สามารถลงชื่อเข้าประชุมได้", "var(--t-warn)");
  }
  function autoUnassign() {
    unTimer = 0;
    if (!AUTO_UNASSIGN || !V || V.style.display === "none") return;
    var chips = V.querySelectorAll(".mg-list .mg-row .mg-ch.lv.on");
    for (var i = 0; i < chips.length; i++) {
      var c = chips[i], row = c.closest(".mg-row"), nm = txt(c).replace(/[🌴✓]/g, "").trim();
      var key = txt(row.querySelector(".mg-t")) + "|" + txt(row.querySelector(".mg-ti")) + "|" + nm;
      if (tried[key]) continue;
      tried[key] = 1; doneN++; doneNames[nm] = 1;
      passAuto = true; try { c.click(); } catch (er) { diag(er); } finally { passAuto = false; }
      unTimer = setTimeout(autoUnassign, 220);            // ทีละรายการ ให้ core วาด/บันทึกให้เสร็จก่อน
      return;
    }
    if (doneN) {
      say("🌴 ถอดชื่อ " + Object.keys(doneNames).join(", ") + " ออกจาก " + doneN + " รายการ เพราะลา/อบรม/ไปข้างนอก", "var(--t-warn)");
      doneN = 0; doneNames = {};
    }
  }
  function scheduleUn() { if (!AUTO_UNASSIGN || unTimer) return; unTimer = setTimeout(autoUnassign, 450); }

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

  /* ---------- รวม ---------- */
  function run() {
    if (busy || !V) return;
    busy = true;
    try {
      tidyBar(); tidyHead();
      var list = V.querySelector(".mg-list");
      if (list) { Array.prototype.forEach.call(list.querySelectorAll(".mg-row"), tidyRow); ensureHead(list); }
      scheduleUn();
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
    D.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target && e.target.closest && e.target.closest("#viewMeet .mg-ch.lv")) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
    D.addEventListener("toggle", function (e) {
      var d = e.target; if (!d || !d.classList) return;
      if (d.classList.contains("m162-rowmore")) { if (d.open) { closePops(d); placePop(d); } }
      else if (d.classList.contains("m162-more")) { if (d.open) closePops(d); }
    }, true);
    D.addEventListener("click", function (e) {
      var inRow = e.target && e.target.closest && e.target.closest("#viewMeet .m162-rowmore"), inMore = e.target && e.target.closest && e.target.closest("#viewMeet .m162-more");
      var item = e.target && e.target.closest && e.target.closest(".m162-rpop>button,.m162-pop>*:not(hr)");
      if (item && item.tagName !== "INPUT") { setTimeout(function () { closePops(null); }, 0); return; }
      if (!inRow && !inMore) closePops(null);
    });
    window.addEventListener("scroll", function () { closePops(null); }, { passive: true, capture: true });
    window.addEventListener("resize", function () { closePops(null); schedule(); });
    D.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var o = D.querySelector("#viewMeet .m162-rowmore[open],#viewMeet .m162-more[open]");
      if (o) { o.open = false; var s = o.querySelector("summary"); if (s) s.focus(); e.preventDefault(); }
    }, true);
    run();
    [500, 1500].forEach(function (ms) { setTimeout(schedule, ms); });
    window.QE164MeetingUX = Object.freeze({ version: "v164", refresh: run });
    return true;
  }
  function start() { if (!boot()) { var n = 0, t = setInterval(function () { if (boot() || ++n > 80) clearInterval(t); }, 250); } }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start, { once: true }); else start();
})();
