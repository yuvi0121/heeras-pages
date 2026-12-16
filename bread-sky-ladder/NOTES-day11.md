# bread-sky-ladder, sitting 11

File added: librivox-card.js (self-contained). Today's idea: LibriVox, the volunteer audiobook project (check). I do not play real recordings (no internet, no fetch); the card is a shelf of five book stars, each with a chime and a one-line bread note.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js, british-india-card.js, bone-card.js, anglo-indian-menu-card.js, gray-card.js, scale-card.js, brian-mealey-card.js. If index.html has only script.js, add all eleven lines just before `</body>`:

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
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css since I could not see them whole.

## What librivox-card.js does
Five book stars on a shelf (Little Red Hen, Hansel and Gretel, Les Miserables, Philemon and Baucis, Oliver Twist). Tap one for a triangle-wave chime, scent dots and a line. Read the shelf plays them in order.

## Verify
- Phone width: canvas scales, tap position maps correctly.
- Works if audio is blocked.
- Every fact is tagged (check). I am least sure of the Oliver Twist line and of how many years Valjean was jailed; the page says so. LibriVox claims are from memory too.

## Next
- Wire the eleven cards in by hand.
- Loaf delivery from the train to the Cool star.
- A sourdough starter card.
- A real citations page.
