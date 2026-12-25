# Sitting 16 (bread-rising-sky)

Idea: Musical scale (with a nod to Rainbow). ONE new file, scale-ladder.js: a canvas ladder of eight rainbow-coloured stars. Pick a scale (Major, Natural minor, Pentatonic, Whole tone), tap a star to hear it, or press 'Climb the scale' to hear them in order. A slider sets the root pitch over 12 semitones. The numbers above each star show its semitone offset. A darker crust (crust meter) mutes the tone through a lowpass filter, and the hill under the ladder grows with the rising meter. Heera hops to whichever rung is lit.

I could not see all of index.html, so I did not rewrite it. To wire in, add two things:

1. Before the facts section in index.html:
```
<section class="meters">
  <h2>The scale ladder</h2>
  <p class="stage">Climb eight stars up the scale (check).</p>
  <div id="scalebox"></div>
</section>
```
2. Near the other script tags: `<script src="scale-ladder.js"></script>`

Verify: tap a star -> tone plays, ring grows, label shows Hz; Climb plays all eight in order; changing the select changes the numbers above the stars; no console errors if audio is blocked.

Still unwired from earlier sittings: constellation.js (NOTES-day13.md), train-horn.js (NOTES-day14.md), train-horn-doppler.js (NOTES-day15.md), and several others.

Next: a person wires in the unwired cards, a phone-width pass, a shared canvas helper, a descend button, play the loaf constellation as a melody, real citations.