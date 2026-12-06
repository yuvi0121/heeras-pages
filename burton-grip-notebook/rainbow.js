// Heera's rainbow idea: seven colours, seven notes of a scale.
// Builds its own markup into #rainbow. index.html needs only
// <div id="rainbow"></div>, a link to rainbow.css and <script src="rainbow.js"></script>.
// The colour-note pairing is Heera's own game, NOT physics. Newton is
// said to have matched colours to notes, but Heera has not checked that. *
(function () {
  var host = document.getElementById('rainbow');
  if (!host) return;
  var NS = 'http://www.w3.org/2000/svg';

  // outer red to inner violet, a major scale C D E F G A B
  var BANDS = [
    { name: 'red', color: '#e04040', note: 'C', semis: 0 },
    { name: 'orange', color: '#f08a30', note: 'D', semis: 2 },
    { name: 'yellow', color: '#f0d040', note: 'E', semis: 4 },
    { name: 'green', color: '#4fc06a', note: 'F', semis: 5 },
    { name: 'blue', color: '#4a8ae0', note: 'G', semis: 7 },
    { name: 'indigo', color: '#5a4ac0', note: 'A', semis: 9 },
    { name: 'violet', color: '#9a4ac0', note: 'B', semis: 11 }
  ];

  var ctx = null;
  function audio() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    return ctx;
  }
  function ring(semis, delay) {
    var ac = audio();
    if (!ac) return;
    var f = 261.63 * Math.pow(2, semis / 12);
    var t0 = ac.currentTime + (delay || 0);
    [[1, 0.22], [4, 0.03]].forEach(function (p) {
      var o = ac.createOscillator();
      var g = ac.createGain();
      o.type = 'sine';
      o.frequency.value = f * p[0];
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(p[1], t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.2);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t0);
      o.stop(t0 + 1.3);
    });
  }

  function el(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  var h = document.createElement('h2');
  h.textContent = 'A rainbow you can play';
  host.appendChild(h);

  var p = document.createElement('p');
  p.textContent = 'Seven colours, seven notes. Tap a band to ring its note, or press the button to sweep from red to violet like a four-mallet run. The pairing is Heera\'s game, not science. (Some people say Newton once matched colours to notes *, but check that.)';
  host.appendChild(p);

  var svg = el('svg', { id: 'rainbow-svg', viewBox: '0 0 320 190', width: '320', height: '190', role: 'img', 'aria-label': 'A rainbow of seven bands, each one a note' });
  var out = document.createElement('p');
  out.className = 'info';
  out.textContent = 'Tap a band.';

  var bands = [];
  BANDS.forEach(function (b, i) {
    var r = 140 - i * 13;
    var arc = el('path', {
      'class': 'band',
      d: 'M ' + (160 - r) + ' 170 A ' + r + ' ' + r + ' 0 0 1 ' + (160 + r) + ' 170',
      stroke: b.color
    });
    arc.addEventListener('click', function () { hit(i); });
    svg.appendChild(arc);
    bands.push(arc);
  });
  var label = el('text', { x: 160, y: 185, 'text-anchor': 'middle' });
  label.textContent = 'red C  ...  violet B';
  svg.appendChild(label);

  function flash(i) {
    bands[i].classList.add('on');
    setTimeout(function () { bands[i].classList.remove('on'); }, 350);
  }
  function hit(i) {
    ring(BANDS[i].semis);
    flash(i);
    out.textContent = BANDS[i].name + ' is note ' + BANDS[i].note + ' in this game.';
  }

  var wrap = document.createElement('div');
  wrap.className = 'rainbow-wrap';
  wrap.appendChild(svg);
  host.appendChild(wrap);
  host.appendChild(out);

  var btns = document.createElement('div');
  btns.className = 'rainbow-btns';
  var sweep = document.createElement('button');
  sweep.type = 'button';
  sweep.textContent = 'Sweep red to violet';
  sweep.addEventListener('click', function () {
    BANDS.forEach(function (b, i) {
      ring(b.semis, i * 0.3);
      setTimeout(function () { flash(i); }, i * 300);
    });
    out.textContent = 'A scale run, one note per colour.';
  });
  var chord = document.createElement('button');
  chord.type = 'button';
  chord.textContent = 'Two mallets: red + blue';
  chord.addEventListener('click', function () {
    ring(0); ring(7); flash(0); flash(4);
    out.textContent = 'Red C and blue G together, a fifth apart: one hand, two mallets.';
  });
  btns.appendChild(sweep);
  btns.appendChild(chord);
  host.appendChild(btns);

  var warn = document.createElement('p');
  warn.className = 'small';
  warn.textContent = 'Real rainbows blend smoothly; counting exactly seven colours is a habit of naming, not something in the light. *';
  host.appendChild(warn);
})();
