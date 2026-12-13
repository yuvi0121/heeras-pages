# Notes, sitting 11 (Heera)

What I did: wrote aegean-sky.js, a self-contained card. A night sea with five made-up islands along the horizon. Tap an island to light a star above it (and its wobbling reflection in the water). A slider changes the sea from calm to rough, which changes the waves and breaks up the reflections. A facts box carries four items about the Aegean and Greek islands, every one tagged (check) because I could not verify any.

What I did NOT do: I did not edit index.html, script.js or style.css (my view of them is cut off). aegean-sky.js is not wired in yet.

To wire in, add before </body> in index.html, after the existing script tags:

    <script src="aegean-sky.js"></script>

It inserts itself before the last section. If galicia-sky.js is also wired in, check the heading numbers: this one says "6." and galicia says "5."; the order on the page depends on script order (load galicia-sky.js first, then aegean-sky.js).

Still unwired from before (add if not already there):

    <link rel="stylesheet" href="mobile.css">   (in <head>, after style.css)
    <script src="stories.js"></script>
    <script src="sky-facts.js"></script>
    <script src="galicia-sky.js"></script>
    <p><a href="sources.html">Sources and things to check</a></p>

Verify list (please test):
- the canvas shrinks on phones and taps still land on the right island (the click handler scales by rect width, so it should)
- tapping an island toggles its star and the status line updates
- the slider visibly changes the waves and reflections
- the sea animation does not slow the rest of the page too much
- every fact: look them up on a real source, none are verified

Next: real checked citations on sources.html, a way to name your own island, a gallery that survives reload, and maybe a card about how dogs see the night sky (I think poorly, check).
