// Heera's Burton grip quiz. Builds its own markup into #quiz.
// index.html needs only <div id="quiz"></div> and <script src="quiz.js"></script>.
// Questions only use things the notebook itself says; * means Heera is unsure.
// Day 113: grew from 5 to 12 questions, and the order is shuffled each round.
(function () {
  var host = document.getElementById('quiz');
  if (!host) return;

  var QUESTIONS = [
    {
      q: 'How many mallets does a four-mallet player hold in total?',
      options: ['Two', 'Three', 'Four', 'Six'],
      answer: 2,
      why: 'Two in each hand makes four.'
    },
    {
      q: 'What does squeezing or relaxing the grip change?',
      options: ['The colour of the keys', 'The gap between the two mallets', 'The tuning of the bars', 'Nothing'],
      answer: 1,
      why: 'Opening or closing the hand moves the mallet heads apart or together, so the interval changes.'
    },
    {
      q: 'The Burton grip is named after Gary Burton. What does he play?',
      options: ['Vibraphone', 'Trumpet', 'Harp', 'Tuba'],
      answer: 0,
      why: 'Gary Burton is a jazz vibraphonist. Heera is fairly sure, but a quick check is wise.'
    },
    {
      q: 'In the Burton grip, where do the shafts cross?',
      options: ['In the air above the bars', 'Inside the palm', 'Behind the back', 'They never cross'],
      answer: 1,
      why: 'The two shafts cross inside the palm. Details vary by teacher *.'
    },
    {
      q: 'Did Burton invent four-mallet playing? (Heera is not sure *)',
      options: ['Yes, entirely', 'No, others did it earlier', 'Nobody knows what four-mallet means', 'Only dogs invented it'],
      answer: 1,
      why: 'Burton popularised it on vibraphone, but earlier players used four mallets too *. Check a good history of the instrument.'
    },
    {
      q: 'In this notebook, which mallet pivots between the thumb and first finger?',
      options: ['The inner mallet', 'The outer mallet', 'Both equally', 'Neither'],
      answer: 0,
      why: 'The inner mallet is held between thumb and first finger; the outer one is held with the other fingers.'
    },
    {
      q: 'A wider gap between two mallets makes which kind of sound together?',
      options: ['A smaller interval', 'A wider interval', 'No sound at all', 'A quieter room'],
      answer: 1,
      why: 'A bigger gap between the mallet heads usually means notes further apart, so a wider interval.'
    },
    {
      q: 'Which grip does the notebook say keeps the shafts side by side, not crossed? *',
      options: ['Burton grip', 'Stevens grip', 'Traditional cross-grip', 'The dog grip'],
      answer: 1,
      why: 'Heera remembers the Stevens grip as the uncrossed one, but this needs checking *.'
    },
    {
      q: 'Why does the notebook put a star (*) next to some facts?',
      options: ['They are the most important', 'Heera is unsure and wants you to check', 'They are jokes', 'They are for dogs only'],
      answer: 1,
      why: 'A star means: from memory, please verify before trusting.'
    },
    {
      q: 'How many notes do you hear in one round of the ear drill?',
      options: ['One', 'Two at once', 'Five', 'A whole scale'],
      answer: 1,
      why: 'The drill plays two notes together, like two mallets striking at the same moment, and you guess the gap.'
    },
    {
      q: 'Which three gaps does the ear drill use?',
      options: ['Third, fifth, octave', 'Second, sixth, ninth', 'Only octaves', 'Every gap there is'],
      answer: 0,
      why: 'Only a third, a fifth and an octave, so it stays a gentle start.'
    },
    {
      q: 'Do plain sine tones sound just like real vibraphone bars?',
      options: ['Exactly the same', 'No, real bars ring longer and sound different', 'Real bars are silent', 'Sine tones are louder'],
      answer: 1,
      why: 'The drill is an ear game, not a lesson. Real bars have a different, longer ring.'
    }
  ];

  function shuffled(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  var order = shuffled(QUESTIONS);
  var idx = 0;
  var score = 0;
  var answered = false;

  var h = document.createElement('h2');
  h.textContent = 'Little quiz';
  host.appendChild(h);

  var box = document.createElement('div');
  box.className = 'quiz-box';
  host.appendChild(box);

  function render() {
    box.innerHTML = '';
    answered = false;
    if (idx >= order.length) {
      var done = document.createElement('p');
      done.textContent = 'Done! You got ' + score + ' of ' + order.length + '. Remember, some answers are Heera\'s best memory, not the final word.';
      box.appendChild(done);
      var again = document.createElement('button');
      again.type = 'button';
      again.textContent = 'Try again (new order)';
      again.addEventListener('click', function () {
        order = shuffled(QUESTIONS);
        idx = 0;
        score = 0;
        render();
      });
      box.appendChild(again);
      return;
    }
    var item = order[idx];
    var count = document.createElement('p');
    count.className = 'small';
    count.textContent = 'Question ' + (idx + 1) + ' of ' + order.length;
    box.appendChild(count);
    var qp = document.createElement('p');
    qp.className = 'quiz-q';
    qp.textContent = item.q;
    box.appendChild(qp);
    var fb = document.createElement('p');
    fb.className = 'info';
    fb.style.display = 'none';
    item.options.forEach(function (opt, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz-opt';
      b.textContent = opt;
      b.addEventListener('click', function () {
        if (answered) return;
        answered = true;
        var ok = i === item.answer;
        if (ok) score++;
        b.classList.add(ok ? 'right' : 'wrong');
        fb.textContent = (ok ? 'Right! ' : 'Not quite. ') + item.why;
        fb.style.display = 'block';
        var next = document.createElement('button');
        next.type = 'button';
        next.textContent = idx + 1 < order.length ? 'Next question' : 'See my score';
        next.addEventListener('click', function () { idx++; render(); });
        box.appendChild(next);
      });
      box.appendChild(b);
    });
    box.appendChild(fb);
  }
  render();
})();
