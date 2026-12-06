# CLAUDE.md — QE Electronics Daily Job Tracker

เว็บ: https://benzbulakorn-aisin.github.io/qe-tracker/ (GitHub Pages, Static HTML/CSS/JS, Supabase Free plan)
Repo: `D:\GitHub\qe-tracker` (Windows) — ผู้ใช้: Benz, ทีม QE Electronics (ABS sensor), Siam Aisin

## วิธีสื่อสาร
- ตอบเป็นภาษาไทย สั้น กระชับ
- ถามทีละ 1 ข้อ / ให้ขั้นตอนทีละขั้น พร้อมบอก "ผลที่ควรเห็น" แล้วรอยืนยัน
- แยกให้ชัด: "ตรวจพบแล้ว" / "ข้อเสนอ" / "แก้แล้ว" / "ยังไม่ได้ทดสอบ"
- ผู้ใช้เป็นมือใหม่กับ Git/Claude Code อธิบายศัพท์เมื่อจำเป็น

## ลำดับการทำงาน (ห้ามข้าม)
1. ตรวจ/เสนอแผนก่อน → รอผู้ใช้พิมพ์ "ok" ก่อนแก้ไฟล์
2. ผู้ใช้สร้าง branch ใหม่เองใน GitHub Desktop (main → Fetch → Pull → New branch) ก่อนแก้ — ตรวจ `git branch --show-current` ว่าไม่ใช่ `main`
3. แก้เฉพาะส่วนที่จำเป็น → ทดสอบที่ http://localhost:8182
4. **ห้าม commit / push / merge / deploy เอง** — ผู้ใช้ทำผ่าน GitHub Desktop (Commit → Publish → PR → Merge)
5. หลัง Merge รอ ~90 วินาที แล้วตรวจ Production (service-worker มี CACHE ใหม่)
6. ห้ามบอกว่า "เสร็จ" ถ้ายังไม่ได้ทดสอบจริง

## ข้อห้ามถาวร
- ห้าม Rewrite ทั้งระบบ / เปลี่ยน Framework หรือ Library หลัก
- ห้ามลบฟังก์ชันเดิมเพื่อให้ UI เรียบขึ้น
- ห้ามเปลี่ยนชื่อไฟล์/โครงสร้างโฟลเดอร์จำนวนมาก
- ห้ามแก้ DB schema, API, Supabase, LocalStorage key, Data model โดยไม่อธิบายผลกระทบและได้รับอนุญาต
- ห้ามสร้างข้อมูลตัวอย่างทับข้อมูลจริง ห้ามลบข้อมูลจริง ห้ามกด 💾 บันทึก ในแอปจริง ห้ามปิดงานจริงเพื่อทดสอบ
- ห้ามใส่ Password / Token / API key / Webhook URL / ข้อมูลลูกค้า / ข้อมูลภายในบริษัท ลง GitHub
- ห้ามพิมพ์รหัสผ่านแทนผู้ใช้
- ห้ามส่งข้อความไป LINE / Teams / Discord จริงโดยไม่ขออนุญาต
- เอกสารบริษัท (Procedures / Standards) ห้ามขึ้น GitHub หรือส่งให้ LLM ภายนอก (QE DocHub ใช้ SharePoint + Copilot ภายในบริษัทเท่านั้น)
- ไฟล์ในเครื่องที่ห้ามอัปโหลด/commit: `issue_backup_*.json`, `pcr_records_rows.csv`, `Supabase authorize.txt`, `Supabase Snippet*.csv`, `QE Assitance back up.txt`, `discord-webhook.txt`
- ห้ามเสนอเรื่อง TV mode (audit item 9) ซ้ำ

## รูปแบบโค้ด (Add-on pattern)
- เพิ่มฟีเจอร์/แก้ UI ด้วย **ไฟล์ใหม่** โหลดท้ายสุดใน `index.html`:
  - CSS: `ui-system-vNNN.css` — คัดลอกจากเวอร์ชันก่อน แล้วต่อท้ายส่วนใหม่ (สะสม); override ด้วย `html body …` + `!important`
  - JS: ไฟล์ add-on แยก (เช่น `a11y-vNNN.js`) ใช้ MutationObserver เมื่อ core re-render
- **ไฟล์หลัก** `core-v125.min.js`, `sidebar-v118.js`, `mainjobs-v98.min.js`, `executive-report-v98.min.js`: แก้ได้เฉพาะเมื่อผู้ใช้สั่งงานนั้นโดยตรง และเสนอแผนให้ผู้ใช้ตอบ "ok" ก่อนแก้ทุกครั้ง (ถ้าเป็นไปได้ให้ใช้ add-on ก่อน)
  - แก้เฉพาะจุดที่จำเป็นด้วยการแทนที่ข้อความแบบตรวจจำนวนที่พบ (ต้องพบ 1 จุด) แล้วเช็ก `git diff --word-diff` ว่าเปลี่ยนเฉพาะที่ตั้งใจ ปลายบรรทัดต้องเป็น LF
  - SRI ต้องคำนวณใหม่ **ทุกชั้น**: `mainjobs`/`mission`/`hoshin`/`report` ถูกฝัง SRI ไว้ใน `core-v125.min.js` (ตัวโหลด) → แก้ไฟล์เหล่านั้นแล้วต้องอัปเดต hash ใน core → แล้วคำนวณ SRI ของ core ใหม่ใน `index.html` (ลำดับ: ไฟล์ลูก → core → index.html) และ bump `CACHE`
  - ถ้าแก้ชื่อ/เลขเมนูใน `mainjobs`, ต้องแก้เมนู Ctrl+K และข้อความคู่มือใน core ให้ตรงกัน แล้วทดสอบ Ctrl+K
- ทุก `<script>` / `<link>` ใหม่ต้องมี SRI: `integrity="sha384-…"` + `crossorigin="anonymous"` — **คำนวณใหม่ทุกครั้งที่ไฟล์เปลี่ยน**
  - `openssl dgst -sha384 -binary FILE | openssl base64 -A`
- CSP: `script-src 'self'` → ห้าม inline script / eval (ทดสอบ logic ด้วย Node แทน)
- `service-worker-v98.js`: ทุกเวอร์ชันต้อง bump `CACHE` (`qe-elec-tracker-vNNN-shell-1`) และเพิ่มไฟล์ใหม่ในลิสต์
- ปลายบรรทัดไฟล์: LF
- บทเรียนจากการเขียน add-on:
  - คลิกในช่องชื่อรุ่นของตาราง PV (`td.mn`) ถูก core จับที่ระดับ `window` (capture) แล้วเปิด QE Follow-up เสมอ → ปุ่ม/checkbox ที่เพิ่มเองในช่องนี้ต้องห่อด้วย `<span class="pv-ord …">` เพื่อให้ core ข้ามและหยุด event ให้ (ดู `newproj-hide-v211.js`)
  - ใช้ `setTimeout` แทน `requestAnimationFrame` ใน MutationObserver (rAF หยุดเมื่อแท็บ/พาเนลถูกซ่อน) และหา root element ใหม่ทุกครั้ง เพราะ core อาจสร้าง view ใหม่
  - ตั้งค่า `textContent` / attribute ซ้ำโดยไม่เช็กว่าเปลี่ยนจะกระตุ้น observer วนไม่จบ → เช็กค่าก่อนเขียน
  - กฎ CSS เดิมใน core เช่น `body.neo tbody tr:hover td` ทับพื้นของเซลล์ที่ตั้งสีเอง → override ด้วย `html body #view… !important`
  - ทดสอบบน localhost โดยไม่ล็อกอิน: หน้า Login ทำให้ `<main>` เป็น `inert` และกั้นการคลิก ใช้ event `change` / ส่ง event เองเพื่อทดสอบตรรกะ แต่ต้องให้ผู้ใช้ทดสอบการคลิกจริงที่ล็อกอินแล้ว
- ภาษาไทย: ห้ามตัดคำผิด/ล้น layout; Responsive ที่ 1366 / 1024 / 768px

## สี / UX
- แดง = เกินกำหนด/เร่งด่วน · ส้ม-เหลือง = ใกล้ครบ · เขียว = เสร็จ/ปกติ · น้ำเงิน-ม่วง = navigation/หมวดงาน
- ปุ่มหลักเด่นไม่เกิน 1 ปุ่มต่อหน้าจอย่อย; action ที่ใช้ประจำห้ามซ่อนใน ⋯
- ปุ่ม/พื้นที่กดไม่เล็กกว่า 24px, ตัวอักษรไม่เล็กกว่า 12px, ต้องมี focus ring
- ไม่ใส่ animation ที่รบกวน

## การทดสอบ
- รัน local: `cd /d D:\GitHub\qe-tracker` แล้ว `powershell -ExecutionPolicy Bypass -File local-preview\qe-local-server.ps1` → http://localhost:8182
- ตรวจ Console ไม่มี error ใหม่, เมนูหลักเปิดได้, Refresh แล้วข้อมูลไม่เสีย, Keyboard focus เห็นชัด
- ผลจาก agent ฟรี (OpenBot: DeepSeek / Haiku) **ต้องตรวจเอง** โดยเฉพาะข้ออ้างเกี่ยวกับ `*.min.js` (Haiku อ่านไม่น่าเชื่อถือ)
- OpenBot agents ห้ามแก้ไฟล์ใน repo (ให้เขียนได้เฉพาะ `D:\GitHub\qe-tools\proposals`)

## ที่เกี่ยวข้อง
- เอกสารสรุปแต่ละเวอร์ชันอยู่ใน Claude Project "QE Traceability project" (`claude/ui-vNNN-*.md`) — อัปเดตหลัง Merge ทุกครั้ง
- Nightly check: `D:\GitHub\qe-tools\run-qe-check.bat` (07:30)
- Backlog: ไม่มีค้าง (v209–v213 ทำครบ) — ผู้ใช้สั่งไม่ทำ "QE DocHub ใน Ctrl+K" ห้ามเสนอซ้ำ
- หมายเหตุ: บน localhost คอนโซลมี error `An unknown error occurred when fetching the script` ทุกครั้ง (เกิดเฉพาะเซิร์ฟเวอร์ local, Production สะอาด) และ `body overflow:hidden` ตอนยังไม่ล็อกอินเป็นพฤติกรรมปกติของหน้า Login — ไม่ใช่บั๊ก
- core ตั้งค่า `<select>` จากโค้ดโดยไม่ยิง event → add-on ที่ซิงก์ค่าต้องครอบ setter `.value` / `.selectedIndex` (ดู `date-input-v213.js`) ไม่ใช่ฟัง event อย่างเดียว
