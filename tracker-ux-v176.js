/*! QE Elec. Daily Job Tracker — tracker-ux-v176.js  (ไฟล์เสริม · โหลดต่อจาก tracker-ux-v157.js · เฉพาะหน้า "📊 Tracker" #viewTracker)
    v176: 1) หัวตารางทึบ — เดิมหัวตารางที่ติดขอบตอนเลื่อนเป็นพื้นโปร่ง (เห็นข้อความของแถวทะลุขึ้นมาทับตัวหนังสือหัวตาราง)
             → ใส่พื้นทึบ (ผสมสีหลักของธีมกับขาว/กรมท่า — ไม่โปร่งใสแน่นอน) + เส้นขอบล่างและเงาบาง · ใช้ได้ทั้งธีมสว่างและมืด
          2) ปุ่ม "🙈 ซ่อน Done (N)" อยู่ในแถบสถานะ — กดครั้งเดียวซ่อนงาน Done ทั้งหมด (เดิมมีแค่ "ซ่อน Done เก่า > 7 วัน")
             ทำงานผ่านตัวกรองสถานะเดิมของระบบ (#fStatus = In Progress) จึงนับ/ค้นหา/ส่งออกตามตัวกรองปกติ · ไม่แก้ข้อมูล
             สถานะปุ่ม "อ่านจากตัวกรองจริง" (กดแล้วสีทึบ) — กด ✅ เสร็จแล้ว / ล้างตัวกรอง = ปุ่มปิดเอง ไม่ตีกัน
             จำค่าที่เลือกไว้ในเครื่อง (key qe176_hide_done · เฉพาะเครื่อง ไม่ซิงก์) และใช้ซ้ำตอนเปิดหน้า
    ไม่แตะ: ข้อมูล / key ของข้อมูล / Cloud / Backup / Rev. / LINE / Teams · ไม่มี network และไม่มี dependency ภายนอก */
(function () {
  "use strict";
  if (window.__QE176_TRACKER_UX) return;
  window.__QE176_TRACKER_UX = true;

  var D = document, V = null, KEY = "qe176_hide_done", raf = 0, mo = null, applied = false, btn = null;
  function $(id) { return D.getElementById(id); }
  function diag(e) { try { window.QE86Diagnostics && window.QE86Diagnostics.capture(e, "tracker-ux-v176"); } catch (_) {} }
  function txt(n) { return String((n && n.textContent) || "").replace(/\s+/g, " ").trim(); }

  /* ---------- CSS ---------- */
  var P = "#viewTracker ";
  var CSS = [
    /* หัวตารางทึบ: ผสมสีหลักของธีมกับสีพื้นทึบ (ทั้งสองทึบ → ผลลัพธ์ทึบ) */
    "html{--qe176-th:color-mix(in srgb,var(--pri,#6d28d9) 12%,#ffffff);--qe176-th-line:color-mix(in srgb,var(--pri,#6d28d9) 28%,#ffffff)}",
    "html.qe176-dark{--qe176-th:color-mix(in srgb,var(--pri,#818cf8) 22%,#141b30);--qe176-th-line:color-mix(in srgb,var(--pri,#818cf8) 40%,#141b30)}",
    P + ".tw table thead,#viewTracker table thead tr,#viewTracker table thead th{background-color:var(--qe176-th)!important;background-image:none!important;opacity:1!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}",
    P + "table thead th{z-index:6;box-shadow:0 1px 0 var(--qe176-th-line),0 6px 8px -7px rgba(15,23,42,.35)}",
    /* ปุ่มซ่อน Done (ใช้สไตล์เดียวกับปุ่มสถานะ .tk-s ของ v157 ถ้ามี) */
    P + ".tk-hd{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:4px 13px;border:1px solid var(--line,#cbd5e1);border-radius:999px;background:var(--card,#fff);color:var(--txt,#1e293b);font:inherit;font-size:13.5px;font-weight:700;cursor:pointer}",
    P + ".tk-hd b{min-width:20px;padding:0 6px;border-radius:999px;background:#dcfce7;color:#15803d;font-size:12px;text-align:center}",
    P + ".tk-hd:hover{border-color:var(--pri,#6d28d9)}",
    P + ".tk-hd[aria-pressed=true]{background:var(--pri,#6d28d9);border-color:var(--pri,#6d28d9);color:var(--on-pri,#fff)}",
    P + ".tk-hd[aria-pressed=true] b{background:rgba(255,255,255,.25);color:inherit}",
    P + ".tk-hd:focus-visible{outline:3px solid var(--ring,#93c5fd);outline-offset:2px}",
    P + ".tk-hd-own{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 8px}",
    "@media print{" + P + ".tk-hd{display:none!important}}"
  ].join("\n");
  function injectCss() {
    if ($("qe176Css")) return;
    var st = D.createElement("style"); st.id = "qe176Css"; st.textContent = CSS; D.head.appendChild(st);
  }

  /* ---------- ธีมมืด/สว่าง (เลือกสีพื้นทึบของหัวตาราง) ---------- */
  function lum(c) {
    var m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(c || "");
    return m ? (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255 : 0;
  }
  function syncTheme() {
    try {
      var dark = lum(getComputedStyle(D.body).color) > 0.62;      // ตัวอักษรสว่าง = ธีมมืด
      if (D.documentElement.classList.contains("qe176-dark") !== dark) D.documentElement.classList.toggle("qe176-dark", dark);
    } catch (e) { diag(e); }
  }

  /* ---------- ซ่อน Done ---------- */
  function fStatus() { return $("fStatus"); }
  function setVal(el, v) { if (!el || el.value === v) return; el.value = v; el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true })); }
  function isOn() { var s = fStatus(); return !!s && s.value === "In Progress"; }
  function hasOpt(s, v) { for (var i = 0; i < s.options.length; i++) if (s.options[i].value === v) return true; return false; }
  function doneCount() {
    try { return (Array.isArray(data) ? data : []).filter(function (it) { return it && it.status === "Done"; }).length; } catch (_) { return 0; }
  }
  function save(v) { try { if (v) localStorage.setItem(KEY, "1"); else localStorage.removeItem(KEY); } catch (_) {} }
  function saved() { try { return localStorage.getItem(KEY) === "1"; } catch (_) { return false; } }
  function toggle() {
    var s = fStatus(); if (!s) return;
    if (isOn()) { setVal(s, ""); save(false); }
    else if (hasOpt(s, "In Progress")) { setVal(s, "In Progress"); save(true); }
    setTimeout(sync, 60);
  }
  function sync() {
    if (!btn) return;
    var on = isOn(), n = String(doneCount()), b = btn.querySelector("b");
    if (btn.getAttribute("aria-pressed") !== String(on)) btn.setAttribute("aria-pressed", String(on));
    if (b && b.textContent !== n) b.textContent = n;
    btn.title = on ? "กำลังซ่อนงาน Done ทั้งหมด — กดเพื่อแสดงกลับ" : "ซ่อนงานที่ Done แล้วทั้งหมด (เหลือเฉพาะ In Progress)";
    if (on && !saved()) save(true);
  }
  function ensureButton() {
    if (btn && btn.isConnected) return;
    var host = V.querySelector(".tk-seg"), own = null;
    if (!host) {                                                 // ไม่มีแถบสถานะของ v157 → สร้างแถวเล็กของตัวเองเหนือตัวกรอง
      var tools = V.querySelector(".tools"); if (!tools) return;
      own = V.querySelector(".tk-hd-own");
      if (!own) { own = D.createElement("div"); own.className = "tk-hd-own"; tools.parentNode.insertBefore(own, tools); }
      host = own;
    }
    btn = D.createElement("button"); btn.type = "button"; btn.className = "tk-s tk-hd"; btn.setAttribute("aria-pressed", "false");
    var sp = D.createElement("span"); sp.textContent = "🙈 ซ่อน Done"; btn.appendChild(sp); btn.appendChild(D.createElement("b"));
    btn.addEventListener("click", toggle);
    var typeLab = host.querySelector(".tk-type");
    if (typeLab) host.insertBefore(btn, typeLab.previousElementSibling && typeLab.previousElementSibling.classList.contains("tk-sp") ? typeLab.previousElementSibling : typeLab);
    else host.appendChild(btn);
    sync();
  }
  function restoreOnce() {
    if (applied) return;
    var s = fStatus(); if (!s) return;
    applied = true;
    if (saved() && s.value === "" && hasOpt(s, "In Progress")) setVal(s, "In Progress");
  }

  function run() {
    try { syncTheme(); ensureButton(); restoreOnce(); sync(); } catch (e) { diag(e); }
  }
  function schedule() { if (raf) return; raf = setTimeout(function () { raf = 0; run(); }, 40); }

  function boot() {
    V = $("viewTracker");
    if (!V || !$("tb")) return false;
    injectCss();
    syncTheme();
    mo = new MutationObserver(schedule);
    mo.observe(V, { childList: true, subtree: true });
    new MutationObserver(syncTheme).observe(D.body, { attributes: true, attributeFilter: ["class", "style"] });
    var s = fStatus(); if (s) s.addEventListener("change", function () { setTimeout(sync, 30); });
    setInterval(function () { if (!D.hidden) run(); }, 1500);
    run();
    [500, 1500, 3500].forEach(function (ms) { setTimeout(run, ms); });
    window.QE176TrackerUX = Object.freeze({ version: "v176", toggle: toggle, refresh: run });
    return true;
  }
  function start() { if (!boot()) { var n = 0, t = setInterval(function () { if (boot() || ++n > 80) clearInterval(t); }, 250); } }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start, { once: true }); else start();
})();
