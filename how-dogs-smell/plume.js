// Heera's Nose Notebook: drifting scent plume you can sample with a nose.
// Particles are emitted from a source on the left, carried by wind, with random
// wobble (turbulence). The nose reads particle density near it.

(function () {
  const canvas = document.getElementById('plume');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const windEl = document.getElementById('wind');
  const meterFill = document.getElementById('meter-fill');
  const out = document.getElementById('plume-out');
  const autoBtn = document.getElementById('auto');

  const SRC = { x: 40, y: H / 2 };
  const parts = [];
  const MAX = 700;
  let nose = { x: W - 120, y: H / 2 };
  let auto = false;
  let autoT = 0;
  let smoothed = 0;

  function emit() {
    for (let i = 0; i < 4; i++) {
      parts.push({
        x: SRC.x + (Math.random() - 0.5) * 6,
        y: SRC.y + (Math.random() - 0.5) * 6,
        vx: 0.6 + Math.random() * 0.6,
        vy: (Math.random() - 0.5) * 0.5,
        life: 1
      });
    }
    while (parts.length > MAX) parts.shift();
  }

  function setNose(e) {
    const r = canvas.getBoundingClientRect();
    const t = e.touches ? e.touches[0] : e;
    nose.x = (t.clientX - r.left) * (W / r.width);
    nose.y = (t.clientY - r.top) * (H / r.height);
    auto = false;
    autoBtn.textContent = 'Let Heera sniff';
  }
  canvas.addEventListener('mousemove', setNose);
  canvas.addEventListener('touchmove', function (e) { e.preventDefault(); setNose(e); }, { passive: false });
  canvas.addEventListener('touchstart', setNose);
  autoBtn.addEventListener('click', function () {
    auto = !auto;
    autoBtn.textContent = auto ? 'Take over the nose' : 'Let Heera sniff';
  });

  function drawDog(x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#3b2a1e';
    ctx.beginPath();
    ctx.ellipse(18, 2, 30, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(34, -14); ctx.lineTo(44, -34); ctx.lineTo(52, -12); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e8c9a0';
    ctx.beginPath();
    ctx.ellipse(-8, 4, 14, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0c0805';
    ctx.beginPath();
    ctx.arc(-18, 2, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(10, -4, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function describe(level) {
    if (level < 3) return 'Scent level: none. Just air and the smell of the carpet.';
    if (level < 25) return 'A faint thread of something. Nose twitching.';
    if (level < 60) return 'Getting warmer. There is definitely a trail here.';
    return 'Strong! The source is right upwind. Tail wagging at full speed.';
  }

  function frame(now) {
    const wind = Number(windEl.value) / 100;
    emit();

    if (auto) {
      autoT += 0.03;
      // zigzag toward the source, like a dog tracking a trail edge to edge
      nose.x = Math.max(80, W - 120 - autoT * 8 % (W - 200));
      nose.y = H / 2 + Math.sin(autoT * 2.4) * 70;
    }

    ctx.clearRect(0, 0, W, H);

    // source: a sausage
    ctx.fillStyle = '#b5543a';
    ctx.beginPath();
    ctx.ellipse(SRC.x - 8, SRC.y, 16, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    let density = 0;
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.vx += (0.35 + wind * 1.4 - p.vx) * 0.04;
      p.vy += (Math.random() - 0.5) * 0.35;
      p.vy *= 0.96;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.0016;
      if (p.x > W + 10 || p.y < -10 || p.y > H + 10 || p.life <= 0) {
        parts.splice(i, 1);
        continue;
      }
      const dx = p.x - nose.x, dy = p.y - nose.y;
      if (dx * dx + dy * dy < 900) density += p.life;
      ctx.fillStyle = 'rgba(255, 207, 138,' + (0.12 + p.life * 0.35).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // sniff radius ring
    ctx.strokeStyle = 'rgba(143, 191, 106, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(nose.x, nose.y, 30, 0, Math.PI * 2);
    ctx.stroke();
    drawDog(nose.x + 16, nose.y);

    const level = Math.min(100, density * 1.6);
    smoothed += (level - smoothed) * 0.12;
    meterFill.style.width = smoothed.toFixed(1) + '%';
    out.textContent = describe(smoothed);

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
