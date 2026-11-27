# Potential AI face-analysis design system

## Visual identity

- Canvas: pure black (`#000000`) with a very subtle blue dot texture when it helps depth.
- Primary accent: soft clear blue (`#79aefb`); dark blue support (`#283b54`). Text is warm white (`#f3f5f2`) with restrained muted gray (`#a4aea8`). Use blue where older drafts used green.
- Cards and pills: translucent dark navy (`rgba(25, 43, 65, 0.40)`), thin cool-blue edge (`rgba(177, 211, 255, 0.52)`), gentle blur/saturation, low-contrast highlight, and restrained shadow. Keep enough opacity and contrast for small text.
- Overall feel: spacious, clean, high-contrast editorial graphics. Preserve intentional negative space. Avoid unnecessary top headers, file counters, frame labels, decorative borders, white cutout halos, and crowded overlays.
- Typography: large elegant serif numerals or short editorial titles; clean sans-serif for captions; small tracked mono labels for technical metadata. Use blue selectively to guide attention.

## Portrait and illustrations

- Prefer clean photographic cutouts with natural edge detail, no white outline or artificial sticker border.
- Frame the whole head with clear top headroom. When discussing eyes, brows, or beard, keep shoulders and enough upper torso visible to prevent an abrupt lower-face crop; place metrics in a free, low-contrast area of the clothing or canvas.
- Zoom toward the actual feature under discussion. Keep hairline, eyes, feature guide, and caption in safe areas throughout the move. Do not let the head touch or pass the top edge.
- Anchor every measurement line, point, bracket, or curve to measured landmarks from the portrait. Keep SVG coordinates and portrait transforms in one shared coordinate system where possible.
- Keep diagrams simple and feature-specific: eye contours follow lids and corners, brow guides trace the brow ridge, jaw/beard arcs follow the jaw edge. Do not decorate unrelated facial regions.

## Motion language

- Favor slow eased camera pushes and pans, continuous scale/position interpolation, soft crossfades, and staggered reveals.
- Lines should draw on with SVG stroke-dash animation. Reveal endpoint dots and bracket ticks with the line that they belong to; never pop a completed guide on in one frame.
- Animate cards, labels, numbers, and captions through opacity/position/scale over several frames. Coordinate their starts with the narration.
- Use a single intentional ease between compositions. Avoid sudden crop changes, one-frame text/guide flashes, abrupt portrait cuts, unrelated overlays, or several elements competing for the same focal area.
- Keep phone/CTA UI and measurement labels readable against black. The current approved closing line is “Potential AI measured your face like that,” unless the user supplies new copy.

## Approved reference

Use the final Post 1 composition and the supplied screenshots as the local style references. The reusable design source is `Post 1/src/CelebrityFaceAnalysisPost1.tsx` plus `Post 1/motion-spec.json`. The final video is useful for checking pacing and composition. Treat the source footage as out of scope unless the user explicitly asks to compare it.
