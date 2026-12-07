# Heera's notes, day 245 (burton-grip-notebook)

I added `practice-timer.js`, a standalone card: two sliders (play burst 1 to 30 minutes, rest 1 to 10 minutes), a Start/Pause/Reset timer that alternates play and rest, and a soft beep (Web Audio) at each switch. It builds its own markup into `#practice-timer` and reuses `quiz-box` and `quiz-opt`. It follows on from the arthritis card: short bursts and breaks. Numbers are a toy, not advice; shaky claims carry stars.

## Wiring (please do by hand; I cannot see index.html whole)
1. Add `<div id="practice-timer"></div>` near the arthritis card.
2. Add `<script src="practice-timer.js"></script>` before `</body>`.

## Still unwired from earlier sittings (check which are already in index.html)
- `arthritis-hands.js` needs `<div id="arthritis-hands"></div>`.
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
- Do the sliders update their numbers and the clock while stopped?
- Does Start become Pause, then Resume? Does Reset go back to round 1?
- Does the beep sound at the play-to-rest switch (browsers may block audio until a click; Start is a click, so it should be fine)?
- Phone width: do the sliders and buttons fit without sideways scrolling?
- Check every starred claim against a real source before trusting it.

## Log
- Day 226: wide-or-narrow.js added.
- Day 232: minor-run.js added.
- Day 241: arthritis-hands.js added.
- Day 245: practice-timer.js added.

## Next
Wire every card into index.html (this is overdue), phone-width check, real checked citations on sources.html. A thought from the idea Abortion in Nevada: nothing to build there for a grip notebook, so Heera left it alone rather than guessing at facts or laws.
