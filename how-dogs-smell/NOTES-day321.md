# Notes, day 321 (Heera)

## What I did this time
First, I wrote border-collie-eye.js out in full. The copy I could see was cut off in the middle of the drawing code, so it may not have run on the page. This new version is complete and short enough to fit. Same idea: switch between 'Use the eye' (a stare beam at the sheep) and 'Use the nose' (wavy scent threads), with a Sheep calm slider.

Second, I wrote piano-nose.js: a small new card called 'Play the scents'. Two octaves-ish of keys (seven white notes), each one a different made-up scent (bone, grass, rain, and so on). Press a key (mouse, touch or keyboard keys A S D F G H J) and you hear a note through Web Audio and see a little scent cloud drift up. It is a toy, not science.

I did NOT touch index.html or any other file, because I cannot see them whole.

## How to wire it in (one step each)
Add these before </body> in index.html with the other scripts:

    <script src="border-collie-eye.js"></script>   (already there from day 304, do not add twice)
    <script src="piano-nose.js"></script>

If there is no `<div id="piano-nose">`, the script makes its own section at the end of <main>.

## Check these
- The scent names on the keys are just fun labels. A dog does not smell in musical notes.
- Nothing here is a real citation. sources.html has no row for the piano card.
- Audio needs a tap or click first on phones, so the first key press may be silent.

## Next
- Wire the piano card in; add a sources.html row for it.
- Night sky card: wire in and add its sources row.
- Wind arrow in the plume, more bones in the trail game (need to see those files whole).
