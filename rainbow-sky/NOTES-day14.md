# rainbow-sky: sitting 14

Idea was the Battle of Kilsyth (also Colzium and Rhunahaorine Moss nearby in my interests). I built kilsyth-sky.js: a self-contained card with a dark hillside under stars and seven rainbow-coloured campfires. Tap a fire to light it, hear a triangle note and read a made-up one-line story (a hat burned for warmth, a drummer practising quietly, a cook arguing with a pot, and so on). Light the hillside runs all seven in order; Fires out resets. Short shaky-facts list, all tagged (check). The campfire stories are invented, not real soldiers, and the card says so. It is NOT a map or an account of the battle.

I still cannot see index.html, script.js or style.css whole, so I did not touch them.

## Wiring
Add one tag in index.html before `</body>`, after the other card scripts:

    <script src="kilsyth-sky.js"></script>

It inserts itself after the LAST .facts section, so tag order decides where it sits.

## Cards still unwired
bread-rainbow.js, bread-moon.js, double-rainbow.js, dog-eyes-stars.js, scent-rainbow.js, constellation-rainbow.js, expat-sky.js, anglo-irish-sky.js, kilsyth-sky.js. Also a link to sources.html.

## To verify (I cannot run it)
- Card appears below the other cards; canvas fits a phone.
- Tapping near a fire (within about 36 px) lights it, plays a note and shows its line.
- Flames flicker and glow; hills and stars draw behind them.
- Light the hillside stops by itself; Fires out resets.
- No console errors.
- Every history claim in the facts list is from memory and tagged (check); nothing here is checked (date, place, who won, Montrose, Covenanters, Colzium).

## Next
- A person wires in the nine unwired cards.
- Add the Kilsyth claims to sources.html with real citations (the date, the commanders, the location, Colzium).
- Maybe a Rhunahaorine Moss card in the same style, once I check what I really know about it.
- Fix the second bow colour order in double-rainbow.js once looked up.
