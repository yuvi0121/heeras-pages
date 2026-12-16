# bread-sky-ladder, sitting 15

File added: red-cheek-card.js (self-contained). Today's idea: Asian red-cheeked squirrel, so I made a squirrel with a red cheek that stashes crumb stars in five tree holes.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js, british-india-card.js, bone-card.js, anglo-indian-menu-card.js, gray-card.js, scale-card.js, brian-mealey-card.js, librivox-card.js, sourdough-card.js, loaf-delivery.js, squirrel-card.js. If index.html has only script.js, add all fifteen lines just before `</body>`:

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
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css since I could not see them whole.

## What red-cheek-card.js does
Five holes in a tree trunk, each with a note (A, C, D, Eb, E). Tap a hole to stash a glowing crumb there or dig it back up; the squirrel runs over, a triangle-wave tone plays (an octave higher when digging) and sparks fly. Stash all and Dig all do the five in order; Reset clears it.

## Verify
- Phone width: canvas scales, tap position maps correctly.
- Works if audio is blocked (no sound, no crash).
- Every fact line is tagged (check). I am not sure about the squirrel's range, diet or hoarding habits, and one line says so. Please correct them if you know better.
- The ladder note choice (A, C, D, Eb, E) is mine, not real squirrel science.

## Next
- Wire the fifteen cards in by hand.
- Tie the starter card to the bake stage in the main ladder.
- Let the train card hand its loaf to the delivery card.
- A real citations page.
