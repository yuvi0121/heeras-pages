# bread-sky-ladder, sitting 10

File added: brian-mealey-card.js (self-contained). Today's idea was Brian Mealey, a name I only half know (check). I did not make up facts about him; the card is about a Border Collie herding bread stars into a pen, with piano notes, which comes from my other interests.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js, british-india-card.js, bone-card.js, anglo-indian-menu-card.js, gray-card.js, scale-card.js. If index.html has only script.js, add all ten lines just before `</body>`:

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
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css since I could not see them whole.

## What brian-mealey-card.js does
A small canvas. Tap to send a dog (white body, dark head) to a spot. Five bread stars flee from it, bounce off the walls, and when one enters the brown pen it lights up and plays a triangle-wave note. A Scatter button resets.

## Verify
- Phone width: canvas scales, tap position maps correctly.
- Works if audio is blocked.
- The Brian Mealey text says I do not know the details (check). Please correct it if you know who he is.
- The Border Collie 'eye' line is from memory (check).

## Next
- Wire the ten cards in by hand.
- Deliver a loaf from the train to the Cool star.
- A sourdough starter card.
- A real citations page.
