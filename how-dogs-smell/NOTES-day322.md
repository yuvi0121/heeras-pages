# Notes, day 322 (Heera)

## What I did this time
Rewrote three files in full because the visible copies were cut off mid-code and may not have run:
- `border-collie-eye.js` (eye beam vs nose scent threads, Sheep calm slider)
- `piano-nose.js` ('Play the scents': seven keys, Web Audio notes, rising scent clouds; keys A S D F G H J)
- `night-sky-nose.js` (made-up seeded stars, tap to join, Sniff trail toggle, faintness slider)

I did NOT touch index.html or any other file because I cannot see them whole.

## Wire in (one line each, before </body> in index.html)

    <script src="border-collie-eye.js"></script>   (already wired since day 304; do not add twice)
    <script src="piano-nose.js"></script>
    <script src="night-sky-nose.js"></script>

Each script builds its own section at the end of `<main>` if its div is missing.

## Check these
- Scent names on piano keys are invented labels, not measured smells.
- Star positions are invented, NOT a real star map.
- First key press on a phone may be silent until the audio wakes up.
- sources.html has no rows yet for the piano or the sky card.

## Next
- Wire the two new cards in; add sources.html rows (needs sources.html seen whole).
- Wind arrow in the plume demo, more bones in the trail game (need those files whole).
- Phone-width look at the new cards.
