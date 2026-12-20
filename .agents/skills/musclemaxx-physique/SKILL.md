---
name: musclemaxx-physique
description: Plan, script, and render MuscleMaxx editorial physique breakdowns in native vertical 4K. Use for athlete-focused reels with interactive clips, annotated cutouts, scorecards, and word-highlighted captions.
---
# musclemaxx-physique (@musclemaxx.physique)

End-to-end creative director, cinematographer, and Python/FFmpeg production pipeline for vertical **native 4K (`2160x3840`, 24 fps)** MuscleMaxx (`@musclemaxx.physique`) editorial physique-scan reels on a locked warm textured paper canvas.

From the repository root, use `python scripts/studio.py new musclemaxx <slug>` for a new editable project, and keep editable episode source in `apps/musclemaxx/projects/<slug>/`. Keep user-provided inputs and QA under `work/<slug>-qa/` and finished videos under the app's ignored `exports/<slug>/`. Do not commit them. Work with user-supplied or authorized footage, images, and audio; retain required credits. Private Drive references are configured at use time and are not included in this repo. Do not upload, archive, or move anything in Drive unless the user expressly asks for that specific action and destination.

## When to Use

- The user wants to ideate, script, analyze, rank, or render a MuscleMaxx editorial physique-scan reel for a famous bodybuilder, fitness influencer, or iconic physique.
- The user asks to pick an influencer from the `Influencer Assets` folder inside `Musclemaxx.physique` in Google Drive, analyze their real clips, and build an interactive 4K reel.
- The user mentions `musclemaxx.physique`, `musclemaxx-physique`, physique scan reels, or uploading `post N.mp4` to `Musclemaxx.physique`.

## Pipeline Overview

### 1. Drive Asset Audit, Research & Viral Retention Scripting (~50-55s)

Check the authorized local media inventory first so completed athletes are not repeated. If the user has authorized their Drive collection, inspect `Musclemaxx.physique/Influencer Assets` and `Media_Inventory.csv` only for the selected athlete and relevant comparison clips. Verify real competition stats, stage weights, eras, and iconic moments via authoritative public sources.

Build every **50-55 second** fast-paced script around viral retention hooks and concrete visual contrast:

- **Act 1 - Hook & Visual Contrast (0:00-0:15):** Open with a punchy curiosity hook paired with a large live embedded video clip beside the hero cutout, followed by visual rival/era contrast (desaturated rival cutouts flanking the warm-bronze hero with clean weight/title labels positioned well above their heads—never overlapping faces/foreheads).
- **Act 2 - Retention Teaser Hook (0:15-0:21):** Never use clichés like "step behind the judges' table." Pivot immediately with a fast retention teaser: *"Here's how he won"* / *"Here are the top three things that made him win [title/era], and number three will shock you"* paired with a frosted glassmorphic **Top 3 Teaser Card** (`01 ...`, `02 ...`, `03 ??? THE SHOCK FACTOR` in coral-red) and archival photo cards.
- **Act 3 - Rapid Interactive Breakdown & Progressive Scorecard Locks (0:21-0:47):** Break down the 3 signature traits (`#1`, `#2`, `#3 The Shock Factor` with a rapid double-lock on #3) across the 5 MuscleMaxx metrics (**V-Taper**, **Proportion**, **Muscle Fullness**, **Leanness**, **Overall**). Pair each breakdown with dynamic zooms, feathered coral-red anatomical splines, crisp white hairline calipers, **large live embedded video clips** inside deep frosted glassmorphic cards, and smooth **fly-to-scorecard** lock-ins.
- **Act 4 - Completed Athlete Scorecard CTA (0:47-0:53):** Glide the completed 5/5 athlete MuscleMaxx scorecard into the CTA position above **Get your free physique scan on "MuscleMaxx"** and a dark architectural rectangular **Download MuscleMaxx** button (zero capsule/pill shapes).
- **Pronunciation Rule:** Always spell `Muscle Max` inside the TTS voiceover script for crisp pronunciation, while displaying `MuscleMaxx` on screen.

### 2. Real Video Clip Extraction, Character-Locked Cutouts & Rival Assets

- **Analyze & Extract Interactive Video Clips:** Use 3–5 authorized local clips for the chosen athlete (retrieve the individual Drive files only if authorized), generate contact sheets (`ffmpeg` tile grids) and inspect them with the local image viewer to find the cleanest posing/training moments, then extract 4-5 cropped 24fps interactive clips sized for large 4K glassmorphic video cards.
- **Upscale Real Photos:** Restore and upscale the athlete's authorized local posing photos (`cv2.bilateralFilter` + `INTER_LANCZOS4` + subtle unsharp mask + gentle `CLAHE`) for archival glass cards and the athlete's MuscleMaxx scorecard.
- **3 to 4 Character-Locked Studio Cutouts (3:4) on `#00FF00` Green Screen:** Use the available image-generation tool with the athlete's real photos in `image_references` to generate matching studio poses (hero front, lat spread/chest/arms, back double biceps, iconic pose) with identical face, hair, skin tone, and trunks, **zero floor shadow**, soft-diffused warm studio lighting, and flat `#00FF00` chroma-key green screen. Generate 1-2 rival cutouts similarly and grade them with cool editorial desaturation (`Color.enhance(0.28)`).

### 3. Bulletproof Alpha Cutouts, Landmark Grid & Anatomical Markings

- **Chroma-Key Extraction (`#00FF00`):** Compute `g_excess = G - max(R, B)`, map `[16, 62]` smoothly to background probability, keep the largest connected foreground component, invert to alpha, and apply green spill suppression (`G = min(G, max(R, B) + 4)` on edges, capped at `max(R, B) + 6` globally).
- **Pre-Render Landmark Inspection Grid:** Composite all extracted cutouts onto a `#D5D3CF` grid with `0.10` normalized `(u, v)` lines (`cutouts_grid.jpg`) and inspect with the local image viewer before writing the renderer so every anatomical spline, caliper, and head label hits exact coordinates on the first render.
- **Anatomical Highlights:** Precompute 2x supersampled periodic cubic splines (`scipy.interpolate.splprep`) blended with feathered coral-red `Multiply` tint (`RGB 232, 62, 36`, alpha ~0.72) clipped to the subject alpha matte, paired with minimal pure-white (`#FFFFFF`) hairline architectural calipers and hollow ring endpoints.

### 4. Architectural Frosted Glassmorphism, Boxless Karaoke Captions & Official Scorecard

- **Locked Static 4K Paper Canvas (`2160x3840`):** Precompute a single `#D5D3CF` multi-scale woven paper texture with subtle edge vignette (`paper_bg_4k.png`). Keep it 100% static across all frames (zero shimmer).
- **Deeper Frosted Glassmorphism & Zero Pill Shapes:** Use architectural rounded rectangles (`radius=28-40px` in 4K)—**never capsule/pill shapes**—for embedded video cards, archival photo cards, Top 3 teaser cards, score launch badges, and the `Download MuscleMaxx` CTA button. Apply real local-tile backdrop blur (`GaussianBlur`), frosted translucent tint, top specular sheen, crisp 2px white border, and soft elevation shadow. Make embedded live video cards large (~1000-1200px wide in 4K) with a subtle live indicator dot and archival label.
- **Boxless Karaoke Word-by-Word Highlighted Captions:** Never place a box, pill, or glass card behind captions. Render pure floating text directly on the `#D5D3CF` paper canvas near the bottom (`y ~ 3340` in 4K) synced to word-level timestamps:
  - Already-spoken words: dark charcoal (`#1C1C1E`)
  - Currently spoken active word: coral-red (`#D93829`, bold)
  - Upcoming words: muted warm grey (`#7A7670`)
- **Official Athlete MuscleMaxx Scorecard:** Build at native 4K resolution using the athlete's upscaled real photo fading into `#141517`, the 5 columns (**Overall**, **V-Taper**, **Leanness**, **Muscle Fullness**, **Proportion**), and the `#050506` footer featuring the official 3D blue MuscleMaxx mascot logo (`MUSCLEMAXX-ICON-mascot-curl-v3-transparent.png`, supplied locally) beside tracked `M U S C L E M A X X`.

### 5. Fast-Paced `Charon` Audio & OOM-Safe Native 4K Chunk Rendering

- Generate British male documentary narration via the available text-to-speech tool (`voice="Charon"`, `language_code="en-GB"`), trim silence, pace briskly (`atempo=1.15-1.18`) to ~50-53s, normalize to `pcm_s16le` stereo 48kHz, and extract exact clause/word timestamps via 20ms RMS silence detection.
- Mix with a whisper-quiet warm editorial Cmaj9 ambient pad (`-27 dB`) and soft pentatonic glass chimes (`C5-D5-E5-G5-A5`) strictly on score lock-ins. Zero repetitive swoosh/click SFX.
- **True Native 4K (`2160x3840`) Sequential Chunk Render (Zero Upscaling, Zero OOM):**
  - Never run 2 simultaneous 4K workers or preload all full-res clips into RAM in 2-core / 3.2 GB RAM containers (causes SIGKILL/timeout).
  - Split into 4 sequential chunks (`c0..c3`, ~300-350 frames each) run one at a time, loading only the clips needed for that chunk's time range, using integer `uint16` `>> 8` alpha compositing, cached text/mask tiles, and FFmpeg pipe encoding:
    `-c:v libx264 -preset ultrafast -crf 18 -maxrate 9500k -bufsize 19000k -x264-params "rc-lookahead=0:ref=1:bframes=0" -pix_fmt yuv420p -threads 1`
  - Concat chunks + mux 256k AAC audio (`+faststart`) into the final native 4K master.

### 6. Visual Audit, Short Name-First Captions & Confirmation-Gated Drive Upload

1. Extract a 6-frame 4K audit contact sheet covering the hook + live video card, rival contrast lineup, Top 3 teaser hook card, anatomical breakdown + live video card, #3 Shock Factor, and final completed scorecard CTA. Inspect with the local image viewer to confirm zero overlaps, crisp karaoke captions, clean glassmorphism, and centered score lock-ins.
2. **Show First, Upload Only After User Confirmation:** Present the native 4K master from `apps/musclemaxx/exports/<slug>/` using the available file-delivery tool and confirm the Drive destination before uploading. **Never auto-upload to Google Drive.**
3. **Short Ready-to-Post Captions:** When providing social captions, write short 1-2 line punchy options that **lead directly with the athlete's name** + 5 relevant hashtags.
4. Once the user confirms, compress a Drive-ready copy under **7.0 MB** (`-c:v libx264 -preset fast -b:v 720k -maxrate 1150k -bufsize 2300k -c:a aac -b:a 96k`) and upload as the next sequential `post N.mp4` to `Musclemaxx.physique` using the available Drive connector; verify the file and destination after upload.

## Gotchas

- **Never auto-upload to Google Drive:** Always deliver the native 4K MP4 to the user first and wait for explicit user confirmation.
- **No caption boxes, no pill shapes, no "step behind the judges' table":** Keep captions as pure floating karaoke word-highlighted text on paper, use architectural rounded rectangles on all glass/CTA cards, and use fast retention hooks ("Top 3 things... #3 will shock you").
- **Prevent 4K OOM / SIGKILL:** Always render native 4K sequentially 1 chunk at a time with lazy per-chunk clip loading and `-x264-params "rc-lookahead=0:ref=1:bframes=0" -threads 1`.
- **Prevent Head-Label Overlaps:** Verify every rival/hero label position against `cutouts_grid.jpg` so names/weights sit cleanly above the top of the head.
- **Drive Size Limit:** Keep the uploaded Drive copy strictly under **7.0 MB** so base64 encoding stays safely under the 10 MB upload limit.
