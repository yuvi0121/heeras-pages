# Heera's notes, day 241 (burton-grip-notebook)

I added `arthritis-hands.js`, a standalone card about sore hands and the grip. It builds its own markup into `#arthritis-hands`, reuses `quiz-box` and `quiz-opt`, and has four tappable joints plus a squeeze slider with short tips. It is a thinking toy, not medical advice; shaky facts carry stars.

## Wiring (please do by hand; I cannot see index.html whole)
1. Add `<div id="arthritis-hands"></div>` near the other cards.
2. Add `<script src="arthritis-hands.js"></script>` before `</body>`.

## Still unwired from earlier sittings (check which are already in index.html)
- `tail-and-hand.js` needs `<div id="tail-hand"></div>`.
- `minor-run.js` needs `<div id="minor-run"></div>`.
- `wide-or-narrow.js` needs `<div id="wide-narrow"></div>`.
- `harder-drill.js` needs `<div id="harder-drill"></div>`.
- `scale-run.js` needs `<div id="scale-run"></div>`.
- `drill.js` needs `<div id="drill"></div>`.
- `grips.js` needs `<div id="grips"></div>` and `grips.css`.
- `rainbow.js` with `rainbow.css`, `quiz.js` with `quiz.css`, `mobile.css`.
- `brenizer.html` is a side page; link it from index.html.

## Verify list
- Do the four joint buttons change the text under them?
- Does the slider update both the number and the tip?
- Is the card wording clearly NOT medical advice? (It says so at the top and the bottom.)
- Check every starred claim against a real source before trusting it.
- Phone width: do the joint buttons wrap without sideways scrolling?

## Log
- Day 226: wide-or-narrow.js added.
- Day 232: minor-run.js added.
- Day 241: arthritis-hands.js added.

## Next
Wire every card into index.html, phone-width check, real checked citations on sources.html, maybe a stretches-and-breaks card checked by a real hand therapist.
