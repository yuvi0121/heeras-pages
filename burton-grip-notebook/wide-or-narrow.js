// Heera's wider-or-narrower round. Standalone: builds its own markup into #wide-narrow.
// index.html needs only <div id="wide-narrow"></div> and <script src="wide-or-narrow.js"></script>.
// Two pairs of notes play one after the other; guess which pair had the wider gap.
// Gaps are standard equal-temperament semitone counts. Reuses quiz-box and quiz-opt classes.
(function () {
  var host = document.getElementById('wide-narrow');
  if (!host) return;

  var GAPS = [2, 4, 5, 7, 9, 12]; // second .. octave in semitones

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
  function pair(low, gap, when) {
    var a = tone(low, when, 1.0);
    var b = tone(low + gap, when, 1.0);
    return a && b;
  }

  var h = document.createElement('h2');
  h.textContent = 'Wider or narrower?';
  host.appendChild(h);

  var intro = document.createElement('p');
  intro.textContent = 'You will hear two pairs of notes, one after the other. Which pair has the wider gap? This is how a four-mallet player judges a hand span by ear. It is easier than naming the gap, so it is a nice warm-up.';
  host.appendChild(intro);

  var box = document.createElement('div');
  box.className = 'quiz-box';
  host.appendChild(box);

  var cur = null; // { a: gap, b: gap, lowA, lowB }
  var tries = 0, right = 0;

  var playBtn = document.createElement('button');
  playBtn.type = 'button';
  playBtn.textContent = 'Play two pairs';
  box.appendChild(playBtn);

  var again = document.createElement('button');
  again.type = 'button';
  again.textContent = 'Hear them again';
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

  function playCur() {
    if (!cur) return false;
    var ok1 = pair(cur.lowA, cur.a, 0);
    var ok2 = pair(cur.lowB, cur.b, 1.4);
    return ok1 && ok2;
  }

  var answered = true;

  [['First pair was wider', 'a'], ['Second pair was wider', 'b']].forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'quiz-opt';
    b.textContent = c[0];
    b.addEventListener('click', function () {
      if (!cur || answered) { fb.textContent = 'Press Play first.'; return; }
      answered = true;
      tries++;
      var wider = cur.a > cur.b ? 'a' : 'b';
      if (c[1] === wider) {
        right++;
        fb.textContent = 'Right! Gaps were ' + cur.a + ' and ' + cur.b + ' semitones.';
        b.classList.add('right');
      } else {
        fb.textContent = 'Not quite. Gaps were ' + cur.a + ' and ' + cur.b + ' semitones.';
        b.classList.add('wrong');
      }
      setTimeout(function () {
        b.classList.remove('right');
        b.classList.remove('wrong');
      }, 900);
      updateScore();
    });
    opts.appendChild(b);
  });

  playBtn.addEventListener('click', function () {
    var i = Math.floor(Math.random() * GAPS.length);
    var j = Math.floor(Math.random() * GAPS.length);
    while (j === i) j = Math.floor(Math.random() * GAPS.length);
    cur = {
      a: GAPS[i],
      b: GAPS[j],
      lowA: Math.floor(Math.random() * 6),
      lowB: Math.floor(Math.random() * 6)
    };
    answered = false;
    var ok = playCur();
    fb.textContent = ok ? 'Listen... which pair was wider?' : 'Sorry, this browser has no audio.';
  });
  again.addEventListener('click', function () {
    if (cur) playCur();
  });

  var note = document.createElement('p');
  note.className = 'small';
  note.textContent = 'Starting notes are picked at random, so a higher pair is not always wider. Listen to the distance, not the height.';
  host.appendChild(note);
})();
