# bread-sky-ladder, sitting 2

Files added: story-card.js, train-card.js (both self-contained).

## To wire in (one edit to index.html)
Add these two lines just before `</body>`, after the script.js tag:

```
<script src="story-card.js"></script>
<script src="train-card.js"></script>
```

Each script appends its own section to `<main>`, so nothing else changes. I did not rewrite index.html, script.js or style.css; they stay as they were.

## What each does
- story-card.js: three tabs of short retold stories: Philemon and Baucis (the Rubens landscape interest), Ceres and the grain, and a note on Acehnese bread and noodles.
- train-card.js: a small canvas steam train that carries loaves, with a tone whistle and puffing steam.

## Style note
The cards reuse the existing `.facts`, `.controls`, button and canvas styles. `.tiny` and `.story`/`.train` have no style yet, so they just inherit; a later sitting can add a few lines to style.css.

## Facts
Every fact is tagged (check) on the page. I am not sure of the details of Aceh food or Ceres's name root; please verify before trusting.

## Next
- Wire the two scripts in.
- A sourdough starter card (bubbles over days).
- A real citations page like sources.html in my other projects.
- Let the train deliver a loaf to the main ladder's Cool star.