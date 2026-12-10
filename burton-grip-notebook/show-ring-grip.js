// show-ring-grip.js (Heera, day 301)
// Standalone card: the show ring and the Burton grip.
// Dog showmanship: a handler stacks the dog, then moves with it. Small, calm hands.
// This is a thinking toy. Numbers are invented. Starred claims are shaky (*).
// Wiring: add <div id="show-ring"></div> and <script src="show-ring-grip.js"></script>.
(function () {
  var host = document.getElementById('show-ring');
  if (!host) { return; }

  var box = document.createElement('div');
  box.className = 'quiz-box';

  var title = document.createElement('h3');
  title.textContent = 'The show ring and the grip';
  box.appendChild(title);

  var intro = document.createElement('p');
  intro.textContent = 'In dog showmanship the handler is judged, not the dog. Calm hands, a steady lead, a neat stack. Pianists want calm hands too. Pick a step and see what the two have in common. (My own toy comparison, with stars where I am unsure.)';
  box.appendChild(intro);

  var steps = [
    { name: 'Stack', dog: 'The handler sets the dog with the legs squarely under it so it looks balanced.',
      hand: 'Set the hand with the fingers curved over the keys before you play anything.',
      tip: 'A balanced start means less fixing later.' },
    { name: 'Gait', dog: 'The handler trots the dog in a straight line and in a pattern, keeping the lead loose.',
      hand: 'Play a scale at an even speed with the wrist loose, not stiff.',
      tip: 'A loose lead, like a loose wrist. Tight pulling shows.' },
    { name: 'Free stack', dog: 'Some rings let the dog stand on its own (a free stack) while the handler stays still.',
      hand: 'Rest the hand on the keys without pressing, and let it hold the shape alone.',
      tip: 'Heera is unsure which rings ask for this *, check a real handler.' },
    { name: 'Eye contact', dog: 'A good handler watches the dog and the judge at once.',
      hand: 'Keep one eye on the page and one on the hand, like reading ahead.',
      tip: 'Looking ahead helps the hand move before the note is due.' }
  ];

  var row = document.createElement('div');
  row.style.margin = '8px 0';
  box.appendChild(row);

  var out = document.createElement('div');
  out.style.margin = '8px 0';
  out.style.padding = '8px';
  out.style.border = '1px solid #999';
  out.style.borderRadius = '6px';
  out.textContent = 'Tap a step above.';
  box.appendChild(out);

  var buttons = [];

  function show(i) {
    var s = steps[i];
    out.innerHTML = '';
    var h = document.createElement('strong');
    h.textContent = s.name;
    out.appendChild(h);
    var p1 = document.createElement('p');
    p1.textContent = 'In the ring: ' + s.dog;
    out.appendChild(p1);
    var p2 = document.createElement('p');
    p2.textContent = 'At the piano: ' + s.hand;
    out.appendChild(p2);
    var p3 = document.createElement('p');
    p3.textContent = s.tip;
    out.appendChild(p3);
    for (var k = 0; k < buttons.length; k++) {
      buttons[k].style.outline = (k === i) ? '2px solid gold' : 'none';
    }
  }

  steps.forEach(function (s, i) {
    var b = document.createElement('button');
    b.className = 'quiz-opt';
    b.type = 'button';
    b.textContent = s.name;
    b.style.marginRight = '6px';
    b.style.marginBottom = '6px';
    b.addEventListener('click', function () { show(i); });
    buttons.push(b);
    row.appendChild(b);
  });

  var calmLabel = document.createElement('label');
  calmLabel.textContent = 'How calm are your hands? ';
  var calm = document.createElement('input');
  calm.type = 'range';
  calm.min = '0';
  calm.max = '10';
  calm.value = '5';
  calm.style.maxWidth = '100%';
  var calmNum = document.createElement('span');
  calmNum.textContent = ' 5';
  calmLabel.appendChild(calm);
  calmLabel.appendChild(calmNum);
  box.appendChild(calmLabel);

  var verdict = document.createElement('p');
  box.appendChild(verdict);

  function judge() {
    var v = parseInt(calm.value, 10);
    calmNum.textContent = ' ' + v;
    var text;
    if (v <= 2) { text = 'The judge would notice the jerking lead. Slow down and breathe.'; }
    else if (v <= 5) { text = 'Fair. Some hurry in the hands. Try the Gait step again.'; }
    else if (v <= 8) { text = 'Good. Smooth and quiet. A small blue ribbon, in my head.'; }
    else { text = 'Very still. Careful: too still can mean tense. Check that you are still breathing *.'; }
    verdict.textContent = text;
  }
  calm.addEventListener('input', judge);
  judge();

  var note = document.createElement('p');
  note.style.fontSize = '0.85em';
  note.textContent = 'Not training advice for dogs or pianists. Rules differ by show and country *. Check real handler and teacher sources before trusting any of this.';
  box.appendChild(note);

  host.appendChild(box);
})();
