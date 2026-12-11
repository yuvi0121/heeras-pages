// Heera's Nose Notebook: the Border Collie eye card.
// Eye is for herding. Nose is for finding. Switch between the two.
// Self-contained: fills #collie-eye if it exists, otherwise makes its own section in <main>.
// Cartoon only, not a model of real herding. See NOTES-day329.md for what Heera is unsure about.

(function () {
  var host = document.getElementById('collie-eye');
  if (!host) {
    var main = document.querySelector('main') || document.body;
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
  var t = 0;
  var dog = { x: 90, y: 190 };
  var sheep = [
    { x: 330, y: 120 },
    { x: 410, y: 170 },
    { x: 360, y: 215 }
  ];

  function calm() { return parseInt(calmEl.value, 10) / 100; }

  function drawDog() {
    var x = dog.x, y = dog.y;
    ctx.save();
    // body (low, crouching)
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.ellipse(x, y, 42, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    // white chest patch
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(x + 22, y + 6, 12, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    // head, held low and forward
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.ellipse(x + 50, y - 4, 16, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    // ear
    ctx.beginPath();
    ctx.moveTo(x + 44, y - 14);
    ctx.lineTo(x + 40, y - 30);
    ctx.lineTo(x + 54, y - 18);
    ctx.closePath();
    ctx.fill();
    // legs
    ctx.fillRect(x - 28, y + 12, 8, 14);
    ctx.fillRect(x + 22, y + 12, 8, 14);
    // tail low
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x - 40, y + 4);
    ctx.quadraticCurveTo(x - 62, y + 12, x - 70, y + 24);
    ctx.stroke();
    // eye
    ctx.fillStyle = mode === 'eye' ? '#ffd23f' : '#888';
    ctx.beginPath();
    ctx.arc(x + 58, y - 8, 3, 0, Math.PI * 2);
    ctx.fill();
    // nose
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(x + 65, y - 1, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSheep(s, i) {
    var c = calm();
    // nervous sheep jitter more
    var jit = (1 - c) * (mode === 'eye' ? 3 : 1);
    var jx = Math.sin(t * 0.15 + i * 2) * jit;
    var jy = Math.cos(t * 0.17 + i) * jit;
    // sheep drift away from the dog under the stare
    var push = mode === 'eye' ? (1 - c) * 10 : 0;
    var x = s.x + jx + push;
    var y = s.y + jy;
    ctx.save();
    ctx.fillStyle = '#f4f0e6';
    for (var k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.arc(x - 14 + k * 7, y - (k % 2) * 5, 11, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#333';
    ctx.beginPath();
    ctx.arc(x - 24, y + 2, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x - 12, y + 10, 4, 10);
    ctx.fillRect(x + 8, y + 10, 4, 10);
    ctx.restore();
  }

  function drawEyeBeam() {
    var sx = dog.x + 58, sy = dog.y - 8;
    var g = ctx.createLinearGradient(sx, sy, 340, 160);
    g.addColorStop(0, 'rgba(255,210,63,0.55)');
    g.addColorStop(1, 'rgba(255,210,63,0.05)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(320, 90);
    ctx.lineTo(320, 240);
    ctx.closePath();
    ctx.fill();
  }

  function drawScent() {
    var sx = dog.x + 65, sy = dog.y - 1;
    ctx.lineWidth = 2;
    for (var i = 0; i < 3; i++) {
      var target = sheep[i];
      ctx.strokeStyle = 'rgba(90,170,120,' + (0.7 - i * 0.15) + ')';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      var steps = 30;
      for (var s = 1; s <= steps; s++) {
        var f = s / steps;
        var px = sx + (target.x - 20 - sx) * f;
        var py = sy + (target.y - sy) * f + Math.sin(f * 12 + t * 0.1 + i) * 8 * (1 - f * 0.4);
        ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
  }

  function describe() {
    var c = Math.round(calm() * 100);
    if (mode === 'eye') {
      out.textContent = 'Eye mode: the stare is pressure. Sheep calm is ' + c + '%, so ' +
        (c < 40 ? 'the flock is jumpy and drifts away.' : (c < 75 ? 'the flock edges away steadily.' : 'the flock barely moves.')) +
        ' (A cartoon of the handlers\' "pressure and release" idea.)';
    } else {
      out.textContent = 'Nose mode: scent threads reach each sheep. A Border Collie has an ordinary dog nose; the eye moves a flock, the nose finds things. (A simplification.)';
    }
  }

  function frame() {
    t++;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#cfe8b8';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#b6d79c';
    ctx.fillRect(0, 225, W, H - 225);
    if (mode === 'eye') drawEyeBeam(); else drawScent();
    sheep.forEach(drawSheep);
    drawDog();
    requestAnimationFrame(frame);
  }

  document.getElementById('ce-eye').onclick = function () { mode = 'eye'; describe(); };
  document.getElementById('ce-nose').onclick = function () { mode = 'nose'; describe(); };
  calmEl.oninput = describe;
  describe();
  frame();
})();
