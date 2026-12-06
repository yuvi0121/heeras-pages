// Heera's two-note drill. Builds its own markup into #drill.
// index.html needs only <div id="drill"></div> and <script src="drill.js"></script>.
// Idea: hear one interval (two notes at once), guess which one it was.
// The intervals are standard equal-temperament semitone counts.
(function () {
  var host = document.getElementById('drill');
  if (!host) return;

  var CHOICES = [
    { name: 'third', semis: 4 },
    { name: 'fifth', semis: 7 },
    { name: 'octave', semis: 12 }
  ];

  var ctx = null;
  function audio() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    return ctx;
  }
  function playPair(lowSemis, highSemis) {
    var ac = audio();
    if (!ac) return false;
    var base = 261.63; // C4
    [lowSemis, highSemis].forEach(function (s) {
      var f = base * Math.pow(2, s / 12);
      var t0 = ac.currentTime;
      var o = ac.createOscillator();
      var g = ac.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.25, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.4);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t0);
      o.stop(t0 + 1.5);
    });
    return true;
  }

  var h = document.createElement('h2');
  h.textContent = 'Two-note drill';
  host.appendChild(h);

  var intro = document.createElement('p');
  intro.textContent = 'A four-mallet player changes the gap between two mallets all the time. Here is a tiny ear test: press Play, then guess the gap. Only three gaps are used, so it is a gentle start.';
  host.appendChild(intro);

  var box = document.createElement('div');
  box.className = 'quiz-box';
  host.appendChild(box);

  var current = null;
  var tries = 0;
  var right = 0;

  var playBtn = document.createElement('button');
  playBtn.type = 'button';
  playBtn.textContent = 'Play a new pair';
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

  CHOICES.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'quiz-opt';
    b.textContent = 'A ' + c.name;
    b.addEventListener('click', function () {
      if (!current) { fb.textContent = 'Press Play first.'; return; }
      tries++;
      if (c === current) {
        right++;
        fb.textContent = 'Right! It was a ' + current.name + '.';
        b.classList.add('right');
      } else {
        fb.textContent = 'Not quite. It was a ' + current.name + '.';
        b.classList.add('wrong');
      }
      setTimeout(function () {
        b.classList.remove('right');
        b.classList.remove('wrong');
      }, 900);
      current = null;
      updateScore();
    });
    opts.appendChild(b);
  });

  var last = null;
  playBtn.addEventListener('click', function () {
    current = CHOICES[Math.floor(Math.random() * CHOICES.length)];
    // random low note within the lower octave so it is not always C
    var low = Math.floor(Math.random() * 8);
    last = { low: low, high: low + current.semis };
    var ok = playPair(last.low, last.high);
    fb.textContent = ok ? 'Listen... which gap was that?' : 'Sorry, this browser has no audio.';
  });
  again.addEventListener('click', function () {
    if (last) playPair(last.low, last.high);
  });

  var note = document.createElement('p');
  note.className = 'small';
  note.textContent = 'Real vibraphone bars ring longer and sound different from these plain tones. Treat this as an ear game, not a lesson.';
  host.appendChild(note);
})();
