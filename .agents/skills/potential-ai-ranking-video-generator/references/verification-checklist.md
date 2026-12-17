# Deep Pass Verification Checklist for Ranking Videos

Use this checklist on every generated ranking video before delivering it to the user.

## 1. Frame Extraction Commands
Extract key frames using Remotion CLI:
```bash
# Example extraction for callouts, summary, and outro:
npx remotion still src/index.ts <CompositionName> stills/callout_1.png --frame=<callout_1_frame>
npx remotion still src/index.ts <CompositionName> stills/summary.png --frame=<summary_frame>
npx remotion still src/index.ts <CompositionName> stills/outro.png --frame=<outro_frame>
```

## 2. Visual Quality Standards
- [ ] **Pointers Dead-Center**: Every callout reticle (ring + dot) must land directly on the feature being described (e.g. ear curls, shaved fade, parting line).
- [ ] **Edge-Anchored Lines**: Dotted lines must connect from the box border to the reticle without passing through text or shooting into empty space.
- [ ] **Straight Vertical Drops**: Any feature positioned directly underneath its callout box must have a 90° straight vertical line drop.
- [ ] **Translucent Frosted Glass**: All callout badges must use `rgba(255, 255, 255, 0.12)` with `1.5px solid rgba(255, 255, 255, 0.35)` borders and `16px` backdrop-filter blur.
- [ ] **Zero Face Illustrations**: The model's face must be completely natural and photorealistic. No jawline vectors, rulers, or chevrons.
- [ ] **Character Outfit & Background**: Model wears a solid black crewneck T-shirt with transparent PNG cutout or clean dark background.
- [ ] **Karaoke Captions**: Subtitle words must light up in sky blue (`#70C5FF`) in synchronization with the spoken word.
- [ ] **Square App Icon**: The Potential AI app icon in the outro must be 1:1 square (e.g. 120×120 px with 28px border-radius) with no squishing or stretching.
- [ ] **Potential AI Exclusivity**: CTA must say "Comment POTENTIAL AI". No competitor names (e.g. Forma).
- [ ] **Bespoke Character Name**: The actor/model name must be a fictional or bespoke name (e.g. Julian Vane). Never use real celebrity names (e.g. Jacob Elordi).
