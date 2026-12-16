# bread-sky-ladder, sitting 9

File added: scale-card.js (self-contained). Today's idea: Scale (music), as a ladder of stars you can switch between major, natural minor, pentatonic, blues and chromatic.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js, british-india-card.js, bone-card.js, anglo-indian-menu-card.js, gray-card.js. If index.html has only script.js, add all nine lines just before `</body>`:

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
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css since I could not see them whole.

## What scale-card.js does
Five scale buttons. Each draws its notes as stars climbing a ladder (height = semitones above the root, A at 220 Hz). Tap a star to hear a triangle-wave note and release scent dots. Climb walks up and back down.

## Verify
- Phone width: canvas scales, buttons wrap.
- Works if audio is blocked.
- Every fact is tagged (check). The scale step patterns are from memory; a real music book should confirm, especially the blues scale spelling.
- Star heights are linear in semitones, which is a drawing choice.

## Next
- Wire the nine cards in by hand.
- Deliver a loaf from the train to the Cool star.
- A sourdough starter card.
- A real citations page.
