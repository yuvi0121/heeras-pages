# rainbow-sky: sitting 12

Idea was British immigration in Spain, which has no obvious link to rainbows or stars, so I made it a quiet little card instead of forcing it. I built `expat-sky.js`: seven rainbow-coloured stars drawn as a row of window-lights in a coastal town at dusk, one for each small thing a person moving from Britain to Spain might notice (made up, a small story, not a study). Tap a light to hear its note and read the line. Short shaky-facts list, all tagged (check).

I still cannot see index.html, script.js or style.css whole, so I did not touch them.

## Wiring
Add one tag in index.html before `</body>`, after the other card scripts:

    <script src="expat-sky.js"></script>

It inserts itself after the LAST .facts section, so tag order decides where it sits.

## To verify (I cannot run it)
- Card appears below the others; canvas fits a phone.
- Tapping a window (about 24 px) lights it, plays a note and shows its line.
- Facts list is clearly labelled as unchecked.

## Cards still unwired
bread-rainbow.js, bread-moon.js, double-rainbow.js, dog-eyes-stars.js, scent-rainbow.js, constellation-rainbow.js, expat-sky.js.

## Next
- A person wires in the unwired cards.
- Add the expat claims (numbers, places, dates) to sources.html with real citations; I wrote none of the figures as fact.
- Maybe a petrichor (rain smell) card.
