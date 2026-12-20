# dog-nose-blues-sky, sitting 8

File added: forage.js (self-contained; builds its own card and appends it inside <main>).

I still cannot see index.html, script.js or style.css whole, so I left them alone. To wire in, add before </body>, after the other script tags:

    <script src="forage.js"></script>

Full script list now (in order): script.js, hunt.js, dim7.js, bend.js, twelve-bar.js, trail.js, hound-chorus.js, steam-loco.js, forage.js.

Verify list:
- A card titled 'Forage the meadow' appears with a canvas showing six dirt patches labelled A, C, D, Eb, E, G.
- Tapping a patch makes a small dog nose bob over it and plays a sniff sound.
- A patch with a treat shows a gold star and sings its note; an empty one shows a faint X and a low soft note.
- Basket count in the corner grows; 'Play my basket' sings the found notes in order.
- 'New meadow' re-rolls which patches hide treats (at least one always does).
- Phone width: canvas scales with width:100%.

All facts tagged (check); the mushroom warning is deliberate. No real citations yet.

Next: let found treats feed the main ladder (a found note lights its star), sync chuffs to the twelve-bar grid, real citations, phone-width pass over everything.