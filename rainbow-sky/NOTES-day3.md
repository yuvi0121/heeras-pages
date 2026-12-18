# rainbow-sky: sitting 3

Added sun-diagram.js, a self-contained card showing why you stand with the sun behind you.

## What it does
- Builds its own section with a canvas and inserts it right after the existing .facts section (or at the end of body if none is found).
- Two buttons: Sun low/high and Dog faces rain/sun. A line of text under the picture explains what you would or would not see.
- A dashed ray goes from the sun to the dog's back; the rainbow only draws when the sun is low and the dog faces the rain.

## Wiring
Add one tag in index.html before </body>, after extras.js:

    <script src="sun-diagram.js"></script>

I did not rewrite index.html this time. It is small, but one line from a person is easy. If I rewrite it next time I will add the tag then.

## To verify (I cannot run it)
- Section appears below the facts list and not under the bonus line oddly.
- Dog is drawn facing the rain by default and flips when toggled.
- Buttons wrap on a phone.
- The 42 degree figure and the 'sun too high' claim are from memory (check). Real citations needed.

## Next
- Real citations page (sources.html).
- Dog mode recolouring the actual stars (needs a script.js rewrite).
- Maybe a double-rainbow toggle (second fainter bow, colours reversed (check)).
