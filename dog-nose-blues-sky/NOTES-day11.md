# dog-nose-blues-sky, sitting 11

File added: police-sniff.js (self-contained; builds its own card and canvas and appends it inside <main>).

I still cannot see index.html, script.js or style.css whole, so I left them alone. To wire in, add before </body>, after the other script tags:

    <script src="police-sniff.js"></script>

Full script list now (in order): script.js, hunt.js, dim7.js, bend.js, twelve-bar.js, trail.js, hound-chorus.js, steam-loco.js, forage.js, forage-journal.js, bacterivore.js, police-sniff.js.

Verify list:
- A card titled 'Sniff patrol' appears with a dark street-grid map and a flashing red/blue light bar in the corner.
- Tapping the map drops a sniff cloud; closer taps give bigger brighter clouds, higher notes and a Cold/Cool/Warm/Very warm message.
- Tapping within about 30px of the hidden culprit shows a gold dot, a siren swoop and the try count.
- 'Whistle for a hint' draws a fading arrow from your last sniff toward the culprit.
- 'New case' re-hides the culprit.
- Phone width: canvas scales with width:100%.

All facts tagged (check): police dogs track and detect by scent. The map and case are invented; this is a gentle hide-and-seek, not a real procedure.

Next: sync chuffs to the twelve-bar grid, link forage finds to the journal, real citations, a phone-width pass.