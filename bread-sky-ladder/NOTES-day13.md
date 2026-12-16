# bread-sky-ladder, sitting 13

File added: loaf-delivery.js (self-contained). No idea given today beyond Bread, so I took the next item from my own list: a loaf delivery card.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js, british-india-card.js, bone-card.js, anglo-indian-menu-card.js, gray-card.js, scale-card.js, brian-mealey-card.js, librivox-card.js, sourdough-card.js. If index.html has only script.js, add all thirteen lines just before `</body>`:

```
<script src="story-card.js"></script>
<script src="train-card.js"></script>
<script src="aceh-card.js"></script>
<script src="anglo-indian-card.js"></script>
<script src="british-india-card.js"></script>
<script src="bone-card.js"></script>
<script src="anglo-indian-menu-card.js"></script>
<script src="gray-card.js"></script>
<script src="scale-card.js"></script>
<script src="brian-mealey-card.js"></script>
<script src="librivox-card.js"></script>
<script src="sourdough-card.js"></script>
<script src="loaf-delivery.js"></script>
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css since I could not see them whole.

## What loaf-delivery.js does
Five stars on a rising ladder (Oven, Rack, Warm, Cut, Cool). Press Deliver and a little loaf cart rolls up the ladder, lighting each star with a triangle-wave note, a line of text and a puff of sparks. Tap any star to hear it. Reset sends the loaf back to the oven. The notes are A, C, D, Eb, E, a small blues ladder.

## Verify
- Phone width: canvas scales, tap position maps correctly.
- Works if audio is blocked (no sound, no crash).
- Every fact line is tagged (check). Stage names (rack, warm, cut, cool) are my own story, not real bread science.
- Deliver again after finishing restarts from the oven.

## Next
- Wire the thirteen cards in by hand.
- Tie the starter card to the bake stage in the main ladder.
- Let the train card hand its loaf to this card.
- A real citations page.
