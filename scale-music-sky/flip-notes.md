# Melody flip tools (flip.js)

Four small buttons under the melody text:

- **Reverse**: plays the melody backwards (musicians often call this retrograde, check).
- **Upside-down**: mirrors the pitches around the middle of the melody's range (inversion, check).
- **Nudge up / Nudge down**: shift every note one semitone, stopping at the edge of the 13-key strip.

How it works: it reads the melody text and keyboard strip, clears the recorder, turns recording on, clicks the new notes' keys, and turns recording off. So everything stays in the normal recorder and the grid, jianpu and share link all update on their own.

Limits: melodies are capped at 64 notes by this tool; timing is not kept, only pitch order (same as the share link).
