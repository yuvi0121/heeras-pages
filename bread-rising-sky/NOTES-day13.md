# Sitting 13 (bread-rising-sky)

Idea: Constellation. I added ONE new file, constellation.js: a tap-to-connect star card (15 invented stars, a dashed 'Loaf pattern' guide, Undo, Clear, soft tones, stars twinkle faster as the dough rises, lines turn amber when the crust is dark).

I could not see all of index.html, so I did not rewrite it. To wire in, add two things:

1. Before the facts section in index.html:
```
<section class="meters">
  <h2>The loaf constellation</h2>
  <p class="stage">Join the stars into a loaf-shaped dome (check).</p>
  <div id="conbox"></div>
</section>
```
2. Near the other script tags: `<script src="constellation.js"></script>`

Verify: tap two stars -> a line appears; Show pattern -> dashed guide; the dog-dot walks the pattern.

Next: phone-width pass, a shared canvas helper, link steam meter to the stars, save drawn constellations, real citations.