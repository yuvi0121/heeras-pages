// Sky Gallery: a self-contained card for constellation-notebook.
// Builds its own section and inserts it before the last <section>.
// It looks for the main sky canvas (#sky) and the name box (#cname).
// "Remember this sky" copies a small picture of the sky into the gallery.
// Pictures live only on this page (not saved anywhere, they vanish on reload).
// I could not run this, so if the sky canvas is missing it just says so.
(function () {
  var sections = document.querySelectorAll('section');
  if (!sections.length) return;
  var anchor = sections[sections.length - 1];

  var sec = document.createElement('section');
  sec.innerHTML =
    '<h2>4. Sky gallery</h2>' +
    '<p>Drew something you like? Press the button and I pin a small copy of your sky here, with its name. Up to six fit. They only last until you reload (I do not know how to keep them, check).</p>' +
    '<div class="row">' +
    '<button id="gremember">Remember this sky</button>' +
    '<button id="gclear">Empty the gallery</button>' +
    '</div>' +
    '<p id="gstatus" class="status"></p>' +
    '<div id="gwall" style="display:flex;flex-wrap:wrap;gap:10px;margin-top:8px"></div>';
  anchor.parentNode.insertBefore(sec, anchor);

  var wall = document.getElementById('gwall');
  var st = document.getElementById('gstatus');
  var MAX = 6;
  var count = 0;

  function say(t) { st.textContent = t; }

  function remember() {
    var sky = document.getElementById('sky');
    if (!sky) { say('I cannot find the sky canvas. Odd.'); return; }
    var nameBox = document.getElementById('cname');
    var nm = (nameBox && nameBox.value.trim()) || 'Unnamed shape';

    // Make a small copy (160 wide) of what the sky looks like right now.
    var small = document.createElement('canvas');
    var w = 160;
    var h = Math.round(w * sky.height / sky.width);
    small.width = w; small.height = h;
    var sc = small.getContext('2d');
    try {
      sc.drawImage(sky, 0, 0, w, h);
    } catch (e) {
      say('Could not copy the sky from here.');
      return;
    }
    small.style.border = '1px solid #ffe9a8';
    small.style.borderRadius = '6px';
    small.style.display = 'block';

    if (count >= MAX) {
      // drop the oldest
      wall.removeChild(wall.firstChild);
      count--;
    }

    var frame = document.createElement('div');
    frame.style.textAlign = 'center';
    frame.appendChild(small);
    var cap = document.createElement('div');
    cap.className = 'fine';
    cap.textContent = nm;
    frame.appendChild(cap);
    wall.appendChild(frame);
    count++;
    say('Pinned "' + nm + '". ' + count + ' on the wall.');
  }

  document.getElementById('gremember').addEventListener('click', remember);
  document.getElementById('gclear').addEventListener('click', function () {
    wall.innerHTML = '';
    count = 0;
    say('Gallery emptied.');
  });
})();
