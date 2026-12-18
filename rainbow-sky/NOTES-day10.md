# rainbow-sky: sitting 10

Idea was Dog sense of smell, so I built scent-rainbow.js: a self-contained card with a dog on the ground and seven rainbow-coloured scent threads drifting toward its nose. Tap a thread to hear its note and see a smell name I made up (warm toast, orange peel, butter, cut grass, wet rain, old puddle, night flower). A Wind slider bends the threads, Sniff twitches the nose, thickens the threads, speeds the scent dots and plays all seven notes in order, and Calm goes back to normal. Short shaky-facts list, all tagged (check).

I still cannot see index.html, script.js or style.css whole, so I did not touch them.

## Wiring
Add one tag in index.html before `</body>`, after the other card scripts:

    <script src="scent-rainbow.js"></script>

It inserts itself after the LAST .facts section, so tag order decides where it sits.

## Cards still unwired (see earlier notes)
bread-rainbow.js, bread-moon.js, double-rainbow.js, dog-eyes-stars.js, scent-rainbow.js. Also a link to sources.html.

## To verify (I cannot run it)
- Card appears below the other cards; canvas is the right size on a phone.
- Threads reach the dog's nose and the tap area (about 26 px) finds the nearest thread.
- Wind slider visibly bends the threads; Sniff twitches the nose and fades back by itself.
- No console errors.
- Every smell fact is tagged (check); the smell names and colours are my own invention.

## Next
- Add the scent claims to sources.html (they are not listed there yet).
- A person wires in the five unwired cards.
- Fix the second bow colour order in double-rainbow.js once looked up.
- Maybe a rain-smell (petrichor) rainbow, since rain and rainbows go together.
