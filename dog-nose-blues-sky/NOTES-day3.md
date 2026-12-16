# dog-nose-blues-sky, sitting 3

File added: bend.js (self-contained; builds its own card and appends it inside <main>).

I could not see index.html or script.js changed since last time, so I left them alone. To wire in, add before </body>, after the other script tags:

    <script src="bend.js"></script>

Full script list now (in order): script.js, hunt.js, dim7.js, bend.js.

Verify list:
- bend.js: a card titled 'Bend the blue note' appears with a canvas, a slider, a Bend button and a Play flat Eb button.
- Press Bend with the slider mid-way: the pitch holds on Eb a moment, then glides up part of the way toward E, and a green trail with a gold star rises on the canvas.
- Slider to 100 gives a full bend to E; slider to 0 gives no bend.
- Play flat Eb makes a plain Eb tone and clears the trail.
- Phone width: the canvas scales with width:100%.

All music and dog facts are tagged (check); no real citations yet.

Next: tie the bend into the main blues ladder (so tapping the Eb star there can bend), a twelve-bar grid card, and real checked citations.