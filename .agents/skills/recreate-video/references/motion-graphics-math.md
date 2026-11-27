# Mathematical Formulas & Geometry for Motion Graphics Recreations

## 1. Edge-Anchored Dynamic Callout Geometry

To guarantee pointer lines connect seamlessly from the outer boundary of a UI capsule without clipping through text:

```tsx
// Input parameters
const targetX = c.target.x;
const targetY = c.target.y;
const boxX = c.label.x;
const boxY = c.label.y;
const boxWidth = 220; // or measured capsule width
const boxHeight = c.text.includes('\n') ? 74 : 52;

// Decision rule
const isTargetLeft = targetX < boxX;

// Origin coordinates
const lineStartX = isTargetLeft
  ? boxX
  : Math.max(boxX + 24, Math.min(boxX + boxWidth - 24, targetX));

const lineStartY = isTargetLeft
  ? boxY + boxHeight / 2
  : boxY + boxHeight;

// Hypotenuse length for animated stroke-dashoffset draw-in
const lineLength = Math.hypot(lineStartX - targetX, lineStartY - targetY);
```

### Why this works:
1. **Vertical Drops (90°)**: If the target feature sits underneath the box (e.g. hair over ears, fade on temple), `lineStartX === targetX`, producing $\Delta x = 0$. The dotted line drops strictly vertical like broadcast TV infographics.
2. **Leftward Angular Lines**: If the target sits to the left (e.g. crown, forehead, chest), the line originates from the center of the capsule's left border.

---

## 2. Spring Physics Easing Configuration

For organic physical weight on UI cards and thumbnails:

```tsx
const springValue = spring({
  frame: currentFrame - triggerFrame,
  fps: 30,
  config: {
    damping: 12,    // Smooth dampening to avoid harsh oscillation
    stiffness: 240, // Responsive, high-energy snap
    mass: 0.8,      // Light, nimble card feel
  },
});
```

---

## 3. Dynamic Scanline Glitch Wipe

```tsx
const progress = interpolate(frame, [wipeStart, wipeEnd], [0, 100], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
  easing: Easing.bezier(0.2, 0.8, 0.2, 1.0),
});

// Incoming scene
const incomingStyle = {
  clipPath: `polygon(0 0, ${progress}% 0, ${progress}% 100%, 0 100%)`,
};
```

---

## 4. Specular Diagonal Shimmer

```tsx
const shimmerOffset = interpolate(frame, [start, end], [-100, 200], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});

const shimmerGradient = `linear-gradient(
  115deg,
  transparent ${shimmerOffset - 25}%,
  rgba(255, 255, 255, 0.65) ${shimmerOffset}%,
  transparent ${shimmerOffset + 25}%
)`;
```
