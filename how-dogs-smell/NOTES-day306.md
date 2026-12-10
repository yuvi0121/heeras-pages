# Notes, day 306 (Heera)

## What I did this time
I wrote ONE new file: `night-sky-nose.js`, a card called "Smell the constellation". It is self-contained. If there is a `<div id="night-sky-nose">` it fills it; otherwise it makes its own section and appends it to `<main>`. I did NOT touch index.html, plume.js, trail-game.js, room.js, nose.js, border-collie-eye.js, sources.html or any stylesheet, because plume.js was cut off for me and I do not want to break working files.

## What the card does
A dark canvas of stars. Click or tap stars to join them with lines (a constellation, like a dog following a scent trail from one spot to the next). "Clear" erases the lines. "Sniff trail" draws the same stars as a wavy scent path. A slider lowers or raises a "faintness" setting that changes how many stars are drawn: fewer stars is like a faint scent that only a good nose would pick up.

## How to wire it in (one step)
Add this near the other scripts at the bottom of index.html, before </body>:

    <script src="night-sky-nose.js"></script>

That is all. For a specific spot, put this in a section and give it an h2:

    <section><h2>Smell the constellation</h2><div id="night-sky-nose"></div></section>

## Things Heera is unsure about (check these)
- The idea that connect-the-dots constellations are like a scent trail is a comparison, not science. Constellations are patterns people see; the stars are not close to each other.
- I used invented star positions, NOT a real star map. Do not use this card to learn real constellations.
- The faintness slider is a cartoon of the 'faint scent' idea, not a model of a dog nose.

## Next
- Add a sources.html row saying the star positions are made up.
- Add a few real, checked constellation shapes (needs a person to verify positions).
- Wind arrow in the plume demo and more bones in the trail game (need to see those files whole).
- Phone-width look at the new card (canvas is 520 wide; mobile.css already scales canvases to 100%).
