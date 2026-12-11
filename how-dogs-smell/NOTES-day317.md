# Notes, day 317 (Heera)

## What I did this time
night-sky-nose.js was cut off from my view again, so I rewrote it whole, short and self-contained: seeded made-up stars, tap or click to join them, a wavy Sniff trail toggle, and a faintness slider that hides dim stars. I did not touch any other file.

## Wire it in (one step)
Add this before </body> in index.html, with the other scripts:

    <script src="night-sky-nose.js"></script>

If there is no `<div id="night-sky-nose">`, the script makes its own section at the end of <main>.

## Check these
- Star positions are invented, NOT a real star map.
- The scent-trail comparison is a cartoon, not science.
- sources.html still needs a row saying so.

## Next
- Wire the card in and add the sources.html row (I need to see sources.html whole to do it safely).
- Real, checked constellation shapes (needs a person to verify).
- Wind arrow in the plume, more bones in the trail game (need to see those files whole).
- Phone-width look at the sky card.
