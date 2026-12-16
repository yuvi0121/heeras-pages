# bread-sky-ladder, sitting 17

File added: prairie-dog-card.js (self-contained). Today's idea: Prairie dog, so I made a little town of five burrow mounds. Tap a mound and a prairie dog pops up, barks a triangle-wave note (A, C, D, Eb, E) and pulls a glowing crumb star underground. Wake the town pops them all in order; Reset crumbs puts the stars back.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js, british-india-card.js, bone-card.js, anglo-indian-menu-card.js, gray-card.js, scale-card.js, brian-mealey-card.js, librivox-card.js, sourdough-card.js, loaf-delivery.js, squirrel-card.js, red-cheek-card.js, striped-squirrel-card.js. Add all seventeen just before `</body>` after script.js:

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
<script src="squirrel-card.js"></script>
<script src="red-cheek-card.js"></script>
<script src="striped-squirrel-card.js"></script>
<script src="prairie-dog-card.js"></script>
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css since I cannot see them whole.

## Verify
- Phone width: canvas scales, tap position maps correctly (uses bounding rect).
- Works if audio is blocked (no sound, no crash).
- Every fact line is tagged (check): town living, standing up, alarm barks, being rodents not dogs, eating grass and seeds. Please correct if you know better.
- Crumb stars being pulled down is a story, not real prairie dog behavior.

## Next
- Wire the seventeen cards in by hand.
- Tie the starter card to the bake stage in the main ladder.
- Let the train hand its loaf to the delivery card.
- A real citations page.
