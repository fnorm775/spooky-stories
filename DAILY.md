# Making one video

Work from the repository root. `episode/` is the working copy and is not committed; `publish.sh` files it under `episodes/<slug>/`.

## 1. Set up
`./setup.sh` (downloads a 350 MB voice the first time; allow 5 minutes).

## 2. Choose and check a story
- Read `log.csv` and `ls episodes/`. Never repeat a story. Vary country, century and kind from the last five: disappearances, hoaxes unmasked, strange deaths, lost places, odd customs, ghost stories with a documented origin, unsolved puzzles.
- True history only, at least 75 years old. No living people, no crimes against children, no sexual violence, no suicide as the subject, no gore, nothing from ongoing wars or tragedies with living relatives.
- Every factual line needs two independent good sources (archives, museums, universities, established newspapers or historians). One of them should be close to the original record if possible. Wikipedia can point the way but does not count.
- These tales collect inventions. Search for "<story> myth" or "hoax" and say on screen what was made up. If a line can't be supported, cut it. If the story can't be supported, choose another. After three failures, stop and make nothing that day.

## 3. Write `episode/episode.json`
Copy the shape of `episodes/flannan-isles/episode.json`.
- `scenes`: 7 to 10 scenes, each a list of short spoken sentences. 60 to 90 seconds in all, roughly 150 to 200 words. The first sentence must hook in under 3 seconds. Plain words, British spelling, no "Did you know", no begging for likes. Write years as words ("nineteen hundred").
- `theme`: teal, oxblood, moss or violet. Not the one used last time.
- `say`: pronunciations. `voice.py` stops and lists any word the voice would skip; write each as spaced phonemes in the style of the existing ones (I = "eye", A = "ay", O/Q = "oh", W = "ow", Y = "oy").
- `voice`: 26 (George), 27 (Lewis), 24 (Daniel), 25 (Fable), 21 (Emma), 22 (Isabella). Keep 26 unless a story suits another.
- `hot`: single words to pick out in captions. `cues`: `[scene, line, sound, delay]` with boom, thud, horn, hiss, bell, knock, swell. `sea`: 0 for stories away from water.
- `title` under 90 characters, honest, no all-caps. `description`: two or three sentences, then the sources with links, the line saying the voice is computer-generated and the pictures are drawn, then three hashtags.
Then `python3 voice.py`, which also writes the timings.

## 4. Draw `episode/Scenes.jsx`
Export `SCENES`, one component per scene, each given `d` (its length in frames, 30 a second). Import helpers from `../src/kit`; `at(scene, line)` gives the frame a line starts on. Study `episodes/flannan-isles/Scenes.jsx` for the standard to meet, but draw new pictures for each story. Do not reuse the lighthouse as filler.
- Flat, cut-paper shapes in the theme's colours (`C`). 1080 x 1920. Keep the action between y=250 and y=1200: captions sit at 1270 and the YouTube buttons cover the bottom.
- Something should happen in every scene, on the word it belongs to. One clear idea per picture.
- Don't draw recognisable portraits, invent documents without marking them as fake, or copy an existing picture.
- `node map.mjs LON LAT` makes a map when place matters.

## 5. Check, then render
- `python3 sound.py && node render.mjs stills`, then look at `sheet.jpg`. Fix anything cut off, overlapping, blank, or unclear, and look again.
- `node render.mjs film` takes about 10 minutes, so run it in the background and poll until it prints DONE.
- `./finish.sh`. It must pass its size check.

## 6. Publish
- Add a line to `log.csv` (date, slug, theme, title, status), then `./publish.sh`. It prints a public link to the MP4.
- Give that link to Chime as `media`.
