const fs = require('fs');

const skillPaths = [
  'C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Ready to Post Videos/glowup 30 days/skills/glowup-animation-engine/SKILL.md',
  'C:/Users/myoun/Desktop/codex-videogen/.agents/skills/glowup-animation-engine/SKILL.md'
];

const newSection1B = `### B. Rule of Seamless Limbs & Hefty Cartoon Volume (ZERO Thin Sticks Ever)
1. **Never draw arms as independent floating boxes/polygons or thin tapering splines.**
2. **Marlon's Hefty Volume Law:** Marlon is a chubby 300lb character. His limbs MUST match his heavy frame:
   - **Deltoid / Shoulder Connection:** 75px – 90px vertical anchor height at the shoulder joint.
   - **Upper Arm / Bicep:** 85px – 95px width across the muscle belly.
   - **Forearm:** 75px – 82px width at mid-forearm, tapering to 65px – 70px at wrist. **NEVER under 60px anywhere!**
   - **Hands:** Massive fleshy cartoon palms (width 55px – 65px), chunky cartoon fingers (thickness 16px – 18px), and 3 thick gold rings (\`#FACC15\` with \`#78350F\` border) on index, middle, and ring fingers.
3. In **both shirt and shirtless/towel modes**, every arm path MUST start directly from the anatomical shoulder pivots:
   - Left arm starts at \`M 188,416\`, flows over deltoid, down through thick forearm, and anchors at \`192,480\`.
   - Right arm starts at \`M 452,416\`, flows over deltoid, down through thick forearm, and anchors at \`450,480\`.
4. **Action Gesture Anatomy:**
   - \`point_sticker\`: Left arm has thick 88px bicep reaching up-left, 75px forearm, and an exaggerated, thick pointing index finger (width 18px, length 52px) pointing boldly at the comment sticker. Zero thin chopstick arms!
   - \`sniff_armpit\`: Right arm raises high in a dynamic 90px bicep flex with high elbow, 78px forearm curving behind head, exposed dark armpit crater with wavy stubble, and violent gagging comedy recoil.
   - \`apply_deodorant\`: Left arm raised to expose armpit (88px bicep, 74px forearm); Right arm bent across chest (92px bicep, 82px forearm) with meaty fist gripping Old Spice stick and rubbing with chalk trails and frost sparkles!
   - \`showSoap\`: Chunky 88px bicep and 78px forearm gripping Irish Spring soap bar with lather bubbles.
5. **Breathing Sync for Limbs:**
   The entire \`<g id="arms-group">\` MUST inherit the respiratory chest vertical translation:
   \`\`\`tsx
   <g
     id="arms-group"
     transform={\`scale(\${chestBreatheScaleX}, \${chestBreatheScaleY}) translateY(\${shoulderLiftY}px)\`}
     style={{ transformOrigin: '320px 480px' }}
   >
   \`\`\`
   This guarantees that when Marlon's chest expands and his shoulders rise/fall, the arms stay 100% physically joined to the torso with zero shearing or gaps.

---

## 🏛️ 1C. Rule of Grounded Environment & 3D Perspective (Zero Floating Void)

Every indoor or outdoor scene MUST feature full 3-tier architectural grounding so the viewer instantly understands where Marlon is standing:
1. **Tier 1: Upper Wall / Horizon (\`y = 0\` to \`y = 1360\`):**
   - Detailed wall treatment (e.g. mint/sage ceramic tile grid, large vanity mirror with rich cherry wood frame and brass corners, 4-bulb Hollywood vanity light bar with warm frosted globes, hanging towel rack).
2. **Tier 2: Architectural Baseboard Molding (\`y = 1360\` to \`y = 1420\`):**
   - Solid dark mahogany baseboard separating wall from floor with top bevel lip, upright face, and bottom shoe molding. This provides a crisp, undeniable horizontal horizon line.
3. **Tier 3: True Perspective Floor Plane (\`y = 1420\` to \`y = 1920\`):**
   - Slate/ceramic floor tiles with converging perspective grout lines radiating from a vanishing point (\`540, 1100\`), spaced with logarithmic distance compression.
4. **Plush Grounding Bath Mat (Directly Under Marlon's Feet):**
   - Centered directly under Marlon's Crocs (\`cx = 432\` or \`540\`, \`cy = 1640\`, \`rx = 340\`, \`ry = 75\`). Deep navy blue memory foam with ribbed stitch lines and dark contact shadows under each Croc sole.
   - **Result:** Marlon is 100% visibly, solidly standing on a plush mat on the floor.
5. **Side Staging for Furniture & Fixtures:**
   - Place major furniture (vanity counter, sink, desk) on the sides (\`x = 760\` to \`1080\` or \`x = 0\` to \`320\`) rather than slicing through Marlon's body at hip height.
6. **Dedicated Camera Cutaways for Investigations:**
   - When excavating cabinets or drawers (e.g. Scene 3 Under-Sink Excavation), use a dedicated close-up interior view (open cabinet doors, P-trap pipe, wooden shelf, relics) rather than cramming cabinet interiors under a standing full-body shot.`;

skillPaths.forEach(p => {
  if (fs.existsSync(p)) {
    let content = fs.readFileSync(p, 'utf8');
    const oldSectionStart = content.indexOf('### B. Rule of Seamless Limbs (Zero Detachment)');
    const nextSectionStart = content.indexOf('## 🫁 2. Respiratory Breathing Physics');
    if (oldSectionStart !== -1 && nextSectionStart !== -1) {
      content = content.substring(0, oldSectionStart) + newSection1B + '\n\n' + content.substring(nextSectionStart);
      fs.writeFileSync(p, content, 'utf8');
      console.log('Updated', p);
    } else {
      console.log('Markers not found in', p);
    }
  }
});
