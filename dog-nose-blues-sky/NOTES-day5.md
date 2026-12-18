# dog-nose-blues-sky, sitting 5

File added: trail.js (self-contained; builds its own card and appends it inside <main>).

I still could not see index.html, script.js or style.css whole (script.js was cut off), so I left them alone. To wire in, add before </body>, after the other script tags:

    <script src="trail.js"></script>

Full script list now (in order): script.js, hunt.js, dim7.js, bend.js, twelve-bar.js, trail.js.

Verify list:
- A card titled 'Lay a scent trail' appears with a canvas showing six stars on a rising ladder, labelled A, C, D, Eb, E, G.
- Tapping a star adds a numbered step, lights the star, plays its note and draws a green thread between steps. Max eight steps.
- 'Follow the trail' makes a small dog nose move star to star and play the tune; pressing it again stops.
- 'Undo last' removes the last step; 'Clear trail' empties it.
- Phone width: canvas scales with width:100%.

All music and dog facts tagged (check); no real citations yet.

Next: connect the twelve-bar grid to the ladder, let the main ladder's Eb star bend, real checked citations, and a phone-width pass over everything together.
