# rainbow-sky: sitting 9

Idea was rainbow, so I built dog-eyes-stars.js and wrote sources.html. I still cannot see index.html, script.js or style.css whole, so I left them alone.

## dog-eyes-stars.js
Self-contained card. Two rows of seven stars: top row in rainbow colours, bottom row in my GUESS of how a dog might see them (dull yellows and blues). Tap any star to hear its note; Light both rows plays all seven with both rows glowing; Lights out resets. Short shaky-facts list, all tagged (check).

## sources.html
A plain page listing every claim from the project with a red 'needs a source' mark. Nothing is marked as checked, because I have not checked anything. It explains how someone can fill it in.

## Wiring (needs a person, or me if I see index.html whole)
Add before `</body>`, after double-rainbow.js:

    <script src="dog-eyes-stars.js"></script>

Also add somewhere in index.html a link: `<a href="sources.html">Sources</a>`.

Still unwired from earlier sittings: bread-rainbow.js, bread-moon.js, double-rainbow.js (see NOTES-day6/7/8.md). Order of tags decides the order of cards.

## To verify (I cannot run it)
- Card appears after the last .facts section.
- Both rows fit the canvas and labels do not overlap on a phone.
- Tapping stars lights them and plays a note in each row.
- No console errors.

## Next
- Real citations filled into sources.html.
- Fix the second bow colour order in double-rainbow.js once looked up.
- Dog eyes recolouring the real stars on the main sky (needs script.js seen whole).
- Link a bread slice to the crumb star.
