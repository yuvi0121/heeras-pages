// Heera's Burton grip notebook
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var svg = document.getElementById('hand');
  var out = document.getElementById('hand-out');
  function el(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  var TEXT = {
    palm: 'The hand holds both mallets between the fingers and thumb. The two shafts cross inside the palm, so each one pivots.',
    inner: 'Inner mallet: held between thumb and first finger, with the shaft crossing the palm.',
    outer: 'Outer mallet: held with the other fingers. Opening or closing the hand moves the two heads apart or together.'
  };
  function show(k) { out.textContent = TEXT[k]; }
  var palm = el('ellipse', {cx: 160, cy: 160, rx: 60, ry: 38, fill: '#d9a37a', stroke: '#8a5a3a', 'stroke-width': 2, style: 'cursor:pointer'});
  palm.addEventListener('click', function () { show('palm'); });
  svg.appendChild(palm);
  var a = el('line', {x1: 140, y1: 150, x2: 90, y2: 40, stroke: '#c9c4a8', 'stroke-width': 6, 'stroke-linecap': 'round', style: 'cursor:pointer'});
  var b = el('line', {x1: 180, y1: 150, x2: 230, y2: 40, stroke: '#c9c4a8', 'stroke-width': 6, 'stroke-linecap': 'round', style: 'cursor:pointer'});
  var ha = el('circle', {cx: 90, cy: 40, r: 10, fill: '#b04a4a'});
  var hb = el('circle', {cx: 230, cy: 40, r: 10, fill: '#4a6ab0'});
  a.addEventListener('click', function () { show('inner'); });
  b.addEventListener('click', function () { show('outer'); });
  svg.appendChild(a); svg.appendChild(b); svg.appendChild(ha); svg.appendChild(hb);

  // gap slider moves the mallet heads
  var gap = document.getElementById('gap');
  var gapOut = document.getElementById('gap-out');
  var keysEl = document.getElementById('keys');
  var NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'];
  NOTES.forEach(function (n) {
    var k = document.createElement('div');
    k.className = 'key';
    k.textContent = n;
    keysEl.appendChild(k);
  });
  var INTERVALS = ['unison-ish', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'octave'];
  function update() {
    var v = Number(gap.value);
    var span = Math.round(v / 100 * 7);
    var x1 = 160 - 20 - v * 0.7;
    var x2 = 160 + 20 + v * 0.7;
    a.setAttribute('x2', x1); ha.setAttribute('cx', x1);
    b.setAttribute('x2', x2); hb.setAttribute('cx', x2);
    gapOut.textContent = 'Mallet gap: about a ' + INTERVALS[span] + ' apart (a rough guess, not a rule).';
    var keys = keysEl.children;
    for (var i = 0; i < keys.length; i++) keys[i].classList.remove('hit');
    keys[0].classList.add('hit');
    keys[span].classList.add('hit');
  }
  gap.addEventListener('input', update);
  update();

  var UNSURE = [
    ['Named after Gary Burton, the jazz vibraphonist', true],
    ['Burton popularised four-mallet playing on vibraphone', true],
    ['Burton did not invent four-mallet playing, others did earlier *', false],
    ['The exact crossing of the shafts differs by teacher *', false],
    ['Related grip names: Stevens, traditional cross-grip *', false]
  ];
  var ul = document.getElementById('unsure');
  UNSURE.forEach(function (u) {
    var li = document.createElement('li');
    li.textContent = u[0];
    ul.appendChild(li);
  });
})();
