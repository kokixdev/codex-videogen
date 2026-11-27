---
name: recreate-video
description: Reverse-engineer and recreate any video or motion graphics sequence with frame-accurate fidelity using Remotion. Use when the user provides an inspiration/reference video or URL and wants an exact, polished recreation or a rebranded adaptation with advanced motion graphics, transitions, camera moves, and visual verification.
---

# Video & Motion Graphics Recreator (`recreate-video`)

An authoritative system for reverse-engineering, deconstructing, and recreating any reference video or complex motion graphics animation into a broadcast-ready Remotion composition.

This skill synthesizes all mathematical formulas, animation curves, UI architectures, and verification protocols proven across production recreations (e.g. tier-list ranking videos, dynamic glitch transitions, animated pointer callouts, and synchronized captions).

---

## 🔬 Phase 1: Deep Video Decomposition & Frame Extraction

For detailed production-method classification, material tracking, audio provenance, and shot-level evidence, first use the project-local `rea-video` skill and CLI. This skill supplies the Remotion implementation patterns; its sample transition recipes are options, not assumptions about the reference.

Never guess or approximate the animation by watching the reference video in real-time. Deconstruct it scientifically:

1. **Extract Media Metadata**:
   ```bash
   ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration,nb_frames -of json <reference_video.mp4>
   ```
   Determine:
   - Exact resolution (e.g., 720×1280 vs 1080×1920)
   - Native framerate (usually 30.00 FPS)
   - Total duration and exact frame count.

2. **Dense Keyframe Burst Extraction**:
   Extract dense visual samples at:
   - Regular intervals (every 1.0s or 0.5s for macro pacing)
   - High-frequency bursts (frame-by-frame at 30 FPS across transitions, wipes, card impacts, and callout pop-ins):
   ```bash
   ffmpeg -y -ss <timestamp> -i <reference_video.mp4> -frames:v 1 -update 1 <frame_name.png>
   ```

3. **Construct the Scene & Layer Cue Sheet**:
   Document the timeline in an explicit JSON timing specification:
   - Scene start & end frames.
   - Transition durations & types (wipe, slide, dissolve, glitch cut).
   - Audio beat & spoken word alignment.
   - Layer stack from back to front:
     1. Background (canvas / wall / environment / color / gradient)
     2. Main subject / character / product cutout
     3. Ambient / UI overlays (tier board, badges, headers)
     4. Feature callouts (capsules, reticles, pointer lines)
     5. Captions / subtitles (karaoke highlighted words)
     6. Post-processing (scanlines, grain, vignette, chromatic aberration)

---

## ⚡ Phase 2: Motion Graphics Reverse-Engineering

### 1. Dynamic Wipes & Transitions
- **Horizontal Scanline Glitch Wipe**:
  Reveals incoming scenes left-to-right using dynamic `clipPath`:
  ```tsx
  const wipeProgress = interpolate(frame, [wipeStart, wipeEnd], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.2, 0.8, 0.2, 1.0),
  });
  // Apply to incoming scene:
  clipPath: `polygon(0 0, ${wipeProgress}% 0, ${wipeProgress}% 100%, 0 100%)`
  ```
  - During the wipe (typically 14–18 frames), overlay horizontal scanline glitch slices (random strips of height 4–12px shifted $\pm 10–30\text{px}$) and RGB chromatic displacement ($\pm 6\text{px}$).

### 2. Spring Physics vs. Interpolation
- **Card Impacts & Drops**: Never use flat linear or ease-in-out interpolation for dropping cards or pop-ins. Use damped spring physics:
  ```tsx
  const pulse = spring({
    frame: frame - impactFrame,
    fps: 30,
    config: { damping: 12, stiffness: 240 },
  });
  // Scale overshoot from 1.15x down to settled 1.0x
  transform: `scale(${1 + (pulse - 1) * 0.12})`
  ```
- **Radial Glow Flash**: On impact, flash a radial glow with the element's accent color:
  ```tsx
  boxShadow: isImpacting ? `0 0 28px ${ACCENT_COLOR}, 0 4px 14px rgba(0,0,0,0.4)` : '0 2px 8px rgba(0,0,0,0.25)'
  ```

### 3. Summary Centering & Specular Sweeps
- When a side HUD element (e.g. tier list) glides to canvas center in a summary scene:
  - Interpolate horizontal position (`x: 48` to `x: 270` on 1080p canvas) with `Easing.bezier(0.16, 1, 0.3, 1)`.
  - Concurrently scale up ($1.0\times \to 1.35\times$).
  - Sweep an animated diagonal specular shimmer across all cards:
    ```tsx
    const shimmerProgress = interpolate(frame, [shimmerStart, shimmerEnd], [-100, 200], clamp);
    background: `linear-gradient(115deg, transparent ${shimmerProgress - 20}%, rgba(255, 255, 255, 0.6) ${shimmerProgress}%, transparent ${shimmerProgress + 20}%)`
    ```

---

## 🎯 Phase 3: The Callout & Pointer Precision Math

A common failure in motion graphics recreation is misaligned pointer lines shooting off-screen or cutting through text. Follow these strict mathematical laws:

### A. Coordinate System Law ($S = 1.0$)
- If the composition canvas is 1080×1920, all coordinates must be measured and entered directly in **native 1080p space**.
- **NEVER** multiply coordinates by a scale factor (e.g. `1.5`) when the coordinates were already calibrated for 1080p. Keep `const S = 1.0;`.

### B. Translucent Frosted Glass Capsule Styling
Avoid solid opaque black boxes or distracting cyan pills. Use modern frosted glass:
```tsx
backgroundColor: 'rgba(255, 255, 255, 0.12)',
backdropFilter: 'blur(16px)',
border: '1.5px solid rgba(255, 255, 255, 0.35)',
borderRadius: 14,
padding: '12px 24px',
boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
color: '#FFFFFF',
fontSize: 20,
fontWeight: 800,
letterSpacing: '2px',
textAlign: 'center',
whiteSpace: 'pre-line'
```

### C. Edge-Anchored Dynamic Line Geometry (90° Straight Vertical Drop)
Lines must connect from the outer capsule border to the feature target, with zero clipping through text:
```tsx
const isTargetLeft = targetX < boxX;
const boxHeight = c.text.includes('\n') ? 74 : 52;
const boxWidth = 220;

// Dynamic origin calculation:
const lineStartX = isTargetLeft
  ? boxX
  : Math.max(boxX + 24, Math.min(boxX + boxWidth - 24, targetX));
const lineStartY = isTargetLeft ? boxY + boxHeight / 2 : boxY + boxHeight;
```
- **Underneath Targets** (e.g., ears, side fade, shoulder): `targetX` aligns between the left and right border of the box, producing a **100% straight vertical (90°)** drop line (`lineStartX === targetX`).
- **Leftward Targets** (e.g., crown, middle part, bangs): Line anchors cleanly to the left edge of the capsule and angles down-left to the reticle.
- **Target Reticle**: Concentric rings (`r = 14`, inner dot `r = 4.5`) with an expanding radar pulse ring (`((frame - start) % 24) / 24`).

---

## 👤 Phase 4: Character & Subject Cleanliness

- **Zero Face Illustrations**: Unless the user explicitly asks for biometric HUD drawings, **do NOT draw on the character's face** (no contour sweeps, chin circles, or forehead lines). The human face and hair should remain 100% natural and photorealistic.
- **Model T-Shirt & Background Flexibility**:
  - Prefer generating subjects wearing a **solid black crewneck T-shirt**.
  - Prefer generating subjects with a **transparent background (PNG cutout)** or clean neutral black background so the background wall, gradient, or lighting can be changed dynamically in Remotion.

---

## 🎙️ Phase 5: Voiceover & Subtitle Synchronization

1. **Word-Level Precision**:
   - Audio and captions must never drift. Extract exact start and end frame numbers per word using forced alignment or whisper word timestamps.
2. **Active Word Karaoke Glow**:
   - Active word lights up in sky blue (`#70C5FF`) with `textShadow: '0 0 16px rgba(112, 197, 255, 0.8)'`.
   - Inactive words remain neutral white (`#FFFFFF`).

---

## 🏷️ Phase 6: Brand Re-skinning & Identity Rules

When recreating an inspiration video for a client or brand:
1. **Never Retain Competitor Branding**: Transcribe copy but replace all competitor marks, handles, and CTAs (e.g., replace *Forma* with *Potential AI*).
2. **Never Use Real Celebrity Names**: Replace real celebrities (e.g., *Jacob Elordi*) with bespoke character names (e.g., *Julian Vane*).
3. **Square 1:1 App Icons**: In closing CTAs, ensure app icons have a strict 1:1 square aspect ratio (`width === height`, e.g., 120×120 with 28px border-radius). Never allow image squishing.

---

## 🔍 Phase 7: The Mandatory Multi-Step Verification Loop (Deep Pass)

No video recreation is complete without frame verification. Follow this loop:

```mermaid
flowchart TD
    A["Render Full Remotion MP4"] --> B["Extract Stills at All Callouts & Transitions"]
    B --> C["Inspect Extracted Stills with read_file"]
    C --> D{"All Pointers, Text & Faces Perfect?"}
    D -- No --> E["Adjust Coordinates / Timing in JSON / TSX"]
    E --> A
    D -- Yes --> F["Deliver Final Video with Clickable Links"]
```

### Verification Checklist:
- [ ] **Pointers**: Does every reticle sit dead-center on the intended anatomical or product feature?
- [ ] **Line Angles**: Do lines drop cleanly without passing through capsule text?
- [ ] **Glass Capsules**: Are callout boxes translucent frosted glass matching UI cards?
- [ ] **Clean Portrait**: Is the model's face 100% natural and free of unwanted vector lines?
- [ ] **Subtitles**: Does the active word glow match the spoken word at every second?
- [ ] **Icon Aspect Ratio**: Is the app icon in the outro perfectly square ($1:1$)?
- [ ] **Branding & Audio**: Are all competitor references removed and audio natural with zero cutoffs?


