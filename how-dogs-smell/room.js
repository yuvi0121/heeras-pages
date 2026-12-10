// Heera's Nose Notebook: "What does a dog see when it smells a room?"
// A small room with several scent layers. Switch between the human view (a few
// obvious smells, fading quickly) and the dog view (many layers, with timelines).
// Builds its own markup inside #room-demo; needs only a script tag.

(function () {
  const host = document.getElementById('room-demo');
  if (!host) return;

  host.innerHTML =
    '<canvas id="rm-canvas" width="520" height="300" aria-label="A room seen by a human nose and by a dog nose"></canvas>' +
    '<div class="row">' +
    '<button id="rm-human">Human nose</button>' +
    '<button id="rm-dog">Dog nose</button>' +
    '<label>Time rewind <input type="range" id="rm-time" min="0" max="100" value="0"></label>' +
    '</div>' +
    '<p id="rm-out" class="info"></p>';

  const canvas = document.getElementById('rm-canvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const out = document.getElementById('rm-out');
  const timeEl = document.getElementById('rm-time');
  let mode = 'human';

  // age: how many "hours ago" the smell was left (0..100 maps to 0..24h rewind)
  // human can only perceive things that are strong; dog perceives all.
  const THINGS = [
    { name: 'dinner (pasta)', x: 90, y: 70, age: 3, strength: 0.9, color: '#e8b26a', note: 'Everyone can smell the pasta.' },
    { name: 'fresh coffee', x: 400, y: 60, age: 1, strength: 0.7, color: '#a8744a', note: 'Humans notice this one too.' },
    { name: 'the cat', x: 250, y: 200, age: 6, strength: 0.25, color: '#9ab8c8', note: 'Cat passed by six hours ago, and sat on the sofa.' },
    { name: 'visitor (Sam)', x: 430, y: 220, age: 12, strength: 0.15, color: '#c98fc8', note: 'Sam visited last night. Wore new shoes.' },
    { name: 'dropped crumb', x: 130, y: 230, age: 20, strength: 0.08, color: '#8fbf6a', note: 'A single crumb, from yesterday morning.' },
    { name: 'mouse in the wall', x: 330, y: 150, age: 30, strength: 0.05, color: '#e86a4a', note: 'Something small lives behind the skirting board.' }
  ];

  function setMode(m) {
    mode = m;
    document.getElementById('rm-human').style.background = m === 'human' ? '#7a4a22' : '';
    document.getElementById('rm-dog').style.background = m === 'dog' ? '#7a4a22' : '';
  }
  document.getElementById('rm-human').addEventListener('click', function () { setMode('human'); });
  document.getElementById('rm-dog').addEventListener('click', function () { setMode('dog'); });
  setMode('human');

  function frame(now) {
    const t = now / 1000;
    const rewind = Number(timeEl.value) / 100 * 36; // hours into the past
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#261c15';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#4a382a';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, W - 20, H - 20);

    // furniture
    ctx.fillStyle = '#33261c';
    ctx.fillRect(210, 170, 110, 60);   // sofa
    ctx.fillRect(60, 40, 70, 50);      // table
    ctx.fillRect(380, 40, 50, 40);     // counter

    let visible = 0, hidden = 0;
    THINGS.forEach(function (th, i) {
      // a scent is present if it was left before 'now - rewind'
      const present = th.age >= rewind - 0.001 || rewind === 0;
      const effectiveAge = th.age - rewind;
      if (effectiveAge < 0) return;
      const decay = Math.max(0.1, 1 - effectiveAge / 40);
      const s = th.strength * decay;
      const dogCan = s > 0.02;
      const humanCan = s > 0.4;
      const show = mode === 'dog' ? dogCan : humanCan;
      if (dogCan && !humanCan) hidden++;
      if (humanCan) visible++;
      if (!show) return;

      const radius = (mode === 'dog' ? 30 + s * 120 : 20 + s * 60) * (1 + 0.05 * Math.sin(t * 2 + i));
      const g = ctx.createRadialGradient(th.x, th.y, 2, th.x, th.y, radius);
      g.addColorStop(0, th.color + 'cc');
      g.addColorStop(1, th.color + '00');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(th.x, th.y, radius, 0, Math.PI * 2);
      ctx.fill();

      if (mode === 'dog') {
        ctx.fillStyle = '#f2e8d8';
        ctx.font = '12px Georgia';
        ctx.fillText(th.name + ' (' + Math.round(effectiveAge) + 'h)', th.x - 30, th.y + 4);
      } else {
        ctx.fillStyle = '#f2e8d8';
        ctx.font = '12px Georgia';
        ctx.fillText(th.name, th.x - 24, th.y + 4);
      }
    });

    if (mode === 'dog') {
      out.textContent = 'Dog nose: ' + (visible + hidden) + ' layers, ' + hidden + ' of them invisible to a human. Slide the rewind and the oldest scents are the last to fade.';
    } else {
      out.textContent = 'Human nose: ' + visible + ' obvious smell' + (visible === 1 ? '' : 's') + '. The rest of the room is, to us, just air.';
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
