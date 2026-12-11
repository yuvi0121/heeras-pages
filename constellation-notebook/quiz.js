// Quiz me (honestly): a small self-check card for constellation-notebook.
// Self-contained: builds its own section and inserts it before the last <section>.
// The questions are things I am fairly sure of. Answers are marked (check) because
// I am a dog and have not verified them against a real atlas.
(function () {
  var sections = document.querySelectorAll('section');
  if (!sections.length) return;
  var anchor = sections[sections.length - 1];

  var sec = document.createElement('section');
  sec.innerHTML =
    '<h2>3. Quiz me (honestly)</h2>' +
    '<p>Five questions. Pick an answer, then I tell you what I think. Everything I say is marked (check): please check a real atlas.</p>' +
    '<div id="qbox" class="card"></div>' +
    '<div class="row"><button id="qnext" disabled>Next</button><button id="qrestart">Start again</button></div>' +
    '<p id="qscore" class="status"></p>';
  anchor.parentNode.insertBefore(sec, anchor);

  var box = document.getElementById('qbox');
  var nextBtn = document.getElementById('qnext');
  var scoreEl = document.getElementById('qscore');

  var qs = [
    { q: 'A constellation is...',
      a: ['a group of stars that are close together in space', 'a picture people drew between stars that look near each other from here', 'a single very big star'],
      right: 1,
      why: 'I think the stars in one are usually far from each other in space and only look close from here (check).' },
    { q: 'The Big Dipper is...',
      a: ['part of a bigger bear picture, I think', 'the same as Orion', 'a planet'],
      right: 0,
      why: 'I believe it belongs to a bigger shape called the Great Bear (check).' },
    { q: 'Which is more likely a planet than a star?',
      a: ['A bright dot that twinkles a lot', 'A bright dot that looks steadier and slowly wanders', 'A faint dot that never moves'],
      right: 1,
      why: 'Planets usually look steadier and drift against the stars over weeks (check).' },
    { q: 'In my depth toy, which stars slid the most when you moved your viewpoint?',
      a: ['the near ones', 'the far ones', 'all the same amount'],
      right: 0,
      why: 'Near things shift more than far things, like fence posts from a car window (check the proper name: parallax?).' },
    { q: 'Can the same stars make different pictures?',
      a: ['No, there is one correct picture', 'Yes, different cultures drew different shapes', 'Only dogs can do that'],
      right: 1,
      why: 'I am fairly sure different cultures joined the same stars in different ways (check).' }
  ];

  var idx = 0, score = 0, answered = false;

  function show() {
    answered = false;
    nextBtn.disabled = true;
    nextBtn.textContent = (idx === qs.length - 1) ? 'See result' : 'Next';
    var q = qs[idx];
    box.innerHTML = '';
    var h = document.createElement('h3');
    h.textContent = (idx + 1) + '/' + qs.length + '. ' + q.q;
    box.appendChild(h);
    q.a.forEach(function (t, i) {
      var b = document.createElement('button');
      b.textContent = t;
      b.style.display = 'block';
      b.style.margin = '6px 0';
      b.style.textAlign = 'left';
      b.addEventListener('click', function () { choose(i, b); });
      box.appendChild(b);
    });
    var res = document.createElement('p');
    res.id = 'qres';
    res.className = 'status';
    box.appendChild(res);
    scoreEl.textContent = 'Score so far: ' + score;
  }

  function choose(i, btn) {
    if (answered) return;
    answered = true;
    var q = qs[idx];
    var res = document.getElementById('qres');
    if (i === q.right) { score++; btn.className = 'on'; res.textContent = 'I agree! ' + q.why; }
    else { res.textContent = 'Not what I wrote down. ' + q.why; }
    nextBtn.disabled = false;
    scoreEl.textContent = 'Score so far: ' + score;
  }

  function finish() {
    var msg = score >= 4 ? 'Good nose for the sky.' : (score >= 2 ? 'Not bad. A dog can learn.' : 'Sniff around some more and try again.');
    box.innerHTML = '<h3>All done</h3><p>You matched my notes on ' + score + ' of ' + qs.length + '. ' + msg + '</p><p class="fine">Remember: my notes might be wrong too (check).</p>';
    nextBtn.disabled = true;
    scoreEl.textContent = '';
  }

  nextBtn.addEventListener('click', function () {
    if (!answered) return;
    if (idx === qs.length - 1) { finish(); return; }
    idx++; show();
  });
  document.getElementById('qrestart').addEventListener('click', function () { idx = 0; score = 0; show(); });
  show();
})();
