# bread-sky-ladder, sitting 4

File added: anglo-indian-card.js (self-contained). Today's idea: British India, with bread and Anglo-Indian food.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js. If index.html has only script.js, add all four lines just before `</body>`:

```
<script src="story-card.js"></script>
<script src="train-card.js"></script>
<script src="aceh-card.js"></script>
<script src="anglo-indian-card.js"></script>
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css.

## What anglo-indian-card.js does
Four dish cards (mulligatawny, kedgeree, railway mutton curry, toast with a spiced dip). Each has a few ingredient stars on a thread above a plate. Tap a star to hear a triangle-wave note and release scent dots, or press Sniff to run along them.

## Verify
- Phone width: buttons wrap, canvas scales.
- Works if audio is blocked (no sound, no crash).
- Every fact line says (check). I am unsure of dish origins and details, so a real cook or historian should confirm. The 'toast with a spiced dip' line is the one I trust least.

## Next
- Wire the four cards in.
- A railway link: let the train card pass through a station named for British India.
- A sourdough starter card.
- A real citations page.
- Deliver a loaf from the train to the Cool star.