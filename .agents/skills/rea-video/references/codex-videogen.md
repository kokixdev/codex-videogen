# Rea-video inside Codex Video Studio

## Runtime

Run the workspace-local CLI through `scripts/rea-video.ps1`; this sets UTF-8 output, points model downloads at the workspace cache, and adds the bundled FFmpeg binaries. Install once with `scripts/install-rea-video.ps1`. Do not depend on a globally installed rea-video or the original Desktop checkout after setup.

Write breakdowns under `work/rea-analysis/<video-slug>/`. Typical entry points:

```powershell
.\scripts\rea-video.ps1 memory
.\scripts\rea-video.ps1 decompose .\path\to\reference.mp4 -o .\work\rea-analysis\reference --lang en
.\scripts\rea-video.ps1 summary .\work\rea-analysis\reference\breakdown.json
.\scripts\rea-video.ps1 review .\work\rea-analysis\reference
```

Follow the parent skill for image review, audio review, `apply-review`, report delivery, and uncertainty. If there is no configured VLM, continue with deterministic analysis and direct frame review. Never put API keys in the repo; use a private env file only when a VLM provider is configured.

## Motion-graphics reconstruction pass

The rea-video report establishes how each shot was made and where each edit occurs. For a Remotion rebuild, make a second motion pass before coding:

1. Record resolution, FPS, duration, and total frames. Keep all event times in frames; convert to seconds only for narration.
2. Build a shot map, then inspect dense frame bursts around each cut, transition, text entrance, object impact, cursor move, camera move, and exit. Use `rea-video tiles` for tight intervals and the extraction recipes in `recreate-video` for frame-by-frame samples.
3. Describe the visible layer stack per shot: background, footage/cutouts, shapes, text, callouts, masks, particles, captions, post-processing, and sound. Distinguish source pixels from overlays and state uncertain layer boundaries.
4. For each animated layer, record measured start/end frames, position, scale, rotation, opacity, crop/mask geometry, anchor point, z-order, easing or spring response, stagger, overlap, and loop behavior. Estimate only when the sampled frames support it; include confidence and evidence.
5. Put the machine-readable timeline in `motion-spec.json` using `motion-spec-template.md`. Keep a short `reconstruction.md` with shot intent, missing assets, fonts, and implementation notes.
6. Implement as reusable Remotion components using the current project's conventions. Use SVG for crisp vector marks and paths, CSS/Remotion interpolation for UI and typography, and the appropriate source assets or footage for embedded pixels. Load the `recreate-video` and Remotion skills before authoring.
7. Render representative stills and transition bursts, inspect them against the matching reference frames, fix geometry and timing, then render the full composition. Use `rea-video compare` for code-rendered layers when the source analysis supports it. Do not call a reconstruction exact until frame checks support that claim.

Use observed motion to choose interpolation or spring parameters; do not apply a fixed transition recipe to every reference. Preserve uncertain or source-dependent elements as labeled placeholders until the needed asset is available. Any paid generation step requires the user's explicit approval before execution.
