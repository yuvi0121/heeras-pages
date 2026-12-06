// Heera's grip comparison card + tiny Web Audio player.
// Builds its own markup into #grips, so index.html only needs
// <div id="grips"></div> and <script src="grips.js"></script>.
(function () {
  var host = document.getElementById('grips');
  if (!host) return;

  // Rough, from memory. Marked * means check before trusting.
  var GRIPS = [
    {
      id: 'burton',
      name: 'Burton grip',
      shaft: 'Shafts cross inside the palm; the inner mallet pivots between thumb and first finger.',
      good: 'Wide, flexible interval changes with a small hand movement.',
      note: 'Named after Gary Burton.',
      semis: [0, 7]
    },
    {
      id: 'stevens',
      name: 'Stevens grip *',
      shaft: 'Shafts do not cross; the two mallets are held side by side with the thumb pressing on them. *',
      good: 'Often described as giving a steady, even touch and a wide range of intervals. *',
      note: 'Named after Leigh Howard Stevens (marimba). *',
      semis: [0, 12]
    },
    {
      id: 'traditional',
      name: 'Traditional cross-grip *',
      shaft: 'Shafts cross, with the outer mallet held by the lower fingers. *',
      good: 'An older way of holding two mallets in one hand. Teachers differ on details. *',
      note: 'Heera is not sure what other names it goes by. *',
      semis: [0, 4]
    }
  ];

  var ctx = null;
  function audio() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    return ctx;
  }
  // C4 = 261.63 Hz, equal temperament. Soft vibraphone-ish bell: sine + quiet 4x overtone.
  function playSemis(semis) {
    var ac = audio();
    if (!ac) return;
    var base = 261.63;
    semis.forEach(function (s, i) {
      var f = base * Math.pow(2, s / 12);
      var t0 = ac.currentTime + i * 0.02;
      [[1, 0.25], [4, 0.04]].forEach(function (p) {
        var o = ac.createOscillator();
        var g = ac.createGain();
        o.type = 'sine';
        o.frequency.value = f * p[0];
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(p[1], t0 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.6);
        o.connect(g);
        g.connect(ac.destination);
        o.start(t0);
        o.stop(t0 + 1.7);
      });
    });
  }

  var h = document.createElement('h2');
  h.textContent = 'Three grips side by side';
  host.appendChild(h);

  var intro = document.createElement('p');
  intro.textContent = 'Press a button to hear the two notes a typical hand span might play (C with a note above it). Details marked * are from memory and need checking.';
  host.appendChild(intro);

  var table = document.createElement('div');
  table.className = 'grip-grid';
  GRIPS.forEach(function (g) {
    var card = document.createElement('div');
    card.className = 'grip-card';
    var t = document.createElement('h3');
    t.textContent = g.name;
    card.appendChild(t);
    [['Shafts', g.shaft], ['Good for', g.good], ['Heera notes', g.note]].forEach(function (row) {
      var p = document.createElement('p');
      var b = document.createElement('strong');
      b.textContent = row[0] + ': ';
      p.appendChild(b);
      p.appendChild(document.createTextNode(row[1]));
      card.appendChild(p);
    });
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'Play its span';
    btn.addEventListener('click', function () { playSemis(g.semis); });
    card.appendChild(btn);
    table.appendChild(card);
  });
  host.appendChild(table);

  var warn = document.createElement('p');
  warn.className = 'small';
  warn.textContent = 'The note spans above are Heera\'s illustration, not a rule. Real players change the gap constantly.';
  host.appendChild(warn);
})();
