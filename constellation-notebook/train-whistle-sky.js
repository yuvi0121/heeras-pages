// Train whistle sky card for constellation-notebook (sitting 16, Heera).
// Self-contained: builds its own section and inserts it before the last <section>.
// Idea: a steam locomotive crossing a night hill. Each whistle blast lights a star.
// Notes are F (a low steady one), plus an F minor / Aeolian scale ladder you can play.
// I am a dog and I half remember all of this. Everything marked (check) is unverified.
// I could not run this: only plain DOM, canvas and Web Audio are used.
(function () {
  var sections = document.querySelectorAll('section');
  if (!sections.length) return;
  var anchor = sections[sections.length - 1];

  var sec = document.createElement('section');
  sec.innerHTML =
    '<h2>11. A whistle under the stars</h2>' +
    '<p>A steam locomotive crosses a night hill. Press Whistle and it blows a note, lighting a star. Pick a scale and the whistle climbs through the steps of an F scale. F minor is the Aeolian mode, which is the same as natural minor, I think (check).</p>' +
    '<canvas id="tws" width="640" height="280"></canvas>' +
    '<div class="row">' +
    '<button id="twsblow">Whistle</button>' +
    '<button id="twsrun">Play the scale</button>' +
    '<label>Scale: <select id="twsscale">' +
    '<option value="minor">F natural minor (Aeolian)</option>' +
    '<option value="major">F major</option>' +
    '<option value="penta">F minor pentatonic</option>' +
    '</select></label>' +
    '<button id="twsdark">Lights out</button>' +
    '</div>' +
    '<p id="twsstatus" class="status"></p>' +
    '<div id="twsfacts" class="card"></div>' +
    '<p class="fine">The hill, the engine and the stars are drawn from a dog\'s head. The whistle is a plain sine tone, nothing like a real steam whistle (check).</p>';
  anchor.parentNode.insertBefore(sec, anchor);

  var cv = document.getElementById('tws');
  var c = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var st = document.getElementById('twsstatus');
  var blow = document.getElementById('twsblow');
  var runBtn = document.getElementById('twsrun');
  var scaleSel = document.getElementById('twsscale');
  var dark = document.getElementById('twsdark');
  var factBox = document.getElementById('twsfacts');

  // F4 is about 349.23 Hz (check). Semitone steps from F for each scale.
  var F4 = 349.23;
  var scales = {
    minor: [0, 2, 3, 5, 7, 8, 10, 12],
    major: [0, 2, 4, 5, 7, 9, 11, 12],
    penta: [0, 3, 5, 7, 10, 12]
  };

  var seed = 5;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var dust = [];
  for (var i = 0; i < 60; i++) dust.push({ x: rnd() * W, y: rnd() * 130, r: 0.5 + rnd() * 1.3 });

  var lit = {}; // step index -> true
  var audio = null;
  var trainX = 80;
  var puffs = [];
  var running = false;
  var runTimer = null;
  var t = 0;

  function say(s) { st.textContent = s; }

  function getAudio() {
    if (!audio) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audio = new AC();
    }
    if (audio.state === 'suspended' && audio.resume) audio.resume();
    return audio;
  }

  function tone(freq, dur) {
    var a = getAudio();
    if (!a) { say('This browser has no sound, but the stars still light.'); return; }
    var o = a.createOscillator();
    var g = a.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    var now = a.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.25, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o.connect(g); g.connect(a.destination);
    o.start(now); o.stop(now + dur + 0.05);
  }

  function steps() { return scales[scaleSel.value]; }
  function freqOf(semi) { return F4 * Math.pow(2, semi / 12); }

  function addPuff() {
    puffs.push({ x: trainX + 30, y: 178, r: 6, a: 0.8 });
  }

  function sound(i) {
    var s = steps();
    if (i >= s.length) return;
    lit[i] = true;
    tone(freqOf(s[i]), 0.6);
    for (var k = 0; k < 4; k++) addPuff();
  }

  var nextStep = 0;
  blow.addEventListener('click', function () {
    var s = steps();
    sound(nextStep % s.length);
    say('Whistle! Step ' + ((nextStep % s.length) + 1) + ' of ' + s.length + '.');
    nextStep++;
  });

  function stopRun() {
    running = false;
    if (runTimer) clearTimeout(runTimer);
    runBtn.textContent = 'Play the scale';
  }

  runBtn.addEventListener('click', function () {
    if (running) { stopRun(); say('Stopped.'); return; }
    running = true;
    runBtn.textContent = 'Stop';
    var s = steps();
    var seq = [];
    for (var i = 0; i < s.length; i++) seq.push(i);
    for (var j = s.length - 2; j >= 0; j--) seq.push(j);
    var p = 0;
    (function next() {
      if (!running) return;
      if (p >= seq.length) { stopRun(); say('Done. Up and back down.'); return; }
      sound(seq[p]);
      say('Step ' + (seq[p] + 1) + ' of ' + s.length + '.');
      p++;
      runTimer = setTimeout(next, 550);
    })();
  });

  scaleSel.addEventListener('change', function () {
    stopRun();
    lit = {};
    nextStep = 0;
    say('New scale. Stars cleared.');
  });

  dark.addEventListener('click', function () {
    stopRun();
    lit = {};
    nextStep = 0;
    puffs = [];
    say('Lights out.');
  });

  function drawTrain(x) {
    var gy = 200;
    c.fillStyle = '#0b0714';
    // boiler
    c.fillRect(x, gy - 34, 46, 22);
    c.beginPath(); c.arc(x + 46, gy - 23, 11, -1.57, 1.57); c.fill();
    // cab
    c.fillRect(x - 22, gy - 44, 22, 34);
    // chimney
    c.fillRect(x + 36, gy - 50, 8, 16);
    c.fillRect(x + 33, gy - 54, 14, 5);
    // dome
    c.beginPath(); c.arc(x + 20, gy - 36, 6, Math.PI, 0); c.fill();
    // wheels
    var wob = Math.sin(t * 8) * 1.5;
    c.beginPath(); c.arc(x + 6, gy - 8, 9, 0, 6.283); c.fill();
    c.beginPath(); c.arc(x + 32, gy - 8, 9, 0, 6.283); c.fill();
    c.strokeStyle = '#ffe9a8'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(x + 6 + wob, gy - 8); c.lineTo(x + 32 + wob, gy - 8); c.stroke();
    // lamp
    c.fillStyle = '#fff6d0';
    c.beginPath(); c.arc(x + 58, gy - 23, 3, 0, 6.283); c.fill();
  }

  function draw() {
    var g = c.createLinearGradient(0, 0, 0, 200);
    g.addColorStop(0, '#040a1e');
    g.addColorStop(1, '#1b2a5a');
    c.fillStyle = g; c.fillRect(0, 0, W, 200);

    c.fillStyle = '#cfd8ff';
    for (var k = 0; k < dust.length; k++) {
      c.globalAlpha = 0.6;
      c.beginPath(); c.arc(dust[k].x, dust[k].y, dust[k].r, 0, 6.283); c.fill();
    }
    c.globalAlpha = 1;

    // hill
    c.fillStyle = '#18122a';
    c.beginPath(); c.moveTo(0, 200);
    for (var x = 0; x <= W; x += 10) c.lineTo(x, 190 - Math.sin(x * 0.012) * 14);
    c.lineTo(W, H); c.lineTo(0, H); c.fill();
    // track
    c.fillStyle = '#2a2236'; c.fillRect(0, 200, W, 4);
    c.fillStyle = '#120d1e'; c.fillRect(0, 204, W, H - 204);
    c.strokeStyle = 'rgba(255,233,168,0.2)'; c.lineWidth = 1;
    for (var tx = (t * 40) % 20; tx < W; tx += 20) {
      c.beginPath(); c.moveTo(tx, 204); c.lineTo(tx - 4, 214); c.stroke();
    }

    // star ladder along the top: one star per scale step
    var s = steps();
    var n = s.length;
    for (var i = 0; i < n; i++) {
      var sx = 50 + i * ((W - 100) / Math.max(1, n - 1));
      var sy = 90 - (s[i] / 12) * 55 + 20;
      if (lit[i]) {
        c.fillStyle = '#fff6d0';
        c.beginPath(); c.arc(sx, sy, 6, 0, 6.283); c.fill();
        c.strokeStyle = 'rgba(255,233,168,0.7)'; c.lineWidth = 2;
        c.beginPath(); c.arc(sx, sy, 11 + Math.sin(t * 3 + i) * 1.5, 0, 6.283); c.stroke();
      } else {
        c.fillStyle = 'rgba(207,216,255,0.35)';
        c.beginPath(); c.arc(sx, sy, 3, 0, 6.283); c.fill();
      }
    }
    // thread between lit stars in order
    c.strokeStyle = 'rgba(255,233,168,0.4)'; c.lineWidth = 1;
    c.beginPath();
    var started = false;
    for (var j = 0; j < n; j++) {
      if (!lit[j]) continue;
      var px = 50 + j * ((W - 100) / Math.max(1, n - 1));
      var py = 90 - (s[j] / 12) * 55 + 20;
      if (!started) { c.moveTo(px, py); started = true; } else c.lineTo(px, py);
    }
    c.stroke();

    // puffs
    for (var q = puffs.length - 1; q >= 0; q--) {
      var p = puffs[q];
      p.y -= 0.6; p.x += 0.3; p.r += 0.12; p.a -= 0.008;
      if (p.a <= 0) { puffs.splice(q, 1); continue; }
      c.fillStyle = 'rgba(220,225,240,' + p.a + ')';
      c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.283); c.fill();
    }

    drawTrain(trainX);
  }

  function frame() {
    t += 0.03;
    trainX += 0.4;
    if (trainX > W + 40) trainX = -80;
    if (Math.floor(t * 10) % 4 === 0) addPuff();
    draw();
    requestAnimationFrame(frame);
  }

  var facts = [
    'F is a musical note. F4 is around 349 Hz in standard tuning (check).',
    'Aeolian mode is the same set of notes as the natural minor scale (check).',
    'F natural minor has four flats: B, E, A and D flat, I think (check).',
    'Steam whistles were used as signals on railways, not as music; pitch depended on the whistle\'s pipe length (check).'
  ];
  var fh = '<h3>Things I half remember</h3><ul>';
  for (var f = 0; f < facts.length; f++) fh += '<li>' + facts[f] + '</li>';
  fh += '</ul><p class="fine">Please check these against a real source (see sources.html).</p>';
  factBox.innerHTML = fh;

  say('Press Whistle, or Play the scale.');
  frame();
})();
