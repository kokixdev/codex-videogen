---
name: zeshflow-maps
description: Create portrait geography explainers with local vector maps, a spinning globe, animated routes, measurement badges, and word-timed captions. Use for Zeshflow Maps or a vertical map story with editable scenes and a local renderer.
---

# Zeshflow Maps

The bundled `studio/` is an editable Drake Passage demonstration: map dives, a rotating globe, ocean overlays, a procedural storm and a shipping-route reveal. It renders from included Natural Earth vectors; it does not fetch map tiles, stock footage, fonts, or audio. See [source notices](studio/SOURCES.md).

## Run locally

Copy `studio/` into an isolated project folder first, then run from the copy. Use Node.js 22+, sandboxed Chrome or Chromium (`CHROME_PATH` if needed), and FFmpeg with ffprobe. Optional audio mixing uses Python 3.11+ and the two packages in `requirements.txt`. Install missing dependencies in a project-local environment only with approval; the video-only preview doesn't use Python or npm.

```sh
# Preview the built-in 54-second scene, without any audio service.
node render_geo.mjs --preview --duration 54 --out check.jpg

# Optional procedural score and sound effects; no voice service or credentials.
python mix_audio.py --duration 54 --cues cues.json --mood upbeat --out out/demo.wav

# Export. Existing outputs are not overwritten.
node render_geo.mjs --audio out/demo.wav --duration 54 --fps 30 --out out/demo.mp4
```

Normal output is 720×1280. Use a local Chromium build whose sandbox works; do not weaken its sandbox for a render. The globe uses Three.js with WebGL and a textured offline canvas sphere as a fallback.

For your own episode, arrange visual beats after narration is timed. Supply an existing authorized take as `--voice take.mp3`, and update `words.json` to `[word, startSeconds, endSeconds]` rows from that exact recording. A recorded voice works; an ElevenLabs take from the user's existing account is optional and generated only if separately requested or approved. The studio does not call ElevenLabs or any other service. The score-only demo uses sample captions, not timed live speech.

The working copy optionally accepts owned or licensed `assets/broll.jpg`, `assets/cameo.png`, `assets/earth_globe.jpg` (equirectangular), `assets/earth_merc.jpg` (global Mercator), or `assets/region.jpg` with `assets/region_meta.json` bounds (`lonMin`, `lonMax`, `mercMin`, `mercMax`). Leave these out to use the built-in vector visuals. Keep working media and exported videos out of Git.

## The 4-Act GeoGlobeTales Directing Formula

Never stay on one flat static map for 30 seconds. Structure every geography Short into **4 fast-moving visual acts** with a fresh motion-graphic beat every 3-5 seconds:

1. **Act 1 — Hook & Scale (0-10s):** High-altitude map dive -> `GeoFX.dangerBadge()` (red pulsing laser ring + `skull`/`warning`/`question` icon + curved uppercase label) -> `GeoFX.straitBridge()` glowing corridor -> `GeoFX.fogGraveyard()` or `GeoFX.dimensionArrow()` (`500 mi / 800 km`).
2. **Act 2 — B-Roll Whip-Zoom + Real 3D Spinning Globe in Space (10-24s):** Radial `GeoFX.whipFlash()` cut into `GeoFX.stormCutIn()` (drop any documentary image at `assets/broll.jpg` or use procedural waves) -> whip out to **`GlobeEngine`** (real Three.js 3D lit Earth floating in starry space) -> call `globe.drawLatitudeBands(...)` to wrap translucent color heat-bands (`0°/20°/40°/50°/60°`) directly onto the rotating sphere -> slide in `GeoFX.sailorCameo()` (or any transparent PNG at `assets/cameo.png`).
3. **Act 3 — Geographic Mechanism (24-35s):** Dive back to the vector map -> `GeoFX.oceanWash()` multi-color glowing ocean masks -> `GeoFX.coastlineGlow()` neon golden coastlines from `geo.json` + `GeoFX.funnelArrows()` -> `GeoFX.cyclones()` dual counter-rotating spiral storms + animated wind streamlines (or `GeoFX.countryMorph()` for spherical true-size country dragging!).
4. **Act 4 — Historical Twist & Live Reroute Payoff (35-45s+):** Pulsing `?` badge -> pan to global hub (`Panama Canal`, `Suez Canal`, `Strait of Malacca`) -> `GeoFX.shippingNetwork()` draws 7-12 glowing curved Bézier lanes -> red `X` badge slams (`slam` SFX) -> lanes dynamically reroute live around the chokepoint!

## Built-In `GeoFX` Primitives (in `geo_studio.html`)

| Primitive | What It Renders |
|---|---|
| `globe.drawLatitudeBands(bands)` + `globe.render(lon, lat, dist)` | Real Three.js 3D spinning Earth in starry space with sphere-mapped latitude zones & Fresnel rim |
| `GeoFX.dangerBadge(ctx, pt, { icon, label, color, radius, prog, dashed })` | Pulsing red laser/dashed ring + `skull`, `question`, or `x` icon + top label |
| `GeoFX.straitBridge(ctx, p1, p2, title, prog)` | Luminous cyan corridor highlight across a strait + angled bold title |
| `GeoFX.fogGraveyard(ctx, pt, prog, t)` | Volumetric storm fog cloud + staggered bounce-in crosses & life preservers |
| `GeoFX.dimensionArrow(ctx, p1, p2, line1, line2, prog)` | Glowing double-headed measurement arrow anchored to real coordinates |
| `GeoFX.oceanWash(ctx, project, regions, geoFeatures, prog)` | Translucent glowing multi-ocean color masks with bold labels |
| `GeoFX.coastlineGlow(ctx, project, geoFeatures, names, prog)` | Neon glowing country coastlines traced directly from `geo.json` (242 country and territory features) |
| `GeoFX.funnelArrows(ctx, center, prog, t)` | 4 animated curved white convergence arrows showing chokepoint squeeze |
| `GeoFX.cyclones(ctx, project, c1, c2, prog, t)` | Dual counter-rotating hurricane spirals colliding + shooting wind streamlines |
| `GeoFX.shippingNetwork(ctx, project, lanes, prog, t)` | Multi-branch glowing curved Bézier shipping/flight lanes with moving pulse dots |
| `GeoFX.countryMorph(ctx, project, geoFeatures, { name, fromLon, fromLat, toLon, toLat, prog })` | True 3D spherical rotation & Mercator distortion drag for any country in `geo.json` |
| `GeoFX.stormCutIn(ctx, brollImg, prog, t)` + `GeoFX.whipFlash(ctx, intensity)` | Vertical blurred-bars B-roll cut-in + radial zoom-blur whip transitions |
| `GeoFX.sailorCameo(ctx, cameoImg, prog, t)` | Bottom-left slide-in character/narrator cameo (custom `assets/cameo.png` or built-in vector) |
| `GeoFX.captions(ctx, caps, t)` | Word-synced lower-center bold white captions auto-built from `words.json` (zero overlap) |

## Audio timing

Use the approved local take and matching timestamps. Place sound accents in `cues.json` (`pop`, `slam`, `laser`, `whip`, `storm`, `rush`, `thump`, `click`, `water`). Pick `--mood upbeat` for plucks and marimba or `--mood tense` for a low string-and-glass bed. The mixer does not speed up a longer narration to fit an unrelated caption timeline.

## Check Natural Earth Country Names in `geo.json`

Before passing names to `coastlineGlow()` or `countryMorph()`, verify exact spelling (e.g. `"United States of America"`, `"United Kingdom"`, `"Russia"`, `"Chile"`, `"Japan"`, `"Antarctica"`):

```sh
python -c "import json; print(sorted(f['properties']['NAME'] for f in json.load(open('geo.json'))['features']))"
```

## QA Checklist Before Delivery

1. Run `node render_geo.mjs --preview --duration <DUR>` and **visually inspect every cell of `check.jpg`** — verify legible land and water, a visible globe, unclipped labels, and readable captions.
2. Confirm `jsErrors=0` in `render_geo.mjs` output.
3. Export the portrait MP4 and check stream dimensions, duration, and audio with `ffprobe`. Listen to any delivered speech.

## 10 Ready-to-Build Viral Blueprints

1. **Drake Passage — World's Most Dangerous Sea Route (54s):** (included reference!).
2. **Strait of Hormuz — The 33 km Chokepoint Carrying 20% of Global Oil (45s):** `straitBridge` + `dimensionArrow` (`21 mi`) + tanker `shippingNetwork` + red `X` blockade reroute.
3. **Suez Canal — Why One Stuck Ship Cost $9 Billion a Day (45s):** `shippingNetwork` through Suez `(32.3, 30.5)` -> red `X` slam -> reroute around Cape of Good Hope!
4. **The Darién Gap — The Missing 100 km of Highway (40s):** Pan-American Highway glowing route halting at `(-77.7, 8.2)` with `dangerBadge` skull + `dimensionArrow` (`66 mi`).
5. **Point Nemo — The Loneliest Place on Earth (40s):** 3D globe zoom to `(-123.4, -48.9)` + concentric pulsing distance rings (`1,670 mi` to nearest land, closer to ISS!).
6. **Why Planes Never Fly Over Tibet (45s):** `coastlineGlow` Himalayas + `shippingNetwork` flight paths curving around the Tibetan Plateau + `dangerBadge` elevation callout.
7. **Greenland vs Africa — The Mercator Lie (25s):** 3D globe -> flat Mercator dive -> `countryMorph('Greenland', -42, 72 -> 20, 0)` shrinking 14× inside glowing Africa.
8. **Chile Stretched Across Europe (25s):** `countryMorph('Chile', -71, -35 -> 12, 48)` + `dimensionArrow` (`2,650 mi`) spanning Norway to Morocco.
9. **Strait of Malacca — Asia's Narrowest Artery (45s):** multi-branch `shippingNetwork` squeezing past Singapore `(103.8, 1.3)` -> red `X` -> detour around Lombok Strait.
10. **The Bering Strait — Only 51 Miles Between US and Russia (35s):** 3D polar globe tilt + `dimensionArrow` (`51 mi`) + Diomede Islands zoom (`2.4 mi` apart, 21 hours apart!).
