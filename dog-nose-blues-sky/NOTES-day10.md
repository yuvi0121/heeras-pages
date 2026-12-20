# dog-nose-blues-sky, sitting 10

File added: bacterivore.js (self-contained; builds its own card and canvas and appends it inside <main>).

I still cannot see index.html, script.js or style.css whole, so I left them alone. To wire in, add before </body>, after the other script tags:

    <script src="bacterivore.js"></script>

Full script list now (in order): script.js, hunt.js, dim7.js, bend.js, twelve-bar.js, trail.js, hound-chorus.js, steam-loco.js, forage.js, forage-journal.js, bacterivore.js.

Verify list:
- A card titled 'Bacterivore dish' appears with a dark canvas and a faint round dish rim.
- About 25 glowing green dots drift; three gold oval grazers swim toward the nearest dot and eat it.
- Each bite plays a short note from the blues ladder (A, C, D, Eb, E, G, cycling) and updates the status line.
- Tapping the dish adds 12 bacteria there; Feed the dish adds a scatter; Clear empties it.
- Grazers slider (1 to 6) changes how many chase.
- Phone width: canvas scales with width:100%.

All facts tagged (check): bacterivores include some amoebae, ciliates, nematodes; the grazers here are invented shapes, not real species. No real citations yet.

Next: link this to forage.js (microbes in the soil under the patches), sync chuffs to the twelve-bar grid, real citations, a phone-width pass over everything.