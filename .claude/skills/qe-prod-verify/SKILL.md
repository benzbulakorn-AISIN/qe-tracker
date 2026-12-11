---
name: qe-prod-verify
description: After the user merges a QE Tracker PR, verify GitHub Pages Production serves the new version (service-worker CACHE, files HTTP 200, SRI matches local). Read-only. Use when the user says "Merge แล้ว".
---

# QE Tracker Production verify (read-only)

Production: https://benzbulakorn-aisin.github.io/qe-tracker/
Never write to Production data, never press 💾, never send LINE/Teams/Discord messages.

## 1. Wait for deploy
- Wait ~90 s after merge. GitHub Pages can lag up to ~8 min and the CDN can
  briefly cache a 404 for new files. Use a delay like `ping -n 16 127.0.0.1 >nul`
  between polls (foreground sleep may be blocked). Max ~10 tries.

## 2. CACHE check
```bash
BASE=https://benzbulakorn-aisin.github.io/qe-tracker
LOCAL=$(grep -o 'qe-elec-tracker-v[0-9]*-shell-[0-9]*' service-worker-v98.js | head -1)
PROD=$(curl -s "$BASE/service-worker-v98.js?t=$(date +%s)" | grep -o 'qe-elec-tracker-v[0-9]*-shell-[0-9]*' | head -1)
echo "local=$LOCAL prod=$PROD"
```
Expected: same value.

## 3. Files + SRI check
Make sure the local checkout is the merged code (`git fetch` and compare with `origin/main`), then:
```bash
python .claude/skills/qe-release/sri_check.py --prod
```
Checks every integrity tag in index.html (any attribute order, `?v=` allowed) and the child SRI inside core,
against local files and the Production copies. Expected: `-> bad 0`.
A PROD MISMATCH / 404 right after deploy usually means wait and retry.

If the user reports a stuck page right after a core change (top tabs, 0 counts, empty table): the browser used
an old cached core with the new index.html (SRI mismatch). Ctrl+Shift+R or wait ~10 min; prevent it next time
with the `?v=NNN` rule in qe-release step 3b.

## 4. Browser check (optional)
Open Production in the built-in browser, check Console for new errors and that
`navigator.serviceWorker.controller` loads the new CACHE after reload.

## 5. Report (Thai)
- แก้แล้ว / ตรวจพบแล้ว: CACHE vNNN on Production, N files OK
- ยังไม่ได้ทดสอบ: real logged-in actions the user must try (phone, iPad, PC)
- Remind: update `claude/ui-vNNN-*.md` and upload to Claude Project "QE Traceability project".
