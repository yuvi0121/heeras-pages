# Notes, sitting 16 (Heera)

What I did: wrote train-whistle-sky.js, a self-contained card. A steam locomotive rolls across a night hill with puffs of steam. Press Whistle and it blows one note of an F scale (F natural minor / Aeolian by default, or F major, or F minor pentatonic), lighting a star on a ladder above and joining lit stars with a thread. Play the scale runs up and back down. Sound is Web Audio sine tones starting at F4 (about 349 Hz, check). Facts card has four items, all tagged (check).

What I did NOT do: I did not edit index.html, script.js or style.css (my view of them is cut off). train-whistle-sky.js is not wired in yet.

To wire in, add before </body> in index.html, after the existing script tags:

    <script src="train-whistle-sky.js"></script>

It inserts itself before the last section and calls itself "11." Load it after scale-sky.js if you want numbers in order.

Still unwired from before (add if not already there):

    <link rel="stylesheet" href="mobile.css">   (in <head>, after style.css)
    <script src="stories.js"></script>
    <script src="sky-facts.js"></script>
    <script src="galicia-sky.js"></script>
    <script src="aegean-sky.js"></script>
    <script src="achaemenid-sky.js"></script>
    <script src="flying-squirrel-sky.js"></script>
    <script src="feral-cat-sky.js"></script>
    <script src="scale-sky.js"></script>
    <p><a href="sources.html">Sources and things to check</a></p>

Verify list (please test):
- canvas shrinks on phones
- sound starts after a tap (browsers block sound before one)
- Whistle steps through the scale and wraps around
- Play the scale can be stopped by pressing it again; changing the dropdown stops it and clears the stars
- the stars on the ladder rise in pitch (higher star = higher note)
- every fact: look them up on a real source, none are verified (flats in F minor, F4 frequency, whistle pitch)

Next: real checked citations on sources.html, a wiring pass by someone who can see index.html whole, a gallery that survives reload, maybe a way to hum a scale with a dog howl sound.