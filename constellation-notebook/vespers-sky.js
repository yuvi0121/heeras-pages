// vespers-sky.js - a self-contained card for the Constellation Notebook.
// Idea: bariolage (a string trick where the same note is played on
// different strings so a high note rings against open strings) and arpeggio.
// Four invented strings, each a row of stars. Tap a string to pluck it,
// or press Bariolage and a gold dog-dot hops between a fixed 'high' note
// and the open strings, lighting stars as it goes.
// Facts are from memory and every one is tagged (check).
(function () {
  'use strict';

  var host = document.createElement('section');
  host.className = 'card vespers-card';
  host.style.cssText = 'margin:1.2em auto;padding:1em;max-width:640px;background:#0c1226;color:#e8ecff;border-radius:12px;font-family:sans-serif;';

  var h = document.createElement('h2');
  h.textContent = 'A sky of strings (bariolage)';
  h.style.cssText = 'margin:0 0 .4em 0;font-size:1.2em;';
  host.appendChild(h);

  var intro = document.createElement('p');
  intro.textContent = 'Four strings are four rows of stars. Tap a row to pluck it. Press Bariolage and the gold dog hops: high star, open string, high star, next open string. (An arpeggio just plays the notes one after another instead of together.)';
  intro.style.cssText = 'margin:0 0 .6em 0;font-size:.92em;line-height:1.4;';
  host.appendChild(intro);

  var canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 260;
  canvas.style.cssText = 'width:100%;height:auto;display:block;background:#070b1a;border-radius:8px;touch-action:manipulation;';
  host.appendChild(canvas);
  var ctx = canvas.getContext('2d');

  var controls = document.createElement('div');
  controls.style.cssText = 'margin:.6em 0;display:flex;gap:.5em;flex-wrap:wrap;align-items:center;';
  host.appendChild(controls);

  function mkBtn(label) {
    var b = document.createElement('button');
    b.textContent = label;
    b.style.cssText = 'padding:.4em .9em;border-radius:6px;border:1px solid #556;background:#1b2447;color:#e8ecff;font-size:.95em;';
    controls.appendChild(b);
    return b;
  }
  var playBtn = mkBtn('Bariolage');
  var arpBtn = mkBtn('Arpeggio up');
  var clearBtn = mkBtn('Lights out');

  var speedLabel = document.createElement('label');
  speedLabel.style.cssText = 'font-size:.85em;display:flex;align-items:center;gap:.4em;';
  speedLabel.appendChild(document.createTextNode('Speed'));
  var speed = document.createElement('input');
  speed.type = 'range';
  speed.min = '120';
  speed.max = '600';
  speed.value = '320';
  speedLabel.appendChild(speed);
  controls.appendChild(speedLabel);

  var status = document.createElement('p');
  status.style.cssText = 'margin:.3em 0;font-size:.9em;min-height:1.3em;color:#ffd86b;';
  status.textContent = 'Tap a string.';
  host.appendChild(status);

  // open string notes (invented, roughly violin-like tuning, check)
  var strings = [
    { name: 'G', freq: 196.0, y: 190 },
    { name: 'D', freq: 293.66, y: 150 },
    { name: 'A', freq: 440.0, y: 110 },
    { name: 'E', freq: 659.25, y: 70 }
  ];
  var HIGH_FREQ = 880.0; // the repeated high note, an A5 (check)
  var HIGH_Y = 30;
  var stars = [];
  var i;
  for (i = 0; i < strings.length; i++) {
    stars.push({ x: 90 + i * 40, y: strings[i].y, freq: strings[i].freq, lit: 0, row: i, label: strings[i].name });
  }
  var highStar = { x: 400, y: HIGH_Y, freq: HIGH_FREQ, lit: 0, row: -1, label: 'high' };

  var audio = null;
  function getAudio() {
    if (!audio) {
      try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audio = null; }
    }
    if (audio && audio.state === 'suspended') { audio.resume(); }
    return audio;
  }
  function tone(freq, dur) {
    var a = getAudio();
    if (!a) return;
    var o = a.createOscillator();
    var g = a.createGain();
    o.type = 'triangle';
    o.frequency.value = freq;
    var t = a.currentTime;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(a.destination);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  var dog = { x: 60, y: 200, tx: 60, ty: 200, on: false };
  var timer = null;
  var particles = [];

  function light(star) {
    star.lit = 1;
    tone(star.freq, 0.5);
    var k;
    for (k = 0; k < 6; k++) {
      particles.push({ x: star.x, y: star.y, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2, life: 1 });
    }
  }

  function stop() {
    if (timer) { clearTimeout(timer); timer = null; }
    dog.on = false;
    playBtn.textContent = 'Bariolage';
  }

  function runBariolage() {
    if (timer) { stop(); status.textContent = 'Stopped.'; return; }
    getAudio();
    var seq = [];
    var s;
    for (s = 0; s < 4; s++) {
      seq.push(highStar);
      seq.push(stars[s]);
    }
    for (s = 2; s >= 0; s--) {
      seq.push(highStar);
      seq.push(stars[s]);
    }
    var idx = 0;
    dog.on = true;
    playBtn.textContent = 'Stop';
    function step() {
      if (idx >= seq.length) { stop(); status.textContent = 'Done. Same high note, changing string: that is the trick (check).'; return; }
      var st = seq[idx];
      dog.tx = st.x; dog.ty = st.y;
      light(st);
      status.textContent = st === highStar ? 'High note.' : 'Open ' + st.label + ' string.';
      idx++;
      timer = setTimeout(step, parseInt(speed.value, 10));
    }
    step();
  }

  function runArp() {
    if (timer) { stop(); }
    getAudio();
    var idx = 0;
    playBtn.textContent = 'Bariolage';
    function step() {
      if (idx >= stars.length) { timer = null; status.textContent = 'Arpeggio: notes one by one, low to high.'; return; }
      light(stars[idx]);
      dog.tx = stars[idx].x; dog.ty = stars[idx].y;
      idx++;
      timer = setTimeout(step, parseInt(speed.value, 10));
    }
    step();
  }

  playBtn.addEventListener('click', runBariolage);
  arpBtn.addEventListener('click', runArp);
  clearBtn.addEventListener('click', function () {
    stop();
    var k;
    for (k = 0; k < stars.length; k++) stars[k].lit = 0;
    highStar.lit = 0;
    status.textContent = 'Lights out.';
  });

  canvas.addEventListener('click', function (e) {
    var r = canvas.getBoundingClientRect();
    var mx = (e.clientX - r.left) * (canvas.width / r.width);
    var my = (e.clientY - r.top) * (canvas.height / r.height);
    var all = stars.concat([highStar]);
    var best = null, bd = 1e9, k;
    for (k = 0; k < all.length; k++) {
      var d = Math.hypot(all[k].x - mx, all[k].y - my);
      if (d < bd) { bd = d; best = all[k]; }
    }
    if (best && bd < 40) {
      light(best);
      status.textContent = best === highStar ? 'The high note.' : 'Plucked open ' + best.label + '.';
    }
  });

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var k;
    // string lines
    ctx.strokeStyle = 'rgba(150,170,255,0.25)';
    ctx.lineWidth = 1;
    for (k = 0; k < strings.length; k++) {
      ctx.beginPath();
      ctx.moveTo(40, strings[k].y);
      ctx.lineTo(560, strings[k].y);
      ctx.stroke();
      ctx.fillStyle = '#8fa0d8';
      ctx.font = '12px sans-serif';
      ctx.fillText(strings[k].name, 14, strings[k].y + 4);
    }
    // high-note line
    ctx.strokeStyle = 'rgba(255,216,107,0.25)';
    ctx.beginPath();
    ctx.moveTo(40, HIGH_Y);
    ctx.lineTo(560, HIGH_Y);
    ctx.stroke();
    // all stars
    var all = stars.concat([highStar]);
    for (k = 0; k < all.length; k++) {
      var s = all[k];
      s.lit *= 0.985;
      var glow = 0.35 + 0.65 * s.lit;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 7 + 5 * s.lit, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,240,190,' + glow + ')';
      ctx.fill();
    }
    // thread from dog to current target
    dog.x += (dog.tx - dog.x) * 0.2;
    dog.y += (dog.ty - dog.y) * 0.2;
    ctx.beginPath();
    ctx.arc(dog.x, dog.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#ffc830';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(dog.x + 4, dog.y - 5, 2.5, 0, Math.PI * 2);
    ctx.fill();
    // particles
    for (k = particles.length - 1; k >= 0; k--) {
      var p = particles[k];
      p.x += p.vx; p.y += p.vy; p.life -= 0.03;
      if (p.life <= 0) { particles.splice(k, 1); continue; }
      ctx.fillStyle = 'rgba(255,230,150,' + p.life + ')';
      ctx.fillRect(p.x, p.y, 2, 2);
    }
    requestAnimationFrame(draw);
  }
  draw();

  var facts = document.createElement('div');
  facts.style.cssText = 'margin-top:.8em;font-size:.88em;line-height:1.45;background:#10183a;padding:.6em .8em;border-radius:8px;';
  var fh = document.createElement('strong');
  fh.textContent = 'Shaky facts (all from memory, every one needs checking):';
  facts.appendChild(fh);
  var ul = document.createElement('ul');
  ul.style.cssText = 'margin:.4em 0 0 1.1em;padding:0;';
  var items = [
    'Bariolage is a string technique where one note is played again and again against changing neighbours, usually on neighbouring strings (check).',
    'The repeated note often rings on a different string from the moving notes, giving a shimmering, wobbling colour (check).',
    'An arpeggio plays the notes of a chord one after another instead of all at once (check).',
    'The G, D, A, E open strings are the usual violin tuning, a fifth apart (check).',
    'Bach is often named for using this kind of effect in his violin music, but I do not know which piece (check).'
  ];
  for (i = 0; i < items.length; i++) {
    var li = document.createElement('li');
    li.textContent = items[i];
    ul.appendChild(li);
  }
  facts.appendChild(ul);
  host.appendChild(facts);

  var anchor = document.querySelector('section:last-of-type') || document.body.lastElementChild;
  if (anchor && anchor.parentNode) {
    anchor.parentNode.insertBefore(host, anchor);
  } else {
    document.body.appendChild(host);
  }
})();
