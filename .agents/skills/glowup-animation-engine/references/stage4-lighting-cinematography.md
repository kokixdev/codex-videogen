# 💡 Stage 4: Cinematic Lighting, Atmosphere, Camera Motion & Production Rendering

This specification governs the multi-point lighting environment, atmospheric particle dynamics, continuous mathematical camera motion, and production rendering pipelines for **"30 Days to Ascend"**.

---

## 🔦 1. The 4-Point Cinematic Lighting Engine

Lighting must never be flat or monochromatic. Every scene combines four distinct optical layers:

```
                  [KEY LIGHT: Warm Overhead Wash (#FFFBEB)]
                                     |
                                     v
   +-----------------------------------------------------------------+
   |                                                                 |
   |   [SPECULAR RIM]                     [FILL LIGHT: Tile Bounce]  |
   |   Chrome Faucets, Gold Rings         Cool Ambient (#E0F2FE)     |
   |   Beveled Mirrors, Lenses                                       |
   |                                                                 |
   |                         ( MARLON )                              |
   |                                                                 |
   |   [AMBIENT OCCLUSION & CONTACT SHADOWS]                         |
   |   Under Sink Cabinet, Bath Mat Seam, Croc Contact Soles         |
   +-----------------------------------------------------------------+
```

### A. 1. Key Light (Primary Illumination):
- **Source:** Overhead vanity sconce or ceiling canister fixture.
- **Color & Intensity:** Warm soft ivory wash (`#FFFBEB` to `#FEF3C7`), radial gradient falloff from `(540, 200)` outward, opacity 0.85.
- **Effect:** Casts soft downward highlights onto Marlon's shoulders, crown, and countertop slab.

### B. 2. Fill Light (Tile Ambient Bounce):
- **Source:** Light bouncing off high-gloss bathroom subway tiles.
- **Color & Intensity:** Cool mint/cyan ambient glow (`#E0F2FE` or `#F0FDF4`), linear horizontal gradient, opacity 0.30–0.40.
- **Effect:** Softens deep shadows on the underside of Marlon's chin, belly fold, and inner cabinet.

### C. 3. Ambient Occlusion & Deep Grounding Shadows:
- **Geometry:** Heavy dark elliptical shadow pools (`#030712`, opacity 0.65 to 0.85).
- **Placement:**
  - Directly under the base of the bathroom vanity cabinet (`y = 1460 to 1490`).
  - Directly beneath each of Marlon's Crocs (`cx = 370, cy = 1650` and `cx = 494, cy = 1650`).
  - Beneath the beveled front lip of the marble countertop.

### D. 4. Specular Highlights & Metallic Sheen:
- **Chrome Plumbing:** Pure white specular highlight lines (`#FFFFFF`, strokeWidth 2.5) along the upper curved spine of the gooseneck faucet and P-trap pipe.
- **Gold Jewelry:** 4-point diamond sparkle stars (`#FFFFFF`) with rotating scale on Marlon's rings and gold front teeth.
- **Mirror Bevels:** Diagonal 45-degree high-gloss glare bars across the glass.

---

## 🪰 2. Dynamic Atmospheric Life & Particle FX

### A. Multi-Layer Toxic Stink Gas:
Sinusoidal breathing clouds drifting around Marlon's shoulders and armpits:
```tsx
const stinkPulse1 = (Math.sin(frame * 0.08) + 1) / 2;
const stinkPulse2 = (Math.sin(frame * 0.05 + 1.2) + 1) / 2;

<g id="stink-cloud" opacity={stinkOpacity}>
  <ellipse cx="250" cy="480" rx={110 + stinkPulse1 * 25} ry={85 + stinkPulse2 * 20} fill="#22C55E" opacity="0.32" filter="url(#green-blur)" />
  <ellipse cx="290" cy="440" rx={95 + stinkPulse2 * 20} ry={70 + stinkPulse1 * 15} fill="#15803D" opacity="0.25" filter="url(#green-blur)" />
  <ellipse cx="210" cy="510" rx={75 + stinkPulse1 * 15} ry={60 + stinkPulse2 * 15} fill="#86EFAC" opacity="0.20" filter="url(#green-blur)" />
</g>
```

### B. Buzzing Pet Flies (Non-Repeating Lissajous Orbits):
Marlon's 3 loyal pet flies patrol erratic, realistic flight paths:
```tsx
// Fly 1 (Armpit Sentry)
const fly1X = Math.sin(frame * 0.16) * 48 + Math.cos(frame * 0.07) * 22;
const fly1Y = Math.cos(frame * 0.13) * 38 + Math.sin(frame * 0.09) * 16;
const wingFlap1 = (frame % 2 === 0) ? -1 : 1;

// Fly 2 (Crown Scout)
const fly2X = Math.cos(frame * 0.18 + 0.5) * 55 + Math.sin(frame * 0.06) * 18;
const fly2Y = Math.sin(frame * 0.14 + 0.3) * 42 + Math.cos(frame * 0.08) * 14;
```

### C. Celestial Relic Aura & Discovery Starbursts:
When unearthing ancient hygiene relics (e.g. Obama-era Old Spice), golden sunbeams burst outward:
```tsx
const rayCount = 12;
const rayRotation = frame * 1.5;
const rayPulse = 0.7 + Math.sin(frame * 0.2) * 0.3;

<g transform={`translate(${relicX} ${relicY}) rotate(${rayRotation})`} opacity={discoveryProgress * rayPulse}>
  {Array.from({ length: rayCount }).map((_, i) => (
    <polygon
      key={i}
      points="0,0 -25,-400 25,-400"
      transform={`rotate(${(i * 360) / rayCount})`}
      fill="url(#celestial-gold-grad)"
      opacity="0.35"
    />
  ))}
</g>
```

---

## 🎥 3. Continuous Mathematical Camera Controller

Hard jump cuts destroy immersion. All camera motion is governed by a unified mathematical controller:

```tsx
// Master Continuous Camera Controller
let camZoom = 1.0;
let camX = 0; // px horizontal pan
let camY = 0; // px vertical tilt

if (frame < 205) {
  // Beat 1: Wide establishing shot to medium focus
  camZoom = interpolate(frame, [0, 60, 205], [1.0, 1.05, 1.05], { easing: Easing.inOut(Easing.cubic) });
  camY = interpolate(frame, [0, 60, 205], [0, -30, -30], { easing: Easing.inOut(Easing.cubic) });
} else if (frame < 478) {
  // Beat 2: Zoom in tight for armpit sniff roast & comedic recoil
  camZoom = interpolate(frame, [205, 275, 478], [1.05, 1.30, 1.28], { easing: Easing.inOut(Easing.cubic) });
  camX = interpolate(frame, [205, 275, 478], [0, -45, -40], { easing: Easing.inOut(Easing.cubic) });
  camY = interpolate(frame, [205, 275, 478], [-30, -85, -80], { easing: Easing.inOut(Easing.cubic) });
} else if (frame < 665) {
  // Beat 3: Pan down and right for vanity sink cabinet excavation
  camZoom = interpolate(frame, [478, 520, 665], [1.28, 1.15, 1.18], { easing: Easing.inOut(Easing.cubic) });
  camX = interpolate(frame, [478, 520, 665], [-40, 60, 55], { easing: Easing.inOut(Easing.cubic) });
  camY = interpolate(frame, [478, 520, 665], [-80, -220, -210], { easing: Easing.inOut(Easing.cubic) });
}
```

### Stable Character Anchoring:
- Keep Marlon horizontally anchored at the exact same relative screen position (e.g. `left: 40%`) across narrative beats unless an intentional pan or crouch is active.
- Never let the character teleport horizontally between scenes.

---

## 🚀 4. Rock-Solid Production Rendering Runbook

Execute this 4-phase sequence for every master production delivery:

```
[Phase 1: Milestone Stills] ---> [Phase 2: Video Render] ---> [Phase 3: FFmpeg Mux] ---> [Phase 4: State Save]
  (renderStill x 5 frames)        (muted: true, jpeg)         (audio.wav copy video)       (character_dayX.json)
```

1. **Phase 1: Milestone Stills Verification (`renderStill`):**
   - Render key milestone frames (e.g. Frame 40 comment sticker, Frame 240 armpit sniff, Frame 360 nose pinch recoil, Frame 510 under-sink excavation, Frame 580 relic held, Frame 1700 HUD level-up).
   - Visually verify:
     - Arms are 100% attached to shoulders with zero gaps.
     - Hands have 4 distinct rounded cartoon knuckles and cylindrical gold rings (zero floating yellow cubes).
     - Vanity sink has marble countertop, chrome gooseneck faucet, soap dispenser, and P-trap pipe.
     - Foreground arms are layered in front of head/neck.
2. **Phase 2: Render Master Video (Muted Mode):**
   - In Remotion's `renderMedia`, ALWAYS set:
     - `muted: true` (completely prevents Windows temporary audio file locking `EBUSY` / `EPERM`).
     - `imageFormat: 'jpeg'`, `jpegQuality: 95`.
     - `concurrency: 2` (ensures rock-solid stability without exhausting system memory or port conflicts).
3. **Phase 3: FFmpeg Master Audio Muxing:**
   - Mux rendered video with master narration `audio/audio.wav`:
     ```bash
     ffmpeg -y -i "temp_video_muted.mp4" -i "audio/audio.wav" -c:v copy -c:a aac -b:a 192k -shortest "episode_YY_day_ZZ_glowup.mp4"
     ```
   - Copy master MP4 to both root episode directory and `video/` subfolder.
4. **Phase 4: Continuity State Persistence:**
   - Save `character_marlon_dayX.json` capturing the exact cosmetic progression, skin tone, stink opacity, and unlocked props for the next episode.
