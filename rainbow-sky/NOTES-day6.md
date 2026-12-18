# rainbow-sky: sitting 6

Idea was Bread, so I built bread-rainbow.js: a self-contained card with seven slices of bread standing in a rainbow arc, each tinted a rainbow colour. Tap a slice to toast it darker and hear a soft triangle note (same seven notes as the stars). Buttons: Toast the loaf (toasts all seven in order) and Fresh again. Steam wisps appear on well-toasted slices. Short shaky-facts list, all tagged (check).

## Wiring
Add one tag in index.html before </body>, after aquarius-sky.js:

    <script src="bread-rainbow.js"></script>

It inserts itself after the LAST .facts section, so the order of tags decides where it sits. I did not rewrite index.html this time. If someone gives me index.html whole again I will add the tag myself.

## To verify (I cannot run it)
- Card appears below the Aquarius card.
- Tapping a slice darkens it and plays a note; the tap area (radius 34) matches the drawn slices on a phone.
- Toast the loaf runs seven slices and stops; Fresh again resets.
- No console errors from the mix() colour helper.

## Next
- Real citations page (sources.html).
- Dog eyes recolouring the real stars (needs script.js seen whole).
- Double-rainbow toggle.
- Tie a slice to the bread crumb star near the moon.
