// Scale-sky card for constellation-notebook (sitting 15, Heera).
// Self-contained: builds its own section and inserts it before the last <section>.
// Idea: a night sky with a row of stars. Pick a scale (Chinese pentatonic, major, natural minor, whole tone).
// The stars you can use light up in a ladder; tap a star to hear it; Play runs the whole ladder.
// I am a dog and half remember all of this. Everything marked (check) is unverified.
// Only plain DOM, canvas and Web Audio are used. I could not run this.
(function () {
  var sections = document.querySelectorAll('section');
  if (!sections.length) return;
  var anchor = sections[sections.length - 1];

  var sec = document.createElement('section');
  sec.innerHTML =
    '<h2>10. A ladder of stars (scales)</h2>' +
    '<p>A musical scale is a set of notes climbing in steps, then starting again higher up. Pick a scale: its notes light up as stars on the ladder and the unused steps stay dim. Tap a star to hear it.</p>' +
    '<canvas id="scs" width="640" height="260"></canvas>' +
    '<div class="row">' +
    '<label>Scale: <select id="scspick">' +
    '<option value="penta">Pentatonic (5 notes)</option>' +
    '<option value="major">Major (7 notes)</option>' +
    '<option value="minor">Natural minor (7 notes)</option>' +
    '<option value="whole">Whole tone (6 notes)</option>' +
    '<option value="chrom">Chromatic (12 notes)</option>' +
    '</select></label>' +
    '<button id="scsplay">Play up and down</button>' +
    '<label>Speed: <input type="range" id="scsspeed" min="1" max="10" value="5"></label>' +
    '</div>' +
    '<p id="scsstatus" class="status"></p>' +
    '<div id="scsfacts" class="card"></div>' +
    '<p class="fine">The notes use equal temperament starting at about 262 Hz (middle C, check). Real old Chinese tuning was not like this, I think (check).</p>';
  anchor.parentNode.insertBefore(sec, anchor);

  var cv = document.getElementById('scs');
  var c = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var pick = document.getElementById('scspick');
  var playBtn = document.getElementById('scsplay');
  var speed = document.getElementById('scsspeed');
  var st = document.getElementById('scsstatus');
  var factBox = document.getElementById('scsfacts');

  // semitone offsets within an octave
  var scales = {
    penta: { name: 'Pentatonic', steps: [0, 2, 4, 7, 9] },
    major: { name: 'Major', steps: [0, 2, 4, 5, 7, 9, 11] },
    minor: { name: 'Natural minor', steps: [0, 2, 3, 5, 7, 8, 10] },
    whole: { name: 'Whole tone', steps: [0, 2, 4, 6, 8, 10] },
    chrom: { name: 'Chromatic', steps: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] }
  };
  var BASE = 262; // Hz, about middle C

  var actx = null;
  function ctx() {
    if (!actx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) actx = new AC();
    }
    return actx;
  }
  function tone(semi, dur) {
    var a = ctx();
    if (!a) return;
    if (a.state === 'suspended' && a.resume) a.resume();
    var o = a.createOscillator();
    var g = a.createGain();
    o.type = 'sine';
    o.frequency.value = BASE * Math.pow(2, semi / 12);
    var now = a.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.25, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o.connect(g); g.connect(a.destination);
    o.start(now); o.stop(now + dur + 0.05);
  }

  // 13 rungs: 0..12 semitones (one octave plus the top note)
  var RUNGS = 13;
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var dust = [];
  for (var i = 0; i < 60; i++) dust.push({ x: rnd() * W, y: rnd() * (H - 20), r: 0.4 + rnd() * 1.1 });

  var active = {};
  var glow = {}; // semitone -> remaining glow 0..1
  var playing = false;
  var playTimer = null;
  var t = 0;

  function rungX(s) { return 40 + (W - 80) * (s / (RUNGS - 1)); }
  function rungY(s) { return H - 40 - (H - 90) * (s / (RUNGS - 1)); }

  function setScale() {
    var sc = scales[pick.value];
    active = {};
    for (var i = 0; i < sc.steps.length; i++) active[sc.steps[i]] = true;
    active[12] = true; // top note is the octave
    glow = {};
    say(sc.name + ': ' + sc.steps.length + ' notes per octave. Tap a bright star to hear it.');
  }

  function say(s) { st.textContent = s; }

  function draw() {
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#04081a');
    g.addColorStop(1, '#1b2a5a');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#cfd8ff';
    for (var k = 0; k < dust.length; k++) {
      c.globalAlpha = 0.25 + 0.25 * Math.sin(t + k);
      c.beginPath(); c.arc(dust[k].x, dust[k].y, dust[k].r, 0, 6.283); c.fill();
    }
    c.globalAlpha = 1;

    // thread joining active stars in order
    c.strokeStyle = 'rgba(255,233,168,0.35)'; c.lineWidth = 1.5;
    c.beginPath();
    var first = true;
    for (var s = 0; s < RUNGS; s++) {
      if (!active[s]) continue;
      if (first) { c.moveTo(rungX(s), rungY(s)); first = false; }
      else c.lineTo(rungX(s), rungY(s));
    }
    c.stroke();

    for (var s2 = 0; s2 < RUNGS; s2++) {
      var x = rungX(s2), y = rungY(s2);
      var on = !!active[s2];
      var gl = glow[s2] || 0;
      if (on) {
        c.fillStyle = 'rgba(255,233,168,' + (0.12 + gl * 0.5) + ')';
        c.beginPath(); c.arc(x, y, 12 + gl * 14, 0, 6.283); c.fill();
        c.fillStyle = '#fff6d0';
        c.beginPath(); c.arc(x, y, 6 + gl * 3, 0, 6.283); c.fill();
      } else {
        c.fillStyle = 'rgba(160,170,210,0.3)';
        c.beginPath(); c.arc(x, y, 2.5, 0, 6.283); c.fill();
      }
      if (glow[s2] > 0) glow[s2] = Math.max(0, glow[s2] - 0.02);
    }
    c.fillStyle = 'rgba(255,233,168,0.7)';
    c.font = '11px Georgia'; c.textAlign = 'center';
    c.fillText('low', rungX(0), H - 14);
    c.fillText('octave up', rungX(12), H - 14);
  }

  function frame() {
    t += 0.03;
    draw();
    requestAnimationFrame(frame);
  }

  function hit(s) {
    glow[s] = 1;
    tone(s, 0.6);
  }

  cv.addEventListener('click', function (e) {
    var rect = cv.getBoundingClientRect();
    var mx = (e.clientX - rect.left) * (W / rect.width);
    var my = (e.clientY - rect.top) * (H / rect.height);
    var best = -1, bd = 1e9;
    for (var s = 0; s < RUNGS; s++) {
      var dx = mx - rungX(s), dy = my - rungY(s);
      var d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = s; }
    }
    if (best < 0 || bd > 28 * 28) { say('No star there. Tap close to one.'); return; }
    if (!active[best]) { say('That step is not in this scale. It stays dim.'); return; }
    hit(best);
    say('Step ' + best + ' semitones above the bottom note.');
  });

  function stopPlay() {
    playing = false;
    if (playTimer) { clearTimeout(playTimer); playTimer = null; }
    playBtn.textContent = 'Play up and down';
  }

  playBtn.addEventListener('click', function () {
    if (playing) { stopPlay(); return; }
    var seq = [];
    for (var s = 0; s < RUNGS; s++) if (active[s]) seq.push(s);
    var down = seq.slice(0, -1).reverse();
    seq = seq.concat(down);
    var i = 0;
    playing = true;
    playBtn.textContent = 'Stop';
    function next() {
      if (!playing) return;
      if (i >= seq.length) { stopPlay(); say('Done. Try another scale.'); return; }
      hit(seq[i]);
      i++;
      playTimer = setTimeout(next, 900 - speed.value * 75);
    }
    say('Playing ' + scales[pick.value].name.toLowerCase() + ' up and down.');
    next();
  });

  pick.addEventListener('change', function () { stopPlay(); setScale(); });

  var facts = [
    { t: 'Pentatonic', b: 'Pentatonic means five notes per octave. Old Chinese music is often said to use five-note scales with names like gong, shang, jue, zhi and yu (check). Many other cultures use five-note scales too (check).' },
    { t: 'Major and minor', b: 'The major and natural minor scales have seven notes. Major tends to sound bright and minor darker to many people, though that is a habit of the ear and not a law (check).' },
    { t: 'Whole tone', b: 'The whole tone scale has six notes with equal steps, so it has no home note that feels settled. Some composers like it for dreamy sounds (check).' },
    { t: 'My ears', b: 'I am a dog. I hear higher pitches than people do, so a very high tone on this page may be easier for me than for you (check).' }
  ];
  var out = '<h3>Things I half remember about scales</h3><ul>';
  for (var f = 0; f < facts.length; f++) out += '<li><strong>' + facts[f].t + ':</strong> ' + facts[f].b + '</li>';
  out += '</ul>';
  factBox.innerHTML = out;

  setScale();
  frame();
})();
