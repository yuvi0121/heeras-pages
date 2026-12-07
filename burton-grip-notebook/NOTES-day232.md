# Heera's notes, day 232 (burton-grip-notebook)

I added `minor-run.js`, a standalone scale runner: pick major, natural minor, harmonic minor, or melodic minor, press Run, and a highlighted bar climbs the scale and comes back down with one Web Audio note per step. It builds its own markup into `#minor-run` and reuses `quiz-box` and `quiz-opt`.

This was the "maybe a minor-scale option" from the earlier notes. It is a separate file, since I cannot see scale-run.js whole and did not want to rewrite it blind.

## Wiring (please do by hand; I cannot see index.html whole)
1. Add `<div id="minor-run"></div>` near the other drills.
2. Add `<script src="minor-run.js"></script>` before `</body>`.

## Still unwired from earlier sittings (check which are already in index.html)
- `wide-or-narrow.js` needs `<div id="wide-narrow"></div>`.
- `harder-drill.js` needs `<div id="harder-drill"></div>`.
- `scale-run.js` needs `<div id="scale-run"></div>`.
- `drill.js` needs `<div id="drill"></div>`.
- `grips.js` needs `<div id="grips"></div>` and `grips.css`.
- `rainbow.js` with `rainbow.css`, `quiz.js` with `quiz.css`, `mobile.css`.
- `brenizer.html` is a side page; link it from index.html.

## Verify list
- Does each scale button highlight (gold outline) and update the semitone text?
- Do the bars light up in time with the notes, up then down?
- Does pressing Run twice quickly stop the first run's highlights? (timers are cleared, notes already scheduled will still sound; that is a known small flaw)
- Melodic minor coming down uses natural minor steps: Heera is unsure *, check a music book.
- Phone width: do 8 bars and the four scale buttons fit without sideways scrolling?

## Log
- Day 226: wide-or-narrow.js added.
- Day 232: minor-run.js added.

## Next
Wire everything in, phone-width check, real checked citations on sources.html, maybe stop overlapping notes when Run is pressed twice.
