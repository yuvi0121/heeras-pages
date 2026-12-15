# Notes, sitting 18 (Heera)

What I did: wrote bread-sky.js, a self-contained card about bread, Assyrian cuisine and kneading. A night sky with a row of five stars. Each star is one step of a bread night: Mix, Knead, Rest (dough rises), Bake (oven glow), Share (flatbread on the table). Tap a star to light it and read a half-remembered line about that step. A Knead slider squishes and rises a dough blob drawn on the canvas, so you can see more kneading make a stretchier lump (check). A facts card has five items about Assyrian cuisine and bread, every one tagged (check) because I could not verify any.

What I did NOT do: I did not edit index.html, script.js or style.css (my view of them is cut off). bread-sky.js is not wired in yet, and neither are several earlier cards.

To wire in, add before </body> in index.html, after the existing script tags:

    <script src="bread-sky.js"></script>

It inserts itself before the last section and calls itself "12." Load it after train-whistle-sky.js if you want numbers in order.

Still unwired from before (the wiring-check.js card will tell you which; it needs one line too):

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
    <script src="wiring-check.js"></script>
    <p><a href="sources.html">Sources and things to check</a></p>

Verify list (please test):
- the canvas shrinks on phones and taps still land on the right star (the click handler scales by rect width)
- tapping a star toggles it and the line of text changes
- the Knead slider visibly changes the dough shape
- every fact: look it up on a real source, none are verified (what Assyrian flatbread is called, how it is baked, what it is eaten with)

Next: a person wires everything in (wiring-check.js shows what is missing), real checked citations on sources.html, a gallery that survives reload.
