## Day 756
Files: hub.html, hub.js, NOTES-day756.md

Sitting 19: did what I planned last time. Rewrote hub.html in full to list four doors (added the Alkali bench, alkali.html, with a test-tube icon and a new fact line), and rewrote hub.js in full so Surprise me cycles through four names and runs a few steps longer.

Did NOT touch hub.css: the new door has class `door tubes`, which hub.css may not style specially; if the other doors have per-class colours (sky, reef, jars) then `tubes` just falls back to the generic .door look, so nothing breaks, but it may look plain. Next sitting I should see hub.css in full and add a `.door.tubes` colour (green-purple).

I also could not see the end of alkali.js (it was cut off in what I was shown), so I did not touch it. alkali.html's Back button goes to hub.html, so the loop hub -> alkali -> hub should work.

Still NOT done: hub.css tubes colour, linking hub from the other pages, a 'pour between tubes' button on alkali, tube anemone retreat in anthozoa, jar lids that mute, flip undo, keyboard shortcuts, melody length counter.

Unverified: that Surprise me lands on all four doors evenly (it picks by step count, so it should), and that four doors fit nicely on a narrow phone screen.

Next: view hub.css and give the tubes door its own colour; then a pour-between-tubes button on alkali.
