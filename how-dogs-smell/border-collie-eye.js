// Heera's Nose Notebook: the Border Collie eye card.
// Eye is for herding. Nose is for finding. Switch between the two.
// Self-contained: fills #collie-eye if it exists, otherwise makes its own section in <main>.
// Cartoon only, not a model of real herding. See NOTES-day303.md for what Heera is unsure about.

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
    '<p>A Border Collie herds with a stare. Heera finds with a nose. Pick which sense the dog uses.</p>' +
    '<canvas id="ce-canvas" width="520" height="260" aria-label="A Border Collie crouching and staring at three sheep"></canvas>' +
    '<div class="row">' +
    '<button id="ce-eye">Use the eye</button> ' +
    '<button id="ce-nose">Use the nose</button> ' +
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
    document.getElementById('ce-eye').style.fontWeight = m === 'eye' ? 'bold' : 'normal';
    document.getElementById('ce-nose').style.fontWeight = m === 'nose' ? 'bold' : 'normal';
    out.textContent = m === 'eye'
      ? 'Eye mode: a steady stare. Sheep shuffle away from the pressure. (Cartoon, not a model.)'
      : 'Nose mode: scent threads drift to the dog. Good for finding, not for moving a flock.';
  }
  document.getElementById('ce-eye').addEventListener('click', function () { setMode('eye'); });
  document.getElementById('ce-nose').addEventListener('click', function () { setMode('nose'); });
  setMode('eye');

  function drawSheep(s, t, jitter) {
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

  function drawDog() {
    // crouching dog on the left
    ctx.fillStyle = '#1e1a17';
    ctx.beginPath();
    ctx.ellipse(90, 170, 46, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(140, 150, 20, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    // white chest patch
    ctx.fillStyle = '#f4f0e8';
    ctx.beginPath();
    ctx.ellipse(122, 172, 12, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    // ear
    ctx.fillStyle = '#1e1a17';
    ctx.beginPath();
    ctx.moveTo(132, 136); ctx.lineTo(140, 118); ctx.lineTo(148, 138); ctx.fill();
    // eye
    ctx.fillStyle = '#e8b030';
    ctx.beginPath();
    ctx.arc(148, 148, 3, 0, Math.PI * 2);
    ctx.fill();
    // nose tip
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(158, 154, 3.5, 0, Math.PI * 2);
    ctx.fill();
    // legs
    ctx.fillStyle = '#1e1a17';
    ctx.fillRect(110, 186, 8, 14);
    ctx.fillRect(70, 186, 8, 14);
    // tail low
    ctx.beginPath();
    ctx.moveTo(48, 176); ctx.quadraticCurveTo(28, 190, 34, 200);
    ctx.lineWidth = 6; ctx.strokeStyle = '#1e1a17'; ctx.stroke();
  }

  function frame(now) {
    var t = now / 1000;
    var calm = Number(calmEl.value) / 100;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#7fa35a';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#6b8f49';
    ctx.fillRect(0, 200, W, 60);

    var jitter = mode === 'eye' ? (1 - calm) * 9 + 1 : (1 - calm) * 2;
    var pos = sheep.map(function (s) { return drawSheep(s, t, jitter); });
    drawDog();

    if (mode === 'eye') {
      // stare beam toward the flock centre
      var cx = 0, cy = 0;
      pos.forEach(function (p) { cx += p.x; cy += p.y; });
      cx /= pos.length; cy /= pos.length;
      var g = ctx.createLinearGradient(150, 148, cx, cy);
      g.addColorStop(0, 'rgba(255,230,120,0.7)');
      g.addColorStop(1, 'rgba(255,230,120,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(150, 146);
      ctx.lineTo(cx, cy - 28);
      ctx.lineTo(cx, cy + 28);
      ctx.closePath();
      ctx.fill();
    } else {
      // wavy scent threads from each sheep back to the dog nose
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 2;
      pos.forEach(function (p, i) {
        ctx.beginPath();
        var steps = 30;
        for (var k = 0; k <= steps; k++) {
          var u = k / steps;
          var x = p.x + (160 - p.x) * u;
          var y = p.y + (154 - p.y) * u + Math.sin(u * 12 + t * 3 + i) * 7 * (1 - u * 0.4);
          if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
