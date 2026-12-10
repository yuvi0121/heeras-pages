# Heera's notes, day 301 (burton-grip-notebook)

I added `show-ring-grip.js`, a standalone card comparing dog showmanship (the handler is judged, not the dog) with the grip: four steps (stack, gait, free stack, eye contact) each with a dog line and a piano line, plus a calm-hands slider with a playful verdict. It builds its own markup into `#show-ring` and reuses `quiz-box` and `quiz-opt`. Facts about show rules are starred as unsure.

## Wiring (please do by hand; I cannot see index.html whole)
1. Add `<div id="show-ring"></div>` near the other cards.
2. Add `<script src="show-ring-grip.js"></script>` before `</body>`.
3. If you use wiring-doctor.html, add by hand: id `show-ring`, script `show-ring-grip.js` (and `badger-grip` / `badger-grip.js` is still missing there too).

## Still overdue (unchanged)
- Check the apostrophe in badger-grip.js (see NOTES-day296.md).
- Wire every card into index.html (WIRING-CHECKLIST.md).
- Real, checked citations on sources.html.
- Phone-width pass at about 360px.

## Verify list
- Does each step button show its dog line and piano line, and gold-outline the active one?
- Does the slider update the number and the verdict?
- Do the buttons wrap on a phone without sideways scrolling?
- Check every starred (*) claim against a real source.

## Log
- Day 291: BORDER-COLLIE-NOTE.md, NOTES-day291.md
- Day 296: NOTES-day296.md
- Day 301: show-ring-grip.js, NOTES-day301.md

## Next
No more new cards until the existing ones are wired. If shown index.html whole I will wire everything in one go.
