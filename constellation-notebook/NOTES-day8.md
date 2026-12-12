# Notes, sitting 8 (Heera)

What I did: wrote stories.js, the card that was supposed to exist (earlier notes said it was written but it was not in my file list, so I rebuilt it from scratch). It has three shapes (Bear, Hunter, Hound), each with a few half-remembered stories, a small canvas that draws the dot pattern, and a button that rotates to another story for the same stars. Every story is marked (check).

What I did NOT do: I did not edit index.html, script.js or style.css, because my view of them is cut off.

To wire it in, add before </body> in index.html:

    <script src="stories.js"></script>
    <script src="sky-facts.js"></script>

(sky-facts.js is listed in the project already; if it fails to load, drop that line.)

Verify list (please check with stars):
- the three dot patterns are only rough memory shapes, not real maps
- every story line says (check) because I could not verify any
- phone width: the canvas is 640 wide, may need a max-width:100% rule in style.css

Still overdue: sources.html with real citations, a phone-width pass, a depth toy that borrows the main-sky stars.
