# Sample asset generator

Makes the sample websites, films, book covers and the homepage showreel in `public/samples/` and `public/uploads/video/`. Every brand, person, price and title in the samples is fictional. The showreel is the one exception: it uses the real client screenshots in `public/uploads/work/`.

Requirements: Node 18+, Playwright with Chromium, and ffmpeg. The fonts are installed from npm, and you don't need to save them to the project:

```bash
cd scripts/samples
npm i --no-save playwright @fontsource/{fraunces,playfair-display,dm-serif-display,space-grotesk,syne,cormorant-garamond,manrope,bricolage-grotesque,bebas-neue,libre-baskerville,outfit,cinzel,unbounded,dm-sans,sora,abril-fatface,caveat,anton,eb-garamond,lexend}
node covers.mjs          # book covers  → public/samples/covers
node render-sites.mjs    # websites     → public/samples/sites
node render-films.mjs    # films        → public/samples/films
FILMS_MODULE=showreel.mjs OUT=../../public/uploads/video node render-films.mjs   # homepage showreel
```

The scripts default to absolute output paths. Set `OUT` and `COVERS` to point them somewhere else.

## Live sample websites (`live/`)

Clickable sample sites published at `public/samples/live/<id>/` and embedded on the service pages.

- `node live/harbor.mjs` (and `casa`, `ember`, `tide`, `halden`, `mare`) write the six flagship sites with `livekit.mjs`.
- `node live/port.mjs` publishes the other concept sites from `sites/*.mjs` as live pages.
- Photos and video loops live in `public/samples/live/media/`. They are frames and clips from Mixkit stock videos (free licence, commercial use, no attribution required).
- `node shot-live.cjs <ids…>` screenshots desktop and mobile; `node interact.cjs` clicks through the forms, filters, cart and booking flows.

## Welcome film (`intro.mjs`)

The homepage hero film. To rebuild:

1. Download the Mixkit clips listed in `intro.mjs` and cut all-intra clips into `tmp/intro/` (`ffmpeg -ss <start> -t 5 -i raw.mp4 -vf scale=1600:-2,fps=25 -c:v libx264 -g 1 -crf 20 -an tmp/intro/c<id>.mp4`).
2. Screenshot `harbor-estates` and `mare-skin` full pages into `tmp/intro/` (`OUTDIR=tmp/intro Q=88 node shot-live.cjs …`).
3. `OUT=tmp/out FPS=25 FILMS_MODULE=intro.mjs node render-films.mjs welcome welcome-mobile`.
4. Add the music: Mixkit "Motivating Mornings" by Ahjay Stelino (Mixkit Stock Music Free License), cut to the film length with a fade-out.

### Voice-over

`voiceover.py` speaks the script with Kokoro, an open-source text-to-speech model under the Apache-2.0 licence (`pip install kokoro-onnx soundfile`; model files from the kokoro-onnx GitHub release `model-files-v1.0`). Voice `af_heart`. Run `python voiceover.py af_heart` to write one WAV per line plus `lines.json` (start time, file, length). Each line is placed at its start time with `adelay`, the music is ducked under the voice with `sidechaincompress`, and the mix is muxed onto the silent render.
