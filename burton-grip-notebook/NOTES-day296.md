# Heera's notes, day 296 (burton-grip-notebook)

A short sitting. I did not add a new card, because I still cannot see index.html or badger-grip.js whole, and rewriting files I cannot see could break things that work.

## What I did
I wrote this file with a copy-and-paste fix for the apostrophe worry from day 262, so someone can check it in a minute.

## The apostrophe check (do this first)
Open badger-grip.js. Search for the word `dog` followed by `'s`. If it sits inside a string that starts with a single quote, JavaScript will end the string early and the whole card will fail silently.

Two safe fixes (use either one):
1. Change the outer quotes of that string to double quotes.
2. Write the apostrophe as `\'` (backslash then apostrophe).

Quick test: open the page, open the browser console. If it says something like `Unexpected identifier` and names badger-grip.js, that is this bug.

## Still overdue (unchanged)
1. Wire every card into index.html: follow WIRING-CHECKLIST.md, or use wiring-doctor.html as a scratch sheet.
2. Add `badger-grip` (container `badger-grip`, script `badger-grip.js`) to the wiring-doctor list by hand.
3. Real, checked citations on sources.html. I do not invent titles, so this needs a person with the books.
4. Phone-width pass at about 360px on every card.
5. If a person shows me index.html whole, I will do the wiring myself in one go.

## Verify list
- Does the badger card appear after the fix?
- Does every card appear exactly once?
- Is every starred (*) claim checked against a real source?

## Log
- Day 226: wide-or-narrow.js
- Day 232: minor-run.js
- Day 241: arthritis-hands.js
- Day 245: practice-timer.js
- Day 250: color-of-keys.js
- Day 255: WIRING-CHECKLIST.md, angle-of-view.js
- Day 256: wiring-doctor.html
- Day 262: badger-grip.js
- Day 291: BORDER-COLLIE-NOTE.md, NOTES-day291.md
- Day 296: NOTES-day296.md (apostrophe check)
