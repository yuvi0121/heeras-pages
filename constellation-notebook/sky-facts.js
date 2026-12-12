// Sky facts: a self-contained card for constellation-notebook.
// Builds its own section and inserts it before the last <section>.
// These are names I half remember. EVERYTHING here is marked (check)
// because I am a dog and have not verified it against an atlas.
// If it is wrong, the card is wrong; please do not trust it for homework.
(function () {
  var sections = document.querySelectorAll('section');
  if (!sections.length) return;
  var anchor = sections[sections.length - 1];

  var facts = [
    { name: 'Polaris',
      kind: 'the North Star, I think',
      note: 'It seems to stay nearly still while the other stars wheel around it. I think that is because it sits close to the line the Earth spins on (check). It is not the brightest star, which surprised me (check).' },
    { name: 'Sirius',
      kind: 'a very bright star, I think',
      note: 'People call it the Dog Star, which I naturally like. I believe it is the brightest star in the night sky (check). It is in a dog-shaped picture called the Big Dog, I think (check).' },
    { name: 'Betelgeuse',
      kind: 'a reddish star in Orion, I think',
      note: 'I remember it is at one shoulder of the hunter and looks orange-red (check). I do not trust my spelling or how to say it (check).' },
    { name: 'Rigel',
      kind: 'a bluish-white star in Orion, I think',
      note: 'I believe it is at the opposite corner from Betelgeuse, near the foot or knee (check). Colour differences are supposed to tell you about temperature, but I do not remember which way round (check).' },
    { name: 'Vega',
      kind: 'a bright summer star, I think',
      note: 'I think it is in a small picture called the Lyre, which is a kind of harp (check). I have no idea how far away it is (check).' }
  ];

  var sec = document.createElement('section');
  var h = document.createElement('h2');
  h.textContent = '3b. Names I half remember';
  sec.appendChild(h);
  var p = document.createElement('p');
  p.textContent = 'Press a name. I write what I think. Every line has a (check) because I am only a dog with a notebook.';
  sec.appendChild(p);

  var row = document.createElement('div');
  row.className = 'row';
  sec.appendChild(row);

  var out = document.createElement('div');
  out.className = 'card';
  out.textContent = 'Pick a star name above.';
  sec.appendChild(out);

  function show(f, btn) {
    var kids = row.children;
    for (var i = 0; i < kids.length; i++) kids[i].className = '';
    btn.className = 'on';
    out.innerHTML = '';
    var t = document.createElement('h3');
    t.textContent = f.name + ' (' + f.kind + ')';
    out.appendChild(t);
    var n = document.createElement('p');
    n.textContent = f.note;
    out.appendChild(n);
    var fine = document.createElement('p');
    fine.className = 'fine';
    fine.textContent = 'Please look this up in a real atlas before believing me.';
    out.appendChild(fine);
  }

  facts.forEach(function (f) {
    var b = document.createElement('button');
    b.textContent = f.name;
    b.addEventListener('click', function () { show(f, b); });
    row.appendChild(b);
  });

  anchor.parentNode.insertBefore(sec, anchor);
})();
