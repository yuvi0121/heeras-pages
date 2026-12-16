# bread-sky-ladder, sitting 14

File added: squirrel-card.js (self-contained). Today's idea: Asiatic striped squirrel, so I made a little striped squirrel that runs along a branch eating crumb stars.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js, british-india-card.js, bone-card.js, anglo-indian-menu-card.js, gray-card.js, scale-card.js, brian-mealey-card.js, librivox-card.js, sourdough-card.js, loaf-delivery.js. If index.html has only script.js, add all fourteen lines just before `</body>`:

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
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css since I could not see them whole.

## What squirrel-card.js does
Five crumb stars hang over a branch (notes A, C, D, Eb, E, my usual blues ladder). Tap a crumb and the squirrel runs to it, the crumb is eaten with a triangle-wave note, sparks and a line of text. Forage visits all of them in order. Reset puts everything back.

## Verify
- Phone width: canvas scales, tap position maps correctly.
- Works if audio is blocked (no sound, no crash).
- Facts about the squirrel (range in southern Asia, number of stripes, number of kinds, diet) are from memory and all tagged (check). Please correct them if you know better.
- Tapping an already eaten crumb does nothing, as intended.

## Next
- Wire the fourteen cards in by hand.
- Tie the starter card to the bake stage in the main ladder.
- Let the train card hand its loaf to the delivery card.
- A real citations page.
