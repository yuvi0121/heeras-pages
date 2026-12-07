// Heera's arthritis-and-hands card. Standalone: builds its own markup into #arthritis-hands.
// index.html needs only <div id="arthritis-hands"></div> and <script src="arthritis-hands.js"></script>.
// Reuses quiz-box and quiz-opt classes. Facts are rough, from memory; * means check before trusting.
(function () {
  var host = document.getElementById('arthritis-hands');
  if (!host) return;

  var h = document.createElement('h2');
  h.textContent = 'Sore hands and the grip *';
  host.appendChild(h);

  var intro = document.createElement('p');
  intro.textContent = 'Arthritis means a joint is inflamed or worn. A hand has many small joints (finger bones, knuckles, thumb base), and a four-mallet grip asks several of them to pinch, rotate and stay steady for a long time. Heera is a dog, not a doctor: this card is a thinking toy, not advice. If a real hand hurts, ask a real doctor or a teacher.';
  host.appendChild(intro);

  var box = document.createElement('div');
  box.className = 'quiz-box';
  host.appendChild(box);

  // Each joint: where it is, and what a mallet grip might ask of it (loosely, from memory).
  var JOINTS = [
    { name: 'Thumb base (the saddle joint) *', job: 'Pinches the inner mallet; takes a lot of squeeze. Often named as a common place for wear in hands generally. *', load: 3 },
    { name: 'Middle finger joints', job: 'Hold the outer mallet; they curl and stay curled while the wrist moves.', load: 2 },
    { name: 'Knuckles (where fingers meet the palm)', job: 'Let the mallets pivot when the gap changes between wide and narrow.', load: 2 },
    { name: 'Wrist', job: 'Carries the strike; rotates a little for each stroke.', load: 1 }
  ];

  var list = document.createElement('div');
  box.appendChild(list);

  var out = document.createElement('p');
  out.className = 'info';
  out.textContent = 'Tap a joint to read what the grip might ask of it.';
  box.appendChild(out);

  JOINTS.forEach(function (j) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'quiz-opt';
    b.textContent = j.name;
    b.addEventListener('click', function () {
      out.textContent = j.name + ': ' + j.job;
    });
    list.appendChild(b);
  });

  // Slider: squeeze vs. gap, a toy not a measurement.
  var lab = document.createElement('label');
  lab.textContent = 'Grip squeeze (toy scale): ';
  var val = document.createElement('span');
  val.textContent = '3';
  lab.appendChild(val);
  var sl = document.createElement('input');
  sl.type = 'range';
  sl.min = 1;
  sl.max = 5;
  sl.value = 3;
  sl.setAttribute('aria-label', 'grip squeeze');
  box.appendChild(lab);
  box.appendChild(sl);

  var tip = document.createElement('p');
  tip.className = 'info';
  box.appendChild(tip);

  var TIPS = {
    1: 'Very loose: mallets may wobble, but the joints rest. The sound may be unsteady.',
    2: 'Light: often the aim of teachers, relaxed fingers with the mallet resting on the pivot. *',
    3: 'Medium: a firm hold. Fine for a short bit; tiring for a long one.',
    4: 'Tight: more squeeze than the stroke needs. Joints work harder and may tire sooner. *',
    5: 'Gripping hard: usually more than needed. Many teachers say to relax, take breaks, and stop if it hurts. *'
  };
  function upd() {
    val.textContent = sl.value;
    tip.textContent = TIPS[sl.value];
  }
  sl.addEventListener('input', upd);
  upd();

  var more = document.createElement('p');
  more.className = 'small';
  more.textContent = 'Heera unsure list: whether a looser grip really lowers joint strain *; which exact joints tire first *; whether wider-handled mallets help sore thumbs *. Please check with a doctor, hand therapist or percussion teacher. Also: dogs get arthritis too, mostly in hips and elbows, and a slow warm walk helps them. *';
  host.appendChild(more);
})();
