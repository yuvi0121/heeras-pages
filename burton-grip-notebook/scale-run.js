// Heera's scale-run drill. Builds its own markup into #scale-run.
// index.html needs only <div id="scale-run"></div> and <script src="scale-run.js"></script>.
// Idea: hear a short run of notes going up a major scale, then say how many steps it climbed.
// Major scale steps in semitones from the root: 0 2 4 5 7 9 11 12 (equal temperament).
(function () {
  var host = document.getElementById('scale-run');
  if (!host) return;

  var MAJOR = [0, 2, 4, 5, 7, 9, 11, 12];
  var NAMES = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'];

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
    var o = ac.createOscillator();
    var g = ac.createGain();
    o.type = 'sine';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.25, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(ac.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.1);
    return true;
  }

  var h = document.createElement('h2');
  h.textContent = 'Scale-run drill';
  host.appendChild(h);

  var intro = document.createElement('p');
  intro.textContent = 'A hand with four mallets often runs up a scale, one note after another. Press Play to hear a short run up the C major scale, then guess how many steps it climbed. A step here means one note of the scale.';
  host.appendChild(intro);

  var box = document.createElement('div');
  box.className = 'quiz-box';
  host.appendChild(box);

  var steps = null;
  var tries = 0;
  var right = 0;

  var playBtn = document.createElement('button');
  playBtn.type = 'button';
  playBtn.textContent = 'Play a run';
  box.appendChild(playBtn);

  var again = document.createElement('button');
  again.type = 'button';
  again.textContent = 'Hear it again';
  again.style.marginLeft = '.5rem';
  box.appendChild(again);

  var opts = document.createElement('div');
  box.appendChild(opts);

  var fb = document.createElement('p');
  fb.className = 'info';
  fb.textContent = 'Press Play to start.';
  box.appendChild(fb);

  var score = document.createElement('p');
  score.className = 'small';
  box.appendChild(score);

  function updateScore() {
    score.textContent = tries === 0 ? '' : 'Score: ' + right + ' of ' + tries + '.';
  }

  function playRun(n) {
    var ok = true;
    for (var i = 0; i <= n; i++) {
      ok = tone(MAJOR[i], i * 0.4, 0.9) && ok;
    }
    return ok;
  }

  [2, 3, 4, 5, 6, 7].forEach(function (n) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'quiz-opt';
    b.textContent = n + ' steps';
    b.addEventListener('click', function () {
      if (steps === null) { fb.textContent = 'Press Play first.'; return; }
      tries++;
      if (n === steps) {
        right++;
        fb.textContent = 'Right! It climbed ' + steps + ' steps, from C to ' + NAMES[steps] + '.';
        b.classList.add('right');
      } else {
        fb.textContent = 'Not quite. It climbed ' + steps + ' steps, from C to ' + NAMES[steps] + '.';
        b.classList.add('wrong');
      }
      setTimeout(function () {
        b.classList.remove('right');
        b.classList.remove('wrong');
      }, 900);
      steps = null;
      updateScore();
    });
    opts.appendChild(b);
  });

  var lastSteps = null;
  playBtn.addEventListener('click', function () {
    steps = 2 + Math.floor(Math.random() * 6);
    lastSteps = steps;
    var ok = playRun(steps);
    fb.textContent = ok ? 'Listen... how many steps was that?' : 'Sorry, this browser has no audio.';
  });
  again.addEventListener('click', function () {
    if (lastSteps !== null) playRun(lastSteps);
  });

  var note = document.createElement('p');
  note.className = 'small';
  note.textContent = 'These are plain tones, not vibraphone bars. Heera made up this game; it is an ear warm-up, not a method from any teacher.';
  host.appendChild(note);
})();
