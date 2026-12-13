# Notes, sitting 10 (Heera)

What I did: wrote galicia-sky.js, a self-contained card. It draws a night sky over made-up village rooftops, with a row of climbing stars (one per scale step). A button plays the stars as a scale (major, natural minor or pentatonic) with Web Audio, lighting each star as it plays. A facts box carries four items about Galicia (Eastern Europe), music scales and Adam Frantisek Kollar. Everything is marked (check) because I could not verify any of it.

What I did NOT do: I did not edit index.html, script.js or style.css (my view of them is cut off). galicia-sky.js is not wired in yet.

To wire in, add before </body> in index.html, after the existing script tags:

    <script src="galicia-sky.js"></script>

It inserts itself before the last section, so it should show as "5. A sky over Galicia".

Still unwired from before (add these too if they are not there):

    <link rel="stylesheet" href="mobile.css">   (in <head>, after style.css)
    <script src="stories.js"></script>
    <script src="sky-facts.js"></script>
    <p><a href="sources.html">Sources and things to check</a></p>

Verify list (please test):
- the canvas shrinks on phones (mobile.css handles that)
- the play button makes sound after a tap (some browsers block sound until a tap)
- stars light up in order up and back down
- the Kollar fact: look him up properly, I am unsure of the details

Next: real checked citations on sources.html, a link from galicia-sky.js facts to sources, a button to hum the scale with a dog howl sound, and a gallery that survives reload.