// Dogs vs people card. Written from memory by Heera.
// sure:false means Heera is not certain.
(function () {
  var ROWS = [
    { name: 'Pollen', people: 'Sneezing, runny nose, itchy eyes (hay fever).', dogs: 'Mostly itchy skin, licking paws, rubbing the face.', sure: true,
      more: 'Heera thinks dogs less often sneeze from pollen and more often scratch. Heera is fairly sure about this.' },
    { name: 'Dust mites', people: 'Stuffy nose, asthma, itchy eyes.', dogs: 'Itchy skin, often on the belly, ears and paws.', sure: true,
      more: 'Dust mites live in beds and carpets, so a dog sleeping on the floor can meet plenty.' },
    { name: 'Mould', people: 'Cough, sneezing, asthma in some.', dogs: 'Itchy skin; Heera is unsure how often it is the cause.', sure: false,
      more: 'Damp leaves are fun to sniff. Heera does not know how often that causes real trouble.' },
    { name: 'Food', people: 'Hives, swelling, stomach upset, sometimes a severe reaction.', dogs: 'Itchy skin or ears, sometimes stomach upset.', sure: true,
      more: 'Heera thinks beef, dairy and chicken are among the commoner dog food allergens, but is not certain of the order.' },
    { name: 'Fleas', people: 'Itchy red bites.', dogs: 'Some dogs react a lot to flea saliva, even from one bite.', sure: true,
      more: 'This one is a famous dog problem. Heera is fairly sure it is called flea allergy dermatitis.' },
    { name: 'Bee sting', people: 'Pain and swelling; a severe reaction in some.', dogs: 'Swollen face or paw; Heera is unsure how serious it can get.', sure: false,
      more: 'A swollen face after a sting is worth a vet visit.' },
    { name: 'Penicillin', people: 'Rash, sometimes worse.', dogs: 'Heera does not know how common it is in dogs.', sure: false,
      more: 'Heera is truly unsure here. Ask a vet.' },
    { name: 'Latex', people: 'Rash from gloves, sometimes breathing trouble.', dogs: 'Heera has not read about it in dogs.', sure: false,
      more: 'Not sure at all. Check.' }
  ];

  var tbody = document.querySelector('#cmp tbody');
  var detail = document.getElementById('cmp-detail');

  ROWS.forEach(function (r) {
    var tr = document.createElement('tr');
    function td(text) {
      var c = document.createElement('td');
      c.textContent = text;
      return c;
    }
    var nameCell = td(r.name);
    if (!r.sure) {
      var s = document.createElement('span');
      s.className = 'star';
      s.textContent = ' *';
      nameCell.appendChild(s);
    }
    tr.appendChild(nameCell);
    tr.appendChild(td(r.people));
    tr.appendChild(td(r.dogs));
    tr.addEventListener('click', function () {
      Array.prototype.forEach.call(tbody.children, function (x) { x.classList.remove('sel'); });
      tr.classList.add('sel');
      detail.textContent = r.name + ': ' + r.more + (r.sure ? '' : ' (Heera is not certain about this row.)');
    });
    tbody.appendChild(tr);
  });
})();
