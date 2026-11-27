---
name: glowup-animation-engine
description: Master technical animation, cinematography, and rendering pipeline for "30 Days to Ascend" starring Marlon. Enforces 4 foundational production stages: Stage 1 Environment & Setting Architecture, Stage 2 Character Construction & Vector Anatomy, Stage 3 Character Kinematics & Expressive Performance, and Stage 4 Cinematic Lighting, Camera Choreography & Rendering.
---

# ⚙️ Master Glow-Up Animation & Cinematography Engine

This skill is the supreme technical specification and production runbook for **"30 Days to Ascend"**, starring **Marlon**.

Every single episode, scene, and asset generation MUST strictly execute the **4 Foundational Production Stages** in sequential order:

```
+---------------------------------------------------------------------------------------------------+
|                                  THE 4 PRODUCTION STAGES                                          |
+---------------------------------------------------------------------------------------------------+
|  STAGE 1: Environment & Settings Architecture (Grounding, Materials, Full Plumbing, 3D Depth)    |
|                                         ⬇                                                         |
|  STAGE 2: Character Construction & Vector Anatomy (3-Joint FK Rig, Volumetric Hands, Gold Rings)  |
|                                         ⬇                                                         |
|  STAGE 3: Character Movements & Kinematics (FK Angle Math, Respiration, Physical Comedy Blends)    |
|                                         ⬇                                                         |
|  STAGE 4: Cinematic Lighting, Atmosphere, Camera Motion & Production Rendering Runbook            |
+---------------------------------------------------------------------------------------------------+
```

Detailed technical modules are maintained in [`references/`](file:///C:/Users/myoun/Desktop/codex-videogen/.agents/skills/glowup-animation-engine/references/):
- 🏛️ [Stage 1: Environment Architecture](file:///C:/Users/myoun/Desktop/codex-videogen/.agents/skills/glowup-animation-engine/references/stage1-environment-architecture.md)
- 👤 [Stage 2: Character Construction & Anatomy](file:///C:/Users/myoun/Desktop/codex-videogen/.agents/skills/glowup-animation-engine/references/stage2-character-rigging.md)
- 🏃 [Stage 3: Character Kinematics & Motion](file:///C:/Users/myoun/Desktop/codex-videogen/.agents/skills/glowup-animation-engine/references/stage3-motion-kinematics.md)
- 💡 [Stage 4: Lighting, Atmosphere & Camera](file:///C:/Users/myoun/Desktop/codex-videogen/.agents/skills/glowup-animation-engine/references/stage4-lighting-cinematography.md)

---

## 🏛️ STAGE 1: Perfect the Environment, Surroundings & Settings

Never place Marlon in a blank canvas, floating void, or ambiguous abstract background. The environment must be fully established and architecturally grounded before the character acts.

### 1. The 3-Tier Horizon & Grounding System (1080 × 1920)
Every scene enforces a mathematically grounded vertical structure:
- **Tier 1: Upper Wall & Horizon (`y = 0` to `y = 1360`):**
  - High-detail architectural walls: glossy ceramic subway tiles (`120x60px`) with realistic `#CBD5E1` mortar grout, wainscoting, crown molding, cherry wood frames, warm vanity sconces with frosted globes.
- **Tier 2: Architectural Baseboard Molding (`y = 1360` to `y = 1420`):**
  - Solid dark mahogany baseboard separating wall from floor with top ogee lip, upright face, and bottom shoe molding. This establishes an undeniable horizontal horizon line.
- **Tier 3: Perspective Floor Plane (`y = 1420` to `y = 1920`):**
  - Slate/ceramic floor tiles with converging perspective grout lines radiating from vanishing point `(540, 1100)`, spaced with logarithmic distance compression.
- **Plush Grounding Bath Mat (Directly Under Marlon's Feet):**
  - Deep navy blue memory foam mat centered under feet (`cx = 432`, `cy = 1640`, `rx = 340`, `ry = 75`) with ribbed stitch lines and deep contact occlusion shadows directly beneath Croc soles.

### 2. Functional Vanity Sink Architecture & Plumbing Mechanics
Underneath the sink must NEVER be drawn as an isolated, severed box. It MUST be anchored to a full luxury bathroom vanity:
- **Upper Countertop Level (`y = 380` to `500`):**
  - **Carrara Marble Slab:** Pure white `#F8FAFC` slab with grey mineral veins (`#CBD5E1`) and high-gloss beveled shine line along upper edge (`#FFFFFF`, `strokeWidth="3"`).
  - **Undermount Porcelain Basin:** Smooth curved bowl with chrome pop-up drain stopper.
  - **Gooseneck Swan-Neck Faucet:** Arched chrome spout with spout aerator nozzle and dual vintage hot/cold cross-handles ("H" and "C" caps).
  - **Countertop Props:** Antibacterial foaming soap dispenser with chrome pump, ceramic tumbler holding two toothbrushes and a tube of blue mint toothpaste.
- **Under-Sink Cabinet Interior (`y = 500` to `1480`):**
  - **Cabinet Doors:** Rich dark mahogany doors swung wide open on heavy brass hinges (`#D97706`).
  - **Plumbing Mechanics:** Chrome drain tailpiece descending from basin into a curved chrome P-trap pipe with compression slip nuts and hex cleanout plug, braided stainless steel water supply hoses with red/blue shutoff angle valves.
  - **Interior Relic Shelf:** Lined wooden shelf with cobwebs in upper corners, 2018 moldy sponge, rusty pipe wrench, and vintage relics. Empty circular dust ring imprint when relic is picked up.

### 3. Shower Enclosure Standards
- Polished chrome overhead rainfall fixture mounted securely to tile wall/ceiling with 90-degree continuous pipe and wall flange.
- **STRICT PROHIBITION:** Never draw stray, angled, disconnected grey lines or pipes poking into Marlon's head or shower cap.

---

## 👤 STAGE 2: Perfect Character Construction & Vector Anatomy

### 1. Marlon's Canonical Identity & Uncompromised Lore
- **Name Rule:** Strictly **Marlon** (formerly Dale). NEVER use Dale in code, props, or audio.
- **Dirty Tube Socks Non-Negotiable Law:** Marlon's dirty white tube socks with faded red/blue stripes and crusty brown patches **ALWAYS REMAIN ON**. They stay on in the shower, under bath towels, in bed, and during gym workouts.
- **Facial Canon:**
  - Thick unbroken dark brown unibrow (`#1C140E`) with stray spikes.
  - Cluster of 3 angry pimples with inflamed red borders (`#DC2626`) and whitehead pus centers (`#FEF08A`).
  - Thick black spectacles (`#18181B`) with medical tape wrapped around bridge and diagonal lens glare.
  - Gold front teeth (`#EAB308`) with a prominent central gap.
  - Chin stubble dots (`#292524`) and twin curly crown hair antennas.
- **Physique:**
  - Drooping beer belly (`rx = 205`, `ry = 135`) resting over towel/short waistband, faint stretch marks, horizontal crease lines, and sparse coarse hair arrows (`^`).

### 2. Seamless 3-Joint Articulated Arm Rigging (`ArticulatedArm.tsx`)
Arms must NEVER be drawn as independent floating polygons, rigid sticks, or disconnected stumps:
- **Joint 1 (Glenohumeral Shoulder Pivot):** Left `(200, 410)`, Right `(440, 410)`. Smooth rounded deltoid cap (`r = 42`) merging seamlessly into the torso without black boundary seams or broken joints.
- **Joint 2 (Cubital Elbow Joint):** Distance $L_1 = 118$px. Fleshy overlap disc (`r = 38`) eliminating all gaps and creases when bent up to $150^\circ$. Forearm tapers from 80px to 66px.
- **Joint 3 (Radiocarpal Wrist Joint):** Distance $L_2 = 108$px. Seamless wrist overlap disc (`r = 33`) with skin shadow crease.

### 3. Volumetric Cartoon Hands & Real Metallic Gold Rings
Under NO circumstances should rings be drawn as floating yellow rectangles or disconnected cubes:
- **Gold Ring Geometry:** Cylindrical metallic bands wrapping around finger phalanges with dark gold underside rim (`#B45309`), bright core (`#FACC15`), specular glint line (`#FEF08A`), and diamond sparkle (`#FFFFFF`).
- **Standard Hand Poses:**
  - `fist`: 4 distinct rounded cartoon knuckle lobes, 3 wrapping gold bands, meaty folded thumb overlapping front.
  - `pinch`: Dedicated nose-pinching clamp with arched forefinger and thumb pad pressing firmly together to clamp nostrils shut with zero clipping.
  - `reach`: 4 spread cartoon fingers reaching forward/downward along arm axis (+Y) with gold rings.
  - `hold_deodorant`: Meaty grip wrapped around canister with 3 shiny gold rings and petrified chalk dust motes.
  - `open` / `point`: Clean cartoon fingers with knuckle creases.

### 4. Foreground Layering Priority (`<g id="foreground-arms">`)
- Any gesture touching or interacting with the face, chin, neck, or chest (`pinch_nose`, `apply_deodorant`, `hold_relic`, `eating`, `shaving`) MUST be rendered in `<g id="foreground-arms">` placed strictly AFTER `<g id="head-group">`.
- This guarantees arms, forearms, and hands are 100% in front of the chin and neck with zero clipping.

---

## 🏃 STAGE 3: Perfect Character Movements, Kinematics & Expressions

### 1. Calibrated Forward Kinematics (FK) Angle Library
Angles in SVG coordinates where $\theta = 0^\circ$ points straight down ($+Y$):

| Pose Name | Arm | Shoulder Angle ($\theta_s$) | Elbow Angle ($\theta_e$) | Hand Pose | Target / Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`idle_rest`** | Left / Right | $0^\circ$ | $0^\circ$ to $5^\circ$ | `fist` / `open` | Hanging naturally at sides with breathing sway |
| **`sniff_armpit`** | Left | $+145^\circ$ | $+95^\circ$ | `open` / `cradle` | Arm raised high, hand behind head, head tilted $+15^\circ$ into armpit |
| **`pinch_nose`** | Right | $+69^\circ$ | $+106^\circ$ | `pinch` | Sharp V-bend directly to $(320, 345)$, nostrils clamped shut |
| **`reach_cabinet`**| Right | $-38^\circ$ | $+20^\circ$ | `reach` | Arm extended downward/forward into vanity cabinet |
| **`hold_relic`** | Right | $-25^\circ$ | $+145^\circ$ | `hold_deodorant`| Forearm folded upward, stick held high toward face with chalk sparkles |
| **`apply_deodorant`**| Right | $+75^\circ$ | $+85^\circ$ | `hold_deodorant`| Scrubbing stick across left armpit crater in rhythmic oscillation |
| **`fly_swat`** | Right | $-20^\circ \leftrightarrow +40^\circ$| $+45^\circ \leftrightarrow +110^\circ$| `open` | Sweeping fast swatting arcs through air |

### 2. Multi-Harmonic Respiratory Physics
Marlon never stands static. Respiration runs continuously across every frame:
- Torso scale: `scaleY: 0.995` to `1.015`, `scaleX: 1.005` to `0.995`.
- Belly sag: `-1.0` to `+2.2`px.
- Shoulder elevation: `+1.0` to `-2.5`px.
- Delayed head bob: Trailing chest by 0.4 rad offset.

### 3. Physics-Based Gesture Blending (Zero 1-Frame Snaps)
- Never switch gestures in a single frame.
- Continuous Bézier interpolation (`Easing.inOut(Easing.cubic)`) over 15–20 frames for smooth gesture transitions (`weight: 0.0 -> 1.0 -> 0.0`).
- Damped springs for sudden comedic reactions (`damping: 14`, `stiffness: 120`).

### 4. The Anti-Static Physical Comedy Mandate
- Marlon CANNOT stand static during spoken lines.
- Every 3.5 to 4 seconds, trigger an active physical gag: fly swatting, looking at dirty tube socks, shivering with revulsion, nose pinching, or twitching.

---

## 💡 STAGE 4: Perfect Cinematic Lighting, Atmosphere, Camera & Rendering

### 1. The 4-Point Cinematic Lighting Engine
1. **Key Light (Primary Overhead Wash):**
   - Warm soft ivory wash (`#FFFBEB`, radial falloff from ceiling, opacity 0.85).
2. **Fill Light (Tile Ambient Bounce):**
   - Cool mint/cyan ambient glow (`#E0F2FE` / `#F0FDF4`, horizontal gradient, opacity 0.35) softening under-chin and inner cabinet shadows.
3. **Ambient Occlusion & Grounding Shadows:**
   - Deep dark elliptical pools (`#030712`, opacity 0.65 to 0.85) under vanity cabinet base and directly under Croc soles.
4. **Specular Rim & Metallic Highlights:**
   - Pure white glint lines (`#FFFFFF`) along chrome faucet spines, P-trap curves, glasses rims, and gold ring diamond sparkles.

### 2. Dynamic Atmospheric Life & Particle FX
- **Volumetric Stink Clouds:** Sinusoidal multi-layer breathing clouds (`#22C55E`, `#15803D`, `#86EFAC`) with opacity pulsing.
- **Buzzing Pet Flies:** 3 loyal flies orbiting on non-repeating Lissajous paths ($x = \sin(t \cdot 0.16) \cdot 48 + \cos(t \cdot 0.07) \cdot 22$).
- **Celestial Relic Aura:** Radiating golden starburst sunbeams with pulsed opacity and floating chalk dust motes.

### 3. Continuous Mathematical Camera Controller
- Single continuous Bézier/cubic camera controller across all scenes.
- Damped spring zooms, pans, and tilts tailored to narrative beats.
- Zero jump cuts or horizontal character popping. Keep Marlon anchored at consistent screen position.

### 4. Rock-Solid Production Rendering Runbook
1. **Phase 1: Milestone Stills Verification (`renderStill`):**
   - Render key frames (e.g. Frame 40, 240, 360, 510, 580, 1700) to verify limb attachment, volumetric hands, vanity sink plumbing, and lighting.
2. **Phase 2: Render Master Video (Muted Mode):**
   - In Remotion's `renderMedia`, ALWAYS set `muted: true` to prevent Windows file locking bugs (`EBUSY` / `EPERM`).
   - Settings: `imageFormat: 'jpeg'`, `jpegQuality: 95`, `concurrency: 2`.
3. **Phase 3: FFmpeg Audio Muxing:**
   - Mux with master narration `audio/audio.wav`:
     ```bash
     ffmpeg -y -i "temp_video_muted.mp4" -i "audio/audio.wav" -c:v copy -c:a aac -b:a 192k -shortest "episode_YY_day_ZZ_glowup.mp4"
     ```
   - Copy master MP4 to root episode directory and `video/` subfolder.
4. **Phase 4: Continuity State Persistence:**
   - Save `character_marlon_dayX.json` for seamless progression into the next episode.

---

## ✅ Pre-Delivery Production Checklist

Before delivering any video, verify against this 10-point checklist:
- [ ] **Stage 1 (Environment):** 3-tier horizon intact (wall, mahogany baseboard, perspective floor, bath mat).
- [ ] **Stage 1 (Plumbing):** Full vanity sink with marble countertop, gooseneck faucet, soap, toothbrush cup, and under-sink P-trap.
- [ ] **Stage 1 (No Stray Geometry):** Zero stray angled rods, severed pipes, or floating boxes.
- [ ] **Stage 2 (Character Identity):** Character named Marlon; dirty tube socks with brown patches stay on.
- [ ] **Stage 2 (Seamless Limbs):** 3-joint FK arms with smooth deltoid caps and elbow overlap discs (no detached limbs).
- [ ] **Stage 2 (Volumetric Hands):** Rounded cartoon knuckles; cylindrical gold rings wrapping around fingers (zero floating cubes).
- [ ] **Stage 2 (Foreground Layering):** Gesturing arms rendered in `<g id="foreground-arms">` AFTER `<g id="head-group">`.
- [ ] **Stage 3 (Kinematics & Motion):** Multi-harmonic breathing active; FK angles match calibrated library; continuous gesture blending (no 1-frame snaps).
- [ ] **Stage 3 (Physical Comedy):** Active physical gags every 3.5–4 seconds (swatting, sniffing, shivering).
- [ ] **Stage 4 (Lighting & Cinematography):** 4-point lighting active; stink/fly particles animated; continuous camera controller; master video rendered with synced narration audio.
