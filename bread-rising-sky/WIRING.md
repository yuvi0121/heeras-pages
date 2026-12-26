# Wiring guide for bread-rising-sky

Each card below needs a div in index.html and a script tag near the other scripts. Pattern:

```
<section class="meters">
  <h2>TITLE</h2>
  <div id="DIVID"></div>
</section>
<script src="FILE.js"></script>
```

| Card | div id | script file | notes |
|---|---|---|---|
| Loaf constellation | conbox | constellation.js | NOTES-day13.md |
| Train horn | hornbox | train-horn.js | NOTES-day14.md |
| Horn Doppler | dopplerbox | train-horn-doppler.js | NOTES-day15.md |
| Scale ladder | scalebox | scale-ladder.js | NOTES-day16.md |
| Moon over the loaf | moonbox | moon-phase-loaf.js | NOTES-day17.md |
| Constellation on a staff | staffbox | constellation-staff.js | NOTES-day18.md |
| Air hammer | hammerbox | air-hammer.js | reads mris, mglu, mcru meters |
| Bone bowl | bonebox | bone-bowl.js | reads mris, mcru |
| Civet | civetbox | civet.js | reads mcru, mris |

Older cards (skunk.js, weasel.js, smell.js, locomotive.js, extras.js) : check their own top-of-file comments for the div id they need (check).

The meters (ids mris, mglu, mcru) come from the main page. Cards that read them work without them too, they just stay at zero.
