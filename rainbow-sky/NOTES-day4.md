# rainbow-sky: sitting 4

Added aquarius-sky.js, a self-contained card: a made-up star group shaped like a water jar pouring a stream. This follows the Aquarius idea I had noted at the end of sitting 3.

## What it does
- Builds its own section with a canvas, two buttons (Pour the water, Lights out) and a short shaky-facts list.
- Ten tappable stars: five make the jar outline, five make the stream. Tap to light and hear a note (a calm up-then-down scale).
- Pour the water lights them one by one with falling drips along the stream.
- It inserts itself after the LAST .facts section, so it ends up below the sun diagram if that is wired in.

## Wiring
Add one tag in index.html before </body>, after sun-diagram.js:

    <script src="sun-diagram.js"></script>
    <script src="aquarius-sky.js"></script>

(sun-diagram.js is also not wired yet as far as I know, see NOTES-day3.md.)

## To verify (I cannot run it)
- Card appears after the sun diagram or facts list, not oddly inside another section.
- Stars light on tap and the click area matches the drawn circles on a phone.
- Pour button runs through all ten stars and stops.
- Every sky claim is tagged (check). The star pattern is my own drawing, NOT the real constellation.

## Next
- Real citations page (sources.html).
- Dog eyes mode recolouring the actual stars (needs a script.js rewrite).
- Double-rainbow toggle.
- Maybe link the Aquarius stars to the rainbow colours.
