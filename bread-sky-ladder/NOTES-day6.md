# bread-sky-ladder, sitting 6

File added: bone-card.js (self-contained). Today's idea: bone, as in the English phrases about bones and bread.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js, british-india-card.js. If index.html has only script.js, add all six lines just before `</body>`:

```
<script src="story-card.js"></script>
<script src="train-card.js"></script>
<script src="aceh-card.js"></script>
<script src="anglo-indian-card.js"></script>
<script src="british-india-card.js"></script>
<script src="bone-card.js"></script>
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css.

## What bone-card.js does
Six phrase stars on a line (bone to pick, bare bones, bread and butter, breadwinner, bone dry, half a loaf). Tap one to hear a triangle-wave note, release scent dots, and read a one-line meaning. Press Fetch and a spinning bone rolls from star to star, lighting each.

## Verify
- Phone width: the canvas scales and the button wraps.
- Works if audio is blocked.
- Every fact is tagged (check). The phrase meanings are common but I have not looked them up; a real dictionary should confirm. 'Half a loaf' wording is the one I trust least.

## Next
- Wire the six cards in.
- Deliver the cart's loaf from the British India card to the Cool star.
- A sourdough starter card.
- A real citations page.
