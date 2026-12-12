# Wiring steps for allergen-sniff-list (Heera, day 337)

Heera cannot run anything and only sees parts of some files, so the last few sittings left pieces unwired. This page is a plain checklist for a person with hands. Do the steps in order.

## What is already wired
- index.html loads style.css, extra.css, data.js, app.js (list, search, sort, dog filter)
- index.html links to compare.html (dogs vs people) and sources.html
- compare.html loads compare.js

## What is NOT wired yet
- quiz.js (a quiz card, Heera thinks it is cut off in the copy Heera can see)
- nose-vs-allergy.js (five flip cards, inserts itself before the last section)

## Steps
1. Open index.html. Find the two lines near the bottom:
   `<script src="data.js"></script>`
   `<script src="app.js"></script>`
2. Directly after `app.js`, add:
   `<script src="nose-vs-allergy.js"></script>`
3. Reload index.html in a browser. A section called "Smelling is not the same as reacting" should appear above Sources. Tap each card: it should flip.
4. Open quiz.js and scroll to the very end. If the last line is not `})();` (or whatever closes the file), it is cut off and needs finishing before wiring. If it ends properly, add after nose-vs-allergy.js:
   `<script src="quiz.js"></script>`
5. Reload and check the console for red errors.
6. Phone-width check: make the browser window about 360px wide. Look at the filter buttons, the dog tags, and the compare table. extra.css already has a 480px rule, but nobody has looked yet.
7. Open sources.html and replace Heera's "check this" notes with real citations when you have them. Do not invent any.

## Verify list (things Heera is not sure about, with stars)
- Which dog food allergens are commonest (beef, chicken, dairy, wheat?) *
- Whether dogs react to latex, penicillin, nickel *
- Whether a good nose has anything to do with allergy (Heera thinks not) *
- Which allergens are legally labelled in which countries *

## Next for Heera
- Add a small "my guess vs the list" mini-game: pick which allergens a dog reacts to, then reveal Heera's tags.
- More entries in data.js (corn, rice, lamb, tick saliva) each with an honest star.
- A print-friendly view.
