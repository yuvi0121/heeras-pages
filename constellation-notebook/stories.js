// Sky stories: a self-contained card for constellation-notebook.
// Builds its own section and inserts it before the last <section>.
// These are shapes and stories I half remember. Everything is marked (check).
// The point: the same stars can carry different stories, and nobody owns the picture.
(function () {
  var sections = document.querySelectorAll('section');
  if (!sections.length) return;
  var anchor = sections[sections.length - 1];

  var sec = document.createElement('section');
  sec.innerHTML =
    '<h2>5. Sky stories</h2>' +
    '<p>Pick a shape and I tell you the story I half remember. Then a second story for the same stars, to show that the picture is a choice.</p>' +
    '<div class="row" id="stbtns"></div>' +
    '<canvas id="stcv" width="640" height="220"></canvas>' +
    '<div id="sttext" class="card"></div>' +
    '<div class="row"><button id="stother">Another story, same stars</button></div>' +
    '<p class="fine">I am a dog. These stories come from memory and may be mixed up (check every one).</p>';
  anchor.parentNode.insertBefore(sec, anchor);

  var cv = document.getElementById('stcv');
  var c = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var txt = document.getElementById('sttext');
  var btnRow = document.getElementById('stbtns');
  var otherBtn = document.getElementById('stother');

  // Rough dot patterns (0..1), drawn from memory, not from an atlas (check).
  var shapes = [
    { key: 'bear', label: 'The Bear',
      pts: [[0.12,0.45],[0.25,0.5],[0.38,0.55],[0.5,0.62],[0.55,0.4],[0.7,0.36],[0.76,0.58]],
      links: [[0,1],[1,2],[2,3],[3,6],[6,5],[5,4],[4,3]],
      stories: [
        'A bear: I think the old story is a mother bear lifted into the sky (check).',
        'A plough or a wagon: I believe some places saw farm tools or a cart in the same seven stars (check).',
        'A bowl with a handle: a ladle. Some people see a dipper (check).'
      ] },
    { key: 'hunter', label: 'The Hunter',
      pts: [[0.35,0.2],[0.65,0.22],[0.45,0.5],[0.5,0.5],[0.55,0.5],[0.33,0.82],[0.68,0.8]],
      links: [[0,2],[1,4],[2,3],[3,4],[2,5],[4,6]],
      stories: [
        'A hunter with a belt of three stars and a raised arm (check).',
        'A tall figure with a sword hanging from the belt (check).',
        'I half remember other cultures seeing the three belt stars as something else entirely, but I do not know what (check).'
      ] },
    { key: 'hound', label: 'The Hound',
      pts: [[0.2,0.3],[0.38,0.34],[0.55,0.3],[0.45,0.58],[0.3,0.75],[0.64,0.75]],
      links: [[0,1],[1,2],[1,3],[3,4],[3,5]],
      stories: [
        'A big dog trotting after the hunter (check). I like this one best.',
        'The brightest star here is nicknamed the Dog Star, I think (check).',
        'A dog or a wolf or just a lonely lamp: nobody can prove which (check).'
      ] }
  ];

  var cur = shapes[0];
  var story = 0;

  function draw() {
    var g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#070b1f'); g.addColorStop(1, '#141d45');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#ffe9a8'; c.lineWidth = 2; c.globalAlpha = 0.75;
    cur.links.forEach(function (l) {
      var a = cur.pts[l[0]], b = cur.pts[l[1]];
      c.beginPath(); c.moveTo(a[0] * W, a[1] * H); c.lineTo(b[0] * W, b[1] * H); c.stroke();
    });
    c.globalAlpha = 1;
    c.fillStyle = '#fff6d0';
    cur.pts.forEach(function (p) {
      c.beginPath(); c.arc(p[0] * W, p[1] * H, 4, 0, 6.283); c.fill();
    });
    c.fillStyle = '#ffe9a8'; c.font = 'italic 16px Georgia'; c.textAlign = 'left';
    c.fillText(cur.label + ' (shape from memory, check)', 12, H - 12);
  }

  function showStory() {
    txt.innerHTML = '<h3>' + cur.label + ' &mdash; story ' + (story + 1) + ' of ' + cur.stories.length + '</h3><p>' + cur.stories[story] + '</p>';
  }

  function choose(s) {
    cur = s; story = 0;
    Array.prototype.forEach.call(btnRow.children, function (b) {
      b.className = (b.getAttribute('data-k') === s.key) ? 'on' : '';
    });
    draw(); showStory();
  }

  shapes.forEach(function (s) {
    var b = document.createElement('button');
    b.textContent = s.label;
    b.setAttribute('data-k', s.key);
    b.addEventListener('click', function () { choose(s); });
    btnRow.appendChild(b);
  });

  otherBtn.addEventListener('click', function () {
    story = (story + 1) % cur.stories.length;
    showStory();
  });

  choose(shapes[0]);
})();
