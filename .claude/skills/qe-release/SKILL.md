---
name: qe-release
description: Prepare a new QE Tracker add-on version (vNNN) - new CSS/JS files, SRI hashes, service-worker CACHE bump, LF check, local test. Use when starting or finishing a new UI version of qe-tracker.
disable-model-invocation: true
---

# QE Tracker release checklist (add-on pattern)

Follow CLAUDE.md first. This skill only lists the mechanical steps in order.
Never commit / push / merge - the user does that in GitHub Desktop.

## 0. Before editing
- Plan shown to the user and the user typed "ok".
- `git branch --show-current` is NOT `main` (user creates the branch).
- Find the current version: `grep -n 'var CACHE' service-worker-v98.js`
  and the last `ui-system-v*.css` / add-on `<script>` at the end of `index.html`.
  New version = last + 1 (call it NNN below).

## 1. New files (never rewrite core)
- CSS: copy `ui-system-v<prev>.css` to `ui-system-vNNN.css`, append a new
  section at the end with a header comment `/* vNNN: ... */`.
  Overrides use `html body ...` + `!important`.
- JS: new add-on file, e.g. `<feature>-vNNN.js`, IIFE, no inline script, no eval.
  Re-find root elements each time; use `setTimeout`, not `requestAnimationFrame`,
  inside MutationObserver; check value before writing textContent/attributes.
- Core files (`core-v125.min.js`, `sidebar-v118.js`, `mainjobs-v98.min.js`,
  `executive-report-v98.min.js`): only if the user asked directly. Exact
  replace with match count 1, then `git diff --word-diff`.

## 2. index.html
- Replace the old `ui-system-v<prev>.css` link with `ui-system-vNNN.css`.
- Add the new `<script>` at the end (after the last add-on).
- Every new/changed tag needs `integrity="sha384-..."` + `crossorigin="anonymous"`.

## 3. SRI (recompute for EVERY changed file)
```bash
for f in ui-system-vNNN.css <feature>-vNNN.js; do echo "$f sha384-$(openssl dgst -sha384 -binary "$f" | openssl base64 -A)"; done
```
- If a child of core changed (mainjobs / mission / hoshin / report): update its
  hash inside `core-v125.min.js` first, then the core hash in `index.html`.
  Order: child file -> core -> index.html.
- Verify every hash in index.html matches the file on disk:
```bash
grep -o 'src="[^"]*" integrity="[^"]*"\|href="[^"]*" integrity="[^"]*"' index.html | while read -r l; do
  f=$(echo "$l" | sed -E 's/^(src|href)="([^"?]*).*/\2/'); h=$(echo "$l" | sed -E 's/.*integrity="sha384-([^"]*)".*/\1/')
  [ -f "$f" ] && [ "$(openssl dgst -sha384 -binary "$f" | openssl base64 -A)" != "$h" ] && echo "MISMATCH $f"
done; echo done
```

## 4. service-worker-v98.js
- `var CACHE = "qe-elec-tracker-vNNN-shell-1";`
- Add new files to the `SHELL` list, replace the old ui-system CSS name.

## 5. Checks
- LF only: `grep -lP '\r$' index.html service-worker-v98.js ui-system-vNNN.css <feature>-vNNN.js` -> no output.
- No secrets: `grep -nEi 'token|apikey|api_key|webhook|password|eyJ' <new files>` -> only harmless words.
- Never stage: `issue_backup_*.json`, `pcr_records_rows.csv`, `Supabase authorize.txt`,
  `Supabase Snippet*.csv`, `QE Assitance back up.txt`, `discord-webhook.txt`,
  `.claude/settings.local.json`, `claude/*.md` (docs stay local).
- JS logic test with Node where possible (CSP blocks inline test scripts).

## 6. Local test
- Server: `powershell -ExecutionPolicy Bypass -File local-preview\qe-local-server.ps1` -> http://localhost:8182
- Hard reload, check Console (the "unknown error when fetching the script" line is normal on localhost only).
- Widths 1366 / 1024 / 768 (and ~390 for phone features). Then run the `qe-ui-audit` skill.
- Login screen makes `<main>` inert - real click tests must be done by the user while logged in.

## 7. Hand-off to the user
- Write `claude/ui-vNNN-<topic>.md` (summary, files, test results, not tested items).
- Tell the user: Commit -> Publish -> PR -> Merge in GitHub Desktop.
- After merge: run the `qe-prod-verify` skill.
