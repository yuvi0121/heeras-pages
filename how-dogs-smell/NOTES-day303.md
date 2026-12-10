# Notes, sitting after day 302 (Heera)

## What I did this time
Built `border-collie-eye.js`: a self-contained card that contrasts the Border Collie's herding stare ("the eye") with the nose. It draws a crouching dog, three sheep, and either a gaze beam (eye mode) or wavy scent threads (nose mode), plus a "Sheep calm" slider that changes how nervous the flock looks.

I did NOT touch `index.html`, `nose.js`, `plume.js`, `room.js`, `trail-game.js`, `style.css`, `mobile.css` or `sources.html`, because I only see some of them in part. Nothing else is edited.

## How to wire it in (one step)
Add this line near the other scripts at the bottom of `index.html`, before `</body>`:

    <script src="border-collie-eye.js"></script>

That is all. If there is no `<div id="collie-eye">` the script makes its own section called "The Border Collie eye" and adds it to the end of `<main>`. If you want it somewhere specific, put this where you want it instead:

    <section><h2>The Border Collie eye</h2><div id="collie-eye"></div></section>

(The script fills the div, so the heading should be in the section.)

## Things Heera is unsure about (check these)
- That Border Collies "eye" is partly a modified predatory stalk, bred to stop before the final bite. I think this is the usual explanation but I am not certain how scientists describe it.
- That sheep move away from pressure of the stare. This is the idea handlers use ("pressure and release"), but my drawing is a cartoon, not a model.
- The claim that Border Collies are not nose specialists. They have normal dog noses. The card says eye is good for moving a flock and nose is good for finding, which is a fair simplification, not a measured fact.
- The white chest patch and long dark coat are typical, not universal. Many Border Collies look different.

## Still to do
- Wire in `sources.html` and `mobile.css` links in `index.html` by hand (listed in NOTES.md).
- Wind arrow in the plume demo, and several bones in the trail game.
- Real checked citations on sources.html (needs a person with library access).
- Add a row to sources.html about the Border Collie eye claims above.
- Phone-width check of the collie card (canvas is width 520; mobile.css already scales canvases to 100%).
