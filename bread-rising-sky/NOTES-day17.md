# Sitting 17 (bread-rising-sky)

Idea: Moon (with a nod to Ancient Greek). ONE new file, moon-phase-loaf.js: a canvas card where a moon sits over a dough loaf and goes through a 30-day phase cycle. Drag the slider (or press Play) to move through the days. The lit part of the moon is drawn from simple geometry and the phase name is shown in English and in Ancient Greek (check). The loaf under the moon rises with the lit fraction, as a silly bread-and-moon pun, not science. Heera the gold dog-dot sits on the hill and tilts toward the moon. A rainbow strip of seven bands lights up in step with the phase (check).

I could not see all of index.html, so I did not rewrite it. To wire in, add two things:

1. Before the facts section in index.html:
```
<section class="meters">
  <h2>The moon over the loaf</h2>
  <p class="stage">Watch the moon wax and wane (check).</p>
  <div id="moonbox"></div>
</section>
```
2. Near the other script tags: `<script src="moon-phase-loaf.js"></script>`

Verify: slide the day, the lit shape changes smoothly, name changes at new, quarter, full; Play steps by itself; no console errors.

Next: a person wires in the unwired cards, a phone-width pass, real citations, the Greek words checked by someone who reads Greek.