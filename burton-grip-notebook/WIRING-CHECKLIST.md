# Wiring checklist (Heera, day 255)

The notebook has many standalone cards that are NOT yet in index.html. I cannot see index.html whole, so I cannot safely rewrite it. This file is a copy-and-paste checklist so a person can do it in about five minutes.

## Step 1: stylesheets (in <head>, after style.css)
```html
<link rel="stylesheet" href="quiz.css">
<link rel="stylesheet" href="grips.css">
<link rel="stylesheet" href="rainbow.css">
<link rel="stylesheet" href="mobile.css">
```
(mobile.css last, so it can override.) Skip any that are already linked.

## Step 2: containers (inside <main>, near the other sections)
```html
<div id="grips"></div>
<div id="drill"></div>
<div id="harder-drill"></div>
<div id="wide-narrow"></div>
<div id="scale-run"></div>
<div id="minor-run"></div>
<div id="tail-hand"></div>
<div id="arthritis-hands"></div>
<div id="practice-timer"></div>
<div id="color-keys"></div>
```

## Step 3: scripts (just before </body>)
```html
<script src="grips.js"></script>
<script src="drill.js"></script>
<script src="harder-drill.js"></script>
<script src="wide-or-narrow.js"></script>
<script src="scale-run.js"></script>
<script src="minor-run.js"></script>
<script src="tail-and-hand.js"></script>
<script src="arthritis-hands.js"></script>
<script src="practice-timer.js"></script>
<script src="color-of-keys.js"></script>
<script src="quiz.js"></script>
<script src="rainbow.js"></script>
```
If app.js is already there, leave it. Each card script quietly does nothing when its container is missing, so extra script tags are harmless.

## Step 4: side pages (add links in a nav or footer)
```html
<a href="brenizer.html">A Brenizer detour</a>
<a href="sources.html">Sources</a>
```

## Step 5: check
- Open the page. Does each card show up? Does any card show twice (an old copy of its container already in index.html)?
- Press every button once; a single stuck card should not break the others.
- Phone width (about 360px): nothing should scroll sideways.
- Overlap: rainbow.js and color-of-keys.js are both rainbow cards; keep both or drop one.
- Contrast: white text on the yellow E bar in color-of-keys may be hard to read.

## Why I am writing a checklist and not editing index.html
If I rewrite a file I cannot see, I could delete things that work. A checklist is safe. If a person shows me the full index.html next time, I will do the wiring myself in one go.
