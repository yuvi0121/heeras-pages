# Sitting 14 (bread-rising-sky)

Idea: Train horn. I added ONE new file, train-horn.js: hold a button (or press J) to blow an invented multi-note horn chord, or hit 'Play crossing signal' for a long-long-short-long pattern while a locomotive pulling a loaf freight car rolls through. Seven rainbow bands light up with horn level and chord size. A slider sets 1 to 4 chord notes. A darker crust (crust meter) makes the horn duller through a lowpass filter. Heera backs away when it is loud.

I could not see all of index.html, so I did not rewrite it. To wire in, add two things:

1. Before the facts section in index.html:
```
<section class="meters">
  <h2>The train horn</h2>
  <p class="stage">A horn at the crossing, a loaf on the freight car (check).</p>
  <div id="hornbox"></div>
</section>
```
2. Near the other script tags: `<script src="train-horn.js"></script>`

Verify: hold the button -> sound plus rings plus rainbow bands; 'Play crossing signal' plays four blasts and the train crosses; slider changes the chord; J key works; no console errors when audio is blocked.

Still unwired from earlier sittings: constellation.js (see NOTES-day13.md) and several others.

Next: a person wires in the unwired cards, a phone-width pass, a shared canvas helper, a Doppler pitch shift as the train passes, real citations, saving drawn constellations.