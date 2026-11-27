# 🏃 Stage 3: Character Kinematics, Performance & Expressive Motion

This specification governs the Forward Kinematics (FK) mathematics, physics-based gesture blending, facial expressions, and comedic timing for **Marlon** in **"30 Days to Ascend"**.

---

## 🧮 1. 3-Joint Forward Kinematics (FK) Mathematics

In 2D SVG animation, rotating limbs using native SVG transforms guarantees perfect, distortion-free vector rendering without matrix shears or polygon tearing.

### Angle Convention:
- In SVG coordinates where $+Y$ points straight down:
  - $\theta = 0^\circ$ points straight down ($+Y$).
  - $\theta > 0^\circ$ rotates clockwise.
  - $\theta < 0^\circ$ rotates counter-clockwise.

### Forward Kinematics Coordinate Calculation:
For shoulder pivot $(x_0, y_0)$, upper arm length $L_1 = 118$px, and forearm length $L_2 = 108$px:
$$\begin{aligned}
x_1 &= x_0 + L_1 \cdot \sin(\theta_{\text{shoulder}}) \\
y_1 &= y_0 + L_1 \cdot \cos(\theta_{\text{shoulder}}) \\
\theta_{\text{world\_elbow}} &= \theta_{\text{shoulder}} + \theta_{\text{elbow}} \\
x_2 &= x_1 + L_2 \cdot \sin(\theta_{\text{world\_elbow}}) \\
y_2 &= y_1 + L_2 \cdot \cos(\theta_{\text{world\_elbow}})
\end{aligned}$$

---

## 📐 2. Standardized Pose Angle Library

Use these calibrated shoulder and elbow angles to execute Marlon's signature poses:

| Pose Name | Arm | Shoulder Angle ($\theta_s$) | Elbow Angle ($\theta_e$) | Hand Pose | Target / Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`idle_rest`** | Left / Right | $0^\circ$ | $0^\circ$ to $5^\circ$ | `fist` / `open` | Hanging naturally at sides with breathing sway |
| **`sniff_armpit`** | Left (Screen Left) | $+145^\circ$ | $+95^\circ$ | `open` / `cradle` | Upper arm raised high, hand resting behind head, armpit exposed |
| **`pinch_nose`** | Right (Screen Right)| $+69^\circ$ | $+106^\circ$ | `pinch` | Sweeps across chest in sharp V-bend directly to $(320, 345)$, nostrils clamped |
| **`reach_cabinet`**| Right | $-38^\circ$ | $+20^\circ$ | `reach` | Arm extended downward/forward into vanity cabinet |
| **`hold_relic`** | Right | $-25^\circ$ | $+145^\circ$ | `hold_deodorant`| Forearm folded upward, stick held high toward face with chalk sparkles |
| **`apply_deodorant`**| Right | $+75^\circ$ | $+85^\circ$ | `hold_deodorant`| Scrubbing stick across left armpit crater in rhythmic oscillation |
| **`fly_swat`** | Right | $-20^\circ \leftrightarrow +40^\circ$| $+45^\circ \leftrightarrow +110^\circ$| `open` | Sweeping fast swatting arcs through air |
| **`wave`** | Right | $+130^\circ$ | $+60^\circ \pm 20^\circ$ | `open` | High energetic wave to audience |
| **`hands_on_hips`**| Both | $\pm 35^\circ$ | $\mp 90^\circ$ | `fist` | Assertive or exasperated stance |

---

## 🫁 3. Multi-Harmonic Respiratory Physics

Marlon never stands static or frozen. A continuous multi-harmonic respiration loop runs continuously across every frame of every scene:

```tsx
// ~3.5 second natural cycle (105 frames at 30 FPS)
const breatheCycle = (Math.sin(frame * 0.06) + 1) / 2; // 0 to 1

// 1. Torso & Belly Expansion
const chestBreatheScaleY = interpolate(breatheCycle, [0, 1], [0.995, 1.015], {
  easing: Easing.inOut(Easing.quad),
});
const chestBreatheScaleX = interpolate(breatheCycle, [0, 1], [1.005, 0.995], {
  easing: Easing.inOut(Easing.quad),
});
const bellyBreathe = interpolate(breatheCycle, [0, 1], [-1.0, 2.2], {
  easing: Easing.inOut(Easing.quad),
});

// 2. Shoulder Elevation
const shoulderLiftY = interpolate(breatheCycle, [0, 1], [1.0, -2.5], {
  easing: Easing.inOut(Easing.quad),
});

// 3. Delayed Head Bob (Lagging Phase: 0.4 rad offset)
const headBreatheY = interpolate(Math.sin(frame * 0.06 - 0.4), [-1, 1], [1.0, -1.8]);
const headIdleTilt = Math.sin(frame * 0.03) * 1.2; // subtle +/- 1.2 degree tilt
```

---

## ⚡ 4. Physics-Based Gesture Blending (Zero 1-Frame Snaps)

Never snap or jump between poses within 1 frame. Every gesture must transition through continuous weight curves with anticipatory windup and follow-through:

```tsx
// Smooth Bézier Transition (15-20 frames transition)
const gestureProgress = interpolate(frame, [startFrame, startFrame + 18, endFrame - 15, endFrame], [0, 1, 1, 0], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
  easing: Easing.inOut(Easing.cubic),
});

// Damped Spring for Sudden Dynamic Impacts (e.g. Recoil / Swat)
const recoilSpring = spring({
  frame: frame - impactFrame,
  fps: 30,
  config: { damping: 14, stiffness: 120, mass: 0.8 },
});
```

---

## 🎭 5. Expressive Facial Rigging & Ocular Dynamics

### A. Parabolic 5-Frame Blinking Cycle:
Blinking occurs naturally every 70–90 frames with a rapid closure and smooth reopening:
```tsx
const blinkCycle = frame % 85;
const blinkProgress = interpolate(blinkCycle, [78, 81, 84], [0, 1, 0], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
  easing: Easing.bezier(0.25, 0.1, 0.25, 1),
});
const eyeScaleY = 1 - blinkProgress * 0.94;
```

### B. Narrative Gaze Tracking:
Eyes actively shift to track props, comment stickers, and the camera:
```tsx
// Eye pupil offset (clamped to socket bounds)
const pupilX = interpolate(frame, [0, 30, 80], [0, -4, 0], { easing: Easing.inOut(Easing.quad) });
const pupilY = interpolate(frame, [0, 30, 80], [0, -3, 0], { easing: Easing.inOut(Easing.quad) });
```

### C. Standard Facial Expressions:
- **`neutral`:** Relaxed mouth slit, neutral unibrow, steady gaze.
- **`shocked` / `relic_discovery`:** Wide dilated pupils, unibrow arched high, jaw dropped open showing tongue and gold teeth gap.
- **`disgusted` / `sniff_recoil`:** Brow furrowed downward, eyes squinched shut, mouth twisted in open gag with trembling teeth.
- **`smile` / `level_up`:** High arched cheeks with blushing circles, wide toothy grin displaying gleaming gold teeth, sparkling eyes.
- **`cringe` / `maya_text`:** Uneven asymmetrical brow, lips pulled tight to one side in embarrassment, downward gaze.

---

## 🛑 6. The Anti-Static Dialogue Mandate (Physical Comedy Rule)

**Marlon must NEVER stand like a static cardboard cutout during spoken lines.**
Every 3.5 to 4 seconds, Marlon MUST execute an active physical comedy micro-action:
1. Swatting at buzzing flies with sweeping arm motions.
2. Glancing down suspiciously at his crusty tube socks.
3. Shivering with visceral tactile revulsion.
4. Scratching his stubble or tapping his chin.
5. Inhaling sharply with flared nostrils before recoiling.
