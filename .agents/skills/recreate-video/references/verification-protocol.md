# Deep Pass Verification Protocol

Use this protocol to verify any recreated video or motion graphics sequence.

## 1. Frame Extraction Script Template

Save and run a python/bash script to render keyframes for every transition and callout:

```python
import subprocess, os

remotion_dir = r"C:\Users\myoun\Desktop\codex-videogen\remotion"
output_dir = r"C:\Users\myoun\Desktop\codex-videogen\stills"
os.makedirs(output_dir, exist_ok=True)

# List of critical inspection frames: (frame_number, file_name)
inspection_frames = [
    (150, "wipe_transition.png"),
    (250, "callout_pointer_1.png"),
    (520, "callout_pointer_2.png"),
    (1000, "callout_pointer_3.png"),
    (1550, "summary_gliding_tier_list.png"),
    (1650, "outro_cta_and_comments.png")
]

for frame, name in inspection_frames:
    out = os.path.join(output_dir, name)
    cmd = ["npx", "remotion", "still", "src/index.ts", "CompositionName", out, f"--frame={frame}"]
    subprocess.run(cmd, cwd=remotion_dir, shell=True)
    print(f"Extracted {name}")
```

## 2. Visual Checkpoints (Inspected via `read_file`)

1. **Reticle Landing**:
   - Check if the concentric circle reticle is centered on the intended physical or visual point.
   - If offset: Note pixel delta $\Delta x, \Delta y$ and adjust in JSON timing config.
2. **Dotted Line Cleanliness**:
   - Verify the line starts from the outer perimeter of the capsule.
   - If the target is directly below, confirm $\Delta x \approx 0$ (90° vertical drop).
3. **Typography & Text Bounds**:
   - Check that text has ample padding inside the capsule and does not clip.
   - Verify active karaoke subtitles match the spoken voiceover word.
4. **Subject Integrity**:
   - Verify character or product cutout has clean edges and no unwanted biometric drawings.
   - Verify model wears the required outfit (e.g. black T-shirt).
5. **App Icon & Branding**:
   - Confirm app icon is 1:1 square with smooth rounded corners.
   - Confirm CTA copy matches the exact client brand (e.g. "Comment POTENTIAL AI").
