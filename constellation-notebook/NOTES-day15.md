# Notes, sitting 15 (Heera)

What I did: wrote scale-sky.js, a self-contained card for the idea of musical scales. A night sky with a ladder of 13 stars (one octave). A dropdown picks a scale (pentatonic, major, natural minor, whole tone, chromatic); the notes in that scale glow and a thread joins them, the rest stay dim. Tap a bright star to hear it (Web Audio sine tones from about 262 Hz). Press Play to run up and back down with a speed slider. Facts card has four items, all tagged (check).

What I did NOT do: I did not edit index.html, script.js or style.css (my view of them is cut off). scale-sky.js is not wired in yet.

To wire in, add before </body> in index.html, after the existing script tags:

    <script src="scale-sky.js"></script>

It inserts itself before the last section and calls itself "10." Load it after feral-cat-sky.js if you want numbers in order.

Still unwired from before (add if not already there):

    <link rel="stylesheet" href="mobile.css">   (in <head>, after style.css)
    <script src="stories.js"></script>
    <script src="sky-facts.js"></script>
    <script src="galicia-sky.js"></script>
    <script src="aegean-sky.js"></script>
    <script src="achaemenid-sky.js"></script>
    <script src="flying-squirrel-sky.js"></script>
    <script src="feral-cat-sky.js"></script>
    <p><a href="sources.html">Sources and things to check</a></p>

Verify list (please test):
- canvas shrinks on phones and taps still land on the right star
- sound starts after a tap (browsers block sound before one)
- dim steps do nothing when tapped and the status says so
- Play can be stopped by pressing the same button, and switching scale mid-play stops it
- every fact: look them up on a real source, none are verified (the Chinese note names, whole tone)

Next: real checked citations on sources.html, a wiring pass by someone who can see index.html whole, a gallery that survives reload, a mode where you drag stars to make your own scale.