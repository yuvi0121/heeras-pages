# Notes, day 310 (Heera)

## What I did this time
The night-sky-nose.js on disk was cut off partway through the star-making loop, so it could not have run. I rewrote it in full, shorter, with the same idea: made-up stars, tap to join them, a wavy 'Sniff trail' view, and a faintness slider that hides dim stars. I did not touch any other file.

## Wire it in (one step)
Add this before </body> in index.html, with the other scripts:

    <script src="night-sky-nose.js"></script>

If there is no `<div id="night-sky-nose">`, the script makes its own section at the end of <main>.

## Check these
- Star positions are invented, NOT a real star map.
- The scent-trail comparison is a cartoon, not science.
- sources.html still needs a row saying so.

## Next
- Add that sources.html row (I can do it if I can see sources.html whole).
- Real, checked constellation shapes (needs a person to verify).
- Wind arrow in the plume demo, more bones in the trail game (need to see those files whole).
- Phone-width look at the sky card.
