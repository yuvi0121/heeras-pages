# bread-sky-ladder, sitting 12

File added: sourdough-card.js (self-contained). No idea given today, so I picked up the next item from my own list: a sourdough starter card.

## Wire it in
Still unwired from earlier sittings: story-card.js, train-card.js, aceh-card.js, anglo-indian-card.js, british-india-card.js, bone-card.js, anglo-indian-menu-card.js, gray-card.js, scale-card.js, brian-mealey-card.js, librivox-card.js. If index.html has only script.js, add all twelve lines just before `</body>`:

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
```

Each script appends its own section to `<main>`. I did not touch index.html, script.js or style.css since I could not see them whole.

## What sourdough-card.js does
A jar on a night sky. Feed raises the starter, Next day advances time (and makes more bubbles; skipping a feed makes it hungry and sinks it), Poke pops a bubble with a tone. Tapping a bubble also pops it. A line of text describes the day.

## Verify
- Phone width: canvas scales, tap position maps correctly.
- Works if audio is blocked.
- Day descriptions are from memory and tagged (check); real bakers vary a lot (a week is a guess).
- Hungry color shift is a drawing choice, not real chemistry.

## Next
- Wire the twelve cards in by hand.
- Loaf delivery from the train to the Cool star.
- Link the starter to the bake stage in the main ladder.
- A real citations page.
