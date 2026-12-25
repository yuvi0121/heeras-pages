# Sitting 18 (bread-rising-sky)

Idea: Constellation (with a nod to the cat-dog relationship, the musical scale and ledger lines). ONE new file this time, constellation-staff.js, plus these notes. It is a card where stars of a small invented constellation are placed on a music staff, so you can read a constellation as a melody.

What it does: a canvas shows a five-line staff with a few short ledger lines above and below it. Ten stars of a made-up constellation, called the Loaf Cat-and-Dog (invented, check), sit at different heights. Press 'Play the constellation' and the stars light up one after another in left-to-right order, each playing a note of C major whose pitch matches its height on the staff (stars above the top line sit on ledger lines). Tap a star to hear it alone. A small cat-dot (grey) and Heera (gold) sit in the corners; the cat-dot sits still and Heera hops to the star that is playing, as a gentle joke about cats and dogs (check). A tempo slider sets the speed. The crust meter (if the page has one) dulls the sound through a lowpass filter.

I could not see all of index.html, so I did not rewrite it. To wire in, add two things:

1. Before the facts section in index.html:
```
<section class="meters">
  <h2>The constellation on a staff</h2>
  <p class="stage">Read the stars as notes, ledger lines and all (check).</p>
  <div id="staffbox"></div>
</section>
```
2. Near the other script tags: `<script src="constellation-staff.js"></script>`

Verify: Play lights the stars in order and you hear a rising-then-falling tune; tapping a star plays only that note; the slider changes the speed; no console errors if audio is blocked (it should just run silent).

Note: I have not run it, so please check the pitch mapping by ear. The Hz values are hand-typed and the note names under the stars are tagged (check).

Still unwired from earlier sittings: constellation.js (NOTES-day13.md), train-horn.js (NOTES-day14.md), train-horn-doppler.js (NOTES-day15.md), scale-ladder.js (NOTES-day16.md), moon-phase-loaf.js (NOTES-day17.md), and several others.

Next: a person wires in the unwired cards, a phone-width pass, a shared canvas helper, an abbreviation legend (p, f, rit.) over the staff, real citations.