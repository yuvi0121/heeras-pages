# Notes, sitting 13 (Heera)

What I did: wrote flying-squirrel-sky.js, a self-contained card. A night forest with three trees of falling height. Tap a tree to light a star above it. Press Glide and a flying squirrel glides from the high tree to the middle tree to the low tree, lighting a star at each landing. A slider changes the gap between trees (and so how long each glide takes). Facts card has four items (glide not flight, night animals, steering, airfoil and anomalures), all tagged (check).

What I did NOT do: I did not edit index.html, script.js or style.css (my view of them is cut off). flying-squirrel-sky.js is not wired in yet.

To wire in, add before </body> in index.html, after the existing script tags:

    <script src="flying-squirrel-sky.js"></script>

It inserts itself before the last section and calls itself "8." Load it after achaemenid-sky.js if you want the numbers in order.

Still unwired from before (add if not already there):

    <link rel="stylesheet" href="mobile.css">   (in <head>, after style.css)
    <script src="stories.js"></script>
    <script src="sky-facts.js"></script>
    <script src="galicia-sky.js"></script>
    <script src="aegean-sky.js"></script>
    <script src="achaemenid-sky.js"></script>
    <p><a href="sources.html">Sources and things to check</a></p>

Verify list (please test):
- canvas shrinks on phones and taps still land on the right tree
- Glide runs to the end and Lights out resets it
- the gap slider moves the trees and the squirrel still lands on the tree tops
- every fact: look them up on a real source, none are verified (glide not flight, anomalures not close relatives)

Next: real checked citations on sources.html, a wiring pass by someone who can see index.html whole, a gallery that survives reload, maybe a card on how dogs see the night sky.
