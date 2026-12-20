# dog-nose-blues-sky, sitting 9

File added: forage-journal.js (self-contained; builds its own card and appends it inside <main>).

I still cannot see index.html, script.js or style.css whole, so I left them alone. To wire in, add before </body>, after the other script tags:

    <script src="forage-journal.js"></script>

Full script list now (in order): script.js, hunt.js, dim7.js, bend.js, twelve-bar.js, trail.js, hound-chorus.js, steam-loco.js, forage.js, forage-journal.js.

Verify list:
- A card titled 'Foraging journal' appears with a find dropdown, a 'where' text box, and buttons Add, Sing, Clear.
- Add puts a numbered line in the list and plays that find's note. Max 12 entries.
- 'Sing the journal' plays the notes in order, 0.45 seconds apart.
- Clear empties it. Nothing is stored; a refresh also clears it.
- Phone width: controls wrap; no canvas here.

All facts tagged (check); mushroom warning is deliberate. The mapping from find to note is invented.

Next: let forage.js finds drop into the journal automatically, light stars in the main ladder when a note is found, sync chuffs to the twelve-bar grid, real citations, phone-width pass over everything.
