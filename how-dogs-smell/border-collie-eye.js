// Heera's Nose Notebook: the Border Collie eye card.
// Border Collies are famous for 'the eye': a fixed, low, intense stare at the sheep.
// Eye is for herding. Nose is for finding. This card lets you switch between the two.
// Self-contained: builds its own markup inside #collie-eye if it exists,
// otherwise it makes that section and appends it to <main>.
// Heera is not a Border Collie and is guessing about some details: see the checks list.

(function () {
  var host = document.getElementById('collie-eye');
  if (!host) {
    var main = document.querySelector('main');
    if (!main) return;
    var sec = document.createElement('section');
    var h = document.createElement('h2');
    h.textContent = 'The Border Collie eye';
    sec.appendChild(h);
    host = document.createElement('div');
    host.id = 'collie-eye';
    sec.appendChild(host);
    main.appendChild(sec);
  }

  host.innerHTML =
    '<p>A Border Collie herds with a stare. Heera finds with a nose. Place the sheep, then pick which sense the dog uses.</p>' +
    '<canvas id="ce-canvas" width="520" height="260" aria-label="A Border Collie crouching and staring at three sheep"></canvas>' +
    '<div class="row">' +
    '<button id="ce-eye">Use the eye</button>' +
    '<button id="ce-nose">Use the nose</button>' +
    '<label>Sheep calm <input type="range" id="ce-calm" min="0" max="100" value="50"></label>' +
    '</div>' +
    '<p id="ce-out" class="info"></p>';

  var canvas = document.getElementById('ce-canvas');
  var ctx = canvas.getContext('2d');
  var W = canvas.width, H = canvas.height;
  var out = document.getElementById('ce-out');
  var calmEl = document.getElementById('ce-calm');
  var mode = 'eye';

  var sheep = [
    { x: 380, y: 90, ph: 0 },
    { x: 430, y: 150, ph: 2 },
    { x: 350, y: 190, ph: 4 }
  ];

  function setMode(m) {
    mode = m;
    document.getElementById('ce-eye').style.background = m === 'eye' ? '#7a4a22' : '';
    document.getElementById('ce-nose').style.background = m === 'nose' ? '#7a4a22' : '';
  }
  document.getElementById('ce-eye').addEventListener('click', function () { setMode('eye'); });
  document.getElementById('ce-nose').addEventListener('click', function () { setMode('nose'); });
  setMode('eye');

  function drawSheep(s, t, pressure) {
    var jitter = pressure * 6;
    var x = s.x + Math.sin(t * 2 + s.ph) * jitter;
    var y = s.y + Math.cos(t * 1.7 + s.ph) * jitter * 0.5;
    ctx.fillStyle = '#efe6d6';
    ctx.beginPath();
    ctx.ellipse(x, y, 26, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2b2018';
    ctx.beginPath();
    ctx.ellipse(x - 24, y - 4, 9, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x - 14, y + 14, 3, 10);
    ctx.fillRect(x + 10, y + 14, 3, 10);
    return { x: x, y: y };
  }

  function frame(now) {
    var t = now / 1000;
    var calm = Number(calmEl.value) / 100;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#2a3a22';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#33472a';
    ctx.fillRect(0, H - 60, W, 60);

    // dog crouching on the left
    var dx = 90, dy = 160;
    // pressure: the eye pushes the sheep; more when the dog stares, less when calm
    var pressure = mode === 'eye' ? (1 - calm) * 0.9 + 0.1 : 0.05;

    var pts = sheep.map(function (s) { return drawSheep(s, t, pressure); });

    // body of dog
    ctx.fillStyle = '#17120d';
    ctx.beginPath();
    ctx.ellipse(dx, dy + 10, 52, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    // white chest patch
    ctx.fillStyle = '#f2e8d8';
    ctx.beginPath();
    ctx.ellipse(dx + 36, dy + 18, 14, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    // head low, pointing at the flock
    ctx.fillStyle = '#17120d';
    ctx.beginPath();
    ctx.ellipse(dx + 58, dy + 2, 22, 15, 0.1, 0, Math.PI * 2);
    ctx.fill();
    // ear
    ctx.beginPath();
    ctx.moveTo(dx + 50, dy - 10); ctx.lineTo(dx + 56, dy - 28); ctx.lineTo(dx + 66, dy - 8); ctx.closePath();
    ctx.fill();
    // eye
    ctx.fillStyle = '#e8b26a';
    ctx.beginPath();
    ctx.arc(dx + 66, dy - 2, 3.2, 0, Math.PI * 2);
    ctx.fill();
    // nose
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(dx + 80, dy + 5, 4, 0, Math.PI * 2);
    ctx.fill();

    if (mode === 'eye') {
      // a straight beam from the eye to the nearest sheep
      var target = pts[1];
      var grad = ctx.createLinearGradient(dx + 66, dy - 2, target.x, target.y);
      grad.addColorStop(0, 'rgba(255,230,150,0.85)');
      grad.addColorStop(1, 'rgba(255,230,150,0.05)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 3 + (1 - calm) * 3;
      ctx.beginPath();
      ctx.moveTo(dx + 66, dy - 2);
      ctx.lineTo(target.x, target.y);
      ctx.stroke();
    } else {
      // wavy scent threads drifting from the sheep back to the nose
      pts.forEach(function (p, i) {
        ctx.strokeStyle = 'rgba(255,207,138,0.5)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        var steps = 30;
        for (var k = 0; k <= steps; k++) {
          var u = k / steps;
          var x = p.x + (dx + 80 - p.x) * u;
          var y = p.y + (dy + 5 - p.y) * u + Math.sin(u * 14 + t * 3 + i) * 7 * (1 - u * 0.3);
          if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
    }

    if (mode === 'eye') {
      if (calm > 0.7) out.textContent = 'Soft eye. The flock stays loose and the sheep walk quietly where the dog wants them.';
      else if (calm > 0.3) out.textContent = 'Steady eye. The stare is a push: sheep drift away from the pressure, so the dog can steer without touching them.';
      else out.textContent = 'Strong eye. The sheep are nervous and bunching. A good handler knows when to ease off.';
    } else {
      out.textContent = 'Nose mode: no stare, just scent. Good for finding a lost lamb in long grass or a buried bone. Not so good for moving a flock.';
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
