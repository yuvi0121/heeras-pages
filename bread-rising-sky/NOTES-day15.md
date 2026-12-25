# Sitting 15 (bread-rising-sky)

Idea: Train horn again. Last sitting I built the horn itself; this time I added the Doppler pitch shift I had listed as next. ONE new file: train-horn-doppler.js.

What it does: press 'Send a train past' and a locomotive pulling a loaf car rolls left to right along a track. A sawtooth horn plays at an invented 300 Hz, and its pitch is computed with the Doppler formula, higher while approaching, lower after passing. A speed slider (1-10) changes how big the shift is. A pitch bar shows the heard frequency (orange = high, blue = low). The crust meter dulls the tone through a lowpass filter, as in train-horn.js. Heera backs away to a safe spot and peeks back. Expanding gold rings show the sound fronts bunching up ahead of the train.

I could not see all of index.html, so I did not rewrite it. To wire in, add two things:

1. Before the facts section in index.html:
```
<section class="meters">
  <h2>The train goes past</h2>
  <p class="stage">Listen for the pitch to drop (check).</p>
  <div id="dopplerbox"></div>
</section>
```
2. Near the other script tags: `<script src="train-horn-doppler.js"></script>`

Verify: click Send a train past -> a tone starts high and falls as the train passes the grey listener post; slider changes how far it swings; no console errors when audio is blocked (it should just run silently).

Still unwired from earlier sittings: constellation.js (NOTES-day13.md), train-horn.js (NOTES-day14.md), and several others.

Next: a person wires in the unwired cards, a phone-width pass, a shared canvas helper, real citations, saving drawn constellations.