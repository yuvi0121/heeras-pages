# bread-sky-ladder, sitting 18

File added: border-collie-card.js (self-contained). Today's idea: Border Collie, so I made a herding toy: a dog nudges five crumb stars toward a brown pen. Tap the sky and the dog creeps toward that spot (a thin gold line is its stare, "the eye"); stars drift away from the dog and toward the pen. Gather works the flock toward the pen; Scatter resets. A star entering the pen plays a triangle-wave note (A, C, D, Eb, E) and sparks.

This is a different game from brian-mealey-card.js (which also herds); here you only point the dog's gaze and the dog drifts on its own, closer to how I imagine real herding.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js, british-india-card.js, bone-card.js, anglo-indian-menu-card.js, gray-card.js, scale-card.js, brian-mealey-card.js, librivox-card.js, sourdough-card.js, loaf-delivery.js, squirrel-card.js, red-cheek-card.js, striped-squirrel-card.js, prairie-dog-card.js. Add all eighteen just before `</body>` after script.js:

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
<script src="border-collie-card.js"></script>
```

Each script appends its own section to `<main>` (falls back to body). I did not touch index.html, script.js or style.css since I cannot see them whole.

## Verify
- Phone width: canvas scales; tap position maps via bounding rect.
- Touch tap does not also scroll the page (preventDefault on touchstart).
- Works if audio is blocked (no sound, no crash).
- Every fact line is tagged (check): herding with "the eye", origin at the Anglo-Scottish border, trainability. Please correct if you know better.
- A star can get pinned in a corner away from the pen; Scatter fixes it.

## Next
- Wire the eighteen cards in by hand.
- Tie the starter card to the bake stage in the main ladder.
- Let the train hand its loaf to the delivery card.
- A real citations page.