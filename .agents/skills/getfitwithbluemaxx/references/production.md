# BlueMaxx production and verification

## Authorized local assets

The original BlueMaxx pack is not included in this public repository. Obtain it from a user-authorized local or connected source and stage it under the episode's ignored `work/<slug>-qa/` directory. Preserve the original bytes. Inspect source before importing; do not run the archived Chromium renderer that disables its sandbox. Never commit the pack, source clips, private links, credentials, or generated media.

| Local file | Use |
| --- | --- |
| `assets/bluemaxx_char.py` | PyCairo ecorché figure. Match the selected pose to the action: `draw_standing_front`, `draw_standing_side`, `draw_squat_front`, `draw_squat_side`, `draw_bench_row_side`, `draw_grocery_side`, or `draw_overhead_press_side`. Inspect the actual parameter signatures before animation. |
| `assets/bluemaxx_organs.py` | PyCairo `draw_brain_profile`, `draw_heart`, and `draw_visceral_torso` for concept illustrations only. Label an anatomical abstraction where appropriate. |
| `assets/musclemaxx_logo.jpg` | Optional official outro art; use only when the supplied mark is verified. |

Keep open-joint contours, approximately 7.5-head proportions, defined hands/feet and an eyeless head. At 1080 px width, start with 1.6–2.0 px outside contours, 1.0–1.25 px fascia seams and 0.65–0.85 px striations. Restrict cobalt fills to the part being explained. Name the target muscle and check that the highlighted segment matches it.

## Preview, narration, and export

- Use PyCairo and Pillow (or an already verified compatible Cairo binding) to stream frames to FFmpeg. Render three or four representative frames before the full pass. Keep editable episode scripts under `apps/musclemaxx/projects/<slug>/`, source reference and QA under `work/<slug>-qa/`, and final local MP4s under `apps/musclemaxx/exports/<slug>/`. A clean clone can validate the public skill without the private pack.
- Use bold Inter or a verified compatible face, masked slide-up headings and short angled leader lines. For voice captions, use one short bottom-third chisel-tip line at a time, around y=1735 on a 1920 px frame, adjusted for platform overlays. Check contrast and safe margins at phone size, especially where bright limbs move behind text.
- When the approved offline MuscleMaxx voice wrapper is available, render the complete spoken script as one continuous original take (its supported Chatterbox Turbo stock voice on Apple Silicon, or a clearly labeled local system voice). Verify pronunciation, tempo, measured word/cue alignment, and the final mix. Natural pauses are fine; do not assume silence thresholds equal subtitle boundaries. Optional original non-musical micro-SFX should sit below narration. Do not reuse protected music from references or silently switch to another voice provider.
- Encode H.264 `yuv420p`, 1080×1920, 60 fps, `+faststart`; start at CRF 18 for the local master. If voiced, use AAC stereo, 44.1 kHz, about 192 kb/s. If silent, omit the audio stream. If a distinct smaller delivery copy is needed, adjust CRF while preserving native frame rate/size and confirm the actual attachment limit.
- Use `ffprobe` to confirm exact duration, size, frame rate, frame count and expected audio, and `ffmpeg -v error -i "<final.mp4>" -f null -` for a complete decode. Inspect hero poses, full rep, transitions, hands/feet, 1 fps contact sheet, and four native detail crops. For narrated output, listen to the decoded mix and compare cue timing; distinguish measured verification from listening unavailable in the render environment.
