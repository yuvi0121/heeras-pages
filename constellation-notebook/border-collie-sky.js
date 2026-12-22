/* border-collie-sky.js, Heera, sitting 24.
   A self-contained card. A dark field with a flock of five pale dots (sheep)
   and five stars above. Tap a star to send a dog (a gold dot) running around
   the flock in a wide arc; the sheep drift together into a tight bunch.
   A Gather button does it with the whole sky at once, a Scatter button lets
   the flock spread again. No network. Facts are all tagged (check).
   Wire in with: <script src="border-collie-sky.js"></script> before </body>.
*/
(function () {
  'use strict';

  var W = 640, H = 300;
  var host = document.createElement('section');
  host.style.cssText = 'max-width:680px;margin:24px auto;padding:12px;background:#0b1026;color:#e8e8f4;border-radius:10px;font-family:sans-serif;';

  var title = document.createElement('h2');
  title.textContent = 'Border collie sky';
  title.style.cssText = 'margin:0 0 6px;font-size:1.2em;';
  host.appendChild(title);

  var blurb = document.createElement('p');
  blurb.textContent = 'Tap a star and the dog runs wide round the flock. The sheep drift together. I made up the sheep rules myself, so it is a toy, not a lesson.';
  blurb.style.cssText = 'margin:0 0 8px;font-size:0.9em;opacity:0.85;';
  host.appendChild(blurb);

  var cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  cv.style.cssText = 'width:100%;max-width:640px;height:auto;display:block;background:#05081a;border-radius:8px;touch-action:manipulation;';
  host.appendChild(cv);
  var ctx = cv.getContext('2d');

  var row = document.createElement('div');
  row.style.cssText = 'margin:8px 0;display:flex;gap:8px;flex-wrap:wrap;align-items:center;';
  host.appendChild(row);

  function mkBtn(label) {
    var b = document.createElement('button');
    b.textContent = label;
    b.style.cssText = 'padding:8px 14px;font-size:1em;border-radius:6px;border:1px solid #556;background:#1a2250;color:#fff;cursor:pointer;';
    row.appendChild(b);
    return b;
  }
  var gatherBtn = mkBtn('Gather the flock');
  var scatterBtn = mkBtn('Scatter');

  var status = document.createElement('p');
  status.style.cssText = 'margin:6px 0;min-height:1.3em;font-size:0.95em;';
  status.textContent = 'Tap a star to send the dog.';
  host.appendChild(status);

  var stars = [];
  var i;
  for (i = 0; i < 5; i++) {
    stars.push({ x: 90 + i * 115, y: 46 + (i % 2) * 22, lit: 0, ang: i * 1.2 });
  }

  var sheep = [];
  var cx0 = 330, cy0 = 215;
  for (i = 0; i < 5; i++) {
    sheep.push({ x: cx0 + Math.cos(i * 1.26) * 70, y: cy0 + Math.sin(i * 1.26) * 38, vx: 0, vy: 0 });
  }

  var dog = { on: false, x: 40, y: 260, t: 0, from: 0, startAng: 0 };
  var gather = 0; // target tightness 0..1
  var tight = 0;

  function pickStar(ex, ey) {
    var r = cv.getBoundingClientRect();
    var x = (ex - r.left) * (W / r.width);
    var y = (ey - r.top) * (H / r.height);
    for (var k = 0; k < stars.length; k++) {
      var dx = x - stars[k].x, dy = y - stars[k].y;
      if (dx * dx + dy * dy < 26 * 26) return k;
    }
    return -1;
  }

  function sendDog(k) {
    stars[k].lit = 1;
    dog.on = true; dog.t = 0; dog.from = k;
    dog.startAng = Math.atan2(260 - cy0, 40 - cx0);
    gather = Math.min(1, gather + 0.35);
    status.textContent = 'The dog runs wide round the flock. The flock bunches up.';
  }

  cv.addEventListener('click', function (e) {
    var k = pickStar(e.clientX, e.clientY);
    if (k >= 0) sendDog(k);
  });
  gatherBtn.addEventListener('click', function () {
    gather = 1; dog.on = true; dog.t = 0;
    for (var k = 0; k < stars.length; k++) stars[k].lit = 1;
    status.textContent = 'All five stars lit. The flock is in a tight bunch.';
  });
  scatterBtn.addEventListener('click', function () {
    gather = 0; dog.on = false;
    for (var k = 0; k < stars.length; k++) stars[k].lit = 0;
    status.textContent = 'The flock spreads out again.';
  });

  function step() {
    var k;
    tight += (gather - tight) * 0.02;
    if (dog.on) {
      dog.t += 0.012;
      var ang = dog.startAng + dog.t * 5.5;
      var rr = 150 - tight * 20;
      dog.x = cx0 + Math.cos(ang) * rr * 1.5;
      dog.y = cy0 + Math.sin(ang) * rr * 0.5;
      if (dog.t > 1.3) { dog.on = false; }
    }
    for (k = 0; k < sheep.length; k++) {
      var s = sheep[k];
      var base = k * 1.26;
      var spread = 1 - tight * 0.7;
      var tx = cx0 + Math.cos(base) * 70 * spread + Math.sin(Date.now() / 900 + k) * 3;
      var ty = cy0 + Math.sin(base) * 38 * spread + Math.cos(Date.now() / 1100 + k) * 2;
      s.x += (tx - s.x) * 0.05;
      s.y += (ty - s.y) * 0.05;
    }
    for (k = 0; k < stars.length; k++) {
      stars[k].lit = Math.max(0, stars[k].lit - (gather > 0.9 ? 0 : 0.004));
    }
  }

  function draw() {
    ctx.fillStyle = '#05081a';
    ctx.fillRect(0, 0, W, H);
    var k;
    // hill
    ctx.fillStyle = '#0f1a2e';
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.quadraticCurveTo(W / 2, 140, W, H);
    ctx.closePath();
    ctx.fill();
    // thread between lit stars
    ctx.strokeStyle = 'rgba(255,220,140,0.5)';
    ctx.lineWidth = 1.5;
    var prev = null;
    for (k = 0; k < stars.length; k++) {
      if (stars[k].lit > 0.05) {
        if (prev) { ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(stars[k].x, stars[k].y); ctx.stroke(); }
        prev = stars[k];
      }
    }
    // stars
    for (k = 0; k < stars.length; k++) {
      var st = stars[k];
      var rad = 6 + st.lit * 6;
      ctx.fillStyle = st.lit > 0.05 ? 'rgba(255,230,150,' + (0.5 + st.lit * 0.5) + ')' : '#6a74a8';
      ctx.beginPath(); ctx.arc(st.x, st.y, rad, 0, 6.2832); ctx.fill();
    }
    // sheep
    for (k = 0; k < sheep.length; k++) {
      ctx.fillStyle = '#e6e6ee';
      ctx.beginPath(); ctx.arc(sheep[k].x, sheep[k].y, 9, 0, 6.2832); ctx.fill();
      ctx.fillStyle = '#222';
      ctx.beginPath(); ctx.arc(sheep[k].x + 7, sheep[k].y - 2, 3.2, 0, 6.2832); ctx.fill();
    }
    // dog
    if (dog.on) {
      ctx.fillStyle = '#f2c14e';
      ctx.beginPath(); ctx.arc(dog.x, dog.y, 7, 0, 6.2832); ctx.fill();
      ctx.fillStyle = '#05081a';
      ctx.beginPath(); ctx.arc(dog.x + 2, dog.y - 1, 1.6, 0, 6.2832); ctx.fill();
    }
  }

  function loop() { step(); draw(); requestAnimationFrame(loop); }
  loop();

  var facts = document.createElement('div');
  facts.style.cssText = 'margin-top:12px;padding:10px;background:#141a3a;border-radius:8px;font-size:0.9em;';
  var fh = document.createElement('strong');
  fh.textContent = 'Shaky facts (all unchecked)';
  facts.appendChild(fh);
  var ul = document.createElement('ul');
  ul.style.cssText = 'margin:6px 0 0;padding-left:20px;';
  var items = [
    'Border collies are bred to herd sheep, and I think they work by staring and creeping, not biting (check).',
    'The breed is said to come from the border country between England and Scotland (check).',
    'People often call them very clever dogs, but how you measure that is shaky (check).',
    'Herding dogs may be trained with whistles or voice commands from far away (check).'
  ];
  items.forEach(function (t) {
    var li = document.createElement('li');
    li.textContent = t;
    ul.appendChild(li);
  });
  facts.appendChild(ul);
  host.appendChild(facts);

  var anchor = document.querySelector('body > section:last-of-type') || document.body.lastElementChild;
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(host, anchor);
  else document.body.appendChild(host);
})();
