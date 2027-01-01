# Asset prompts (for what code can't draw)

Code draws type, tags, tape, stamps, highlighter marks, charts, grain, light and shadows. Generate only: scene plates,
archive-look scenes (not of real people), desk surfaces, props, cut-outs and short live inserts. Use ChatGPT image
generation or Gemini (Nano Banana) for stills, Google Flow (Veo) only for live inserts. Always ask for the exact aspect
ratio, and make plates at >= 3x the output width when a pull-back or zoom-through will crop into them.
Replace `<SUBJECT>`, `<ERA>`, `<PLACE>` and `<THEME>` per video.
The full workflow (asset sheet, STYLE LOCK, the message to the user, checking, layering, file names
`<beat>_<role>_<name>.png`) is in ASSETS.md; these are the per-kind templates it uses.

## Rules

- Never generate text, logos, numbers, signs with words or UI inside images; code draws all type so it is sharp and
  spelled right.
- Real people: use real licensed / public-domain photos. Never generate a likeness of a real person, and never present
  an AI image as a real archival photo. AI plates are for places, objects and anonymous figures.
- Keep plates in the sub-look palette (style.json); no second accent colour (red props are the accent).
- Log every generated file (prompt, tool, date) in the project's LOG.md.

## Scene plates (cinematic-archive)

1. Period scene (wide, for pull-backs)
   > Cinematic still of <PLACE> in <ERA>, wide establishing view, warm sepia grade, soft practical light from one
   > source, anonymous figures in period clothing seen from a distance, film grain, 9:16, very high resolution, no text,
   > no signs, no logos.
2. Home base corridor (r04-like)
   > Symmetric dark wood-panelled corridor, one brass wall sconce lighting an empty end wall, warm light cone, deep
   > shadows, quiet museum mood, eye-level, 9:16, no paintings, no text.
3. Wall with window light
   > Plain textured plaster wall in <COLOUR>, a sharp window-frame shadow falling diagonally across it, late afternoon,
   > nothing else in frame, 9:16, no text.
4. Building with lit windows (zoom-through door)
   > <BUILDING> at night under a stormy navy sky, several warm-lit windows, one window centred and clearly visible,
   > cinematic, 9:16, 4x resolution, no readable signs.
   Then: the interior seen through that window, same light colour, 9:16.
5. Cloud curtain plate
   > Full-frame dense soft white and grey clouds, no sky gaps, flat even light, 9:16, isolated for use as a curtain.

## Desk surfaces (paper-desk)

6. Grid cutting mat, top-down
   > Top-down photo of a grey grid cutting mat filling the frame, soft window light from the upper left with a faint
   > window-frame shadow, subtle paper texture, empty centre, 9:16, no text.
7. Themed cloth
   > Top-down photo of <THEME cloth: a <COUNTRY> flag tablecloth / red medical cloth / dark walnut table>, fabric folds,
   > soft daylight, empty centre, 9:16, no text.
8. Graph paper with fabric corners
   > Top-down white graph paper sheet with red and navy fabric pieces at two corners, soft shadow, 9:16, no text.

## Props (isolated, for compositing)

9. Desk prop set
   > Top-down product photo of <PROP: old banknotes / a passport / a fountain pen / coins / an olive bowl / a stethoscope>,
   > plain flat #00FF00 background, soft shadow-free light, no text visible, 1:1.
10. Blank photo cards
   > Top-down old photograph print with a cream border, slightly curled corner, blank grey image area, plain #00FF00
   > background, 4:5. (Code places the real photo inside.)
11. Ornate frame
   > Ornate gold picture frame, front view, empty transparent-looking centre filled with flat #00FF00, slight wear, 4:5.
12. Newspaper page (no text)
   > Folded old newspaper page, top-down, columns of blurred unreadable grey lines, empty headline area, cream newsprint,
   > plain #00FF00 background, 3:4. (Code draws masthead and headline.)

## Cut-outs and inserts

13. Anonymous figure cut-out
   > Full-body anonymous person in <ERA> clothing, back or three-quarter view, studio light, plain #00FF00 background,
   > 9:16. (For real people use real photos.)
14. Top-down hands insert (Flow, 4-6 s)
   > Top-down static shot of a wooden table, two hands <ACTION> slowly, soft window light from the left, realistic,
   > 9:16, no faces, no text.
15. Archive-look scene (not real events)
   > Black-and-white documentary-style photograph of <GENERIC SCENE: an empty street / a factory floor / a field>,
   > grain, slight blur, white border, 4:5. Mark it as illustrative in the project log; never caption it as a real event.
