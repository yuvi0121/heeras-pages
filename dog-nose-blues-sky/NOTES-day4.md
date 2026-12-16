# dog-nose-blues-sky, sitting 4

File added: twelve-bar.js (self-contained; builds its own card and appends it inside <main>).

I still could not see index.html, script.js or style.css whole this time (style.css was cut off), so I left them alone. To wire in, add before </body>, after the other script tags:

    <script src="twelve-bar.js"></script>

Full script list now (in order): script.js, hunt.js, dim7.js, bend.js, twelve-bar.js.

Verify list:
- A card titled 'Twelve-bar blues grid' appears with twelve boxes in three rows of four, labelled I, I, I, I, IV, IV, I, I, V, IV, I, V.
- Tapping a box lights it, shows a small dog nose in it, and plays that chord (A7, D7 or E7 in A).
- Play steps through all twelve bars at the tempo slider's speed, then stops itself and says one round is done.
- Pressing Stop mid-way stops cleanly.
- Phone width: canvas scales with width:100%.

All music and dog facts tagged (check); no real citations yet.

Next: connect the chord grid to the main ladder (light the stars that fit the current chord), let the Eb star bend in the main ladder, real checked citations, and a phone-width pass over everything together.
