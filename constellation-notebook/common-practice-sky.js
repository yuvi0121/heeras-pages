(function () {
  'use strict';

  // Common practice sky: five stars, each a chord in C major. Tap to hear, or play a cadence.
  var CHORDS = [
    { name: 'I',  notes: [261.63, 329.63, 392.00] },
    { name: 'IV', notes: [349.23, 440.00, 523.25] },
    { name: 'V',  notes: [392.00, 493.88, 587.33] },
    { name: 'V7', notes: [392.00, 493.88, 587.33, 698.46] },
    { name: 'I',  notes: [261.63, 329.63, 392.00, 523.25] }
  ];
  var CADENCES = {
    authentic: [3, 4],
    plagal: [1, 4]
  };
  var FACTS = [
    'The common practice period is often said to run roughly from 1600 to 1900 (check).',
    'Music in it leans on major and minor keys and chords that pull toward a home chord (check).',
    'A cadence is a stock ending, like a full stop in a sentence (check).',
    'An authentic cadence goes from the V chord (or V7) to I; a plagal one goes IV to I (check).',
    'V7 is V with an extra note on top that makes the pull to I stronger (check).'
  ];

  var audio = null;
  var timers = [];
  var lit = -1;
  var thread = [];

  function getAudio() {
    if (!audio) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audio = new AC();
    }
    if (audio.state === 'suspended' && audio.resume) audio.resume();
    return audio;
  }

  function playChord(i) {
    var a = getAudio();
    if (!a) return;
    var now = a.currentTime;
    CHORDS[i].notes.forEach(function (f) {
      var o = a.createOscillator();
      var g = a.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.12, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
      o.connect(g);
      g.connect(a.destination);
      o.start(now);
      o.stop(now + 0.95);
    });
  }

  var section = document.createElement('section');
  section.className = 'card';
  section.style.cssText = 'margin:1.5em 0;padding:1em;border:1px solid #556;border-radius:10px;background:#0c1022;color:#dde;';

  var h = document.createElement('h2');
  h.textContent = '14. Chords in the common practice sky';
  section.appendChild(h);

  var p = document.createElement('p');
  p.textContent = 'Five stars, five chords in C major. Tap a star to hear it, or play a stock ending (a cadence).';
  section.appendChild(p);

  var canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 200;
  canvas.style.cssText = 'width:100%;max-width:640px;height:auto;display:block;background:#05081a;border-radius:8px;touch-action:manipulation;';
  section.appendChild(canvas);

  var status = document.createElement('p');
  status.textContent = 'Tap a star.';
  status.setAttribute('aria-live', 'polite');
  section.appendChild(status);

  var row = document.createElement('div');
  row.style.cssText = 'display:flex;gap:.5em;flex-wrap:wrap;margin:.5em 0;';
  function mkBtn(label, fn) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'padding:.5em .9em;font-size:1em;';
    b.addEventListener('click', fn);
    row.appendChild(b);
    return b;
  }
  mkBtn('Play authentic (V7 then I)', function () { runCadence('authentic'); });
  mkBtn('Play plagal (IV then I)', function () { runCadence('plagal'); });
  mkBtn('Clear', function () { stopAll(); lit = -1; thread = []; status.textContent = 'Cleared.'; draw(); });
  section.appendChild(row);

  var fh = document.createElement('h3');
  fh.textContent = 'Shaky facts (check them)';
  section.appendChild(fh);
  var ul = document.createElement('ul');
  FACTS.forEach(function (t) {
    var li = document.createElement('li');
    li.textContent = t;
    ul.appendChild(li);
  });
  section.appendChild(ul);

  var ctx = canvas.getContext('2d');
  var W = canvas.width, H = canvas.height;
  function starX(i) { return 70 + i * ((W - 140) / (CHORDS.length - 1)); }
  function starY(i) { return 110 + Math.sin(i * 1.3) * 30; }

  function drawStar(x, y, r, on) {
    ctx.beginPath();
    for (var k = 0; k < 10; k++) {
      var ang = -Math.PI / 2 + k * Math.PI / 5;
      var rad = (k % 2 === 0) ? r : r * 0.45;
      var px = x + Math.cos(ang) * rad, py = y + Math.sin(ang) * rad;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = on ? '#ffe27a' : '#6b7399';
    ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#05081a';
    ctx.fillRect(0, 0, W, H);
    if (thread.length > 1) {
      ctx.strokeStyle = 'rgba(255,226,122,0.7)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      thread.forEach(function (i, n) {
        if (n === 0) ctx.moveTo(starX(i), starY(i)); else ctx.lineTo(starX(i), starY(i));
      });
      ctx.stroke();
    }
    for (var i = 0; i < CHORDS.length; i++) {
      drawStar(starX(i), starY(i), i === lit ? 20 : 15, i === lit);
      ctx.fillStyle = '#dde';
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(CHORDS[i].name, starX(i), starY(i) + 38);
    }
  }

  function stopAll() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function hit(i) {
    lit = i;
    thread.push(i);
    if (thread.length > 8) thread.shift();
    playChord(i);
    status.textContent = 'Chord ' + CHORDS[i].name + '.';
    draw();
  }

  function runCadence(name) {
    stopAll();
    thread = [];
    var seq = CADENCES[name];
    seq.forEach(function (idx, n) {
      timers.push(setTimeout(function () { hit(idx); }, n * 900));
    });
    timers.push(setTimeout(function () {
      status.textContent = (name === 'authentic' ? 'Authentic' : 'Plagal') + ' cadence done. Home.';
    }, seq.length * 900));
  }

  canvas.addEventListener('click', function (e) {
    var rect = canvas.getBoundingClientRect();
    var mx = (e.clientX - rect.left) * (W / rect.width);
    var my = (e.clientY - rect.top) * (H / rect.height);
    for (var i = 0; i < CHORDS.length; i++) {
      var dx = mx - starX(i), dy = my - starY(i);
      if (dx * dx + dy * dy < 28 * 28) { stopAll(); hit(i); return; }
    }
  });

  draw();

  var secs = document.querySelectorAll('section');
  var last = secs.length ? secs[secs.length - 1] : null;
  if (last && last.parentNode) last.parentNode.insertBefore(section, last);
  else document.body.appendChild(section);
})();
