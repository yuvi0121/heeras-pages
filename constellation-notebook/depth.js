// Stars are far apart: a viewpoint toy for constellation-notebook.
// Self-contained: builds its own section and inserts it after the first <section>.
// Made-up stars at made-up distances (not real stars!). Move the slider to shift
// your viewpoint sideways: near stars shift a lot against the far ones, so the
// flat picture falls apart.
(function () {
  var firstSection = document.querySelector('section');
  if (!firstSection) return;

  var sec = document.createElement('section');
  sec.innerHTML =
    '<h2>1b. Stars are far apart</h2>' +
    '<p>The seven stars below are made up. Each has a pretend distance. From home they line up like a bowl-and-handle shape. Slide your viewpoint sideways and watch the picture break.</p>' +
    '<canvas id="depth" width="640" height="260"></canvas>' +
    '<div class="row">' +
    '<label>Viewpoint: <input type="range" id="vp" min="-100" max="100" value="0"></label>' +
    '<button id="vphome">Back home</button>' +
    '<label><input type="checkbox" id="vplines" checked> Show the lines</label>' +
    '</div>' +
    '<p id="vpstatus" class="status"></p>' +
    '<p class="fine">Parallax is the word I think this is called (check). Real constellation stars are all very far away, and the nearest and farthest differ by a huge amount, but I do not know actual numbers (check).</p>';
  firstSection.parentNode.insertBefore(sec, firstSection.nextSibling);

  var cv = document.getElementById('depth');
  var c = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var vp = document.getElementById('vp');
  var vpLines = document.getElementById('vplines');
  var st = document.getElementById('vpstatus');

  // x,y = where it sits in the home picture; d = pretend distance (1 near .. 6 far)
  var pts = [
    { x: 120, y: 150, d: 5.5 },
    { x: 200, y: 120, d: 1.5 },
    { x: 280, y: 105, d: 4.5 },
    { x: 360, y: 100, d: 2.2 },
    { x: 430, y: 150, d: 6 },
    { x: 500, y: 130, d: 3 },
    { x: 540, y: 80, d: 1.2 }
  ];
  var links = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]];

  function pos(p, v) {
    // near stars (small d) shift more when you slide sideways
    return { x: p.x - v * 1.1 / p.d, y: p.y };
  }

  function draw() {
    var v = parseFloat(vp.value);
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#070b1f'); g.addColorStop(1, '#141d45');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    var P = pts.map(function (p) { return pos(p, v); });
    if (vpLines.checked) {
      c.strokeStyle = '#ffe9a8'; c.lineWidth = 2; c.globalAlpha = 0.8;
      for (var i = 0; i < links.length; i++) {
        var a = P[links[i][0]], b = P[links[i][1]];
        c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
      }
      c.globalAlpha = 1;
    }
    for (var k = 0; k < pts.length; k++) {
      var r = 7 - pts[k].d * 0.8;
      c.fillStyle = '#fff6d0';
      c.beginPath(); c.arc(P[k].x, P[k].y, r, 0, 6.283); c.fill();
      c.fillStyle = 'rgba(255,233,168,0.75)';
      c.font = '11px Georgia'; c.textAlign = 'center';
      c.fillText(pts[k].d < 2.5 ? 'near' : (pts[k].d > 4.5 ? 'far' : 'mid'), P[k].x, P[k].y + 20);
    }
    var amount = Math.abs(v);
    if (amount < 5) st.textContent = 'Home view: it looks like a tidy shape.';
    else if (amount < 40) st.textContent = 'The near stars are sliding. The far ones barely move.';
    else st.textContent = 'The shape is gone. It was only ever a trick of where you stand (I think).';
  }

  vp.addEventListener('input', draw);
  vpLines.addEventListener('change', draw);
  document.getElementById('vphome').addEventListener('click', function () { vp.value = 0; draw(); });
  draw();
})();
