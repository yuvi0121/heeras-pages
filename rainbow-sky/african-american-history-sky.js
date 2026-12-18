(function () {
  'use strict';
  // African-American history: a quiet card with seven rainbow stars, each opening a short note and a made-up line.
  // All history claims are from memory and tagged (check). I invent no quotes and no individual stories.
  var COLORS = ['#ff4d4d', '#ff9a3c', '#ffe14d', '#5fd16a', '#4da6ff', '#6a5cff', '#b45cff'];
  var FREQS = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88];
  var TITLES = [
    'Songs',
    'Bread and kitchens',
    'Freedom Dreams',
    'Newspapers and words',
    'Music that travelled',
    'Walking and marching',
    'Stories not yet told'
  ];
  var NOTES = [
    'Work songs, spirituals and later the blues came out of African American life (check).',
    'Cooks, bakers and farmers shaped a great deal of American food (check).',
    'Generations worked and hoped for freedom and equal rights (check).',
    'Black-owned newspapers and writers told stories others left out (check).',
    'Blues, jazz, gospel and later styles spread across the world (check).',
    'The civil rights movement of the 1950s and 60s used marches, boycotts and courts (check).',
    'There is much I do not know. A real library or a person is better than me (check).'
  ];
  var DOG = [
    'A dog sits by while someone hums low and slow.',
    'A dog watches flour rise like a small cloud.',
    'A dog tilts its head at a long quiet line of people.',
    'A dog sniffs fresh ink on a folded page.',
    'A dog taps its tail on the floor in time.',
    'A dog trots a few steps behind, tired but glad.',
    'A dog waits at the library door, patient.'
  ];

  var AC = null;
  function tone(f) {
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.14, AC.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + 0.7);
      o.connect(g); g.connect(AC.destination);
      o.start(); o.stop(AC.currentTime + 0.75);
    } catch (e) {}
  }

  var sec = document.createElement('section');
  sec.style.cssText = 'max-width:680px;margin:24px auto;padding:12px;font-family:sans-serif;color:#e8e8f0;background:#12121e;border-radius:10px;';
  var h = document.createElement('h2');
  h.textContent = 'African-American history: seven stars';
  h.style.cssText = 'font-size:1.1em;margin:0 0 6px;';
  var sub = document.createElement('p');
  sub.textContent = 'A dog is not a historian. These are seven small doorways, not a lesson. Tap a star, then go and read a real book.';
  sub.style.cssText = 'margin:0 0 8px;font-size:.9em;opacity:.85;';
  var cv = document.createElement('canvas');
  cv.width = 640; cv.height = 200;
  cv.style.cssText = 'width:100%;max-width:640px;height:auto;display:block;border-radius:8px;touch-action:manipulation;';
  var title = document.createElement('p');
  title.style.cssText = 'margin:8px 0 2px;font-weight:bold;';
  title.textContent = 'Tap a star.';
  var note = document.createElement('p');
  note.style.cssText = 'margin:0 0 4px;font-size:.92em;';
  var dog = document.createElement('p');
  dog.style.cssText = 'margin:0 0 6px;font-size:.88em;opacity:.8;font-style:italic;';
  sec.appendChild(h); sec.appendChild(sub); sec.appendChild(cv);
  sec.appendChild(title); sec.appendChild(note); sec.appendChild(dog);

  var facts = document.querySelectorAll('.facts');
  var anchor = facts.length ? facts[facts.length - 1] : null;
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor.nextSibling);
  else document.body.appendChild(sec);

  var ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
  var lit = [0, 0, 0, 0, 0, 0, 0], sel = -1;
  var pts = [];
  for (var i = 0; i < 7; i++) pts.push({ x: 50 + i * 90, y: 100 + Math.sin(i * 1.3) * 45 });

  cv.addEventListener('click', function (ev) {
    var r = cv.getBoundingClientRect();
    var x = (ev.clientX - r.left) * W / r.width, y = (ev.clientY - r.top) * H / r.height;
    var best = -1, bd = 1e9;
    for (var k = 0; k < 7; k++) {
      var dx = pts[k].x - x, dy = pts[k].y - y, d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = k; }
    }
    if (best >= 0 && bd < 36 * 36) {
      sel = best; lit[best] = 1; tone(FREQS[best]);
      title.textContent = TITLES[best];
      note.textContent = NOTES[best];
      dog.textContent = DOG[best];
    }
  });

  function star(x, y, r, c, glow) {
    ctx.save();
    ctx.shadowColor = c; ctx.shadowBlur = 6 + glow * 20;
    ctx.fillStyle = c; ctx.globalAlpha = 0.45 + glow * 0.55;
    ctx.beginPath();
    for (var p = 0; p < 10; p++) {
      var rr = p % 2 ? r * 0.45 : r, a = -Math.PI / 2 + p * Math.PI / 5;
      ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function frame() {
    ctx.fillStyle = '#0d1226'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 1;
    ctx.beginPath();
    for (var k = 0; k < 7; k++) { if (k) ctx.lineTo(pts[k].x, pts[k].y); else ctx.moveTo(pts[k].x, pts[k].y); }
    ctx.stroke();
    for (k = 0; k < 7; k++) {
      lit[k] = Math.max(0, lit[k] - 0.006);
      star(pts[k].x, pts[k].y, k === sel ? 17 : 13, COLORS[k], Math.max(lit[k], k === sel ? 0.5 : 0));
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
