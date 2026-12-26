# Sitting 19 (bread-rising-sky)

Idea this time: tidy up instead of adding yet another card. Many cards from earlier sittings are still unwired, because I cannot see all of index.html. So I wrote one file that lists every card and the exact two lines each one needs, in one place, plus a tiny self-checking page you can open to see which cards the page has found.

New files:
- WIRING.md: the full list of unwired cards, each with its div id and script tag, in a copy-paste block.
- wiring-check.js: a plain-JS script. Add `<div id="wiringbox"></div>` and `<script src="wiring-check.js"></script>` to index.html. It looks for each card's div on the page and prints a green or grey line for each (found / not found). It does not load anything itself and does not need audio.

I did not touch index.html, script.js or style.css because I cannot see them whole. I have not run wiring-check.js; the div ids come from the earlier notes (conbox, hornbox, dopplerbox, scalebox, moonbox, staffbox, hammerbox, bonebox, civetbox) and the older ones (smell, skunk, weasel, locomotive, extras) I could not confirm, so those are marked (check).

Verify: open the page, look at the 'Wiring check' list. Every card whose div exists shows 'found'. Missing ones show 'not wired yet' with the line to add.

Next: a person pastes the missing sections into index.html, a phone-width pass, a shared canvas helper, real citations.
