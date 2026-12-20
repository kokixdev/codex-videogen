---
name: getfitwithyeti-skill
description: Plan, script, animate, or recreate Get Fit with Yeti fitness reels at 60 fps using the supplied Yeti character masters. Use for cel-animated Yeti skits, red-to-green exercise form fixes, and approved reference-shot recreation.
---
# GetFitWithYeti 60 fps Video Creation Pipeline

Create original viral 2D cel-animated Yeti fitness reels from scratch (ideation → script → assets → cutouts → voiceover → animation → in-chat review), turn a user's raw idea into a finished reel, or forensically recreate an uploaded reference video shot-for-shot at 1080×1920 (or 4K 2160×3840) and 60 fps. **Never upload to Google Drive automatically—wait until the user explicitly instructs you to upload.**

From the repository root, use `python scripts/studio.py new musclemaxx <slug>` for a new editable project, and keep editable episode source in `apps/musclemaxx/projects/<slug>/`. Keep user-provided inputs and QA under `work/<slug>-qa/` and finished videos under the app's ignored `exports/<slug>/`. Do not commit them. Work with user-supplied or authorized footage, images, and audio; retain required credits. Private Drive references are configured at use time and are not included in this repo. Do not upload, archive, or move anything in Drive unless the user expressly asks for that specific action and destination.

## When to Use

- The user asks to ideate storylines, catchy hooks, or episode concepts for GetFitWithYeti / MuscleMaxx Yeti.
- The user gives a raw fitness, gym-etiquette, anatomy, training, or nutrition idea and wants a full script and finished 60 fps Yeti video.
- The user uploads a reference video and asks to recreate, remake, or swap the character for the locked Yeti.
- The user asks for new Yeti scenes, expressions, thumbnails, or explicitly requests a Google Drive upload to the `GetFitwithYeti` folder.

## Retention Architecture (Hook → Buildup → Payoff) & Simple Language

Engineer every original script, ideation pitch, and fast-paced edit to hold a flat high watch-time curve all the way to the final second by preventing the three retention failure modes:

- **Simple, Everyday Language (MANDATORY)**: Write all scripts, captions, and voiceovers in plain, natural everyday gym language—never stiff coaching jargon. Use **"tip"** instead of *"cue"*, **"fix"** instead of *"biomechanical correction"*, **"chest"** instead of *"pectorals"*, and short punchy words anyone understands instantly.

1. **Hook (0–2s — prevents the early cliff drop)**:
   - **Spark an open question immediately** (mystery muscle, odd-one-out quiz, instant RED wrong-form flash, "POV: gym after 11 PM", or a high-stakes form/myth challenge).
   - **Stack all 4 hook channels on Frame 0**: **Visual** (instant visual proof/action, never a blank intro), **Verbal/Audio** (punchy opening line or unmistakable wrong-buzzer / Foley impact), **Text** (crisp bold hook header or 1–2 word kinetic captions—or pure zero-text visual clarity for SFX-only form-check reels), and **Proven Viral Hook Format** (pure-white RED→GREEN form checks, interactive quizzes, countdowns, POV perspective shifts, myth-busting).
2. **Buildup (middle — prevents steady diagonal bleed)**:
   - **Strengthen the opening question** with escalating stakes or rapid sequential fixes (e.g., 4–5 rapid 2-second RED→GREEN form checks from hands → feet → elbows → width → spine, `1/4 EASY → 4/4 EXPERT` progression pills, or escalating character reveals).
   - **Don't drag it out**: cut dead air, tighten silent holds, and target punchy runtimes (`14–30s` sweet spot for high-completion form checks, quizzes, and skits).
   - **Re-hook every 2–5 seconds**: reset visual attention with hard camera-angle cuts (close-up hands → close-up feet → rear 3/4 elbows → front width → side spine), directional whip-pan swipes, live 60 fps countdown timers, or crisp visual callouts brief enough to invite pause-and-replay views.
3. **Payoff (final beat — prevents late drop-off)**:
   - **Answer the opening question cleanly** and **educate, entertain, or move** the viewer on the closing beat (e.g., fluid full-ROM reps putting every fix together).
   - **Place the payoff strictly at the very end**: never spoil the reveal early, and end cleanly right after the payoff (trim any dead tail or third-party creator outro).

## Signature Pure-White Visual Form-Correction Style (Preferred Form-Fix Format)

When creating form-correction reels (unless the user requests a narrated explainer), default to this ultra-clean, high-retention visual format:
- **Canvas**: Pure crisp `#FFFFFF` white background (zero room clutter, maximum contrast on Yeti's ink lines and RED/GREEN highlights).
- **Rapid 2-Second Form-Check Beats (4–5 angles)**: Cut cleanly across distinct close-ups and full-body angles (e.g., hands, feet/stance, rear-3/4 elbow angle, front grip/stance width, side-profile spine/back alignment).
- **Direct Visual Indicators (Zero Clutter)**:
  - Tint the exact wrong body part translucent **RED** (`OPERATOR_MULTIPLY` inside Yeti's silhouette) → snap/morph to **GREEN** when fixed.
  - Overlay crisp minimal vector guides only where needed: **3-dot translucent bone/joint capsules** (elbows/arms), **3-dot spine alignment lines** (bent RED → straight GREEN), and **clean horizontal floor/bar width stripes** (RED → GREEN).
- **Audio Rhythm**: Crisp deep **wrong buzzer** on RED → bright **harmonic bell ding** on GREEN (SFX-only or ultra-minimal simple-English tips).
- **Payoff**: Immediately transition into **2–3 fluid, full-ROM cel-animated reps** with whoosh/breath SFX showing the perfected exercise.

## Locked Yeti Character Design & Clean-Screen Rules

Always keep the Yeti **100% visually identical to the original design** in [master character sheet](assets/yeti_master_sheet.png) (and [wall poster art](assets/yeti_wall_posters.png) for presenter wall shots) across EVERY single frame by chaining `image_references` from `assets/yeti_master_sheet.png` + your session's Hero Anchor plate:

- **Fur**: Pure snow-white shaggy fur with jagged comic tufts on shoulders, cheeks, and bearded chin, plus soft glacier-blue cel shading.
- **Skin & Build**: Sculpted muscular frosty slate-blue chest pecs, six-pack abs, hands, bare clawed feet, and face with two small playful lower tusks and thick dark slate-grey eyebrows.
- **Signature Accessories (STRICT LEFT/RIGHT LOCK)**: Two small curved dark slate-grey horns, **light icy-blue compression sleeve on the anatomical RIGHT arm**, **dark charcoal cloth wrist wrap on the anatomical LEFT wrist**, and relaxed grey athletic sweatpants with drawstring. (Verify anatomical right/left even on rear-view shots!)
- **Cutout-Friendly Prompt Lock**: Always specify *"thick clean 2D black ink outlines, flat cel shading, solid flat background, no floor mat, no drop shadows"* on character/exercise plates so transparent RGBA extraction is razor-clean and benches/feet never inherit mismatched mats.
- **Strict Clean-Screen & Camera Bans (MANDATORY)**:
  - **ZERO top completion / progress bars**: Never draw a top progress or completion bar on any frame.
  - **ZERO `@` usernames or handle overlays**: Never render `@GetFitWithYeti`, `@YetiMode`, follow pills, or any `@` handle watermark anywhere on video frames. Keep `@GetFitWithYeti` strictly inside Instagram caption text, never on screen.
  - **Rock-Steady Default & Forensic Camera Fidelity**: Keep framing rock-steady at `scale=1.0` by default (zero unmotivated zooms, jitter, or overshoot pops). When forensically recreating a reference video with deliberate camera choreography, trace its exact motion curve (e.g., dead-steady constant-velocity panorama glide across lineups, bottom-flush anchoring on knees-up action shots, or damped-spring impact beats strictly where the reference uses camera energy).
- **Branding**: Replace all third-party gorilla/channel references with **Yeti**, **GetFitWithYeti** (spoken/captions only, never `@` on screen), or **MuscleMaxx** (spelled `Muscle Max` inside TTS scripts for clean pronunciation, `MuscleMaxx` on screen when appropriate).

The [original profile image](assets/yeti_instagram_dp.png) is also included for authorized thumbnail or profile-art work. It does not replace the master sheet as the pose and identity reference.

## Workflow

### Step 0: Sandbox Disk Pre-Check

- Run `df -h .` from the working directory before generating Imagen batches. If free space is low, ask the user before deleting older sandbox caches so image file sync never fails (`File sync error`).
- **Do NOT create Drive folders or upload assets during production.** Keep all intermediate plates and renders inside your sandbox workspace until the user explicitly approves and asks to upload to the `GetFitwithYeti` Google Drive folder.

### Step 1: Ideation, Scripting, or Forensic Reference Analysis

Choose the entry mode matching the user's request:

1. **Mode A — Ideate From Scratch**: Pitch 3–5 high-retention concepts in simple everyday language built on the **Hook → Buildup → Payoff** architecture:
   - *Pure-White Visual Form-Correction Loops* (4–5 rapid 2s RED→GREEN body-part & alignment fixes + full-ROM rep payoff).
   - *Interactive Quizzes & Pattern-Reset Challenges* (e.g., "Which Muscle Is This?", "Spot the Odd Exercise Out" with `1/4 EASY → 4/4 EXPERT` re-hooks).
   - *Gym Etiquette & Perspective-Shift Skits* (e.g., "Don't Judge Anyone", "POV: Gym After 11 PM" — Beginner Yeti + Original Muscular Yeti).
   - *Fitness / Nutrition Myth-Busting & Recovery Explainers* (fast visual metaphors, Red X slams, daily habit breakdowns).
2. **Mode B — Script From User Idea**: Turn the user's premise into a tight 14–60s shot-by-shot screenplay in simple everyday language (use *"tip"* not *"cue"*) with exact 4-layer hook, 2–5s re-hooks, end-loaded payoff, voice/SFX plan, camera framing, Yeti expressions, dense exercise keyframe sequences, and motion-graphics callouts.
3. **Mode C — Forensic 60 fps Reference Recreation**:
   - Use the local [reference video analyzer](scripts/analyze_reference_video.py) (requires OpenCV and NumPy) and the [master character sheet](assets/yeti_master_sheet.png).
   - Probe the local user-supplied video with `ffprobe`. From this skill directory run `python3 scripts/analyze_reference_video.py "<local-video.mp4>" "<new-local-analysis.json>"` for candidate cuts, timing, camera motion, and transitions. Pass an existing local file and a new output path in the project QA area; verify the detected beats by watching the reference.
   - Extract a 36+ frame storyboard sheet to verify every gesture, text callout, camera cut, and silent beat before generating assets.
4. **Natural Opening Beats & Narrative Story Bridges**:
   - Start character POV skits with a grounded opening beat (e.g., **look forward → natural blink → smooth glance to the side**) rather than starting frozen mid-stare.
   - Between an emotional turn and a workout montage, build a dedicated **3–4s narrative bridge** (e.g., thumbs-up → walking over waving → fist-bump → pre-rep spot setup) instead of abruptly jumping straight into reps.

### Step 2: Studio Voiceover, Frame-Accurate Audio-to-Action Sync & Stereo SFX

1. **Voice Casting (the available text-to-speech tool)**:
   - *Explainers / Anatomy Guides*: Use `Orus` (`"Crisp, rich, engaging male YouTube narrator, confident conversational storytelling, snappy tight pacing with natural emphasis and punchy pauses"`). Always use simple, conversational words (*"tip"* not *"cue"*).
   - *Multi-Character Skits*: Assign distinct voices per character (`Fenrir`, `Orus`, `Charon`, `Puck`, `Zephyr`).
   - *SFX-Only Visual Form-Check Loops*: Preserve the exact no-voiceover format and synthesize crisp 44.1 kHz stereo SFX (warm wrong buzzer → bright bell ding → clean rep whooshes) locked to exact transition frames.
2. **Broadcast Mastering & Word-Level Sync**:
   - Trim dead air with `silenceremove` and tighten long internal pauses (`<= 0.14s`) while keeping `atempo <= 1.08`.
   - Apply vocal chain: `highpass=f=75`, `equalizer` (+2 dB @ 220 Hz, +2.5 dB @ 3200 Hz), `acompressor`, `alimiter=limit=0.92`, `aresample=44100`.
   - Measure **exact spoken word/phrase timestamps** in the mastered WAVs so EVERY multi-frame Yeti motion cycle, form-fix glide, text pop, and Foley sound hits on the exact spoken syllable.
   - Extract a 60 fps smoothed RMS envelope (`lip_env.npy`) to drive frame-accurate Yeti lip-sync.
3. **Layered Stereo Foley & Transition SFX**:
   - Mix broadcast-grade 44.1 kHz stereo Foley/SFX synced directly to physical actions (subtle gym room tone, nostril steam-exhale huffs, stereo-panned L→R / R→L whip-pan swipe whooshes, warm wrong buzzers, sparkling harmonic bell dings, thumbs-up pops, friendly footsteps, fist-bump pop + chime, dumbbell setup clinks, bench notch clicks, sub-bass Red X slams, rep whooshes).
   - Respect intentional **dead silence** on emotional or comedic punchlines.

### Step 3: Push-Up-Grade Multi-Frame Cel Animation, Zero-Jump Alignment & Transparent RGBA Cutouts

Generate rich, abundant character plates using the available image-generation tool, always matching the target aspect ratio (`9:16` for vertical reels, `16:9` for landscape or `3×2` sprite sheets):

1. **Lock Original Yeti Identity**: Inspect `assets/yeti_master_sheet.png` first, generate a clean Hero Anchor plate matching it 100%, and chain `image_references` for EVERY subsequent plate so fur, horns, tusks, icy-blue right sleeve, dark charcoal left wrist wrap, grey sweatpants, and ink weight never drift.
2. **Push-Up-Grade Motion Standard (Zero Dead Holds)**:
   - **6–12 Keyframes Per Primary Exercise or Action Combo (Floor/Body-Locked)**: Chain pixel-locked sequential keyframes from the exact same base plate keeping floor contact, bench, torso, and head locked while limbs and weights glide smoothly. Step crisply on twos/threes at 60 fps for theatrical weight and zero ghosting.
   - **3×2 (6-Frame) `16:9` Sprite Sheets for High-Density Grids & Rapid Combos**: For multi-exercise quizzes or 12-frame action combos (e.g., shadowboxing), generate `3×2` `16:9` sprite sheets on pure `#FFFFFF` with zero grid lines or shadows, slice cleanly by whitespace valleys, and sub-pixel phase-correlate frames on static body/floor anchors.
   - **Zero-Jump ECC Face-Only Expression Swaps**: For 2-panel expression changes (e.g., neutral → shocked, straight → side-eye), run OpenCV ECC sub-pixel alignment + feathered face-only compositing onto the base plate so head, horns, and shoulders have **0.00 px jump**.
   - **Form-Fix States**: For pure-white RED→GREEN visual form checks, keep the body/camera pixel-locked between each WRONG (RED) and RIGHT (GREEN) pair (using 2–5 cel states with clean `RED → GREEN` tinting and crisp 3-dot bone/spine lines or floor-width bars).
   - **High-Density Acting & Action Cycles**: Never leave any shot static for more than ~0.5s outside deliberate 1s RED→GREEN snap-beats. Animate every physical beat (`30–40+` plates for short 8–15s reels; `50–100+` frames for 25–165s reels).
   - **NEVER Geometric Vector Puppets**: Every exercise-doing or acting Yeti MUST be Imagen-generated hand-inked 2D cel art.
   - **Overhead Headroom & Biomechanical Accuracy**: Frame overhead presses/extensions in the lower ~62% of the 9:16 canvas for clean lockout headroom, and keep scapular-plane elbow tuck realistic (~25–30° forward).
3. **Mandatory Master-Sheet Consistency Audit (BEFORE Cutouts)**:
   - Assemble ALL cleaned plates into contact sheets **side-by-side with `assets/yeti_master_sheet.png`** and inspect EVERY SINGLE PLATE with the local image viewer.
   - **Regenerate immediately** any plate showing character drift (wrong fur/skin hue, missing horns/tusks, swapped or missing right icy-blue sleeve / left charcoal wrist wrap, wrong sweatpants, extra limbs, or distorted face/proportions).
4. **Clean-Crop, Automated Transparent RGBA Background Removal & Checkerboard Audit**:
   - Crop 5.5% off the bottom-right edge preserving aspect ratio and resize via LANCZOS to `1080×1920` (or `2160×3840` in 4K).
   - **Remove generated backgrounds from all character plates** into transparent RGBA PNGs (`plates_rgba/*.png`) using border-seeded LAB color-distance floodfill (respecting thick black ink outlines) + enclosed background-hole cleanup (for legs/arms/benches) + `scipy.ndimage.binary_fill_holes` for close-up portraits (preserving 100% solid eyes, teeth, ink, and sweatpants) + 1px edge erosion/feathering and nearest-foreground color decontamination (zero pink/cream/maroon halos).
   - **Mandatory High-Contrast Checkerboard Cutout Audit**: Composite ALL RGBA cutouts onto a bright cyan/teal checkerboard contact sheet and inspect EVERY plate with the local image viewer before rendering. Fix any radial background glows, dark edge fringes, or clothing bleed immediately.

### Step 4: Unified PyCairo Backgrounds, Directional Focus Swipes, 60 fps Render & Watch Audit

Composite all transparent RGBA cutouts onto **100% consistent unified PyCairo studio backgrounds** at 60 fps via PyCairo + NumPy piped to FFmpeg (`libx264`, `-crf 18` for 1080p or `-crf 17` for 4K, `-pix_fmt yuv420p`) with **zero top progress bar**, **zero `@` handle**, and **rock-steady `scale=1.0` framing** (or forensically traced reference camera curves):

- **True 3-Layer Unified Studio Compositing**:
  - For pure-white form-correction reels, composite on crisp `#FFFFFF` with clean vector 3-dot bone/spine lines and floor-width bars.
  - For narrated/skit reels, render one continuous PyCairo backdrop per act (seamless gym wall + baseboard + floor, unified radial studio backdrop for dramatic turns, unified golden-cream sky/floor + drifting clouds + pastel rainbow **behind** the transparent RGBA Yetis for montages).
  - Layer sparkles, butterflies, comic impact bursts, and typography cleanly in front of the characters.
- **Directional Left/Right Whip-Pan Focus Swipes**:
  - For two-character skits and dialogue cutbacks, use smooth horizontal whip-pan focus transitions (`0.13s–0.30s`) combining horizontal motion blur, subtle rack-focus blur-to-sharp, and stereo-panned L→R / R→L whoosh SFX so both characters share one seamless room.
- **Anatomy & Motion Graphics**: Use `OPERATOR_MULTIPLY` translucent muscle/body-part tints (clamped cleanly below the neck so snow-white head/horns stay untinted), 3-dot joint/spine lines, floor-width bars, vector protractors with clear label padding, full-bleed split-screen comparisons, and bold `Inter Display` / `DejaVu Sans` callouts clearing Yeti's horns.
- **Mandatory Post-Render Video Watch Audit (AFTER Encoding Final MP4)**:
  - Extract a 20+ frame sequential strip directly from the final encoded `Post N.mp4` across the entire timeline PLUS targeted before/after pairs for every expression swap and major camera transition, and inspect EVERY frame with the local image viewer to verify unified backgrounds (zero seams across swipes), smooth cel motion, zero frame-to-frame jumps, zero alpha halos, zero decode artifacts, zero top bar, and zero `@` handles. If ANY frame fails, fix and re-render before delivery.

### Step 5: Verify, Present & Optional Google Drive Upload (User-Gated)

1. Mux the 60 fps video with the mastered stereo WAV (`-c:v copy -c:a aac -b:a 192k -ar 44100 -movflags +faststart`).
2. Verify resolution (`1080×1920` or `2160×3840`), exact `60/1` fps, duration, stereo audio, and zero decode errors via `ffprobe` / `ffmpeg -v error -i out.mp4 -f null -`.
3. Present the high-bitrate master MP4 from `apps/musclemaxx/exports/<slug>/` using the available file-delivery tool.
4. **STOP before uploading to Google Drive.** Only when the user explicitly instructs you to upload:
   - Encode a Drive-ready `< 6.5 MB` copy (e.g., `-crf 28` or `-crf 29`, `128k` AAC) if the master exceeds 6.5 MB.
   - Check existing `Post N.mp4` files inside `GetFitwithYeti`. When uploading a revised version, keep the previous live file unchanged unless the user separately approves archiving it as `Post N_vK.mp4`. Verify the destination and next version before any Drive write.
   - Back up clean plates into `Post N/assets` or move reference folders into `done` only when the user explicitly requests each action.

## Gotchas

- **NEVER upload videos, assets, or folders to Google Drive automatically**: Always render, audit, and present the MP4 in chat first, and wait until the user explicitly says to upload.
- **NEVER use stiff coaching jargon**: Always write in plain, simple everyday words (use **"tip"** instead of *"cue"*).
- **NEVER draw a top completion/progress bar, any `@` username overlay, or unmotivated synthetic zooms/jitter** on video frames.
- **NEVER spoil the payoff early or drag out the middle**: Keep hooks 4-layered on Frame 0, re-hook every 2–5s, and end right on the payoff.
- **NEVER skip the transparent RGBA checkerboard audit, side-by-side `yeti_master_sheet.png` consistency audit, or post-render MP4 frame-strip + swap-pair watch audit**: Catch halos, frame jumps, background drift, or swapped sleeve/wrap before delivery.
- **NEVER rely on Imagen's raw backgrounds across cuts/swipes**: Always extract transparent RGBA cutouts and composite onto unified PyCairo backdrops so rooms and lighting stay 100% consistent.
- **NEVER skimp on motion frames or hold static stills (>0.5s)**: Apply high-density pixel-locked cel in-betweens (or `3×2` sprite sheets + ECC face-only swaps) synced frame-accurately to spoken words and Foley SFX.
- **Never exceed `atempo=1.08`** and always check available workspace space before big asset batches.
