/* owner-names-v297: one person = one name in the Tracker name filter and the per-person table.
   Reads only: the names stored in the jobs are not changed.
   - "Chonlakarn" -> Earn, "Bulakorn" -> Benz (first name -> nickname, from window.QE_PEOPLE)
   - "Mana / Chonlakarn / Natcha" belongs to Mana, Earn and Natcha
   - "QE All" belongs to Benz, Earn, Mana, Natcha (and has its own line in the list)
   Used by core-v125 (ownNames) and tracker-ux-v297. Must load before core. */
(function () {
  'use strict';
  if (window.qeOwnNames) return;
  var ALL = 'QE All', TEAM = ['Benz', 'Earn', 'Mana', 'Natcha'], cache = Object.create(null), map = null;
  function key(s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function people() {
    if (map) return map;
    var list = window.QE_PEOPLE; if (!list || !list.length) return Object.create(null);
    map = Object.create(null);
    list.forEach(function (p) {
      var full = key(p.fullName);
      [full, full.split(' ')[0], key(p.nickname)].forEach(function (k) { if (k && !map[k]) map[k] = p.nickname; });
    });
    return map;
  }
  window.qeOwnNames = function (job) {
    var raw = String((job && job.owner) || '').trim();
    if (!raw) return ['(ไม่ระบุ)'];
    if (cache[raw]) return cache[raw];
    var m = people(), out = [];
    function add(n) { if (n && out.indexOf(n) < 0) out.push(n); }
    raw.split(/\s*[,\/&+]\s*|\s+และ\s+/).forEach(function (part) {
      var k = key(part); if (!k) return;
      if (k === 'qe all') { TEAM.forEach(add); add(ALL); } else add(m[k] || part.trim());
    });
    if (TEAM.every(function (n) { return out.indexOf(n) >= 0; })) add(ALL);
    if (!out.length) out.push(raw);
    if (map) cache[raw] = out;
    return out;
  };
})();
