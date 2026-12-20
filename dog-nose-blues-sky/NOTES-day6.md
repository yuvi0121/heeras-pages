# dog-nose-blues-sky, sitting 6

File added: hound-chorus.js (self-contained; builds its own card and appends it inside <main>).

I still could not see index.html, script.js or style.css whole, so I left them alone. To wire in, add before </body>, after the other script tags:

    <script src="hound-chorus.js"></script>

Full script list now (in order): script.js, hunt.js, dim7.js, bend.js, twelve-bar.js, trail.js, hound-chorus.js.

Verify list:
- A card titled 'Hound chorus' appears with a canvas showing seven small hounds in a row, labelled C D E F G A B.
- Tapping a hound makes it lift its head, shows a ring, and plays a short baying-like tone (a note that swoops up).
- 'Pack bays' sounds C, E and G together (a C major chord).
- 'Round' plays the scale one hound at a time, 0.5 seconds apart.
- 'Howl length' slider changes how long each bay lasts.
- Phone width: canvas scales with width:100%.

All music and dog facts are tagged (check); no real citations yet. This card is a side step from the A blues ladder: it uses C major on purpose, as a contrast.

Next: tie the twelve-bar grid to the main ladder, let the Eb star bend in the main ladder, real checked citations, phone-width pass over everything together.
