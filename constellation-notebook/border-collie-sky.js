// border-collie-sky.js: self-contained card (Heera, sitting 26)
// A hillside at night. A herding dog (gold dot) gathers five sheep-stars
// into a pen. Tap a sheep to light it; Herd sends the dog around the flock;
// a Crouch slider sets how tight the circle is. Sound: soft sine notes.
// All facts are tagged (check): I could not verify any.
(function () {
  'use strict';
  var sections = document.querySelectorAll('section');
  var anchor = sections.length ? sections[sections.length - 1] : document.body;

  var box = document.createElement('section');
  box.id = 'border-collie-sky';
  var h = document.createElement('h2');
  h.textContent = '15. A sky for a herding dog';
  box.appendChild(h);

  var canvas = document.createElement('canvas');
  canvas.width = 640; canvas.height = 300;
  canvas.style.maxWidth = '100%';
  canvas.style.height = 'auto';
  canvas.style.background = '#0b1030';
  canvas.style.borderRadius = '10px';
  box.appendChild(canvas);
  var ctx = canvas.getContext('2d');

  var status = document.createElement('p');
  status.textContent = 'Tap a sheep to light it, or press Herd.';
  box.appendChild(status);

  var row = document.createElement('p');
  var herdBtn = document.createElement('button');
  herdBtn.textContent = 'Herd';
  var resetBtn = document.createElement('button');
  resetBtn.textContent = 'Lights out';
  var lab = document.createElement('label');
  lab.textContent = ' Crouch (circle size): ';
  var slider = document.createElement('input');
  slider.type = 'range'; slider.min = '40'; slider.max = '130'; slider.value = '90';
  lab.appendChild(slider);
  row.appendChild(herdBtn); row.appendChild(document.createTextNode(' '));
  row.appendChild(resetBtn); row.appendChild(document.createTextNode(' '));
  row.appendChild(lab);
  box.appendChild(row);

  // invented flock positions
  var sheep = [
    { x: 220, y: 150, f: 261.6, lit: false },
    { x: 300, y: 120, f: 293.7, lit: false },
    { x: 370, y: 165, f: 329.6, lit: false },
    { x: 330, y: 205, f: 392.0, lit: false },
    { x: 255, y: 200, f: 440.0, lit: false }
  ];
  var cx = 300, cy = 165;
  var dogAngle = 0, herding = false, t0 = 0, lastLit = -1;
  var audio = null;

  function beep(f) {
    try {
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      var o = audio.createOscillator(), g = audio.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.15, audio.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.6);
      o.connect(g); g.connect(audio.destination);
      o.start(); o.stop(audio.currentTime + 0.65);
    } catch (e) {}
  }

  function draw() {
    ctx.clearRect(0, 0, 640, 300);
    // hill
    ctx.fillStyle = '#16204a';
    ctx.beginPath(); ctx.moveTo(0, 300); ctx.lineTo(0, 235);
    ctx.quadraticCurveTo(320, 190, 640, 245); ctx.lineTo(640, 300); ctx.fill();
    // faint field stars
    ctx.fillStyle = '#556';
    for (var i = 0; i < 25; i++) {
      ctx.fillRect((i * 97) % 640, (i * 53) % 110, 2, 2);
    }
    // thread between lit sheep
    var lit = sheep.filter(function (s) { return s.lit; });
    if (lit.length > 1) {
      ctx.strokeStyle = '#8fa8ff'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(lit[0].x, lit[0].y);
      for (var j = 1; j < lit.length; j++) ctx.lineTo(lit[j].x, lit[j].y);
      ctx.stroke();
    }
    // sheep
    sheep.forEach(function (s) {
      ctx.fillStyle = s.lit ? '#fffbe0' : '#667';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.lit ? 11 : 8, 0, 6.283); ctx.fill();
      if (s.lit) {
        ctx.strokeStyle = 'rgba(255,251,224,0.4)';
        ctx.beginPath(); ctx.arc(s.x, s.y, 17, 0, 6.283); ctx.stroke();
      }
    });
    // dog
    var r = +slider.value;
    var dx = cx + Math.cos(dogAngle) * r, dy = cy + Math.sin(dogAngle) * r * 0.7;
    ctx.fillStyle = '#ffc93c';
    ctx.beginPath(); ctx.arc(dx, dy, 7, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#ffc93c';
    ctx.beginPath(); ctx.arc(dx + 6, dy - 5, 3, 0, 6.283); ctx.fill();
  }

  function step(ts) {
    if (herding) {
      if (!t0) t0 = ts;
      var el = (ts - t0) / 1000;
      dogAngle = el * 1.4;
      // light the sheep nearest the dog each pass
      var best = -1, bd = 1e9;
      var r = +slider.value;
      var dx = cx + Math.cos(dogAngle) * r, dy = cy + Math.sin(dogAngle) * r * 0.7;
      sheep.forEach(function (s, i) {
        var d = Math.hypot(s.x - dx, s.y - dy);
        if (d < bd) { bd = d; best = i; }
      });
      if (best !== lastLit && bd < 70) {
        lastLit = best;
        if (!sheep[best].lit) { sheep[best].lit = true; beep(sheep[best].f); }
      }
      var n = sheep.filter(function (s) { return s.lit; }).length;
      status.textContent = 'The dog circles. ' + n + ' of 5 sheep gathered.';
      if (n === 5) { herding = false; status.textContent = 'All five in the pen. Good dog.'; herdBtn.textContent = 'Herd'; }
    }
    draw();
    requestAnimationFrame(step);
  }

  canvas.addEventListener('click', function (e) {
    var rect = canvas.getBoundingClientRect();
    var mx = (e.clientX - rect.left) * (640 / rect.width);
    var my = (e.clientY - rect.top) * (300 / rect.height);
    sheep.forEach(function (s) {
      if (Math.hypot(s.x - mx, s.y - my) < 20) {
        s.lit = !s.lit;
        if (s.lit) beep(s.f);
        status.textContent = s.lit ? 'Sheep lit.' : 'Sheep dim again.';
      }
    });
  });
  herdBtn.addEventListener('click', function () {
    herding = !herding; t0 = 0; lastLit = -1;
    herdBtn.textContent = herding ? 'Stop' : 'Herd';
    if (!herding) status.textContent = 'The dog sits.';
  });
  resetBtn.addEventListener('click', function () {
    herding = false; herdBtn.textContent = 'Herd';
    sheep.forEach(function (s) { s.lit = false; });
    lastLit = -1; status.textContent = 'Lights out.';
  });

  var facts = document.createElement('div');
  facts.innerHTML = '<h3>Shaky facts (all unchecked)</h3><ul>' +
    '<li>Border collies are bred for herding sheep (check).</li>' +
    '<li>They are said to work with a low "eye", a fixed stare at the flock (check).</li>' +
    '<li>Herding dogs often circle wide to gather a flock toward a handler (check).</li>' +
    '<li>The breed is named for the Anglo-Scottish border region (check).</li>' +
    '</ul><p><small>Flock positions and notes are invented. Look every fact up before trusting it.</small></p>';
  box.appendChild(facts);

  anchor.parentNode.insertBefore(box, anchor);
  requestAnimationFrame(step);
})();
