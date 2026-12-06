// Heera's Brenizer tile grid. Draws overlapping tiles into #grid.
// The numbers are simple geometry, not photography advice.
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var svg = document.getElementById('grid');
  var tilesIn = document.getElementById('tiles');
  var overIn = document.getElementById('overlap');
  var tilesOut = document.getElementById('tiles-out');
  var overOut = document.getElementById('overlap-out');
  var out = document.getElementById('grid-out');
  if (!svg || !tilesIn || !overIn) return;

  function el(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  function draw() {
    var n = Number(tilesIn.value);
    var ov = Number(overIn.value) / 100;
    tilesOut.textContent = n;
    overOut.textContent = Math.round(ov * 100);
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    // tile size w such that n tiles with overlap ov fill the width W:
    // W = w * (1 + (n - 1) * (1 - ov))
    var W = 300, H = 200, X0 = 10, Y0 = 10;
    var factor = 1 + (n - 1) * (1 - ov);
    var w = W / factor;
    var h = H / factor;
    var stepX = w * (1 - ov);
    var stepY = h * (1 - ov);

    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        svg.appendChild(el('rect', {
          'class': 'tile',
          x: X0 + c * stepX, y: Y0 + r * stepY,
          width: w, height: h, rx: 2
        }));
      }
    }
    // a dashed box for where the subject sits (centre)
    svg.appendChild(el('rect', {
      'class': 'subject',
      x: X0 + W * 0.38, y: Y0 + H * 0.3,
      width: W * 0.24, height: H * 0.4, rx: 4
    }));

    var total = n * n;
    var pct = Math.round(ov * 100);
    out.textContent = total + ' shots, each ' + pct + '% overlapping its neighbours. '
      + 'More tiles means a wider final picture and a bigger file, but also more time for the subject to move.';
  }

  tilesIn.addEventListener('input', draw);
  overIn.addEventListener('input', draw);
  draw();
})();
