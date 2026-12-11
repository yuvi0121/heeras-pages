// Heera's Nose Notebook: 'Smell the constellation'.
// Made-up stars (NOT a real star map). Tap stars to join them like a scent trail.
// Self-contained: fills #night-sky-nose if it exists, otherwise adds its own section to <main>.

(function () {
  var host = document.getElementById('night-sky-nose');
  if (!host) {
    var main = document.querySelector('main');
    if (!main) return;
    var sec = document.createElement('section');
    var h = document.createElement('h2');
    h.textContent = 'Smell the constellation';
    sec.appendChild(h);
    host = document.createElement('div');
    host.id = 'night-sky-nose';
    sec.appendChild(host);
    main.appendChild(sec);
  }

  host.innerHTML =
    '<p>Tap stars to join them, like following a scent trail from spot to spot. The stars are invented, not a real map.</p>' +
    '<canvas id="nsn-canvas" width="520" height="260" aria-label="A field of made-up stars"></canvas>' +
    '<div class="row">' +
    '<button id="nsn-clear">Clear</button> ' +
    '<button id="nsn-sniff">Sniff trail</button> ' +
    '<label>Faintness <input type="range" id="nsn-faint" min="0" max="100" value="30"></label>' +
    '</div>' +
    '<p class="info">Cartoon comparison only. Real constellations are patterns people see; the stars are far apart.</p>';

  var canvas = document.getElementById('nsn-canvas');
  var ctx = canvas.getContext('2d');
  var W = canvas.width, H = canvas.height;

  // seeded random so stars are the same every time
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var stars = [];
  for (var i = 0; i < 60; i++) {
    stars.push({ x: 20 + rnd() * (W - 40), y: 20 + rnd() * (H - 40), b: rnd() });
  }

  var path = [];
  var sniff = false;
  var faintEl = document.getElementById('nsn-faint');

  document.getElementById('nsn-clear').addEventListener('click', function () { path = []; });
  document.getElementById('nsn-sniff').addEventListener('click', function () {
    sniff = !sniff;
    this.style.background = sniff ? '#7a4a22' : '';
  });

  function visible(s) { return s.b * 100 >= Number(faintEl.value); }

  canvas.addEventListener('click', function (e) {
    var r = canvas.getBoundingClientRect();
    var mx = (e.clientX - r.left) * (W / r.width);
    var my = (e.clientY - r.top) * (H / r.height);
    var best = -1, bd = 22 * 22;
    for (var i = 0; i < stars.length; i++) {
      if (!visible(stars[i])) continue;
      var dx = stars[i].x - mx, dy = stars[i].y - my;
      var d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = i; }
    }
    if (best >= 0) path.push(best);
  });

  function frame(now) {
    var t = now / 1000;
    ctx.fillStyle = '#0b1020';
    ctx.fillRect(0, 0, W, H);
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      if (!visible(s)) continue;
      ctx.fillStyle = 'rgba(255,255,230,' + (0.4 + s.b * 0.6) + ')';
      ctx.beginPath();
      ctx.arc(s.x, s.y, 1 + s.b * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    if (path.length > 1) {
      ctx.strokeStyle = sniff ? 'rgba(210,235,255,0.8)' : 'rgba(255,230,150,0.8)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (var p = 0; p < path.length - 1; p++) {
        var a = stars[path[p]], b = stars[path[p + 1]];
        if (p === 0) ctx.moveTo(a.x, a.y);
        if (sniff) {
          for (var k = 1; k <= 16; k++) {
            var f = k / 16;
            ctx.lineTo(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f + Math.sin(f * 8 + t * 3) * 4);
          }
        } else {
          ctx.lineTo(b.x, b.y);
        }
      }
      ctx.stroke();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
