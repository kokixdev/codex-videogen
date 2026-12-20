---
name: musclemaxx-manga
description: Plan and render MuscleMaxx manga-style fitness consistency reels at 1080p and 60 fps. Use for year flips, rank progressions, carousels, side-by-side comparisons, race cards, and iOS widget reels.
---
# MuscleMaxx Manga Consistency Reel Studio

End-to-end production workflow for vertical 1080x1920 60fps viral Japanese Seinen manga fitness consistency reels for MuscleMaxx, including ideation, transparent character extraction, audio-synced rendering, visual keyframe auditing, and sequential Google Drive publishing.

From the repository root, use `python scripts/studio.py new musclemaxx <slug>` for a new editable project, and keep editable episode source in `apps/musclemaxx/projects/<slug>/`. Keep user-provided inputs and QA under `work/<slug>-qa/` and finished videos under the app's ignored `exports/<slug>/`. Do not commit them. Work with user-supplied or authorized footage, images, and audio; retain required credits. Private Drive references are configured at use time and are not included in this repo. Do not upload, archive, or move anything in Drive unless the user expressly asks for that specific action and destination.

## When to Use

- The user mentions `musclemaxx.manga`, `musclemaxx-manga`, or asks for a MuscleMaxx manga consistency reel.
- The user asks to ideate, generate, or upload the next sequential `Post N.mp4` into the `Musclemaxx.manga` Drive folder.
- The user requests any of the 6 proven MuscleMaxx manga formats (Beat-Drop Flip, F-to-S Rank Progression, Horizontal Sliding Rank Carousel with cockroach bait, Side-by-Side Excuse Roast, 3-Year Stacked Race + App Store CTA, or Dark-Mode iOS Home Screen Widget Flex).

## Core Workflow

### Step 1: Choose the Local Episode Name

1. Use the user's chosen episode slug and render locally by default.
2. If the user requests a numbered Drive delivery, verify access to their `Musclemaxx.manga` folder and check the highest existing `Post N.mp4` before selecting `Post (N+1).mp4`. Do not overwrite existing files.

### Step 2: Select Format, Hook, Years & Visual Twist

1. Always use `2026` as the "before" year and `2027` as the "ascended" year (`2027` vs `2026` vs `2025` for 3-year stacked races, and `2027` for single-year cards, carousels, and widgets).
2. Read the [format and asset reference](references/formats.md) for exact audio tracks, beat-drop timestamps, and layout specs across all 6 formats:

   - **Format 1: 2026 -> 2027 Beat-Drop Flip** (`sfx_ascend_flip.m4a`, 9.13s, drop at 3.33s)
   - **Format 2: F -> S Rank Progression** (`sfx_rank_progression.m4a`, 8.30s, S-Rank drop at 4.03s)
   - **Format 3: Horizontal Sliding Rank Carousel + Walking Cockroach** (`sfx_carousel_rank.m4a`, 6.16s, S-Rank drop at 3.72s)
   - **Format 4: Side-by-Side Excuse Roast** (`sfx_genetics_roast.m4a`, 8.19s OR `sfx_but_i_lift.m4a`, 9.96s with 3.00s drop)
   - **Format 5: 3-Year Stacked Race + App Store CTA** (`sfx_3year_race.m4a`, 8.36s, CTA cut at 5.85s)
   - **Format 6: Dark-Mode iOS Home Screen Widget Flex** (`sfx_ios_widget.m4a`, 7.10s)

3. Rotate formats so consecutive posts do not repeat the same template, and invent a fresh gym, protein, recovery, overload, or discipline hook and matching metrics each run.
4. On light-background formats, include the realistic scurrying cockroach retention hook (`draw_cockroach` in `scripts/manga_utils.py`) crawling across the bottom white margin (~0.20s to 2.90s) to drive watch-time and comments.

### Step 3: Download Brand Assets & Audio from `_Assets`

Use the local files below if staged. If the user has authorized access to their `Musclemaxx.manga/_Assets` folder, fetch only the required files into `work/<slug>-qa/downloads/`. These private assets are not bundled:

- Selected SFX `.m4a` track for the chosen format.
- `musclemaxx_curl_logo.jpg` (required for App Store CTA outros and iOS Home Screen widgets).
- `potential_ai_logo.jpg` (required for iOS Home Screen widgets).
- `manga_fallback_assets.zip` (only needed as fallback or for intermediate F-to-A rank stages).

### Step 4: Generate & Extract Seinen Manga Characters

1. Generate fresh black-and-white Japanese Seinen manga ink characters (1:1 aspect ratio) on a pure solid white `#FFFFFF` background with explicit prompt guidance to place the character in the lower 72% to 75% of the canvas with generous empty white headroom above the entire top of the hair so zero hair is cropped.
2. Cleanly extract transparent RGBA cutouts using `remove_white_bg_to_square` or `remove_white_bg_to_box` from the [Python render helpers](scripts/manga_utils.py) (OpenCV, NumPy, Pillow, FFmpeg). Always pass `cv2.FLOODFILL_FIXED_RANGE` so exterior flood-fill never leaks into jet-black hair, black gym apparel, or dark accessories.
3. If image generation is unavailable or fails, look for the authorized local `manga_fallback_assets.zip` or request it from the user. Extract only reviewed PNGs into the QA area and reuse the pre-extracted `rank_F..S_rgba.png` and `phys_F..S_rgba.png` cutouts.

### Step 5: Render 1080x1920 60fps MP4 & Build Audit Strip

1. Render the video at native `1080x1920`, `60fps`, `libx264` (`-crf 17 -pix_fmt yuv420p`) + `aac` (`128k`) muxed with the exact format SFX track using `open_ffmpeg` from `scripts/manga_utils.py` with verified local audio and a new local output path.
2. Always include muted `MuscleMaxx` branding in the bottom-right corner of consistency cards (and the real `musclemaxx_curl_logo.jpg` wherever an app icon or App Store CTA appears).
3. Save the rendered video to `apps/musclemaxx/exports/<slug>/`.
4. Verify stream specs via `ffprobe` (`1080x1920`, `60/1` fps, both `h264` and `aac` streams present).
5. Capture 3 representative milestone frames (early/cockroach, beat-drop/impact, and late/CTA climax) and assemble a 3-panel audit strip with 2px gray dividers using `build_audit_strip` in `scripts/manga_utils.py`.

### Step 6: Mandatory Visual Audit Before Upload

1. Inspect the 3-panel audit strip with the local image viewer before uploading.
2. Verify all 5 checks:

   - Zero head or hair clipping (generous headroom above hair).
   - Zero flood-fill leakage into black hair, tank tops, jackets, or accessories.
   - Correct years (`2026` before -> `2027` ascended; `2027/2026/2025` for 3-year races; `2027` for single-year cards).
   - Zero text/card/speed-line overlap and crisp legibility.
   - Muted `MuscleMaxx` watermark (and real logos where applicable) clearly visible.

3. If any defect appears, fix the script, re-render, and re-verify the audit strip before uploading.

### Step 7: Deliver, Then Optionally Upload

1. Present the audited local render using the available file-delivery tool and summarize the format, hook, and visual twist.
2. Upload a copy only if the user requests that upload and confirms the Drive destination. Recheck the folder and filename before writing; do not overwrite an existing post.
3. Share a verified Drive link only after confirming the upload actually succeeded.

## Gotchas

- **Flood-fill leakage into black hair or clothes:** Never call `cv2.floodFill` without `cv2.FLOODFILL_FIXED_RANGE`. Without it, OpenCV compares neighbor-to-neighbor gradients and can bleed across anti-aliased edges into black hair or dark clothing.
- **Sequential string replacement on years:** Never replace `"2025"` with `"2026"` before replacing `"2026"` with `"2027"`, or both labels become `"2027"`. Replace `"2026"` -> `"2027"` first, then `"2025"` -> `"2026"`, or set year strings explicitly per section.
- **Hair crown cropping in generated images:** If an image generation output touches or crops the top edge of the hair, regenerate with explicit phrasing ("positioned in the lower 72% of the canvas with massive empty white headroom above the hair") rather than shipping a cropped head.
- **3-panel audit strip optical illusion:** Always separate panels in the verification strip with a 2px gray divider so adjacent carousel edge medals do not appear merged across panel borders.
