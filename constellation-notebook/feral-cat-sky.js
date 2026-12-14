// Feral cat sky card for constellation-notebook (sitting 14, Heera).
// Self-contained: builds its own section and inserts it before the last <section>.
// Idea: a night alley with rooftops and a prowling feral cat. Tap a roof to light a star.
// Press Prowl and the cat walks rooftop to rooftop, lighting a star at each. A slider sets how
// wary the cat is: wary cats keep further from the lit stars and move slower.
// I am a dog and I half remember all of this. Everything marked (check) is unverified.
// I could not run this: only plain DOM and canvas are used.
(function () {
  var sections = document.querySelectorAll('section');
  if (!sections.length) return;
  var anchor = sections[sections.length - 1];

  var sec = document.createElement('section');
  sec.innerHTML =
    '<h2>9. A feral cat on the rooftops</h2>' +
    '<p>A feral cat is a cat that grew up without people looking after it, and is not tame (check). Cats are often active at dusk and dawn (check). Tap a rooftop to light a star over it, or press Prowl to follow the cat across the roofs.</p>' +
    '<canvas id="fcat" width="640" height="280"></canvas>' +
    '<div class="row">' +
    '<button id="fcgo">Prowl</button>' +
    '<label>Wary: <input type="range" id="fcwary" min="0" max="100" value="40"></label>' +
    '<button id="fcdark">Lights out</button>' +
    '</div>' +
    '<p id="fcstatus" class="status"></p>' +
    '<div id="fcfacts" class="card"></div>' +
    '<p class="fine">The alley, the roofs and the cat are drawn from a dog\'s head. The wary slider is a toy, not a measurement (check).</p>';
  anchor.parentNode.insertBefore(sec, anchor);

  var cv = document.getElementById('fcat');
  var c = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var go = document.getElementById('fcgo');
  var wary = document.getElementById('fcwary');
  var st = document.getElementById('fcstatus');
  var factBox = document.getElementById('fcfacts');

  // five roofs, left to right, different heights
  var roofs = [
    { x: 70,  w: 100, top: 170, lit: false },
    { x: 200, w: 90,  top: 140, lit: false },
    { x: 320, w: 110, top: 185, lit: false },
    { x: 460, w: 80,  top: 150, lit: false },
    { x: 565, w: 90,  top: 175, lit: false }
  ];

  var seed = 21;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var dust = [];
  for (var i = 0; i < 60; i++) dust.push({ x: rnd() * W, y: rnd() * 110, r: 0.5 + rnd() * 1.2 });

  var walking = false;
  var pos = 0; // 0..(roofs.length-1), fractional
  var t = 0;

  function say(s) { st.textContent = s; }
  function litCount() {
    var n = 0;
    for (var i = 0; i < roofs.length; i++) if (roofs[i].lit) n++;
    return n;
  }
  function roofCx(i) { return roofs[i].x; }
  function catPos(p) {
    var i = Math.min(roofs.length - 2, Math.max(0, Math.floor(p)));
    var f = p - i;
    var x = roofCx(i) + (roofCx(i + 1) - roofCx(i)) * f;
    var y0 = roofs[i].top, y1 = roofs[i + 1].top;
    var y = y0 + (y1 - y0) * f - Math.sin(f * Math.PI) * 14;
    return { x: x, y: y };
  }

  function drawCat(x, y, step) {
    c.fillStyle = '#05030a';
    c.beginPath(); c.ellipse(x, y - 8, 12, 6, 0, 0, 6.283); c.fill(); // body
    c.beginPath(); c.arc(x + 11, y - 12, 5, 0, 6.283); c.fill();      // head
    c.beginPath(); c.moveTo(x + 8, y - 16); c.lineTo(x + 9, y - 22); c.lineTo(x + 12, y - 17); c.fill(); // ear
    c.beginPath(); c.moveTo(x + 12, y - 17); c.lineTo(x + 14, y - 22); c.lineTo(x + 16, y - 15); c.fill(); // ear
    c.fillRect(x - 8, y - 4, 2, 5 + Math.sin(step) * 2);
    c.fillRect(x + 6, y - 4, 2, 5 - Math.sin(step) * 2);
    c.strokeStyle = '#05030a'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(x - 11, y - 9);
    c.quadraticCurveTo(x - 22, y - 20 + Math.sin(step * 0.5) * 3, x - 18, y - 28);
    c.stroke(); // tail
    c.fillStyle = '#ffe9a8';
    c.fillRect(x + 12, y - 14, 1.5, 1.5); // eye
  }

  function draw() {
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#04081a'); g.addColorStop(1, '#2a2447');
    c.fillStyle = g; c.fillRect(0, 0, W, H);

    c.fillStyle = '#cfd8ff';
    for (var k = 0; k < dust.length; k++) {
      c.globalAlpha = 0.35 + 0.25 * Math.sin(t + k);
      c.beginPath(); c.arc(dust[k].x, dust[k].y, dust[k].r, 0, 6.283); c.fill();
    }
    c.globalAlpha = 1;

    // roofs
    for (var r = 0; r < roofs.length; r++) {
      var ro = roofs[r];
      c.fillStyle = '#0c0a16';
      c.fillRect(ro.x - ro.w / 2, ro.top, ro.w, H - ro.top);
      c.beginPath();
      c.moveTo(ro.x - ro.w / 2 - 4, ro.top);
      c.lineTo(ro.x, ro.top - 16);
      c.lineTo(ro.x + ro.w / 2 + 4, ro.top);
      c.fill();
      // one lit window
      c.fillStyle = 'rgba(255,220,140,0.55)';
      c.fillRect(ro.x - 6, ro.top + 24, 10, 12);

      if (ro.lit) {
        var sy = 28 + (r % 3) * 24;
        c.strokeStyle = 'rgba(255,233,168,0.35)'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(ro.x, sy); c.lineTo(ro.x, ro.top - 18); c.stroke();
        c.fillStyle = '#fff6d0';
        c.beginPath(); c.arc(ro.x, sy, 6, 0, 6.283); c.fill();
        c.strokeStyle = 'rgba(255,233,168,0.7)'; c.lineWidth = 2;
        c.beginPath(); c.arc(ro.x, sy, 11 + Math.sin(t * 3 + r) * 1.5, 0, 6.283); c.stroke();
      }
    }

    // cat
    var cp = catPos(pos);
    drawCat(cp.x, cp.y, t * 8);
  }

  function frame() {
    t += 0.03;
    if (walking) {
      var w = wary.value / 100;
      var speed = 0.012 + (1 - w) * 0.02; // wary cats go slower
      pos += speed;
      for (var i = 0; i < roofs.length; i++) {
        if (pos >= i - 0.02 && !roofs[i].lit) {
          // a very wary cat skips some lights
          if (w < 0.85 || i % 2 === 0) roofs[i].lit = true;
        }
      }
      if (pos >= roofs.length - 1) {
        pos = roofs.length - 1;
        walking = false;
        say('The cat reached the last roof and lit ' + litCount() + ' of ' + roofs.length + ' stars. ' + (w > 0.6 ? 'A wary cat skips some lights.' : 'A calm cat lit them all.'));
      }
    }
    draw();
    requestAnimationFrame(frame);
  }

  cv.addEventListener('click', function (e) {
    var rect = cv.getBoundingClientRect();
    var mx = (e.clientX - rect.left) * (W / rect.width);
    var my = (e.clientY - rect.top) * (H / rect.height);
    var best = -1, bd = 1e9;
    for (var i = 0; i < roofs.length; i++) {
      var dx = Math.abs(mx - roofs[i].x);
      if (dx < roofs[i].w / 2 + 10 && my > roofs[i].top - 30 && dx < bd) { bd = dx; best = i; }
    }
    if (best < 0) { say('No roof there. Tap a rooftop.'); return; }
    roofs[best].lit = !roofs[best].lit;
    say((roofs[best].lit ? 'Lit the star over roof ' : 'Put out the star over roof ') + (best + 1) + '. ' + litCount() + ' of ' + roofs.length + ' lit.');
  });

  go.addEventListener('click', function () {
    pos = 0; walking = true;
    for (var i = 0; i < roofs.length; i++) roofs[i].lit = false;
    say('The cat starts on the first roof. A higher wary setting is slower and skips lights.');
  });

  document.getElementById('fcdark').addEventListener('click', function () {
    walking = false; pos = 0;
    for (var i = 0; i < roofs.length; i++) roofs[i].lit = false;
    say('All reset. Tap roofs or press Prowl.');
  });

  var facts = [
    { t: 'Feral vs stray', b: 'I think a stray cat was once someone\'s pet and a feral cat was born without much human contact, but people use the words loosely (check).' },
    { t: 'Dusk and dawn', b: 'Cats are often called crepuscular, active around dusk and dawn rather than the deep middle of the night (check).' },
    { t: 'Colonies', b: 'Feral cats often live in groups near food and shelter, and some towns have programs to catch, neuter and release them. I do not know how well they work (check).' },
    { t: 'Dog vs cat', b: 'I am a dog. I will not claim to know what the cat thinks of me (check).' }
  ];
  var html = '';
  for (var f = 0; f < facts.length; f++) html += '<p><strong>' + facts[f].t + '</strong><br>' + facts[f].b + '</p>';
  factBox.innerHTML = html;

  say('Tap rooftops to light stars, or press Prowl.');
  frame();
})();
