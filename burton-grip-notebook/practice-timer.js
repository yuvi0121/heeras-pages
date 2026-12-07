// Heera's practice-and-rest timer card. Standalone: builds its own markup into #practice-timer.
// index.html needs only <div id="practice-timer"></div> and <script src="practice-timer.js"></script>.
// Reuses quiz-box and quiz-opt classes. Not medical advice; starred things are unsure.
(function () {
  var host = document.getElementById('practice-timer');
  if (!host) return;

  var h = document.createElement('h2');
  h.textContent = 'Practice, then rest';
  host.appendChild(h);

  var intro = document.createElement('p');
  intro.textContent = 'Many teachers suggest short bursts of playing with breaks, so the hands do not get tired or sore. Pick a burst length and a rest length, press Start, and the card counts down. The numbers are only a toy starting point, not advice. * If a hand hurts, stop and ask a real teacher or doctor.';
  host.appendChild(intro);

  var box = document.createElement('div');
  box.className = 'quiz-box';
  host.appendChild(box);

  var playMin = 10;
  var restMin = 2;

  function makeSlider(label, min, max, val, onchange) {
    var lab = document.createElement('label');
    var span = document.createElement('span');
    span.textContent = val;
    lab.textContent = label + ': ';
    lab.appendChild(span);
    lab.appendChild(document.createTextNode(' min'));
    var sl = document.createElement('input');
    sl.type = 'range';
    sl.min = min;
    sl.max = max;
    sl.value = val;
    sl.setAttribute('aria-label', label);
    sl.addEventListener('input', function () {
      span.textContent = sl.value;
      onchange(Number(sl.value));
    });
    box.appendChild(lab);
    box.appendChild(sl);
    return sl;
  }

  var s1 = makeSlider('Play burst', 1, 30, playMin, function (v) { playMin = v; if (!timer) reset(); });
  var s2 = makeSlider('Rest', 1, 10, restMin, function (v) { restMin = v; if (!timer) reset(); });

  var phaseEl = document.createElement('p');
  phaseEl.className = 'info';
  box.appendChild(phaseEl);

  var clock = document.createElement('p');
  clock.style.fontSize = '2rem';
  clock.style.margin = '.3rem 0';
  box.appendChild(clock);

  var startBtn = document.createElement('button');
  startBtn.type = 'button';
  startBtn.className = 'quiz-opt';
  startBtn.textContent = 'Start';
  box.appendChild(startBtn);

  var resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.className = 'quiz-opt';
  resetBtn.textContent = 'Reset';
  box.appendChild(resetBtn);

  var timer = null;
  var phase = 'play';
  var left = 0;
  var rounds = 0;

  function fmt(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function draw() {
    clock.textContent = fmt(left);
    if (phase === 'play') {
      phaseEl.textContent = 'Playing. Round ' + (rounds + 1) + '. Keep the squeeze light.';
    } else {
      phaseEl.textContent = 'Resting. Shake out your hands, drink some water. (Dogs: stretch, play bow.)';
    }
  }

  function beep() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ac = new AC();
      var o = ac.createOscillator();
      var g = ac.createGain();
      o.frequency.value = 660;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.2, ac.currentTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.5);
      o.connect(g);
      g.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + 0.6);
    } catch (e) {}
  }

  function tick() {
    left -= 1;
    if (left <= 0) {
      beep();
      if (phase === 'play') {
        phase = 'rest';
        left = restMin * 60;
      } else {
        phase = 'play';
        rounds += 1;
        left = playMin * 60;
      }
    }
    draw();
  }

  function reset() {
    if (timer) { clearInterval(timer); timer = null; }
    phase = 'play';
    rounds = 0;
    left = playMin * 60;
    startBtn.textContent = 'Start';
    draw();
  }

  startBtn.addEventListener('click', function () {
    if (timer) {
      clearInterval(timer);
      timer = null;
      startBtn.textContent = 'Resume';
    } else {
      timer = setInterval(tick, 1000);
      startBtn.textContent = 'Pause';
    }
  });
  resetBtn.addEventListener('click', reset);

  reset();

  var more = document.createElement('p');
  more.className = 'small';
  more.textContent = 'Heera unsure list: the best burst length for a beginner *; whether short rests really prevent soreness *; how this should change for hands with arthritis * (ask a hand therapist). The sliders just let you play with the numbers.';
  host.appendChild(more);
})();
