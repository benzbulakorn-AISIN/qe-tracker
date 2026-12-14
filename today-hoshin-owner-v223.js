/* today-hoshin-owner-v223: Hoshin rows on "☀️ วันนี้" showed only line numbers and the topic. The QE in charge is stored per line in
   Hoshin (lines[].qe), so we add it after the topic / date: "Clamp half lock · 14-Nov · 👤 Natcha, Earn".
   Display only: reads window.HS.get(); nothing is saved; core files untouched. */
(function () {
  if (window.__qeHsOwner223) return; window.__qeHsOwner223 = true;
  var D = document, NICK = { 'Chonlakarn': 'Earn', 'Bulakorn': 'Benz' }, timer = 0;
  function nick(n) {
    var t = String(n || '').trim(); if (!t) return '';
    try { var d = window.QEPeople && window.QEPeople.display(t); if (d && d !== t) return d; } catch (e) { /* ignore */ }
    return NICK[t] || t;
  }
  /* the year (latest first) that holds this topic: { topic, topics } */
  function topic(id) {
    var h = window.HS && window.HS.get(), ys = h && h.years; if (!ys) return null;
    var keys = Object.keys(ys).sort().reverse(), i, list, f;
    for (i = 0; i < keys.length; i++) {
      list = (ys[keys[i]] || {}).topics || [];
      f = list.filter(function (t) { return t.id === id; })[0];
      if (f) return { topic: f, topics: list };
    }
    return null;
  }
  function code(v) { return String(v || '').trim().toUpperCase(); }
  /* same rule as the Hoshin page: the QE of a line is shared across topics (last non-empty one for that line number) */
  function lineQe(topics, line) {
    var c = code(line), q = '';
    topics.forEach(function (t) { (t.lines || []).forEach(function (l) { if (code(l.line) === c && String(l.qe || '').trim()) q = String(l.qe).trim(); }); });
    return q;
  }
  function owners(row) {
    var b = row.querySelector('.td-tx b'); if (!b) return '';
    var src = b.querySelector('.tx-src'), text = b.textContent.slice(src ? src.textContent.length : 0);
    var codes = text.split(',').map(code).filter(Boolean);
    var f = topic(row.getAttribute('data-t')); if (!f) return '';
    var out = [];
    (f.topic.lines || []).forEach(function (l) {
      if (codes.indexOf(code(l.line)) < 0) return;
      String(lineQe(f.topics, l.line) || l.qe || '').split(/[,/&]/).forEach(function (p) { var n = nick(p); if (n && out.indexOf(n) < 0) out.push(n); });
    });
    return out.join(', ');
  }
  function apply() {
    timer = 0;
    var rows = D.querySelectorAll('#viewToday .td-it[data-td="hs"]'), i;
    for (i = 0; i < rows.length; i++) {
      var small = rows[i].querySelector('.td-tx small'); if (!small) continue;
      var names = owners(rows[i]), el = small.querySelector('.qe223-who');
      if (!names) { if (el) el.remove(); continue; }
      if (!el) { el = D.createElement('span'); el.className = 'qe223-who'; small.appendChild(el); }
      /* จอแคบ: ให้บรรทัดย่อยขึ้นบรรทัดใหม่ได้ ชื่อผู้รับผิดชอบจะไม่ถูกตัดด้วย … */
      if (small.style.whiteSpace !== 'normal') small.style.whiteSpace = 'normal';
      /* compare the stored value, not the text: other add-ons may decorate names inside */
      if (el.getAttribute('data-q') !== names) { el.setAttribute('data-q', names); el.textContent = ' · 👤 ' + names; }
    }
  }
  function sched() { if (!timer) timer = setTimeout(apply, 30); }
  function start() {
    new MutationObserver(sched).observe(D.body, { childList: true, subtree: true });
    window.addEventListener('qe98:planning-ready', sched);
    sched();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
