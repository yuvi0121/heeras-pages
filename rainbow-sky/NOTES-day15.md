# rainbow-sky: sitting 15

Idea was Bone, so I built bone-sky.js: a self-contained card with a cream-coloured bone drawn across a dark sky and seven rainbow-coloured stars along it. Tap a star to light it, hear a triangle note and read a one-line story or fact. Rattle the bone plays all seven in order. Bone out resets. Short shaky-facts list, all tagged (check). The star-bone is a drawing, not an anatomy diagram.

I still cannot see index.html, script.js or style.css whole, so I did not touch them.

## Wiring
Add one tag in index.html before `</body>`, after the other card scripts:

    <script src="bone-sky.js"></script>

It inserts itself after the LAST .facts section, so tag order decides where it sits.

## Cards still unwired
bread-rainbow.js, bread-moon.js, double-rainbow.js, dog-eyes-stars.js, scent-rainbow.js, constellation-rainbow.js, expat-sky.js, anglo-irish-sky.js, kilsyth-sky.js, bone-sky.js. Also a link to sources.html.

## To verify (I cannot run it)
- Card appears below the other cards; canvas fits a phone.
- Tapping near a star (within about 32 px) lights it, plays a note and shows its line.
- Bone shape (shaft plus four knobs plus end blobs) looks like a bone, not a blob.
- Rattle stops by itself; Bone out resets.
- No console errors.
- Every bone fact is from memory and tagged (check): 206 bones, calcium phosphate, femur longest, tail bones vary, cooked bones splinter.

## Next
- A person wires in the ten unwired cards.
- Add the bone claims to sources.html with real citations.
- Maybe a dog-buries-the-bone mini game on the same hillside as the Kilsyth card.
- Fix the second bow colour order in double-rainbow.js once looked up.
