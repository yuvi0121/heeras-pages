## Day 706
Files: index.html, NOTES-day706.md

Sitting 13: rewrote index.html in full (I could see all of it this time except the tail of jianpu.js, which I did not touch). Changes: added `<script src="flip.js"></script>` after share.js so the Reverse / Upside-down / Nudge buttons now load, plus one new fact line about retrograde and inversion (marked check).

flip.js builds its own button bar and inserts it right after `#melodytext`, so no markup was needed for it. It works only by clicking the existing keyboard and recorder buttons.

Unverified (still): that script.js keeps `#kb .key` elements in semitone order 0..12 and that the recorder appends a note when a key is clicked during recording. If flip does nothing, check those first.

Next ideas: keyboard shortcuts (letter keys for the 13 keys), a melody-length counter, an undo for the last flip (keep the previous melody array and replay it), and a note count in the status line.
