/* rpg-widgety: kostka.js - interaktywne rzuty w stylu BG3 (kampania D&D Galdahara) */
(function () {
  var CSS = '.rw-bx{background:#17120d;border:2px solid #b08d48;outline:1px solid #6e5527;outline-offset:-7px;border-radius:8px;padding:1.4rem 1.4rem 1.2rem;color:#efe2c2;font-family:"Cormorant Garamond",Georgia,serif;text-align:center}' +
    '.rw-cz{font-family:"Cinzel",Georgia,serif;font-weight:700;letter-spacing:1px}' +
    '.rw-lab{font-size:12px;color:#b08d48;margin:0}' +
    '.rw-sk{font-size:20px;margin:2px 0 10px;color:#f3e6c4}' +
    '.rw-dc{display:inline-block;border:1.5px solid #b08d48;border-radius:6px;padding:4px 14px;margin-bottom:6px}' +
    '.rw-dc b{font-size:28px;display:block;line-height:1.1}' +
    '.rw-die{background:none;border:none;padding:0;cursor:pointer;display:block;margin:6px auto}' +
    '.rw-die:focus-visible{outline:2px solid #e9c46a;outline-offset:4px;border-radius:50%}' +
    '.rw-die svg{transition:transform .7s cubic-bezier(.2,.8,.2,1)}' +
    '.rw-spin svg{transform:rotate(720deg) scale(1.08)}' +
    '.rw-mods{font-size:18px;font-weight:600;color:#d9c79f;margin:4px 0}' +
    '.rw-chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0;min-height:10px}' +
    '.rw-chip{font-family:"Cinzel",serif;font-weight:700;font-size:16px;min-width:38px;padding:4px 8px;border:1.5px solid #6e5527;border-radius:6px;background:#221a12;color:#bfae88}' +
    '.rw-chip.rw-pick{border-color:#e9c46a;color:#fff3cf;background:#3a2c17}' +
    '.rw-chip.rw-can{cursor:pointer}' +
    '.rw-chip s{color:#7d6b4a}' +
    '.rw-res{font-size:28px;margin:6px 0 2px;min-height:1.2em}' +
    '.rw-dmg{font-size:24px;margin:4px 0;min-height:0}' +
    '.rw-ok{color:#8fd18a}.rw-bad{color:#e07a6a}.rw-crit{color:#f2c94c}' +
    '.rw-btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px}' +
    '.rw-b{font-family:"Cinzel",serif;font-weight:700;font-size:13px;letter-spacing:.5px;background:#221a12;color:#efe2c2;border:1.5px solid #b08d48;border-radius:999px;padding:8px 16px;cursor:pointer}' +
    '.rw-b:hover{background:#30241a}' +
    '.rw-b.rw-main{background:#8e1f1a;border-color:#c0392b;color:#fff1d6}' +
    '.rw-hid{display:none}' +
    '.rw-note{font-style:italic;font-weight:600;font-size:16px;color:#b8a780;margin:8px 0 0;min-height:1em}';

  function inject() {
    if (document.getElementById('rw-kostka-css')) return;
    if (!document.getElementById('rw-fonts')) {
      var l = document.createElement('link');
      l.id = 'rw-fonts'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&display=swap&subset=latin-ext';
      document.head.appendChild(l);
    }
    var s = document.createElement('style'); s.id = 'rw-kostka-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function rnd(n) { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n + 1; }
  function sg(n) { return (n >= 0 ? '+' : '') + n; }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function parse(s) {
    var m = String(s || '').replace(/\s/g, '').match(/^(\d+)[kd](\d+)([+-]\d+)?$/i);
    return m ? { n: +m[1], f: +m[2], b: +(m[3] || 0) } : null;
  }
  function reduced() {
    return document.documentElement.hasAttribute('data-reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function host(o) {
    var el = o.el ? document.querySelector(o.el) : null;
    if (!el) { el = document.createElement('div'); document.body.appendChild(el); }
    return el;
  }
  function send(t) { if (typeof sendPrompt === 'function') sendPrompt(t); else console.log(t); }

  var D20 = '<svg width="140" height="140" viewBox="0 0 150 150" aria-hidden="true">' +
    '<polygon points="75,6 135,40 135,110 75,144 15,110 15,40" fill="#2a2016" stroke="#e9c46a" stroke-width="3"/>' +
    '<polygon points="75,30 118,104 32,104" fill="#3a2c17" stroke="#b08d48" stroke-width="2"/>' +
    '<g stroke="#b08d48" stroke-width="1.5"><line x1="75" y1="6" x2="75" y2="30"/><line x1="135" y1="40" x2="118" y2="104"/><line x1="15" y1="40" x2="32" y2="104"/><line x1="15" y1="40" x2="75" y2="30"/><line x1="135" y1="40" x2="75" y2="30"/><line x1="75" y1="144" x2="32" y2="104"/><line x1="75" y1="144" x2="118" y2="104"/><line x1="15" y1="110" x2="32" y2="104"/><line x1="135" y1="110" x2="118" y2="104"/></g>' +
    '<text class="rw-dn" x="75" y="88" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="30" fill="#fff3cf">20</text></svg>';

  var LAB = { test: 'Test umiejętności', obrona: 'Rzut obronny', atak: 'Atak', obrazenia: 'Obrażenia', inicjatywa: 'Inicjatywa', inny: 'Rzut' };

  /*
   Kostka({
     el: '#k',                  selektor elementu
     typ: 'test'|'obrona'|'atak'|'obrazenia'|'inicjatywa'|'inny',
     nazwa: 'Charyzma (Perswazja)',
     mody: [['Charyzma',3],['Biegłość',2]]   albo  mod: 5
     st: 12                     (test/obrona; pomiń = ukryty ST)
     kp: 13                     (atak; pomiń = KP ukryte, MG rozstrzyga)
     adv: 1 | -1 | 0            przewaga / utrudnienie
     obr: '1k10' | '2k8+3'      kości obrażeń (atak, obrazenia)
     rodzaj: 'ogień'            rodzaj obrażeń
     polowa: true               (obrazenia) pokaż też połowę - np. udany rzut obronny wroga
     szczescie: 3, inspiracja: 1   dostępne zasoby gracza
   })
  */
  window.Kostka = function (o) {
    inject();
    var el = host(o), typ = o.typ || 'test';
    var mody = o.mody || (o.mod != null ? [['modyfikator', o.mod]] : []);
    var M = mody.reduce(function (a, m) { return a + m[1]; }, 0);
    var dmg = parse(o.obr), adv = o.adv || 0;
    var luckMax = o.szczescie || 0, inspMax = o.inspiracja || 0;
    var hasD20 = typ !== 'obrazenia';
    var cel = typ === 'atak' ? (o.kp != null ? ['KP', o.kp] : ['KP', '?']) : (hasD20 && typ !== 'inicjatywa' && typ !== 'inny' ? ['ST', o.st != null ? o.st : '?'] : null);
    var target = typ === 'atak' ? o.kp : o.st;

    el.innerHTML = '<div class="rw-bx">' +
      '<h2 class="sr-only">' + esc(LAB[typ] || 'Rzut') + ': ' + esc(o.nazwa || '') + '</h2>' +
      '<p class="rw-lab rw-cz">' + esc(LAB[typ] || 'Rzut') + '</p>' +
      '<p class="rw-sk rw-cz">' + esc(o.nazwa || '') + '</p>' +
      (cel ? '<div class="rw-dc rw-cz"><span class="rw-lab rw-cz">' + cel[0] + '</span><b>' + esc(cel[1]) + '</b></div>' : '') +
      (hasD20 ? '<button class="rw-die" aria-label="Rzuć kością k20">' + D20 + '</button>' +
        '<p class="rw-mods">k20 ' + mody.map(function (m) { return sg(m[1]) + ' ' + esc(m[0]); }).join(' ') + (mody.length ? '  =  k20 ' + sg(M) : '') +
        (adv === 1 ? '  ·  przewaga' : adv === -1 ? '  ·  utrudnienie' : '') + '</p>' : '') +
      '<div class="rw-chips rw-c1"></div>' +
      '<p class="rw-res rw-cz" aria-live="polite" aria-atomic="true">' + (hasD20 ? 'Kliknij kość, aby rzucić' : '') + '</p>' +
      (dmg ? '<p class="rw-mods rw-dmods' + (hasD20 ? ' rw-hid' : '') + '">Obrażenia: ' + esc(o.obr) + (o.rodzaj ? ' (' + esc(o.rodzaj) + ')' : '') + '</p><div class="rw-chips rw-c2"></div><p class="rw-dmg rw-cz" aria-live="polite" aria-atomic="true"></p>' : '') +
      '<div class="rw-btns">' +
      '<button class="rw-b rw-hid rw-luck"></button>' +
      '<button class="rw-b rw-hid rw-insp"></button>' +
      '<button class="rw-b' + (hasD20 ? ' rw-hid' : ' rw-main') + ' rw-roll">Rzuć obrażenia</button>' +
      '<button class="rw-b rw-main rw-hid rw-acc">Przyjmij wynik ↗</button>' +
      '</div><p class="rw-note"></p></div>';

    var q = function (c) { return el.querySelector(c); };
    var die = q('.rw-die'), dn = q('.rw-dn'), RM = reduced();
    var dice = [], pick = 0, luckUsed = 0, inspUsed = false, rolled = false, dmgDone = null, locked = false, log = [];

    function best() {
      if (adv === -1 && !luckUsed) return dice.reduce(function (b, d, i) { return d.v < dice[b].v ? i : b; }, 0);
      return dice.reduce(function (b, d, i) { return d.v > dice[b].v ? i : b; }, 0);
    }
    function outcome() {
      var v = dice[pick].v, t = v + M;
      if (typ === 'atak') {
        if (v === 20) return { t: t, s: true, crit: true, txt: 'Trafienie krytyczne' };
        if (v === 1) return { t: t, s: false, txt: 'Pudło' };
        if (target == null) return { t: t, s: null, txt: 'KP ukryte, rozstrzyga MG' };
        return { t: t, s: t >= target, txt: t >= target ? 'Trafienie' : 'Pudło' };
      }
      if (target == null || typ === 'inicjatywa' || typ === 'inny') return { t: t, s: null, txt: typ === 'inicjatywa' ? 'Inicjatywa' : 'Wynik dla MG' };
      return { t: t, s: t >= target, txt: t >= target ? 'Sukces' : 'Porażka' };
    }
    function anim(done) {
      if (RM || !die) { done(); return; }
      die.classList.remove('rw-spin'); void die.offsetWidth; die.classList.add('rw-spin');
      var n = 0, iv = setInterval(function () { dn.textContent = rnd(20); if (++n > 12) { clearInterval(iv); die.classList.remove('rw-spin'); done(); } }, 55);
    }
    function draw() {
      var lu = q('.rw-luck'), ins = q('.rw-insp'), roll = q('.rw-roll'), acc = q('.rw-acc');
      var d20open = hasD20 && rolled && !locked && !dmgDone;
      if (hasD20 && rolled) {
        var r = outcome(), v = dice[pick].v;
        dn.textContent = v;
        var ch = q('.rw-c1'); ch.innerHTML = '';
        if (dice.length > 1 || dice[0].old) dice.forEach(function (d, i) {
          var b = document.createElement('button');
          b.className = 'rw-chip' + (i === pick ? ' rw-pick' : '') + (luckUsed && d20open ? ' rw-can' : '');
          b.innerHTML = (d.old ? '<s>' + d.old + '</s> ' : '') + d.v;
          b.setAttribute('aria-pressed', i === pick);
          b.onclick = function () { if (!luckUsed || !d20open) return; pick = i; draw(); };
          ch.appendChild(b);
        });
        var cls = r.crit ? 'rw-crit' : r.s === true ? 'rw-ok' : r.s === false ? 'rw-bad' : '';
        q('.rw-res').innerHTML = v + ' ' + sg(M) + ' = ' + r.t + '  ·  <span class="' + cls + '">' + r.txt + '</span>';
        if (!dmgDone) q('.rw-note').textContent = v === 20 ? 'Naturalna 20!' : v === 1 ? 'Naturalna 1...' : (luckUsed && d20open ? 'Kliknij wynik, który zatrzymujesz.' : '');
        lu.textContent = 'Punkt szczęścia (' + (luckMax - luckUsed) + '/' + luckMax + ')';
        ins.textContent = 'Inspiracja: przerzut (' + (inspMax - (inspUsed ? 1 : 0)) + '/' + inspMax + ')';
        lu.classList.toggle('rw-hid', !d20open || luckMax - luckUsed < 1);
        ins.classList.toggle('rw-hid', !d20open || inspUsed || inspMax < 1);
        var canDmg = typ === 'atak' && dmg && !dmgDone && !locked && r.s !== false;
        roll.classList.toggle('rw-hid', !canDmg);
        roll.classList.toggle('rw-main', canDmg);
        acc.classList.toggle('rw-hid', locked || canDmg);
      }
      if (!hasD20) { roll.classList.toggle('rw-hid', !!dmgDone); acc.classList.toggle('rw-hid', !dmgDone || locked); }
      if (locked) { [lu, ins, roll, acc].forEach(function (b) { b.classList.add('rw-hid'); }); }
    }
    function rollDmg() {
      if (dmgDone || locked) return;
      var crit = hasD20 && outcome().crit, n = dmg.n * (crit ? 2 : 1), vals = [];
      for (var i = 0; i < n; i++) vals.push(rnd(dmg.f));
      var sum = vals.reduce(function (a, b) { return a + b; }, 0) + dmg.b;
      dmgDone = { vals: vals, sum: sum, crit: crit, n: n };
      var dm = q('.rw-dmods'); if (dm) dm.classList.remove('rw-hid');
      var c2 = q('.rw-c2'); c2.innerHTML = vals.map(function (v) { return '<span class="rw-chip rw-pick">' + v + '</span>'; }).join('');
      q('.rw-dmg').innerHTML = vals.join(' + ') + (dmg.b ? ' ' + sg(dmg.b) : '') + ' = <span class="rw-crit">' + sum + '</span>' + (o.rodzaj ? ' ' + esc(o.rodzaj) : '') +
        (o.polowa ? '  ·  połowa: ' + Math.floor(sum / 2) : '') + (crit ? '  ·  krytyk: kości x2' : '');
      draw();
    }

    if (die) die.onclick = function () {
      if (rolled) return; rolled = true;
      anim(function () {
        dice = [{ v: rnd(20) }]; if (adv) dice.push({ v: rnd(20) });
        pick = best();
        log.push('k20: ' + dice.map(function (d) { return d.v; }).join(' i ') + (adv === 1 ? ' (przewaga)' : adv === -1 ? ' (utrudnienie)' : ''));
        die.setAttribute('aria-label', 'Kość rzucona'); die.style.cursor = 'default';
        draw();
      });
    };
    q('.rw-luck').onclick = function () {
      if (locked || dmgDone) return;
      anim(function () { luckUsed++; var v = rnd(20); dice.push({ v: v }); log.push('punkt szczęścia: dodatkowa k20 = ' + v); pick = best(); draw(); });
    };
    q('.rw-insp').onclick = function () {
      if (locked || inspUsed || dmgDone) return;
      anim(function () { inspUsed = true; var old = dice[pick].v, v = rnd(20); dice[pick] = { v: v, old: old }; log.push('Inspiracja: przerzut ' + old + ' na ' + v); draw(); });
    };
    q('.rw-roll').onclick = rollDmg;
    q('.rw-acc').onclick = function () {
      if (locked) return; locked = true;
      var parts = ['Rzut: ' + (LAB[typ] || 'Rzut') + (o.nazwa ? ', ' + o.nazwa : '') + (cel ? ', ' + cel[0] + ' ' + cel[1] : '')];
      if (hasD20) {
        var r = outcome(), v = dice[pick].v;
        parts.push(log.join('; '));
        parts.push('zatrzymana k20: ' + v + ' ' + sg(M) + ' = ' + r.t);
        parts.push(r.txt.toUpperCase());
      }
      if (dmgDone) parts.push('obrażenia ' + dmgDone.n + 'k' + dmg.f + (dmg.b ? sg(dmg.b) : '') + ': ' + dmgDone.vals.join('+') + (dmg.b ? sg(dmg.b) : '') + ' = ' + dmgDone.sum + (o.rodzaj ? ' ' + o.rodzaj : '') + (dmgDone.crit ? ' (krytyk)' : '') + (o.polowa ? ', połowa ' + Math.floor(dmgDone.sum / 2) : ''));
      var z = []; if (luckUsed) z.push('punkty szczęścia: ' + luckUsed); if (inspUsed) z.push('Inspiracja: 1');
      parts.push('zużyte zasoby: ' + (z.length ? z.join(', ') : 'brak'));
      q('.rw-note').textContent = 'Wynik przekazany MG.';
      draw();
      send(parts.join(' · '));
    };
    draw();
  };
})();
