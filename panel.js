/* rpg-widgety: panel.js - pergaminowy panel wyboru opcji (kampania D&D Galdahara) */
(function () {
  var CSS = '.rp-pg{background:#f1e4c4;border:2px solid #7a5a2e;outline:1px solid #7a5a2e;outline-offset:-8px;border-radius:6px;padding:1.6rem 1.6rem 1.4rem;color:#2a1c0a;font-family:"Cormorant Garamond",Georgia,serif}' +
    '.rp-hd{font-family:"Cinzel",Georgia,serif;font-size:20px;font-weight:700;text-align:center;letter-spacing:1px;color:#4a300f;margin:0}' +
    '.rp-sc{font-style:italic;font-weight:600;font-size:18px;line-height:1.5;text-align:center;margin:6px 0 4px;color:#3a2810}' +
    '.rp-orn{display:block;margin:6px auto 14px}' +
    '.rp-op{display:flex;gap:12px;align-items:flex-start;padding:9px 10px;border-bottom:1px dashed #a88850;cursor:pointer;border-radius:4px}' +
    '.rp-op:hover{background:#e8d6ad}.rp-op.rp-on{background:#e3cc98}' +
    '.rp-op input{position:absolute;opacity:0;width:1px;height:1px}' +
    '.rp-op input:focus-visible+.rp-seal{box-shadow:0 0 0 2px #2a1c0a}' +
    '.rp-seal{flex:none;width:26px;height:26px;border-radius:50%;border:2px solid #7a5a2e;display:flex;align-items:center;justify-content:center;font-family:"Cinzel",serif;font-weight:700;font-size:12px;color:#7a5a2e}' +
    '.rp-op.rp-on .rp-seal{background:#8e1f1a;border-color:#5e1210;color:#f6e7c8;font-family:"Cormorant Garamond",serif;font-size:18px}' +
    '.rp-ot{font-size:19px;font-weight:700;line-height:1.3}' +
    '.rp-os{font-size:16px;font-style:italic;font-weight:600;color:#5c4320}' +
    '.rp-ex{font-family:"Cinzel",serif;font-size:11px;font-weight:700;letter-spacing:.5px;color:#8e1f1a;border:1px solid #8e1f1a;border-radius:3px;padding:1px 6px;margin-left:6px;vertical-align:2px;white-space:nowrap}' +
    '.rp-lab{display:block;font-family:"Cinzel",serif;font-weight:700;font-size:13px;letter-spacing:1px;color:#4a300f;margin:16px 0 6px}' +
    '.rp-ta{width:100%;box-sizing:border-box;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:18px;padding:8px 10px;border:1.5px solid #7a5a2e!important;border-radius:4px;background:rgba(122,90,46,.07)!important;background-color:rgba(122,90,46,.07)!important;color:#2a1c0a!important;box-shadow:none!important}' +
    '.rp-ta:hover,.rp-ta:focus{outline:none!important;border-color:#4a300f!important;background:rgba(122,90,46,.11)!important;background-color:rgba(122,90,46,.11)!important}.rp-ta::placeholder{color:#806640;font-style:italic}' +
    '.rp-wax{font-family:"Cinzel",serif;font-weight:700;font-size:14px;letter-spacing:1px;background:#8e1f1a;color:#f6e7c8;border:2px solid #5e1210;border-radius:999px;padding:9px 22px;cursor:pointer}' +
    '.rp-wax:hover{background:#a3261f}' +
    '.rp-hint{text-align:center;font-style:italic;font-weight:600;font-size:15px;color:#5c4320;margin:0 0 8px}' +
    '.rp-err{text-align:center;font-style:italic;font-weight:600;font-size:16px;color:#8e1f1a;margin:8px 0 0;min-height:1em}';

  function inject() {
    if (document.getElementById('rp-panel-css')) return;
    if (!document.getElementById('rw-fonts')) {
      var l = document.createElement('link');
      l.id = 'rw-fonts'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&display=swap&subset=latin-ext';
      document.head.appendChild(l);
    }
    var s = document.createElement('style'); s.id = 'rp-panel-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function roman(n) {
    var r = '', t = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    t.forEach(function (p) { while (n >= p[0]) { r += p[1]; n -= p[0]; } });
    return r;
  }
  function send(t) { if (typeof sendPrompt === 'function') sendPrompt(t); else console.log(t); }

  var ORN = '<svg class="rp-orn" width="220" height="14" viewBox="0 0 220 14" aria-hidden="true"><g stroke="#7a5a2e" stroke-width="1.5" fill="none"><line x1="0" y1="7" x2="92" y2="7"/><line x1="128" y1="7" x2="220" y2="7"/><path d="M110 1 L116 7 L110 13 L104 7 Z"/></g><circle cx="98" cy="7" r="2" fill="#7a5a2e"/><circle cx="122" cy="7" r="2" fill="#7a5a2e"/></svg>';

  /*
   Panel({
     el: '#p',
     tytul: 'Biblioteka akademii',
     scena: 'Jedno zdanie klimatu.',
     opcje: [['Tekst opcji','opis / test i ST'], ['Opcja wykluczająca','skutek', 1]],
     placeholder: 'Opisz, co robi Galdahar...'
   })
  */
  window.Panel = function (o) {
    inject();
    var el = o.el ? document.querySelector(o.el) : null;
    if (!el) { el = document.createElement('div'); document.body.appendChild(el); }
    var opts = o.opcje || [], R = opts.map(function (_, i) { return roman(i + 1); });
    var uid = 'rp' + Math.random().toString(36).slice(2, 8);
    el.innerHTML = '<div class="rp-pg"><h2 class="sr-only">Panel wyboru: ' + esc(o.tytul || '') + '</h2>' +
      '<p class="rp-hd">' + esc(o.tytul || 'Wybór drogi') + '</p>' +
      (o.scena ? '<p class="rp-sc">' + esc(o.scena) + '</p>' : '') + ORN +
      '<p class="rp-hint">Kolejność zaznaczania = kolejność działań</p><div class="rp-list"></div>' +
      '<label class="rp-lab" for="' + uid + '">Własna droga</label>' +
      '<textarea id="' + uid + '" class="rp-ta" rows="2" placeholder="' + esc(o.placeholder || 'Opisz, co robi Galdahar...') + '"></textarea>' +
      '<div style="display:flex;justify-content:center;margin-top:16px"><button class="rp-wax">Przypieczętuj wybór ↗</button></div>' +
      '<p class="rp-err" aria-live="polite" aria-atomic="true"></p></div>';
    var list = el.querySelector('.rp-list'), err = el.querySelector('.rp-err'), ta = el.querySelector('.rp-ta');
    var cbs = [], ls = [], seals = [], order = [], sent = false;
    function render() {
      opts.forEach(function (_, i) {
        var k = order.indexOf(i);
        cbs[i].checked = k >= 0; ls[i].classList.toggle('rp-on', k >= 0);
        seals[i].textContent = k >= 0 ? String(k + 1) : R[i];
        cbs[i].setAttribute('aria-label', k >= 0 ? 'Krok ' + (k + 1) : 'Opcja ' + R[i]);
      });
    }
    opts.forEach(function (op, i) {
      var l = document.createElement('label'); l.className = 'rp-op';
      l.innerHTML = '<input type="checkbox"><span class="rp-seal"></span><span><span class="rp-ot">' + esc(op[0]) + '</span>' +
        (op[2] ? '<span class="rp-ex">wyklucza inne</span>' : '') + (op[1] ? '<br><span class="rp-os">' + esc(op[1]) + '</span>' : '') + '</span>';
      var cb = l.querySelector('input'); cbs.push(cb); ls.push(l); seals.push(l.querySelector('.rp-seal'));
      cb.addEventListener('change', function () {
        err.textContent = '';
        if (cb.checked) { order = order.filter(function (j) { return !(op[2] || opts[j][2]); }); order.push(i); }
        else order = order.filter(function (j) { return j !== i; });
        render();
      });
      list.appendChild(l);
    });
    render();
    ta.addEventListener('input', function () { err.textContent = ''; });
    el.querySelector('.rp-wax').addEventListener('click', function () {
      var own = ta.value.trim();
      if (!order.length && !own) { err.textContent = 'Wybierz drogę albo wpisz własną'; return; }
      var t = order.length ? 'Wybieram (w kolejności): ' + order.map(function (i, k) { return (k + 1) + '. [' + R[i] + '] ' + opts[i][0]; }).join('; ') : 'Wybieram: (brak gotowej opcji)';
      if (own) t += '\nWłasny pomysł: ' + own;
      if (sent) t += '\n(zmiana wcześniejszego wyboru)';
      sent = true;
      send(t);
    });
  };
})();
