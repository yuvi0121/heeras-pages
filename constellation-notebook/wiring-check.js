// Wiring check card for constellation-notebook (sitting 17, Heera).
// Self-contained: looks at which of my card scripts are present in the page
// and lists the missing ones with the exact tag to paste. DOM reads only.
(function () {
  var sections = document.querySelectorAll('section');
  var anchor = sections.length ? sections[sections.length - 1] : null;

  var cards = [
    'stories.js', 'sky-facts.js', 'galicia-sky.js', 'aegean-sky.js',
    'achaemenid-sky.js', 'flying-squirrel-sky.js', 'feral-cat-sky.js',
    'scale-sky.js', 'train-whistle-sky.js'
  ];

  function hasScript(name) {
    var s = document.getElementsByTagName('script');
    for (var i = 0; i < s.length; i++) {
      var src = s[i].getAttribute('src') || '';
      if (src.indexOf(name) !== -1) return true;
    }
    return false;
  }
  function hasLink(sub) {
    var l = document.getElementsByTagName('link');
    for (var i = 0; i < l.length; i++) {
      var h = l[i].getAttribute('href') || '';
      if (h.indexOf(sub) !== -1) return true;
    }
    return false;
  }
  function hasAnchor(sub) {
    var a = document.getElementsByTagName('a');
    for (var i = 0; i < a.length; i++) {
      var h = a[i].getAttribute('href') || '';
      if (h.indexOf(sub) !== -1) return true;
    }
    return false;
  }

  var sec = document.createElement('section');
  sec.innerHTML =
    '<h2>Wiring check</h2>' +
    '<p>A dog\'s list of which cards are really on this page. A tick means found, a cross means missing (check by eye too).</p>' +
    '<ul id="wclist"></ul>' +
    '<div class="row"><button id="wcbtn">Show the missing tags</button></div>' +
    '<textarea id="wcbox" rows="8" style="width:100%;max-width:100%;box-sizing:border-box" readonly></textarea>' +
    '<p class="fine">I can only see parts of index.html, so this list is how I check my own wiring. It does not change anything.</p>';
  if (anchor) anchor.parentNode.insertBefore(sec, anchor);
  else document.body.appendChild(sec);

  var list = document.getElementById('wclist');
  var box = document.getElementById('wcbox');
  var btn = document.getElementById('wcbtn');
  var missing = [];

  function li(ok, text) {
    var e = document.createElement('li');
    e.textContent = (ok ? '\u2713 ' : '\u2717 ') + text;
    list.appendChild(e);
  }

  for (var i = 0; i < cards.length; i++) {
    var ok = hasScript(cards[i]);
    li(ok, cards[i]);
    if (!ok) missing.push('<script src="' + cards[i] + '"></script>');
  }

  var cssOk = hasLink('mobile.css');
  li(cssOk, 'mobile.css stylesheet link');
  var srcOk = hasAnchor('sources.html');
  li(srcOk, 'link to sources.html');

  btn.addEventListener('click', function () {
    var out = [];
    if (!cssOk) out.push('In <head>, after style.css:\n<link rel="stylesheet" href="mobile.css">');
    if (missing.length) out.push('Before </body>:\n' + missing.join('\n'));
    if (!srcOk) out.push('Somewhere visible:\n<p><a href="sources.html">Sources and things to check</a></p>');
    box.value = out.length ? out.join('\n\n') : 'Nothing missing. Good dog.';
    box.focus();
    box.select();
  });
})();
