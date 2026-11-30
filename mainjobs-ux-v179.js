/*! QE Elec. Daily Job Tracker — mainjobs-ux-v179.js  (ไฟล์เดียวของหน้า "🧰 Main QE Jobs" #viewMainJobs · แทน mainjobs-ux-v175.js และรุ่นเก่าทั้งหมด · โหลดต่อจาก core-v125.min.js)
    v169–v175: ส่วนหัวทุกแท็บ (↩ 📜 💾 + เมนู ⋯ + ❓) · หา #viewMainJobs ใหม่ทุกครั้ง (core สร้างกล่องใหม่ทดแทน) · ถังขยะซ้ำในเมนูแก้แล้ว
               · การ์ด PCR เตี้ย · ตารางผู้รับผิดชอบ (หัวติด) · แท็บ 2 แผนกิจกรรม Q-patrol (เมนู ⚙ แสดงผล / 📤 Tracker · ชิปพับ · Gantt สูง)
               · แท็บ 2 > โฟลเดอร์ & ลิงก์ (การ์ดไม่ยับ Path บรรทัดเดียว)
    v179: "แถบสรุปสถานะ" แบบเดียวกันทุกหน้า (component กลาง buildStrip) — ใช้กับ 1 · PCR Status และ 2 · Claim & Complaint
          ชุดสีสถานะมาตรฐาน (ใช้เหมือนกันทั้ง วงกลม · แถบ 3 ส่วน · ชิป · ตัวเลข):
              ✓ Done = เขียว    ● On-plan = ม่วง    ✗ Delay = แดง
          - วงกลม: เขียวหนา แสดง % Done (พื้นวงเป็นกลาง ไม่ใช่สีม่วงเหมือนเดิม)
          - แถบความคืบหน้า: แบ่ง 3 ส่วนตามสีสถานะ (เดิมม่วงทั้งแถบ → ไม่เห็นสีเขียวของ Done)
          - ชิป Done / On-plan / Delay มีจุดสีตรงกับแถบ · แท็บ Claim ใช้แถบเดียวกัน แทนชิปเดี่ยวๆ (ชิป Total · เลยกำหนด · กิจกรรมที่จะถึง อยู่ในแถบเดียวกัน)
          - สีบล็อกประเภทกิจกรรมใน Gantt (Meeting เหลือง / Pre Q-Patrol ส้ม / Q-Patrol ฟ้า) ไม่เปลี่ยน — เป็นสี "ประเภท" ไม่ใช่ "สถานะ"
          - หน้าอื่น (3–6) เรียกใช้ buildStrip({title,d,p,l,...}) ได้เลย — window.QE179MainJobsUX.buildStrip
    ไม่แตะ: ข้อมูล / ช่อง input / การนับรวม / การลากเลื่อนกิจกรรม / Backup / นำเข้า / คืนค่าเดิม / ประวัติ / ถังขยะ / ลิงก์ / ซิงก์ Cloud / ส่งเข้า Tracker / LINE / Teams
    ย้าย/ซ่อน/จัด CSS ของปุ่มและกล่องเดิมเท่านั้น (ปุ่มเดิมคือ data-mje ตัวเดิม — core ผูกตัวรับคลิกแบบ delegate ที่ #viewMainJobs จึงทำงานต่อเหมือนเดิม)
    ไม่มี network และไม่มี dependency ภายนอก */
(function () {
  "use strict";
  if (window.__QE179_MAINJOBS_UX) return;
  window.__QE179_MAINJOBS_UX = true;
  window.__QE175_MAINJOBS_UX = window.__QE174_MAINJOBS_UX = window.__QE173_MAINJOBS_UX = window.__QE172_MAINJOBS_UX = window.__QE171_MAINJOBS_UX = window.__QE170_MAINJOBS_UX = window.__QE169_MAINJOBS_UX = true;

  var D = document, V = null, busy = false, tm = 0, help = false, mo = null, runs = 0, errors = [], swaps = 0, moMain = null;
  var fold = { late: null, up: null };            // null = ค่าเริ่มต้น (เลยกำหนด: เปิดถ้ามีรายการ · จะถึง: ปิด)
  function $(id) { return D.getElementById(id); }
  function diag(e, where) {
    try { errors.push((where || "") + ": " + String(e && e.message || e)); if (errors.length > 20) errors.shift(); } catch (_) {}
    try { window.QE86Diagnostics && window.QE86Diagnostics.capture(e, "mainjobs-ux-v179 " + (where || "")); } catch (_) {}
  }
  function el(tag, cls, text) { var n = D.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function txt(n) { return String((n && n.textContent) || "").replace(/\s+/g, " ").trim(); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- CSS ---------- */
  var P = "#viewMainJobs ";
  var LINE = "1px solid var(--line,#d6d3e6)";
  var CSS = [
    /* ชุดสีสถานะมาตรฐาน */
    "html{--st-d:#16a34a;--st-dt:#15803d;--st-p:#7c3aed;--st-pt:#6d28d9;--st-l:#dc2626;--st-lt:#b91c1c}",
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
    P + ".mx-more>summary:focus-visible,.mx-help:focus-visible,.m179-fold:focus-visible{outline:3px solid var(--ring,#93c5fd);outline-offset:2px}",
    ".mx-pop{position:fixed;z-index:10030;display:flex;flex-direction:column;gap:2px;min-width:210px;max-height:calc(100vh - 24px);overflow-y:auto;padding:6px;border:" + LINE + ";border-radius:12px;background:var(--pop,var(--card,#fff));box-shadow:0 12px 30px rgba(15,23,42,.22);visibility:hidden}",
    ".mx-placed{visibility:visible!important}",
    ".mx-pop>button{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:8px;width:100%!important;min-height:38px!important;margin:0!important;padding:6px 12px!important;border:0!important;border-radius:8px!important;background:transparent!important;color:var(--txt,#1e293b)!important;font-size:13.5px!important;font-weight:600!important;text-align:left!important;box-shadow:none!important;white-space:nowrap!important}",
    ".mx-pop>button:hover{background:var(--soft2,#f1f5f9)!important}",
    ".mx-pop>button.mx-danger{margin-top:4px!important;border-top:" + LINE + "!important;border-radius:0 0 8px 8px!important;color:var(--t-dang,#b91c1c)!important}",
    /* แท็บ */
    P + ".ot-nav{margin:0 0 10px!important;padding:6px 10px!important}",
    P + ".ot-chip{padding:5px 12px!important;font-size:13px!important}",

    /* ===== แถบสรุปสถานะ (component กลาง) ===== */
    P + ".ms-hero{display:none!important}",
    P + ".m179-strip{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:8px 18px;margin:0 0 10px;padding:8px 16px;border:" + LINE + ";border-radius:14px;background:linear-gradient(135deg,color-mix(in srgb,var(--pri,#6d28d9) 7%,var(--card,#fff)),var(--card,#fff))}",
    P + ".m179-donut{position:relative;width:72px;height:72px;flex:0 0 auto}",
    P + ".m179-donut svg{display:block;width:72px;height:72px;transform:rotate(-90deg)}",
    P + ".m179-donut .trk{fill:none;stroke:color-mix(in srgb,var(--mut,#64748b) 22%,var(--card,#fff));stroke-width:6}",
    P + ".m179-donut .arc{fill:none;stroke:var(--st-d);stroke-width:6;stroke-linecap:round;transition:stroke-dasharray .3s ease}",
    P + ".m179-donut .ct{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05}",
    P + ".m179-donut .ct b{font-size:16px;font-weight:850;color:var(--st-dt)}",
    P + ".m179-donut .ct small{font-size:9.5px;font-weight:700;color:var(--mut,#64748b)}",
    P + ".m179-main{min-width:0}",
    P + ".m179-eyebrow{font-size:11px;font-weight:700;color:var(--mut,#64748b);text-transform:uppercase;letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    P + ".m179-row{display:flex;align-items:center;gap:14px;margin:2px 0}",
    P + ".m179-big{flex:0 0 auto;font-size:28px;font-weight:850;line-height:1.1;color:var(--txt,#1e293b)}",
    P + ".m179-big b{color:var(--st-dt)}",
    P + ".m179-bar{display:flex;flex:1 1 auto;min-width:80px;height:12px;border-radius:99px;overflow:hidden;background:color-mix(in srgb,var(--mut,#64748b) 20%,var(--card,#fff))}",
    P + ".m179-bar i{display:block;height:100%;min-width:0}",
    P + ".m179-bar .d{background:var(--st-d)}.m179-bar .p{background:var(--st-p)}.m179-bar .l{background:var(--st-l)}",
    P + ".m179-sub{font-size:11.5px;color:var(--mut,#64748b);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    P + ".m179-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end}",
    P + ".m179-chip{display:inline-flex;align-items:center;gap:6px;min-height:30px;padding:2px 11px;border:" + LINE + ";border-radius:999px;background:var(--card,#fff);color:var(--txt,#1e293b);font:inherit;font-size:12.5px;font-weight:700;white-space:nowrap}",
    P + ".m179-chip b{font-size:15px}",
    P + ".m179-chip small{font-size:11px;font-weight:600;color:var(--mut,#64748b)}",
    P + ".m179-chip .dot{width:9px;height:9px;border-radius:50%;flex:0 0 auto;background:var(--mut,#64748b)}",
    P + ".m179-chip.d .dot{background:var(--st-d)}.m179-chip.d b{color:var(--st-dt)}",
    P + ".m179-chip.p .dot{background:var(--st-p)}.m179-chip.p b{color:var(--st-pt)}",
    P + ".m179-chip.l .dot{background:var(--st-l)}.m179-chip.l b{color:var(--st-lt)}",
    P + ".m179-chip.z b{color:var(--mut,#64748b)}",
    P + ".m179-fold{cursor:pointer}",
    P + ".m179-fold::after{content:'▸';margin-left:2px;font-size:10.5px;color:var(--mut,#64748b)}",
    P + ".m179-fold[aria-expanded=true]{border-color:var(--pri,#6d28d9);box-shadow:inset 0 0 0 1px var(--pri,#6d28d9)}",
    P + ".m179-fold[aria-expanded=true]::after{content:'▾'}",
    P + ".mx-dup{display:none!important}",
    "@media(max-width:900px){" + P + ".m179-strip{grid-template-columns:auto minmax(0,1fr)}" + P + ".m179-chips{grid-column:1/-1;justify-content:flex-start}" + P + ".m179-row{flex-wrap:wrap;gap:6px 12px}}",

    /* การ์ด 3 ใบ (เฉพาะการ์ด PCR ที่มีกล่องตัวเลข) */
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
    P + ".m173-br,.m173-hide{display:none!important}",
    P + ".cp-head .cp-views{gap:4px!important}",
    P + ".cp-head .cp-views button,.cp-head>button:not(.mje-ic),.cp-head .cp-auto{min-height:30px!important;padding:3px 10px!important;font-size:12px!important;line-height:1.2}",
    P + ".cp-head .cp-mon{display:flex;align-items:center;gap:4px;padding:2px 4px;border:" + LINE + ";border-radius:9px;background:var(--card,#fff)}",
    P + ".cp-head .cp-mon button{min-height:26px!important}",
    P + ".cp-head~.ms-kpis{display:none!important}",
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
    P + ".cp-head>.m174-menu,.cp-head>[data-mje=cp-csv],.cp-head>[data-mje=cp-itadd]{flex:0 0 auto}",
    P + ".cp-two{margin:0 0 8px!important}",
    P + ".cp-two.m173-one{grid-template-columns:minmax(0,1fr)!important}",
    P + ".cp-two.m173-none{display:none!important}",
    P + ".cp-two>.cp-box.m173-closed{display:none!important}",
    P + ".cp-two>.cp-box{padding:6px 12px!important;max-height:230px;overflow:auto}",
    P + ".cp-two>.cp-box>h4{display:none!important}",
    P + ".cp-two.m173-one>.cp-box{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:22px;max-height:none;overflow:visible}",
    P + ".cp-two.m173-one>.cp-box>.ms-sub{grid-column:1/-1}",
    P + ".cp-two .cp-nx{padding:4px 0!important}",
    P + ".cp-legend{margin:0 0 6px!important;gap:3px 12px!important;font-size:11.5px!important}",
    P + ".cp-legend i{width:12px!important;height:12px!important}",
    P + ".cp-wrap{max-height:calc(100vh - 60px)!important;min-height:320px}",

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
    "@media(max-width:860px){" + P + ".mj-grid>.mj-card.m175-pcr{grid-template-columns:1fr}" + P + ".mj-grid>.mj-card.m175-pcr>.mj-btns{grid-column:1;grid-row:auto;flex-direction:row}" + P + ".cp-two.m173-one{grid-template-columns:1fr!important}}",
    "@media print{" + P + ".mx-more,.mx-help{display:none!important}}"
  ].join("\n");
  function injectCss() {
    if ($("qe179Css")) return;
    ["qe169Css", "qe170Css", "qe171Css", "qe172Css", "qe173Css", "qe174Css", "qe175Css"].forEach(function (i) { var o = $(i); if (o) o.remove(); });
    var st = D.createElement("style"); st.id = "qe179Css"; st.textContent = CSS; D.head.appendChild(st);
  }

  /* ---------- component กลาง: แถบสรุปสถานะ ---------- */
  /* spec: { key, title, sub, d, p, l, total?, chips?:[{cls,label,n,small,fold}] , aria? }  สี: Done เขียว · On-plan ม่วง · Delay แดง */
  function pctOf(a, t) { return t > 0 ? Math.round(a / t * 100) : 0; }
  function segW(v, t) { if (!t || !(v > 0)) return 0; return Math.max(2, v / t * 100); }
  function specSig(s) {
    return [s.key, s.title, s.sub, s.d, s.p, s.l, s.total, (s.chips || []).map(function (c) { return [c.cls, c.label, c.n, c.small, c.fold].join("~"); }).join("^")].join("|");
  }
  function buildStrip(s) {
    var d = +s.d || 0, p = +s.p || 0, l = +s.l || 0, total = s.total != null ? +s.total : d + p + l;
    var pct = pctOf(d, total), C = 2 * Math.PI * 18, dash = (pct / 100 * C).toFixed(2) + " " + C.toFixed(2);
    var w = { d: segW(d, total), p: segW(p, total), l: segW(l, total) };
    var sum = w.d + w.p + w.l, k = sum > 100 ? 100 / sum : 1;
    var chips = '<span class="m179-chip d"><i class="dot"></i>✓ Done <b>' + d + '</b></span>' +
      '<span class="m179-chip p"><i class="dot"></i>● On-plan <b>' + p + '</b></span>' +
      '<span class="m179-chip l' + (l === 0 ? " z" : "") + '"><i class="dot"></i>✗ Delay <b>' + l + "</b></span>";
    (s.chips || []).forEach(function (c) {
      var inner = esc(c.label) + " <b>" + esc(c.n) + "</b>" + (c.small ? " <small>" + esc(c.small) + "</small>" : "");
      if (c.fold) chips += '<button type="button" class="m179-chip m179-fold ' + esc(c.cls || "") + '" data-m174="fold" data-k="' + esc(c.fold) + '" aria-expanded="false" title="' + esc(c.title || "กดเพื่อกาง/พับรายการ") + '">' + inner + "</button>";
      else chips += '<span class="m179-chip ' + esc(c.cls || "") + '">' + inner + "</span>";
    });
    var box = el("div", "m179-strip"); box.setAttribute("data-m179", s.key || "");
    box.innerHTML =
      '<div class="m179-donut" role="img" aria-label="Done ' + pct + ' เปอร์เซ็นต์"><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="trk" cx="22" cy="22" r="18"/><circle class="arc" cx="22" cy="22" r="18" stroke-dasharray="' + dash + '"/></svg><span class="ct"><b>' + pct + '%</b><small>Done</small></span></div>' +
      '<div class="m179-main"><div class="m179-eyebrow">' + esc(s.title || "") + "</div>" +
      '<div class="m179-row"><span class="m179-big"><b>' + d + "</b> / " + total + '</span><div class="m179-bar" role="img" aria-label="Done ' + d + ' · On-plan ' + p + ' · Delay ' + l + '"><i class="d" style="width:' + (w.d * k).toFixed(2) + '%" title="Done ' + d + '"></i><i class="p" style="width:' + (w.p * k).toFixed(2) + '%" title="On-plan ' + p + '"></i><i class="l" style="width:' + (w.l * k).toFixed(2) + '%" title="Delay ' + l + '"></i></div></div>' +
      '<div class="m179-sub">' + esc(s.sub || "") + "</div></div>" +
      '<div class="m179-chips">' + chips + "</div>";
    box.__sig = specSig(s);
    return box;
  }
  function mountStrip(spec, anchor, where) {
    var cur = V.querySelector('.m179-strip[data-m179="' + spec.key + '"]');
    if (cur && cur.__sig === specSig(spec) && cur.isConnected) return cur;
    var nu = buildStrip(spec);
    if (cur) cur.replaceWith(nu);
    else if (where === "before") anchor.parentNode.insertBefore(nu, anchor);
    else anchor.parentNode.insertBefore(nu, anchor.nextSibling);
    return nu;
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
      det.addEventListener("toggle", function () { if (det.open) { closeAll(det); place(det); } });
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

  /* ---------- แท็บ 1: PCR Status → แถบสรุปสถานะ ---------- */
  function pcrSpec() {
    var hero = V.querySelector(".ms-hero"); if (!hero) return null;
    var kp = hero.querySelectorAll(".ms-kpi .n"); if (kp.length < 3) return null;
    var num = function (n) { var m = /-?\d+/.exec(txt(n)); return m ? +m[0] : 0; };
    var eb = txt(hero.querySelector(".ms-eyebrow")).replace(/^[^A-Za-zก-๙0-9]+/, ""), mut = txt(hero.querySelector(".ms-mut"));
    var chips = []; if (kp[3]) chips.push({ cls: "", label: "👥 I/C", n: txt(kp[3]) });
    return { key: "pcr", title: eb || "PCR Status", sub: mut, d: num(kp[0]), p: num(kp[1]), l: num(kp[2]), chips: chips };
  }
  function tidyPcr() {
    var spec = pcrSpec(), hero = V.querySelector(".ms-hero");
    if (spec && hero) mountStrip(spec, hero, "before");
    var tbl = V.querySelector(".mj-tbl"), tr1 = tbl && tbl.querySelector("thead tr");
    if (tr1) { var hh = Math.round(tr1.getBoundingClientRect().height); if (hh > 0 && tbl.style.getPropertyValue("--mx-h1") !== hh + "px") tbl.style.setProperty("--mx-h1", hh + "px"); }
    Array.prototype.forEach.call(V.querySelectorAll(".mj-info"), function (n) { if (/^\W*Status:/.test(txt(n))) n.classList.add("mx-dup"); });
  }

  /* ---------- การ์ด PCR / แท็บโฟลเดอร์ ---------- */
  function tidyCards() {
    Array.prototype.forEach.call(V.querySelectorAll(".mj-grid > .mj-card"), function (c) {
      var pcr = !!c.querySelector(":scope > .mj-k3");
      if (c.classList.contains("m175-pcr") !== pcr) c.classList.toggle("m175-pcr", pcr);
    });
    var files = false;
    Array.prototype.forEach.call(V.querySelectorAll(".mj-grid"), function (g) { if (g.querySelector(".mj-path")) files = true; });
    var body = V.querySelector("#mjBody") || V;
    if (body.classList.contains("m175-files") !== files) body.classList.toggle("m175-files", files);
    Array.prototype.forEach.call(V.querySelectorAll(".mj-path code"), function (c) { var t = txt(c); if (c.title !== t) c.title = t; });
  }

  /* ---------- แท็บ 2: แผนกิจกรรม Q-patrol audit ---------- */
  function claimSpec(src, two) {
    var d = 0, p = 0, l = 0, total = null, late = 0, pctD = "";
    Array.prototype.forEach.call(src.querySelectorAll(".ms-kpi"), function (k) {
      var n = +(/\d+/.exec(txt(k.querySelector(".n"))) || [0])[0], lb = txt(k.querySelector(".l"));
      if (/^Done/.test(lb)) d = n; else if (/^On-plan/.test(lb)) p = n; else if (/^Delay/.test(lb)) l = n;
      else if (/^Total/i.test(lb)) total = n; else if (/เลยกำหนด/.test(lb)) late = n;
    });
    if (total == null) total = d + p + l;
    var upN = two && two.querySelector(".m173-up") ? two.querySelectorAll(".m173-up .cp-nx").length : 0;
    var chips = [{ cls: "", label: "📋 Total", n: String(total), small: "รายการ" }];
    if (two) {
      chips.push({ cls: "l" + (late === 0 ? " z" : ""), label: "⚠ เลยกำหนด", n: String(late), fold: "late", title: "กดเพื่อกาง/พับรายการเลยกำหนด" });
      chips.push({ cls: "", label: "⏳ กิจกรรมที่จะถึง", n: String(upN), fold: "up", title: "กดเพื่อกาง/พับกิจกรรมที่จะถึง" });
    } else chips.push({ cls: "l" + (late === 0 ? " z" : ""), label: "⚠ เลยกำหนด", n: String(late) });
    return { key: "claim", title: "Q-patrol audit · สถานะรายการ", sub: "รายการที่ Done แล้ว จากทั้งหมด " + total + " รายการ", d: d, p: p, l: l, total: total, chips: chips };
  }
  function applyFold(two) {
    var up = two.querySelector(".m173-up"), late = two.querySelector(".m173-late");
    var lateN = late ? late.querySelectorAll(".cp-nx").length : 0;
    var lateOpen = fold.late != null ? fold.late : lateN > 0, upOpen = fold.up != null ? fold.up : false;
    if (late) late.classList.toggle("m173-closed", !lateOpen);
    if (up) up.classList.toggle("m173-closed", !upOpen);
    var open = (lateOpen && late ? 1 : 0) + (upOpen && up ? 1 : 0);
    two.classList.toggle("m173-none", open === 0);
    two.classList.toggle("m173-one", open === 1);
    var bl = V.querySelector('.m179-strip [data-k="late"]'), bu = V.querySelector('.m179-strip [data-k="up"]');
    if (bl) bl.setAttribute("aria-expanded", String(lateOpen));
    if (bu) bu.setAttribute("aria-expanded", String(upOpen));
  }
  function curBtn(head, k) { var b = head.querySelector('[data-mje="' + k + '"].on'); return b ? txt(b).replace(/^[^A-Za-zก-๙0-9]+/, "") : ""; }
  function updateMenuLabels(head) {
    var d1 = head.querySelector(".m174-disp > summary"), d2 = head.querySelector(".m174-trk > summary");
    if (d1) {
      var dn = curBtn(head, "cp-dn"), z = curBtn(head, "cp-z"), mon = head.querySelector(".cp-monl b"), m = mon ? txt(mon) : "";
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
    var views = head.querySelectorAll(".cp-views"), mon = head.querySelector(".cp-mon");
    if (!q("cp-itadd") || !q("cp-tkall") || !mon || views.length < 2) return;
    var vTL = null, vDN = null, vZM = null;
    Array.prototype.forEach.call(views, function (g) {
      if (g.querySelector('[data-mje="cp-v"]')) vTL = g; else if (g.querySelector('[data-mje="cp-dn"]')) vDN = g; else if (g.querySelector('[data-mje="cp-z"]')) vZM = g;
    });
    if (!vTL || !vDN || !vZM) return;
    var m1 = mkMenu("m174-disp", "⚙ แสดงผล");
    var r1 = el("div", "m174-row"); r1.appendChild(el("span", "m174-lab", "รูปแบบ")); r1.appendChild(vDN);
    var r2 = el("div", "m174-row"); r2.appendChild(el("span", "m174-lab", "ขนาดตัวอักษร")); r2.appendChild(vZM);
    var r3 = el("div", "m174-row"); r3.appendChild(el("span", "m174-lab", "ช่วงเดือนที่แสดง")); r3.appendChild(mon);
    m1.pop.appendChild(r1); m1.pop.appendChild(r2); m1.pop.appendChild(r3);
    var m2 = mkMenu("m174-trk", "📤 Tracker");
    ["cp-tkall", "cp-tkcal", "cp-tkauto"].forEach(function (k) {
      var b = q(k); if (!b) return;
      b.classList.add("m174-cmd"); b.removeAttribute("style"); m2.pop.appendChild(b);
    });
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
    if (src) mountStrip(claimSpec(src, two), src, "after");
    if (two) applyFold(two);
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
    var ps = pcrSpec();
    if (ps) { var cur = V.querySelector('.m179-strip[data-m179="pcr"]'); if (!cur || cur.__sig !== specSig(ps)) return true; }
    var anyCard = V.querySelector(".mj-grid > .mj-card");
    if (anyCard) {
      var hasPath = !!V.querySelector(".mj-grid .mj-path"), body = V.querySelector("#mjBody") || V;
      if (hasPath !== body.classList.contains("m175-files")) return true;
      if (V.querySelector(".mj-grid > .mj-card:not(.m175-pcr) > .mj-k3")) return true;
    }
    var src = V.querySelector(".cp-head ~ .ms-kpis");
    if (src) {
      var two = V.querySelector(".cp-two"), cs = V.querySelector('.m179-strip[data-m179="claim"]');
      if (!cs) return true;
      if (two && !two.querySelector(".m173-up,.m173-late")) return true;
      if (cs.__sig !== specSig(claimSpec(src, two))) return true;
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
      var inMore = e.target && e.target.closest && e.target.closest("#viewMainJobs .mx-more");
      var item = e.target && e.target.closest && e.target.closest(".mx-pop>button");
      if (item) { setTimeout(function () { closeAll(null); }, 0); return; }
      if (!inMore && !(e.target.closest && e.target.closest(".m174-pop"))) closeAll(null);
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
    window.QE179MainJobsUX = Object.freeze({
      version: "v179", refresh: run, buildStrip: buildStrip,
      errors: function () { return errors.slice(); },
      debug: function () {
        var cur = $("viewMainJobs"), tb = cur && cur.querySelector(".mje-tb");
        return { viewSwaps: swaps, viewConnected: !!(V && V.isConnected), runs: runs, lastHead: lastHead, toolbar: !!tb, toolbarMoved: !!(tb && tb.classList.contains("mx-moved")), bar: !!(cur && cur.querySelector(".mx-bar")), strips: cur ? Array.prototype.map.call(cur.querySelectorAll(".m179-strip"), function (s) { return s.getAttribute("data-m179"); }) : [], claimMenus: !!(cur && cur.querySelector(".m174-disp") && cur.querySelector(".m174-trk")), leftInToolbar: tb ? tb.querySelectorAll("button").length : 0, menuItems: cur && cur.querySelector(".mx-pop") ? cur.querySelector(".mx-pop").children.length : 0, pending: pendingMoves(), errors: errors.slice() };
      }
    });
    return true;
  }
  function start() { if (!boot()) { var n = 0, t = setInterval(function () { if (boot() || ++n > 80) clearInterval(t); }, 250); } }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start, { once: true }); else start();
})();
