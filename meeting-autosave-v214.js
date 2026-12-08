/* meeting-autosave-v214: in "ต้องกดบันทึก" (manual) mode, press save automatically ONLY when everything pending is meeting data.
   core can only save everything at once, so if any other page (Tracker, Checklist, ...) also has pending edits, nothing happens and the
   user saves by hand as before. Also skipped: pending deletions, conflicts, read-only (guest), offline, typing in a field.
   Waits until the meeting data has been unchanged and the user idle for a few seconds. Uses core's own API (window.SPDB.collab);
   no new storage keys, no schema / core changes. */
(function () {
  if (window.__qeMtgSave214) return; window.__qeMtgSave214 = true;
  var D = document, LABEL = 'ประชุม', STABLE = 5000, IDLE = 3000, RETRY = 60000;
  var sig = null, since = 0, inputAt = 0, holdUntil = 0, busy = false;
  function onlyMeeting(d) {
    if (!d || !d.n || d.del) return false;
    var k = Object.keys(d.by || {});
    return k.length === 1 && k[0] === LABEL;
  }
  function meetingSig() {
    var a = [], i, k;
    for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if (k && k.indexOf('qe_mtg_') === 0) a.push(k + '=' + localStorage.getItem(k)); }
    return a.sort().join('\n');
  }
  function blocked() {
    var c = D.getElementById('cbCfl'), f = D.activeElement;
    if (navigator.onLine === false || D.body.classList.contains('qe-ro')) return true;
    if (c && !c.hidden && /[1-9]/.test(c.textContent || '')) return true; /* the badge can stay visible as "ชนกัน 0": look at the number */
    return !!(f && (/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName) && f.type !== 'checkbox' || f.isContentEditable));
  }
  function tick() {
    var c = window.SPDB && window.SPDB.collab, now = Date.now();
    if (busy || !c || c.mode() !== 'manual' || !onlyMeeting(c.dirty()) || blocked()) { sig = null; return; }
    var s = meetingSig();
    if (s !== sig) { sig = s; since = now; return; }
    if (now - since < STABLE || now - inputAt < IDLE || now < holdUntil) return;
    busy = true; holdUntil = now + RETRY; /* if the save does not clear the pending list, do not hammer it */
    Promise.resolve().then(function () { return c.save(); }).then(function () {
      var d = c.dirty();
      if (!d || !d.n) { holdUntil = 0; if (typeof window.toast === 'function') window.toast('💾 บันทึกประชุมอัตโนมัติแล้ว'); }
    }).catch(function () { /* not connected / failed: the data stays pending, the manual button still works */ })
      .then(function () { busy = false; sig = null; });
  }
  ['pointerdown', 'keydown'].forEach(function (t) { D.addEventListener(t, function () { inputAt = Date.now(); }, true); });
  setInterval(function () { try { tick(); } catch (e) { busy = false; } }, 1000);
})();
