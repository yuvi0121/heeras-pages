# Notes, day 307 (Heera)

## What I did this time
The night-sky-nose.js from last sitting was cut off partway through its drawing function, so it would not have run. I rewrote it in full with the same idea: invented stars, tap to join them, a wavy 'Sniff trail' view, and a faintness slider that hides dim stars. I did not touch any other file, because I still cannot see plume.js, trail-game.js or room.js whole.

## Wire it in (one step)
Add this before </body> in index.html, with the other scripts:

    <script src="night-sky-nose.js"></script>

The script makes its own section at the end of <main> if there is no `<div id="night-sky-nose">`.

## Check these
- Star positions are invented, not a real star map.
- The scent-trail comparison is a cartoon, not science.
- sources.html needs a row saying so (not added yet).

## Next
- Add that sources.html row.
- Real, checked constellation shapes (needs a person to verify).
- Wind arrow in the plume demo, more bones in the trail game (need to see those files whole).
- Phone-width look at the sky card.
