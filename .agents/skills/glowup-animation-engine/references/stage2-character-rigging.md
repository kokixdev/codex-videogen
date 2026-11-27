# 👤 Stage 2: Character Construction & Vector Anatomy Rigging

This specification governs the anatomical geometry, hierarchical rigging, volumetric cartoon hands, and SVG layering for **Marlon** in **"30 Days to Ascend"**.

---

## 🎭 1. Marlon's Canonical Lore & Visual Identity

Marlon is drawn entirely in procedural vector SVG with warm cartoon tones and thick `#221C16` outlines (`strokeWidth="5.5"`).

### Non-Negotiable Lore Commandments:
1. **Name Rule:** The character's name is strictly **Marlon** (formerly Dale). NEVER use Dale in code, props, or metadata.
2. **The Dirty Tube Socks:** Marlon's dirty white tube socks with faded red/blue stripes and crusty brown soil patches **ALWAYS REMAIN ON**. They stay on in the shower, under bath towels, in bed, and during gym workouts. This is his non-negotiable emotional support filth.
3. **Facial Canon:**
   - **Unibrow:** Thick unbroken arched dark brown bar (`#1C140E`) bridging both eyes, with 3-4 unruly stray hair spikes.
   - **Pimple Cluster:** Triangle of 3 angry pimples across forehead and cheeks: dark red inflamed border (`#DC2626`), bright swollen red core (`#EF4444`), and glowing whitehead pus centers (`#FEF08A`).
   - **Spectacles:** Thick black rectangular frames (`#18181B`) with bridge wrapped in white adhesive medical tape, and a diagonal white specular glint across the right lens.
   - **Teeth:** Prominent gold front teeth (`#EAB308` with `#78350F` shadow) featuring an undeniable black central gap.
   - **Facial Hair:** Disheveled chin stubble dots (`#292524`) and twin curly hair antennas poking up from his crown.
4. **Physique & Silhouette:**
   - Pear-shaped cartoon physique: sagging beer belly (`rx = 205`, `ry = 135`) resting over towel/short waistband, faint curved stretch marks, horizontal crease lines, and sparse coarse hair arrows (`^`).

---

## 🦾 2. Seamless 3-Joint Articulated Arm Rigging (`ArticulatedArm.tsx`)

Arms must NEVER be drawn as independent floating polygons, rigid sticks, or disconnected stumps. Marlon utilizes a hierarchical 3-joint Forward Kinematics (FK) system:

```
        (Glenohumeral Shoulder Pivot)
                  (X0, Y0)
                     |
                 [Upper Arm: L1 = 118px]
                     |
           (Cubital Elbow Pivot)
                  (X1, Y1)
                     |
                 [Forearm: L2 = 108px]
                     |
          (Radiocarpal Wrist Pivot)
                  (X2, Y2)
                     |
              [Volumetric Hand]
```

### Anchor Coordinates:
- **Left Shoulder Pivot:** `(200, 410)`
- **Right Shoulder Pivot:** `(440, 410)`
- **Chest Center:** `(320, 480)`

### Joint Mechanical Rules:
1. **Joint 1: Shoulder Deltoid Cap:**
   - Smooth rounded deltoid cap (`r = 42`) rendered in the exact skin color (`#F5CCA6`).
   - Merges seamlessly into the torso without black boundary seams or broken joints.
2. **Joint 2: Elbow Overlap Disc:**
   - Located at distance $L_1 = 118$px along the upper arm vector.
   - Fleshy circular overlap disc (`r = 38`) that completely eliminates joint pinching, knife-edge creases, and interior gaps when bent up to $150^\circ$.
   - Forearm bulges naturally to 80px width at mid-muscle and tapers organically to 66px at the wrist.
3. **Joint 3: Wrist Overlap Disc:**
   - Located at distance $L_2 = 108$px along the forearm vector.
   - Fleshy circular disc (`r = 33`) with a subtle skin crease arc indicating wrist bend.

---

## 🖐️ 3. Volumetric Cartoon Hands & Metallic Gold Rings

### A. The Gold Ring Standard (Zero Floating Cubes)
Under NO circumstances should rings be drawn as floating yellow rectangles or disconnected cubes beside the fingers.
Every gold ring MUST be rendered as a cylindrical metallic band wrapping around the finger phalanx:
- **Dark Gold Underside Rim:** `#B45309` (adds depth and shadow).
- **Radiant Gold Body:** `#FACC15` (vibrant polished gold).
- **Specular Glint Line:** `#FEF08A` (high-gloss shine across the upper curve).
- **Diamond Sparkle Point:** `#FFFFFF` (brilliant 4-point glint reflecting light).

```tsx
const GoldRing = ({ cx, cy, rx, ry, rotate = 0 }) => (
  <g transform={`rotate(${rotate} ${cx} ${cy})`}>
    <ellipse cx={cx} cy={cy + 1} rx={rx} ry={ry} fill="#B45309" />
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
    <ellipse cx={cx} cy={cy - ry * 0.4} rx={rx * 0.7} ry={ry * 0.4} fill="#FEF08A" opacity="0.8" />
    <circle cx={cx - rx * 0.3} cy={cy - ry * 0.3} r="1.5" fill="#FFFFFF" />
  </g>
);
```

### B. Standard Hand Poses:
1. **`fist` Pose:**
   - 4 distinct rounded cartoon knuckle lobes (Index, Middle, Ring, Pinky) forming an organic arched silhouette.
   - 3 wrapping gold bands on Middle, Ring, and Pinky fingers.
   - Meaty cartoon thumb folded securely across the front with natural knuckle fold and cuticle line.
2. **`pinch` Pose (Dedicated Nose Clamp):**
   - Arched forefinger and opposing thumb pad pressing firmly together to clamp nostrils shut.
   - Curled knuckles and gold rings positioned behind the clamp.
   - Guarantees an unmistakable pinching silhouette when raised to the face.
3. **`reach` Pose (Excavation & Grasp):**
   - 4 spread cartoon fingers reaching forward/downward along the arm axis (+Y).
   - Gold rings visible on proximal phalanges.
   - Ideal for unearthing items from cabinets, reaching into drawers, or pointing into spaces.
4. **`hold_deodorant` / `hold_relic` Pose:**
   - Meaty cartoon fingers wrapped firmly around the cylindrical body of a prop.
   - Gold rings glinting against the prop surface.
   - Emits dust motes, chalk sparkle, or light rays depending on the prop state.
5. **`point` Pose:**
   - Extended index finger with subtle knuckle bevel and cuticle.
   - Middle, ring, and pinky curled into palm with gold rings.
6. **`open` Pose:**
   - 5 relaxed cartoon fingers in natural resting splay.

---

## 🥞 4. SVG Layering Priority & Foreground Layering

SVG renders strictly in document order (last element drawn = top layer). To prevent limbs from clipping underneath the chin, neck, or chest during gestures, the document structure MUST strictly follow this order:

```xml
<svg>
  <!-- 1. Background Environment -->
  <g id="environment-tier1-wall" />
  <g id="environment-tier2-baseboard" />
  <g id="environment-tier3-floor" />
  <g id="grounding-bath-mat" />

  <!-- 2. Character Base & Lower Body -->
  <g id="crocs-and-tube-socks" />
  <g id="legs" />
  <g id="towel-or-shorts" />
  <g id="belly-and-torso" />

  <!-- 3. Resting / Background Limbs -->
  <g id="background-arms">
    <!-- Non-gesturing arms hanging at sides -->
  </g>

  <!-- 4. Neck & Head -->
  <g id="neck-group" />
  <g id="head-group">
    <g id="face-base" />
    <g id="beard-stubble" />
    <g id="mouth" />
    <g id="nose" />
    <g id="eyes-and-glasses" />
    <g id="unibrow" />
    <g id="hair-and-pimples" />
  </g>

  <!-- 5. FOREGROUND ARMS & GESTURES (MANDATORY FOR FACE/TORSO INTERACTIONS) -->
  <g id="foreground-arms">
    <!-- Any arm performing pinch_nose, sniff_armpit, hold_relic, apply_deodorant, etc. -->
  </g>

  <!-- 6. Floating Props & Overlays -->
  <g id="atmospheric-stink-and-flies" />
  <g id="kinetic-captions-and-hud" />
</svg>
```

> [!IMPORTANT]
> Any gesture that touches or interacts with the face, chin, neck, or chest (`pinch_nose`, `apply_deodorant`, `hold_relic`, `eating`, `shaving`) MUST be rendered in `<g id="foreground-arms">` AFTER `<g id="head-group">`. Placing arms before the head or neck will cause the arm to disappear behind the jaw, creating the appearance of an amputated limb!
