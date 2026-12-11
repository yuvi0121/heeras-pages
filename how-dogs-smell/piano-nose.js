// Heera's Nose Notebook: 'Play the scents'.
// Seven keys, each a made-up scent. Press one: a note plays and a scent cloud rises.
// A toy, not science. Dogs do not smell in musical notes.
// Self-contained: fills #piano-nose if it exists, otherwise adds its own section to <main>.

(function () {
  var host = document.getElementById('piano-nose');
  if (!host) {
    var main = document.querySelector('main');
    if (!main) return;
    var sec = document.createElement('section');
    var h = document.createElement('h2');
    h.textContent = 'Play the scents';
    sec.appendChild(h);
    host = document.createElement('div');
    host.id = 'piano-nose';
    sec.appendChild(host);
    main.appendChild(sec);
  }

  var keys = [
    { k: 'a', label: 'Bone',    freq: 261.63, color: '#e8dcc0' },
    { k: 's', label: 'Grass',   freq: 293.66, color: '#8fc46a' },
    { k: 'd', label: 'Rain',    freq: 329.63, color: '#8fb8e0' },
    { k: 'f', label: 'Squirrel',freq: 349.23, color: '#c99363' },
    { k: 'g', label: 'Cheese',  freq: 392.00, color: '#f0d060' },
    { k: 'h', label: 'Mud',     freq: 440.00, color: '#9a7452' },
    { k: 'j', label: 'Friend',  freq: 493.88, color: '#e69ab0' }
  ];

  host.innerHTML =
    '<p>Each key is a made-up scent. Click, tap, or press A S D F G H J. (On phones, tap once first so the sound can start.)</p>' +
    '<canvas id="pn-canvas" width="520" height="220" aria-label="Scent clouds rising from piano keys"></canvas>' +
    '<div id="pn-keys" class="row"></div>' +
    '<p class="info">Just for fun: the scent names are invented labels, not measured smells.</p>';

  var canvas = document.getElementById('pn-canvas');
  var ctx = canvas.getContext('2d');
  var W = canvas.width, H = canvas.height;
  var row = document.getElementById('pn-keys');
  var clouds = [];
  var audio = null;

  function getAudio() {
    if (!audio) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audio = new AC();
    }
    if (audio && audio.state === 'suspended') audio.resume();
    return audio;
  }

  function beep(freq) {
    var a = getAudio();
    if (!a) return;
    var osc = a.createOscillator();
    var gain = a.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, a.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.25, a.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.9);
    osc.connect(gain);
    gain.connect(a.destination);
    osc.start();
    osc.stop(a.currentTime + 1);
  }

  function play(i) {
    var key = keys[i];
    beep(key.freq);
    var cx = 40 + i * ((W - 80) / (keys.length - 1));
    for (var n = 0; n < 6; n++) {
      clouds.push({
        x: cx + (Math.random() - 0.5) * 20,
        y: H - 10,
        r: 6 + Math.random() * 8,
        vy: 0.5 + Math.random() * 0.8,
        ph: Math.random() * 6,
        life: 1,
        color: key.color
      });
    }
    var btn = row.children[i];
    btn.style.background = key.color;
    btn.style.color = '#222';
    setTimeout(function () { btn.style.background = ''; btn.style.color = ''; }, 180);
  }

  keys.forEach(function (key, i) {
    var b = document.createElement('button');
    b.textContent = key.label + ' (' + key.k.toUpperCase() + ')';
    b.addEventListener('click', function () { play(i); });
    row.appendChild(b);
  });

  document.addEventListener('keydown', function (e) {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    var ch = (e.key || '').toLowerCase();
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].k === ch) { play(i); break; }
    }
  });

  function frame(now) {
    var t = now / 1000;
    ctx.fillStyle = '#16202a';
    ctx.fillRect(0, 0, W, H);
    for (var i = clouds.length - 1; i >= 0; i--) {
      var c = clouds[i];
      c.y -= c.vy;
      c.x += Math.sin(t * 2 + c.ph) * 0.5;
      c.r += 0.12;
      c.life -= 0.006;
      if (c.life <= 0) { clouds.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, c.life) * 0.5;
      ctx.fillStyle = c.color;
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
