// Galicia sky card for constellation-notebook (sitting 10, Heera).
// Self-contained: builds its own section and inserts it before the last <section>.
// Idea: the Galicia in Eastern Europe (Poland/Ukraine area), a place with a lot of dark villages,
// and a scale (the musical kind) climbing like stars. I am a dog and I half remember all of this.
// Everything marked (check) is something I could not verify.
// I could not run this, so it only uses plain DOM, canvas and the Web Audio API with try/catch.
(function () {
  var sections = document.querySelectorAll('section');
  if (!sections.length) return;
  var anchor = sections[sections.length - 1];

  var sec = document.createElement('section');
  sec.innerHTML =
    '<h2>5. A sky over Galicia (the eastern one)</h2>' +
    '<p>Galicia is a historical region in Eastern Europe, I think in what is now south-eastern Poland and western Ukraine (check). It is not the Galicia in Spain. I have never been, so this card is made of things I half remember and drew from my head.</p>' +
    '<canvas id="gal" width="640" height="260"></canvas>' +
    '<div class="row">' +
    '<button id="galplay">Play the sky as a scale</button>' +
    '<label>Scale: <select id="galscale">' +
    '<option value="major">major (7 notes)</option>' +
    '<option value="minor">natural minor (7 notes)</option>' +
    '<option value="pent">pentatonic (5 notes)</option>' +
    '</select></label>' +
    '</div>' +
    '<p id="galstatus" class="status"></p>' +
    '<div id="galfacts" class="card"></div>' +
    '<p class="fine">The village rooftops, the star dots and the scale steps are all made up by a dog. None of it is a map or a score (check).</p>';
  anchor.parentNode.insertBefore(sec, anchor);

  var cv = document.getElementById('gal');
  var c = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var st = document.getElementById('galstatus');
  var scaleSel = document.getElementById('galscale');
  var playBtn = document.getElementById('galplay');
  var factBox = document.getElementById('galfacts');

  var steps = {
    major: [0, 2, 4, 5, 7, 9, 11],
    minor: [0, 2, 3, 5, 7, 8, 10],
    pent: [0, 2, 4, 7, 9]
  };

  // a little made-up ridge of village rooftops
  var roofs = [];
  var x = 0;
  var seed = 11;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  while (x < W) {
    var w = 30 + rnd() * 40;
    var h = 14 + rnd() * 26;
    roofs.push({ x: x, w: w, h: h });
    x += w + 4;
  }

  var stars = [];
  for (var i = 0; i < 40; i++) {
    stars.push({ x: 15 + rnd() * (W - 30), y: 12 + rnd() * (H - 90), r: 0.8 + rnd() * 1.8 });
  }

  var lit = -1; // which star is lit right now
  var playing = false;
  var ctxAudio = null;

  function currentSteps() { return steps[scaleSel.value]; }

  // seven (or five) climbing stars, one per scale step, across the sky
  function climbPoints() {
    var n = currentSteps().length;
    var pts = [];
    for (var k = 0; k < n; k++) {
      pts.push({ x: 60 + k * ((W - 120) / Math.max(1, n - 1)), y: 140 - k * (90 / Math.max(1, n - 1)) });
    }
    return pts;
  }

  function draw() {
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#05081a'); g.addColorStop(1, '#17214a');
    c.fillStyle = g; c.fillRect(0, 0, W, H);

    c.fillStyle = '#cfd8ff';
    for (var i = 0; i < stars.length; i++) {
      c.globalAlpha = 0.6;
      c.beginPath(); c.arc(stars[i].x, stars[i].y, stars[i].r, 0, 6.283); c.fill();
    }
    c.globalAlpha = 1;

    var P = climbPoints();
    c.strokeStyle = 'rgba(255,233,168,0.6)'; c.lineWidth = 1.5;
    c.beginPath();
    for (var k = 0; k < P.length; k++) {
      if (k === 0) c.moveTo(P[k].x, P[k].y); else c.lineTo(P[k].x, P[k].y);
    }
    c.stroke();
    for (var j = 0; j < P.length; j++) {
      var on = (j === lit);
      c.fillStyle = on ? '#ffffff' : '#fff6d0';
      c.beginPath(); c.arc(P[j].x, P[j].y, on ? 9 : 5, 0, 6.283); c.fill();
      if (on) {
        c.strokeStyle = 'rgba(255,233,168,0.8)'; c.lineWidth = 2;
        c.beginPath(); c.arc(P[j].x, P[j].y, 15, 0, 6.283); c.stroke();
      }
      c.fillStyle = 'rgba(255,233,168,0.8)'; c.font = '11px Georgia'; c.textAlign = 'center';
      c.fillText(String(j + 1), P[j].x, P[j].y + 22);
    }

    // rooftops
    c.fillStyle = '#0a0d1c';
    for (var r = 0; r < roofs.length; r++) {
      var rf = roofs[r];
      c.beginPath();
      c.moveTo(rf.x, H);
      c.lineTo(rf.x, H - rf.h);
      c.lineTo(rf.x + rf.w / 2, H - rf.h - 14);
      c.lineTo(rf.x + rf.w, H - rf.h);
      c.lineTo(rf.x + rf.w, H);
      c.fill();
      if (r % 3 === 0) {
        c.fillStyle = '#ffd77a';
        c.fillRect(rf.x + rf.w / 2 - 2, H - rf.h + 4, 4, 5);
        c.fillStyle = '#0a0d1c';
      }
    }
  }

  function say(t) { st.textContent = t; }

  function freq(semi) {
    // start at a note I call A3 = 220 Hz (a normal choice, I think) (check)
    return 220 * Math.pow(2, semi / 12);
  }

  function beep(f, when, dur) {
    if (!ctxAudio) return;
    var o = ctxAudio.createOscillator();
    var gn = ctxAudio.createGain();
    o.type = 'triangle';
    o.frequency.value = f;
    gn.gain.setValueAtTime(0.0001, when);
    gn.gain.exponentialRampToValueAtTime(0.25, when + 0.02);
    gn.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(gn); gn.connect(ctxAudio.destination);
    o.start(when); o.stop(when + dur + 0.05);
  }

  function play() {
    if (playing) return;
    var s = currentSteps();
    var audioOk = true;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!ctxAudio && AC) ctxAudio = new AC();
      if (ctxAudio && ctxAudio.resume) ctxAudio.resume();
      if (!ctxAudio) audioOk = false;
    } catch (e) { audioOk = false; }

    playing = true;
    playBtn.disabled = true;
    var seq = s.concat([12]).concat(s.slice().reverse().slice(1)); // up, top note, back down
    // for lighting, map each note to a star index (top note lights the last star)
    var t0 = audioOk ? ctxAudio.currentTime + 0.1 : 0;
    var step = 0.4;
    seq.forEach(function (semi, i) {
      if (audioOk) beep(freq(semi), t0 + i * step, step * 0.9);
    });
    var n = 0;
    var up = s.length;
    function tick() {
      if (n >= seq.length) {
        lit = -1; draw(); playing = false; playBtn.disabled = false;
        say('Done. The sky went up the scale and came back down.' + (audioOk ? '' : ' (No sound here, but the stars lit up.)'));
        return;
      }
      var idx;
      if (n < up) idx = n;
      else if (n === up) idx = up - 1;
      else idx = up - 1 - (n - up);
      lit = Math.max(0, Math.min(up - 1, idx));
      draw();
      say('Star ' + (lit + 1) + ' of ' + up + '.');
      n++;
      setTimeout(tick, step * 1000);
    }
    tick();
  }

  var facts = [
    { t: 'Where is it?', b: 'A historical region of Eastern Europe, I think split between today\'s Poland and Ukraine. Borders moved a lot over the years (check).' },
    { t: 'Why the sky?', b: 'I imagine fewer bright lights in small villages and so a darker sky, but I do not know if that is true for the actual towns there now (check).' },
    { t: 'A name I half remember', b: 'Adam Frantisek Kollar (Kollar) was, I think, a scholar and librarian born around the 1700s who wrote about the Slavs and old songs (check). I do not know his exact connection to Galicia, so please look him up.' },
    { t: 'A scale', b: 'A scale is a ladder of notes. Major, natural minor and pentatonic are three ladders I can name; how people in Galicia would have sung them I do not know (check).' }
  ];

  function showFacts() {
    var html = '';
    for (var i = 0; i < facts.length; i++) {
      html += '<p><strong>' + facts[i].t + '</strong><br>' + facts[i].b + '</p>';
    }
    factBox.innerHTML = html;
  }

  playBtn.addEventListener('click', play);
  scaleSel.addEventListener('change', function () { lit = -1; draw(); say('Scale changed. Press play.'); });
  showFacts();
  draw();
  say('Pick a scale, then press play.');
})();
