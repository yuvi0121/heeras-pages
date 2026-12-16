// striped-squirrel-card.js: self-contained card for bread-sky-ladder.
// Asiatic striped squirrel (check): a squirrel with stripes down its back runs a branch and
// finds crumb stars hidden in the grass below. Tap a crumb to send the squirrel; tones play.
// Appends its own section to <main>. No network, no external files.
(function () {
  var host = document.querySelector('main') || document.body;
  var sec = document.createElement('section');
  sec.className = 'facts';
  sec.style.margin = '1em 0';
  var h = document.createElement('h2');
  h.textContent = 'Striped squirrel and the crumb trail';
  sec.appendChild(h);

  var cv = document.createElement('canvas');
  cv.width = 480; cv.height = 240;
  cv.style.width = '100%'; cv.style.maxWidth = '480px';
  cv.style.background = '#0b1230'; cv.style.borderRadius = '8px';
  cv.style.touchAction = 'manipulation';
  sec.appendChild(cv);

  var ctl = document.createElement('div');
  ctl.className = 'controls';
  var bRun = document.createElement('button'); bRun.textContent = 'Run the branch';
  var bSt = document.createElement('button'); bSt.textContent = 'Reset crumbs';
  ctl.appendChild(bRun); ctl.appendChild(bSt);
  sec.appendChild(ctl);

  var line = document.createElement('p');
  line.textContent = 'Tap a crumb star: the squirrel runs to it.';
  sec.appendChild(line);

  var tiny = document.createElement('p');
  tiny.className = 'tiny';
  tiny.textContent = 'Facts (all check): Asiatic striped squirrels live in parts of Asia (check). They have light stripes down the back (check). They eat seeds, fruit and bits of bread, I think (check). The crumb ladder notes are my own blues ladder, not squirrel science.';
  sec.appendChild(tiny);
  host.appendChild(sec);

  var ctx = cv.getContext('2d');
  var notes = [220, 261.63, 293.66, 311.13, 329.63];
  var names = ['A', 'C', 'D', 'Eb', 'E'];
  var texts = [
    'A crumb: a plain tone, like a fallen heel of bread (check).',
    'C crumb: a warm note; the squirrel sniffs it twice.',
    'D crumb: lightly toasted, I imagine (check).',
    'Eb crumb: the blue note. The squirrel pauses, tail up.',
    'E crumb: the last crust. Everything glows for a moment.'
  ];
  var crumbs = [];
  for (var i = 0; i < 5; i++) {
    crumbs.push({ x: 60 + i * 90, y: 190, got: false, glow: 0 });
  }
  var sq = { x: 20, y: 90, tx: 20, ty: 90, hop: 0, face: 1 };
  var sparks = [];
  var queue = [];
  var ac = null;

  function tone(f) {
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator();
      var g = ac.createGain();
      o.type = 'triangle';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.18, ac.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.5);
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + 0.55);
    } catch (e) { /* audio blocked: ignore */ }
  }

  function sendTo(i) {
    var c = crumbs[i];
    if (c.got) return;
    sq.tx = c.x; sq.ty = 100;
    sq.target = i;
  }

  function eat(i) {
    var c = crumbs[i];
    c.got = true; c.glow = 1;
    tone(notes[i]);
    line.textContent = texts[i];
    for (var k = 0; k < 10; k++) {
      var a = Math.random() * 6.28;
      sparks.push({ x: c.x, y: c.y, vx: Math.cos(a) * 1.5, vy: Math.sin(a) * 1.5 - 1, life: 30 });
    }
  }

  function nextQueued() {
    if (queue.length) { sendTo(queue.shift()); }
  }

  function pos(ev) {
    var r = cv.getBoundingClientRect();
    var t = ev.touches && ev.touches[0] ? ev.touches[0] : ev;
    return { x: (t.clientX - r.left) * cv.width / r.width, y: (t.clientY - r.top) * cv.height / r.height };
  }

  cv.addEventListener('click', function (ev) {
    var p = pos(ev);
    for (var i = 0; i < crumbs.length; i++) {
      var dx = p.x - crumbs[i].x, dy = p.y - crumbs[i].y;
      if (dx * dx + dy * dy < 28 * 28 && !crumbs[i].got) {
        queue = [];
        sendTo(i);
        return;
      }
    }
  });

  bRun.addEventListener('click', function () {
    queue = [];
    for (var i = 0; i < crumbs.length; i++) if (!crumbs[i].got) queue.push(i);
    nextQueued();
  });
  bSt.addEventListener('click', function () {
    for (var i = 0; i < crumbs.length; i++) { crumbs[i].got = false; crumbs[i].glow = 0; }
    queue = []; sq.target = undefined;
    sq.x = 20; sq.y = 90; sq.tx = 20; sq.ty = 90;
    line.textContent = 'Crumbs are back. Tap one.';
  });

  function star(x, y, r, fill) {
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var rr = i % 2 ? r * 0.45 : r;
      var a = -Math.PI / 2 + i * Math.PI / 5;
      ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function drawSquirrel() {
    var x = sq.x, y = sq.y - Math.abs(Math.sin(sq.hop)) * 8;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sq.face, 1);
    // tail
    ctx.fillStyle = '#a87b4f';
    ctx.beginPath(); ctx.ellipse(-16, -8, 14, 7, -0.7, 0, 6.28); ctx.fill();
    // body
    ctx.fillStyle = '#8a6a45';
    ctx.beginPath(); ctx.ellipse(0, 0, 15, 9, 0, 0, 6.28); ctx.fill();
    // stripes
    ctx.strokeStyle = '#f2e3c2'; ctx.lineWidth = 2;
    for (var s = -1; s <= 1; s++) {
      ctx.beginPath(); ctx.moveTo(-10, s * 3); ctx.lineTo(10, s * 3); ctx.stroke();
    }
    // head
    ctx.fillStyle = '#8a6a45';
    ctx.beginPath(); ctx.arc(15, -4, 7, 0, 6.28); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(18, -6, 1.6, 0, 6.28); ctx.fill();
    ctx.restore();
  }

  function frame() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    // night sky dots
    ctx.fillStyle = '#9fb3ff';
    for (var s = 0; s < 18; s++) {
      ctx.fillRect((s * 97) % 480, (s * 53) % 70, 1.5, 1.5);
    }
    // branch
    ctx.strokeStyle = '#5a3e26'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(0, 112); ctx.lineTo(480, 112); ctx.stroke();
    // grass
    ctx.fillStyle = '#12301f';
    ctx.fillRect(0, 205, 480, 35);
    // crumbs
    for (var i = 0; i < crumbs.length; i++) {
      var c = crumbs[i];
      if (c.glow > 0) c.glow -= 0.01;
      if (!c.got) {
        star(c.x, c.y, 14, '#f5d27a');
        ctx.fillStyle = '#0b1230'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(names[i], c.x, c.y + 3);
      } else {
        star(c.x, c.y, 8, 'rgba(255,230,160,' + Math.max(0.2, c.glow) + ')');
      }
    }
    // squirrel movement
    var dx = sq.tx - sq.x;
    var dy = sq.ty - sq.y;
    var d = Math.sqrt(dx * dx + dy * dy);
    if (d > 2) {
      sq.x += dx / d * 3; sq.y += dy / d * 3;
      sq.hop += 0.4;
      if (Math.abs(dx) > 1) sq.face = dx > 0 ? 1 : -1;
    } else if (sq.target !== undefined) {
      var t = sq.target; sq.target = undefined;
      eat(t);
      setTimeout(nextQueued, 500);
    }
    drawSquirrel();
    // sparks
    for (var j = sparks.length - 1; j >= 0; j--) {
      var p = sparks[j];
      p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.life--;
      ctx.fillStyle = 'rgba(255,220,120,' + (p.life / 30) + ')';
      ctx.fillRect(p.x, p.y, 2, 2);
      if (p.life <= 0) sparks.splice(j, 1);
    }
    requestAnimationFrame(frame);
  }
  frame();
})();
