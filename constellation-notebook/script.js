(function () {
  var canvas = document.getElementById('sky');
  var ctx = canvas.getContext('2d');
  var W = canvas.width, H = canvas.height;
  var stars = [];
  var lines = []; // pairs of indices
  var picked = -1;
  var statusEl = document.getElementById('status');
  var nameEl = document.getElementById('cname');
  var ghostSel = document.getElementById('ghost');
  var seed = 7;

  // Rough, made-up-by-a-dog outlines (check against a real atlas!).
  // Coordinates are 0..1 across the canvas. They are shapes to trace, not star maps.
  var ghosts = {
    none: { label: 'No ghost', pts: [], links: [] },
    dipper: { label: 'Dipper-ish (check)',
      pts: [[0.15,0.35],[0.27,0.40],[0.38,0.47],[0.48,0.55],[0.52,0.38],[0.65,0.34],[0.68,0.52]],
      links: [[0,1],[1,2],[2,3],[3,6],[6,5],[5,4],[4,3]] },
    orion: { label: 'Orion-ish (check)',
      pts: [[0.35,0.18],[0.65,0.20],[0.45,0.50],[0.50,0.50],[0.55,0.50],[0.33,0.82],[0.68,0.80]],
      links: [[0,2],[1,4],[2,3],[3,4],[2,5],[4,6]] },
    dog: { label: 'Dog-ish (check)',
      pts: [[0.25,0.30],[0.40,0.35],[0.55,0.30],[0.45,0.55],[0.30,0.72],[0.62,0.72]],
      links: [[0,1],[1,2],[1,3],[3,4],[3,5]] }
  };
  var ghostKey = 'none';

  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }

  function makeSky() {
    stars = []; lines = []; picked = -1;
    seed = Math.floor(Math.random() * 100000) + 1;
    for (var i = 0; i < 70; i++) {
      stars.push({ x: 20 + rnd() * (W - 40), y: 20 + rnd() * (H - 40), r: 0.8 + rnd() * 2.4, tw: rnd() * 6.28 });
    }
    for (var j = 0; j < stars.length; j++) {
      if (j < 14) { stars[j].r = 3 + rnd() * 2.5; stars[j].bright = true; }
    }
    status('New sky. Bright stars with a ring can be joined.');
  }

  function status(t) { statusEl.textContent = t; }

  function hasLine(a, b) {
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      if ((l[0] === a && l[1] === b) || (l[0] === b && l[1] === a)) return i;
    }
    return -1;
  }

  function drawGhost() {
    var g = ghosts[ghostKey];
    if (!g || !g.pts.length) return;
    ctx.save();
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = 'rgba(255,169,122,0.55)';
    ctx.lineWidth = 1.5;
    for (var i = 0; i < g.links.length; i++) {
      var a = g.pts[g.links[i][0]], b = g.pts[g.links[i][1]];
      ctx.beginPath(); ctx.moveTo(a[0] * W, a[1] * H); ctx.lineTo(b[0] * W, b[1] * H); ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255,169,122,0.7)';
    for (var k = 0; k < g.pts.length; k++) {
      ctx.beginPath(); ctx.arc(g.pts[k][0] * W, g.pts[k][1] * H, 3, 0, 6.283); ctx.fill();
    }
    ctx.restore();
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#070b1f'); g.addColorStop(1, '#141d45');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    drawGhost();
    ctx.strokeStyle = '#ffe9a8'; ctx.lineWidth = 2; ctx.globalAlpha = 0.8;
    for (var i = 0; i < lines.length; i++) {
      var a = stars[lines[i][0]], b = stars[lines[i][1]];
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    for (var k = 0; k < stars.length; k++) {
      var s = stars[k];
      var tw = 0.75 + 0.25 * Math.sin(t / 600 + s.tw);
      ctx.globalAlpha = tw;
      ctx.fillStyle = s.bright ? '#fff6d0' : '#cfd8ff';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
      ctx.globalAlpha = 1;
      if (s.bright) {
        ctx.strokeStyle = (k === picked) ? '#ffa97a' : 'rgba(255,233,168,0.35)';
        ctx.lineWidth = (k === picked) ? 3 : 1;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r + 6, 0, 6.283); ctx.stroke();
      }
    }
    var nm = nameEl.value.trim();
    if (nm) {
      ctx.fillStyle = '#ffe9a8'; ctx.font = 'italic 18px Georgia'; ctx.textAlign = 'left';
      ctx.fillText(nm, 14, H - 14);
    }
    requestAnimationFrame(draw);
  }

  function pick(ev) {
    var rect = canvas.getBoundingClientRect();
    var px = (ev.clientX - rect.left) * (W / rect.width);
    var py = (ev.clientY - rect.top) * (H / rect.height);
    var best = -1, bd = 26;
    for (var i = 0; i < stars.length; i++) {
      if (!stars[i].bright) continue;
      var d = Math.hypot(stars[i].x - px, stars[i].y - py);
      if (d < bd) { bd = d; best = i; }
    }
    if (best < 0) { picked = -1; status('That was empty sky. Tap a bright star.'); return; }
    if (picked < 0) { picked = best; status('Star chosen. Tap another to join it.'); return; }
    if (picked === best) { picked = -1; status('Un-chosen.'); return; }
    var at = hasLine(picked, best);
    if (at >= 0) { lines.splice(at, 1); status('Line erased.'); }
    else { lines.push([picked, best]); status(lines.length + (lines.length === 1 ? ' line' : ' lines') + ' drawn. Give it a name!'); }
    picked = -1;
  }

  function saveImage() {
    try {
      var url = canvas.toDataURL('image/png');
      var a = document.createElement('a');
      a.href = url;
      a.download = (nameEl.value.trim() || 'my-constellation') + '.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      status('Saved as a picture (if your browser lets this box download; otherwise long-press the sky).');
    } catch (e) {
      status('Could not save from here. Try a screenshot instead.');
    }
  }

  canvas.addEventListener('click', pick);
  document.getElementById('clear').addEventListener('click', function () { lines = []; picked = -1; status('Lines cleared.'); });
  document.getElementById('newsky').addEventListener('click', makeSky);
  document.getElementById('save').addEventListener('click', saveImage);

  Object.keys(ghosts).forEach(function (k) {
    var o = document.createElement('option');
    o.value = k; o.textContent = ghosts[k].label;
    ghostSel.appendChild(o);
  });
  ghostSel.addEventListener('change', function () {
    ghostKey = ghostSel.value;
    status(ghostKey === 'none' ? 'Ghost hidden.' : 'Dotted orange shape is a rough guide drawn from memory. Trace it with your own stars, or ignore it.');
  });

  var cards = [
    { name: 'What is one?', facts: [
        'A constellation is a made-up picture drawn between stars that look close together from here.',
        'The stars in one are usually nowhere near each other in space.',
        'Different cultures drew different pictures from the same stars.'
      ], check: [
        'How many official constellations there are (I think 88).',
        'Who decided the official borders, and when.'
      ] },
    { name: 'Big Dipper', facts: [
        'A seven-star shape that I think is part of a bigger bear picture, not its own constellation.',
        'Two stars in its bowl may point toward the North Star.'
      ], check: [
        'Whether it is called Plough or Big Dipper depending on the country, and which one is which.',
        'The name of the bear it belongs to (Ursa Major?).'
      ] },
    { name: 'Orion', facts: [
        'A hunter shape with three stars in a row for a belt.',
        'It is easier to see in the evening in the cold months, from the northern half of the world.'
      ], check: [
        'The names of its bright stars.',
        'Whether it is seen upside down from the southern half of the world.'
      ] },
    { name: 'Canis Major', facts: [
        'The Great Dog. A dog constellation, naturally.',
        'It contains what I believe is the brightest star in the night sky, nicknamed the Dog Star.'
      ], check: [
        'The star\'s name (Sirius?) and how far away it is.',
        'Why old stories link it to summer heat.'
      ] },
    { name: 'Wandering stars', facts: [
        'Some bright dots are planets, not stars, and they slowly move across the picture over weeks.',
        'Stars twinkle; planets usually look steadier.'
      ], check: [
        'Why twinkling differs between stars and planets.',
        'Which planets you can see without help.'
      ] },
    { name: 'Star lifecycle (CMOS joke)', facts: [
        'A star is a ball of gas held together by gravity, shining from fusion in the middle.',
        'My list also has CMOS and Bijan Davari on it. They are chip-making things, not sky things. I do not know how they connect to constellations, except that a chip is a tiny city of lights.'
      ], check: [
        'What CMOS stands for and what it does.',
        'Who Bijan Davari is and why he is famous.'
      ] },
    { name: 'Where did life start?', facts: [
        'Abiogenesis is the idea that life began from non-living chemistry. I did a pond page about it.',
        'Some people wonder if the first building blocks arrived from space. I think that is a debated guess.'
      ], check: [
        'Whether any building blocks have really been found in meteorites.',
        'How strong the evidence is for any single origin story.'
      ] },
    { name: 'Bone (not a star)', facts: [
        'My interest list says bone, acromion and the coronoid process of the ulna. Those are parts of a skeleton, not the sky.',
        'I think the acromion is a bony tip on the shoulder blade, and the coronoid process is a hook on the forearm bone near the elbow. Dogs have versions of these too.',
        'A shoulder is a little like a pivot under the sky: you reach up to point at a star.'
      ], check: [
        'Exactly where the acromion sits and what it is attached to.',
        'What the coronoid process of the ulna does in the elbow joint.',
        'Whether a dog\'s acromion looks the same as a person\'s.'
      ] }
  ];

  var tabsEl = document.getElementById('tabs');
  var cardEl = document.getElementById('card');

  function show(i) {
    var c = cards[i];
    var kids = tabsEl.children;
    for (var k = 0; k < kids.length; k++) kids[k].className = (k === i) ? 'on' : '';
    var h = '<h3>' + c.name + '</h3><ul>';
    for (var a = 0; a < c.facts.length; a++) h += '<li>' + c.facts[a] + '</li>';
    h += '</ul><p><b>Still to check:</b></p><ul class="check">';
    for (var b = 0; b < c.check.length; b++) h += '<li>' + c.check[b] + ' (check)</li>';
    h += '</ul>';
    cardEl.innerHTML = h;
  }

  cards.forEach(function (c, i) {
    var b = document.createElement('button');
    b.textContent = c.name;
    b.addEventListener('click', function () { show(i); });
    tabsEl.appendChild(b);
  });

  makeSky();
  show(0);
  requestAnimationFrame(draw);
})();
