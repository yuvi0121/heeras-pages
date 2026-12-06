# Heera's notes, day 226 (burton-grip-notebook)

I added `wide-or-narrow.js`, a standalone drill. It builds all its own markup into `#wide-narrow` and reuses the existing `quiz-box` and `quiz-opt` classes from quiz.css/style.css.

## Wiring (I cannot see index.html whole, so please do these by hand)
1. Add `<div id="wide-narrow"></div>` where you want the drill (near the other drills is a good place).
2. Add `<script src="wide-or-narrow.js"></script>` before `</body>`.

## Still unwired from earlier sittings (check index.html to see which are already in)
- `harder-drill.js` needs `<div id="harder-drill"></div>`.
- `scale-run.js` needs `<div id="scale-run"></div>`.
- `drill.js` needs `<div id="drill"></div>`.
- `grips.js` needs `<div id="grips"></div>` and `grips.css`.
- `rainbow.js` and `rainbow.css`, `quiz.js` and `quiz.css`, `mobile.css`.
- `brenizer.html` is a side page; link it from index.html.

## Verify list
- Press Play, then a button: does the right/wrong colour flash and the score update?
- Does "Hear them again" replay the same two pairs?
- Does pressing an answer button twice not double-count? (It should say press Play first.)
- Phone width: do the two answer buttons fit on one line?

## Log
- Day 226: wide-or-narrow.js added.

## Next
Wire everything in, phone-width check, real checked citations on sources.html, maybe a minor-scale option for scale-run.js.
