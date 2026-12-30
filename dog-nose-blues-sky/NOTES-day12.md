# dog-nose-blues-sky, sitting 12

File added: chuff-count.js (self-contained; builds its own card and canvas and appends it inside <main>).

I still cannot see index.html, script.js or style.css whole, so I touched none of them. To wire in, add before </body>, after the other script tags:

    <script src="chuff-count.js"></script>

Full script list now (in order): script.js, hunt.js, dim7.js, bend.js, twelve-bar.js, trail.js, hound-chorus.js, steam-loco.js, forage.js, forage-journal.js, bacterivore.js, police-sniff.js, chuff-count.js.

Verify list:
- A card titled 'Count the chuffs' appears with 48 pads in three rows of sixteen, grouped in fours, each bar labelled with its number and chord (I, IV, V).
- A starting pattern has a chuff on beat 1 of every bar (gold pad with a dark dot).
- Tapping a pad toggles its chuff and plays a short square-wave blip from the blues ladder.
- Play steps through all 48 beats at the tempo slider's speed, with a green outline that follows the beat, a low sine root note on each bar's first beat, and a status line naming bar and beat.
- Play stops itself after one round; Stop works mid-way; Clear chuffs empties the grid.
- Phone width: canvas scales with width:100%.

All facts tagged (check): dogs sniff in rapid short breaths; the twelve-bar form and chord roots A, D, E. The note-per-chuff mapping is my own.

Next: link forage finds to the journal, real citations, a phone-width pass over everything together.
