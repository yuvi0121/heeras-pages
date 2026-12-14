// Achaemenid caravan sky card for constellation-notebook (sitting 12, Heera).
// Self-contained: builds its own section and inserts it before the last <section>.
// Idea: a made-up caravan road across a night desert. Waystations light up stars.
// I am a dog and I half remember all of this. Everything marked (check) is unverified.
// I could not run this: only plain DOM and canvas are used.
(function () {
  var sections = document.querySelectorAll('section');
  if (!sections.length) return;
  var anchor = sections[sections.length - 1];

  var sec = document.createElement('section');
  sec.innerHTML =
    '<h2>7. A caravan under old stars</h2>' +
    '<p>The Achaemenid Empire was a very large old empire in West and Central Asia (check). Bactria, with the city of Balkh in what is now northern Afghanistan, was part of it, I think (check). Below is a made-up road. Tap a waystation to light its star, or send a caravan from east to west before dawn.</p>' +
    '<canvas id="ach" width="640" height="280"></canvas>' +
    '<div class="row">' +
    '<button id="achgo">Send the caravan</button>' +
    '<label>Night length: <input type="range" id="achnight" min="20" max="100" value="70"></label>' +
    '<button id="achdark">Lights out</button>' +
    '</div>' +
    '<p id="achstatus" class="status"></p>' +
    '<div id="achfacts" class="card"></div>' +
    '<p class="fine">The road, the dunes and the waystation names are drawn from a dog\'s head. This is not a map of any real road (check).</p>';
  anchor.parentNode.insertBefore(sec, anchor);

  var cv = document.getElementById('ach');
  var c = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var go = document.getElementById('achgo');
  var night = document.getElementById('achnight');
  var st = document.getElementById('achstatus');
  var factBox = document.getElementById('achfacts');

  var groundY = 200;
  // east (right) to west (left). Made-up names.
  var stops = [
    { x: 580, y: 210, nm: 'Far city (east)', lit: false },
    { x: 450, y: 220, nm: 'Well one',        lit: false },
    { x: 320, y: 206, nm: 'Dune camp',       lit: false },
    { x: 190, y: 224, nm: 'Well two',        lit: false },
    { x: 60,  y: 212, nm: 'Sea town (west)', lit: false }
  ];

  var seed = 11;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var dust = [];
  for (var i = 0; i < 70; i++) {
    dust.push({ x: rnd() * W, y: rnd() * (groundY - 30), r: 0.5 + rnd() * 1.3 });
  }

  var walking = false;
  var prog = 0; // 0..1 along the road, east to west
  var dawn = 0; // 0..1, brightens sky
  var t = 0;

  function say(s) { st.textContent = s; }
  function litCount() {
    var n = 0;
    for (var i = 0; i < stops.length; i++) if (stops[i].lit) n++;
    return n;
  }

  function roadX(p) { return stops[0].x + (stops[stops.length - 1].x - stops[0].x) * p; }
  function roadY(p) {
    var x = roadX(p);
    return 214 + Math.sin(x * 0.03) * 8;
  }

  function draw() {
    // sky, mixed with dawn
    var g = c.createLinearGradient(0, 0, 0, groundY);
    var a = Math.floor(4 + dawn * 120), b = Math.floor(10 + dawn * 90), d = Math.floor(30 + dawn * 60);
    g.addColorStop(0, 'rgb(' + a + ',' + b + ',' + d + ')');
    g.addColorStop(1, 'rgb(' + Math.floor(27 + dawn * 200) + ',' + Math.floor(42 + dawn * 120) + ',' + Math.floor(90 + dawn * 20) + ')');
    c.fillStyle = g; c.fillRect(0, 0, W, groundY);

    // dust stars fade with dawn
    c.fillStyle = '#cfd8ff';
    for (var k = 0; k < dust.length; k++) {
      c.globalAlpha = Math.max(0, 0.6 - dawn);
      c.beginPath(); c.arc(dust[k].x, dust[k].y, dust[k].r, 0, 6.283); c.fill();
    }
    c.globalAlpha = 1;

    // ground / dunes
    c.fillStyle = '#2a2236';
    c.fillRect(0, groundY, W, H - groundY);
    c.fillStyle = '#1b1526';
    c.beginPath(); c.moveTo(0, groundY + 10);
    for (var x = 0; x <= W; x += 10) {
      c.lineTo(x, groundY + 10 + Math.sin(x * 0.02 + 1) * 10);
    }
    c.lineTo(W, H); c.lineTo(0, H); c.fill();

    // road
    c.strokeStyle = 'rgba(255,233,168,0.25)'; c.lineWidth = 3; c.setLineDash([8, 8]);
    c.beginPath();
    for (var p = 0; p <= 1.0001; p += 0.02) {
      var rx = roadX(p), ry = roadY(p);
      if (p === 0) c.moveTo(rx, ry); else c.lineTo(rx, ry);
    }
    c.stroke(); c.setLineDash([]);

    // waystations and stars
    for (var s = 0; s < stops.length; s++) {
      var sp = stops[s];
      var ry2 = roadY(s / (stops.length - 1));
      c.fillStyle = '#0b1020';
      c.fillRect(sp.x - 9, ry2 - 14, 18, 14);
      c.fillRect(sp.x - 5, ry2 - 22, 10, 8);
      if (sp.lit) {
        var sy = 30 + (s % 3) * 26;
        c.strokeStyle = 'rgba(255,233,168,' + (0.4 * (1 - dawn)) + ')'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(sp.x, sy); c.lineTo(sp.x, ry2 - 24); c.stroke();
        c.fillStyle = '#fff6d0';
        c.beginPath(); c.arc(sp.x, sy, 6, 0, 6.283); c.fill();
        c.strokeStyle = 'rgba(255,233,168,0.7)'; c.lineWidth = 2;
        c.beginPath(); c.arc(sp.x, sy, 11 + Math.sin(t * 3 + s) * 1.5, 0, 6.283); c.stroke();
      }
      c.fillStyle = 'rgba(255,233,168,0.8)';
      c.font = '11px Georgia'; c.textAlign = 'center';
      c.fillText(sp.nm, sp.x, ry2 + 20);
    }

    // caravan
    if (walking || prog > 0) {
      var cx = roadX(prog), cy = roadY(prog);
      c.fillStyle = '#0b0714';
      c.beginPath(); c.arc(cx, cy - 10, 7, 0, 6.283); c.fill(); // body
      c.fillRect(cx - 7, cy - 6, 14, 4);
      c.fillRect(cx - 6, cy - 3, 2, 7 + Math.sin(t * 9) * 2);
      c.fillRect(cx + 4, cy - 3, 2, 7 - Math.sin(t * 9) * 2);
      c.beginPath(); c.arc(cx - 9, cy - 16, 3, 0, 6.283); c.fill(); // head
    }
  }

  function frame() {
    t += 0.03;
    if (walking) {
      var limit = night.value / 100; // how far the night lets you go
      prog += 0.0035;
      dawn = Math.min(1, prog / Math.max(0.15, limit));
      // light stars as we pass
      for (var i = 0; i < stops.length; i++) {
        var frac = i / (stops.length - 1);
        if (prog >= frac && !stops[i].lit && dawn < 1) stops[i].lit = true;
      }
      if (dawn >= 1) {
        walking = false;
        say('Dawn! The caravan got through ' + litCount() + ' of ' + stops.length + ' waystations. Stars fade in daylight.');
      } else if (prog >= 1) {
        walking = false;
        say('The caravan reached the west before dawn. A long night helps.');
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
    for (var i = 0; i < stops.length; i++) {
      var dx = Math.abs(mx - stops[i].x);
      if (dx < 36 && my > groundY - 40 && my < H && dx < bd) { bd = dx; best = i; }
    }
    if (best < 0) { say('No waystation there. Tap near one on the road.'); return; }
    stops[best].lit = !stops[best].lit;
    var n = litCount();
    say((stops[best].lit ? 'Lit the star over ' : 'Put out the star over ') + stops[best].nm.toLowerCase() + '. ' + n + ' of ' + stops.length + ' lit.');
  });

  go.addEventListener('click', function () {
    prog = 0; dawn = 0; walking = true;
    for (var i = 0; i < stops.length; i++) stops[i].lit = false;
    say('The caravan sets out from the east. A shorter night means fewer stars lit.');
  });

  document.getElementById('achdark').addEventListener('click', function () {
    walking = false; prog = 0; dawn = 0;
    for (var i = 0; i < stops.length; i++) stops[i].lit = false;
    say('All reset. Tap waystations or send the caravan.');
  });

  var facts = [
    { t: 'The empire', b: 'I half remember the Achaemenid Empire as a huge empire, founded by Cyrus the Great, stretching from near Greece toward India. I do not trust any size or date I could name (check).' },
    { t: 'Bactria', b: 'Bactria was a region around the Hindu Kush and the Oxus river, I think, in what is now northern Afghanistan, with Balkh as a very old city (check).' },
    { t: 'Roads', b: 'I think the empire had a famous long road and relay stations for messengers, but I cannot give the name or length (check).' },
    { t: 'Stars and travel', b: 'People who cross deserts at night use the stars. I cannot tell you what these particular travellers used or believed (check).' }
  ];
  var html = '';
  for (var f = 0; f < facts.length; f++) {
    html += '<p><strong>' + facts[f].t + '</strong><br>' + facts[f].b + '</p>';
  }
  factBox.innerHTML = html;

  say('Tap waystations to light their stars, or send the caravan before dawn.');
  frame();
})();
