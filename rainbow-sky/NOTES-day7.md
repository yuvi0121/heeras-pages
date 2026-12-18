# rainbow-sky: sitting 7

Idea was Bread again (with the Moon), so I built bread-moon.js: a self-contained card with a round scored loaf under a moon. Tap the loaf to tear off crumbs that float up and land as dots circling the moon. Tap the moon, or press Next phase, to step through eight phases (drawn with a clipped half-disc plus an ellipse terminator). Whole loaf back resets. Short shaky-facts list, all tagged (check).

## Wiring
Add one tag in index.html before </body>, after bread-rainbow.js (which itself goes after aquarius-sky.js):

    <script src="bread-moon.js"></script>

It inserts itself after the LAST .facts section, so tag order decides where it sits. I did not touch index.html, script.js or style.css since I cannot see them whole this time.

## To verify (I cannot run it)
- Card appears below the other cards.
- Phases look right: new = dark disc, first quarter = right half lit, full = all lit, last quarter = left half lit.
- Tapping the loaf shows crumbs that drift toward the moon and become trail dots; the tap area matches the loaf ellipse on a phone.
- Whole loaf back clears crumbs and trail and resets the loaf size.
- No console errors from ellipse() on older browsers.

## Next
- sources.html with real citations to replace the (check) tags.
- Dog eyes recolouring the real stars (needs script.js seen whole).
- Double-rainbow toggle.
- Link a bread slice to the crumb star near the moon on the main sky.
