/*! QE Elec. Daily Job Tracker — mainjobs-ux-v169.js  (ไฟล์ใหม่ · โหลดต่อจาก core-v125.min.js · เฉพาะหน้า "🧰 Main QE Jobs" #viewMainJobs)
    v169: ปรับส่วนหัวของทุกแท็บ + แท็บ 1 · PCR Status ให้เห็นข้อมูลเร็วและอ่านง่าย (ย้าย/ซ่อน/จัด CSS ขององค์ประกอบเดิม — ไม่คัดลอก ไม่แตะข้อมูล)
      อ่านโครงสร้างจริงจาก mainjobs-v98.min.js: หน้านี้ถูกวาดใหม่ทั้งหมดทุกครั้งที่แก้ไข (ot()) → ไฟล์นี้ดู #viewMainJobs ด้วย MutationObserver แล้วจัดซ้ำทุกครั้ง
      ส่วนหัว (ทุกแท็บ):
        1) ชื่อ + ✓ บันทึกล่าสุด อยู่แถวเดียว · แท็บ 6 อัน ขึ้นก่อนปุ่มจัดการ
        2) ปุ่มจัดการ: เหลือ ↩ ย้อนกลับ · 📜 ประวัติ · 💾 Backup + เมนู [⋯] (📂 นำเข้า · 🗑 ถังขยะ ไม่มีในหน้านี้ · ♻ คืนค่าเดิม สีแดงล่างสุด) + ปุ่ม ❓
        3) คำอธิบายสีส้ม 3 บรรทัด → ซ่อน กด ❓ จึงแสดง (ข้อความเดิมของระบบ ไม่แก้สักคำ)
        4) ♻ คืนค่าเดิม ใช้กล่องยืนยันเดิมของระบบ (window.confirm) ทำงานเหมือนเดิม
      แท็บ 1 · PCR Status:
        5) แถบสรุปเดียวสูง ~92px แทนวงกลมใหญ่ + การ์ด 4 ใบ: วงกลม % ขนาดเล็ก · 11 / 47 · แถบความคืบหน้า · Done / On-plan / Delay · ผู้รับผิดชอบ
        6) บรรทัด "📋 Status: Done 11 items / …" ที่ซ้ำ → ซ่อน
        7) การ์ด Customer / In-house / Supplier เตี้ยลง (~96px): ตัวเลข 3 ช่อง + แถบ + ลิงก์ในแถวเดียว
        8) ตารางผู้รับผิดชอบ: หัวตารางติดขอบตอนเลื่อน · ช่องตัวเลขที่เป็น 0 มีกรอบเห็นชัดขึ้น (ยังบอกได้ว่าพิมพ์ได้) · แถวกระชับ
      ไม่แตะ: ข้อมูล PCR / ช่อง input.mje-num / การนับรวม / Backup / นำเข้า / คืนค่าเดิม / ประวัติ / ลิงก์ / ซิงก์ Cloud / LINE / Teams
      ไม่มี network และไม่มี dependency ภายนอก */
(function () {
  "use strict";
  if (window.__QE169_MAINJOBS_UX) return;
  window.__QE169_MAINJOBS_UX = true;

  var D = document, V = null, busy = false, raf = 0, help = false, mo = null;
  function $(id) { return D.getElementById(id); }
  function diag(e) { try { window.QE86Diagnostics && window.QE86Diagnostics.capture(e, "mainjobs-ux-v169"); } catch (_) {} }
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
    P + ".mx-more>summary:focus-visible,.mx-help:focus-visible{outline:3px solid var(--ring,#93c5fd);outline-offset:2px}",
    ".mx-pop{position:fixed;z-index:10030;display:flex;flex-direction:column;gap:2px;min-width:210px;padding:6px;border:" + LINE + ";border-radius:12px;background:var(--pop,var(--card,#fff));box-shadow:0 12px 30px rgba(15,23,42,.22);visibility:hidden}",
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
    P + ".mx-chip.d b{color:var(--t-ok,#15803d)}.mx-chip.p b{color:var(--pri,#6d28d9)}.mx-chip.l b{color:var(--t-dang,#b91c1c)}.mx-chip.z b{color:var(--mut,#64748b)}",
    P + ".mx-dup{display:none!important}",
    /* การ์ด 3 ใบ */
    P + ".mj-grid{gap:10px!important;margin-bottom:12px!important;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))!important}",
    P + ".mj-grid>.mj-card{display:grid!important;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px 12px;padding:8px 12px!important;border-radius:14px!important;border-top-width:4px!important}",
    P + ".mj-grid>.mj-card>.mj-title{grid-column:1/-1;margin:0!important;gap:8px!important}",
    P + ".mj-grid>.mj-card .mj-ico{width:26px!important;height:26px!important;font-size:14px!important;border-radius:8px!important}",
    P + ".mj-grid>.mj-card .mj-title{align-items:center!important}",
    P + ".mj-grid>.mj-card .mj-title h3{font-size:14.5px!important}",
    P + ".mj-grid>.mj-card .mj-title p{display:none!important}",
    P + ".mj-grid>.mj-card>.mj-k3{grid-column:1;margin:0!important;gap:6px!important}",
    P + ".mj-grid>.mj-card>.mj-k3 .mj-k{padding:2px 4px!important;border-radius:9px!important;white-space:nowrap;line-height:1.3}",
    P + ".mj-grid>.mj-card>.mj-k3 .mj-k b{font-size:16px!important;display:inline!important;margin-right:4px}",
    P + ".mj-grid>.mj-card>.mj-k3 .mj-k small{display:inline!important;font-size:11.5px!important}",
    P + ".mj-grid>.mj-card>.mj-bar{grid-column:1;margin:0!important;height:7px!important}",
    P + ".mj-grid>.mj-card>.mj-meta{grid-column:1;margin:0!important}",
    P + ".mj-grid>.mj-card>.mj-btns{grid-column:2;grid-row:2/5;align-self:center;margin:0!important;flex-direction:column;align-items:stretch;gap:4px!important}",
    P + ".mj-grid>.mj-card>.mj-btns .mj-btn{padding:4px 9px!important;white-space:nowrap}",
    P + ".mj-grid>.mj-card>.mj-warn{grid-column:1/-1;margin:2px 0 0!important}",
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
    "@media(max-width:860px){" + P + ".ms-hero>.ms-card.ms-ovc{grid-template-columns:auto 1fr}" + P + ".mx-chips{grid-column:1/-1;justify-content:flex-start}" + P + ".mj-grid>.mj-card{grid-template-columns:1fr}" + P + ".mj-grid>.mj-card>.mj-btns{grid-column:1;grid-row:auto;flex-direction:row}}",
    "@media print{" + P + ".mx-more,.mx-help{display:none!important}}"
  ].join("\n");
  function injectCss() {
    if ($("qe169Css")) return;
    var st = D.createElement("style"); st.id = "qe169Css"; st.textContent = CSS; D.head.appendChild(st);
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

  /* ---------- ส่วนหัวทุกแท็บ ---------- */
  function tidyHead() {
    var tb = V.querySelector(".mje-tb");
    if (!tb) return;
    var bar = V.querySelector(".mx-bar");
    if (!bar) {
      bar = el("div", "mx-bar"); bar.setAttribute("data-mx", "bar");
      var order = ["undo", "log", "export"];
      order.forEach(function (k) { var b = tb.querySelector('[data-mje="' + k + '"]'); if (b) bar.appendChild(b); });
      // ปุ่มเมนู ⋯ : นำเข้า + คืนค่าเดิม (ย้ายปุ่มเดิม — ตัวรับคลิกของ core ผูกที่ #viewMainJobs แบบ delegate จึงทำงานต่อเหมือนเดิม)
      var det = el("details", "mx-more");
      det.innerHTML = '<summary aria-label="เมนูเพิ่มเติม" title="นำเข้า · คืนค่าเดิม">⋯</summary>';
      var pop = el("div", "mx-pop"); pop.setAttribute("role", "menu");
      var imp = tb.querySelector('[data-mje="import"]'), rst = tb.querySelector('[data-mje="reset"]');
      if (imp) { imp.setAttribute("role", "menuitem"); pop.appendChild(imp); }
      if (rst) { rst.setAttribute("role", "menuitem"); rst.classList.add("mx-danger"); rst.removeAttribute("style"); pop.appendChild(rst); }
      det.appendChild(pop); bar.appendChild(det);
      det.addEventListener("toggle", function () { if (det.open) { closePops(det); place(det); } });
      var hb = el("button", "mx-help", "❓"); hb.type = "button"; hb.title = "วิธีใช้ (ข้อความเดิมของระบบ)"; hb.setAttribute("aria-label", "แสดง/ซ่อนวิธีใช้"); hb.setAttribute("aria-pressed", String(help));
      hb.addEventListener("click", function () { help = !help; V.classList.toggle("mx-help-on", help); hb.setAttribute("aria-pressed", String(help)); });
      bar.appendChild(hb);
      var g = el("span", "grow"); bar.appendChild(g);
      var sv = tb.querySelector("#mjeSaved"); if (sv) bar.appendChild(sv);
      var file = tb.querySelector("#mjeFile"); if (file) bar.appendChild(file);
      tb.classList.add("mx-moved");
      // วางแถบหลังแท็บ
      var nav = V.querySelector(".ot-nav");
      if (nav && nav.parentNode) nav.parentNode.insertBefore(bar, nav.nextSibling); else tb.parentNode.insertBefore(bar, tb);
    }
    V.classList.toggle("mx-help-on", help);
    sweepLeft(tb);
  }
  // ปุ่มที่ไฟล์อื่นเติมเข้าแถบเดิมทีหลัง (เช่น 🗑 ถังขยะ) → ย้ายเข้าเมนู ⋯ ไม่ให้หายไปพร้อมแถบเดิม
  function sweepLeft(tb) {
    var bar = V.querySelector(".mx-bar"), pop = bar && bar.querySelector(".mx-pop"); if (!tb || !pop) return;
    var rst = pop.querySelector(".mx-danger");
    Array.prototype.slice.call(tb.querySelectorAll("button")).forEach(function (b) {
      if (b.closest(".mx-pop")) return;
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
      var vals = { d: txt(kp[0]), p: txt(kp[1]), l: txt(kp[2]), i: txt(kp[3]) };
      var html = '<span class="mx-chip d">✓ Done <b>' + vals.d + '</b></span><span class="mx-chip p">● On-plan <b>' + vals.p + '</b></span><span class="mx-chip l' + (vals.l === "0" ? " z" : "") + '">✗ Delay <b>' + vals.l + '</b></span><span class="mx-chip">👥 I/C <b>' + vals.i + "</b></span>";
      if (!chips) { chips = el("div", "mx-chips"); ovc.appendChild(chips); }
      if (chips.__sig !== html) { chips.__sig = html; chips.innerHTML = html; }
    }
    var tbl = V.querySelector(".mj-tbl"), tr1 = tbl && tbl.querySelector("thead tr");
    if (tr1) { var hh = Math.round(tr1.getBoundingClientRect().height); if (hh > 0 && tbl.style.getPropertyValue("--mx-h1") !== hh + "px") tbl.style.setProperty("--mx-h1", hh + "px"); }
    // บรรทัด Status ที่ซ้ำ
    var info = V.querySelectorAll("#mjeSumA .mj-info");
    Array.prototype.forEach.call(info, function (n) { if (/^\W*Status:/.test(txt(n))) n.classList.add("mx-dup"); });
  }

  function run() {
    if (busy || !V) return;
    busy = true;
    if (mo) mo.disconnect();
    try { injectCss(); tidyHead(); tidyPcr(); }
    catch (e) { diag(e); }
    finally { busy = false; if (mo) { mo.takeRecords(); mo.observe(V, { childList: true, subtree: true }); } }
  }
  function schedule() { if (raf) return; raf = (window.requestAnimationFrame || setTimeout)(function () { raf = 0; run(); }); }

  function boot() {
    V = $("viewMainJobs");
    if (!V) return false;
    injectCss();
    mo = new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) if (list[i].type === "childList" && (list[i].addedNodes.length || list[i].removedNodes.length)) { schedule(); return; }
    });
    mo.observe(V, { childList: true, subtree: true });
    D.addEventListener("click", function (e) {
      var inMore = e.target && e.target.closest && e.target.closest("#viewMainJobs .mx-more");
      var item = e.target && e.target.closest && e.target.closest(".mx-pop>button");
      if (item) { setTimeout(function () { closePops(null); }, 0); return; }
      if (!inMore) closePops(null);
    });
    window.addEventListener("scroll", function () { closePops(null); }, { passive: true, capture: true });
    window.addEventListener("resize", function () { closePops(null); });
    D.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var o = D.querySelector("#viewMainJobs .mx-more[open]");
      if (o) { o.open = false; var s = o.querySelector("summary"); if (s) s.focus(); e.preventDefault(); e.stopPropagation(); }
    }, true);
    run();
    [500, 1500].forEach(function (ms) { setTimeout(schedule, ms); });
    window.QE169MainJobsUX = Object.freeze({ version: "v169", refresh: run });
    return true;
  }
  function start() { if (!boot()) { var n = 0, t = setInterval(function () { if (boot() || ++n > 80) clearInterval(t); }, 250); } }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start, { once: true }); else start();
})();
