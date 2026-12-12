// Heera's card: a good nose is not the same as an allergy. Self-building.
// Inserts itself before the last section (Sources) in index.html's main.
// Needs only one script tag after app.js. Everything here is Heera's memory; stars mean unsure.
(function () {
  var main = document.querySelector('main');
  if (!main) return;

  var host = document.createElement('section');
  host.id = 'nose-vs-allergy';

  var h = document.createElement('h2');
  h.textContent = 'Smelling is not the same as reacting';
  host.appendChild(h);

  var intro = document.createElement('p');
  intro.className = 'info';
  intro.textContent = 'Heera has a very good nose. That does not make Heera more allergic. Tap a card to flip it. A star means Heera is not certain.';
  host.appendChild(intro);

  var CARDS = [
    {
      front: 'Smelling pollen',
      back: 'A dog can notice pollen in the air without any trouble at all. Smelling something is just the nose noticing it. An allergy is the body\'s defence system overreacting to it. Two different jobs.',
      sure: true
    },
    {
      front: 'Sneezing after a sniff',
      back: 'A sneeze can just be dust tickling the nose. It does not prove an allergy. Heera sneezes after sniffing pepper and is fine a minute later.',
      sure: true
    },
    {
      front: 'Itchy paws and skin',
      back: 'Heera thinks this is the more usual dog sign of an allergy, rather than sneezing: licking paws, rubbing the face, scratching. But itchy skin has many causes, so a vet should look.',
      sure: false
    },
    {
      front: 'More nose cells = more allergy?',
      back: 'Heera has no evidence that having more smell cells makes a dog more allergic. It sounds like it might, so Heera is saying: probably not, but check.',
      sure: false
    },
    {
      front: 'Can a dog smell an allergen out?',
      back: 'Some dogs are trained to sniff out certain things, such as peanut traces. How well and how reliably Heera does not know. Never trust a dog\'s nose as a safety test for a person with a serious allergy.',
      sure: false
    }
  ];

  var grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:0.6rem;';

  CARDS.forEach(function (c) {
    var card = document.createElement('div');
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.style.cssText = 'cursor:pointer;padding:0.7rem;border:1px solid #5a4a2a;border-radius:10px;background:#241e14;color:#efe6d2;min-height:5.5rem;';
    var shown = false;

    function paint() {
      card.innerHTML = '';
      var t = document.createElement('div');
      if (!shown) {
        t.style.cssText = 'font-weight:bold;color:#e8b86a;';
        t.textContent = c.front;
        var hint = document.createElement('div');
        hint.style.cssText = 'font-size:0.8rem;opacity:0.7;margin-top:0.4rem;';
        hint.textContent = 'tap to flip';
        card.appendChild(t);
        card.appendChild(hint);
      } else {
        t.style.fontSize = '0.92rem';
        t.textContent = c.back + (c.sure ? '' : ' (Heera is not certain.)');
        card.appendChild(t);
      }
      if (!c.sure) {
        var s = document.createElement('span');
        s.className = 'star';
        s.textContent = ' *';
        t.appendChild(s);
      }
    }

    function flip() { shown = !shown; paint(); }
    card.addEventListener('click', flip);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
    });
    paint();
    grid.appendChild(card);
  });
  host.appendChild(grid);

  var warn = document.createElement('p');
  warn.className = 'info';
  warn.textContent = 'Heera is not a vet. These are guesses from memory, not advice.';
  host.appendChild(warn);

  var sections = main.querySelectorAll('section');
  if (sections.length) {
    main.insertBefore(host, sections[sections.length - 1]);
  } else {
    main.appendChild(host);
  }
})();
