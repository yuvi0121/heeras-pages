// arabic-braille-sky.js
// A self-contained card for rainbow-sky: seven rainbow-coloured Braille cells.
// Each cell is a 2x3 grid of dots. Tap a cell to light its raised dots, hear a note,
// and read a short invented dog-line. The cell patterns are standard-looking Braille
// shapes, but I am NOT sure which Arabic letter each one stands for, so the card
// labels them only as 'cell 1..7' and never claims a letter. Not wired in yet.
// All facts are from memory and tagged (check).
(function () {
  'use strict';

  var COLOURS = ['#ff4d4d', '#ff944d', '#ffd84d', '#6bd96b', '#4dc3ff', '#6b6bff', '#c26bff'];
  var NOTES = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88];
  // dots numbered 1-6: left column 1,2,3 top to bottom, right column 4,5,6
  var CELLS = [
    [1], [1, 2], [1, 4], [1, 4, 5], [1, 5], [1, 2, 4], [1, 2, 4, 5]
  ];
  var LINES = [
    'One dot. A dog\'s nose is one dot too: small, and it knows.',
    'Two dots in a line, like two paw prints in a row.',
    'Dots side by side, like two ears listening.',
    'Three dots, a tiny triangle, like a sniffed crumb trail.',
    'A diagonal pair, like a tail wag caught in mid-air.',
    'Three dots again, but in a different order. Fingers read the order.',
    'Four dots, nearly a full square. Reading with fingertips is slow and warm.'
  ];

  var FACTS = [
    'Braille cells are a grid of two columns by three rows, six dots (check).',
    'Arabic Braille is read left to right, even though print Arabic goes right to left (check).',
    'Many Braille alphabets are adapted from French Braille (check).',
    'Arabic Braille may also be called a letter-for-letter mapping of Arabic letters (check).'
  ];

  var audio = null;
  function ctx() {
    if (!audio) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audio = new AC();
    }
    if (audio.state === 'suspended') audio.resume();
    return audio;
  }
  function beep(freq) {
    var a = ctx();
    if (!a) return;
    var o = a.createOscillator(), g = a.createGain();
    o.type = 'triangle';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.2, a.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.7);
    o.connect(g); g.connect(a.destination);
    o.start(); o.stop(a.currentTime + 0.75);
  }

  var sec = document.createElement('section');
  sec.className = 'facts';
  sec.style.cssText = 'max-width:640px;margin:24px auto;padding:12px;text-align:center;';
  var h = document.createElement('h2');
  h.textContent = 'Arabic Braille cells';
  sec.appendChild(h);
  var intro = document.createElement('p');
  intro.textContent = 'Seven cells, seven colours. Tap one. I do not know which letter each stands for, so I just call them cells.';
  sec.appendChild(intro);

  var cv = document.createElement('canvas');
  var W = 600, H = 180;
  cv.width = W; cv.height = H;
  cv.style.cssText = 'width:100%;max-width:600px;background:#0b1030;border-radius:10px;touch-action:manipulation;';
  sec.appendChild(cv);
  var g2 = cv.getContext('2d');

  var line = document.createElement('p');
  line.style.minHeight = '2.4em';
  line.textContent = 'Tap a cell.';
  sec.appendChild(line);

  var row = document.createElement('div');
  var bPlay = document.createElement('button');
  bPlay.textContent = 'Read all seven';
  var bReset = document.createElement('button');
  bReset.textContent = 'Reset';
  bPlay.style.margin = bReset.style.margin = '4px';
  row.appendChild(bPlay); row.appendChild(bReset);
  sec.appendChild(row);

  var ul = document.createElement('ul');
  ul.style.cssText = 'text-align:left;font-size:0.9em;';
  FACTS.forEach(function (f) {
    var li = document.createElement('li');
    li.textContent = f;
    ul.appendChild(li);
  });
  sec.appendChild(ul);

  var lit = [false, false, false, false, false, false, false];
  var timer = null;
  var pos = [];
  for (var i = 0; i < 7; i++) pos.push({ x: 50 + i * 83, y: 90 });

  function dotXY(c, d) {
    var col = d <= 3 ? 0 : 1;
    var r = (d - 1) % 3;
    return { x: pos[c].x + (col ? 12 : -12), y: pos[c].y + (r - 1) * 24 };
  }

  function draw() {
    g2.clearRect(0, 0, W, H);
    for (var c = 0; c < 7; c++) {
      g2.save();
      g2.fillStyle = lit[c] ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)';
      g2.strokeStyle = lit[c] ? COLOURS[c] : '#334';
      g2.lineWidth = 2;
      g2.beginPath();
      g2.rect(pos[c].x - 30, pos[c].y - 48, 60, 96);
      g2.fill(); g2.stroke();
      g2.restore();
      for (var d = 1; d <= 6; d++) {
        var p = dotXY(c, d);
        var raised = CELLS[c].indexOf(d) >= 0;
        g2.beginPath();
        g2.arc(p.x, p.y, 7, 0, Math.PI * 2);
        if (raised) {
          g2.fillStyle = lit[c] ? COLOURS[c] : '#667';
          if (lit[c]) { g2.shadowColor = COLOURS[c]; g2.shadowBlur = 14; }
          g2.fill();
          g2.shadowBlur = 0;
        } else {
          g2.strokeStyle = '#223';
          g2.lineWidth = 1;
          g2.stroke();
        }
      }
      g2.fillStyle = '#99a';
      g2.font = '12px sans-serif';
      g2.textAlign = 'center';
      g2.fillText('cell ' + (c + 1), pos[c].x, pos[c].y + 66);
    }
  }

  function light(c) {
    lit[c] = true;
    beep(NOTES[c]);
    line.textContent = 'Cell ' + (c + 1) + ': ' + LINES[c];
    draw();
  }

  cv.addEventListener('pointerdown', function (e) {
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * (W / r.width);
    var best = -1, bd = 1e9;
    for (var c = 0; c < 7; c++) {
      var dx = x - pos[c].x;
      if (Math.abs(dx) < bd) { bd = Math.abs(dx); best = c; }
    }
    if (best >= 0 && bd < 42) light(best);
  });

  bPlay.addEventListener('click', function () {
    if (timer) clearInterval(timer);
    lit = [false, false, false, false, false, false, false];
    draw();
    var n = 0;
    light(n);
    timer = setInterval(function () {
      n++;
      if (n >= 7) { clearInterval(timer); timer = null; return; }
      light(n);
    }, 650);
  });

  bReset.addEventListener('click', function () {
    if (timer) { clearInterval(timer); timer = null; }
    lit = [false, false, false, false, false, false, false];
    line.textContent = 'Tap a cell.';
    draw();
  });

  var all = document.querySelectorAll('.facts');
  var last = all.length ? all[all.length - 1] : null;
  if (last && last.parentNode) last.parentNode.insertBefore(sec, last.nextSibling);
  else document.body.appendChild(sec);
  draw();
})();
