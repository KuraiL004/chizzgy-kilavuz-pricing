/*!
 * cube-roll.js — 3D küp dönüşlü, dalga (ripple) hover animasyonu
 * Kullanım: animasyon istenen elemana data-cube-roll ekle.
 *   <h2>Biz <span data-cube-roll>Chizzgy</span> olarak...</h2>
 * Sadece bu attribute'u taşıyan elemanlara dokunur, başka hiçbir şeyi değiştirmez.
 */
(function () {
  'use strict';

  var STAGGER = 40;   // harf arası gecikme (ms)
  var DURATION = 300; // tek harfin dönüş süresi (ms)
  var EASING = 'cubic-bezier(.65,0,.35,1)';

  if (typeof window === 'undefined') return;

  var CSS =
    '[data-cube-roll] .cr-w{display:inline-block;white-space:nowrap}' +
    '[data-cube-roll] .cr-c{display:inline-block;perspective:600px}' +
    '[data-cube-roll] .cr-k{display:inline-block;position:relative;transform-style:preserve-3d;' +
      'transform:translateZ(calc(var(--cr-h,1em) / -2))}' +
    '[data-cube-roll] .cr-f1,[data-cube-roll] .cr-f2{display:block;-webkit-backface-visibility:hidden;backface-visibility:hidden}' +
    '[data-cube-roll] .cr-f1{transform:translateZ(calc(var(--cr-h,1em) / 2))}' +
    '[data-cube-roll] .cr-f2{-webkit-user-select:none;user-select:none;position:absolute;left:0;top:0;width:100%;height:100%;' +
      'transform:rotateX(-90deg) translateZ(calc(var(--cr-h,1em) / 2))}' +
    '.cr-sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;' +
      'clip:rect(0,0,0,0);white-space:nowrap;border:0}';

  function injectCSS() {
    if (document.getElementById('cube-roll-css')) return;
    var s = document.createElement('style');
    s.id = 'cube-roll-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function reducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function hasGradientText(el) {
    var cs = getComputedStyle(el);
    return (cs.webkitBackgroundClip === 'text' || cs.backgroundClip === 'text');
  }

  /* Sadece text node'ları böler; içerideki <a>, <strong>, <br> vb. elemanlar korunur. */
  function split(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (n.parentElement && n.parentElement.closest('.cr-sr,.cr-w,script,style')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    var cells = [];
    nodes.forEach(function (tn) {
      var text = tn.nodeValue;
      var frag = document.createDocumentFragment();

      var sr = document.createElement('span');   // ekran okuyucu için orijinal metin
      sr.className = 'cr-sr';
      sr.textContent = text;
      frag.appendChild(sr);

      var vis = document.createElement('span');  // görsel kopya
      vis.setAttribute('aria-hidden', 'true');

      text.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { vis.appendChild(document.createTextNode(part)); return; }
        var w = document.createElement('span');
        w.className = 'cr-w';                       // kelime ortadan bölünmesin
        Array.from(part).forEach(function (ch) {
          var c = document.createElement('span'); c.className = 'cr-c';
          var k = document.createElement('span'); k.className = 'cr-k';
          var f1 = document.createElement('span'); f1.className = 'cr-f1'; f1.textContent = ch;
          var f2 = document.createElement('span'); f2.className = 'cr-f2'; f2.textContent = ch;
          k.appendChild(f1); k.appendChild(f2); c.appendChild(k); w.appendChild(c);
          cells.push({ cell: c, el: k, face: f1, h: 0, angle: 0, want: 0, anim: null, timer: null, ready: false });
        });
        vis.appendChild(w);
      });

      frag.appendChild(vis);
      tn.parentNode.replaceChild(frag, tn);
    });
    return cells;
  }

  function tf(L, a) {
    return 'translateZ(' + (-L.h / 2) + 'px) rotateX(' + a + 'deg)';
  }

  function measure(cells) {
    cells.forEach(function (L) {
      L.h = L.face.offsetHeight || 0;
      L.el.style.setProperty('--cr-h', L.h + 'px');
      if (!L.anim) L.el.style.transform = tf(L, L.angle);
    });
  }

  function run(L) {
    if (L.anim || !L.ready || L.angle === L.want) return;
    var from = L.angle, to = L.want;
    L.anim = L.el.animate(
      [{ transform: tf(L, from) }, { transform: tf(L, to) }],
      { duration: DURATION, easing: EASING, fill: 'forwards' }
    );
    L.anim.onfinish = function () {
      L.el.style.transform = tf(L, to);
      L.anim.cancel();
      L.anim = null;
      L.angle = to;
      run(L); // bu sırada yeni hedef geldiyse ona geç
    };
  }

  function request(L, target, delay) {
    clearTimeout(L.timer);
    L.want = target;
    L.ready = false;
    L.timer = setTimeout(function () { L.ready = true; run(L); }, delay);
  }

  function nearest(cells, x, y) {
    var best = 0, bd = Infinity;
    for (var i = 0; i < cells.length; i++) {
      var r = cells[i].cell.getBoundingClientRect();
      var dx = Math.max(r.left - x, 0, x - r.right);
      var dy = Math.max(r.top - y, 0, y - r.bottom);
      var d = dx * dx + dy * dy * 4;
      if (d < bd) { bd = d; best = i; }
    }
    return best;
  }

  function forward(cells, o) {
    cells.forEach(function (L, i) { request(L, 90, Math.abs(i - o) * STAGGER); });
  }

  function back(cells, o) {
    cells.forEach(function (L, i) {
      if (L.angle === 0 && !L.anim) { clearTimeout(L.timer); L.want = 0; return; } // başlamamışsa hiç başlamasın
      request(L, 0, Math.abs(i - o) * STAGGER);
    });
  }

  function setup(root) {
    if (root.dataset.crInit) return;
    if (hasGradientText(root)) {
      console.warn('[cube-roll] Gradient text (background-clip:text) desteklenmiyor, atlandı:', root);
      return;
    }
    root.dataset.crInit = '1';
    var cells = split(root);
    if (!cells.length) return;
    measure(cells);

    // Masaüstü: hover
    root.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse') return;
      forward(cells, nearest(cells, e.clientX, e.clientY));
    });
    root.addEventListener('pointerleave', function (e) {
      if (e.pointerType !== 'mouse') return;
      back(cells, nearest(cells, e.clientX, e.clientY));
    });

    // Telefon: dokununca dalga ileri gider, bitince kendiliğinden geri döner
    root.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') return;
      var o = nearest(cells, e.clientX, e.clientY);
      forward(cells, o);
      var maxDelay = Math.max(o, cells.length - 1 - o) * STAGGER;
      clearTimeout(root._crBack);
      root._crBack = setTimeout(function () { back(cells, o); }, maxDelay + DURATION);
    });

    root._crCells = cells;
  }

  function init(scope) {
    if (reducedMotion()) return;
    injectCSS();
    var list = (scope || document).querySelectorAll('[data-cube-roll]');
    Array.prototype.forEach.call(list, setup);
  }

  // Font yüklenince ve pencere boyutu değişince küp ölçülerini güncelle
  var rt;
  function remeasureAll() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-cube-roll]'), function (r) {
      if (r._crCells) measure(r._crCells);
    });
  }
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(remeasureAll, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasureAll);

  window.CubeRoll = { init: init };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); });
  else init();
})();
