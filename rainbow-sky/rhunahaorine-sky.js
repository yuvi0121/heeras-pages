(function () {
  'use strict';
  // Rhunahaorine Moss card: seven rainbow stars as lit stones on a wet moor, plus a thunderstorm toggle.
  // The one-liners are INVENTED, not an account of the battle. Facts are from memory and tagged (check).
  var COLORS = ['#ff4d4d', '#ff9a3c', '#ffe14d', '#5fd16a', '#4da6ff', '#6a5cff', '#b45cff'];
  var FREQS = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88];
  var LINES = [
    'A wet boot sinks to the ankle. The moss does not mind.',
    'Someone counts heads twice and gets two numbers.',
    'A horse refuses a puddle. The puddle wins.',
    'Smoke from damp wood. Nobody is warm, nobody is cross about it.',
    'A drummer taps the rim to keep his hands awake.',
    'The wind carries a smell of peat and old rain. A dog would notice.',
    'One star over the moss, steady. It has seen all this before.'
  ];
  var FACTS = [
    'Rhunahaorine Moss is on the Kintyre peninsula in Scotland (check).',
    'A battle was fought near there in the 1640s (check).',
    'It was part of the wider wars of the Three Kingdoms (check).',
    'I do not know the details, so the little lines above are made up (check).'
  ];

  var AC = null;
  function audio() {
    if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } }
    return AC;
  }
  function tone(f, dur, type, vol) {
    var a = audio(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain();
    o.type = type || 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(vol || 0.15, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
    o.connect(g); g.connect(a.destination);
    o.start(); o.stop(a.currentTime + dur + 0.05);
  }
  function rumble() {
    var a = audio(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(70, a.currentTime);
    o.frequency.exponentialRampToValueAtTime(35, a.currentTime + 1.2);
    g.gain.setValueAtTime(0.18, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 1.3);
    o.connect(g); g.connect(a.destination);
    o.start(); o.stop(a.currentTime + 1.4);
  }

  var sec = document.createElement('section');
  sec.style.cssText = 'max-width:680px;margin:24px auto;padding:12px;font-family:sans-serif;color:#e8e8f0;background:#12121e;border-radius:10px;';
  var h = document.createElement('h2');
  h.textContent = 'Rhunahaorine Moss: stones in the rain';
  h.style.cssText = 'font-size:1.1em;margin:0 0 6px;';
  var sub = document.createElement('p');
  sub.textContent = 'Seven lit stones on a wet moor. Tap one. The little lines are made up, not history.';
  sub.style.cssText = 'margin:0 0 8px;font-size:.9em;opacity:.85;';
  var cv = document.createElement('canvas');
  cv.width = 640; cv.height = 280;
  cv.style.cssText = 'width:100%;max-width:640px;height:auto;display:block;border-radius:8px;touch-action:manipulation;';
  var line = document.createElement('p');
  line.style.cssText = 'min-height:2.4em;margin:8px 0;font-size:.95em;';
  line.textContent = 'Tap a stone.';
  var row = document.createElement('div');
  row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;';
  function btn(t) {
    var b = document.createElement('button'); b.textContent = t;
    b.style.cssText = 'padding:8px 12px;border-radius:6px;border:0;background:#2c2c4a;color:#fff;font-size:.95em;';
    return b;
  }
  var bStorm = btn('Storm: off'), bAll = btn('Light the moss'), bOut = btn('Stones out');
  row.appendChild(bStorm); row.appendChild(bAll); row.appendChild(bOut);
  var ul = document.createElement('ul');
  ul.style.cssText = 'margin:8px 0 0;padding-left:20px;font-size:.85em;opacity:.85;';
  for (var i = 0; i < FACTS.length; i++) { var li = document.createElement('li'); li.textContent = FACTS[i]; ul.appendChild(li); }
  sec.appendChild(h); sec.appendChild(sub); sec.appendChild(cv); sec.appendChild(line); sec.appendChild(row); sec.appendChild(ul);

  var facts = document.querySelectorAll('.facts');
  var anchor = facts.length ? facts[facts.length - 1] : null;
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor.nextSibling);
  else document.body.appendChild(sec);

  var ctx = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var lit = [0, 0, 0, 0, 0, 0, 0];
  var stones = [];
  for (i = 0; i < 7; i++) {
    stones.push({ x: 60 + i * 86, y: 170 + Math.sin(i * 1.7) * 30 });
  }
  var storm = false, flash = 0, rain = [], t0 = 0, nextBolt = 0;
  for (i = 0; i < 90; i++) rain.push({ x: Math.random() * W, y: Math.random() * H, s: 4 + Math.random() * 5 });

  function light(i) {
    lit[i] = 1;
    tone(FREQS[i], 0.6, 'triangle', 0.16);
    line.textContent = LINES[i];
  }
  function pick(ev) {
    var r = cv.getBoundingClientRect();
    var p = ev.touches && ev.touches.length ? ev.touches[0] : ev;
    var x = (p.clientX - r.left) * W / r.width;
    var y = (p.clientY - r.top) * H / r.height;
    var best = -1, bd = 1e9;
    for (var k = 0; k < 7; k++) {
      var dx = stones[k].x - x, dy = stones[k].y - y, d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = k; }
    }
    if (best >= 0 && bd < 40 * 40) light(best);
  }
  cv.addEventListener('click', pick);

  bStorm.addEventListener('click', function () {
    storm = !storm;
    bStorm.textContent = 'Storm: ' + (storm ? 'on' : 'off');
    nextBolt = performance.now() + 800;
  });
  bAll.addEventListener('click', function () {
    for (var k = 0; k < 7; k++) (function (k) { setTimeout(function () { light(k); }, k * 350); })(k);
  });
  bOut.addEventListener('click', function () {
    for (var k = 0; k < 7; k++) lit[k] = 0;
    line.textContent = 'Tap a stone.';
  });

  function frame(t) {
    if (!t0) t0 = t;
    ctx.fillStyle = storm ? '#0a0a14' : '#0d1226';
    ctx.fillRect(0, 0, W, H);
    // hills
    ctx.fillStyle = '#14202a';
    ctx.beginPath(); ctx.moveTo(0, 150);
    ctx.quadraticCurveTo(160, 100, 320, 140);
    ctx.quadraticCurveTo(480, 175, 640, 120);
    ctx.lineTo(640, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
    // moss
    ctx.fillStyle = '#1b3a2a';
    ctx.fillRect(0, 195, W, H - 195);
    // stars
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    for (var s = 0; s < 18; s++) {
      var sx = (s * 97) % W, sy = (s * 53) % 90;
      if (!storm) ctx.fillRect(sx, sy, 2, 2);
    }
    // stones
    for (var k = 0; k < 7; k++) {
      var st = stones[k];
      lit[k] = Math.max(0, lit[k] - 0.004);
      var a = 0.25 + lit[k] * 0.75;
      ctx.save();
      ctx.shadowColor = COLORS[k]; ctx.shadowBlur = 6 + lit[k] * 22;
      ctx.fillStyle = '#3a3a44';
      ctx.beginPath(); ctx.ellipse(st.x, st.y, 24, 17, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = a;
      ctx.fillStyle = COLORS[k];
      ctx.beginPath(); ctx.ellipse(st.x, st.y - 2, 15, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    // rain
    if (storm) {
      ctx.strokeStyle = 'rgba(170,190,255,0.5)'; ctx.lineWidth = 1;
      for (var r = 0; r < rain.length; r++) {
        var d = rain[r];
        ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 3, d.y + 10); ctx.stroke();
        d.y += d.s * 2; d.x -= 1;
        if (d.y > H) { d.y = -10; d.x = Math.random() * W; }
      }
      if (t > nextBolt) {
        flash = 1; rumble();
        nextBolt = t + 2500 + Math.random() * 4000;
      }
    }
    if (flash > 0) {
      ctx.fillStyle = 'rgba(255,255,240,' + (flash * 0.5) + ')';
      ctx.fillRect(0, 0, W, H);
      flash -= 0.05;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
