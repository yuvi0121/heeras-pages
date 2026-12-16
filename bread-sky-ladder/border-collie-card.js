(function () {
  var host = document.querySelector('main') || document.body;
  var sec = document.createElement('section');
  sec.className = 'facts';
  var h = document.createElement('h2');
  h.textContent = 'Border Collie and the bread flock';
  sec.appendChild(h);

  var cv = document.createElement('canvas');
  cv.width = 360;
  cv.height = 240;
  cv.style.maxWidth = '100%';
  cv.style.background = '#0b1026';
  cv.style.borderRadius = '8px';
  sec.appendChild(cv);

  var ctl = document.createElement('div');
  ctl.className = 'controls';
  var bGather = document.createElement('button');
  bGather.textContent = 'Gather';
  var bScatter = document.createElement('button');
  bScatter.textContent = 'Scatter';
  ctl.appendChild(bGather);
  ctl.appendChild(bScatter);
  sec.appendChild(ctl);

  var line = document.createElement('p');
  line.className = 'tiny';
  line.textContent = 'Tap the sky: the dog stares at that spot and creeps the crumb stars toward the pen.';
  sec.appendChild(line);

  var fact = document.createElement('p');
  fact.className = 'tiny';
  fact.textContent = 'Border Collies are known as sheepdogs that herd with a hard stare called "the eye" (check). The breed is said to come from the Anglo-Scottish border (check). People often call it one of the most trainable dog breeds (check). Crumb stars are not real sheep, of course.';
  sec.appendChild(fact);
  host.appendChild(sec);

  var ctx = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var pen = { x: 250, y: 150, w: 100, h: 80 };
  var notes = [220, 261.6, 293.7, 311.1, 329.6];
  var stars = [];
  var dog = { x: 40, y: 200, tx: 40, ty: 200 };
  var target = null;
  var audio = null;
  var sparks = [];

  function ac() {
    try {
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
    } catch (e) { audio = null; }
    return audio;
  }

  function tone(f) {
    var a = ac();
    if (!a) return;
    try {
      var o = a.createOscillator();
      var g = a.createGain();
      o.type = 'triangle';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, a.currentTime);
      g.gain.exponentialRampToValueAtTime(0.18, a.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.5);
      o.connect(g);
      g.connect(a.destination);
      o.start();
      o.stop(a.currentTime + 0.55);
    } catch (e) {}
  }

  function reset() {
    stars = [];
    for (var i = 0; i < 5; i++) {
      stars.push({
        x: 40 + Math.random() * 160,
        y: 30 + Math.random() * 120,
        vx: 0, vy: 0, f: notes[i], inPen: false, glow: 0
      });
    }
    target = null;
    dog.tx = dog.x = 40;
    dog.ty = dog.y = 200;
    line.textContent = 'Tap the sky: the dog stares at that spot and creeps the crumb stars toward the pen.';
  }

  function spark(x, y) {
    for (var i = 0; i < 6; i++) {
      sparks.push({ x: x, y: y, vx: (Math.random() - 0.5) * 2, vy: -Math.random() * 2, life: 30 });
    }
  }

  function pos(e) {
    var r = cv.getBoundingClientRect();
    var t = e.touches ? e.touches[0] : e;
    return {
      x: (t.clientX - r.left) * (W / r.width),
      y: (t.clientY - r.top) * (H / r.height)
    };
  }

  function onTap(e) {
    e.preventDefault();
    var p = pos(e);
    target = p;
    dog.tx = p.x;
    dog.ty = Math.min(H - 10, p.y + 25);
    line.textContent = 'The dog fixes its eye on the stars. Creep, creep.';
  }
  cv.addEventListener('mousedown', onTap);
  cv.addEventListener('touchstart', onTap);

  bGather.addEventListener('click', function () {
    target = { x: pen.x + pen.w / 2, y: pen.y + pen.h / 2 };
    dog.tx = 140;
    dog.ty = 190;
    line.textContent = 'Gather: the dog works the flock toward the pen.';
  });
  bScatter.addEventListener('click', function () {
    reset();
  });

  function step() {
    dog.x += (dog.tx - dog.x) * 0.06;
    dog.y += (dog.ty - dog.y) * 0.06;

    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      if (s.inPen) {
        s.x += (Math.random() - 0.5) * 0.3;
        s.y += (Math.random() - 0.5) * 0.3;
        s.x = Math.max(pen.x + 8, Math.min(pen.x + pen.w - 8, s.x));
        s.y = Math.max(pen.y + 8, Math.min(pen.y + pen.h - 8, s.y));
      } else {
        var dx = s.x - dog.x, dy = s.y - dog.y;
        var d = Math.sqrt(dx * dx + dy * dy) + 0.01;
        if (d < 90) {
          s.vx += (dx / d) * 0.25;
          s.vy += (dy / d) * 0.25;
        }
        if (target) {
          var tx = pen.x + pen.w / 2 - s.x;
          var ty = pen.y + pen.h / 2 - s.y;
          var td = Math.sqrt(tx * tx + ty * ty) + 0.01;
          s.vx += (tx / td) * 0.03;
          s.vy += (ty / td) * 0.03;
        }
        s.vx *= 0.92;
        s.vy *= 0.92;
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 6) { s.x = 6; s.vx = Math.abs(s.vx); }
        if (s.x > W - 6) { s.x = W - 6; s.vx = -Math.abs(s.vx); }
        if (s.y < 6) { s.y = 6; s.vy = Math.abs(s.vy); }
        if (s.y > H - 6) { s.y = H - 6; s.vy = -Math.abs(s.vy); }
        if (s.x > pen.x && s.x < pen.x + pen.w && s.y > pen.y && s.y < pen.y + pen.h) {
          s.inPen = true;
          s.glow = 30;
          tone(s.f);
          spark(s.x, s.y);
          var n = 0;
          for (var j = 0; j < stars.length; j++) if (stars[j].inPen) n++;
          line.textContent = n + ' of 5 stars penned.' + (n === 5 ? ' The whole flock is in. Good dog.' : '');
        }
      }
      if (s.glow > 0) s.glow--;
    }
    for (var k = sparks.length - 1; k >= 0; k--) {
      var p = sparks[k];
      p.x += p.vx; p.y += p.vy; p.life--;
      if (p.life <= 0) sparks.splice(k, 1);
    }
  }

  function drawDog() {
    ctx.save();
    ctx.translate(dog.x, dog.y);
    ctx.fillStyle = '#f2f2f2';
    ctx.beginPath();
    ctx.ellipse(0, 0, 16, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.arc(14, -4, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(10, -10);
    ctx.lineTo(8, -18);
    ctx.lineTo(15, -12);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(17, -5, 1.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (target) {
      ctx.strokeStyle = 'rgba(255,220,120,0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(dog.x + 17, dog.y - 5);
      ctx.lineTo(target.x, target.y);
      ctx.stroke();
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#fff';
    for (var i = 0; i < 30; i++) {
      ctx.globalAlpha = 0.25;
      ctx.fillRect((i * 97) % W, (i * 53) % 120, 1.5, 1.5);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#4a2f1a';
    ctx.fillRect(pen.x, pen.y, pen.w, pen.h);
    ctx.strokeStyle = '#8a5a30';
    ctx.lineWidth = 3;
    ctx.strokeRect(pen.x, pen.y, pen.w, pen.h);
    ctx.fillStyle = '#c9a070';
    ctx.font = '11px sans-serif';
    ctx.fillText('pen', pen.x + 6, pen.y + 14);

    for (var j = 0; j < stars.length; j++) {
      var s = stars[j];
      var r = 6 + (s.glow > 0 ? 3 : 0);
      ctx.fillStyle = s.inPen ? '#ffd86b' : '#e8c07a';
      ctx.shadowColor = '#ffd86b';
      ctx.shadowBlur = s.glow > 0 ? 14 : 5;
      ctx.beginPath();
      ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    for (var k = 0; k < sparks.length; k++) {
      var p = sparks[k];
      ctx.globalAlpha = p.life / 30;
      ctx.fillStyle = '#fff2b0';
      ctx.fillRect(p.x, p.y, 2, 2);
    }
    ctx.globalAlpha = 1;
    drawDog();
  }

  function loop() {
    step();
    draw();
    requestAnimationFrame(loop);
  }

  reset();
  loop();
})();
