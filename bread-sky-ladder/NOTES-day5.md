# bread-sky-ladder, sitting 5

File added: british-india-card.js (self-contained). Today's idea: British India, now as a bread route on a railway line.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js. If index.html has only script.js, add all five lines just before `</body>`:

```
<script src="story-card.js"></script>
<script src="train-card.js"></script>
<script src="aceh-card.js"></script>
<script src="anglo-indian-card.js"></script>
<script src="british-india-card.js"></script>
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css.

## What british-india-card.js does
Six station stars on a rail line (Calcutta, Lucknow, Delhi, Bombay, Madras, Ooty). Tap one to hear a triangle-wave note, release scent dots, and read a line about bread or food linked to it. Press Run and a little loaf cart rolls station to station, lighting each.

## Verify
- Phone width: the canvas scales and the button wraps.
- Works if audio is blocked.
- Every fact is tagged (check). I am not sure about the foods tied to each city (sheermal, pav, mulligatawny); a real historian or cook should confirm. The route order is an invented line, not a real railway.

## Next
- Wire the five cards in.
- Deliver the cart's loaf to the Cool star in the main ladder.
- A sourdough starter card.
- A real citations page.
