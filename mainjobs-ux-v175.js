/*! QE Elec. Daily Job Tracker — mainjobs-ux-v175.js  (แทน mainjobs-ux-v169–v174.js · โหลดต่อจาก core-v125.min.js · เฉพาะหน้า "🧰 Main QE Jobs" #viewMainJobs)
    v169–v172: ส่วนหัวทุกแท็บ (ปุ่ม ↩ 📜 💾 + เมนู ⋯ + ❓) · แท็บ 1 PCR Status (แถบสรุปเดียว + ชิป · การ์ดเตี้ย · ตารางหัวติด)
               · หา #viewMainJobs ใหม่ทุกครั้ง (core สร้างกล่องใหม่ทดแทน) · ถังขยะซ้ำในเมนูแก้แล้ว (ย้ายครั้งเดียวต่อชนิด)
    v175: แท็บ 2 > "📁 โฟลเดอร์ & ลิงก์" (Claim log / Yokoten / Report) — แก้การ์ดยับ/ซ้อน (อ่านโครงสร้างจริงจาก mainjobs-v98.min.js ฟังก์ชันวาดแท็บนี้)
        สาเหตุ: กฎ CSS ของการ์ด PCR (.mj-grid>.mj-card = กริด 2 คอลัมน์) ของ v173/v174 ไปโดนการ์ดแท็บนี้ด้วย
                → .mj-path ถูกบีบในคอลัมน์กว้าง ~200px (Path ยาวขึ้น 5–6 บรรทัด) · ปุ่ม "＋ เพิ่มโฟลเดอร์ / Path" ซ้อนทับลิงก์ · การ์ดที่มีโฟลเดอร์เดียวลอยกลางการ์ด
        แก้: จำกัดกฎกริดการ์ดให้ใช้เฉพาะการ์ด PCR (การ์ดที่มี .mj-k3) · การ์ดแท็บโฟลเดอร์กลับเป็นบล็อกเรียงลงปกติ ทุกกล่องกว้างเต็มการ์ด
        จัดใหม่ให้อ่านง่าย: Path บรรทัดเดียว ตัดด้วย … (ชี้เมาส์/คลิกดูเต็ม · ยังคลุมคัดลอกได้) · ปุ่ม Copy path / X: / ทางลัด .url / ✎ เรียงแถวเดียวข้างกัน
                ข้อความวิธีเปิดโฟลเดอร์ Drive X: ซ่อน กด ❓ จึงแสดง (ข้อความเดิมของระบบ) · การ์ดเตี้ยลง · "＋ เพิ่มโฟลเดอร์ / Path" "＋ เพิ่มลิงก์" เรียงแถวเดียว ไม่ทับกัน
    v174: แท็บ 2 ให้ Simple ขึ้น — จาก ~24 ปุ่ม 7 แถว เหลือ ~10 ตัว 4 แถว (ปุ่มเดิมทั้งหมด ย้ายที่เท่านั้น ID/ตัวรับคลิกของ core ครบ)
        - แถว ชื่อแผน ✎ · [ไทม์ไลน์|รายการ] · [＋ เพิ่มรายการ] · [⬇ CSV] · [⚙ แสดงผล ▾] · [📤 Tracker ▾]
        - ⚙ แสดงผล ▾ = ภาพรวม/ละเอียด · ขนาด XS S M · ช่วงเดือน (− ถึง … +1 เดือน +3)   (ป้ายปุ่มแสดงค่าที่ตั้งอยู่ เช่น "⚙ ภาพรวม · S · ถึง Mar-27")
        - 📤 Tracker ▾ = ส่งทั้งหมดเข้า Tracker · ดูในปฏิทิน Tracker · อัตโนมัติ ปิด/เปิด   (ป้ายแสดงสถานะ "📤 Tracker · อัตโนมัติ: ปิด")
        - ชิปสถานะ + แถบพับรวมเป็นแถวเดียว: ชิป "⚠ เลยกำหนด N" กดแล้วกาง/พับรายการเลยกำหนด · ชิป "⏳ กิจกรรมที่จะถึง N" กาง/พับรายการที่จะถึง (ชิปสถานะอื่น Done/On-plan/Delay/Total ดูอย่างเดียว)
    v173: แท็บ 2 · Claim & Complaint → "📅 แผนกิจกรรม Q-patrol audit" (อ่านโครงสร้างจริงจาก mainjobs-v98.min.js)
        1) ส่วนหัวแผน (.cp-head) เหลือ 2 แถวสั้น: แถว 1 ชื่อแผน ✎ + มุมมอง (ไทม์ไลน์/รายการ · ภาพรวม/ละเอียด · XS S M) · แถว 2 ช่วงเดือน + [＋ เพิ่มรายการ] CSV [📤 ส่งทั้งหมดเข้า Tracker] [📅 ดูในปฏิทิน Tracker] [🔄 อัตโนมัติ]
           ปุ่มทั้งหมดอยู่ข้างนอกเมนูตามที่ขอ (ไม่ย้ายเข้า ⋯) · "ส่งทั้งหมดเข้า Tracker" เปลี่ยนเป็นปุ่มขอบ (ไม่แย่งปุ่มหลัก "＋ เพิ่มรายการ")
        2) KPI 5 ใบ (Done / On-plan / Delay / Total / เลยกำหนด) → ชิปแถวเดียว ~34px (ข้อมูลเดิมจากการ์ดเดิม)
        3) กล่อง "กิจกรรมที่จะถึง" / "เลยกำหนด / เลื่อนรอวันใหม่" → พับเป็นแถบ 2 ปุ่ม · ค่าเริ่มต้น: เลยกำหนด "เปิดเมื่อมีรายการ" · จะถึง "ปิด" · กดสลับได้ (จำค่าที่เลือกไว้ระหว่างที่เปิดหน้า)
        4) Gantt สูงเกือบเต็มจอ (เดิมจำกัด 76vh) · คำอธิบายสีกระชับ · แถบเลือกมุมมองย่อย (แผน / โฟลเดอร์ & ลิงก์) เตี้ยลง
        5) ปุ่มในแถว Gantt: tooltip บอกความหมายชัด — ＋ "เพิ่มกิจกรรม" · ✎ "แก้ไขรายการ" · 📤 n/m "ส่งเข้าปฏิทิน Tracker แล้ว n จาก m กิจกรรม"
    ไม่แตะ: ข้อมูล / ช่อง input / การนับรวม / การลากเลื่อนกิจกรรม / Backup / นำเข้า / คืนค่าเดิม / ประวัติ / ถังขยะ / ลิงก์ / ซิงก์ Cloud / ส่งเข้า Tracker / LINE / Teams
    ย้าย/ซ่อน/จัด CSS ของปุ่มและกล่องเดิมเท่านั้น (ปุ่มเดิมคือ data-mje ตัวเดิม — core ผูกตัวรับคลิกแบบ delegate ที่ #viewMainJobs จึงทำงานต่อเหมือนเดิม)
    ไม่มี network และไม่มี dependency ภายนอก */
(function () {
  "use strict";
  if (window.__QE175_MAINJOBS_UX) return;
  window.__QE175_MAINJOBS_UX = true;
  window.__QE174_MAINJOBS_UX = true;
  window.__QE173_MAINJOBS_UX = true;
  window.__QE172_MAINJOBS_UX = window.__QE171_MAINJOBS_UX = window.__QE170_MAINJOBS_UX = window.__QE169_MAINJOBS_UX = true;

  var D = document, V = null, busy = false, tm = 0, help = false, mo = null, runs = 0, errors = [], swaps = 0, moMain = null;
  var fold = { late: null, up: null };            // null = ค่าเริ่มต้น (เลยกำหนด: เปิดถ้ามีรายการ · จะถึง: ปิด)
  function $(id) { return D.getElementById(id); }
  function diag(e, where) {
    try { errors.push((where || "") + ": " + String(e && e.message || e)); if (errors.length > 20) errors.shift(); } catch (_) {}
    try { window.QE86Diagnostics && window.QE86Diagnostics.capture(e, "mainjobs-ux-v175 " + (where || "")); } catch (_) {}
  }
  function el(tag, cls, text) { var n = D.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function txt(n) { return String((n && n.textContent) || "").replace(/\s+/g, " ").trim(); }

  /* ---------- CSS ---------- */
  var P = "#viewMainJobs ";
  var LINE = "1px solid var(--line,#d6d3e6)";
  var CSS = [
    /* ===== ส่วนหัวทุกแท็บ ===== */
    P + ".ms-head{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 14px;margin:0 0 8px!important}",
    P + ".ms-head h1{margin:0!important;font-size:22px!important}",
    P + ".ms-sub{display:none!important}",
    P + ".mx-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;margin:0 0 10px;padding:6px 10px;border:" + LINE + ";border-radius:12px;background:var(--soft,#f8fafc)}",
    P + ".mx-bar .btn-g{min-height:34px;padding:3px 11px;font-size:12.5px}",
    P + ".mx-bar .grow{flex:1 1 auto}",
    P + ".mx-bar .mje-saved{font-size:12px}",
    P + ".mje-tb.mx-moved{display:none!important}",
    P + ".mje-hint2{display:none!important}",
    "#viewMainJobs.mx-help-on .mje-hint2{display:block!important;margin:0 0 10px}",
    P + ".mx-help{min-width:36px;min-height:34px;padding:0 9px;border:1px solid var(--line,#cbd5e1);border-radius:10px;background:var(--card,#fff);color:var(--txt,#1e293b);font-size:14px;font-weight:800;cursor:pointer}",
    P + ".mx-help[aria-pressed=true]{border-color:var(--pri,#6d28d9);box-shadow:inset 0 0 0 1px var(--pri,#6d28d9)}",
    P + ".mx-more{position:relative}",
    P + ".mx-more>summary{list-style:none;display:inline-flex;align-items:center;justify-content:center;min-width:38px;min-height:34px;padding:0 10px;border:1px solid var(--line,#cbd5e1);border-radius:10px;background:var(--card,#fff);color:var(--txt,#1e293b);font-size:18px;font-weight:900;cursor:pointer;user-select:none}",
    P + ".mx-more>summary::-webkit-details-marker{display:none}",
    P + ".mx-more[open]>summary{border-color:var(--pri,#6d28d9)}",
    P + ".mx-more>summary:focus-visible,.mx-help:focus-visible,.m173-f:focus-visible{outline:3px solid var(--ring,#93c5fd);outline-offset:2px}",
    ".mx-pop{position:fixed;z-index:10030;display:flex;flex-direction:column;gap:2px;min-width:210px;max-height:calc(100vh - 24px);overflow-y:auto;padding:6px;border:" + LINE + ";border-radius:12px;background:var(--pop,var(--card,#fff));box-shadow:0 12px 30px rgba(15,23,42,.22);visibility:hidden}",
    ".mx-placed{visibility:visible!important}",
    ".mx-pop>button{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:8px;width:100%!important;min-height:38px!important;margin:0!important;padding:6px 12px!important;border:0!important;border-radius:8px!important;background:transparent!important;color:var(--txt,#1e293b)!important;font-size:13.5px!important;font-weight:600!important;text-align:left!important;box-shadow:none!important;white-space:nowrap!important}",
    ".mx-pop>button:hover{background:var(--soft2,#f1f5f9)!important}",
    ".mx-pop>button.mx-danger{margin-top:4px!important;border-top:" + LINE + "!important;border-radius:0 0 8px 8px!important;color:var(--t-dang,#b91c1c)!important}",
    /* แท็บ */
    P + ".ot-nav{margin:0 0 10px!important;padding:6px 10px!important}",
    P + ".ot-chip{padding:5px 12px!important;font-size:13px!important}",
    /* ===== แท็บ 1: แถบสรุปเดียว ===== */
    P + ".ms-hero{display:block!important;margin:0 0 10px!important}",
    P + ".ms-hero>.ms-kpis{display:none!important}",
    P + ".ms-hero>.ms-card.ms-ovc{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:6px 18px;padding:8px 16px!important;border-radius:14px}",
    P + ".ms-ovc .ms-ovg svg{width:72px!important;height:72px!important;display:block}",
    P + ".ms-ovc .ms-ovt{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-areas:'e e' 'b p' 'm m';gap:0 16px;align-items:center}",
    P + ".ms-ovc .ms-eyebrow{grid-area:e;font-size:11px;margin:0}",
    P + ".ms-ovc .ms-bigp{grid-area:b;font-size:28px!important;margin:0!important;line-height:1.1}",
    P + ".ms-ovc .ms-prog{grid-area:p;margin:0!important}",
    P + ".ms-ovc .ms-mut{grid-area:m;font-size:11.5px}",
    P + ".ms-ovc .hs-trc{display:none!important}",
    P + ".mx-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end}",
    P + ".mx-chip{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:2px 11px;border:" + LINE + ";border-radius:999px;background:var(--card,#fff);font-size:12.5px;font-weight:700;white-space:nowrap}",
    P + ".mx-chip b{font-size:15px}",
    P + ".mx-chip small{font-size:11px;font-weight:600;color:var(--mut,#64748b)}",
    P + ".mx-chip.d b{color:var(--t-ok,#15803d)}.mx-chip.p b{color:var(--pri,#6d28d9)}.mx-chip.l b{color:var(--t-dang,#b91c1c)}.mx-chip.z b{color:var(--mut,#64748b)}",
    P + ".mx-dup{display:none!important}",
    /* การ์ด 3 ใบ */
    P + ".mj-grid{gap:10px!important;margin-bottom:12px!important;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))!important}",
    P + ".mj-grid>.mj-card.m175-pcr{display:grid!important;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px 12px;padding:8px 12px!important;border-radius:14px!important;border-top-width:4px!important}",
    P + ".mj-grid>.mj-card.m175-pcr>.mj-title{grid-column:1/-1;margin:0!important;gap:8px!important;align-items:center!important}",
    P + ".mj-grid>.mj-card.m175-pcr .mj-ico{width:26px!important;height:26px!important;font-size:14px!important;border-radius:8px!important}",
    P + ".mj-grid>.mj-card.m175-pcr .mj-title h3{font-size:14.5px!important}",
    P + ".mj-grid>.mj-card.m175-pcr .mj-title p{display:none!important}",
    P + ".mj-grid>.mj-card.m175-pcr>.mj-k3{grid-column:1;margin:0!important;gap:6px!important}",
    P + ".mj-grid>.mj-card.m175-pcr>.mj-k3 .mj-k{padding:2px 4px!important;border-radius:9px!important;white-space:nowrap;line-height:1.3}",
    P + ".mj-grid>.mj-card.m175-pcr>.mj-k3 .mj-k b{font-size:16px!important;display:inline!important;margin-right:4px}",
    P + ".mj-grid>.mj-card.m175-pcr>.mj-k3 .mj-k small{display:inline!important;font-size:11.5px!important}",
    P + ".mj-grid>.mj-card.m175-pcr>.mj-bar{grid-column:1;margin:0!important;height:7px!important}",
    P + ".mj-grid>.mj-card.m175-pcr>.mj-meta{grid-column:1;margin:0!important}",
    P + ".mj-grid>.mj-card.m175-pcr>.mj-btns{grid-column:2;grid-row:2/5;align-self:center;margin:0!important;flex-direction:column;align-items:stretch;gap:4px!important}",
    P + ".mj-grid>.mj-card.m175-pcr>.mj-btns .mj-btn{padding:4px 9px!important;white-space:nowrap}",
    P + ".mj-grid>.mj-card.m175-pcr>.mj-warn{grid-column:1/-1;margin:2px 0 0!important}",
    /* ===== แท็บ 2 > โฟลเดอร์ & ลิงก์ ===== */
    P + ".m175-files .mj-grid{grid-template-columns:repeat(auto-fit,minmax(360px,1fr))!important;gap:12px!important;margin-bottom:12px!important;align-items:start}",
    P + ".m175-files .mj-card{display:block!important;padding:10px 12px!important;border-radius:14px!important;border-top-width:4px!important}",
    P + ".m175-files .mj-title{margin:0 0 8px!important;gap:8px!important;align-items:center!important}",
    P + ".m175-files .mj-ico{width:28px!important;height:28px!important;font-size:15px!important;border-radius:9px!important}",
    P + ".m175-files .mj-title h3{font-size:15px!important}",
    P + ".m175-files .mj-title p{display:none!important}",
    P + ".m175-files .mj-btns{margin-top:8px!important;gap:6px!important}",
    P + ".m175-files .mj-btn{padding:4px 10px!important;font-size:12px!important}",
    P + ".m175-files .mj-path{display:grid!important;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:'t b' 'c c';gap:4px 10px!important;align-items:center;margin-top:6px!important;padding:6px 10px 8px!important}",
    P + ".m175-files .mj-pl{display:contents!important}",
    P + ".m175-files .mj-pl b{grid-area:t;font-size:12.5px!important;margin:0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}",
    P + ".m175-files .mj-pl code{grid-area:c;white-space:nowrap!important;overflow:hidden;text-overflow:ellipsis;word-break:normal!important;padding:3px 8px!important;font-size:11.5px!important;cursor:text;min-width:0}",
    P + ".m175-files .mj-pl small{display:none!important}",
    P + ".m175-files .mj-pb{grid-area:b;flex-wrap:nowrap!important;gap:5px!important}",
    P + ".m175-files .mj-pb .mj-btn{white-space:nowrap;padding:3px 9px!important}",
    P + ".m175-files .mje-addcard{min-height:48px!important;font-size:13px!important;border-radius:12px!important}",
    P + ".m175-files .mj-info{display:none!important}",
    "#viewMainJobs.mx-help-on .m175-files .mj-info{display:block!important;margin:0 0 10px}",
    "@media(max-width:700px){" + P + ".m175-files .mj-path{grid-template-columns:1fr;grid-template-areas:'t' 'b' 'c'}" + P + ".m175-files .mj-pb{flex-wrap:wrap!important}}",
    /* ตารางผู้รับผิดชอบ */
    P + ".mj-card.full>.mj-title{margin-bottom:6px!important}",
    P + ".mj-tw{max-height:calc(100vh - 150px);overflow:auto}",
    P + ".mj-tbl thead th{position:sticky;z-index:3;background:var(--th,var(--soft2,#ede9fe))}",
    P + ".mj-tbl thead tr:first-child th{top:0}",
    P + ".mj-tbl thead tr:nth-child(2) th{top:var(--mx-h1,38px)}",
    P + ".mj-tbl th,.mj-tbl td{padding:4px 6px!important}",
    P + ".mj-tbl td.nm{white-space:nowrap}",
    P + ".mje-num{height:28px!important;border:1px solid color-mix(in srgb,var(--mut,#64748b) 38%,var(--card,#fff))!important;border-style:solid!important;background:var(--card,#fff)!important}",
    P + ".mje-num.z{opacity:1!important;color:var(--mut,#64748b)!important;border-color:color-mix(in srgb,var(--mut,#64748b) 24%,var(--card,#fff))!important}",
    P + ".mje-num:hover{border-color:var(--pri,#6d28d9)!important}",
    P + ".mje-num:focus{border-color:var(--pri,#6d28d9)!important}",
    P + ".mj-ic{padding:4px 0!important}",
    /* ===== แท็บ 2: แผนกิจกรรม Q-patrol audit ===== */
    P + ".cp-seg{margin:0 0 8px!important;gap:6px!important}",
    P + ".cp-seg button{padding:5px 12px!important;font-size:12.5px!important}",
    P + ".cp-head{gap:6px 8px!important;margin:0 0 8px!important;align-items:center}",
    P + ".cp-head h3{font-size:16px!important}",
    P + ".cp-head>div:first-child{min-width:0}",
    P + ".m173-br{display:none!important}",
    P + ".m173-hide{display:none!important}",
    P + ".cp-head .cp-views{gap:4px!important}",
    P + ".cp-head .cp-views button,.cp-head>button:not(.mje-ic),.cp-head .cp-auto{min-height:30px!important;padding:3px 10px!important;font-size:12px!important;line-height:1.2}",
    P + ".cp-head .cp-mon{display:flex;align-items:center;gap:4px;padding:2px 4px;border:" + LINE + ";border-radius:9px;background:var(--card,#fff)}",
    P + ".cp-head .cp-mon button{min-height:26px!important}",
    P + ".cp-head .cp-sepv{height:20px}",
    P + ".cp-head~.ms-kpis{display:none!important}",
    P + ".m173-kpis{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}",
    P + ".m173-folds{display:none!important}",
    P + ".m174-menu{position:relative;display:inline-block}",
    P + ".m174-menu>summary{list-style:none;display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:3px 12px;border:" + LINE + ";border-radius:10px;background:var(--card,#fff);color:var(--txt,#1e293b);font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;user-select:none;white-space:nowrap}",
    P + ".m174-menu>summary::-webkit-details-marker{display:none}",
    P + ".m174-menu>summary::after{content:'▾';font-size:11px;color:var(--mut,#64748b)}",
    P + ".m174-menu[open]>summary{border-color:var(--pri,#6d28d9)}",
    P + ".m174-menu>summary:focus-visible{outline:3px solid var(--ring,#93c5fd);outline-offset:2px}",
    ".m174-pop{position:fixed;z-index:10030;display:flex;flex-direction:column;gap:6px;min-width:250px;max-width:340px;padding:10px;border:" + LINE + ";border-radius:12px;background:var(--pop,var(--card,#fff));box-shadow:0 12px 30px rgba(15,23,42,.22);visibility:hidden}",
    ".m174-pop.m174-placed{visibility:visible}",
    ".m174-pop .m174-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px}",
    ".m174-pop .m174-lab{flex:0 0 100%;font-size:11.5px;font-weight:800;color:var(--mut,#64748b)}",
    ".m174-pop .cp-views,.m174-pop .cp-mon{display:flex!important;flex-wrap:wrap;gap:4px!important;margin:0!important;border:0!important;padding:0!important;background:transparent!important}",
    ".m174-pop button{min-height:34px!important;padding:3px 12px!important;font-size:12.5px!important;text-align:left}",
    ".m174-pop .m174-cmd{display:flex!important;align-items:center;justify-content:flex-start;gap:8px;width:100%;margin:0!important;border:0!important;border-radius:8px!important;background:transparent!important;color:var(--txt,#1e293b)!important;box-shadow:none!important;-webkit-text-fill-color:currentColor!important;animation:none!important;font-weight:600!important;white-space:nowrap}",
    ".m174-pop .m174-cmd:hover{background:var(--soft2,#f1f5f9)!important}",
    ".m174-pop .m174-cmd.on{background:rgba(34,197,94,.16)!important}",
    ".m174-pop .cp-monl{padding:0 4px;font-size:12.5px;font-weight:700}",
    P + ".m174-chip{cursor:pointer;font:inherit}",
    P + ".m174-chip[aria-expanded=true]{border-color:var(--pri,#6d28d9);box-shadow:inset 0 0 0 1px var(--pri,#6d28d9)}",
    P + ".m174-chip::after{content:'▸';margin-left:4px;font-size:10.5px;color:var(--mut,#64748b)}",
    P + ".m174-chip[aria-expanded=true]::after{content:'▾'}",
    P + ".m174-chip:focus-visible{outline:3px solid var(--ring,#93c5fd);outline-offset:2px}",
    P + ".cp-head>.m174-menu,.cp-head>[data-mje=cp-csv],.cp-head>[data-mje=cp-itadd]{flex:0 0 auto}",
    P + ".m173-f{display:inline-flex;align-items:center;gap:7px;min-height:32px;padding:3px 12px;border:" + LINE + ";border-radius:10px;background:var(--card,#fff);color:var(--txt,#1e293b);font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}",
    P + ".m173-f::after{content:'▸';font-size:11px;color:var(--mut,#64748b)}",
    P + ".m173-f[aria-expanded=true]{border-color:var(--pri,#6d28d9)}",
    P + ".m173-f[aria-expanded=true]::after{content:'▾'}",
    P + ".m173-f b{display:inline-block;min-width:20px;padding:0 6px;border-radius:999px;background:var(--soft2,#f1f5f9);font-size:12px;text-align:center}",
    P + ".m173-f.late:not(.z) b{background:rgba(239,68,68,.2);color:var(--t-dang,#b91c1c)}",
    P + ".cp-two{margin:0 0 8px!important}",
    P + ".cp-two.m173-one{grid-template-columns:minmax(0,1fr)!important}",
    P + ".cp-two.m173-none{display:none!important}",
    P + ".cp-two>.cp-box{padding:6px 12px!important;max-height:230px;overflow:auto}",
    P + ".cp-two>.cp-box>h4{display:none!important}",
    P + ".cp-two.m173-one>.cp-box{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:22px;max-height:none;overflow:visible}",
    P + ".cp-two.m173-one>.cp-box>.ms-sub{grid-column:1/-1}",
    P + ".cp-two .cp-nx{padding:4px 0!important}",
    P + ".cp-two.m173-one>.cp-box.m173-closed{display:none!important}",
    P + ".cp-two>.cp-box.m173-closed{display:none!important}",
    P + ".cp-legend{margin:0 0 6px!important;gap:3px 12px!important;font-size:11.5px!important}",
    P + ".cp-legend i{width:12px!important;height:12px!important}",
    P + ".cp-wrap{max-height:calc(100vh - 60px)!important;min-height:320px}",
    "@media(max-width:860px){" + P + ".ms-hero>.ms-card.ms-ovc{grid-template-columns:auto 1fr}" + P + ".mx-chips{grid-column:1/-1;justify-content:flex-start}" + P + ".mj-grid>.mj-card.m175-pcr{grid-template-columns:1fr}" + P + ".mj-grid>.mj-card.m175-pcr>.mj-btns{grid-column:1;grid-row:auto;flex-direction:row}" + P + ".cp-two.m173-one{grid-template-columns:1fr!important}}",
    "@media print{" + P + ".mx-more,.mx-help,.m173-folds{display:none!important}}"
  ].join("\n");
  function injectCss() {
    if ($("qe175Css")) return;
    ["qe169Css", "qe170Css", "qe171Css", "qe172Css", "qe173Css", "qe174Css"].forEach(function (i) { var o = $(i); if (o) o.remove(); });
    var st = D.createElement("style"); st.id = "qe175Css"; st.textContent = CSS; D.head.appendChild(st);
  }

  /* ---------- เมนูลอย ---------- */
  function place(det) {
    var pop = det.querySelector(".mx-pop"), sum = det.querySelector("summary"); if (!pop || !sum) return;
    pop.classList.remove("mx-placed");
    var r = sum.getBoundingClientRect(), vw = D.documentElement.clientWidth, vh = window.innerHeight, w = pop.offsetWidth, h = pop.offsetHeight;
    var left = Math.max(8, Math.min(vw - 8 - w, r.right - w)), top = r.bottom + 4;
    if (top + h > vh - 8) top = Math.max(8, r.top - 4 - h);
    pop.style.left = Math.round(left) + "px"; pop.style.top = Math.round(top) + "px"; pop.classList.add("mx-placed");
  }
  function closePops(except) { Array.prototype.forEach.call(D.querySelectorAll("#viewMainJobs .mx-more[open]"), function (o) { if (o !== except) o.open = false; }); }

  /* ---------- หาปุ่มเดิม: data-mje ก่อน ไม่เจอหาจากข้อความ ---------- */
  var BTN = { undo: /ย้อนกลับ/, log: /ประวัติ/, export: /Backup/i, import: /นำเข้า/, reset: /คืนค่าเดิม/, trash: /ถังขยะ/ };
  function findBtn(tb, key) {
    var b = key === "trash" ? null : tb.querySelector('[data-mje="' + key + '"]');
    if (b) return b;
    var all = tb.querySelectorAll("button");
    for (var i = 0; i < all.length; i++) if (BTN[key].test(txt(all[i]))) return all[i];
    return null;
  }

  /* ---------- ส่วนหัวทุกแท็บ ---------- */
  function tidyHead() {
    var tb = V.querySelector(".mje-tb");
    if (!tb) return "no-toolbar";
    var bar = V.querySelector(".mx-bar");
    if (!bar) {
      bar = el("div", "mx-bar"); bar.setAttribute("data-mx", "bar");
      ["undo", "log", "export"].forEach(function (k) { var b = findBtn(tb, k); if (b) bar.appendChild(b); });
      var det = el("details", "mx-more");
      det.innerHTML = '<summary aria-label="เมนูเพิ่มเติม" title="นำเข้า · ถังขยะ · คืนค่าเดิม">⋯</summary>';
      var pop = el("div", "mx-pop"); pop.setAttribute("role", "menu");
      var imp = findBtn(tb, "import"), rst = findBtn(tb, "reset");
      if (imp) { imp.setAttribute("role", "menuitem"); pop.appendChild(imp); }
      if (rst) { rst.setAttribute("role", "menuitem"); rst.classList.add("mx-danger"); rst.removeAttribute("style"); pop.appendChild(rst); }
      det.appendChild(pop); bar.appendChild(det);
      det.addEventListener("toggle", function () { if (det.open) { closePops(det); place(det); } });
      var hb = el("button", "mx-help", "❓"); hb.type = "button"; hb.title = "วิธีใช้ (ข้อความเดิมของระบบ)"; hb.setAttribute("aria-label", "แสดง/ซ่อนวิธีใช้"); hb.setAttribute("aria-pressed", String(help));
      hb.addEventListener("click", function () { help = !help; V.classList.toggle("mx-help-on", help); hb.setAttribute("aria-pressed", String(help)); });
      bar.appendChild(hb);
      bar.appendChild(el("span", "grow"));
      var sv = tb.querySelector("#mjeSaved"); if (sv) bar.appendChild(sv);
      var file = tb.querySelector("#mjeFile"); if (file) bar.appendChild(file);
      tb.classList.add("mx-moved");
      var nav = V.querySelector(".ot-nav");
      if (nav && nav.parentNode) nav.parentNode.insertBefore(bar, nav.nextSibling); else tb.parentNode.insertBefore(bar, tb);
    }
    V.classList.toggle("mx-help-on", help);
    sweepLeft(tb);
    return "ok";
  }
  // ปุ่มที่ไฟล์อื่นเติมเข้าแถบเดิมทีหลัง (เช่น 🗑 ถังขยะ) → ย้ายเข้าเมนู ⋯ "ครั้งเดียวต่อชนิด"
  function kindOf(b) {
    var k = b.getAttribute("data-qt111") || (b.classList.contains("qt-open") ? "qt-open" : "") || b.getAttribute("data-mje") || b.id || "";
    return k ? "k:" + k : "t:" + txt(b).replace(/\(\d+\)/g, "").trim();
  }
  function popKinds(pop) {
    var seen = {};
    Array.prototype.forEach.call(pop.querySelectorAll(":scope > button"), function (b) { seen[kindOf(b)] = b; });
    return seen;
  }
  function toStash(tb, b) { try { tb.appendChild(b); } catch (_) {} }
  function pendingMoves() {
    var tb = V && V.querySelector(".mje-tb"), bar = V && V.querySelector(".mx-bar"), pop = bar && bar.querySelector(".mx-pop");
    if (!tb || !pop) return 0;
    var kinds = popKinds(pop), n = 0;
    Array.prototype.forEach.call(tb.querySelectorAll("button"), function (b) { if (!kinds[kindOf(b)]) n++; });
    return n;
  }
  function sweepLeft(tb) {
    var bar = V.querySelector(".mx-bar"), pop = bar && bar.querySelector(".mx-pop"); if (!tb || !pop) return;
    var have = {};
    Array.prototype.slice.call(pop.querySelectorAll(":scope > button")).forEach(function (b) {
      var k = kindOf(b);
      if (have[k]) toStash(tb, b); else have[k] = b;
    });
    var rst = pop.querySelector(".mx-danger");
    Array.prototype.slice.call(tb.querySelectorAll("button")).forEach(function (b) {
      var k = kindOf(b);
      if (have[k]) return;
      have[k] = b;
      b.setAttribute("role", "menuitem");
      pop.insertBefore(b, rst || null);
    });
  }

  /* ---------- แท็บ 1: แถบสรุปเดียว ---------- */
  function tidyPcr() {
    var hero = V.querySelector(".ms-hero"); if (!hero) return;
    var ovc = hero.querySelector(".ms-ovc");
    if (ovc) {
      var chips = ovc.querySelector(".mx-chips"), kp = hero.querySelectorAll(".ms-kpi .n");
      if (kp.length >= 3) {
        var vals = { d: txt(kp[0]), p: txt(kp[1]), l: txt(kp[2]), i: kp[3] ? txt(kp[3]) : "" };
        var html = '<span class="mx-chip d">✓ Done <b>' + vals.d + '</b></span><span class="mx-chip p">● On-plan <b>' + vals.p + '</b></span><span class="mx-chip l' + (vals.l === "0" ? " z" : "") + '">✗ Delay <b>' + vals.l + "</b></span>" + (vals.i ? '<span class="mx-chip">👥 I/C <b>' + vals.i + "</b></span>" : "");
        if (!chips) { chips = el("div", "mx-chips"); ovc.appendChild(chips); }
        if (chips.__sig !== html) { chips.__sig = html; chips.innerHTML = html; }
      }
    }
    var tbl = V.querySelector(".mj-tbl"), tr1 = tbl && tbl.querySelector("thead tr");
    if (tr1) { var hh = Math.round(tr1.getBoundingClientRect().height); if (hh > 0 && tbl.style.getPropertyValue("--mx-h1") !== hh + "px") tbl.style.setProperty("--mx-h1", hh + "px"); }
    Array.prototype.forEach.call(V.querySelectorAll(".mj-info"), function (n) { if (/^\W*Status:/.test(txt(n))) n.classList.add("mx-dup"); });
  }

  /* ---------- แท็บ 2 > โฟลเดอร์ & ลิงก์ + ป้ายการ์ด PCR ---------- */
  function tidyCards() {
    Array.prototype.forEach.call(V.querySelectorAll(".mj-grid > .mj-card"), function (c) {
      var pcr = !!c.querySelector(":scope > .mj-k3");
      if (c.classList.contains("m175-pcr") !== pcr) c.classList.toggle("m175-pcr", pcr);
    });
    // แท็บโฟลเดอร์: มีกล่อง .mj-path อยู่ในการ์ดของ .mj-grid
    var files = false;
    Array.prototype.forEach.call(V.querySelectorAll(".mj-grid"), function (g) {
      if (g.querySelector(".mj-path")) files = true;
    });
    var body = V.querySelector("#mjBody") || V;
    if (body.classList.contains("m175-files") !== files) body.classList.toggle("m175-files", files);
    // ให้เห็น Path เต็มเมื่อชี้เมาส์ (code ถูกตัดด้วย …)
    Array.prototype.forEach.call(V.querySelectorAll(".mj-path code"), function (c) { var t = txt(c); if (c.title !== t) c.title = t; });
  }

  /* ---------- แท็บ 2: แผนกิจกรรม Q-patrol audit ---------- */
  function kpiChips(src) {
    var chips = src.nextElementSibling && src.nextElementSibling.classList.contains("m173-kpis") ? src.nextElementSibling : null;
    var kp = src.querySelectorAll(".ms-kpi"), items = [];
    Array.prototype.forEach.call(kp, function (k) {
      var i = txt(k.querySelector(".i")), n = txt(k.querySelector(".n")), l = txt(k.querySelector(".l"));
      var pm = /·\s*(\d+%)/.exec(l), name = l.replace(/\s*·\s*\d+%/, "").replace(/\(รายการ\)/, "").replace(/^กิจกรรม/, "").trim() || l;
      var late = /เลยกำหนด/.test(l);
      var cls = /^Done/.test(l) ? "d" : /^On-plan/.test(l) ? "p" : /^Delay/.test(l) ? "l" + (n === "0" ? " z" : "") : late ? "l" + (n === "0" ? " z" : "") : "";
      items.push({ cls: cls, i: i, name: name, n: n, pct: pm ? pm[1] : "", late: late });
    });
    var two = V.querySelector(".cp-two"), upN = two && two.querySelector(".m173-up") ? two.querySelectorAll(".m173-up .cp-nx").length : 0;
    var sig = items.map(function (x) { return [x.cls, x.i, x.name, x.n, x.pct].join("|"); }).join(";") + "#" + upN + "#" + (two ? 1 : 0);
    if (!chips) { chips = el("div", "m173-kpis"); chips.setAttribute("role", "group"); chips.setAttribute("aria-label", "สรุปสถานะแผน"); src.parentNode.insertBefore(chips, src.nextSibling); }
    if (chips.__sig === sig) return;
    chips.__sig = sig; chips.textContent = "";
    items.forEach(function (x) {
      var c;
      if (x.late && two) { c = el("button", "mx-chip m174-chip " + x.cls); c.type = "button"; c.setAttribute("data-m174", "fold"); c.setAttribute("data-k", "late"); c.title = "กดเพื่อกาง/พับรายการเลยกำหนด"; c.setAttribute("aria-expanded", "false"); }
      else c = el("span", "mx-chip " + x.cls);
      c.appendChild(D.createTextNode((x.i ? x.i + " " : "") + x.name + " "));
      c.appendChild(el("b", null, x.n));
      if (x.pct) c.appendChild(el("small", null, "(" + x.pct + ")"));
      chips.appendChild(c);
    });
    if (two) {
      var u = el("button", "mx-chip m174-chip"); u.type = "button"; u.setAttribute("data-m174", "fold"); u.setAttribute("data-k", "up"); u.title = "กดเพื่อกาง/พับกิจกรรมที่จะถึง"; u.setAttribute("aria-expanded", "false");
      u.appendChild(D.createTextNode("⏳ กิจกรรมที่จะถึง ")); u.appendChild(el("b", null, String(upN))); chips.appendChild(u);
    }
  }
  function applyFold(two) {
    var up = two.querySelector(".m173-up"), late = two.querySelector(".m173-late");
    var lateN = late ? late.querySelectorAll(".cp-nx").length : 0, upN = up ? up.querySelectorAll(".cp-nx").length : 0;
    var lateOpen = fold.late != null ? fold.late : lateN > 0, upOpen = fold.up != null ? fold.up : false;
    if (late) late.classList.toggle("m173-closed", !lateOpen);
    if (up) up.classList.toggle("m173-closed", !upOpen);
    var open = (lateOpen && late ? 1 : 0) + (upOpen && up ? 1 : 0);
    two.classList.toggle("m173-none", open === 0);
    two.classList.toggle("m173-one", open === 1);
    var chips = two.previousElementSibling;
    while (chips && !(chips.classList && chips.classList.contains("m173-kpis"))) chips = chips.previousElementSibling;
    if (chips) {
      var bl = chips.querySelector('[data-k="late"]'), bu = chips.querySelector('[data-k="up"]');
      if (bl) bl.setAttribute("aria-expanded", String(lateOpen));
      if (bu) { bu.setAttribute("aria-expanded", String(upOpen)); var b2 = bu.querySelector("b"); if (b2 && b2.textContent !== String(upN)) b2.textContent = String(upN); }
    }
  }
  function lab(det) { return det.querySelector("summary"); }
  function curText(sel, re) { var b = V.querySelector(sel); return b ? txt(b) : ""; }
  function btnTxt(k, on) { var b = V.querySelector('.cp-head [data-mje="' + k + '"].on'); return b ? txt(b).replace(/^[^A-Za-zก-๙0-9]+/, "") : ""; }
  function updateMenuLabels(head) {
    var d1 = head.querySelector(".m174-disp > summary"), d2 = head.querySelector(".m174-trk > summary");
    if (d1) {
      var dn = btnTxt("cp-dn"), z = btnTxt("cp-z"), mon = head.querySelector(".cp-monl b"), m = mon ? txt(mon) : "";
      var s1 = "⚙ แสดงผล" + (dn || z || m ? " · " + [dn, z, m ? "ถึง " + m : ""].filter(Boolean).join(" · ") : "");
      if (txt(d1) !== s1) d1.textContent = s1;
    }
    if (d2) {
      var au = head.querySelector('[data-mje="cp-tkauto"]'), at = au ? txt(au).replace(/^[^A-Za-zก-๙]+/, "") : "";
      var s2 = "📤 Tracker" + (at ? " · " + at : "");
      if (txt(d2) !== s2) d2.textContent = s2;
    }
  }
  function mkMenu(cls, title) {
    var det = el("details", "m174-menu " + cls), sm = el("summary", null, title);
    var pop = el("div", "m174-pop"); pop.setAttribute("role", "group");
    det.appendChild(sm); det.appendChild(pop);
    det.addEventListener("toggle", function () { if (det.open) { closeAll(det); placePop(det); } });
    return { det: det, pop: pop };
  }
  function placePop(det) {
    var pop = det.querySelector(".m174-pop"), sum = det.querySelector("summary"); if (!pop || !sum) return;
    pop.classList.remove("m174-placed");
    var r = sum.getBoundingClientRect(), vw = D.documentElement.clientWidth, vh = window.innerHeight, w = pop.offsetWidth, h = pop.offsetHeight;
    var left = Math.max(8, Math.min(vw - 8 - w, r.left)), top = r.bottom + 4;
    if (top + h > vh - 8) top = Math.max(8, r.top - 4 - h);
    pop.style.left = Math.round(left) + "px"; pop.style.top = Math.round(top) + "px"; pop.classList.add("m174-placed");
  }
  function closeAll(except) {
    closePops(except);
    Array.prototype.forEach.call(D.querySelectorAll("#viewMainJobs .m174-menu[open]"), function (o) { if (o !== except) o.open = false; });
  }
  function simplifyHead(head) {
    var q = function (k) { return head.querySelector('[data-mje="' + k + '"]'); };
    var disp = head.querySelector(".m174-disp"), trk = head.querySelector(".m174-trk");
    if (disp && trk && disp.parentNode === head) { updateMenuLabels(head); return; }
    // ต้องมีปุ่มพื้นฐานครบก่อนจึงจัด (กันจัดครึ่งๆ กลางๆ ตอน core ยังวาดไม่เสร็จ)
    var views = head.querySelectorAll(".cp-views"), mon = head.querySelector(".cp-mon");
    if (!q("cp-itadd") || !q("cp-tkall") || !mon || views.length < 2) return;
    var vTL = null, vDN = null, vZM = null;
    Array.prototype.forEach.call(views, function (g) {
      if (g.querySelector('[data-mje="cp-v"]')) vTL = g; else if (g.querySelector('[data-mje="cp-dn"]')) vDN = g; else if (g.querySelector('[data-mje="cp-z"]')) vZM = g;
    });
    if (!vTL || !vDN || !vZM) return;
    // ⚙ แสดงผล
    var m1 = mkMenu("m174-disp", "⚙ แสดงผล");
    var r1 = el("div", "m174-row"); r1.appendChild(el("span", "m174-lab", "รูปแบบ")); r1.appendChild(vDN);
    var r2 = el("div", "m174-row"); r2.appendChild(el("span", "m174-lab", "ขนาดตัวอักษร")); r2.appendChild(vZM);
    var r3 = el("div", "m174-row"); r3.appendChild(el("span", "m174-lab", "ช่วงเดือนที่แสดง")); r3.appendChild(mon);
    m1.pop.appendChild(r1); m1.pop.appendChild(r2); m1.pop.appendChild(r3);
    // 📤 Tracker
    var m2 = mkMenu("m174-trk", "📤 Tracker");
    ["cp-tkall", "cp-tkcal", "cp-tkauto"].forEach(function (k) {
      var b = q(k); if (!b) return;
      b.classList.add("m174-cmd"); b.removeAttribute("style"); m2.pop.appendChild(b);
    });
    // เรียงใหม่: ไทม์ไลน์|รายการ · เพิ่มรายการ · CSV · แสดงผล · Tracker
    var sepv = head.querySelector(".cp-sepv"); if (sepv) sepv.classList.add("m173-hide");
    var add = q("cp-itadd"), csv = q("cp-csv");
    head.appendChild(vTL); head.appendChild(add); if (csv) head.appendChild(csv);
    head.appendChild(m1.det); head.appendChild(m2.det);
    Array.prototype.forEach.call(head.querySelectorAll(".m173-br"), function (n) { n.remove(); });
    updateMenuLabels(head);
  }
  function tidyClaim() {
    var head = V.querySelector(".cp-head");
    if (!head) return;
    simplifyHead(head);
    var two = V.querySelector(".cp-two");
    if (two) {
      Array.prototype.forEach.call(two.querySelectorAll(":scope > .cp-box"), function (b) {
        var h = txt(b.querySelector("h4"));
        if (/จะถึง/.test(h)) b.classList.add("m173-up"); else if (/เลยกำหนด|เลื่อน/.test(h)) b.classList.add("m173-late");
      });
    }
    var src = V.querySelector(".cp-head ~ .ms-kpis");
    if (src) kpiChips(src);
    if (two) applyFold(two);
    // tooltip ปุ่มในแถว Gantt
    Array.prototype.forEach.call(V.querySelectorAll('.cp-tbl [data-mje="cp-tk"]'), function (b) {
      if (b.__t173) return; b.__t173 = 1;
      var m = /(\d+)\s*\/\s*(\d+)/.exec(txt(b));
      if (m) b.title = "ส่งเข้าปฏิทิน Tracker แล้ว " + m[1] + " จาก " + m[2] + " กิจกรรม — กดเพื่อส่งกิจกรรมของรายการนี้";
    });
  }

  /* ---------- วงรอบการทำงาน (ไม่พึ่ง rAF) ---------- */
  function observeView() {
    if (!mo) return;
    mo.disconnect();
    if (V) { mo.takeRecords(); mo.observe(V, { childList: true, subtree: true }); }
  }
  function syncView() {
    var cur = $("viewMainJobs");
    if (cur && cur !== V) { if (V) swaps++; V = cur; observeView(); return true; }
    return false;
  }
  var lastHead = "";
  function run() {
    if (busy) return;
    syncView();
    if (!V) return;
    busy = true; runs++;
    if (mo) mo.disconnect();
    try {
      try { injectCss(); } catch (e) { diag(e, "css"); }
      try { lastHead = tidyHead(); } catch (e) { diag(e, "head"); }
      try { tidyCards(); } catch (e) { diag(e, "cards"); }
      try { tidyPcr(); } catch (e) { diag(e, "pcr"); }
      try { tidyClaim(); } catch (e) { diag(e, "claim"); }
    } finally { busy = false; observeView(); }
  }
  function schedule(ms) { if (tm) return; tm = setTimeout(function () { tm = 0; run(); }, ms == null ? 30 : ms); }

  function needsWork() {
    if ($("viewMainJobs") !== V) return true;
    if (!V) return false;
    var tb = V.querySelector(".mje-tb");
    if (tb && !tb.classList.contains("mx-moved")) return true;
    if (pendingMoves() > 0) return true;
    var hero = V.querySelector(".ms-ovc");
    if (hero && !hero.querySelector(".mx-chips") && V.querySelectorAll(".ms-hero .ms-kpi .n").length >= 3) return true;
    var src = V.querySelector(".cp-head ~ .ms-kpis");
    if (src && !(src.nextElementSibling && src.nextElementSibling.classList.contains("m173-kpis"))) return true;
    var anyCard = V.querySelector(".mj-grid > .mj-card");
    if (anyCard) {
      var hasPath = !!V.querySelector(".mj-grid .mj-path"), body = V.querySelector("#mjBody") || V;
      if (hasPath !== body.classList.contains("m175-files")) return true;
      var needPcr = V.querySelector(".mj-grid > .mj-card:not(.m175-pcr) > .mj-k3"); if (needPcr) return true;
    }
    var head = V.querySelector(".cp-head");
    if (head && head.querySelector('[data-mje="cp-tkall"]') && head.querySelector(".cp-mon") && !head.querySelector(".m174-disp")) return true;
    if (head && head.querySelector(".m174-disp")) updateMenuLabels(head);
    return false;
  }

  function boot() {
    V = $("viewMainJobs");
    if (!V) return false;
    injectCss();
    mo = new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) if (list[i].addedNodes.length || list[i].removedNodes.length) { schedule(30); return; }
    });
    mo.observe(V, { childList: true, subtree: true });
    var main = $("qeMain") || D.body;
    moMain = new MutationObserver(function () { if ($("viewMainJobs") !== V) schedule(0); });
    moMain.observe(main, { childList: true, subtree: false });
    D.addEventListener("click", function (e) {
      var f = e.target && e.target.closest && e.target.closest("#viewMainJobs [data-m174=fold]");
      if (f) {
        e.preventDefault();
        var k = f.getAttribute("data-k"), open = f.getAttribute("aria-expanded") === "true";
        fold[k] = !open;
        var two = V.querySelector(".cp-two"); if (two) applyFold(two);
        return;
      }
      var inMenu = e.target && e.target.closest && e.target.closest("#viewMainJobs .m174-menu");
      if (inMenu) {
        var cmd = e.target.closest(".m174-cmd");
        if (cmd) setTimeout(function () { closeAll(null); }, 0);
        return;
      }
      if (V && V.querySelector(".m174-menu[open]") && !(e.target.closest && e.target.closest(".m174-pop"))) {
        closeAll(null);
      }
      var inMore = e.target && e.target.closest && e.target.closest("#viewMainJobs .mx-more");
      var item = e.target && e.target.closest && e.target.closest(".mx-pop>button");
      if (item) { setTimeout(function () { closePops(null); }, 0); return; }
      if (!inMore) closePops(null);
    });
    window.addEventListener("scroll", function () { closeAll(null); }, { passive: true, capture: true });
    window.addEventListener("resize", function () { closeAll(null); });
    D.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var o = D.querySelector("#viewMainJobs .mx-more[open],#viewMainJobs .m174-menu[open]");
      if (o) { o.open = false; var s = o.querySelector("summary"); if (s) s.focus(); e.preventDefault(); e.stopPropagation(); }
    }, true);
    D.addEventListener("visibilitychange", function () { if (!D.hidden) schedule(0); });
    setInterval(function () { if (!D.hidden && needsWork()) schedule(0); }, 800);
    run();
    window.QE175MainJobsUX = Object.freeze({
      version: "v175", refresh: run,
      errors: function () { return errors.slice(); },
      debug: function () {
        var cur = $("viewMainJobs"), tb = cur && cur.querySelector(".mje-tb");
        return { viewSwaps: swaps, viewConnected: !!(V && V.isConnected), runs: runs, lastHead: lastHead, toolbar: !!tb, toolbarMoved: !!(tb && tb.classList.contains("mx-moved")), bar: !!(cur && cur.querySelector(".mx-bar")), chips: !!(cur && cur.querySelector(".mx-chips")), claimKpi: !!(cur && cur.querySelector(".m173-kpis")), claimMenus: !!(cur && cur.querySelector(".m174-disp") && cur.querySelector(".m174-trk")), leftInToolbar: tb ? tb.querySelectorAll("button").length : 0, menuItems: cur && cur.querySelector(".mx-pop") ? cur.querySelector(".mx-pop").children.length : 0, pending: pendingMoves(), errors: errors.slice() };
      }
    });
    return true;
  }
  function start() { if (!boot()) { var n = 0, t = setInterval(function () { if (boot() || ++n > 80) clearInterval(t); }, 250); } }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start, { once: true }); else start();
})();
