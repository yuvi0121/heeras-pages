// Heera's minor-scale run: a mallet climbs and descends a minor scale, one note per step.
// Builds its own markup into #minor-run.
// index.html needs only <div id="minor-run"></div> and <script src="minor-run.js"></script>.
// Reuses quiz-box and quiz-opt classes. Semitone patterns are standard equal temperament.
(function () {
  var host = document.getElementById('minor-run');
  if (!host) return;

  var SCALES = [
    { id: 'major', name: 'Major', steps: [0, 2, 4, 5, 7, 9, 11, 12] },
    { id: 'natural', name: 'Natural minor', steps: [0, 2, 3, 5, 7, 8, 10, 12] },
    { id: 'harmonic', name: 'Harmonic minor', steps: [0, 2, 3, 5, 7, 8, 11, 12] },
    { id: 'melodic', name: 'Melodic minor (going up)', steps: [0, 2, 3, 5, 7, 9, 11, 12] }
  ];

  var ctx = null;
  function audio() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    return ctx;
  }
  function tone(semis, when, dur) {
    var ac = audio();
    if (!ac) return false;
    var f = 261.63 * Math.pow(2, semis / 12);
    var t0 = ac.currentTime + when;
    [[1, 0.22], [4, 0.03]].forEach(function (p) {
      var o = ac.createOscillator();
      var g = ac.createGain();
      o.type = 'sine';
      o.frequency.value = f * p[0];
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(p[1], t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t0);
      o.stop(t0 + dur + 0.1);
    });
    return true;
  }

  var h = document.createElement('h2');
  h.textContent = 'Minor-scale run';
  host.appendChild(h);

  var intro = document.createElement('p');
  intro.textContent = 'Pick a scale and press Run. A little mallet head hops up the bars and back down. Listen for how the third and sixth notes change between major and minor. Plain sine tones, not a real vibraphone.';
  host.appendChild(intro);

  var box = document.createElement('div');
  box.className = 'quiz-box';
  host.appendChild(box);

  var chosen = SCALES[0];
  var optsRow = document.createElement('div');
  box.appendChild(optsRow);

  var bars = document.createElement('div');
  bars.style.cssText = 'display:flex;gap:4px;margin:.8rem 0;align-items:flex-end;min-height:70px';
  box.appendChild(bars);

  var barEls = [];
  function buildBars() {
    bars.innerHTML = '';
    barEls = [];
    chosen.steps.forEach(function (s, i) {
      var d = document.createElement('div');
      d.style.cssText = 'flex:1;background:#2a3166;border:1px solid #3a4066;border-radius:4px 4px 0 0;text-align:center;font-size:.75rem;color:#ccd;transition:background .1s';
      d.style.height = (40 + (12 - (12 - s)) * 2) + 'px';
      d.textContent = s;
      bars.appendChild(d);
      barEls.push(d);
    });
  }

  SCALES.forEach(function (sc) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'quiz-opt';
    b.textContent = sc.name;
    b.addEventListener('click', function () {
      chosen = sc;
      var kids = optsRow.children;
      for (var i = 0; i < kids.length; i++) kids[i].style.outline = '';
      b.style.outline = '2px solid #ffd86b';
      buildBars();
      info.textContent = sc.name + ': steps from the start note, in semitones: ' + sc.steps.join(', ') + '.';
    });
    optsRow.appendChild(b);
  });
  optsRow.children[0].style.outline = '2px solid #ffd86b';

  var run = document.createElement('button');
  run.type = 'button';
  run.textContent = 'Run up and down';
  box.appendChild(run);

  var info = document.createElement('p');
  info.className = 'info';
  info.textContent = 'Major: steps from the start note, in semitones: ' + chosen.steps.join(', ') + '.';
  box.appendChild(info);

  var timers = [];
  run.addEventListener('click', function () {
    timers.forEach(clearTimeout);
    timers = [];
    var order = [];
    var n = chosen.steps.length;
    var i;
    for (i = 0; i < n; i++) order.push(i);
    for (i = n - 2; i >= 0; i--) order.push(i);
    var step = 0.32;
    var ok = true;
    order.forEach(function (idx, k) {
      var s = chosen.steps[idx];
      // melodic minor usually comes down as natural minor; Heera is unsure of this being universal *
      if (chosen.id === 'melodic' && k >= n) {
        s = SCALES[1].steps[idx];
      }
      if (!tone(s, k * step, 0.5)) ok = false;
      timers.push(setTimeout(function () {
        barEls.forEach(function (d) { d.style.background = '#2a3166'; });
        barEls[idx].style.background = '#ffd86b';
      }, k * step * 1000));
    });
    timers.push(setTimeout(function () {
      barEls.forEach(function (d) { d.style.background = '#2a3166'; });
    }, order.length * step * 1000 + 200));
    if (!ok) info.textContent = 'Sorry, this browser has no audio.';
  });

  buildBars();

  var note = document.createElement('p');
  note.className = 'small';
  note.textContent = 'Heera is unsure *: melodic minor is often taught going up with a raised sixth and seventh, and coming down like natural minor. Teachers and books differ, so check before trusting this.';
  host.appendChild(note);
})();
