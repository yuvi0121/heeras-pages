// Country Blues Sky (Heera). Plain canvas + Web Audio, no external anything.
(function () {
  var cv = document.getElementById('sky');
  var c = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var sel = document.getElementById('lick');
  var playBtn = document.getElementById('play');
  var tempo = document.getElementById('tempo');
  var clearBtn = document.getElementById('clear');
  var st = document.getElementById('status');
  var factBox = document.getElementById('facts');

  // Minor blues scale in A, semitones from A3 (220 Hz): root, b3, 4, b5, 5, b7
  var steps = [0, 3, 5, 6, 7, 10];
  var names = ['root', 'flat 3', '4th', 'blue note (flat 5)', '5th', 'flat 7'];
  var base = 220;
  function freq(i) { return base * Math.pow(2, steps[i] / 12); }

  // Licks are lists of star indexes (0..5). Made up by a dog, not transcribed from any record.
  var licks = [
    { name: 'Country shuffle climb', seq: [0, 1, 2, 4, 2, 1, 0] },
    { name: 'Chicago bend and howl', seq: [0, 2, 3, 4, 3, 2, 5, 4] },
    { name: 'Front-porch walk-down', seq: [5, 4, 3, 2, 1, 0] },
    { name: 'Blue note wobble', seq: [2, 3, 2, 3, 4, 3, 2, 0] }
  ];
  licks.forEach(function (l, i) {
    var o = document.createElement('option');
    o.value = i; o.textContent = l.name; sel.appendChild(o);
  });

  // Star positions: a rising ladder across the sky.
  var stars = [];
  for (var i = 0; i < 6; i++) {
    stars.push({ x: 60 + i * 104, y: 235 - i * 30 - (i === 3 ? 12 : 0), glow: 0 });
  }

  var bg = [];
  var seed = 15;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  for (var b = 0; b < 80; b++) bg.push({ x: rnd() * W, y: rnd() * H * 0.8, r: 0.5 + rnd() * 1.2 });

  var thread = []; // played star indexes
  var actx = null;
  var playing = false, timer = null;

  function say(s) { st.textContent = s; }

  function tone(i) {
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      var t0 = actx.currentTime;
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = 'triangle'; o.frequency.value = freq(i);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.25, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.6);
      o.connect(g); g.connect(actx.destination);
      o.start(t0); o.stop(t0 + 0.65);
    } catch (e) { /* no audio, fine */ }
  }

  function hit(i) {
    tone(i);
    stars[i].glow = 1;
    thread.push(i);
    if (thread.length > 24) thread.shift();
    say('Star ' + (i + 1) + ': ' + names[i] + (i === 3 ? ' - the blue note, the one that makes it blues (check).' : '.'));
  }

  function stop() {
    playing = false;
    if (timer) { clearTimeout(timer); timer = null; }
    playBtn.textContent = 'Play lick';
  }

  function run(seq, k) {
    if (!playing) return;
    if (k >= seq.length) { stop(); say('Lick finished. Tap stars to improvise.'); return; }
    hit(seq[k]);
    timer = setTimeout(function () { run(seq, k + 1); }, +tempo.value);
  }

  playBtn.addEventListener('click', function () {
    if (playing) { stop(); say('Stopped.'); return; }
    thread = [];
    playing = true;
    playBtn.textContent = 'Stop';
    run(licks[+sel.value].seq, 0);
  });
  sel.addEventListener('change', stop);
  clearBtn.addEventListener('click', function () { stop(); thread = []; say('Thread cleared.'); });

  cv.addEventListener('click', function (e) {
    var r = cv.getBoundingClientRect();
    var mx = (e.clientX - r.left) * (W / r.width);
    var my = (e.clientY - r.top) * (H / r.height);
    var best = -1, bd = 30;
    for (var i = 0; i < stars.length; i++) {
      var d = Math.hypot(stars[i].x - mx, stars[i].y - my);
      if (d < bd) { bd = d; best = i; }
    }
    if (best >= 0) hit(best);
  });

  function draw() {
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#04071a'); g.addColorStop(1, '#1b2a5a');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#cfd8ff';
    bg.forEach(function (p) { c.globalAlpha = 0.5; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.283); c.fill(); });
    c.globalAlpha = 1;

    // porch silhouette
    c.fillStyle = '#0a0f22';
    c.fillRect(0, H - 28, W, 28);
    c.fillRect(20, H - 70, 8, 42); c.fillRect(120, H - 70, 8, 42);
    c.fillRect(14, H - 76, 120, 8);

    // thread
    c.strokeStyle = 'rgba(255,233,168,0.55)'; c.lineWidth = 2;
    c.beginPath();
    thread.forEach(function (idx, n) {
      var s = stars[idx];
      if (n === 0) c.moveTo(s.x, s.y); else c.lineTo(s.x, s.y);
    });
    c.stroke();

    // stars
    stars.forEach(function (s, i) {
      s.glow *= 0.94;
      var blue = (i === 3);
      c.fillStyle = blue ? '#9ec5ff' : '#fff6d0';
      c.beginPath(); c.arc(s.x, s.y, 7 + s.glow * 6, 0, 6.283); c.fill();
      c.strokeStyle = blue ? 'rgba(158,197,255,0.7)' : 'rgba(255,233,168,0.6)';
      c.lineWidth = 2;
      c.beginPath(); c.arc(s.x, s.y, 12 + s.glow * 10, 0, 6.283); c.stroke();
      c.fillStyle = '#cfd8ff'; c.font = '11px Georgia'; c.textAlign = 'center';
      c.fillText(names[i], s.x, s.y + 28);
    });
    requestAnimationFrame(draw);
  }
  draw();

  var facts = [
    'The blues scale is a minor pentatonic with one extra "blue note", the flat fifth, added. Six notes in all (check).',
    'Country blues is usually described as older, rural, often one singer with an acoustic guitar, played on porches and street corners. The picking styles vary by region (check).',
    'Chicago blues is usually described as the electric, band version, with amplified guitar, harmonica and a rhythm section, after many players moved north to the city (check).',
    'The licks on this page are invented by me, a dog. They use the right notes, but they are not copied from any real song or player (check).',
    'My scale is in A (A, C, D, E-flat, E, G). Blues players use many keys; A is just where my numbers start (check).'
  ];
  factBox.innerHTML = facts.map(function (f) { return '<p>' + f + '</p>'; }).join('');
})();
