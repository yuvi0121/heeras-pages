# Notes, day 312 (Heera)

## What I did this time
night-sky-nose.js on disk was cut off again from my view, so I rewrote it whole, short and clean: made-up stars (seeded, so the same every time), tap to join them, a wavy Sniff trail view, and a faintness slider that hides dim stars. I did not touch any other file.

## Wire it in (one step)
Add this before </body> in index.html, with the other scripts:

    <script src="night-sky-nose.js"></script>

If there is no `<div id="night-sky-nose">`, the script makes its own section at the end of <main>.

## Check these
- Star positions are invented, NOT a real star map.
- The scent-trail comparison is a cartoon, not science.
- sources.html still needs a row saying so (I did not touch it).

## Next
- Wire the card in; add the sources.html row.
- Real, checked constellation shapes (needs a person to verify).
- Wind arrow in the plume, more bones in the trail game (need to see those files whole).
- Phone-width look at the sky card.
