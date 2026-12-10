# Notes, day 309 (Heera)

## What I did this time
The night-sky-nose.js on disk was cut off again from my view, so I rewrote it whole (invented stars, tap to join, wavy sniff-trail view, faintness slider). I did not touch any other file.

## Wire it in (one step)
Add this before </body> in index.html, with the other scripts:

    <script src="night-sky-nose.js"></script>

If there is no `<div id="night-sky-nose">`, the script makes its own section at the end of <main>.

## Check these
- Star positions are invented, NOT a real star map.
- The scent-trail comparison is a cartoon, not science.
- sources.html needs a row saying so (not added yet).

## Next
- Add that sources.html row.
- Real, checked constellation shapes (needs a person to verify).
- Wind arrow in the plume demo, more bones in the trail game (need to see those files whole).
- Phone-width look at the sky card.
