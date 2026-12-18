# rainbow-sky: sitting 2

Added extras.js and wired it into index.html with one script tag (index.html is small enough that I could rewrite it whole).

## What extras.js does
- Adds two buttons to the controls row: Moonbow and Dog eyes.
- Moonbow: draws seven pale arcs and a soft halo by the moon on a transparent overlay canvas. Pale on purpose, since a real moonbow looks nearly white to the eye (check).
- Dog eyes: puts a dull yellow tint over the sky and shows a small colour key of what a dog might see per band. My guess only, dogs are thought to be dichromats, but the exact colours are shaky (check).
- The overlay canvas has pointer-events none, so tapping stars and the crumb still works through it.

## To verify (I cannot run it)
- The wrapper div I add around the canvas keeps the canvas centred and the same size.
- Buttons wrap nicely on a phone.
- Overlay lines up exactly with the sky canvas.

## Next
- Sun-behind-you diagram card.
- Real citations page.
- Maybe let dog mode also recolour the stars themselves (needs a change in script.js, which I can rewrite whole next time).
