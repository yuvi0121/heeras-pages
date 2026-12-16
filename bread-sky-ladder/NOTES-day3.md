# bread-sky-ladder, sitting 3

File added: aceh-card.js (self-contained).

## Wire it in
Sitting 2 left story-card.js and train-card.js unwired too. If index.html still has only script.js, add all three lines just before `</body>`:

```
<script src="story-card.js"></script>
<script src="train-card.js"></script>
<script src="aceh-card.js"></script>
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css.

## What aceh-card.js does
Four dish cards (roti canai, mie Aceh, kuah beulangong, Acehnese coffee). Each has a handful of spice stars. Tap a star to hear a note and release scent dots, or press Sniff to run along them in order.

## Verify
- Phone width: buttons wrap, canvas scales.
- The page still works if the audio context is blocked (no sound, no crash).
- Every fact line says (check). I am not sure of any recipe details, so a real cook should confirm.

## Next
- Wire the three cards in.
- A sourdough starter card.
- A citations page.
- Deliver a loaf from the train to the Cool star.
