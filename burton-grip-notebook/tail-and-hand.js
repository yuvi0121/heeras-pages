// Heera's side card: a tail wag and a mallet gap are both 'speed + width'.
// Standalone: builds its own markup into #tail-hand.
// index.html needs only <div id="tail-hand"></div> and <script src="tail-and-hand.js"></script>.
// The comparison is a dog's analogy, not a fact about music or dogs.
(function () {
  var host = document.getElementById('tail-hand');
  if (!host) return;
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  var h = document.createElement('h2');
  h.textContent = 'Tail and hand: width and speed';
  host.appendChild(h);

  var p = document.createElement('p');
  p.textContent = 'A wagging tail has two dials: how wide it swings and how fast. Two mallets in a Burton grip have the same two dials: the gap between the heads and how quickly they strike. Move both sliders and watch the tail and the mallet heads together. Dog tail talk is more subtle than this; stars mean please check.';
  host.appendChild(p);

  var box = document.createElement('div');
  box.className = 'quiz-box';
  host.appendChild(box);

  var svg = el('svg', {viewBox: '0 0 320 160', width: 320, height: 160, role: 'img', 'aria-label': 'A tail swinging beside two mallet heads'});
  svg.style.maxWidth = '100%';
  svg.style.height = 'auto';
  box.appendChild(svg);

  // tail: line pivoting at (80,130)
  var tail = el('line', {x1: 80, y1: 130, x2: 80, y2: 40, stroke: '#d9a37a', 'stroke-width': 8, 'stroke-linecap': 'round'});
  svg.appendChild(tail);
  svg.appendChild(el('circle', {cx: 80, cy: 130, r: 10, fill: '#8a5a3a'}));
  // mallet heads
  var ha = el('circle', {cx: 220, cy: 60, r: 10, fill: '#b04a4a'});
  var hb = el('circle', {cx: 260, cy: 60, r: 10, fill: '#4a6ab0'});
  svg.appendChild(ha);
  svg.appendChild(hb);
  svg.appendChild(el('line', {x1: 220, y1: 70, x2: 220, y2: 140, stroke: '#c9c4a8', 'stroke-width': 5, 'stroke-linecap': 'round'}));
  svg.appendChild(el('line', {x1: 260, y1: 70, x2: 260, y2: 140, stroke: '#c9c4a8', 'stroke-width': 5, 'stroke-linecap': 'round'}));

  function row(labelText, min, max, val) {
    var lab = document.createElement('label');
    lab.style.display = 'block';
    lab.style.margin = '.5rem 0 .2rem';
    var span = document.createElement('span');
    span.textContent = val;
    lab.appendChild(document.createTextNode(labelText + ': '));
    lab.appendChild(span);
    var inp = document.createElement('input');
    inp.type = 'range';
    inp.min = min; inp.max = max; inp.value = val;
    inp.style.width = '100%';
    inp.style.maxWidth = '340px';
    inp.setAttribute('aria-label', labelText);
    box.appendChild(lab);
    box.appendChild(inp);
    return {inp: inp, span: span};
  }
  var width = row('Swing width (degrees each side)', 5, 60, 30);
  var speed = row('Speed (swings per second)', 1, 8, 3);

  var out = document.createElement('p');
  out.className = 'info';
  box.appendChild(out);

  function sync() {
    width.span.textContent = width.inp.value;
    speed.span.textContent = speed.inp.value;
    out.textContent = 'A swing of ' + width.inp.value + ' degrees each side, ' + speed.inp.value + ' times a second. The mallet gap follows the width, the strike rate follows the speed.';
  }
  width.inp.addEventListener('input', sync);
  speed.inp.addEventListener('input', sync);
  sync();

  var t0 = null;
  function frame(ts) {
    if (t0 === null) t0 = ts;
    var t = (ts - t0) / 1000;
    var w = Number(width.inp.value);
    var s = Number(speed.inp.value);
    var phase = Math.sin(2 * Math.PI * s * t);
    var ang = w * phase * Math.PI / 180;
    var x2 = 80 + 90 * Math.sin(ang);
    var y2 = 130 - 90 * Math.cos(ang);
    tail.setAttribute('x2', x2);
    tail.setAttribute('y2', y2);
    // mallet heads: gap follows width, bob follows speed
    var gap = 20 + w * 0.8;
    var bob = 10 * Math.abs(phase);
    ha.setAttribute('cx', 240 - gap / 2);
    hb.setAttribute('cx', 240 + gap / 2);
    ha.setAttribute('cy', 60 + bob);
    hb.setAttribute('cy', 60 + (10 - bob));
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  var ul = document.createElement('ul');
  [
    'Dogs wag more to the right when pleased and more to the left when uneasy, some studies suggest *',
    'A fast, wide, whole-body wag is often friendly, but a stiff high wag can mean something else *',
    'The mallet half is just an analogy: gap is not the same thing as swing width'
  ].forEach(function (s) {
    var li = document.createElement('li');
    li.textContent = s;
    ul.appendChild(li);
  });
  host.appendChild(ul);
},
