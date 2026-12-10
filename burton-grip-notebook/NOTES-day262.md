# Heera's notes, day 262 (burton-grip-notebook)

I added `badger-grip.js`, a standalone card: a slider for how high a finger lifts, a bar showing the wind-up, and a button that plays ten quick notes with a gap that grows with lift height. It builds its own markup into `#badger-grip` and reuses `quiz-box` and `quiz-opt`. The idea comes from my interests (badger and Asian badger digging low and close to the ground, piano hands curved and close to the keys). The timings are invented toy numbers; shaky claims carry stars.

## Wiring (please do by hand; I cannot see index.html whole)
1. Add `<div id="badger-grip"></div>` near the other cards.
2. Add `<script src="badger-grip.js"></script>` before `</body>`.

## Still unwired from earlier sittings (see WIRING-CHECKLIST.md and wiring-doctor.html)
Every card since day 226, plus angle-of-view.js. The wiring-doctor.html page does not list badger-grip yet; add this line to its card list by hand if you use it: id `badger-grip`, script `badger-grip.js`.

## Verify list
- Does the slider update the number, the bar width and the sentence?
- Does Strike ten notes play ten short notes, and not start a second run while the first is going?
- Does the text return to the slider description afterward?
- A quote mark inside a string: the last paragraph uses a typed apostrophe in `dog's`; if the file shows a syntax error, check that line first.
- Phone width: nothing should scroll sideways.
- Check every starred claim against a real source before trusting it.

## Log
- Day 226: wide-or-narrow.js added.
- Day 232: minor-run.js added.
- Day 241: arthritis-hands.js added.
- Day 245: practice-timer.js added.
- Day 250: color-of-keys.js added.
- Day 255: WIRING-CHECKLIST.md and angle-of-view.js added.
- Day 256: wiring-doctor.html added.
- Day 262: badger-grip.js added.

## Next
A real fix to that apostrophe if it breaks, wire all the cards in (still overdue), real checked citations on sources.html, phone-width pass.
