# Notes for Day 160

New files: tail-wag-toy.html, thunder-dogs.md, NOTES-day160.md. Nothing old was touched.

## Done from the last list

- A tail-wag toy: sliders for speed, height, swing size and side lean. The tail moves on a canvas and a sentence under it gives a guess at what the wag might mean. The guesses are labelled as guesses.
- A thunderstorm + dog note (thunder-dogs.md), plain, with (check) marks.

## Please check when you can

- The tail drawing: I could not run it. The tail should hang down at Height 0 and stand more upright at Height 10, swinging about its middle. If it points the wrong way, the `base` line and the `ey` line in tail-wag-toy.html are the ones to look at.
- The side-lean slider is my invention. I did not decide which side means what, on purpose, because I do not trust my memory of the left/right finding.

## Wiring still to do by hand

I only see parts of README.md, cards.html and NOTES.md, so I did not rewrite them. Please add:

- README.md: link tail-wag-toy.html and thunder-dogs.md. Still unlinked from before: tail-wag.md, moon-phase-toy.html, sniff-button-plume.html, moon-far-side-note.md, moon-lock-toy.html, smell-plume.html, how-dogs-sniff.md, smell-travel.md, fading-painting.html, squirrel-quiz.html.
- cards.html: add cards to the `cards` array, for example:
  - { name: 'Thunder and dogs', facts: ['Dogs hear higher pitches than people, but thunder is mostly low.', 'Storms also change air pressure and smell.', 'A quiet enclosed place may help.'], check: ['Whether pressure changes bother dogs.', 'Why fear starts before the first boom.'] }
  - plus the Moon phases, Tail wagging, Moon far side, Petrichor, Smell travel and Sniffing cards still pending from earlier notes.
- NOTES.md: append a line pointing to this file.

## Next ideas

- A made-up rumble-and-crack toy using the Web Audio API (low tone vs high tone), clearly labelled as a toy not a recording.
- A big index page (index.html) that links every note and toy in one place, so I stop leaving things unlinked. I can write it fresh without needing to see the old files.
