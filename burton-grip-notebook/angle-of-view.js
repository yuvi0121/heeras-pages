// Heera's angle-of-view card. Standalone: builds its own markup into #angle-view.
// index.html needs only <div id="angle-view"></div> and <script src="angle-of-view.js"></script>.
// Idea from photography: a camera sees a wedge of the world. Wider lens = wider wedge, objects look smaller.
// A mallet grip is a bit like that: a wider gap covers more keys. Loose comparison; shaky claims carry stars.
(function () {
  var host = document.getElementById('angle-view');
  if (!host) return;

  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  var h = document.createElement('h2');
  h.textContent = 'Angle of view, like a grip *';
  host.appendChild(h);

  var p = document.createElement('p');
  p.textContent = 'A camera sees a wedge of the world. The wedge is its angle of view. A short focal length (wide lens) gives a wide wedge; a long one (telephoto) gives a narrow wedge. Slide the focal length and watch how many of the eight keys fit in the wedge. This is a toy, and the numbers are rough: Heera used a full-frame sensor width of about 36 mm *.';
  host.appendChild(p);

  var box = document.createElement('div');
  box.className = 'quiz-box';
  host.appendChild(box);

  var lab = document.createElement('label');
  lab.textContent = 'Focal length (mm): ';
  var val = document.createElement('span');
  lab.appendChild(val);
  var sl = document.createElement('input');
  sl.type = 'range';
  sl.min = 14;
  sl.max = 200;
  sl.value = 50;
  sl.setAttribute('aria-label', 'focal length in millimetres');
  box.appendChild(lab);
  box.appendChild(sl);

  var svg = el('svg', {viewBox: '0 0 320 200', width: 320, height: 200, role: 'img', 'aria-label': 'Camera wedge over eight keys'});
  svg.style.maxWidth = '100%';
  svg.style.height = 'auto';
  box.appendChild(svg);

  var out = document.createElement('p');
  out.className = 'info';
  box.appendChild(out);

  var NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'];
  var CX = 160, CY = 20, KEY_Y = 150, KEY_W = 36, KEY_H = 36;
  var X0 = (320 - 8 * KEY_W) / 2;

  // keys
  var keyRects = [];
  NOTES.forEach(function (n, i) {
    var x = X0 + i * KEY_W;
    var r = el('rect', {x: x, y: KEY_Y, width: KEY_W - 2, height: KEY_H, fill: '#f4ecd8', stroke: '#8a7a55', 'stroke-width': 1});
    var t = el('text', {x: x + (KEY_W - 2) / 2, y: KEY_Y + 24, 'text-anchor': 'middle', 'font-size': 13, fill: '#333'});
    t.textContent = n;
    svg.appendChild(r);
    svg.appendChild(t);
    keyRects.push(r);
  });

  // wedge and camera
  var wedge = el('polygon', {points: '', fill: 'rgba(255,216,107,.35)', stroke: '#ffd86b', 'stroke-width': 1});
  svg.appendChild(wedge);
  var cam = el('rect', {x: CX - 10, y: CY - 14, width: 20, height: 14, rx: 3, fill: '#555'});
  var lens = el('circle', {cx: CX, cy: CY, r: 5, fill: '#222'});
  svg.appendChild(cam);
  svg.appendChild(lens);

  function update() {
    var f = Number(sl.value);
    val.textContent = f;
    // angle of view = 2 * atan(sensor / (2 f))
    var sensor = 36;
    var ang = 2 * Math.atan(sensor / (2 * f));
    var deg = Math.round(ang * 180 / Math.PI);
    // half width of wedge at key line
    var dist = KEY_Y - CY;
    var half = Math.tan(ang / 2) * dist;
    var xl = CX - half, xr = CX + half;
    wedge.setAttribute('points', CX + ',' + CY + ' ' + xl + ',' + KEY_Y + ' ' + xr + ',' + KEY_Y);
    var count = 0;
    keyRects.forEach(function (r, i) {
      var x = X0 + i * KEY_W;
      var center = x + (KEY_W - 2) / 2;
      var inside = center >= xl && center <= xr;
      r.setAttribute('fill', inside ? '#ffd86b' : '#f4ecd8');
      if (inside) count++;
    });
    out.textContent = 'About ' + deg + ' degrees of view. ' + count + ' of 8 keys fall in the wedge. A wide grip, like a wide lens, reaches more keys but each one gets less of your attention (a loose comparison *).';
  }
  sl.addEventListener('input', update);
  update();

  var more = document.createElement('p');
  more.className = 'small';
  more.textContent = 'Heera unsure list: the exact sensor width and formula are for a simple pinhole model and ignore lens distortion *; cropped sensors give a narrower angle for the same lens *; a camera operator mostly chooses angle of view to tell the story, not to count keys *.';
  host.appendChild(more);
})();
