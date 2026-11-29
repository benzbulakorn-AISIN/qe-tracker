/*! QE Elec. Daily Job Tracker — checklist-ux-v166.js  (ไฟล์ใหม่ · โหลดต่อจาก core-v125.min.js · เฉพาะหน้า "📝 Checklist รายวัน" #viewSheet)
    v166: จัดหน้า Checklist ให้เห็นตารางเร็วและอ่านง่าย (CSS + ย้ายปุ่มเดิม ไม่เขียนระบบใหม่)
      1) หัวหน้า: ปุ่มข้อมูลที่ใช้นานๆ ครั้ง (Copy → Excel · CSV · Backup · Restore · ถังขยะ) ย้ายเข้าเมนู [⋯] — เหลือ ✓ Confirm + ⤵ งานค้าง + ❓ + ⋯
         ปุ่มเดิมยังเป็นตัวเดิม (ย้าย ไม่คัดลอก → ตัวรับคลิก/ID เดิมครบ)
      2) คำอธิบายใต้ชื่อหน้าและคีย์ลัด 3 บรรทัด → ซ่อน กดปุ่ม ❓ วิธีใช้ จึงแสดง
      3) แท็บคน: แคปซูลเล็ก ตัวเลขสั้น "3 · ✓1" · แท็บที่ 0 รายการ "จางแต่กดได้" · แท็บที่เลือก = สีอ่อนมีกรอบ (ไม่แย่งสายตาปุ่ม Confirm) · "ทั้งหมด" ขึ้นก่อน · ย้ายไปไว้ใต้แถบวันที่
      4) ตาราง: หัวตารางใหม่ติดขอบบน (sticky) ตรงกับคอลัมน์ · แถวกระชับ (~34px) · สัดส่วน รายการ 46% / ผู้รับผิดชอบ / หมายเหตุ 28% / Tracker
         ฟอนต์ในช่อง = ขนาดที่ตั้งด้วย A− A+ ลบ 2px (ค่าเริ่มต้น 15px)
      5) คอลัมน์ "จัดการ" (↑ ↓ ✕) → เมนู [⋮] ต่อแถว (⬆ ย้ายขึ้น · ⬇ ย้ายลง · 🗑 ลบแถว สีแดงล่างสุด) — ลากที่เลขแถวเพื่อย้าย และคีย์ลัด Alt+↑/↓ ยังใช้ได้เหมือนเดิม
      6) กล่อง "บันทึกเพิ่มเติม" เตี้ยลง (ลากขยายได้เหมือนเดิม)
    ไม่แตะ: ข้อมูล Checklist / key / การบันทึกอัตโนมัติ / Confirm / ส่งไป Tracker / ถังขยะ / Backup / Cloud / LINE / Teams
    ไม่มี network และไม่มี dependency ภายนอก */
(function () {
  "use strict";
  if (window.__QE166_CHECKLIST_UX) return;
  window.__QE166_CHECKLIST_UX = true;

  var D = document, V = null, W = null, busy = false, raf = 0;
  function $(id) { return D.getElementById(id); }
  function diag(e) { try { window.QE86Diagnostics && window.QE86Diagnostics.capture(e, "checklist-ux-v166"); } catch (_) {} }
  function el(tag, cls, text) { var n = D.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function txt(n) { return String((n && n.textContent) || "").replace(/\s+/g, " ").trim(); }

  /* ---------- CSS ---------- */
  var P = "#viewSheet ";
  var LINE = "1px solid var(--line,#d6d3e6)";
  var CSS = [
    P + "{--ck-cols:44px 40px minmax(0,46fr) 118px minmax(0,28fr) 40px 104px}",
    P + ".ck-hide{display:none!important}",
    /* หัว */
    P + ".ck-more{position:relative;display:inline-block;vertical-align:middle;margin-left:6px}",
    P + ".ck-more>summary{list-style:none;display:inline-flex;align-items:center;justify-content:center;min-width:38px;min-height:36px;padding:0 10px;border:1px solid var(--line,#cbd5e1);border-radius:10px;background:var(--card,#fff);color:var(--txt,#1e293b);font-size:18px;font-weight:900;cursor:pointer;user-select:none}",
    P + ".ck-more>summary::-webkit-details-marker{display:none}",
    P + ".ck-more[open]>summary{border-color:var(--pri,#6d28d9)}",
    P + ".ck-help{min-width:38px;min-height:36px;margin-left:6px;padding:0 10px;border:1px solid var(--line,#cbd5e1);border-radius:10px;background:var(--card,#fff);color:var(--txt,#1e293b);font-size:15px;font-weight:800;cursor:pointer;vertical-align:middle}",
    P + ".ck-help[aria-pressed=true]{border-color:var(--pri,#6d28d9);box-shadow:inset 0 0 0 1px var(--pri,#6d28d9)}",
    P + ".ck-more>summary:focus-visible,.ck-help:focus-visible,.ck-rowmore>summary:focus-visible,.sh-owner-tab:focus-visible{outline:3px solid var(--ring,#93c5fd);outline-offset:2px}",
    ".ck-pop{position:fixed;z-index:10030;display:flex;flex-direction:column;gap:2px;min-width:210px;max-height:70vh;overflow:auto;padding:6px;border:1px solid var(--line,#cbd5e1);border-radius:12px;background:var(--pop,var(--card,#fff));box-shadow:0 12px 30px rgba(15,23,42,.22);visibility:hidden}",
    ".ck-placed{visibility:visible!important}",
    ".ck-pop>button{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:8px;width:100%!important;min-height:38px!important;height:auto!important;margin:0!important;padding:6px 12px!important;border:0!important;border-radius:8px!important;background:transparent!important;color:var(--txt,#1e293b)!important;font-size:13.5px!important;font-weight:600!important;text-align:left!important;box-shadow:none!important;white-space:nowrap!important;animation:none!important}",
    ".ck-pop>button:hover{background:var(--soft2,#f1f5f9)!important}",
    ".ck-pop>button.ck-danger{margin-top:4px!important;border-top:1px solid var(--line,#cbd5e1)!important;border-radius:0 0 8px 8px!important;color:var(--t-dang,#b91c1c)!important}",
    P + ".ck-hint{display:none!important}",
    "#viewSheet.ck-help-on .ck-hint{display:block!important}",
    /* แท็บคน */
    P + "#shOwnerTabs{display:flex!important;flex-wrap:wrap!important;grid-template-columns:none!important;gap:6px!important;margin:0 0 8px!important}",
    P + "#shOwnerTabs .sh-owner-tab{display:inline-flex!important;flex-direction:row!important;align-items:center!important;gap:7px!important;flex:0 0 auto!important;width:auto!important;min-width:0!important;min-height:34px!important;padding:3px 12px!important;margin:0!important;border:1px solid var(--line,#cbd5e1)!important;border-radius:999px!important;background:var(--card,#fff)!important;color:var(--txt,#1e293b)!important;box-shadow:none!important;text-align:left!important;cursor:pointer}",
    P + "#shOwnerTabs .sh-owner-tab b{font-size:13.5px!important;font-weight:750!important;line-height:1.2!important;color:inherit!important;white-space:nowrap}",
    P + "#shOwnerTabs .sh-owner-tab span{display:inline-block!important;min-width:20px;padding:0 7px;border-radius:999px;background:var(--soft2,#f1f5f9)!important;color:inherit!important;font-size:12px!important;font-weight:700!important;line-height:1.6!important;white-space:nowrap;text-align:center}",
    P + "#shOwnerTabs .sh-owner-tab span:empty{display:none!important}",
    P + "#shOwnerTabs .sh-owner-tab[data-owner=all]{order:-1}",
    P + "#shOwnerTabs .sh-owner-tab:hover{border-color:var(--pri,#6d28d9)!important}",
    P + "#shOwnerTabs .sh-owner-tab.ck-z:not(.on){opacity:.55}",
    P + "#shOwnerTabs .sh-owner-tab.on{background:color-mix(in srgb,var(--pri,#6d28d9) 14%,var(--card,#fff))!important;border-color:var(--pri,#6d28d9)!important;color:var(--txt,#1e293b)!important;box-shadow:inset 0 0 0 1px var(--pri,#6d28d9)!important}",
    P + "#shOwnerTabs .sh-owner-tab.on b{font-weight:850!important}",
    P + "#shOwnerTabs .sh-owner-tab.on span{background:var(--pri,#6d28d9)!important;color:var(--on-pri,#fff)!important}",
    /* หัวตาราง + แถว */
    P + ".ck-orig-head{display:none!important}",
    P + ".ck-head,.sh-row{display:grid!important;grid-template-columns:var(--ck-cols)!important;column-gap:0!important;align-items:stretch!important;box-sizing:border-box}",
    P + ".ck-head{position:sticky;top:0;z-index:6;margin:0;padding:0;border:" + LINE + ";border-radius:12px 12px 0 0;background:color-mix(in srgb,var(--soft2,#ede9fe) 75%,var(--pop,#fff));color:var(--mut,#64748b);font-size:12px;font-weight:700}",
    P + ".ck-head>div{display:flex;align-items:center;min-height:30px;padding:0 8px;border-left:" + LINE + "}",
    P + ".ck-head>div:first-child{border-left:0;justify-content:center}",
    P + ".ck-head>div:nth-child(2),.ck-head>div:nth-child(6){justify-content:center}",
    P + ".ck-head>div:nth-child(7){justify-content:center}",
    P + ".sh-row{min-height:34px!important;margin:0!important;padding:0!important;gap:0!important}",
    P + ".sh-row:hover{background:color-mix(in srgb,var(--pri,#6d28d9) 5%,var(--card,#fff))}",
    P + ".sh-row>*{min-width:0;box-sizing:border-box;display:flex!important;align-items:center;padding-top:2px!important;padding-bottom:2px!important;padding-right:6px!important}",
    P + ".sh-row>:not(:nth-child(3)){padding-left:6px!important}",
    P + ".sh-row>:nth-child(3){align-items:flex-start}",
    P + ".sh-row>:nth-child(3)>.sh-txt,.sh-row>:nth-child(5)>.sh-note{flex:1 1 auto}",
    P + ".sh-no{justify-content:center;gap:4px}",
    P + ".sh-st{justify-content:center;cursor:pointer}",
    P + ".sh-txt,.sh-note{width:100%;min-height:26px!important;padding:3px 6px!important;line-height:1.4!important;font-size:calc(var(--shfs,17px) - 2px)!important;resize:none}",
    P + ".sh-own select{width:100%;height:28px;padding:0 4px;font-size:13px}",
    P + ".sh-ac{justify-content:center}",
    P + ".sh-tk{justify-content:center}",
    P + ".sh-tk .btn-p,.sh-tk .btn-g{padding:3px 9px!important;min-height:28px;font-size:12.5px!important;white-space:nowrap}",
    /* เมนูแถว */
    P + ".ck-rowmore{position:relative}",
    P + ".ck-rowmore>summary{list-style:none;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--txt,#1e293b);opacity:.65;font-size:16px;font-weight:900;cursor:pointer;user-select:none}",
    P + ".ck-rowmore>summary::-webkit-details-marker{display:none}",
    P + ".sh-row:hover .ck-rowmore>summary,.ck-rowmore[open]>summary{border-color:var(--line,#cbd5e1);background:var(--card,#fff);color:var(--txt,#1e293b)}",
    P + ".ck-rowmore[open]>summary{border-color:var(--pri,#6d28d9)}",
    /* ปุ่มเพิ่มแถว + บันทึกเพิ่มเติม */
    P + "#shAdd{min-height:32px!important;padding:3px 14px!important;font-size:13px!important}",
    P + "#ntEd{height:140px;min-height:96px!important}",
    "@media(max-width:820px){" + P + "#shWrap{overflow-x:auto}" + P + ".ck-head,.sh-row{min-width:720px}}",
    "@media print{" + P + ".ck-more,.ck-help,.ck-rowmore{display:none!important}}"
  ].join("\n");
  function injectCss() {
    if ($("qe166Css")) return;
    var st = D.createElement("style"); st.id = "qe166Css"; st.textContent = CSS; D.head.appendChild(st);
  }

  /* ---------- หา element ที่ไม่มี ID ---------- */
  function deepestText(re, exclude) {
    var hit = null, list = V.querySelectorAll("p,div,span,small,section,header,h1,h2,h3");
    for (var i = 0; i < list.length; i++) {
      var n = list[i];
      if (exclude && n.closest(exclude)) continue;
      if (re.test(txt(n))) hit = n;                       // ลำดับ DOM: ลูกมาทีหลังพ่อ → ตัวสุดท้ายที่ผ่าน = ลึกสุด
    }
    return hit;
  }
  function climbToChildOf(n, parent) {
    while (n && n.parentNode && n.parentNode !== parent) n = n.parentNode;
    return n && n.parentNode === parent ? n : null;
  }

  /* ---------- เมนูลอย ---------- */
  function place(det, pop) {
    var sum = det.querySelector("summary"); if (!sum || !pop) return;
    pop.classList.remove("ck-placed");
    var r = sum.getBoundingClientRect(), vw = D.documentElement.clientWidth, vh = window.innerHeight;
    var w = pop.offsetWidth, h = pop.offsetHeight;
    var left = Math.max(8, Math.min(vw - 8 - w, r.right - w)), top = r.bottom + 4;
    if (top + h > vh - 8) top = Math.max(8, r.top - 4 - h);
    pop.style.left = Math.round(left) + "px"; pop.style.top = Math.round(top) + "px"; pop.classList.add("ck-placed");
  }
  function closePops(except) {
    Array.prototype.forEach.call(D.querySelectorAll("#viewSheet .ck-more[open],#viewSheet .ck-rowmore[open]"), function (o) { if (o !== except) o.open = false; });
  }

  /* ---------- หัวหน้า: ปุ่ม / คำอธิบาย / แท็บ ---------- */
  var topDone = false;
  function tidyTop() {
    if (topDone) return;
    var conf = $("shConfirm"); if (!conf) return;
    topDone = true;
    var carry = $("shCarry");
    // ปุ่มที่ใช้นานๆ ครั้ง → เมนู ⋯
    var items = [$("shCopy"), $("shCsv"), $("shExp"), $("shImp")];
    Array.prototype.forEach.call(V.querySelectorAll("button"), function (b) {
      if (b.closest(".sh-row,.ck-more,#shRes") || items.indexOf(b) >= 0) return;
      if (/ถังขยะ/.test(txt(b)) && !b.id.match(/^(shAdd|shConfirm|shCarry)$/)) items.push(b);
    });
    items = items.filter(Boolean);
    var anchor = carry || conf, hostRow = anchor.parentNode;
    var det = el("details", "ck-more");
    det.innerHTML = '<summary aria-label="เมนูเพิ่มเติม" title="Copy → Excel · CSV · Backup · Restore · ถังขยะ">⋯</summary>';
    var pop = el("div", "ck-pop"); pop.setAttribute("role", "menu");
    var oldRows = [];
    items.forEach(function (b) { if (b.parentNode && oldRows.indexOf(b.parentNode) < 0) oldRows.push(b.parentNode); pop.appendChild(b); b.setAttribute("role", "menuitem"); });
    det.appendChild(pop);
    var help = el("button", "ck-help", "❓"); help.type = "button"; help.title = "วิธีใช้ / คีย์ลัด"; help.setAttribute("aria-label", "วิธีใช้และคีย์ลัด"); help.setAttribute("aria-pressed", "false");
    help.addEventListener("click", function () { var on = V.classList.toggle("ck-help-on"); help.setAttribute("aria-pressed", String(on)); });
    hostRow.insertBefore(help, anchor.nextSibling); hostRow.insertBefore(det, help.nextSibling);
    det.addEventListener("toggle", function () { if (det.open) { closePops(det); place(det, pop); } });
    // แถวปุ่มเดิมที่ว่างแล้ว → ซ่อน
    oldRows.forEach(function (r) { if (r !== hostRow && !r.querySelector("button,input,select")) r.classList.add("ck-hide"); });
    if (carry) { var full = txt(carry); carry.title = carry.title || "ดึงงานค้างจากวันก่อนมาวันนี้"; if (/ดึงงานค้าง/.test(full)) { carry.textContent = "⤵ งานค้าง"; carry.setAttribute("aria-label", "ดึงงานค้างจากวันก่อน"); } }
    // คำอธิบาย / คีย์ลัด
    var hint = deepestText(/คลิกช่อง\s*✓.*เพื่อสลับ|คลิกช่อง.*Enter/, ".sh-row,#shBody,#shRes");
    if (hint) {
      var hb = climbToChildOf(hint, hint.parentNode) || hint;
      hint.classList.add("ck-hint");
      var cur = hint; while (cur.parentNode && cur.parentNode !== V && txt(cur.parentNode).length < txt(hint).length + 20 && !cur.parentNode.querySelector("#shBody")) { cur = cur.parentNode; cur.classList.add("ck-hint"); }
    }
    var desc = deepestText(/^จดรายการที่ต้องทำในแต่ละวัน/, ".sh-row,#shBody,.ck-hint");
    if (desc) { desc.classList.add("ck-hide"); }
    // แท็บคน → ไว้ใต้แถบวันที่ (เฉพาะเมื่ออยู่ใต้พ่อเดียวกัน)
    var tabs = $("shOwnerTabs");
    if (tabs && tabs.parentNode) {
      var bar = climbToChildOf(conf, tabs.parentNode);
      if (bar && bar !== tabs && tabs.compareDocumentPosition(bar) & Node.DOCUMENT_POSITION_FOLLOWING) tabs.parentNode.insertBefore(tabs, bar.nextSibling);
    }
  }

  function tidyTabs() {
    var t = $("shOwnerTabs"); if (!t) return;
    Array.prototype.forEach.call(t.querySelectorAll(".sh-owner-tab"), function (b) {
      var sp = b.querySelector("span"), nm = txt(b.querySelector("b"));
      if (!sp) return;
      var m = /^(\d+)\s*รายการ\s*·\s*เสร็จ\s*(\d+)/.exec(txt(sp));
      if (m) {
        var n = +m[1], d = +m[2];
        b.classList.toggle("ck-z", n === 0);
        sp.textContent = n ? (n + " · ✓" + d) : "";
        b.title = nm + " — " + n + " รายการ · เสร็จ " + d;
        b.setAttribute("aria-label", nm + " " + n + " รายการ เสร็จ " + d);
      }
    });
  }

  /* ---------- หัวตาราง + แถว ---------- */
  var HEAD = ["#", "✓", "รายการ (Task)", "ผู้รับผิดชอบ", "หมายเหตุ (Remark)", "", "Tracker"];
  function ensureHead() {
    var parent = W.parentNode; if (!parent) return;
    var head = parent.querySelector(":scope > .ck-head");
    if (!head) {
      head = el("div", "ck-head"); head.setAttribute("aria-hidden", "true");
      HEAD.forEach(function (t) { head.appendChild(el("div", null, t)); });
      parent.insertBefore(head, W);
    }
    // ซ่อนหัวตารางเดิม (หาจากข้อความ)
    var list = V.querySelectorAll("div,thead,tr,header"), orig = null;
    for (var i = 0; i < list.length; i++) {
      var n = list[i];
      if (n === head || head.contains(n) || n.contains(W) || n.querySelector(".sh-row") || n.classList.contains("ck-orig-head")) continue;
      var t = txt(n);
      if (t.length < 90 && /รายการ\s*\(Task\)/.test(t) && /Tracker/.test(t)) { orig = n; break; }
    }
    if (orig) orig.classList.add("ck-orig-head");
  }

  function resizeAll() {
    if (!V || !V.getClientRects().length) return;
    Array.prototype.forEach.call(W.querySelectorAll("textarea"), function (t) {
      t.style.height = "auto";
      var h = t.scrollHeight; if (h > 0) t.style.height = h + "px";
    });
  }

  function doRow(row) {
    if (row.__ck166) return;
    row.__ck166 = true;
    var ac = row.querySelector(".sh-ac"); if (!ac) return;
    var btns = Array.prototype.slice.call(ac.querySelectorAll("button")); if (!btns.length) return;
    var det = el("details", "ck-rowmore"), sum = el("summary", null, "⋮");
    sum.title = "จัดการแถวนี้"; sum.setAttribute("aria-label", "จัดการแถวนี้ (ย้ายขึ้น / ย้ายลง / ลบ)");
    var pop = el("div", "ck-pop"); pop.setAttribute("role", "menu");
    var del = [];
    btns.forEach(function (b) {
      var a = b.getAttribute("data-a");
      b.textContent = a === "up" ? "⬆  ย้ายขึ้น" : a === "dn" ? "⬇  ย้ายลง" : a === "del" ? "🗑  ลบแถว" : (txt(b) || "•");
      b.setAttribute("role", "menuitem");
      if (a === "del") { b.classList.add("ck-danger"); del.push(b); } else pop.appendChild(b);
    });
    del.forEach(function (b) { pop.appendChild(b); });
    det.appendChild(sum); det.appendChild(pop); ac.appendChild(det);
    det.addEventListener("toggle", function () { if (det.open) { closePops(det); place(det, pop); } });
  }

  function run() {
    if (busy || !V) return;
    busy = true;
    try {
      tidyTop(); tidyTabs(); ensureHead();
      Array.prototype.forEach.call(W.querySelectorAll(".sh-row"), doRow);
      resizeAll();
    } catch (e) { diag(e); }
    finally { busy = false; }
  }
  function schedule() { if (raf) return; raf = (window.requestAnimationFrame || setTimeout)(function () { raf = 0; run(); }); }

  function boot() {
    V = $("viewSheet"); W = $("shBody");
    if (!V || !W) return false;
    injectCss();
    new MutationObserver(schedule).observe(W, { childList: true });
    var t = $("shOwnerTabs"); if (t) new MutationObserver(function () { tidyTabs(); }).observe(t, { childList: true });
    new MutationObserver(schedule).observe(V, { attributes: true, attributeFilter: ["style"] });
    D.addEventListener("click", function (e) {
      var inMore = e.target && e.target.closest && e.target.closest("#viewSheet .ck-more,#viewSheet .ck-rowmore");
      var item = e.target && e.target.closest && e.target.closest(".ck-pop>button");
      if (item) { setTimeout(function () { closePops(null); }, 0); return; }
      if (!inMore) closePops(null);
    });
    window.addEventListener("scroll", function () { closePops(null); }, { passive: true, capture: true });
    window.addEventListener("resize", function () { closePops(null); schedule(); });
    D.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var o = D.querySelector("#viewSheet .ck-more[open],#viewSheet .ck-rowmore[open]");
      if (o) { o.open = false; var s = o.querySelector("summary"); if (s) s.focus(); e.preventDefault(); e.stopPropagation(); }
    }, true);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(schedule);
    run();
    [400, 1500].forEach(function (ms) { setTimeout(schedule, ms); });
    window.QE166ChecklistUX = Object.freeze({ version: "v166", refresh: run });
    return true;
  }
  function start() { if (!boot()) { var n = 0, t = setInterval(function () { if (boot() || ++n > 80) clearInterval(t); }, 250); } }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start, { once: true }); else start();
})();
