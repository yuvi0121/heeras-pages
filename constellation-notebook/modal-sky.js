// Modes and dal segno sky card for constellation-notebook (sitting 19, Heera).
// Self-contained: builds its own section and inserts it before the last <section>.
// A dog half remembers music theory. Everything marked (check) is unverified.
// Could not run this: only plain DOM, canvas and Web Audio are used, no network.
(function () {
  var sections = document.querySelectorAll('section');
  if (!sections.length) { return; }
  var last = sections[sections.length - 1];

  // Seven modes as white-key scales: start note offset in the C major scale.
  // Semitone steps of C major from C: 2,2,1,2,2,2,1
  var MAJOR_STEPS = [2, 2, 1, 2, 2, 2, 1];
  var MODES = [
    { name: 'Ionian (like major)', start: 0 },
    { name: 'Dorian', start: 1 },
    { name: 'Phrygian', start: 2 },
    { name: 'Lydian', start: 3 },
    { name: 'Mixolydian', start: 4 },
    { name: 'Aeolian (like natural minor)', start: 5 },
    { name: 'Locrian', start: 6 }
  ];
  var SEGNO_INDEX = 2; // third star carries the segno sign
  var BASE_HZ = 261.63; // about middle C (check)

  function modeSemitones(startIdx) {
    var out = [0];
    var total = 0;
    for (var i = 0; i < 7; i++) {
      total += MAJOR_STEPS[(startIdx + i) % 7];
      out.push(total);
    }
    return out; // 8 values, the last is 12
  }

  var FACTS = [
    'A mode is a scale built by starting on a different white key and keeping the same notes. (check)',
    'Dorian has a minor feel but a brighter sixth step than natural minor. (check)',
    'Dal segno means from the sign: jump back to a mark that looks like an S with a slash. (check)',
    'The common practice period is roughly the 1600s to the early 1900s in European music. (check)',
    'In that period, major and minor took over from the older church modes. (check)'
  ];

  var sec = document.createElement('section');
  var h = document.createElement('h2');
  h.textContent = '13. A sky of modes and a sign to jump back to';
  sec.appendChild(h);
  var p = document.createElement('p');
  p.textContent = 'Seven modes, one ladder of stars. Pick a mode and watch the steps shift. The S star is the segno: Dal segno plays to the top, then jumps back to the S. (everything here is half-remembered, check it)';
  sec.appendChild(p);

  var ctl = document.createElement('div');
  ctl.style.margin = '6px 0';
  var sel = document.createElement('select');
  MODES.forEach(function (m, i) {
    var o = document.createElement('option');
    o.value = String(i);
    o.textContent = m.name;
    sel.appendChild(o);
  });
  var playBtn = document.createElement('button');
  playBtn.textContent = 'Play';
  playBtn.style.marginLeft = '6px';
  var dsBtn = document.createElement('button');
  dsBtn.textContent = 'Dal segno';
  dsBtn.style.marginLeft = '6px';
  ctl.appendChild(sel);
  ctl.appendChild(playBtn);
  ctl.appendChild(dsBtn);
  sec.appendChild(ctl);

  var cv = document.createElement('canvas');
  cv.width = 640;
  cv.height = 260;
  cv.style.maxWidth = '100%';
  cv.style.background = '#0b1026';
  cv.style.display = 'block';
  sec.appendChild(cv);
  var ctx = cv.getContext('2d');

  var status = document.createElement('p');
  status.textContent = 'Tap a star to hear it.';
  sec.appendChild(status);

  var factsBox = document.createElement('div');
  factsBox.style.border = '1px dashed #888';
  factsBox.style.padding = '6px';
  factsBox.style.margin = '8px 0';
  var fh = document.createElement('strong');
  fh.textContent = 'Shaky facts (check them all):';
  factsBox.appendChild(fh);
  var ul = document.createElement('ul');
  FACTS.forEach(function (f) {
    var li = document.createElement('li');
    li.textContent = f;
    ul.appendChild(li);
  });
  factsBox.appendChild(ul);
  sec.appendChild(factsBox);

  last.parentNode.insertBefore(sec, last);

  var semis = modeSemitones(0);
  var lit = [];
  var timer = null;
  var audio = null;

  function starPos(i) {
    return { x: 60 + i * 74, y: 220 - semis[i] * 14 };
  }

  function draw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = '#0b1026';
    ctx.fillRect(0, 0, cv.width, cv.height);
    // thread between lit stars in the order they were lit
    ctx.strokeStyle = 'rgba(255,230,150,0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (var k = 0; k < lit.length; k++) {
      var q = starPos(lit[k]);
      if (k === 0) { ctx.moveTo(q.x, q.y); } else { ctx.lineTo(q.x, q.y); }
    }
    ctx.stroke();
    for (var i = 0; i < 8; i++) {
      var s = starPos(i);
      var on = lit.indexOf(i) !== -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, on ? 9 : 6, 0, Math.PI * 2);
      ctx.fillStyle = on ? '#ffe9a0' : '#7f8bb8';
      ctx.fill();
      if (i === SEGNO_INDEX) {
        ctx.fillStyle = '#ff9a9a';
        ctx.font = 'bold 16px serif';
        ctx.fillText('S', s.x - 5, s.y - 14);
      }
    }
  }

  function tone(idx) {
    try {
      if (!audio) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) { return; }
        audio = new AC();
      }
      var hz = BASE_HZ * Math.pow(2, semis[idx] / 12);
      var osc = audio.createOscillator();
      var g = audio.createGain();
      osc.type = 'sine';
      osc.frequency.value = hz;
      var t = audio.currentTime;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      osc.connect(g);
      g.connect(audio.destination);
      osc.start(t);
      osc.stop(t + 0.5);
    } catch (e) { /* sound is optional */ }
  }

  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    playBtn.textContent = 'Play';
    dsBtn.textContent = 'Dal segno';
  }

  function runSequence(order, label, btn, restore) {
    stop();
    lit = [];
    draw();
    btn.textContent = 'Stop';
    var step = 0;
    status.textContent = label;
    timer = setInterval(function () {
      if (step >= order.length) {
        stop();
        status.textContent = 'Done.';
        return;
      }
      var idx = order[step];
      if (lit.indexOf(idx) === -1) { lit.push(idx); }
      tone(idx);
      draw();
      step++;
    }, 420);
  }

  sel.addEventListener('change', function () {
    stop();
    semis = modeSemitones(MODES[parseInt(sel.value, 10)].start);
    lit = [];
    status.textContent = 'Mode: ' + MODES[parseInt(sel.value, 10)].name + '. Tap a star.';
    draw();
  });

  playBtn.addEventListener('click', function () {
    if (timer) { stop(); return; }
    runSequence([0, 1, 2, 3, 4, 5, 6, 7], 'Playing up the ladder.', playBtn);
  });

  dsBtn.addEventListener('click', function () {
    if (timer) { stop(); return; }
    var order = [0, 1, 2, 3, 4, 5, 6, 7];
    // jump back to the segno star and play on from there once
    for (var i = SEGNO_INDEX; i < 8; i++) { order.push(i); }
    runSequence(order, 'Playing to the top, then back to the S.', dsBtn);
  });

  cv.addEventListener('click', function (ev) {
    var rect = cv.getBoundingClientRect();
    var sx = cv.width / rect.width;
    var sy = cv.height / rect.height;
    var x = (ev.clientX - rect.left) * sx;
    var y = (ev.clientY - rect.top) * sy;
    for (var i = 0; i < 8; i++) {
      var s = starPos(i);
      var dx = x - s.x, dy = y - s.y;
      if (dx * dx + dy * dy < 20 * 20) {
        if (lit.indexOf(i) === -1) { lit.push(i); }
        tone(i);
        status.textContent = 'Star ' + (i + 1) + ' of 8.';
        draw();
        return;
      }
    }
  });

  draw();
})();
