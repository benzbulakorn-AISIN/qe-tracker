---
name: qe-ui-audit
description: UI / usability / accessibility checklist for QE Tracker pages (touch targets, font size, contrast, Thai text overflow, focus ring, responsive widths, colour meaning). Use after a UI change in qe-tracker or when the user asks to review a screen.
---

# QE Tracker UI audit

Run on http://localhost:8182 (or Production read-only). Never press 💾 save,
never edit/close real jobs, never create sample data over real data.

## How to measure
Use the built-in browser (`mcp__Claude_Browser__*`) and `javascript_tool` for
read-only checks. Test at widths 1366, 1024, 768 (and 390 for phone layouts)
with `resize_window`, then reset to desktop.

Quick scan script (read-only):
```js
(() => {
  const out = [];
  document.querySelectorAll('button, a, [role=button], input, select, label, .tk-s, .chip').forEach(el => {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    if (!r.width || cs.visibility === 'hidden' || cs.display === 'none') return;
    if (r.width < 24 || r.height < 24) out.push(['small-target', el.className || el.tagName, Math.round(r.width) + 'x' + Math.round(r.height)]);
  });
  document.querySelectorAll('body *').forEach(el => {
    if (!el.childNodes.length || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return;
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (!r.width || cs.display === 'none') return;
    if (parseFloat(cs.fontSize) < 12) out.push(['small-font', el.className || el.tagName, cs.fontSize]);
    if (el.scrollWidth > el.clientWidth + 1 && cs.overflow !== 'visible' && cs.textOverflow !== 'ellipsis') out.push(['overflow', el.className || el.tagName, el.textContent.trim().slice(0, 30)]);
  });
  return out.slice(0, 80);
})()
```

## Checklist
1. **Touch target** >= 24px (phone: aim 36-44px for main actions).
2. **Font** >= 12px; Thai text not clipped, not overlapping, no bad line breaks.
3. **Contrast** text vs background >= 4.5:1 (large text 3:1), also in `body.neo` theme.
4. **Focus ring** visible on Tab for every interactive element; Tab order logical;
   Esc closes dialogs; no keyboard trap.
5. **Colour meaning**: red = overdue/urgent, orange-yellow = near due,
   green = done/normal, blue-purple = navigation/category.
6. **One primary button** per sub-screen; frequent actions not hidden in ⋯.
7. **No distracting animation**; respects `prefers-reduced-motion`.
8. **Responsive**: no horizontal scroll of the page at 1366/1024/768;
   tables scroll inside their own container.
9. **Console**: no new errors (ignore the localhost-only "unknown error when fetching the script").
10. **Refresh**: data still there after reload; menus open; Ctrl+K works.
11. **Core quirks**: PV `td.mn` clicks are captured by core - added controls must be
    inside `<span class="pv-ord ...">`; core hover rules need `html body #view... !important`.

## Report format (Thai, short)
- ตรวจพบแล้ว: list with selector, width, value
- ข้อเสนอ: fix per item (add-on CSS in next `ui-system-vNNN.css`)
- ยังไม่ได้ทดสอบ: what needs the user's real logged-in click test
Do not edit files from this skill - propose, wait for "ok".
