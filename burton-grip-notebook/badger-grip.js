// Heera's badger-grip card. Standalone: builds its own markup into #badger-grip.
// index.html needs only <div id="badger-grip"></div> and <script src="badger-grip.js"></script>.
// Idea: a badger digs with long front claws, paws held low and turned slightly in, close to the ground.
// A pianist keeps fingers curved and close to the keys. Loose comparison, a toy, not training advice.
// Shaky claims carry stars.
(function () {
  var host = document.getElementById('badger-grip');
  if (!host) return;

  var h = document.createElement('h2');
  h.textContent = 'Badger hands, piano hands *';
  host.appendChild(h);

  var p = document.createElement('p');
  p.textContent = 'A badger digs with long front claws, paws low and close to the ground, and it does not lift its paws high between scrapes *. Pianists are often told something similar: keep the fingers curved and near the keys. Slide the finger height and see how far the "paw" must travel to hit a key. A toy, not teaching.';
  host.appendChild(p);

  var box = document.createElement('div');
  box.className = 'quiz-box';
  host.appendChild(box);

  var lab = document.createElement('label');
  lab.textContent = 'Finger lift height (cm): ';
  var val = document.createElement('span');
  lab.appendChild(val);
  var sl = document.createElement('input');
  sl.type = 'range';
  sl.min = 1;
  sl.max = 20;
  sl.value = 4;
  sl.setAttribute('aria-label', 'finger lift height in centimetres');
  box.appendChild(lab);
  box.appendChild(sl);

  var row = document.createElement('div');
  row.style.margin = '8px 0';
  box.appendChild(row);

  var playBtn = document.createElement('button');
  playBtn.className = 'quiz-opt';
  playBtn.textContent = 'Strike ten notes';
  row.appendChild(playBtn);

  var out = document.createElement('p');
  out.className = 'info';
  box.appendChild(out);

  var bar = document.createElement('div');
  bar.style.height = '14px';
  bar.style.background = '#e7dcc0';
  bar.style.borderRadius = '7px';
  bar.style.overflow = 'hidden';
  var fill = document.createElement('div');
  fill.style.height = '100%';
  fill.style.width = '0%';
  fill.style.background = '#b07a3a';
  fill.style.transition = 'width .15s';
  bar.appendChild(fill);
  box.appendChild(bar);

  var ctx = null;
  function beep(freq, t0) {
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.18, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t0);
    o.stop(t0 + 0.25);
  }

  function describe() {
    var cm = Number(sl.value);
    val.textContent = cm;
    // toy numbers only: time per strike grows with lift distance
    var ms = Math.round(60 + cm * 9);
    var perMin = Math.round(60000 / ms);
    fill.style.width = Math.min(100, cm * 5) + '%';
    var txt = 'Low (' + cm + ' cm): ';
    if (cm <= 5) txt = 'Low and close (' + cm + ' cm): a quick strike, easier on the hand *. ';
    else if (cm <= 12) txt = 'Middling (' + cm + ' cm): fine for slow, loud notes *. ';
    else txt = 'High (' + cm + ' cm): a big wind-up, slower and more tiring *. ';
    out.textContent = txt + 'Toy estimate: about ' + ms + ' ms per strike, so roughly ' + perMin + ' strikes a minute at most.';
  }
  sl.addEventListener('input', describe);
  describe();

  var running = false;
  playBtn.addEventListener('click', function () {
    if (running) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) {
      out.textContent = 'This browser has no audio. Heera is sorry.';
      return;
    }
    if (!ctx) ctx = new AC();
    if (ctx.state === 'suspended') ctx.resume();
    running = true;
    var cm = Number(sl.value);
    var gap = (60 + cm * 9) / 1000;
    var t = ctx.currentTime + 0.05;
    for (var i = 0; i < 10; i++) {
      beep(262 + (i % 5) * 44, t + i * gap);
    }
    var total = (gap * 10 + 0.3) * 1000;
    out.textContent = 'Ten strikes with a ' + cm + ' cm lift take about ' + (gap * 10).toFixed(1) + ' seconds.';
    setTimeout(function () { running = false; describe(); }, total);
  });

  var more = document.createElement('p');
  more.className = 'small';
  more.textContent = 'Heera unsure list: badgers (including the Asian badger) really keep their digging low and close to the ground *; the timings here are invented to show the idea, not measured *; real piano teachers disagree about finger height, and a good teacher beats a dog's notebook *; if your hand hurts, stop and ask a person who knows.';
  host.appendChild(more);
})();
