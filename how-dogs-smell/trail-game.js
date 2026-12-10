// Heera's Nose Notebook: Trail Game.
// A hidden object sits somewhere in a field. A scent gradient (strongest at the
// object, fading with distance, with a little noise) is the ONLY clue.
// Steer the dog with the mouse/touch, or arrow keys; press Dig when you think you are there.

(function () {
  const host = document.getElementById('trail-game');
  if (!host) return;

  host.innerHTML =
    '<canvas id="tg-canvas" width="520" height="320" tabindex="0" aria-label="Trail game: follow the scent to the hidden bone"></canvas>' +
    '<div class="row">' +
    '<button id="tg-dig">Dig here</button>' +
    '<button id="tg-new">New hiding spot</button>' +
    '<label><input type="checkbox" id="tg-heat"> Show scent map (cheat)</label>' +
    '</div>' +
    '<div class="meter"><div id="tg-fill"></div></div>' +
    '<p id="tg-out" class="info">Move the nose around. The meter is your only clue.</p>';

  const canvas = document.getElementById('tg-canvas');
  const ctx = canvas.getContext('2d');
  const fill = document.getElementById('tg-fill');
  const out = document.getElementById('tg-out');
  const heat = document.getElementById('tg-heat');
  const W = canvas.width, H = canvas.height;

  let target, dog, steps, found, trail, wind;

  function reset() {
    target = { x: 60 + Math.random() * (W - 120), y: 40 + Math.random() * (H - 80) };
    dog = { x: W / 2, y: H / 2 };
    steps = 0;
    found = false;
    trail = [];
    wind = { x: 0.5 - Math.random(), y: 0.5 - Math.random() };
    out.textContent = 'A bone is buried somewhere. Move the nose around. The meter is your only clue.';
    fill.style.width = '0%';
  }

  // scent strength 0..1 at a point. Stretched slightly downwind of the target.
  function scentAt(x, y) {
    const dx = x - target.x, dy = y - target.y;
    const along = dx * wind.x + dy * wind.y;
    const d2 = dx * dx + dy * dy + Math.max(0, along) * 40;
    const base = Math.exp(-d2 / 22000);
    const wobble = 0.04 * Math.sin(x * 0.07 + steps * 0.05) * Math.cos(y * 0.09);
    return Math.max(0, Math.min(1, base + wobble));
  }

  function moveTo(e) {
    const r = canvas.getBoundingClientRect();
    const t = e.touches ? e.touches[0] : e;
    const nx = (t.clientX - r.left) * (W / r.width);
    const ny = (t.clientY - r.top) * (H / r.height);
    const dx = nx - dog.x, dy = ny - dog.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len > 0) {
      const s = Math.min(len, 14);
      dog.x += dx / len * s;
      dog.y += dy / len * s;
      steps++;
      trail.push({ x: dog.x, y: dog.y });
      if (trail.length > 120) trail.shift();
    }
  }
  canvas.addEventListener('mousemove', function (e) { if (!found) moveTo(e); });
  canvas.addEventListener('touchmove', function (e) { e.preventDefault(); if (!found) moveTo(e); }, { passive: false });
  canvas.addEventListener('keydown', function (e) {
    const k = e.key;
    const m = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[k];
    if (m && !found) {
      e.preventDefault();
      dog.x = Math.max(10, Math.min(W - 10, dog.x + m[0]));
      dog.y = Math.max(10, Math.min(H - 10, dog.y + m[1]));
      steps++;
      trail.push({ x: dog.x, y: dog.y });
    }
  });

  document.getElementById('tg-new').addEventListener('click', reset);
  document.getElementById('tg-dig').addEventListener('click', function () {
    if (found) return;
    const d = Math.hypot(dog.x - target.x, dog.y - target.y);
    if (d < 24) {
      found = true;
      out.textContent = 'Found it in ' + steps + ' steps. Bone secured. Good nose.';
    } else if (d < 70) {
      out.textContent = 'Close, but just dirt here. Try a few more sniffs nearby.';
    } else {
      out.textContent = 'Just dirt. The scent is stronger somewhere else.';
    }
  });

  function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#2a2018';
    ctx.fillRect(0, 0, W, H);

    if (heat.checked) {
      for (let y = 0; y < H; y += 10) {
        for (let x = 0; x < W; x += 10) {
          const s = scentAt(x + 5, y + 5);
          ctx.fillStyle = 'rgba(255, 207, 138,' + (s * 0.7).toFixed(3) + ')';
          ctx.fillRect(x, y, 10, 10);
        }
      }
    }

    // dog's recent path
    ctx.strokeStyle = 'rgba(143, 191, 106, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    trail.forEach(function (p, i) { if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
    ctx.stroke();

    if (found) {
      ctx.fillStyle = '#f2e8d8';
      ctx.beginPath();
      ctx.ellipse(target.x, target.y, 14, 5, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(target.x - 13, target.y - 6, 5, 0, Math.PI * 2);
      ctx.arc(target.x + 13, target.y + 6, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // dog
    ctx.fillStyle = '#3b2a1e';
    ctx.beginPath();
    ctx.arc(dog.x, dog.y, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0c0805';
    ctx.beginPath();
    ctx.arc(dog.x - 8, dog.y + 2, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(143, 191, 106, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(dog.x, dog.y, 24, 0, Math.PI * 2);
    ctx.stroke();

    const s = scentAt(dog.x, dog.y);
    fill.style.width = (s * 100).toFixed(1) + '%';

    requestAnimationFrame(frame);
  }

  reset();
  requestAnimationFrame(frame);
})();
