// Heera's color-of-keys card. Standalone: builds its own markup into #color-keys.
// index.html needs only <div id="color-keys"></div> and <script src="color-of-keys.js"></script>.
// Idea: a rainbow of eight bars, one per note of a scale. Press a bar to hear it, or press
// "Two mallets" to hear the two notes a grip would sound together at a chosen gap.
// Color-and-sound pairings here are a dog's toy, not a rule. Some people (synesthetes) report
// color for sound, but there is no agreed note-to-color map. *
(function () {
  var host = document.getElementById('color-keys');
  if (!host) return;

  var h = document.createElement('h2');
  h.textContent = 'A rainbow of keys *';
  host.appendChild(h);

  var intro = document.createElement('p');
  intro.textContent = 'Seven colors in a rainbow, seven different notes in a major scale, and an eighth to come home. Heera lined them up just for fun. Color psychology says colors can nudge a mood (warm colors feel lively, cool ones calm), but how strong that is and whether it holds for everyone is argued about. *';
  host.appendChild(intro);

  var box = document.createElement('div');
  box.className = 'quiz-box';
  host.appendChild(box);

  // Rainbow order red..violet, then red again for the octave. Semitone offsets of a major scale.
  var KEYS = [
    { n: 'C', s: 0,  c: '#d94a4a' },
    { n: 'D', s: 2,  c: '#e8923a' },
    { n: 'E', s: 4,  c: '#e8d23a' },
    { n: 'F', s: 5,  c: '#4aa85a' },
    { n: 'G', s: 7,  c: '#4a8ad9' },
    { n: 'A', s: 9,  c: '#5a4ab0' },
    { n: 'B', s: 11, c: '#a04ab0' },
    { n: 'C', s: 12, c: '#d94a4a' }
  ];

  var ctx = null;
  function audio() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(semis, when, dur) {
    var a = audio();
    if (!a) return;
    var f = 261.63 * Math.pow(2, semis / 12); // middle C = 261.63 Hz
    var o = a.createOscillator();
    var g = a.createGain();
    o.type = 'triangle';
    o.frequency.value = f;
    var t = a.currentTime + (when || 0);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.6));
    o.connect(g);
    g.connect(a.destination);
    o.start(t);
    o.stop(t + (dur || 0.6) + 0.05);
  }

  var row = document.createElement('div');
  row.style.display = 'flex';
  row.style.gap = '4px';
  row.style.flexWrap = 'wrap';
  box.appendChild(row);

  var bars = [];
  KEYS.forEach(function (k, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'quiz-opt';
    b.textContent = k.n;
    b.setAttribute('aria-label', 'play note ' + k.n);
    b.style.background = k.c;
    b.style.color = '#fff';
    b.style.minWidth = '2.6rem';
    b.style.minHeight = '5rem';
    b.style.border = '2px solid transparent';
    b.addEventListener('click', function () {
      tone(k.s, 0, 0.7);
      flash(i);
      info.textContent = 'Note ' + k.n + ', ' + k.s + ' semitone' + (k.s === 1 ? '' : 's') + ' above the first C.';
    });
    row.appendChild(b);
    bars.push(b);
  });

  function flash(i) {
    var b = bars[i];
    b.style.borderColor = '#ffd86b';
    setTimeout(function () { b.style.borderColor = 'transparent'; }, 350);
  }

  var lab = document.createElement('label');
  lab.textContent = 'Mallet gap (steps apart): ';
  var val = document.createElement('span');
  val.textContent = '2';
  lab.appendChild(val);
  box.appendChild(lab);

  var sl = document.createElement('input');
  sl.type = 'range';
  sl.min = 1;
  sl.max = 7;
  sl.value = 2;
  sl.setAttribute('aria-label', 'mallet gap in scale steps');
  box.appendChild(sl);
  sl.addEventListener('input', function () { val.textContent = sl.value; });

  var go = document.createElement('button');
  go.type = 'button';
  go.className = 'quiz-opt';
  go.textContent = 'Two mallets';
  box.appendChild(go);

  var info = document.createElement('p');
  info.className = 'info';
  info.textContent = 'Press a colored key, or press Two mallets for two keys at once.';
  box.appendChild(info);

  go.addEventListener('click', function () {
    var gap = Number(sl.value);
    // pick a random starting key so there is something to land on
    var start = Math.floor(Math.random() * (KEYS.length - gap));
    var a = KEYS[start];
    var b = KEYS[start + gap];
    tone(a.s, 0, 0.9);
    tone(b.s, 0, 0.9);
    flash(start);
    flash(start + gap);
    info.textContent = 'Mallets on ' + a.n + ' and ' + b.n + ' (' + (b.s - a.s) + ' semitones apart).';
  });

  var more = document.createElement('p');
  more.className = 'small';
  more.textContent = 'Heera unsure list: the colors here are just an order I chose, not a standard *; whether colors really change mood the same way for everyone *; whether a red-to-violet map for notes has any science behind it (it mostly does not, as far as I recall) *; dogs see fewer colors than people, roughly blues and yellows, so a dog would see this rainbow quite differently *. Please check before trusting.';
  host.appendChild(more);
})();
