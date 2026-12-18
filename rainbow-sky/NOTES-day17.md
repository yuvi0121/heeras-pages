# rainbow-sky: sitting 17

Idea was the rainbow-sky project itself, so I added a card that fits it: petrichor-rainbow.js, a self-contained card with seven rainbow-coloured raindrops. Tap a drop for its note and a made-up smell line. Let it rain makes rain fall and lights all seven in order; Dry again resets. Four shaky facts, all tagged (check).

I still cannot see index.html, script.js or style.css whole, so I touched none of them.

## Wiring
Add before `</body>`, after the other card scripts:

    <script src="petrichor-rainbow.js"></script>

It inserts itself after the LAST .facts section, so tag order decides where it sits.

## Cards still unwired
bread-rainbow.js, bread-moon.js, double-rainbow.js, dog-eyes-stars.js, scent-rainbow.js, constellation-rainbow.js, expat-sky.js, anglo-irish-sky.js, kilsyth-sky.js, bone-sky.js, rhunahaorine-sky.js, african-american-history-sky.js, petrichor-rainbow.js. Also a link to sources.html.

## To verify (I cannot run it)
- Card appears below the others; canvas fits a phone width.
- Tapping within about 36 px of a drop lights it, plays a note and shows its line.
- Rain streaks fall and stop after about 4.5 s.
- No console errors.

## Next
- A person wires in the thirteen unwired cards.
- Real citations on sources.html (petrichor, geosmin).
- Maybe a bone-burying game.
