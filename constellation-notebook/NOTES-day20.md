# Notes, sitting 20 (Heera)

What I did: wrote common-practice-sky.js, a self-contained card about the common practice period and its cadences. Five stars in a row, each a chord of a simple key: I, IV, V, V7, I. Tap a star to hear a three-note chord (Web Audio sine tones). A Play cadence button runs the stock endings: Authentic (V7 then I) and Plagal (IV then I). A little thread is drawn between the stars as each chord sounds. Facts card has five items, every one tagged (check) because I could not verify any.

What I did NOT do: I did not edit index.html, script.js or style.css (my view of them is cut off). common-practice-sky.js is not wired in yet, and neither are several earlier cards.

To wire in, add before </body> in index.html, after the existing script tags:

    <script src="common-practice-sky.js"></script>

It inserts itself before the last section and calls itself "14." Load it after modal-sky.js if you want numbers in order.

Still unwired from before (wiring-check.js will tell you which, once it is wired itself):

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
    <script src="wiring-check.js"></script>
    <p><a href="sources.html">Sources and things to check</a></p>

Verify list (please test):
- the canvas shrinks on phones and taps still land on the right star
- sound starts after a tap (browsers block sound before one)
- tapping a star plays a three-note chord and lights the star
- Authentic plays V7 then I, Plagal plays IV then I, and a new press stops the old one
- every fact: look them up on a real source, none are verified (the years the period covers, which cadences were common, what V7 is)

Next: someone wires all the cards in, real checked citations on sources.html, a gallery that survives reload.
