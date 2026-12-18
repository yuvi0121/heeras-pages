# rainbow-sky: sitting 11

Idea was Constellation, so I built constellation-rainbow.js: a self-contained card with seven rainbow-coloured stars at fixed spots on a dark sky. Tap them in any order to join them with a gradient thread, and each tap plays a note. Buttons: Name it (gives a made-up name from a short list, chosen from your tap order), Play it (plays your path back), Undo, Clear. Short shaky-facts list, all tagged (check).

I still cannot see index.html, script.js or style.css whole, so I did not touch them.

## Wiring
Add one tag in index.html before `</body>`, after the other card scripts:

    <script src="constellation-rainbow.js"></script>

It inserts itself after the LAST .facts section, so tag order decides where it sits.

## Cards still unwired (see earlier notes)
bread-rainbow.js, bread-moon.js, double-rainbow.js, dog-eyes-stars.js, scent-rainbow.js, constellation-rainbow.js. Also a link to sources.html.

## To verify (I cannot run it)
- Card appears below the other cards; canvas fits a phone width.
- Tapping a star (about 26 px) lights it, plays a note and numbers it in tap order.
- Thread draws a colour gradient between consecutive stars.
- Name it works with 2 or more stars; Undo and Clear behave.
- Constellation names are my own invention. The real constellation facts are all tagged (check).

## Next
- A person wires in the six unwired cards.
- Add the constellation claims to sources.html with real citations.
- Maybe let a drawn constellation be saved to the main sky.
- Fix the second bow colour order in double-rainbow.js once looked up.
