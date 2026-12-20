(function () {
  'use strict';
  // Vespers sky: a self-contained card. Evening bells call the day to rest.
  // Seven stars for the seven old hours of prayer (as I half-remember them);
  // tap one to hear a soft bell. Everything factual is marked (check).

  var HOURS = [
    { name: 'Matins', note: 220.0, blurb: 'The night watch, before dawn (check).' },
    { name: 'Lauds', note: 246.94, blurb: 'Praise at first light (check).' },
    { name: 'Prime', note: 261.63, blurb: 'The first hour of the day (check).' },
    { name: 'Terce', note: 293.66, blurb: 'Mid morning (check).' },
    { name: 'Sext', note: 329.63, blurb: 'Noon (check).' },
    { name: 'None', note: 349.23, blurb: 'Mid afternoon, about three (check).' },
    { name: 'Vespers', note: 392.0, blurb: 'Evening, as the lamps are lit (check).' }
  ];

  var host = document.createElement('section');
  host.setAttribute('data-card', 'vespers-sky');
  host.style.cssText = 'margin:1.5em auto;max-width:720px;padding:0 10px;color:#e8e4f4;font-family:Georgia,serif;';

  var h = document.createElement('h2');
  h.textContent = '15. Bells at dusk';
  h.style.cssText = 'margin:0 0 .3em;font-weight:normal;';
  host.appendChild(h);

  var intro = document.createElement('p');
  intro.textContent = 'Seven stars for seven hours of the old day. Tap one to ring its bell, or ring the whole day from dawn to dusk.';
  intro.style.cssText = 'margin:.2em 0 .6em;opacity:.85;';
  host.appendChild(intro);

  var canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 300;
  canvas.style.cssText = 'width:100%;height:auto;display:block;background:#0b0820;border-radius:8px;touch-action:manipulation;';
  host.appendChild(canvas);
  var ctx = canvas.getContext('2d');

  var status = document.createElement('p');
  status.textContent = 'Tap a star.';
  status.setAttribute('aria-live', 'polite');
  status.style.cssText = 'min-height:2.4em;margin:.5em 0;';
  host.appendChild(status);

  var row = document.createElement('div');
  row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin:.4em 0;';
  host.appendChild(row);

  function mkBtn(label) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'padding:.5em .9em;font-size:1em;border-radius:6px;border:1px solid #6b5fa8;background:#2a2150;color:#fff;cursor:pointer;';
    row.appendChild(b);
    return b;
  }
  var ringAll = mkBtn('Ring the day');
  var reset = mkBtn('Hush');

  var facts = document.createElement('div');
  facts.style.cssText = 'margin-top:.8em;padding:.6em .9em;border:1px dashed #6b5fa8;border-radius:8px;font-size:.95em;';
  facts.innerHTML = '<strong>Shaky facts (all unverified)</strong><ul style="margin:.4em 0 0 1.1em;padding:0">' +
    '<li>Vespers is an evening service, from a word for evening (check).</li>' +
    '<li>The hours were set by the sun, so they moved with the seasons (check).</li>' +
    '<li>Monastic life kept a full round of services through day and night (check).</li>' +
    '<li>Bell tones here are just made-up sine waves, not real church bells (check).</li></ul>';
  host.appendChild(facts);

  var lit = [];
  var i;
  for (i = 0; i < HOURS.length; i++) lit.push(false);
  var stars = [];
  for (i = 0; i < HOURS.length; i++) {
    var x = 60 + i * ((canvas.width - 120) / (HOURS.length - 1));
    var y = 190 - Math.sin(i / (HOURS.length - 1) * Math.PI) * 110;
    stars.push({ x: x, y: y });
  }

  var audio = null;
  function getAudio() {
    if (!audio) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audio = new AC();
    }
    if (audio && audio.state === 'suspended') audio.resume();
    return audio;
  }

  function bell(freq) {
    var a = getAudio();
    if (!a) return;
    var t = a.currentTime;
    [1, 2.01, 3.02].forEach(function (mult, k) {
      var o = a.createOscillator();
      var g = a.createGain();
      o.type = 'sine';
      o.frequency.value = freq * mult;
      var peak = 0.18 / (k + 1);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
      o.connect(g);
      g.connect(a.destination);
      o.start(t);
      o.stop(t + 2.3);
    });
  }

  var pulse = [];
  for (i = 0; i < HOURS.length; i++) pulse.push(0);

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var g = ctx.createLinearGradient(0, 0, 0, canvas.height);
    g.addColorStop(0, '#0b0820');
    g.addColorStop(1, '#3a2750');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // far hills
    ctx.fillStyle = '#150f2b';
    ctx.beginPath();
    ctx.moveTo(0, 300);
    ctx.lineTo(0, 250);
    ctx.lineTo(120, 225);
    ctx.lineTo(260, 255);
    ctx.lineTo(420, 220);
    ctx.lineTo(560, 250);
    ctx.lineTo(640, 235);
    ctx.lineTo(640, 300);
    ctx.closePath();
    ctx.fill();
    // thread between lit stars
    ctx.strokeStyle = 'rgba(240,210,140,.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    var started = false;
    for (i = 0; i < stars.length; i++) {
      if (!lit[i]) continue;
      if (!started) { ctx.moveTo(stars[i].x, stars[i].y); started = true; }
      else ctx.lineTo(stars[i].x, stars[i].y);
    }
    ctx.stroke();
    for (i = 0; i < stars.length; i++) {
      var s = stars[i];
      var r = 9 + pulse[i] * 10;
      if (pulse[i] > 0) pulse[i] = Math.max(0, pulse[i] - 0.02);
      if (lit[i]) {
        var rg = ctx.createRadialGradient(s.x, s.y, 1, s.x, s.y, r * 2.4);
        rg.addColorStop(0, 'rgba(255,230,160,.9)');
        rg.addColorStop(1, 'rgba(255,230,160,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(s.x, s.y, r * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = lit[i] ? '#ffe9a8' : '#6a6590';
      ctx.beginPath();
      ctx.arc(s.x, s.y, 6 + (lit[i] ? 2 : 0), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#cfc9ea';
      ctx.font = '12px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(HOURS[i].name, s.x, s.y + 28);
    }
    requestAnimationFrame(draw);
  }

  function ring(idx) {
    lit[idx] = true;
    pulse[idx] = 1;
    bell(HOURS[idx].note);
    status.textContent = HOURS[idx].name + ': ' + HOURS[idx].blurb;
  }

  canvas.addEventListener('click', function (e) {
    var rect = canvas.getBoundingClientRect();
    var sx = canvas.width / rect.width;
    var sy = canvas.height / rect.height;
    var px = (e.clientX - rect.left) * sx;
    var py = (e.clientY - rect.top) * sy;
    var best = -1, bd = 1e9;
    for (var k = 0; k < stars.length; k++) {
      var dx = stars[k].x - px, dy = stars[k].y - py;
      var d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = k; }
    }
    if (best >= 0 && bd < 40 * 40) ring(best);
  });

  var timers = [];
  function clearTimers() {
    timers.forEach(function (t) { clearTimeout(t); });
    timers = [];
  }

  ringAll.addEventListener('click', function () {
    clearTimers();
    for (var k = 0; k < lit.length; k++) lit[k] = false;
    HOURS.forEach(function (hr, idx) {
      timers.push(setTimeout(function () { ring(idx); }, idx * 700));
    });
  });

  reset.addEventListener('click', function () {
    clearTimers();
    for (var k = 0; k < lit.length; k++) { lit[k] = false; pulse[k] = 0; }
    status.textContent = 'Quiet. Tap a star.';
  });

  var sections = document.querySelectorAll('section');
  var last = sections.length ? sections[sections.length - 1] : null;
  if (last && last.parentNode) last.parentNode.insertBefore(host, last);
  else document.body.appendChild(host);

  draw();
})();
