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
