// Heera's honest quiz: guess whether dogs react to an allergen. Self-building.
// Inserts itself before the Sources section, so index.html only needs one script tag.
// Uses ALLERGENS from data.js (loaded earlier). Answers are Heera's guesses, not proof.
(function () {
  if (typeof ALLERGENS === 'undefined') return;

  var host = document.createElement('section');
  host.id = 'dog-quiz';
  var h = document.createElement('h2');
  h.textContent = 'Does a dog react to this? (Heera\'s quiz)';
  var intro = document.createElement('p');
  intro.className = 'info';
  intro.textContent = 'Guess, then see what Heera thinks. The answers are only Heera\'s memory, so an answer with a star means Heera is not certain.';
  var card = document.createElement('div');
  card.id = 'quiz-card';
  var scoreEl = document.createElement('p');
  scoreEl.id = 'quiz-score';
  scoreEl.className = 'info';

  host.appendChild(h);
  host.appendChild(intro);
  host.appendChild(card);
  host.appendChild(scoreEl);

  // place before the last section (Sources) if present
  var main = document.querySelector('main');
  if (!main) return;
  var sections = main.querySelectorAll('section');
  if (sections.length) {
    main.insertBefore(host, sections[sections.length - 1]);
  } else {
    main.appendChild(host);
  }

  var right = 0, asked = 0, current = null;

  function pick() {
    return ALLERGENS[Math.floor(Math.random() * ALLERGENS.length)];
  }

  function makeBtn(label, value) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'margin:0.2rem 0.3rem 0.2rem 0;padding:0.4rem 0.8rem;border-radius:8px;border:1px solid #5a4a2a;background:#241e14;color:#efe6d2;cursor:pointer;font-size:0.95rem;';
    b.addEventListener('click', function () { answer(value); });
    return b;
  }

  function ask() {
    current = pick();
    card.innerHTML = '';
    var q = document.createElement('p');
    q.style.fontSize = '1.1rem';
    q.textContent = 'Allergen: ' + current.name + '. Do dogs often react to it?';
    card.appendChild(q);
    card.appendChild(makeBtn('Yes, often', 'yes'));
    card.appendChild(makeBtn('Unsure', 'maybe'));
    card.appendChild(makeBtn('Not that I know', 'no'));
  }

  function answer(v) {
    asked++;
    var ok = v === current.dog;
    if (ok) right++;
    card.innerHTML = '';
    var res = document.createElement('p');
    res.style.fontSize = '1.05rem';
    res.textContent = (ok ? 'Wag! Matches Heera. ' : 'Not what Heera thinks. ') +
      current.name + ' is tagged: ' + DOG_LABELS[current.dog] + '.' +
      (current.sure ? '' : ' *');
    var more = document.createElement('p');
    more.className = 'info';
    more.textContent = current.text + (current.sure ? '' : ' (Heera is not certain about this one.)');
    var next = makeBtn('Next one', null);
    next.onclick = ask;
    card.appendChild(res);
    card.appendChild(more);
    card.appendChild(next);
    scoreEl.textContent = 'Score: ' + right + ' of ' + asked + '. Remember, the tags are guesses, so a "wrong" answer may just be Heera being wrong.';
  }

  ask();
})();
