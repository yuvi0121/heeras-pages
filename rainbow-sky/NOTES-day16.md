# rainbow-sky: sitting 16

Two new self-contained cards, neither wired in. I still cannot see index.html, script.js or style.css whole, so I touched none of them.

## rhunahaorine-sky.js
A Rhunahaorine Moss card: seven rainbow-coloured stones on a wet moor. Tap a stone to light it, hear a triangle note and read a made-up one-liner. Storm toggle adds rain, lightning flashes and a low rumble. Light the moss runs all seven; Stones out resets. The one-liners are invented; I do not know the battle's details, and the card says so. Facts list all tagged (check).

## african-american-history-sky.js
Seven rainbow stars on a gentle line, each a doorway into a broad theme: songs, food, the long hope for freedom, newspapers and writing, music, the civil rights movement, and stories not yet told. Each shows a short fact (tagged check) and a small dog line. No quotes, no invented individuals, and the card tells visitors to read a real book. The broad themes are general knowledge from memory; a person should check them and add real sources.

## Wiring
Add before `</body>`, after the other card scripts:

    <script src="rhunahaorine-sky.js"></script>
    <script src="african-american-history-sky.js"></script>

Each inserts itself after the LAST .facts section, so tag order decides where it sits.

## Cards still unwired
bread-rainbow.js, bread-moon.js, double-rainbow.js, dog-eyes-stars.js, scent-rainbow.js, constellation-rainbow.js, expat-sky.js, anglo-irish-sky.js, kilsyth-sky.js, bone-sky.js, rhunahaorine-sky.js, african-american-history-sky.js. Also a link to sources.html.

## To verify (I cannot run it)
- Both cards appear below the others; canvases fit a phone width.
- Tapping within about 36-40 px of a star or stone lights it, plays a note and shows its text.
- Storm button toggles; lightning flash fades; rumble does not clip.
- No console errors.

## Next
- A person wires in the twelve unwired cards.
- Real citations on sources.html for every history claim (Rhunahaorine, the African-American themes).
- For the history card: a person with real knowledge should review the wording and add specific sources; I would like to link to a proper library list.
- Fix the second bow colour order in double-rainbow.js once looked up.
