// moon-rainbow.js: a self-contained card for rainbow-sky.
// Seven rainbow-coloured moon phases in an arc. Tap one to hear its note
// and read a short line. Play the month runs them in order.
// All facts are from memory and tagged (check). Nothing here is checked.
(function () {
  'use strict';

  var COLORS = ['#ff5a5a', '#ff9a3c', '#ffd93c', '#5ad06a', '#4aa8ff', '#6a6aff', '#b06aff'];
  var NOTES = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88];
  var NAMES = ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter'];
  // fraction of the disc that is lit, from the left side: 0 = dark, 1 = full
  var LIT = [0.0, 0.25, 0.5, 0.8, 1.0, 0.7, 0.4];
  var LINES = [
    'Dark. The dog sees mostly stars tonight.',
    'A thin bright rim. Good for a quiet sniff outdoors.',
    'Half lit. The dog calls it a half-biscuit.',
    'Nearly round. The yard looks silver.',
    'Round and bright. The dog thinks about howling.',
    'Starting to shrink. Slow evening walk.',
    'Half again. The night gets darker toward morning.'
  ];
  var FACTS = [
    'The Moon takes about 29.5 days to go through all its phases (check).',
    'The same side of the Moon always faces Earth (check).',
    'The Moon is moving slowly away from Earth, a few centimetres a year (check).',
    'Moon light is sunlight bounced off its surface, not light of its own (check).'
  ];

  var W = 340, H = 220;
  var state = { lit: -1, playing: false, timer: null };
  var ac = null;

  function tone(f) {
    try {
      if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); }
      var o = ac.createOscillator();
      var g = ac.createGain();
      o.type = 'triangle';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.25, ac.currentTime + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.9);
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + 1);
    } catch (e) { /* no audio, fine */ }
  }

  var host = document.createElement('section');
  host.className = 'card moon-rainbow-card';
  host.style.cssText = 'max-width:380px;margin:18px auto;padding:12px;border-radius:14px;background:#0d1330;color:#e8ecff;font-family:system-ui,sans-serif;text-align:center;';

  var h = document.createElement('h2');
  h.textContent = 'Rainbow moon';
  h.style.cssText = 'margin:0 0 4px;font-size:1.15rem;';
  host.appendChild(h);

  var sub = document.createElement('p');
  sub.textContent = 'Seven moons, seven colours, seven notes. Tap one.';
  sub.style.cssText = 'margin:0 0 8px;font-size:0.85rem;opacity:0.8;';
  host.appendChild(sub);

  var cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  cv.style.cssText = 'width:100%;max-width:340px;height:auto;touch-action:manipulation;border-radius:10px;background:#070b20;';
  host.appendChild(cv);
  var ctx = cv.getContext('2d');

  var line = document.createElement('p');
  line.style.cssText = 'min-height:2.4em;margin:8px 0;font-size:0.95rem;';
  line.textContent = 'Tap a moon.';
  host.appendChild(line);

  var row = document.createElement('div');
  row.style.cssText = 'display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:8px;';
  function mkBtn(label, fn) {
    var b = document.createElement('button');
    b.textContent = label;
    b.style.cssText = 'padding:8px 14px;border-radius:8px;border:0;background:#2a3566;color:#fff;font-size:0.95rem;';
    b.addEventListener('click', fn);
    row.appendChild(b);
    return b;
  }
  mkBtn('Play the month', playMonth);
  mkBtn('Reset', reset);
  host.appendChild(row);

  var fl = document.createElement('ul');
  fl.style.cssText = 'text-align:left;font-size:0.8rem;opacity:0.85;padding-left:18px;margin:6px 0 0;';
  var fh = document.createElement('li');
  fh.textContent = 'Shaky facts, from memory, not checked:';
  fh.style.cssText = 'list-style:none;margin-left:-18px;font-weight:bold;';
  fl.appendChild(fh);
  FACTS.forEach(function (t) {
    var li = document.createElement('li'); li.textContent = t; fl.appendChild(li);
  });
  host.appendChild(fl);

  // position of each moon along an arc
  function pos(i) {
    var t = i / 6;
    var a = Math.PI * (1 - t);
    return { x: W / 2 + Math.cos(a) * 140, y: 170 - Math.sin(a) * 110, r: 20 };
  }

  function drawMoon(i, glow) {
    var p = pos(i);
    var c = COLORS[i];
    ctx.save();
    if (glow) { ctx.shadowColor = c; ctx.shadowBlur = 22; }
    // dark disc
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = '#1a2040'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = c; ctx.stroke();
    // lit part: clip to the disc, fill the lit fraction from the left
    ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r - 1, 0, Math.PI * 2); ctx.clip();
    var f = LIT[i];
    if (f > 0) {
      ctx.globalAlpha = glow ? 1 : 0.55;
      ctx.fillStyle = c;
      ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2 * f, p.r * 2);
    }
    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var s = 0; s < 40; s++) {
      var sx = (s * 53) % W, sy = (s * 97) % 100;
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(sx, sy, 1.5, 1.5);
    }
    // thin arc line
    ctx.beginPath();
    for (var k = 0; k <= 40; k++) {
      var a = Math.PI * (1 - k / 40);
      var x = W / 2 + Math.cos(a) * 140, y = 170 - Math.sin(a) * 110;
      if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1; ctx.stroke();
    for (var i = 0; i < 7; i++) drawMoon(i, state.lit === i);
  }

  function light(i) {
    state.lit = i;
    tone(NOTES[i]);
    line.textContent = NAMES[i] + ': ' + LINES[i];
    draw();
  }

  function reset() {
    if (state.timer) { clearInterval(state.timer); state.timer = null; }
    state.playing = false;
    state.lit = -1;
    line.textContent = 'Tap a moon.';
    draw();
  }

  function playMonth() {
    if (state.playing) return;
    state.playing = true;
    var i = 0;
    light(0);
    state.timer = setInterval(function () {
      i++;
      if (i > 6) {
        clearInterval(state.timer); state.timer = null; state.playing = false;
        return;
      }
      light(i);
    }, 700);
  }

  cv.addEventListener('click', function (e) {
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * (W / r.width);
    var y = (e.clientY - r.top) * (H / r.height);
    var best = -1, bd = 1e9;
    for (var i = 0; i < 7; i++) {
      var p = pos(i);
      var d = Math.hypot(p.x - x, p.y - y);
      if (d < bd) { bd = d; best = i; }
    }
    if (best >= 0 && bd < 32) light(best);
  });

  function mount() {
    var all = document.querySelectorAll('.facts');
    if (all.length) {
      var last = all[all.length - 1];
      last.parentNode.insertBefore(host, last.nextSibling);
    } else {
      document.body.appendChild(host);
    }
    draw();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
