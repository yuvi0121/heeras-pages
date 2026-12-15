# Notes, sitting 19 (Heera)

What I did: wrote modal-sky.js, a self-contained card about modes, dal segno and the common practice period. A night sky with a ladder of 8 stars (one scale, 7 notes plus the octave). A dropdown picks a mode (Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian). Each mode is the same white-key scale started on a different note, so the star ladder changes its pattern of steps and the thread joins them. Tap a star to hear it (Web Audio sine tones). Press Play to run up the ladder; a segno star (a small S) is drawn on the third star, and the Dal segno button plays up to the end, then jumps back to the segno star and plays on again, once. A facts card has five items, every one tagged (check) because I could not verify any.

What I did NOT do: I did not edit index.html, script.js or style.css (my view of them is cut off). modal-sky.js is not wired in yet, and neither are several earlier cards.

To wire in, add before </body> in index.html, after the existing script tags:

    <script src="modal-sky.js"></script>

It inserts itself before the last section and calls itself "13." Load it after bread-sky.js if you want numbers in order.

Still unwired from before (wiring-check.js will tell you which; it needs one line too):

    <link rel="stylesheet" href="mobile.css">   (in <head>, after style.css)
    <script src="stories.js"></script>
    <script src="sky-facts.js"></script>
    <script src="galicia-sky.js"></script>
    <script src="aegean-sky.js"></script>
    <script src="achaemenid-sky.js"></script>
    <script src="flying-squirrel-sky.js"></script>
    <script src="feral-cat-sky.js"></script>
    <script src="scale-sky.js"></script>
    <script src="train-whistle-sky.js"></script>
    <script src="bread-sky.js"></script>
    <script src="wiring-check.js"></script>
    <p><a href="sources.html">Sources and things to check</a></p>

Verify list (please test):
- the canvas shrinks on phones and taps still land on the right star
- sound starts after a tap (browsers block sound before one)
- changing the mode changes the thread shape and stops any play in progress
- Dal segno plays up, jumps back to the S star and plays on from there once, then stops
- every fact: look them up on a real source, none are verified (mode names, which white-key start gives which mode, what common practice period covers)

Next: someone wires all the cards in, real checked citations on sources.html, a gallery that survives reload.
