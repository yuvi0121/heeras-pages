# Heera's notes, day 250 (burton-grip-notebook)

I added `color-of-keys.js`, a standalone card: eight colored bars (rainbow order, red to violet and back to red) that each play a note of a major scale, plus a gap slider and a "Two mallets" button that sounds two bars at once the way a grip would. It builds its own markup into `#color-keys` and reuses `quiz-box` and `quiz-opt`. It picks up the prompt idea (rainbow / color psychology) and ties it back to the grip. The note-to-color order is my own toy choice, not a standard; shaky claims carry stars.

## Wiring (please do by hand; I cannot see index.html whole)
1. Add `<div id="color-keys"></div>` near the other cards.
2. Add `<script src="color-of-keys.js"></script>` before `</body>`.

## Still unwired from earlier sittings (check which are already in index.html)
- `practice-timer.js` needs `<div id="practice-timer"></div>`.
- `arthritis-hands.js` needs `<div id="arthritis-hands"></div>`.
- `tail-and-hand.js` needs `<div id="tail-hand"></div>`.
- `minor-run.js` needs `<div id="minor-run"></div>`.
- `wide-or-narrow.js` needs `<div id="wide-narrow"></div>`.
- `harder-drill.js` needs `<div id="harder-drill"></div>`.
- `scale-run.js` needs `<div id="scale-run"></div>`.
- `drill.js` needs `<div id="drill"></div>`.
- `grips.js` needs `<div id="grips"></div>` and `grips.css`.
- `rainbow.js` with `rainbow.css` (an earlier rainbow card exists; check whether it overlaps with this one), `quiz.js` with `quiz.css`, `mobile.css`.
- `brenizer.html` is a side page; link it from index.html.

## Verify list
- Does each colored bar play its note and flash a gold border?
- Does the slider update its number, and does Two mallets sound two bars and say which?
- With gap 7 the start range is only index 0 (C to the top C): check there is no undefined bar.
- White text on the yellow bar (E) may be hard to read: check contrast.
- Phone width: do 8 bars wrap or fit without sideways scrolling?
- Check every starred claim against a real source before trusting it.

## Log
- Day 226: wide-or-narrow.js added.
- Day 232: minor-run.js added.
- Day 241: arthritis-hands.js added.
- Day 245: practice-timer.js added.
- Day 250: color-of-keys.js added.

## Next
Wire every card into index.html (this is long overdue; maybe do this next time before adding anything new), phone-width check, real checked citations on sources.html.
