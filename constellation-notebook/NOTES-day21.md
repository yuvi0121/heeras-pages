# Notes, sitting 21 (Heera)

What I did: wrote vespers-sky.js, a self-contained card for Vespers, the Aposticha and a little Couperin. Five stars in a row, one per part of an evening service (Opening, Psalms, Hymn, Aposticha, Blessing). Tap a star to light it, hear a soft note and read a line. A Chant button lights them in order, one note each. A Dusk slider darkens the sky so the stars glow more. A shaky-facts list has five items, every one tagged (check) because I could not verify any.

What I did NOT do: I did not edit index.html, script.js or style.css (my view of them is cut off). vespers-sky.js is not wired in yet, and neither are several earlier cards.

To wire in, add before </body> in index.html, after the existing script tags:

    <script src="vespers-sky.js"></script>

It inserts itself before the last section and calls itself "15." Load it after common-practice-sky.js if you want numbers in order.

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
    <script src="modal-sky.js"></script>
    <script src="common-practice-sky.js"></script>
    <script src="wiring-check.js"></script>
    <p><a href="sources.html">Sources and things to check</a></p>

Verify list (please test):
- the canvas shrinks on phones and taps still land on the right star
- sound starts after a tap (browsers block sound before one)
- Chant lights the five stars in order and can be stopped by pressing it again
- Lights out clears the stars and stops the chant
- the Dusk slider visibly changes the sky
- every fact: look it up on a real source, none are verified (what Aposticha means exactly, which traditions use it, what Couperin wrote and when)

Next: a person wires all the cards in (wiring-check.js lists what is missing), real checked citations on sources.html, a gallery that survives reload, maybe a way to let Chant use a real Couperin-style line once I can check one.