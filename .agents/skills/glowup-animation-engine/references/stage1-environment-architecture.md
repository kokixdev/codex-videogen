# 🏛️ Stage 1: Environment, Surroundings & Setting Architecture

This specification governs the spatial construction, architectural credibility, material realism, and plumbing mechanics for **"30 Days to Ascend"** (starring Marlon).

---

## 🎯 The Core Law: Zero Floating Voids & Total Architectural Grounding
Never draw a character standing in an ambiguous blank canvas, solid flat color void, or disconnected abstract background. Every interior and exterior set MUST be engineered as a grounded, 3-dimensional physical space with true architectural proportions, realistic construction materials, and functional mechanical utilities.

---

## 📐 1. The 3-Tier Horizon & Grounding Grid (1080 × 1920)

Every environment must adhere to this standardized vertical division:

```
+-------------------------------------------------------------+ y = 0
|                                                             |
|   TIER 1: UPPER WALL & HORIZON (y = 0 to 1360)              |
|   - Ceramic subway tiles (120x60px) with mortar grout lines |
|   - Beveled vanity mirrors, wall sconces, exhaust vents     |
|   - Architectural crown molding at top (y = 0 to 40)        |
|                                                             |
+-------------------------------------------------------------+ y = 1360
|   TIER 2: ARCHITECTURAL BASEBOARD (y = 1360 to 1420)         |
|   - Solid mahogany/oak baseboard with top ogee lip          |
|   - Dark shoe molding along bottom seam                     |
+-------------------------------------------------------------+ y = 1420
|                                                             |
|   TIER 3: PERSPECTIVE FLOOR PLANE (y = 1420 to 1920)        |
|   - Converging slate/ceramic floor tile grid                |
|   - Vanishing point at (540, 1100) with log depth           |
|   - Plush memory foam bath mat directly under Marlon's feet |
|   - Deep contact shadows anchoring Crocs to the floor       |
+-------------------------------------------------------------+ y = 1920
```

### SVG Implementation for 3-Tier Horizon:
```tsx
{/* Tier 1: Wall & Tiles */}
<rect x="0" y="0" width="1080" height="1360" fill="#0F291E" />
<TileGridPattern width="1080" height="1360" />

{/* Tier 2: Baseboard Molding */}
<rect x="0" y="1360" width="1080" height="60" fill="#1C130D" />
<line x1="0" y1="1360" x2="1080" y2="1360" stroke="#3D2619" strokeWidth="4" />
<rect x="0" y="1410" width="1080" height="10" fill="#0A0705" />

{/* Tier 3: Converging Perspective Floor */}
<rect x="0" y="1420" width="1080" height="500" fill="#0A1812" />
{perspectiveLines.map((line, idx) => (
  <line key={idx} x1={line.x1} y1="1420" x2={line.x2} y2="1920" stroke="#162E23" strokeWidth="2.5" />
))}

{/* Contact Bath Mat & Drop Shadow */}
<ellipse cx="432" cy="1640" rx="340" ry="75" fill="#1E3A8A" stroke="#172554" strokeWidth="6" />
{/* Ambient Occlusion Footprint */}
<ellipse cx="370" cy="1650" rx="65" ry="24" fill="#030712" opacity="0.65" />
<ellipse cx="494" cy="1650" rx="65" ry="24" fill="#030712" opacity="0.65" />
```

---

## 🚰 2. Bathroom Vanity Sink Architecture & Plumbing Mechanics

Underneath the sink must NEVER be drawn as an isolated, floating wooden box or a cartoon void. It MUST be anchored to a full luxury bathroom vanity with upper countertop and functional under-sink plumbing:

### A. Upper Countertop Level (`y = 380` to `500`)
1. **Carrara Marble Countertop Slab:**
   - Crisp rectangular slab (`y = 380` to `500`, width 840px, centered or offset left).
   - Base color: Pure polished white `#F8FAFC` or `#F1F5F9`.
   - Subtle grey mineral veins (`#CBD5E1`, strokeWidth 1.5, wavy paths).
   - High-gloss beveled shine line along upper edge (`#FFFFFF`, strokeWidth 3).
2. **Undermount Porcelain Basin:**
   - Smooth curved basin curve with depth gradient.
   - Chrome pop-up drain stopper with drain hole circle and metallic rim.
3. **Chrome Gooseneck Swan-Neck Faucet:**
   - Tall arched gooseneck spout curving gracefully over the basin.
   - Polished chrome gradient (`#94A3B8` -> `#E2E8F0` -> `#F8FAFC` -> `#64748B`).
   - Spout aerator nozzle at tip with drip highlight.
   - Dual vintage hot and cold cross-handles ("H" and "C" caps) mounted on cylindrical bases.
4. **Countertop World Dressing (Props):**
   - **Soap Dispenser:** Translucent emerald/cyan antibacterial bottle with liquid line, internal dip tube, and chrome pump nozzle.
   - **Toothbrush Tumbler:** White ceramic cup holding two colorful toothbrushes with bristled heads and a tube of blue mint toothpaste with rolled-up bottom.

### B. Under-Sink Cabinet Interior (`y = 500` to `1480`)
1. **Cabinet Doors & Frame:**
   - Rich dark mahogany wood texture (`#2E1005` to `#451A0A`) with beveled raised panel molding.
   - Swung wide open at realistic perspective angles on heavy solid brass hinges (`#D97706`).
2. **Functional Chrome Plumbing:**
   - **Drain Tailpiece:** Chrome pipe descending straight down from the sink basin.
   - **Curved P-Trap:** Authentic J-bend / P-trap pipe with compression slip nuts and hex cleanout plug at the bottom curve.
   - **Braided Water Supply Lines:** Dual flexible braided stainless steel hoses curving from hot/cold wall shutoff angle stop valves (with red and blue oval handles) up into the faucet shank.
3. **Interior Grime & Relic Shelving:**
   - Wooden interior shelf lined with contact paper.
   - Cobwebs in upper corners with subtle opacity.
   - Authentic relics (e.g. vintage 2018 moldy sponge, rusty pipe wrench, petrified Obama-era Old Spice stick).
   - Empty circular dust ring imprint when relic is picked up.

---

## 🚿 3. Bathroom Shower Enclosure Standards

1. **Showerhead Geometry:**
   - Polished chrome overhead rainfall fixture mounted securely to tile wall or ceiling.
   - **STRICT PROHIBITION:** Never draw random angled sticks, stray rods, or disconnected grey lines poking into Marlon's shower cap or head.
   - Shower arm must be a continuous 90-degree bent pipe anchored to a chrome wall escutcheon flange.
2. **Water Stream Simulation:**
   - Clean parallel vertical water cascades (`strokeDasharray="6 14"`, animated with frame offset).
   - Particle mist layer and floor splash ripples (`<ellipse>` expanding with opacity fade).
3. **Glass Enclosure:**
   - Tempered glass shower screen with frosted lower privacy band and chrome stabilizing clamp bar.

---

## 🪞 4. Vanity Mirror & Lighting Fixtures

1. **Framing & Glass:**
   - High-end cherry wood or brushed champagne brass frame with mitered corners.
   - Subtle semi-transparent mirror tint reflecting the background tile grid in reverse.
   - Steam condensation layer around perimeter with clean circular wiped zone in center for character reflection.
2. **Hollywood Vanity Light Bar:**
   - 4-globe or 5-globe horizontal brushed nickel backplate.
   - Frosted opal glass spherical globes emitting soft warm radial light (`#FEF08A`, blur filter).
