// Heera's Nose Notebook: 'Smell the constellation'.
// A dark sky of made-up stars. Tap stars to join them into a constellation,
// like a dog joining scent spots into a trail. Self-contained.
// NOTE: star positions are invented, NOT a real star map.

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
    '<p>A dog follows a trail from one scent spot to the next. People join stars the same way. Tap stars to connect them. These stars are made up, not a real map.</p>' +
    '<canvas id="ns-canvas" width="520" height="300" aria-label="A night sky of made-up stars you can join with lines"></canvas>' +
    '<div class="row">' +
    '<button id="ns-clear">Clear</button>' +
    '<button id="ns-sniff">Sniff trail</button>' +
    '<label>Faintness <input type="range" id="ns-faint" min="0" max="100" value="0"></label>' +
    '</div>' +
    '<p id="ns-out" class="info"></p>';

  var canvas = document.getElementById('ns-canvas');
  var ctx = canvas.getContext('2d');
  var W = canvas.width, H = canvas.height;
  var out = document.getElementById('ns-out');
  var faintEl = document.getElementById('ns-faint');
  var sniffBtn = document.getElementById('ns-sniff');

  // Deterministic made-up stars (simple seeded generator)
  var seed = 12345;
  function rnd() {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  }
  var stars = [];
  for (var i = 0; i < 40; i++) {
    stars.push({
      x: 20 + rnd() * (W - 40),
      y: 20 + rnd() * (H - 40),
      b: rnd() // brightness 0..1
    });
  }

  var picked = []; // indices of stars joined in order
  var sniff = false;

  function visible(s) {
    var cut = Number(faintEl.value) / 100;
    return s.b >= cut;
  }

  canvas.addEventListener('click', function (e) {
    var r = canvas.getBoundingClientRect();
    var mx = (e.clientX - r.left) * (W / r.width);
    var my = (e.clientY - r.top) * (H / r.height);
    var best = -1, bd = 22;
    for (var k = 0; k < stars.length; k++) {
      if (!visible(stars[k])) continue;
      var d = Math.hypot(stars[k].x - mx, stars[k].y - my);
      if (d < bd) { bd = d; best = k; }
    }
    if (best >= 0 && picked[picked.length - 1] !== best) {
      picked.push(best);
    }
  });

  document.getElementById('ns-clear').addEventListener('click', function () {
    picked = [];
  });
  sniffBtn.addEventListener('click', function () {
    sniff = !sniff;
    sniffBtn.style.background = sniff ? '#7a4a22' : '';
  });

  function frame(now) {
    var t = now / 1000;
    ctx.fillStyle = '#0b0f1c';
    ctx.fillRect(0, 0, W, H);

    // stars
    var shown = 0;
    for (var k = 0; k < stars.length; k++) {
      var s = stars[k];
      if (!visible(s)) continue;
      shown++;
      var tw = 0.75 + 0.25 * Math.sin(t * 2 + k);
      ctx.fillStyle = 'rgba(255,245,220,' + (0.35 + 0.65 * s.b) * tw + ')';
      ctx.beginPath();
      ctx.arc(s.x, s.y, 1.2 + s.b * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // joined lines
    if (picked.length > 1) {
      ctx.strokeStyle = sniff ? 'rgba(255,207,138,0.85)' : 'rgba(160,200,255,0.8)';
      ctx.lineWidth = sniff ? 1.5 : 2;
      ctx.beginPath();
      for (var i = 0; i < picked.length; i++) {
        var p = stars[picked[i]];
        if (i === 0) { ctx.moveTo(p.x, p.y); continue; }
        var q = stars[picked[i - 1]];
        if (sniff) {
          // wavy path from q to p
          var steps = 24;
          for (var m = 1; m <= steps; m++) {
            var u = m / steps;
            var x = q.x + (p.x - q.x) * u;
            var y = q.y + (p.y - q.y) * u + Math.sin(u * 12 + t * 3 + i) * 5;
            ctx.lineTo(x, y);
          }
        } else {
          ctx.lineTo(p.x, p.y);
        }
      }
      ctx.stroke();
    }

    // ring on the latest picked star
    if (picked.length) {
      var lp = stars[picked[picked.length - 1]];
      ctx.strokeStyle = 'rgba(255,207,138,0.8)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(lp.x, lp.y, 8 + Math.sin(t * 4) * 1.5, 0, Math.PI * 2);
      ctx.stroke();
    }

    var f = Number(faintEl.value);
    var msg = shown + ' stars visible. ';
    if (f > 60) msg += 'Only the brightest are left, like a strong scent only.';
    else if (f > 20) msg += 'The faint ones are fading, like a scent thinning in the wind.';
    else msg += 'Everything is showing: a nose that catches even the faintest trace.';
    if (picked.length > 1) msg += ' ' + picked.length + ' stars joined.';
    out.textContent = msg;

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
