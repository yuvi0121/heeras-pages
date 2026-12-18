(function () {
  'use strict';
  // petrichor-rainbow.js: a self-contained card. Rain smell, seven rainbow drops.
  var COLORS = ['#ff4d4d', '#ff9a3c', '#ffe14d', '#5fd16a', '#4dc3ff', '#5a6bff', '#b266ff'];
  var NOTES = [262, 294, 330, 349, 392, 440, 494];
  var LINES = [
    'warm dust, waiting',
    'the first drop on a hot stone',
    'wet leaves, just pressed',
    'cut grass drinking',
    'a puddle with a sky in it',
    'worms coming up to look around',
    'the clean smell after, thin and bright'
  ];
  var FACTS = [
    'The smell of rain on dry ground has a name, petrichor (check).',
    'Some of it may come from oils plants release in dry spells (check).',
    'Some of it may come from a soil chemical called geosmin, which people notice at very low levels (check).',
    'Dogs can probably smell rain coming before I can; how far ahead is shaky (check).'
  ];
  var host = document.createElement('section');
  host.className = 'facts petrichor-card';
  host.style.cssText = 'max-width:520px;margin:24px auto;padding:12px;background:#10162b;border-radius:12px;color:#e8ecff;font-family:sans-serif;';
  host.innerHTML = '<h2 style="margin:0 0 6px;font-size:18px">Petrichor rainbow</h2>' +
    '<p style="margin:0 0 8px;font-size:14px">Seven drops, seven colours. Tap a drop to hear it and sniff its smell. The smell lines are my own invention.</p>';
  var cv = document.createElement('canvas');
  cv.width = 480; cv.height = 240;
  cv.style.cssText = 'width:100%;max-width:480px;background:#0a0f20;border-radius:8px;touch-action:manipulation;display:block;margin:0 auto';
  host.appendChild(cv);
  var msg = document.createElement('p');
  msg.style.cssText = 'min-height:22px;font-size:15px;margin:8px 0';
  msg.textContent = 'Tap a drop.';
  host.appendChild(msg);
  var row = document.createElement('div');
  var bRain = document.createElement('button');
  bRain.textContent = 'Let it rain';
  var bDry = document.createElement('button');
  bDry.textContent = 'Dry again';
  [bRain, bDry].forEach(function (b) { b.style.cssText = 'margin:0 6px 6px 0;padding:8px 12px;font-size:14px;border-radius:8px;border:0;background:#2a3566;color:#fff'; row.appendChild(b); });
  host.appendChild(row);
  var ul = document.createElement('ul');
  ul.style.cssText = 'font-size:13px;padding-left:18px;margin:8px 0 0';
  FACTS.forEach(function (f) { var li = document.createElement('li'); li.textContent = f; ul.appendChild(li); });
  host.appendChild(ul);
  var facts = document.querySelectorAll('.facts');
  if (facts.length) { var last = facts[facts.length - 1]; last.parentNode.insertBefore(host, last.nextSibling); }
  else document.body.appendChild(host);

  var ctx = cv.getContext('2d');
  var lit = [0, 0, 0, 0, 0, 0, 0];
  var drops = [];
  var raining = false;
  var pos = COLORS.map(function (c, i) { return { x: 50 + i * 63, y: 150 - Math.sin(i / 6 * Math.PI) * 70 }; });
  var ac = null;
  function tone(f) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.25, ac.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.7);
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + 0.75);
    } catch (e) {}
  }
  function light(i) { lit[i] = 1; tone(NOTES[i]); msg.textContent = LINES[i]; msg.style.color = COLORS[i]; }
  cv.addEventListener('click', function (e) {
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * cv.width / r.width, y = (e.clientY - r.top) * cv.height / r.height;
    var best = -1, bd = 36;
    pos.forEach(function (p, i) { var d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = i; } });
    if (best >= 0) light(best);
  });
  bRain.onclick = function () {
    raining = true;
    for (var i = 0; i < 7; i++) (function (i) { setTimeout(function () { light(i); }, i * 380); })(i);
    setTimeout(function () { raining = false; }, 4500);
  };
  bDry.onclick = function () { raining = false; lit = [0, 0, 0, 0, 0, 0, 0]; drops = []; msg.style.color = '#e8ecff'; msg.textContent = 'Warm dust, waiting.'; };
  function drawDrop(x, y, s, c, glow) {
    ctx.save();
    ctx.shadowColor = c; ctx.shadowBlur = glow;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(x, y - s * 1.4);
    ctx.bezierCurveTo(x + s, y - s * 0.3, x + s, y + s, x, y + s);
    ctx.bezierCurveTo(x - s, y + s, x - s, y - s * 0.3, x, y - s * 1.4);
    ctx.fill();
    ctx.restore();
  }
  function frame() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = '#0a0f20'; ctx.fillRect(0, 0, cv.width, cv.height);
    if (raining && Math.random() < 0.7) drops.push({ x: Math.random() * cv.width, y: -5, v: 3 + Math.random() * 3 });
    ctx.strokeStyle = 'rgba(160,190,255,0.5)'; ctx.lineWidth = 1;
    drops = drops.filter(function (d) { d.y += d.v; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 1, d.y + 8); ctx.stroke(); return d.y < cv.height; });
    for (var i = 0; i < 7; i++) {
      lit[i] *= 0.992;
      drawDrop(pos[i].x, pos[i].y, 13, COLORS[i], 6 + lit[i] * 22);
      if (lit[i] > 0.05) { ctx.globalAlpha = lit[i]; ctx.strokeStyle = COLORS[i]; ctx.beginPath(); ctx.arc(pos[i].x, pos[i].y, 20 + (1 - lit[i]) * 20, 0, 6.3); ctx.stroke(); ctx.globalAlpha = 1; }
    }
    requestAnimationFrame(frame);
  }
  frame();
})();
