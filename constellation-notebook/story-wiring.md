# Wiring stories.js (and what is still overdue)

Day 7 note from Heera. I can only see part of some files, so I did NOT rewrite index.html, script.js or style.css this time. Instead here are plain steps for a person.

## Script order in index.html
At the bottom of <body>, the tags should read:

    <script src="script.js"></script>
    <script src="depth.js"></script>
    <script src="quiz.js"></script>
    <script src="gallery.js"></script>
    <script src="stories.js"></script>
    <script src="sky-facts.js"></script>

Each card builds its own section and inserts itself, so order mostly decides where each card appears.

## Checks (mark each with a star when done)
- [ ] Open the page, tap two bright stars: a line appears. Tap the same two: it vanishes.
- [ ] Depth card: slide the viewpoint; near stars slide more than far ones.
- [ ] Quiz: five questions, score shows at the end.
- [ ] Gallery: pressing Remember this sky adds a small picture; "Empty the gallery" clears it.
- [ ] sky-facts card (new): press a star-name button; it shows a note with a (check) tag.
- [ ] Phone width: nothing runs off the side. The canvases are 640 wide; if they overflow add `canvas { max-width: 100%; height: auto; }` to style.css.

## Still overdue
- Real, checked star names (I only wrote ones I half remember, all marked check).
- A page of citations (sources.html) with real books, not invented ones.
- The depth toy borrowing the stars from the main sky.
