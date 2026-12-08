/* presence-warn-v219: a small notice when another team member has the SAME page open, so you talk before both editing it
   (two devices editing the same record before either has received the other's change = a conflict).
   Uses core's existing presence list (window.SPDB.collab.online()); it only informs, nothing is locked or blocked.
   Not shown to read-only users; Guest / viewer names are ignored. No data / storage / core changes. */
(function () {
  if (window.__qePres219) return; window.__qePres219 = true;
  var D = document, VIEWERS = { "Guest": 1, "P'Pik": 1, "P'Jay": 1 }, box = null, closedKey = '';
  function myTab() {
    var e = D.querySelector('.nv-tab.on .nv-tx b .f') || D.querySelector('.tabbtn.on');
    return String((e && e.textContent) || '').replace(/\s+/g, ' ').trim().slice(0, 24); /* same rule core uses for the list */
  }
  function others() {
    var c = window.SPDB && window.SPDB.collab; if (!c || !c.online) return [];
    var list = c.online(), me = c.who ? c.who() : '', tab = myTab();
    if (!tab || !Array.isArray(list)) return [];
    return list.filter(function (p) { return p && !p.mine && p.who && p.who !== me && !VIEWERS[p.who] && !VIEWERS[nick(p.who)] && p.tab === tab; });
  }
  /* v220: show the nickname (Mana), not the e-mail, the same way core's online panel does */
  function nick(who) { try { var P = window.QEPeople; return (P && P.display && P.display(who)) || who; } catch (e) { return who; } }
  function readOnly() { var b = D.body.classList; return b.contains('qe-ro') || b.contains('qe84-role-viewer'); }
  function build() {
    box = D.createElement('div'); box.className = 'qe219-pres'; box.setAttribute('role', 'status'); box.hidden = true;
    var t = D.createElement('span'); t.className = 'qe219-t';
    var x = D.createElement('button'); x.type = 'button'; x.className = 'qe219-x'; x.textContent = '✕'; x.setAttribute('aria-label', 'ปิดคำเตือน');
    x.addEventListener('click', function () { closedKey = box.getAttribute('data-k') || ''; box.hidden = true; });
    box.appendChild(t); box.appendChild(x); D.body.appendChild(box);
  }
  function tick() {
    if (!box) build();
    var o = readOnly() ? [] : others();
    if (!o.length) { box.hidden = true; closedKey = ''; return; }
    var names = o.map(function (p) { return nick(p.who) + (p.dirty ? ' (มีของยังไม่บันทึก)' : ''); }).join(', ');
    var key = myTab() + '|' + names;
    if (key === closedKey) return;
    var text = '👤 ' + names + ' เปิดหน้านี้อยู่ — คุยกันก่อนแก้ จะได้ไม่ชนกัน';
    if (box.getAttribute('data-k') !== key) { box.setAttribute('data-k', key); box.firstChild.textContent = text; }
    if (box.hidden) box.hidden = false;
  }
  D.addEventListener('click', function (e) { if (e.target && e.target.closest && e.target.closest('.tabbtn,.qe105-it')) setTimeout(function () { try { tick(); } catch (er) { /* ignore */ } }, 200); });
  setInterval(function () { if (!D.hidden) { try { tick(); } catch (e) { /* ignore */ } } }, 3000);
})();
