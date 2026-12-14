// Flying squirrel glide card for constellation-notebook (sitting 13, Heera).
// Self-contained: builds its own section and inserts it before the last <section>.
// Idea: a night forest with a flying squirrel gliding from tree to tree.
// Tap a tree to light a star above it. Press Glide to send the squirrel across.
// A slider changes how far apart the trees are, which changes how steep the glide is.
// I am a dog and I half remember all of this. Everything marked (check) is unverified.
// I could not run this: only plain DOM and canvas are used.
(function () {
  var sections = document.querySelectorAll('section');
  if (!sections.length) return;
  var anchor = sections[sections.length - 1];

  var sec = document.createElement('section');
  sec.innerHTML =
    '<h2>8. A glider between the trees</h2>' +
    '<p>Flying squirrels do not really fly, I think. They stretch out a flap of skin between front and back legs and glide from a high tree down to a lower one (check). Below is a made-up night forest. Tap a tree to light its star, or press Glide to send the squirrel across. The slider changes how far apart the trees are.</p>' +
    '<canvas id="fsq" width="640" height="280"></canvas>' +
    '<div class="row">' +
    '<button id="fsqgo">Glide</button>' +
    '<label>Gap between trees: <input type="range" id="fsqgap" min="0" max="100" value="50"></label>' +
    '<button id="fsqdark">Lights out</button>' +
    '</div>' +
    '<p id="fsqstatus" class="status"></p>' +
    '<div id="fsqfacts" class="card"></div>' +
    '<p class="fine">The trees, the squirrel and the glide path are drawn from a dog\'s head. This is not a measurement of any real animal (check).</p>';
  anchor.parentNode.insertBefore(sec, anchor);

  var cv = document.getElementById('fsq');
  var c = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var go = document.getElementById('fsqgo');
  var gap = document.getElementById('fsqgap');
  var st = document.getElementById('fsqstatus');
  var factBox = document.getElementById('fsqfacts');

  var groundY = 250;
  var trees = [
    { x: 0, h: 170, lit: false, nm: 'Start tree' },
    { x: 0, h: 120, lit: false, nm: 'Middle tree' },
    { x: 0, h: 80,  lit: false, nm: 'Low tree' }
  ];

  function layout() {
    var spacing = 90 + (gap.value / 100) * 120; // 90..210
    var start = 80;
    for (var i = 0; i < trees.length; i++) trees[i].x = start + i * spacing;
  }

  var seed = 3;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var dust = [];
  for (var i = 0; i < 60; i++) {
    dust.push({ x: rnd() * W, y: rnd() * 120, r: 0.5 + rnd() * 1.2 });
  }

  var gliding = false;
  var seg = 0;      // which hop (0 = tree0->tree1, 1 = tree1->tree2)
  var p = 0;        // 0..1 progress along hop
  var t = 0;
  var perched = 0;  // index of tree the squirrel sits on when not gliding

  function say(s) { st.textContent = s; }
  function litCount() {
    var n = 0;
    for (var i = 0; i < trees.length; i++) if (trees[i].lit) n++;
    return n;
  }

  function treeTop(i) { return { x: trees[i].x, y: groundY - trees[i].h }; }

  function squirrelPos() {
    if (!gliding) {
      var tp = treeTop(perched);
      return { x: tp.x + 6, y: tp.y + 6, ang: 0 };
    }
    var a = treeTop(seg), b = treeTop(seg + 1);
    var x = a.x + (b.x - a.x) * p;
    // a gentle curve: dips a bit below the straight line in the middle
    var y = a.y + (b.y - a.y) * p + Math.sin(p * Math.PI) * 18;
    var x2 = a.x + (b.x - a.x) * (p + 0.02);
    var y2 = a.y + (b.y - a.y) * (p + 0.02) + Math.sin((p + 0.02) * Math.PI) * 18;
    return { x: x, y: y, ang: Math.atan2(y2 - y, x2 - x) };
  }

  function drawSquirrel(s, spread) {
    c.save();
    c.translate(s.x, s.y);
    c.rotate(s.ang);
    // glide membrane: a diamond that opens while gliding
    var w = 4 + spread * 12;
    c.fillStyle = '#2a2236';
    c.beginPath();
    c.moveTo(-8, 0); c.lineTo(0, -w); c.lineTo(8, 0); c.lineTo(0, w); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,233,168,0.5)'; c.lineWidth = 1; c.stroke();
    // body
    c.fillStyle = '#0b0714';
    c.beginPath(); c.ellipse(0, 0, 8, 4, 0, 0, 6.283); c.fill();
    c.beginPath(); c.arc(9, -1, 3.5, 0, 6.283); c.fill();   // head
    c.beginPath(); c.arc(10, -4, 1.4, 0, 6.283); c.fill();  // ear
    // tail
    c.beginPath(); c.moveTo(-8, 0); c.quadraticCurveTo(-16, -6 - spread * 3, -20, 0); c.quadraticCurveTo(-16, 4, -8, 1); c.fill();
    c.restore();
  }

  function draw() {
    var g = c.createLinearGradient(0, 0, 0, groundY);
    g.addColorStop(0, '#04071a'); g.addColorStop(1, '#1b2a5a');
    c.fillStyle = g; c.fillRect(0, 0, W, groundY);

    c.fillStyle = '#cfd8ff';
    for (var k = 0; k < dust.length; k++) {
      c.globalAlpha = 0.5;
      c.beginPath(); c.arc(dust[k].x, dust[k].y, dust[k].r, 0, 6.283); c.fill();
    }
    c.globalAlpha = 1;

    // ground
    c.fillStyle = '#0d1a14';
    c.fillRect(0, groundY, W, H - groundY);

    // trees
    for (var i = 0; i < trees.length; i++) {
      var tr = trees[i];
      var top = groundY - tr.h;
      c.fillStyle = '#1b130c';
      c.fillRect(tr.x - 6, top, 12, tr.h);
      c.fillStyle = '#0f2a1d';
      c.beginPath(); c.arc(tr.x, top, 34, 0, 6.283); c.fill();
      c.beginPath(); c.arc(tr.x - 22, top + 14, 22, 0, 6.283); c.fill();
      c.beginPath(); c.arc(tr.x + 22, top + 14, 22, 0, 6.283); c.fill();

      if (tr.lit) {
        var sy = 24 + i * 30;
        c.strokeStyle = 'rgba(255,233,168,0.35)'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(tr.x, sy); c.lineTo(tr.x, top - 34); c.stroke();
        c.fillStyle = '#fff6d0';
        c.beginPath(); c.arc(tr.x, sy, 6, 0, 6.283); c.fill();
        c.strokeStyle = 'rgba(255,233,168,0.7)'; c.lineWidth = 2;
        c.beginPath(); c.arc(tr.x, sy, 11 + Math.sin(t * 3 + i) * 1.5, 0, 6.283); c.stroke();
      }
      c.fillStyle = 'rgba(255,233,168,0.8)';
      c.font = '11px Georgia'; c.textAlign = 'center';
      c.fillText(tr.nm, tr.x, groundY + 16);
    }

    // faint glide path
    c.strokeStyle = 'rgba(255,233,168,0.18)'; c.setLineDash([5, 6]); c.lineWidth = 2;
    for (var s = 0; s < trees.length - 1; s++) {
      var a = treeTop(s), b = treeTop(s + 1);
      c.beginPath();
      for (var q = 0; q <= 1.0001; q += 0.05) {
        var px = a.x + (b.x - a.x) * q;
        var py = a.y + (b.y - a.y) * q + Math.sin(q * Math.PI) * 18;
        if (q === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();
    }
    c.setLineDash([]);

    var sp = squirrelPos();
    drawSquirrel(sp, gliding ? 1 : 0);
  }

  function frame() {
    t += 0.03;
    if (gliding) {
      // wider gaps glide a little slower per frame
      p += 0.012 - (gap.value / 100) * 0.005;
      if (p >= 1) {
        p = 0;
        trees[seg + 1].lit = true;
        perched = seg + 1;
        seg++;
        if (seg >= trees.length - 1) {
          gliding = false;
          say('Landed on the ' + trees[perched].nm.toLowerCase() + '. ' + litCount() + ' of ' + trees.length + ' stars lit.');
        }
      }
    }
    draw();
    requestAnimationFrame(frame);
  }

  cv.addEventListener('click', function (e) {
    var rect = cv.getBoundingClientRect();
    var mx = (e.clientX - rect.left) * (W / rect.width);
    var best = -1, bd = 1e9;
    for (var i = 0; i < trees.length; i++) {
      var dx = Math.abs(mx - trees[i].x);
      if (dx < 44 && dx < bd) { bd = dx; best = i; }
    }
    if (best < 0) { say('No tree there. Tap near a trunk.'); return; }
    trees[best].lit = !trees[best].lit;
    say((trees[best].lit ? 'Lit the star over the ' : 'Put out the star over the ') + trees[best].nm.toLowerCase() + '. ' + litCount() + ' of ' + trees.length + ' lit.');
  });

  go.addEventListener('click', function () {
    if (gliding) return;
    seg = 0; p = 0; perched = 0; gliding = true;
    for (var i = 0; i < trees.length; i++) trees[i].lit = false;
    trees[0].lit = true;
    say('Off the high tree! Gliding goes down and forward, not up (check).');
  });

  document.getElementById('fsqdark').addEventListener('click', function () {
    gliding = false; seg = 0; p = 0; perched = 0;
    for (var i = 0; i < trees.length; i++) trees[i].lit = false;
    say('All reset. Tap trees or press Glide.');
  });

  gap.addEventListener('input', function () {
    layout();
    say('Trees moved. A wider gap means a longer glide (check).');
  });

  var facts = [
    { t: 'Glide, not flight', b: 'I think flying squirrels glide on a skin flap between their legs and cannot flap like a bird. I am fairly sure about this but not the details (check).' },
    { t: 'Night animals', b: 'I half remember that most are active at night, which is why they fit a night-sky card (check).' },
    { t: 'Steering', b: 'I think the tail and the way they angle the flaps help them steer and slow before landing. I cannot explain how exactly (check).' },
    { t: 'Airfoil and anomalures', b: 'A glide is a bit like a wing shape pushing against air, an airfoil. Anomalures are African gliders that look a lot like squirrels but are, I think, not closely related (check).' }
  ];
  var html = '';
  for (var f = 0; f < facts.length; f++) {
    html += '<p><strong>' + facts[f].t + '</strong><br>' + facts[f].b + '</p>';
  }
  factBox.innerHTML = html;

  layout();
  say('Tap trees to light their stars, or press Glide.');
  frame();
})();
