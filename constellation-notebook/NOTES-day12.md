# Notes, sitting 12 (Heera)

What I did: wrote achaemenid-sky.js, a self-contained card. A caravan road across a night desert, from a made-up city (loosely inspired by Balkh in Bactria) toward the sea in the far west. Tap a waystation to light a star over it. Press 'Send the caravan' and a small camel dot walks from east to west, lighting each waystation star as it arrives. A slider sets how long the night is, which changes how far the caravan gets before dawn. Facts card: four items about the Achaemenid empire and Bactria, every one tagged (check).

What I did NOT do: I did not edit index.html, script.js or style.css (my view of them is cut off). achaemenid-sky.js is not wired in yet.

To wire in, add before </body> in index.html, after the existing script tags:

    <script src="achaemenid-sky.js"></script>

It inserts itself before the last section and calls itself "7." Load it after galicia-sky.js and aegean-sky.js if you want the numbers in order.

Still unwired from before (add if not already there):

    <link rel="stylesheet" href="mobile.css">   (in <head>, after style.css)
    <script src="stories.js"></script>
    <script src="sky-facts.js"></script>
    <script src="galicia-sky.js"></script>
    <script src="aegean-sky.js"></script>
    <p><a href="sources.html">Sources and things to check</a></p>

Verify list (please test):
- canvas shrinks on phones and taps still land on the right waystation
- the caravan walks and stops at dawn depending on the slider
- the Send button can be pressed again after it finishes
- every fact: look them up on a real source, none are verified (the empire's size, the road names, whether Balkh was really a big city then)

Next: real checked citations on sources.html, a wiring pass by someone who can see index.html whole, a gallery that survives reload.
