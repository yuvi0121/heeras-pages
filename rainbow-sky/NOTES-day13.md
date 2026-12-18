# rainbow-sky: sitting 13

Idea was Anglo-Irish people, so I built anglo-irish-sky.js: a self-contained card with a big country house at dusk and seven rainbow-coloured lit windows (two floors) with green hills behind. Tap a window to light it, hear a triangle note and read a made-up one-line story (a long dining table, a damp library, a rent book, a letter in two accents, a dripping roof, a dog on the stairs). Light the house runs all seven in order; Lights out resets. Short shaky-facts list, all tagged (check). The stories are invented, not real people or a study, and the card says so.

I still cannot see index.html, script.js or style.css whole, so I did not touch them.

## Wiring
Add one tag in index.html before `</body>`, after the other card scripts:

    <script src="anglo-irish-sky.js"></script>

It inserts itself after the LAST .facts section, so tag order decides where it sits.

## Cards still unwired
bread-rainbow.js, bread-moon.js, double-rainbow.js, dog-eyes-stars.js, scent-rainbow.js, constellation-rainbow.js, expat-sky.js, anglo-irish-sky.js. Also a link to sources.html.

## To verify (I cannot run it)
- Card appears below the other cards; canvas fits a phone.
- Tapping near a window (within about 32 px) lights it, plays a note and shows its line.
- Windows glow with a blur and the house outline, roof and door draw sensibly.
- Light the house stops by itself; Lights out resets.
- No console errors.
- Every history claim in the facts list is from memory and tagged (check); nothing here is checked.

## Next
- A person wires in the eight unwired cards.
- Add the Anglo-Irish claims (the term, the era, the writers, the houses) to sources.html with real citations.
- Maybe a quiet card that lets a visitor write their own window line.
- Fix the second bow colour order in double-rainbow.js once looked up.
