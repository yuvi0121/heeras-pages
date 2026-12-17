// vespers-sky.js: a self-contained card for Vespers and the Aposticha.
// Five stars in a row, one per part of an evening service (as I half remember it).
// Tap a star to light it and read a line. Press Chant to hear a soft rising and
// falling line, a note per star. A Dusk slider dims the sky and the stars brighten.
// Every fact is tagged (check). Nothing here is verified.
(function () {
  'use strict';

  var STEPS = [
    { name: 'Opening', line: 'Evening begins. A lamp is lit (check).', freq: 262 },
    { name: 'Psalms', line: 'Psalms are sung or read, often one evening psalm (check).', freq: 294 },
    { name: 'Hymn', line: 'A hymn for the end of the day (check).', freq: 330 },
    { name: 'Aposticha', line: 'Verses sung near the end of Vespers in some Eastern traditions (check).', freq: 392 },
    { name: 'Blessing', line: 'A closing blessing, then everyone goes home in the dark (check).', freq: 330 }
  ];

  var FACTS = [
    'Vespers is an evening prayer service in several Christian traditions (check).',
    'The word comes from a Latin word for evening (check).',
    'Aposticha are short verses with a refrain, sung in the Orthodox evening service as far as I know (check).',
    'Armand-Louis Couperin was a French composer and organist in the 1700s, and I think he wrote music for churches (check).',
    'Constellations are made up by people; the stars in them are not near each other (check).'
  ];

  var lit = [false, false, false, false, false];
  var audio = null;
  var chanting = false;
  var timer = null;

  var section = document.createElement('section');
  section.className = 'card';
  section.style.cssText = 'max-width:640px;margin:1em auto;padding:0.8em;border:1px solid #556;border-radius:8px;background:#0b1026;color:#eef;font-family:sans-serif;';

  var h = document.createElement('h2');
  h.textContent = '15. An evening sky: Vespers and the Aposticha';
  h.style.cssText = 'font-size:1.1em;margin:0 0 0.5em 0;';
  section.appendChild(h);

  var canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 220;
  canvas.style.cssText = 'width:100%;max-width:600px;height:auto;display:block;background:#0b1026;border-radius:6px;';
  section.appendChild(canvas);

  var status = document.createElement('p');
  status.style.cssText = 'min-height:2.6em;margin:0.5em 0;';
  status.textContent = 'Tap a star to light it.';
  section.appendChild(status);

  var row = document.createElement('div');
  row.style.cssText = 'display:flex;gap:0.5em;flex-wrap:wrap;align-items:center;margin-bottom:0.5em;';
  var chantBtn = document.createElement('button');
  chantBtn.textContent = 'Chant';
  var clearBtn = document.createElement('button');
  clearBtn.textContent = 'Lights out';
  var lbl = document.createElement('label');
  lbl.textContent = 'Dusk ';
  var slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '0';
  slider.max = '100';
  slider.value = '50';
  lbl.appendChild(slider);
  row.appendChild(chantBtn);
  row.appendChild(clearBtn);
  row.appendChild(lbl);
  section.appendChild(row);

  var fh = document.createElement('h3');
  fh.textContent = 'Shaky facts';
  fh.style.cssText = 'font-size:1em;margin:0.6em 0 0.2em 0;';
  section.appendChild(fh);
  var ul = document.createElement('ul');
  ul.style.cssText = 'margin:0;padding-left:1.2em;font-size:0.9em;';
  FACTS.forEach(function (f) {
    var li = document.createElement('li');
    li.textContent = f;
    ul.appendChild(li);
  });
  section.appendChild(ul);

  var ctx = canvas.getContext('2d');

  function pos(i) {
    var x = 70 + i * 115;
    var y = [150, 110, 80, 60, 100][i];
    return { x: x, y: y };
  }

  function draw() {
    var dusk = slider.value / 100;
    var r = Math.round(11 + (1 - dusk) * 50);
    var g = Math.round(16 + (1 - dusk) * 20);
    var b = Math.round(38 + (1 - dusk) * 40);
    ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
    ctx.fillRect(0, 0, 600, 220);
    // dim background stars
    ctx.fillStyle = 'rgba(255,255,255,' + (0.2 + dusk * 0.5) + ')';
    for (var k = 0; k < 40; k++) {
      var sx = (k * 97) % 600;
      var sy = (k * 53) % 140;
      ctx.fillRect(sx, sy, 1.5, 1.5);
    }
    // thread
    ctx.strokeStyle = 'rgba(255,220,140,0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    var started = false;
    for (var i = 0; i < 5; i++) {
      if (!lit[i]) continue;
      var p = pos(i);
      if (!started) { ctx.moveTo(p.x, p.y); started = true; } else { ctx.lineTo(p.x, p.y); }
    }
    ctx.stroke();
    // stars
    for (var j = 0; j < 5; j++) {
      var q = pos(j);
      ctx.beginPath();
      ctx.arc(q.x, q.y, lit[j] ? 11 : 7, 0, Math.PI * 2);
      ctx.fillStyle = lit[j] ? '#ffe9a8' : 'rgba(200,210,255,0.5)';
      ctx.fill();
      ctx.fillStyle = '#cdd';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(STEPS[j].name, q.x, q.y + 28);
    }
    // horizon
    ctx.fillStyle = '#05070f';
    ctx.fillRect(0, 195, 600, 25);
  }

  function tone(freq) {
    try {
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      var o = audio.createOscillator();
      var g = audio.createGain();
      o.type = 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.2, audio.currentTime + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.9);
      o.connect(g);
      g.connect(audio.destination);
      o.start();
      o.stop(audio.currentTime + 1);
    } catch (e) { /* no sound, fine */ }
  }

  function light(i, on) {
    lit[i] = on;
    if (on) {
      tone(STEPS[i].freq);
      status.textContent = STEPS[i].name + ': ' + STEPS[i].line;
    } else {
      status.textContent = STEPS[i].name + ' star dimmed.';
    }
    draw();
  }

  canvas.addEventListener('click', function (e) {
    var rect = canvas.getBoundingClientRect();
    var x = (e.clientX - rect.left) * (600 / rect.width);
    var y = (e.clientY - rect.top) * (220 / rect.height);
    for (var i = 0; i < 5; i++) {
      var p = pos(i);
      var dx = x - p.x, dy = y - p.y;
      if (dx * dx + dy * dy < 26 * 26) {
        light(i, !lit[i]);
        return;
      }
    }
  });

  function stopChant() {
    chanting = false;
    if (timer) { clearTimeout(timer); timer = null; }
    chantBtn.textContent = 'Chant';
  }

  chantBtn.addEventListener('click', function () {
    if (chanting) { stopChant(); return; }
    chanting = true;
    chantBtn.textContent = 'Stop';
    lit = [false, false, false, false, false];
    draw();
    var i = 0;
    function step() {
      if (!chanting) return;
      if (i >= 5) { stopChant(); status.textContent = 'Amen. The sky is quiet.'; return; }
      light(i, true);
      i++;
      timer = setTimeout(step, 1100);
    }
    step();
  });

  clearBtn.addEventListener('click', function () {
    stopChant();
    lit = [false, false, false, false, false];
    status.textContent = 'Lights out. Tap a star to start again.';
    draw();
  });

  slider.addEventListener('input', draw);

  var sections = document.querySelectorAll('section');
  var last = sections.length ? sections[sections.length - 1] : null;
  if (last && last.parentNode) {
    last.parentNode.insertBefore(section, last);
  } else {
    document.body.appendChild(section);
  }
  draw();
})();
