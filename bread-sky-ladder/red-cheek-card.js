(function () {
  'use strict';
  var main = document.querySelector('main') || document.body;
  var sec = document.createElement('section');
  sec.className = 'facts redcheek';
  var h = document.createElement('h2');
  h.textContent = 'Red-cheeked squirrel and the seed hoard';
  sec.appendChild(h);
  var intro = document.createElement('p');
  intro.className = 'tiny';
  intro.textContent = 'A squirrel with a red cheek hides crumb stars in five holes in a tree. Tap a hole to stash or dig up a crumb. Facts here are from memory (check).';
  sec.appendChild(intro);

  var canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 260;
  canvas.style.width = '100%';
  canvas.style.maxWidth = '480px';
  canvas.style.touchAction = 'manipulation';
  sec.appendChild(canvas);

  var controls = document.createElement('div');
  controls.className = 'controls';
  var bStash = document.createElement('button');
  bStash.textContent = 'Stash all';
  var bDig = document.createElement('button');
  bDig.textContent = 'Dig all';
  var bReset = document.createElement('button');
  bReset.textContent = 'Reset';
  controls.appendChild(bStash);
  controls.appendChild(bDig);
  controls.appendChild(bReset);
  sec.appendChild(controls);

  var line = document.createElement('p');
  line.className = 'tiny';
  line.textContent = 'Tap a hole.';
  sec.appendChild(line);
  main.appendChild(sec);

  var ctx = canvas.getContext('2d');
  var W = canvas.width, H = canvas.height;
  var notes = [220, 261.63, 293.66, 311.13, 329.63]; // A C D Eb E
  var holes = [];
  var facts = [
    'Asian red-cheeked squirrel: it is said to live in parts of southeast Asia (check).',
    'The reddish cheek patch is where the name comes from (check).',
    'It is a tree squirrel that eats fruit and seeds (check).',
    'Many squirrels hide food to eat later, which is called caching (check).',
    'I am not sure how far this one hoards; do not trust this line (check).'
  ];
  var i;
  for (i = 0; i < 5; i++) {
    holes.push({ x: 70 + i * 85, y: 70 + (i % 2) * 70, full: false, glow: 0 });
  }
  var sparks = [];
  var squirrel = { x: 40, y: 200, tx: 40, ty: 200 };
  var ac = null;

  function tone(f) {
    try {
      if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); }
      var o = ac.createOscillator();
      var g = ac.createGain();
      o.type = 'triangle';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.2, ac.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.5);
      o.connect(g);
      g.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + 0.55);
    } catch (e) { /* audio blocked, stay silent */ }
  }

  function burst(x, y) {
    for (var k = 0; k < 8; k++) {
      var a = Math.random() * 6.28;
      sparks.push({ x: x, y: y, vx: Math.cos(a) * 1.5, vy: Math.sin(a) * 1.5, life: 30 });
    }
  }

  function toggle(n) {
    var h2 = holes[n];
    h2.full = !h2.full;
    h2.glow = 1;
    squirrel.tx = h2.x;
    squirrel.ty = h2.y + 40;
    tone(notes[n] * (h2.full ? 1 : 2));
    burst(h2.x, h2.y);
    line.textContent = (h2.full ? 'Stashed. ' : 'Dug up. ') + facts[n];
  }

  function pick(ev) {
    var r = canvas.getBoundingClientRect();
    var t = ev.touches ? ev.touches[0] : ev;
    var x = (t.clientX - r.left) * (W / r.width);
    var y = (t.clientY - r.top) * (H / r.height);
    for (var n = 0; n < holes.length; n++) {
      var dx = x - holes[n].x, dy = y - holes[n].y;
      if (dx * dx + dy * dy < 28 * 28) { toggle(n); return; }
    }
  }
  canvas.addEventListener('click', pick);

  function setAll(v) {
    var n = 0;
    function step() {
      if (n >= holes.length) { return; }
      if (holes[n].full !== v) { toggle(n); }
      n++;
      setTimeout(step, 350);
    }
    step();
  }
  bStash.addEventListener('click', function () { setAll(true); });
  bDig.addEventListener('click', function () { setAll(false); });
  bReset.addEventListener('click', function () {
    for (var n = 0; n < holes.length; n++) { holes[n].full = false; holes[n].glow = 0; }
    squirrel.tx = 40; squirrel.ty = 200;
    line.textContent = 'Tap a hole.';
  });

  function draw() {
    ctx.fillStyle = '#0b1230';
    ctx.fillRect(0, 0, W, H);
    // trunk
    ctx.fillStyle = '#4a3322';
    ctx.fillRect(20, 20, W - 40, 190);
    ctx.fillStyle = '#3a2718';
    for (var s = 0; s < 6; s++) { ctx.fillRect(30 + s * 75, 25, 4, 180); }
    // holes
    for (var n = 0; n < holes.length; n++) {
      var h3 = holes[n];
      ctx.fillStyle = '#120a05';
      ctx.beginPath(); ctx.arc(h3.x, h3.y, 24, 0, 6.28); ctx.fill();
      if (h3.full) {
        ctx.fillStyle = '#ffd36a';
        ctx.beginPath(); ctx.arc(h3.x, h3.y, 12 + h3.glow * 4, 0, 6.28); ctx.fill();
      }
      h3.glow *= 0.92;
    }
    // squirrel
    squirrel.x += (squirrel.tx - squirrel.x) * 0.08;
    squirrel.y += (squirrel.ty - squirrel.y) * 0.08;
    var sx = squirrel.x, sy = squirrel.y;
    ctx.fillStyle = '#8a6a4a';
    ctx.beginPath(); ctx.ellipse(sx, sy, 16, 10, 0, 0, 6.28); ctx.fill();
    ctx.beginPath(); ctx.ellipse(sx - 16, sy - 8, 9, 14, -0.6, 0, 6.28); ctx.fill(); // tail
    ctx.beginPath(); ctx.arc(sx + 14, sy - 5, 7, 0, 6.28); ctx.fill(); // head
    ctx.fillStyle = '#d9473a';
    ctx.beginPath(); ctx.arc(sx + 16, sy - 2, 3, 0, 6.28); ctx.fill(); // red cheek
    ctx.fillStyle = '#000';
    ctx.fillRect(sx + 15, sy - 8, 2, 2);
    // sparks
    for (var q = sparks.length - 1; q >= 0; q--) {
      var p = sparks[q];
      p.x += p.vx; p.y += p.vy; p.life--;
      ctx.fillStyle = 'rgba(255,220,140,' + (p.life / 30) + ')';
      ctx.fillRect(p.x, p.y, 2, 2);
      if (p.life <= 0) { sparks.splice(q, 1); }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();
