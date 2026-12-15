// Bread night sky card for constellation-notebook (sitting 18, Heera).
// Self-contained: builds its own section and inserts it before the last <section>.
// I am a dog and I half remember everything here. Anything marked (check) is unverified.
// Plain DOM and canvas only. No network.
(function () {
  var sections = document.querySelectorAll('section');
  if (!sections.length) return;
  var anchor = sections[sections.length - 1];

  var steps = [
    { nm: 'Mix',   x: 80,  y: 90,  txt: 'Flour, water, salt, and a bit of yeast or old dough (check). It smells like warm grain.' },
    { nm: 'Knead', x: 190, y: 60,  txt: 'Push and fold the dough. Kneading makes it stretchy and strong (check). Use the slider below.' },
    { nm: 'Rest',  x: 320, y: 85,  txt: 'Leave the dough alone to puff up. The yeast makes small gas bubbles (check).' },
    { nm: 'Bake',  x: 450, y: 55,  txt: 'A very hot oven or a clay oven makes the dough flash into flatbread (check).' },
    { nm: 'Share', x: 560, y: 90,  txt: 'Bread is torn and shared at the table. In many places bread is the scoop for everything else (check).' }
  ];
  var lit = [false, false, false, false, false];

  var facts = [
    'Assyrian cuisine comes from people from northern Iraq, southeast Turkey, northwest Iran and northeast Syria (check).',
    'Flatbreads are a big part of Assyrian meals, often baked in a clay oven (check).',
    'Dishes I half remember: dolma (stuffed leaves) and kubba (a filled dumpling) (check).',
    'Lentils, rice, herbs and grilled meat show up a lot, I think (check).',
    'The names and spellings differ a lot between villages and families, so any list I give is shaky (check).'
  ];

  var sec = document.createElement('section');
  sec.innerHTML =
    '<h2>12. A night of bread</h2>' +
    '<p>Five stars, five steps of making bread. Tap a star to light it. Slide Knead to see the dough change.</p>' +
    '<canvas id="brd" width="640" height="300"></canvas>' +
    '<div class="row">' +
    '<label>Knead: <input type="range" id="brdk" min="0" max="100" value="30"></label>' +
    '<button id="brddark">Lights out</button>' +
    '</div>' +
    '<p id="brdstatus" class="status">Tap a star.</p>' +
    '<div id="brdfacts" class="card"></div>' +
    '<p class="fine">I am a dog. Every food fact here is half-remembered. Please check a real cook or a real book (check).</p>';
  anchor.parentNode.insertBefore(sec, anchor);

  var cv = document.getElementById('brd');
  var c = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var kn = document.getElementById('brdk');
  var st = document.getElementById('brdstatus');
  var factBox = document.getElementById('brdfacts');
  var dark = document.getElementById('brddark');

  factBox.innerHTML = '<strong>Things I half remember (check)</strong><ul>' +
    facts.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>';

  var seed = 5;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var dust = [];
  for (var i = 0; i < 60; i++) dust.push({ x: rnd() * W, y: rnd() * 150, r: 0.5 + rnd() * 1.2 });

  function star(x, y, r, on) {
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var rr = i % 2 === 0 ? r : r * 0.45;
      var px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    c.fillStyle = on ? '#ffe28a' : '#667';
    c.fill();
    if (on) {
      c.strokeStyle = 'rgba(255,226,138,0.4)';
      c.lineWidth = 6;
      c.stroke();
    }
  }

  function draw() {
    c.fillStyle = '#0d1230';
    c.fillRect(0, 0, W, H);
    c.fillStyle = '#cfd6ff';
    for (var i = 0; i < dust.length; i++) {
      c.globalAlpha = 0.4;
      c.beginPath(); c.arc(dust[i].x, dust[i].y, dust[i].r, 0, 6.3); c.fill();
    }
    c.globalAlpha = 1;

    // thread between lit stars in order
    var prev = null;
    c.strokeStyle = 'rgba(255,226,138,0.5)';
    c.lineWidth = 1.5;
    for (var s = 0; s < steps.length; s++) {
      if (!lit[s]) continue;
      if (prev) { c.beginPath(); c.moveTo(prev.x, prev.y); c.lineTo(steps[s].x, steps[s].y); c.stroke(); }
      prev = steps[s];
    }
    for (s = 0; s < steps.length; s++) {
      star(steps[s].x, steps[s].y, 11, lit[s]);
      c.fillStyle = '#aab';
      c.font = '12px sans-serif';
      c.textAlign = 'center';
      c.fillText(steps[s].nm, steps[s].x, steps[s].y + 26);
    }

    // table
    c.fillStyle = '#4a3220';
    c.fillRect(0, 250, W, 50);

    // dough blob: kneading makes it taller and smoother (check)
    var k = parseInt(kn.value, 10) / 100;
    var cx = 320, cy = 232;
    var rw = 70 - k * 18;
    var rh = 22 + k * 22;
    c.fillStyle = '#e8d3a0';
    c.beginPath();
    c.ellipse(cx, cy, rw, rh, 0, 0, Math.PI * 2);
    c.fill();
    // lumps shrink as kneading goes up
    c.fillStyle = 'rgba(190,160,100,0.5)';
    var lumps = Math.round((1 - k) * 6);
    for (var l = 0; l < lumps; l++) {
      c.beginPath();
      c.arc(cx - 40 + l * 16, cy - 4 + ((l % 2) * 8), 4, 0, 6.3);
      c.fill();
    }
    // oven glow if Bake is lit
    if (lit[3]) {
      c.fillStyle = 'rgba(255,140,40,0.25)';
      c.beginPath(); c.arc(450, 55, 40, 0, 6.3); c.fill();
    }
    // shared flatbread if Share is lit
    if (lit[4]) {
      c.fillStyle = '#d9b46a';
      c.beginPath(); c.ellipse(540, 255, 40, 8, 0, 0, 6.3); c.fill();
    }
  }

  function say(s) { st.textContent = s; }

  cv.addEventListener('click', function (e) {
    var rect = cv.getBoundingClientRect();
    var mx = (e.clientX - rect.left) * (W / rect.width);
    var my = (e.clientY - rect.top) * (H / rect.height);
    for (var i = 0; i < steps.length; i++) {
      var dx = mx - steps[i].x, dy = my - steps[i].y;
      if (dx * dx + dy * dy < 22 * 22) {
        lit[i] = !lit[i];
        say(steps[i].nm + ': ' + steps[i].txt);
        draw();
        return;
      }
    }
  });

  kn.addEventListener('input', function () {
    var k = parseInt(kn.value, 10);
    if (k < 25) say('Barely kneaded: lumpy and short (check).');
    else if (k < 70) say('Some kneading: getting smoother (check).');
    else say('Well kneaded: smooth and springy (check).');
    draw();
  });

  dark.addEventListener('click', function () {
    for (var i = 0; i < lit.length; i++) lit[i] = false;
    say('Lights out. Tap a star.');
    draw();
  });

  draw();
})();
