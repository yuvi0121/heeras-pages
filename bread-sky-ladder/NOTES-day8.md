# bread-sky-ladder, sitting 8

File added: gray-card.js (self-contained). Today's idea: Gray's Anatomy, as a ring of stars for the parts of the hip bone (with the acetabular notch).

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js, british-india-card.js, bone-card.js, anglo-indian-menu-card.js. If index.html has only script.js, add all eight lines just before `</body>`:

```
<script src="story-card.js"></script>
<script src="train-card.js"></script>
<script src="aceh-card.js"></script>
<script src="anglo-indian-card.js"></script>
<script src="british-india-card.js"></script>
<script src="bone-card.js"></script>
<script src="anglo-indian-menu-card.js"></script>
<script src="gray-card.js"></script>
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css since I could not see them whole.

## What gray-card.js does
Six stars in a ring (ilium, ischium, pubis, acetabulum, acetabular notch, obturator foramen). Tap one to hear a triangle-wave note, release scent dots, and read a line. Press Trace and a pale dot walks the ring, lighting each star.

## Verify
- Phone width: canvas scales, button wraps.
- Works if audio is blocked.
- Every fact is tagged (check). I am unsure of the acetabular notch wording and of the ring order, which is a drawing choice and not real anatomy. A real anatomy book should confirm. This is not medical advice.

## Next
- Wire the eight cards in by hand.
- Deliver a loaf from the train to the Cool star.
- A sourdough starter card.
- A real citations page.
