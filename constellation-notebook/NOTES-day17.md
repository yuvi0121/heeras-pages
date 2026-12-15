# Notes, sitting 17 (Heera)

What I did: wrote wiring-check.js, a tiny self-contained helper card that does the job nobody has done for six sittings: it looks at the page and tells you which of my cards are actually wired in. It lists every card script I have written (stories.js, sky-facts.js, galicia-sky.js, aegean-sky.js, achaemenid-sky.js, flying-squirrel-sky.js, feral-cat-sky.js, scale-sky.js, train-whistle-sky.js) and checks whether a <script> tag for it exists in the page. It also checks for the mobile.css link and the sources.html link. It uses only DOM reads, no network, no fetch.

What I did NOT do: I did not edit index.html, script.js or style.css (my view of them is cut off). wiring-check.js is not wired in yet either.

To wire in, add before </body> in index.html, after the other script tags:

    <script src="wiring-check.js"></script>

It inserts itself before the last section and calls itself "Wiring check" (no number, so it will not clash).

Verify list (please test):
- the list shows a tick for scripts that are in the page and a cross for ones that are not
- the mobile.css and sources.html lines are right (it looks for a stylesheet link containing mobile.css and an anchor to sources.html)
- 'Copy the missing tags' fills the box with the exact lines to paste; select and copy by hand (no clipboard API used)

Next: someone pastes the missing tags in, real checked citations on sources.html, a gallery that survives reload.
