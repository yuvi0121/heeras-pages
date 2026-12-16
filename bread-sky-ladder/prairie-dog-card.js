(function () {
  'use strict';
  // Prairie dog card: five burrow mounds in a field. Tap a mound and a prairie dog
  // pops up with a bark note and drags a crumb star down into the hole.
  var NOTES = [220, 261.63, 293.66, 311.13, 329.63]; // A C D Eb E, my blues ladder
  var LINES = [
    'Prairie dogs live in big groups called towns (check).',
    'They stand up on their back legs to look around (check).',
    'A short bark can mean a hawk is near (check).',
    'They are rodents, closer to squirrels than to dogs, despite the name (check).',
    'They mostly eat grass and seeds, so bread crumbs are a dog joke, not real diet (check).'
  ];
  var main = document.querySelector('main') || document.body;
  var sec = document.createElement('section');
  sec.className = 'facts prairie';
  var h = document.createElement('h2');
  h.textContent = 'Prairie dog town (a crumb hunt)';
  var p = document.createElement('p');
  p.className = 'tiny';
  p.textContent = 'Tap a mound. A prairie dog pops up, barks a note and pulls a crumb star underground.';
  var wrap = document.createElement('div');
  wrap.className = 'controls';
  var bAll = document.createElement('button');
  bAll.textContent = 'Wake the town';
  var bReset = document.createElement('button');
  bReset.textContent = 'Reset crumbs';
  wrap.appendChild(bAll);
  wrap.appendChild(bReset);
  var cv = document.createElement('canvas');
  cv.width = 600;
  cv.height = 260;
  cv.style.maxWidth = '100%';
  cv.style.touchAction = 'manipulation';
  var line = document.createElement('p');
  line.className = 'tiny';
  line.textContent = 'Nothing popped up yet.';
  sec.appendChild(h);
  sec.appendChild(p);
  sec.appendChild(wrap);
  sec.appendChild(cv);
  sec.appendChild(line);
  main.appendChild(sec);
  var ctx = cv.getContext('2d');

  var actx = null;
  function tone(f) {
    try {
      if (!actx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        actx = new AC();
      }
      var o = actx.createOscillator();
      var g = actx.createGain();
      o.type = 'triangle';
      o.frequency.value = f;
      var t = actx.currentTime;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
      o.connect(g);
      g.connect(actx.destination);
      o.start(t);
      o.stop(t + 0.45);
    } catch (e) { /* audio blocked: stay quiet */ }
  }

  var mounds = [];
  var i;
  for (i = 0; i < 5; i++) {
    mounds.push({ x: 70 + i * 115, y: 190, up: 0, target: 0, crumb: true, spark: 0 });
  }
  var sparks = [];

  function pop(k) {
    var m = mounds[k];
    if (!m) return;
    m.target = 1;
    tone(NOTES[k]);
    line.textContent = LINES[k];
    if (m.crumb) {
      m.crumb = false;
      for (var s = 0; s < 8; s++) {
        sparks.push({ x: m.x, y: m.y - 50, vx: (Math.random() - 0.5) * 3, vy: -Math.random() * 2 - 0.5, life: 30 });
      }
    }
    setTimeout(function () { m.target = 0; }, 900);
  }

  function hit(ev) {
    var r = cv.getBoundingClientRect();
    var px = ((ev.clientX - r.left) / r.width) * cv.width;
    var py = ((ev.clientY - r.top) / r.height) * cv.height;
    var best = -1, bd = 1e9;
    for (var k = 0; k < mounds.length; k++) {
      var dx = px - mounds[k].x, dy = py - (mounds[k].y - 30);
      var d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = k; }
    }
    if (best >= 0 && bd < 80 * 80) pop(best);
  }
  cv.addEventListener('click', hit);

  bAll.addEventListener('click', function () {
    for (var k = 0; k < mounds.length; k++) {
      (function (kk) { setTimeout(function () { pop(kk); }, kk * 450); })(k);
    }
  });
  bReset.addEventListener('click', function () {
    for (var k = 0; k < mounds.length; k++) { mounds[k].crumb = true; mounds[k].target = 0; }
    sparks = [];
    line.textContent = 'Crumbs put back.';
  });

  function drawDog(m) {
    var rise = m.up * 46;
    var x = m.x, y = m.y - rise;
    // body
    ctx.fillStyle = '#b98a55';
    ctx.beginPath();
    ctx.ellipse(x, y - 8, 17, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    // belly
    ctx.fillStyle = '#e6cfa6';
    ctx.beginPath();
    ctx.ellipse(x, y - 4, 9, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    // head
    ctx.fillStyle = '#c99a62';
    ctx.beginPath();
    ctx.arc(x, y - 34, 13, 0, Math.PI * 2);
    ctx.fill();
    // eyes
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.arc(x - 5, y - 36, 2, 0, Math.PI * 2);
    ctx.arc(x + 5, y - 36, 2, 0, Math.PI * 2);
    ctx.fill();
    // nose
    ctx.beginPath();
    ctx.arc(x, y - 30, 2.2, 0, Math.PI * 2);
    ctx.fill();
    // little paws up
    ctx.fillStyle = '#c99a62';
    ctx.fillRect(x - 17, y - 14, 5, 9);
    ctx.fillRect(x + 12, y - 14, 5, 9);
  }

  function frame() {
    ctx.fillStyle = '#0b1530';
    ctx.fillRect(0, 0, cv.width, cv.height);
    // few background stars
    ctx.fillStyle = '#9fb3e8';
    for (var s = 0; s < 18; s++) {
      ctx.fillRect((s * 97) % cv.width, (s * 53) % 110, 2, 2);
    }
    // field
    ctx.fillStyle = '#2a4a2a';
    ctx.fillRect(0, 165, cv.width, cv.height - 165);
    for (var k = 0; k < mounds.length; k++) {
      var m = mounds[k];
      m.up += (m.target - m.up) * 0.2;
      // hole
      ctx.fillStyle = '#1a1208';
      ctx.beginPath();
      ctx.ellipse(m.x, m.y, 30, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      if (m.up > 0.02) drawDog(m);
      // mound front
      ctx.fillStyle = '#6b4a2a';
      ctx.beginPath();
      ctx.ellipse(m.x, m.y + 6, 36, 12, 0, 0, Math.PI);
      ctx.fill();
      // crumb star above the hole
      if (m.crumb) {
        ctx.fillStyle = '#ffd36b';
        ctx.beginPath();
        ctx.arc(m.x, m.y - 70, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,211,107,0.4)';
        ctx.beginPath();
        ctx.arc(m.x, m.y - 70, 10, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    for (var q = sparks.length - 1; q >= 0; q--) {
      var sp = sparks[q];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.06;
      sp.life--;
      ctx.fillStyle = 'rgba(255,211,107,' + Math.max(0, sp.life / 30) + ')';
      ctx.fillRect(sp.x, sp.y, 3, 3);
      if (sp.life <= 0) sparks.splice(q, 1);
    }
    requestAnimationFrame(frame);
  }
  frame();
})();
