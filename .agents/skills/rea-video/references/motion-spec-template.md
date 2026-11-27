# Motion reconstruction spec template

Keep observations grounded in the reference. Use exact source frame numbers for measured events and mark estimated properties as estimates with confidence. Record the source FPS and resolution before converting seconds to frames.

```json
{
  "source": { "file": "reference.mp4", "width": 1080, "height": 1920, "fps": 30, "duration_frames": 900 },
  "scenes": [
    {
      "id": "scene-01",
      "start_frame": 0,
      "end_frame": 89,
      "transition_in": { "type": "cut", "duration_frames": 0 },
      "layers": [
        {
          "id": "title",
          "kind": "text",
          "content": "Observed copy",
          "bounds_px": { "x": 120, "y": 260, "width": 840, "height": 140 },
          "style": { "font_family": "estimate", "font_size_px": 84, "weight": 800, "fill": "#ffffff", "stroke": null },
          "animation": [
            { "property": "opacity", "keyframes": [{ "frame": 12, "value": 0 }, { "frame": 19, "value": 1 }], "easing": "ease-out", "confidence": 0.8 },
            { "property": "translateY", "keyframes": [{ "frame": 12, "value_px": 32 }, { "frame": 19, "value_px": 0 }], "easing": "ease-out", "confidence": 0.65 }
          ]
        }
      ],
      "audio_events": [],
      "evidence": ["frames 12-19", "shot_001 contact sheet"]
    }
  ]
}
```

Use additional fields when needed for masks, SVG paths, 3D transforms, camera movement, particles, motion blur, compositing, or responsive layout. Prefer frame-based keyframes and reusable components over a prose-only description. Record which layers are source footage, stills, vector/code graphics, or uncertain.
