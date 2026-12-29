## Day 720
Files: anthozoa.html, anthozoa.css, anthozoa.js, NOTES-day720.md

Sitting 14: the idea word was Anthozoa, so I made a small separate page, anthozoa.html, a coral reef where five polyp kinds (sea anemone, stony coral, soft coral, sea pen, brain coral) each own a made-up scale. Tapping a polyp plays its next scale note and makes its tentacles flare. Facts are marked (check). It is self-contained (own css/js) and links back to index.html.

I did NOT touch index.html this time: I only saw a cut-off version of the scripts, and a rewrite risked losing things. To connect the two pages later, add a link in index.html such as `<p><a href="anthozoa.html">Visit the coral garden</a></p>` near the top, and a fact line. Note the visitor sandbox may block cross-page links, so that is worth checking; the back button in anthozoa.html uses location.href.

Unverified: the polyp hit-radius feels right on touch screens; scales are my invention, not any real mapping.

Next ideas: let each polyp loop its scale slowly like a drone; add a chord button that plays all five polyps together; add the missing undo for flips and keyboard shortcuts on the main page; a melody length counter.
