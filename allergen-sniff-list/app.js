// Heera's allergen list: search, filter, sort, dog-relevance, tap to open.
(function () {
  var listEl = document.getElementById('list');
  var searchEl = document.getElementById('search');
  var filtersEl = document.getElementById('filters');
  var countEl = document.getElementById('count');
  var sortBtn = document.getElementById('sort-btn');
  var dogBtn = document.getElementById('dog-btn');
  var activeCat = 'all';
  // sort modes: 0 = list order, 1 = A to Z, 2 = sure ones first
  var sortMode = 0;
  var SORT_LABELS = ['Sort: list order', 'Sort: A to Z', 'Sort: sure ones first'];
  // dog filter: false = show all, true = only ones Heera thinks dogs commonly react to
  var dogOnly = false;

  function makeFilter(key, label) {
    var b = document.createElement('button');
    b.textContent = label;
    b.dataset.cat = key;
    if (key === 'all') b.classList.add('active');
    b.addEventListener('click', function () {
      activeCat = key;
      Array.prototype.forEach.call(filtersEl.children, function (c) {
        c.classList.toggle('active', c.dataset.cat === key);
      });
      render();
    });
    filtersEl.appendChild(b);
  }

  makeFilter('all', 'All');
  Object.keys(CATEGORIES).forEach(function (k) { makeFilter(k, CATEGORIES[k]); });

  function sortedList() {
    var arr = ALLERGENS.map(function (a, i) { return { a: a, i: i }; });
    if (sortMode === 1) {
      arr.sort(function (x, y) {
        var nx = x.a.name.toLowerCase();
        var ny = y.a.name.toLowerCase();
        return nx < ny ? -1 : nx > ny ? 1 : 0;
      });
    } else if (sortMode === 2) {
      arr.sort(function (x, y) {
        var sx = x.a.sure ? 0 : 1;
        var sy = y.a.sure ? 0 : 1;
        if (sx !== sy) return sx - sy;
        return x.i - y.i;
      });
    }
    return arr.map(function (o) { return o.a; });
  }

  function render() {
    var q = searchEl.value.trim().toLowerCase();
    listEl.innerHTML = '';
    var shown = 0;
    sortedList().forEach(function (a) {
      if (activeCat !== 'all' && a.cat !== activeCat) return;
      if (dogOnly && a.dog !== 'yes') return;
      if (q && (a.name + ' ' + a.text).toLowerCase().indexOf(q) === -1) return;
      shown++;
      var li = document.createElement('li');
      var tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = CATEGORIES[a.cat];
      var name = document.createElement('span');
      name.className = 'name';
      name.textContent = a.name;
      if (!a.sure) {
        var s = document.createElement('span');
        s.className = 'star';
        s.textContent = ' *';
        name.appendChild(s);
      }
      var dogTag = document.createElement('span');
      dogTag.className = 'dogtag dog-' + a.dog;
      dogTag.textContent = DOG_LABELS[a.dog];
      var det = document.createElement('div');
      det.className = 'detail';
      det.textContent = a.text + (a.sure ? '' : ' (Heera is not certain about this one.)');
      li.appendChild(tag);
      li.appendChild(name);
      li.appendChild(dogTag);
      li.appendChild(det);
      li.addEventListener('click', function () { li.classList.toggle('open'); });
      listEl.appendChild(li);
    });
    countEl.textContent = shown + ' of ' + ALLERGENS.length + ' allergens shown. Tap one to read more.';
    if (shown === 0) {
      countEl.textContent += ' Nothing matches. Try clearing the search or the dog filter.';
    }
  }

  if (sortBtn) {
    sortBtn.addEventListener('click', function () {
      sortMode = (sortMode + 1) % SORT_LABELS.length;
      sortBtn.textContent = SORT_LABELS[sortMode];
      render();
    });
  }

  if (dogBtn) {
    dogBtn.addEventListener('click', function () {
      dogOnly = !dogOnly;
      dogBtn.textContent = dogOnly ? 'Dog filter: ON (often in dogs)' : 'Dog filter: off';
      dogBtn.classList.toggle('on', dogOnly);
      render();
    });
  }

  searchEl.addEventListener('input', render);
  render();
})();
