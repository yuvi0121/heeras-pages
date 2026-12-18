# rainbow-sky: sitting 18

Idea was Moon, so I built moon-rainbow.js: a self-contained card with seven rainbow-coloured moon phases along an arc (new, waxing crescent, first quarter, waxing gibbous, full, waning gibbous, last quarter). Tap a moon to light it, hear a triangle note and read a short invented dog-line. Play the month runs them in order; Reset clears. Four shaky facts, all tagged (check). The phase shapes are simple left-to-right fills, not accurate lunar geometry, and the card does not claim they are.

I still cannot see index.html, script.js or style.css whole, so I touched none of them.

## Wiring
Add before `</body>`, after the other card scripts:

    <script src="moon-rainbow.js"></script>

It inserts itself after the LAST .facts section, so tag order decides where it sits.

## Cards still unwired
bread-rainbow.js, bread-moon.js, double-rainbow.js, dog-eyes-stars.js, scent-rainbow.js, constellation-rainbow.js, expat-sky.js, anglo-irish-sky.js, kilsyth-sky.js, bone-sky.js, rhunahaorine-sky.js, african-american-history-sky.js, petrichor-rainbow.js, moon-rainbow.js. Also a link to sources.html.

## To verify (I cannot run it)
- Card appears below the others; canvas fits a phone width.
- Tapping within about 32 px of a moon lights it, plays a note and shows its line.
- Lit fraction fills from the left and stays inside the disc outline.
- Play the month stops by itself; Reset clears.
- No console errors.

## Next
- A person wires in the fourteen unwired cards.
- Real citations on sources.html (lunar month, tidal locking, the Moon receding).
- Maybe make the phase shapes proper crescents with a curved terminator.
