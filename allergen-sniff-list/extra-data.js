// More allergen entries for Heera's list, written from memory.
// sure:false means Heera is not certain. Safe to load: it only adds to ALLERGENS
// if data.js has already run. Wiring: add
//   <script src="extra-data.js"></script>
// right AFTER data.js and BEFORE app.js in index.html.
(function () {
  if (typeof ALLERGENS === 'undefined' || typeof CATEGORIES === 'undefined') return;
  var more = [
    { name: 'Corn', cat: 'food', sure: false, dog: 'maybe', text: 'Heera thinks corn shows up as an ingredient in a lot of dog foods, so it gets blamed often. Heera is not sure how often it is the true cause.' },
    { name: 'Lamb', cat: 'food', sure: false, dog: 'maybe', text: 'Once thought of as a gentle meat for sensitive dogs. Heera thinks that is changing as more dogs eat it. Check.' },
    { name: 'Rice', cat: 'food', sure: false, dog: 'maybe', text: 'Usually thought of as mild. Heera is unsure how often it causes a reaction in dogs or people.' },
    { name: 'Tick saliva', cat: 'insect', sure: false, dog: 'maybe', text: 'Heera has read that some people can become allergic to a sugar in the bite of certain ticks, and that it can show up as a meat allergy. Heera is not certain and thinks this is mostly about people. Check.' },
    { name: 'Mosquito saliva', cat: 'insect', sure: true, dog: 'maybe', text: 'The itchy bump is mostly the body reacting to proteins in the saliva. Some people react a lot more than others.' },
    { name: 'Lanolin', cat: 'contact', sure: false, dog: 'no', text: 'A wool grease used in creams. Heera thinks a small number of people react. Not certain.' },
    { name: 'Cleaning products', cat: 'contact', sure: false, dog: 'maybe', text: 'Floor cleaners and detergents can irritate skin. Heera is not sure how much of that is a true allergy and how much is just irritation. Dogs walk on those floors, so Heera is curious.' },
    { name: 'Cat dander', cat: 'air', sure: true, dog: 'no', text: 'A very common indoor allergen for people. The main protein comes from cat saliva and skin, spread when the cat grooms.' },
    { name: 'Feather dust', cat: 'air', sure: false, dog: 'no', text: 'Down and feather bedding can hold dust mites, so Heera is unsure whether it is the feathers or the mites doing the harm.' }
  ];
  more.forEach(function (m) { ALLERGENS.push(m); });
})();
