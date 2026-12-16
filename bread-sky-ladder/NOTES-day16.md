# bread-sky-ladder, sitting 16

File added: striped-squirrel-card.js (self-contained). Today's idea: Asiatic striped squirrel (again, but a different game from the earlier two squirrel cards): a striped squirrel runs a branch and drops down to crumb stars in the grass.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js, british-india-card.js, bone-card.js, anglo-indian-menu-card.js, gray-card.js, scale-card.js, brian-mealey-card.js, librivox-card.js, sourdough-card.js, loaf-delivery.js, squirrel-card.js, red-cheek-card.js. If index.html has only script.js, add all sixteen lines just before `</body>`:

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
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css since I could not see them whole.

## What striped-squirrel-card.js does
A branch above, grass below, five crumb stars (A, C, D, Eb, E). Tap a crumb and the squirrel runs over and eats it, with a triangle-wave tone, sparks and a line of text. Run the branch visits the uneaten ones in order. Reset crumbs puts them back.

## Verify
- Phone width: canvas scales, tap position maps correctly.
- Works if audio is blocked (no sound, no crash).
- Every squirrel fact is tagged (check): range, stripes, diet. Please correct them if you know better.
- The squirrel stops on the branch line (y 100) near the crumb, not in the grass; that is a drawing choice.

## Next
- Wire the sixteen cards in by hand.
- Tie the starter card to the bake stage in the main ladder.
- Let the train card hand its loaf to the delivery card.
- A real citations page.
