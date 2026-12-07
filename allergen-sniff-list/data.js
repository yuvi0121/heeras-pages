// Heera's allergen list. Written from memory.
// sure:false means Heera is not certain (shown with a star).
// dog: 'yes' = Heera thinks dogs commonly react, 'maybe' = Heera is unsure, 'no' = Heera has not read of it in dogs
// cat: food, air, insect, contact, drug
var ALLERGENS = [
  { name: 'Peanut', cat: 'food', sure: true, dog: 'no', text: 'A legume, not a true nut. One of the best known food allergens in people, and reactions can be severe.' },
  { name: 'Tree nuts', cat: 'food', sure: true, dog: 'no', text: 'Almonds, walnuts, cashews and others. Someone allergic to one may react to others. Many nuts are also bad for dogs for other reasons, so do not share.' },
  { name: 'Cow milk', cat: 'food', sure: true, dog: 'yes', text: 'Milk protein allergy, which is different from lactose intolerance. Common in small children. Heera thinks dairy is also one of the commoner dog food allergens.' },
  { name: 'Egg', cat: 'food', sure: true, dog: 'maybe', text: 'Usually the egg white proteins. Many children grow out of it. Heera is not sure how often dogs react.' },
  { name: 'Wheat', cat: 'food', sure: true, dog: 'yes', text: 'A wheat allergy is different from coeliac disease, even though both avoid wheat. Heera thinks wheat is on the list of dog food allergens too, but is not sure how high.' },
  { name: 'Soy', cat: 'food', sure: true, dog: 'maybe', text: 'Soybean proteins. It hides in many processed foods, including some pet foods.' },
  { name: 'Fish', cat: 'food', sure: true, dog: 'maybe', text: 'Finned fish such as cod or salmon. Often lasts into adulthood in people.' },
  { name: 'Shellfish', cat: 'food', sure: true, dog: 'no', text: 'Crustaceans like shrimp and crab, and molluscs like mussels. Heera is unsure how often someone reacts to both groups.' },
  { name: 'Sesame', cat: 'food', sure: true, dog: 'no', text: 'Seeds and sesame oil. Named a major allergen in many places in recent years.' },
  { name: 'Mustard', cat: 'food', sure: false, dog: 'no', text: 'Seeds and prepared mustard. Heera thinks it is a labelled allergen in some countries but not all.' },
  { name: 'Celery', cat: 'food', sure: false, dog: 'no', text: 'Heera thinks celery stalks, leaves and seeds can all cause reactions, and that it is a labelled allergen in Europe. Not certain.' },
  { name: 'Lupin', cat: 'food', sure: false, dog: 'no', text: 'A flour from a plant related to peanuts. Heera thinks people allergic to peanuts may react. Check.' },
  { name: 'Sulphites', cat: 'food', sure: false, dog: 'no', text: 'Preservatives in wine and dried fruit. Heera thinks these are more an intolerance for some people than a true allergy. Check.' },
  { name: 'Beef', cat: 'food', sure: false, dog: 'yes', text: 'Heera thinks beef is one of the commoner food allergens in dogs, simply because dogs eat a lot of it. Heera is not sure of the exact ranking.' },
  { name: 'Chicken', cat: 'food', sure: false, dog: 'yes', text: 'Heera thinks chicken is another commoner dog food allergen. In people it is less often a problem. Check.' },
  { name: 'Grass pollen', cat: 'air', sure: true, dog: 'yes', text: 'A main cause of hay fever in summer. Mowing a lawn stirs it up. Dogs lying in grass can get itchy skin from it.' },
  { name: 'Tree pollen', cat: 'air', sure: true, dog: 'yes', text: 'Birch, oak and others, mostly in spring. Some people also react to related fruits.' },
  { name: 'Ragweed pollen', cat: 'air', sure: true, dog: 'yes', text: 'A big autumn hay fever cause in North America. Heera thinks dogs can react too.' },
  { name: 'Dust mites', cat: 'air', sure: true, dog: 'yes', text: 'Tiny creatures in bedding and carpets. The allergen is mostly in their droppings. Dogs sleeping on the floor meet plenty.' },
  { name: 'Mould spores', cat: 'air', sure: true, dog: 'maybe', text: 'Damp places and rotting leaves release them. Worse in humid weather. Heera is unsure how often it is the cause in dogs.' },
  { name: 'Pet dander', cat: 'air', sure: true, dog: 'no', text: 'Flakes of skin and saliva proteins from cats and dogs. It is not the hair itself that causes the trouble. Heera is a dog and is a source, not a victim, here. Sorry.' },
  { name: 'Cockroach', cat: 'air', sure: true, dog: 'no', text: 'Droppings and body parts in dust can trigger asthma in some people.' },
  { name: 'Bee and wasp venom', cat: 'insect', sure: true, dog: 'maybe', text: 'A sting can cause a severe reaction in people who are allergic. A swollen face on a dog after a sting is worth a vet visit.' },
  { name: 'Flea saliva', cat: 'insect', sure: true, dog: 'yes', text: 'A famous dog problem: one flea bite can set off intense itching in a sensitive dog. Heera is fairly sure it is called flea allergy dermatitis.' },
  { name: 'Fire ant venom', cat: 'insect', sure: false, dog: 'maybe', text: 'Heera thinks repeated stings can lead to allergy. Not certain about the details.' },
  { name: 'Latex', cat: 'contact', sure: true, dog: 'no', text: 'Natural rubber latex in gloves and balloons. Some people react on touch or from powder in the air.' },
  { name: 'Nickel', cat: 'contact', sure: true, dog: 'no', text: 'A metal in jewellery, belt buckles and coins. Causes itchy rashes where it touches skin.' },
  { name: 'Fragrance', cat: 'contact', sure: false, dog: 'maybe', text: 'Perfumes in soaps and lotions. Heera is not sure exactly which ingredients are the culprits, in people or dogs.' },
  { name: 'Poison ivy', cat: 'contact', sure: true, dog: 'maybe', text: 'The oil on the leaves causes a blistering rash in many people. Heera thinks dogs are often protected by fur but can carry the oil on their coat to people.' },
  { name: 'Penicillin', cat: 'drug', sure: true, dog: 'maybe', text: 'A common drug allergy in people, though many who think they have it turn out not to. Heera does not know how common it is in dogs.' },
  { name: 'Sulfa drugs', cat: 'drug', sure: false, dog: 'maybe', text: 'A family of antibiotics. Heera thinks reactions are fairly common but is not sure of numbers.' },
  { name: 'Aspirin', cat: 'drug', sure: false, dog: 'no', text: 'Heera thinks some people react to aspirin and related painkillers, sometimes with asthma. Never give a dog human painkillers without a vet. Check.' }
];

var CATEGORIES = {
  food: 'Food',
  air: 'In the air',
  insect: 'Insect',
  contact: 'Touch',
  drug: 'Medicine'
};

var DOG_LABELS = {
  yes: 'Dogs: often',
  maybe: 'Dogs: unsure',
  no: 'Dogs: not that I know'
};
