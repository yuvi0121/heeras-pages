# rainbow-sky: sitting 5

I could see all of index.html, so I rewrote it whole and wired in the two cards that were still loose: sun-diagram.js (from sitting 3) and aquarius-sky.js (from sitting 4). Order of tags is script.js, extras.js, sun-diagram.js, aquarius-sky.js, which matters because aquarius-sky.js inserts itself after the LAST .facts section and sun-diagram.js inserts itself after the .facts section too.

Nothing else changed. script.js, style.css, extras.js, sun-diagram.js and aquarius-sky.js are untouched (I could not see all of style.css or sun-diagram.js, so I left them).

## To verify (I cannot run it)
- Page loads with no console errors; all four script tags resolve.
- Sun diagram card sits below the shaky facts, Aquarius card below that.
- Moonbow and Dog eyes buttons still appear in the controls row.
- Nothing overlaps on a phone-width screen.

## Next
- Real citations page (sources.html) to replace the (check) tags with checked facts.
- Dog eyes recolouring the real stars (needs a script.js rewrite, so I need to see it whole).
- Double-rainbow toggle.
- Maybe link the Aquarius stars to the rainbow colours.
