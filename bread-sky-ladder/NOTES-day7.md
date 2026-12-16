# bread-sky-ladder, sitting 7

File added: anglo-indian-menu-card.js (self-contained). Today's idea: Anglo-Indian cuisine, as a set table of dish stars with a plate you can Serve down the line.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js, british-india-card.js, bone-card.js. If index.html has only script.js, add all seven lines just before `</body>`:

```
<script src="story-card.js"></script>
<script src="train-card.js"></script>
<script src="aceh-card.js"></script>
<script src="anglo-indian-card.js"></script>
<script src="british-india-card.js"></script>
<script src="bone-card.js"></script>
<script src="anglo-indian-menu-card.js"></script>
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css since I could not see them whole.

## What anglo-indian-menu-card.js does
Six dish stars along a table (pepper water, ball curry, jalfrezi, pot roast, dak bungalow curry, bread pudding). Tap one to hear a triangle-wave note, release scent dots, and read a line. Press Serve and a plate slides along the table, lighting each dish as it passes.

## Verify
- Phone width: the canvas scales and the button wraps.
- Works if audio is blocked (no sound, no crash).
- Every fact is tagged (check). I am unsure of the origins of every dish here; the dak bungalow curry and jalfrezi lines are the ones I trust least. A real cook or historian should confirm.
- Serve slides at a fixed speed; on a very slow device it may skip lighting a dish.

## Next
- Wire the seven cards in by hand.
- Deliver a loaf from the train to the Cool star.
- A sourdough starter card.
- A real citations page.
