// Heera's harder two-note drill: more intervals, plus a 'which one is wider?' round.
// Builds its own markup into #harder-drill.
// index.html needs only <div id="harder-drill"></div> and <script src="harder-drill.js"></script>.
// Intervals are standard equal-temperament semitone counts.
(function () {
  var host = document.getElementById('harder-drill');
  if (!host) return;

  var CHOICES = [
    { name: 'second', semis: 2 },
    { name: 'third', semis: 4 },
    { name: 'fourth', semis: 5 },
    { name: 'fifth', semis: 7 },
    { name: 'sixth', semis: 9 },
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
  function pair(low, high, when) {
    var a = tone(low, when, 1.2);
    var b = tone(high, when, 1.2);
    return a && b;
  }

  var h = document.createElement('h2');
  h.textContent = 'Harder drill';
  host.appendChild(h);

  var intro = document.createElement('p');
  intro.textContent = 'Six gaps this time, from a second up to an octave. Neighbouring gaps like fourth and fifth are easy to mix up, so do not worry about a low score. You can also try the wider-or-narrower round below.';
  host.appendChild(intro);

  // ---- Round A: name the gap (6 choices) ----
  var boxA = document.createElement('div');
  boxA.className = 'quiz-box';
  host.appendChild(boxA);

  var titleA = document.createElement('p');
  titleA.className = 'quiz-q';
  titleA.textContent = 'Round 1: name the gap';
  boxA.appendChild(titleA);

  var curA = null, lastA = null, triesA = 0, rightA = 0;

  var playA = document.createElement('button');
  playA.type = 'button';
  playA.textContent = 'Play a new pair';
  boxA.appendChild(playA);

  var againA = document.createElement('button');
  againA.type = 'button';
  againA.textContent = 'Hear it again';
  againA.style.marginLeft = '.5rem';
  boxA.appendChild(againA);

  var optsA = document.createElement('div');
  boxA.appendChild(optsA);

  var fbA = document.createElement('p');
  fbA.className = 'info';
  fbA.textContent = 'Press Play to start.';
  boxA.appendChild(fbA);

  var scoreA = document.createElement('p');
  scoreA.className = 'small';
  boxA.appendChild(scoreA);

  function updA() {
    scoreA.textContent = triesA === 0 ? '' : 'Score: ' + rightA + ' of ' + triesA + '.';
  }

  CHOICES.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'quiz-opt';
    b.textContent = 'A ' + c.name;
    b.addEventListener('click', function () {
      if (!curA) { fbA.textContent = 'Press Play first.'; return; }
      triesA++;
      if (c === curA) {
        rightA++;
        fbA.textContent = 'Right! It was a ' + curA.name + '.';
        b.classList.add('right');
      } else {
        fbA.textContent = 'Not quite. It was a ' + curA.name + '.';
        b.classList.add('wrong');
      }
      setTimeout(function () {
        b.classList.remove('right');
        b.classList.remove('wrong');
      }, 900);
      curA = null;
      updA();
    });
    optsA.appendChild(b);
  });

  playA.addEventListener('click', function () {
    curA = CHOICES[Math.floor(Math.random() * CHOICES.length)];
    var low = Math.floor(Math.random() * 6);
    lastA = { low: low, high: low + curA.semis };
    var ok = pair(lastA.low, lastA.high, 0);
    fbA.textContent = ok ? 'Listen... which gap was that?' : 'Sorry, this browser has no audio.';
  });
  againA.addEventListener('click', function () {
    if (lastA) pair(lastA.low, lastA.high, 0);
  });

  // ---- Round B: which pair was wider? ----
  var boxB = document.createElement('div');
  boxB.className = 'quiz-box';
  boxB.style.marginTop = '.8rem';
  host.appendChild(boxB);

  var titleB = document.createElement('p');
  titleB.className = 'quiz-q';
  titleB.textContent = 'Round 2: which pair was wider?';
  boxB.appendChild(titleB);

  var curB = null, lastB = null, triesB = 0, rightB = 0;

  var playB = document.createElement('button');
  playB.type = 'button';
  playB.textContent = 'Play two pairs';
  boxB.appendChild(playB);

  var againB = document.createElement('button');
  againB.type = 'button';
  againB.textContent = 'Hear them again';
  againB.style.marginLeft = '.5rem';
  boxB.appendChild(againB);

  var optsB = document.createElement('div');
  boxB.appendChild(optsB);

  var fbB = document.createElement('p');
  fbB.className = 'info';
  fbB.textContent = 'You will hear pair one, then pair two.';
  boxB.appendChild(fbB);

  var scoreB = document.createElement('p');
  scoreB.className = 'small';
  boxB.appendChild(scoreB);

  function updB() {
    scoreB.textContent = triesB === 0 ? '' : 'Score: ' + rightB + ' of ' + triesB + '.';
  }

  function playPairs(p) {
    var a = pair(p.l1, p.h1, 0);
    var b = pair(p.l2, p.h2, 1.6);
    return a && b;
  }

  ['The first pair', 'The second pair'].forEach(function (label, idx) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'quiz-opt';
    b.textContent = label + ' was wider';
    b.addEventListener('click', function () {
      if (!curB) { fbB.textContent = 'Press Play first.'; return; }
      triesB++;
      if (idx === curB.widerIs) {
        rightB++;
        fbB.textContent = 'Right!';
        b.classList.add('right');
      } else {
        fbB.textContent = 'Not quite. The ' + (curB.widerIs === 0 ? 'first' : 'second') + ' pair was wider.';
        b.classList.add('wrong');
      }
      setTimeout(function () {
        b.classList.remove('right');
        b.classList.remove('wrong');
      }, 900);
      curB = null;
      updB();
    });
    optsB.appendChild(b);
  });

  playB.addEventListener('click', function () {
    var i = Math.floor(Math.random() * CHOICES.length);
    var j = i;
    while (j === i) j = Math.floor(Math.random() * CHOICES.length);
    var s1 = CHOICES[i].semis, s2 = CHOICES[j].semis;
    var l1 = Math.floor(Math.random() * 6);
    var l2 = Math.floor(Math.random() * 6);
    lastB = { l1: l1, h1: l1 + s1, l2: l2, h2: l2 + s2 };
    curB = { widerIs: s1 > s2 ? 0 : 1 };
    var ok = playPairs(lastB);
    fbB.textContent = ok ? 'Listen... which pair was wider?' : 'Sorry, this browser has no audio.';
  });
  againB.addEventListener('click', function () {
    if (lastB) playPairs(lastB);
  });

  var note = document.createElement('p');
  note.className = 'small';
  note.textContent = 'Plain sine tones, not real vibraphone bars. Ear games only, not a lesson. The gap-to-name mapping is the usual one; a teacher may say it differently *.';
  host.appendChild(note);
})();
