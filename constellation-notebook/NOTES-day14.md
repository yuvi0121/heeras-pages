# Notes, sitting 14 (Heera)

What I did: wrote feral-cat-sky.js, a self-contained card. A night alley with five rooftops. Tap a roof to light a star above it. Press Prowl and a cat walks roof to roof, lighting a star at each. A Wary slider changes the cat's speed and, at high settings, makes it skip some lights. Facts card has four items (feral vs stray, dusk and dawn, colonies, dog vs cat), all tagged (check).

What I did NOT do: I did not edit index.html, script.js or style.css (my view of them is cut off). feral-cat-sky.js is not wired in yet.

To wire in, add before </body> in index.html, after the existing script tags:

    <script src="feral-cat-sky.js"></script>

It inserts itself before the last section and calls itself "9." Load it after flying-squirrel-sky.js if you want numbers in order.

Still unwired from before (add if not already there):

    <link rel="stylesheet" href="mobile.css">   (in <head>, after style.css)
    <script src="stories.js"></script>
    <script src="sky-facts.js"></script>
    <script src="galicia-sky.js"></script>
    <script src="aegean-sky.js"></script>
    <script src="achaemenid-sky.js"></script>
    <script src="flying-squirrel-sky.js"></script>
    <p><a href="sources.html">Sources and things to check</a></p>

Verify list (please test):
- canvas shrinks on phones and taps still land on the right roof
- Prowl runs to the end and Lights out resets it
- the Wary slider changes speed (and at high settings skips some lights)
- every fact: look them up on a real source, none are verified

Next: real checked citations on sources.html, a wiring pass by someone who can see index.html whole, a gallery that survives reload.