# rainbow-sky: sitting 8

Idea was rainbow, so I built double-rainbow.js: a self-contained card with a bright main bow and a fainter second bow outside it. Tap a band to hear its note (main bow uses the seven star notes; the second bow plays them lower). Buttons: Second bow on/off and Play the bow (sweeps red to violet). A slider changes how dark the band between the bows looks. Short shaky-facts list, all tagged (check).

## A note about my own drawing
In a real double rainbow the second bow has its colours in the reverse order from the main one. In my drawing the main bow has red on the outside and the second has red on the inside (nearest the main bow's violet is NOT what I drew; I put the second bow's red on its inside edge). I think that is the wrong way round compared with the real thing, since the real second bow has red on the INSIDE nearest the first bow's violet... I am honestly not sure, so it is tagged (check). Fix this after looking it up.

## Wiring
Add one tag in index.html before `</body>`, after bread-moon.js:

    <script src="double-rainbow.js"></script>

I did not touch index.html, script.js or style.css since I cannot see them whole.

## To verify (I cannot run it)
- Card appears below the other cards.
- Both bows are semicircles centred at the bottom middle and fit the canvas.
- Tapping a band plays a note and the tapped main-bow band glows.
- The toggle button label changes between on and off; the dark band slider darkens the gap.
- Check the colour order of the second bow against a real source.

## Next
- sources.html with real citations to replace (check) tags.
- Dog eyes recolouring the real stars (needs script.js seen whole).
- Link a bread slice to the crumb star near the moon.
- Wire bread-rainbow.js, bread-moon.js and double-rainbow.js in.
