// border-collie-sky.js
// A self-contained card for Sitting 22 of the constellation notebook.
// Idea: Border Collie. Five stars are sheep on a dark hillside. Tap a star to
// light it and read a line. 'Herd' makes a collie dot run a gentle arc around
// the lit sheep and pull them into a tight cluster. A 'Eye' slider sets how
// strong the stare is (how tight the cluster gets). Soft sine notes on tap.
// No network, no external files. Every fact is tagged (check).
(function () {
  'use strict';

  var W = 560, H = 300;
  var stars = [
    { name: 'Straggler', x: 90,  y: 190, line: 'The one at the back. Collies are often described as watching the straggler first (check).', note: 220.00 },
    { name: 'Wanderer',  x: 210, y: 120, line: 'Always drifting toward the fence. A collie tends to cut it off quietly (check).', note: 261.63 },
    { name: 'Leader',    x: 320, y: 215, line: 'The bold one the others follow. Herding dogs often read the group, not each sheep (check).', note: 329.63 },
    { name: 'Dozer',     x: 420, y: 140, line: 'Half asleep on the slope. A gentle stare can be enough to wake it (check).', note: 392.00 },
    { name: 'Lamb',      x: 495, y: 205, line: 'Small and fast. Border Collies are often said to be quick and responsive to commands (check).', note: 440.00 }
  ];
  var lit = [false, false, false, false, false];
  var eye = 50;          // 0..100, stare strength
  var herding = false;
  var t = 0;             // herd progress 0..1
  var anim = null;
  var audio = null;

  var facts = [
    'Border Collies are a herding breed that comes from the area around the Anglo-Scottish border (check).',
    'Herding dogs often use a low, fixed look called "the eye" to move stock without touching it (check).',
    'Many people rank the Border Collie among the most trainable breeds (check).',
    'A dog gathers sheep by running wide arcs so it does not scatter them (check).'
  ];

  function build() {
    var host = document.createElement('section');
    host.className = 'card';
    host.id = 'border-collie-sky-card';
    host.style.cssText = 'margin:1.2em auto;max-width:600px;padding:12px;border-radius:12px;background:#10162b;color:#e8ecff;font-family:sans-serif;';
    host.innerHTML =
      '<h2 style="margin:0 0 6px;font-size:1.2em;">15. A sky of sheep and a Border Collie</h2>' +
      '<canvas id="bcs-canvas" width="' + W + '" height="' + H + '" style="width:100%;height:auto;background:#0a0f20;border-radius:8px;display:block;touch-action:manipulation;"></canvas>' +
      '<div id="bcs-line" style="min-height:2.6em;margin:8px 0;font-size:0.95em;">Tap a sheep-star to light it.</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
      '<button id="bcs-herd" type="button">Herd</button>' +
      '<button id="bcs-reset" type="button">Scatter again</button>' +
      '<label style="display:flex;gap:6px;align-items:center;">Eye <input id="bcs-eye" type="range" min="0" max="100" value="50"></label>' +
      '</div>' +
      '<details style="margin-top:10px;"><summary>Shaky facts (all unchecked)</summary><ul id="bcs-facts" style="padding-left:1.2em;"></ul></details>';
    var sections = document.querySelectorAll('section');
    var last = sections.length ? sections[sections.length - 1] : null;
    if (last && last.parentNode) last.parentNode.insertBefore(host, last);
    else (document.body || document.documentElement).appendChild(host);
    var ul = host.querySelector('#bcs-facts');
    facts.forEach(function (f) {
      var li = document.createElement('li');
      li.textContent = f;
      ul.appendChild(li);
    });
    return host;
  }

  function beep(freq) {
    try {
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      var o = audio.createOscillator();
      var g = audio.createGain();
      o.type = 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.2, audio.currentTime + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.7);
      o.connect(g); g.connect(audio.destination);
      o.start(); o.stop(audio.currentTime + 0.75);
    } catch (e) { /* sound not available, fine */ }
  }

  // Where does star i sit right now? It slides toward a cluster centre as herd progress grows.
  function pos(i) {
    var s = stars[i];
    var cx = 300, cy = 170;
    var pull = (t * (0.35 + 0.6 * (eye / 100)));
    if (!lit[i]) pull = 0;
    return { x: s.x + (cx - s.x) * pull, y: s.y + (cy - s.y) * pull };
  }

  function collie() {
    // runs a wide ellipse around the cluster centre while herding
    var a = t * Math.PI * 2 * 1.5;
    var rx = 210 - 90 * t, ry = 95 - 40 * t;
    return { x: 300 + Math.cos(a) * rx, y: 170 + Math.sin(a) * ry };
  }

  function draw(ctx) {
    ctx.clearRect(0, 0, W, H);
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0a0f20'); g.addColorStop(1, '#1b2340');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // hillside
    ctx.fillStyle = '#0d1a14';
    ctx.beginPath();
    ctx.moveTo(0, H); ctx.lineTo(0, 235);
    ctx.quadraticCurveTo(160, 200, 300, 240);
    ctx.quadraticCurveTo(440, 270, W, 225);
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    // thread between lit stars, in order
    var prev = null;
    ctx.strokeStyle = 'rgba(255,225,140,0.55)'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (var i = 0; i < stars.length; i++) {
      if (!lit[i]) continue;
      var p = pos(i);
      if (prev) { ctx.lineTo(p.x, p.y); } else { ctx.moveTo(p.x, p.y); }
      prev = p;
    }
    ctx.stroke();
    // stars
    for (var j = 0; j < stars.length; j++) {
      var q = pos(j);
      ctx.beginPath();
      ctx.arc(q.x, q.y, lit[j] ? 9 : 5, 0, Math.PI * 2);
      ctx.fillStyle = lit[j] ? '#fff3b0' : '#7c86b8';
      ctx.fill();
      if (lit[j]) {
        ctx.strokeStyle = 'rgba(255,243,176,0.35)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(q.x, q.y, 14, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = '#c9d0f5'; ctx.font = '11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(stars[j].name, q.x, q.y + 26);
    }
    // collie
    if (herding) {
      var c = collie();
      ctx.fillStyle = '#111'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(c.x, c.y, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // a little white blaze
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(c.x, c.y - 3, 2.5, 0, Math.PI * 2); ctx.fill();
      // eye beam to the nearest lit star
      var best = -1, bd = 1e9;
      for (var k = 0; k < stars.length; k++) {
        if (!lit[k]) continue;
        var pk = pos(k); var d = (pk.x - c.x) * (pk.x - c.x) + (pk.y - c.y) * (pk.y - c.y);
        if (d < bd) { bd = d; best = k; }
      }
      if (best >= 0) {
        var pb = pos(best);
        ctx.strokeStyle = 'rgba(180,220,255,' + (0.15 + 0.5 * (eye / 100)) + ')';
        ctx.lineWidth = 1 + 2 * (eye / 100);
        ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(pb.x, pb.y); ctx.stroke();
      }
    }
  }

  function init() {
    if (document.getElementById('border-collie-sky-card')) return;
    build();
    var canvas = document.getElementById('bcs-canvas');
    var ctx = canvas.getContext('2d');
    var line = document.getElementById('bcs-line');
    var herdBtn = document.getElementById('bcs-herd');
    var resetBtn = document.getElementById('bcs-reset');
    var eyeSl = document.getElementById('bcs-eye');

    function frame() {
      if (herding) {
        t += 0.004;
        if (t >= 1) { t = 1; herding = false; herdBtn.textContent = 'Herd'; line.textContent = 'The flock is gathered. Nobody was touched (check).'; }
      }
      draw(ctx);
      anim = requestAnimationFrame(frame);
    }

    canvas.addEventListener('click', function (e) {
      var r = canvas.getBoundingClientRect();
      var mx = (e.clientX - r.left) * (W / r.width);
      var my = (e.clientY - r.top) * (H / r.height);
      var hit = -1, bd = 26 * 26;
      for (var i = 0; i < stars.length; i++) {
        var p = pos(i);
        var d = (p.x - mx) * (p.x - mx) + (p.y - my) * (p.y - my);
        if (d < bd) { bd = d; hit = i; }
      }
      if (hit < 0) return;
      lit[hit] = !lit[hit];
      if (lit[hit]) { beep(stars[hit].note); line.textContent = stars[hit].name + ': ' + stars[hit].line; }
      else { line.textContent = stars[hit].name + ' dims.'; }
    });

    herdBtn.addEventListener('click', function () {
      if (herding) { herding = false; herdBtn.textContent = 'Herd'; line.textContent = 'The collie pauses.'; return; }
      var any = lit.some(function (x) { return x; });
      if (!any) { line.textContent = 'Light at least one sheep-star first.'; return; }
      if (t >= 1) t = 0;
      herding = true; herdBtn.textContent = 'Stop';
      line.textContent = 'The collie runs wide, low and quiet (check).';
    });

    resetBtn.addEventListener('click', function () {
      herding = false; t = 0; herdBtn.textContent = 'Herd';
      for (var i = 0; i < lit.length; i++) lit[i] = false;
      line.textContent = 'The flock scatters over the hill again.';
    });

    eyeSl.addEventListener('input', function () { eye = parseInt(eyeSl.value, 10) || 0; });

    frame();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
