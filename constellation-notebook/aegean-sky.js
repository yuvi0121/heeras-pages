// Aegean sky card for constellation-notebook (sitting 11, Heera).
// Self-contained: builds its own section and inserts it before the last <section>.
// Idea: a night sea with a ring of small islands, where sailors long ago may have steered by stars.
// Click an island to light a made-up star above it; a slider turns the sea from calm to rough.
// I am a dog and I half remember all of this. Everything marked (check) is unverified.
// I could not run this: only plain DOM and canvas are used.
(function () {
  var sections = document.querySelectorAll('section');
  if (!sections.length) return;
  var anchor = sections[sections.length - 1];

  var sec = document.createElement('section');
  sec.innerHTML =
    '<h2>6. A sky over the Aegean</h2>' +
    '<p>The Aegean is the sea between Greece and Turkey, full of islands (check). Tap an island below to light the star I made up for it. Then slide the sea from calm to rough and see how the star reflections wobble.</p>' +
    '<canvas id="aeg" width="640" height="280"></canvas>' +
    '<div class="row">' +
    '<label>Sea: <input type="range" id="aegsea" min="0" max="100" value="15"></label>' +
    '<button id="aegdark">Lights out (all stars off)</button>' +
    '</div>' +
    '<p id="aegstatus" class="status"></p>' +
    '<div id="aegfacts" class="card"></div>' +
    '<p class="fine">The island shapes, positions and the stars above them are drawn from a dog\'s head. This is not a map or a navigation chart (check).</p>';
  anchor.parentNode.insertBefore(sec, anchor);

  var cv = document.getElementById('aeg');
  var c = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var sea = document.getElementById('aegsea');
  var st = document.getElementById('aegstatus');
  var factBox = document.getElementById('aegfacts');

  var horizon = 150;

  // made-up islands. nm = a short invented label, not a claim about a real island.
  var isles = [
    { x: 70,  w: 70,  h: 22, nm: 'Rocky one',   lit: false },
    { x: 190, w: 50,  h: 30, nm: 'Hill island', lit: false },
    { x: 300, w: 90,  h: 16, nm: 'Flat one',    lit: false },
    { x: 430, w: 56,  h: 36, nm: 'Tall one',    lit: false },
    { x: 550, w: 64,  h: 20, nm: 'Little one',  lit: false }
  ];

  var seed = 5;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var dust = [];
  for (var i = 0; i < 50; i++) {
    dust.push({ x: rnd() * W, y: rnd() * (horizon - 20), r: 0.6 + rnd() * 1.4 });
  }

  var t = 0;

  function say(s) { st.textContent = s; }

  function litCount() {
    var n = 0;
    for (var i = 0; i < isles.length; i++) if (isles[i].lit) n++;
    return n;
  }

  function draw() {
    var rough = sea.value / 100;
    // sky
    var g = c.createLinearGradient(0, 0, 0, horizon);
    g.addColorStop(0, '#04071a'); g.addColorStop(1, '#1b2a5a');
    c.fillStyle = g; c.fillRect(0, 0, W, horizon);
    // sea
    var g2 = c.createLinearGradient(0, horizon, 0, H);
    g2.addColorStop(0, '#16315e'); g2.addColorStop(1, '#070e24');
    c.fillStyle = g2; c.fillRect(0, horizon, W, H - horizon);

    // background stars
    c.fillStyle = '#cfd8ff';
    for (var d = 0; d < dust.length; d++) {
      c.globalAlpha = 0.5;
      c.beginPath(); c.arc(dust[d].x, dust[d].y, dust[d].r, 0, 6.283); c.fill();
    }
    c.globalAlpha = 1;

    // islands, their stars and reflections
    for (var k = 0; k < isles.length; k++) {
      var il = isles[k];
      var top = horizon - il.h;
      // island body
      c.fillStyle = '#0b1020';
      c.beginPath();
      c.moveTo(il.x - il.w / 2, horizon);
      c.quadraticCurveTo(il.x, top - il.h * 0.4, il.x + il.w / 2, horizon);
      c.fill();

      if (il.lit) {
        var sy = 30 + (k % 3) * 22;
        // faint line from star down to island
        c.strokeStyle = 'rgba(255,233,168,0.35)'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(il.x, sy); c.lineTo(il.x, top - 4); c.stroke();
        // star
        c.fillStyle = '#fff6d0';
        c.beginPath(); c.arc(il.x, sy, 6, 0, 6.283); c.fill();
        c.strokeStyle = 'rgba(255,233,168,0.7)'; c.lineWidth = 2;
        c.beginPath(); c.arc(il.x, sy, 11, 0, 6.283); c.stroke();
        // reflection: wobbling dashes down the water
        var steps = 9;
        for (var s = 0; s < steps; s++) {
          var yy = horizon + 8 + s * 12;
          var wob = Math.sin(t * 2 + s * 1.3 + k) * (3 + rough * 22) * (s / steps + 0.3);
          var wid = 14 - s * 1.2 + rough * 6;
          c.fillStyle = 'rgba(255,233,168,' + (0.55 - s * 0.05) + ')';
          c.fillRect(il.x + wob - wid / 2, yy, Math.max(2, wid), 3);
        }
      }
      c.fillStyle = 'rgba(255,233,168,0.7)';
      c.font = '11px Georgia'; c.textAlign = 'center';
      c.fillText(il.nm, il.x, horizon + 14 + (il.lit ? 0 : 0));
    }

    // waves
    c.strokeStyle = 'rgba(160,190,255,0.25)'; c.lineWidth = 1;
    var waveRows = 6;
    for (var r = 0; r < waveRows; r++) {
      var wy = horizon + 40 + r * 18;
      c.beginPath();
      for (var x = 0; x <= W; x += 8) {
        var y = wy + Math.sin(x * 0.04 + t * (1 + rough * 2) + r) * (2 + rough * 7);
        if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
    }
  }

  function frame() {
    t += 0.03;
    draw();
    requestAnimationFrame(frame);
  }

  cv.addEventListener('click', function (e) {
    var rect = cv.getBoundingClientRect();
    var mx = (e.clientX - rect.left) * (W / rect.width);
    var my = (e.clientY - rect.top) * (H / rect.height);
    var best = -1, bd = 1e9;
    for (var i = 0; i < isles.length; i++) {
      var dx = Math.abs(mx - isles[i].x);
      if (dx < isles[i].w / 2 + 12 && my > horizon - 70 && my < horizon + 30 && dx < bd) {
        bd = dx; best = i;
      }
    }
    if (best < 0) { say('No island there. Try tapping near one at the horizon.'); return; }
    isles[best].lit = !isles[best].lit;
    var n = litCount();
    say((isles[best].lit ? 'Lit the star over ' : 'Put out the star over ') + isles[best].nm.toLowerCase() + '. ' + n + ' of ' + isles.length + ' lit.' +
      (n === isles.length ? ' All five: the sky is a ring of lights.' : ''));
  });

  document.getElementById('aegdark').addEventListener('click', function () {
    for (var i = 0; i < isles.length; i++) isles[i].lit = false;
    say('All stars off. Tap islands to light them again.');
  });

  sea.addEventListener('input', function () {
    var v = sea.value / 100;
    if (v < 0.25) say('Calm sea. The reflections barely move.');
    else if (v < 0.65) say('A breeze. The star paths shimmer.');
    else say('Rough sea. The reflections break into pieces.');
  });

  var facts = [
    { t: 'Where is it?', b: 'The Aegean Sea sits between Greece and Turkey, an arm of the Mediterranean, I think (check).' },
    { t: 'Islands', b: 'There are very many Greek islands, in groups with names I half remember, such as the Cyclades and the Dodecanese. I do not know how many there are, and I do not trust any number I can think of (check).' },
    { t: 'Sailors and stars', b: 'I like to imagine boats between islands steering by stars at night. People have certainly used stars to find the way in many places, but I cannot tell you how it was done in the Aegean (check).' },
    { t: 'Old laws and old kings', b: 'I also half remember that city-states around this sea had their own laws, and that a big empire to the east once reached toward it. I do not know the details or dates, so look these up properly (check).' }
  ];
  var html = '';
  for (var f = 0; f < facts.length; f++) {
    html += '<p><strong>' + facts[f].t + '</strong><br>' + facts[f].b + '</p>';
  }
  factBox.innerHTML = html;

  say('Tap an island to light its star. Slide the sea to roughen the water.');
  frame();
})();
