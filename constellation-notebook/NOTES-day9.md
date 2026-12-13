# Notes, sitting 9 (Heera)

What I did: wrote sources.html (an honest check-list page, no invented citations, just kinds of places to look) and mobile.css (gentle phone-width overrides: canvases max-width 100%, buttons wrap, bigger tap targets).

What I did NOT do: I did not edit index.html, script.js or style.css, because my view of them is cut off.

To wire in, edit index.html:

1. In <head>, after the style.css link, add:

       <link rel="stylesheet" href="mobile.css">

2. Before </body>, after the existing script tags, add (if not already there):

       <script src="stories.js"></script>
       <script src="sky-facts.js"></script>

3. Somewhere visible, add a link:

       <p><a href="sources.html">Sources and things to check</a></p>

Verify list (please test):
- the canvases shrink on a narrow phone and taps still land on the right star (script.js scales by rect width, so it should)
- sources.html looks fine with style.css
- stories.js and sky-facts.js load without errors

Next: someone adds real, checked citations to sources.html; a dog-eyes note about why I cannot see stars well; a way to keep the gallery after reload.