---
name: potential-ai-ranking-video-generator
description: Generate complete, broadcast-ready vertical ranking/tier-list videos (e.g. haircuts, fashion, aesthetics, fragrances, physiques) for Potential AI using Remotion, featuring bespoke AI character generation, dynamic horizontal glitch wipes, card drops, animated frosted-glass callout pointers, word-level synchronized karaoke captions, and an interactive verification loop.
---

# Potential AI Ranking Video Generator

Create high-production vertical (1080×1920 @ 30 FPS) ranking and tier-list videos branded for **Potential AI**. This skill encapsulates the complete pipeline: character asset generation, voiceover synchronization, dynamic motion graphics, and a rigorous visual verification loop.

---

## 📋 1. Interactive Intake & Clarification Loop

When the user requests a ranking video, gather or confirm the following inputs before generating:

1. **Ranking Topic & Items**:
   - What is being ranked? (e.g., Hairstyles, Fragrances, Beard Styles, Watches, Jawline Treatments, Outfits).
   - What are the items in each tier? (Typically D, C, B, A, and S-tier, ranked from lowest to highest).
2. **Model / Character Visuals**:
   - Did the user provide a reference image, or should one be generated?
   - **Default Character Style**: Realistic male or female model wearing a **clean solid black crewneck T-shirt** on a **transparent background (PNG cutout)** or solid neutral black background so lighting, color grading, and video backgrounds can be customized dynamically in Remotion.
3. **Script & Voiceover**:
   - Did the user provide a script, or should an engaging, hook-driven tier-list script be written?
   - **Model Name**: Always use a bespoke character name (e.g., *Marlon*, *Julian Vane*, *Marcus Vance*, *Elena Ray*). **NEVER use or mention real celebrity names (e.g., Jacob Elordi)**.
   - **2026 Looksmaxxing Language & Tone**:
     - Keep the language **simple, punchy, and culturally authentic**. Speak the language of short-form TikTok/Reels viewers.
     - **Required Terminology**: Use standard looksmaxxing community terms:
       * *Prey eyes* vs. *Hooded hunter eyes*
       * *Negative canthal tilt* vs. *Positive canthal tilt*
       * *Mouth-breather jaw* vs. *Forward growth* / *Mewing* / *Razor-sharp jawline*
       * *Glass skin* & *Barrier reset* (instead of dry dermatology jargon)
       * *Debloating* & *Hollow cheekbones*
       * *Ascend* / *Ascension*, *Cooked*, *Untuned*, *Mogger status*, *Genetic ceiling*
     - **STRICT PROHIBITION**: **NEVER use dry clinical/medical textbook jargon** (e.g., "hyoid bone", "periorbital area", "submental neck definition", "mandibular gonial angle"). Frame anatomical improvements in simple, visual, community-standard terms.
   - **Outro & CTA**: Must always be **"Comment POTENTIAL AI"** (never mention competitors like *Forma*).

---

## 🎨 2. Asset Generation Protocol

### A. Character & Item Imagery
- **Image Generation Prompt Guidelines**:
  - Model must wear a **simple, fitted black crewneck T-shirt**.
  - Background must be **clean transparent (PNG cutout)** or neutral studio black/dark charcoal (`#121214`).
  - Lighting must be high-end editorial studio lighting (diffused key light, subtle hair rim light).
  - Consistent facial identity across all ranked variants.
- **CRITICAL AESTHETIC RULE — NO FACE ILLUSTRATIONS**:
  - **Julian Vane / The Model's face and hair must remain 100% natural, photorealistic, and untouched.**
  - **NEVER** draw vector overlays, biometric jawline sweeps, chin radar circles, brow guide lines, ear curvature brackets, or ascending chevrons on the person's face.
  - The clean character portrait is the star; motion graphics should surround and point to the features, never paint over them.

### B. App Store Assets
- Potential AI App Icon: Must be rendered at a **1:1 square aspect ratio** (e.g., `120×120 px` with `borderRadius: 28 px`). Never distort or squish into a non-square aspect ratio.
- Outro Comments Card: High-contrast dark frosted mobile card with genuine positive responses (e.g. `POTENTIAL AI ❤️`, `POTENTIAL AI 🔥`).

---

## 🎙️ 3. Audio & Voiceover Synchronization

1. **Voice Generation**:
   - Use ElevenLabs TTS (if API key available) or high-quality voiceover synthesis.
   - Tone: Confident, fast-paced, authoritative male or female narrator (e.g., "Adam" or "Antoni").
2. **Word-Level Subtitle Timestamps**:
   - Extract exact start and end frame numbers for each spoken word.
   - Render subtitles in bold uppercase condensed typography (e.g., Inter / Montserrat Black 900, `fontSize: 48-52 px`, `letterSpacing: 1px`).
   - Position: Centered horizontally at `y ≈ 1400–1450 px`.
   - **Karaoke Word Highlighting**: The active word currently being spoken glows in sky blue (`#70C5FF`) with a soft drop shadow (`0 0 16px rgba(112, 197, 255, 0.8)`), while unread words remain crisp white (`#FFFFFF`).

---

## ⚡ 4. Remotion Motion Graphics Architecture

All motion graphics are rendered in Remotion at **1080 × 1920 @ 30 FPS**.

### A. Dynamic Glitch / Scanline Wipe Transition
When transitioning between ranked items:
```tsx
const wipeProgress = interpolate(frame, [wipeStart, wipeEnd], [0, 100], clamp);
// Dynamic clip-path revealing next character from left to right:
clipPath: `polygon(0 0, ${wipeProgress}% 0, ${wipeProgress}% 100%, 0 100%)`
```
- During the wipe (duration: 16–18 frames), overlay horizontal scanline glitch lines, subtle chromatic aberration displacement ($\pm 6\text{px}$ RGB split), and audio transition whoosh.

### B. Tier List Board & Card Drops
- **Tier Rows**: S (Pink `#FF6080`), A (Orange `#FF9944`), B (Yellow `#FFD444`), C (Yellow-Green `#B4E85C`), D (Mint `#7AE88E`).
- **Slot Background**: Translucent frosted glass (`backgroundColor: 'rgba(255, 255, 255, 0.12)'`, `border: '1.5px solid rgba(255, 255, 255, 0.35)'`, `backdropFilter: 'blur(16px)'`).
- **Card Drop Animation**:
  - The evaluated item's thumbnail card glides into its slot with an organic spring pulse:
    ```tsx
    const slotPulse = spring({ frame: frame - dropFrame, fps: 30, config: { damping: 12, stiffness: 240 } });
    ```
  - Slot flashes with tier-colored radial glow (`boxShadow: 0 0 28px ${TIER_COLOR}`).

### C. Summary Scene Tier List Gliding & Shimmer
- At the summary scene (before the outro CTA), the tier list board glides from the left edge (`x: 48`) to canvas center (`x: 270`) and scales from $1.0\times$ to $1.35\times$.
- A diagonal specular shimmer line (`linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.7) 50%, transparent 80%)`) sweeps across all 5 ranked cards over 20 frames.

### D. Frosted-Glass Callout Boxes & Edge-Anchored Pointers
- **Callout Capsule Styling**:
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
  *(Zero black opaque background, no cyan vertical pills).*

- **Edge-Anchored Pointer Geometry**:
  All coordinates are native 1080p canvas space (**Scaling factor $S = 1.0$**; never multiply 1080p coordinates by 1.5).
  ```tsx
  const isTargetLeft = targetX < boxX;
  const boxHeight = c.text.includes('\n') ? 74 : 52;
  const boxWidth = 220;

  // If target is underneath the box, drop 100% straight vertical (90 degrees):
  const lineStartX = isTargetLeft
    ? boxX
    : Math.max(boxX + 24, Math.min(boxX + boxWidth - 24, targetX));
  const lineStartY = isTargetLeft ? boxY + boxHeight / 2 : boxY + boxHeight;
  ```
  - **Underneath Targets** (e.g. hair over ears, skin fade sides, shoulder line): Line drops **100% straight vertical** from the bottom edge of the capsule directly into the feature.
  - **Leftward Targets** (e.g. crown, middle part, forehead fringe): Line anchors to the left edge of the capsule and angles smoothly down-left.
  - **Reticle**: Concentric white circles (outer ring $r=14$, inner core $r=4.5$) with expanding radar ripple pulse.

---

## 🔍 5. The Mandatory Verification Loop (Deep Pass)

Before delivering any video, execute this verification protocol:

1. **CLI Frame Extraction**:
   Render verification stills for **every single callout moment**, the summary glide, and the outro CTA using Remotion CLI:
   ```bash
   npx remotion still src/index.ts <CompositionName> <output_path.png> --frame=<callout_frame>
   ```
2. **Visual Inspection Checkpoints (using `read_file`)**:
   - [ ] **Pointer Accuracy**: Does each reticle sit squarely on the physical feature being referenced? Does the line connect cleanly from the box edge without clipping text?
   - [ ] **No Face Drawings**: Is the character's face 100% natural, free of lines, sweeps, or biometric overlays?
   - [ ] **Capsule Styling**: Are all callout boxes translucent frosted glass matching the rank cards?
   - [ ] **Icon Aspect Ratio**: Is the Potential AI app icon in the outro perfectly square ($1:1$) and un-squished?
   - [ ] **Subtitles**: Does the active blue karaoke highlight match the exact word spoken in the voiceover?
   - [ ] **Branding & Copy**: Does the video say **"Comment POTENTIAL AI"**? (Zero mentions of Forma or Jacob Elordi).
3. **Automated Final Re-Render**:
   Render the full composition to `renders/<video-name>.mp4` and provide direct clickable `file://` links in the response.

---

## 🚫 Negative Rules & Guardrails
- **DO NOT** mention real celebrities (e.g. Jacob Elordi); use bespoke AI character names.
- **DO NOT** mention competitors (e.g. Forma); the CTA is exclusively **Potential AI**.
- **DO NOT** apply illustrations, rulers, radar sweeps, or biometric overlays onto the model's face or body.
- **DO NOT** multiply native 1080p coordinates by 1.5 (`const S = 1.0`).
- **DO NOT** deliver a video without rendering and inspecting still frames of all callouts.
