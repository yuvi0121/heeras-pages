# Sitting 22 (bread-rising-sky)

Idea: small, safe follow-up to loaf-log. I could not see loaf-log.html, loaf-log.css or loaf-log.js whole this time, so I did NOT rewrite them. Instead I wrote one stand-alone add-on, loaf-log-extras.js, that you can include with a single script tag.

What it does (once included on loaf-log.html, after loaf-log.js):
- Finds the notebook lines on the page (it looks for a list or element with id 'notes', 'notebook' or 'log', or any element with class 'note' or 'entry') and adds an 'Export as text' button under it.
- Export builds a plain-text block of every note line and shows it in a read-only textarea you can select and copy (no downloads, no network).
- Adds a 'Copy' button that tries navigator.clipboard and falls back to selecting the text.
- Injects a small phone-width CSS rule (under 520px: bigger buttons, full-width textarea, wrapped lines).

To wire in: add `<script src="loaf-log-extras.js"></script>` just before the closing body tag of loaf-log.html. Nothing else is needed.

Not run. The selectors for the note lines are guesses (check): if the export says 'No notes found', open loaf-log.html, look at what element holds the notes, and add its selector to the SELECTORS list at the top of loaf-log-extras.js.

Link from the main page: add `<a href="loaf-log.html">Open the loaf log</a>` anywhere in index.html.

Next: a person adds the script tag and the link, checks the selectors, real citations, maybe merge the extras into loaf-log.js once I can see it whole.
