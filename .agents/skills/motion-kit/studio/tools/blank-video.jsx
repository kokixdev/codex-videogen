// A new video. Replace the scenes below with your own; the length and format are set in src/videos.js.
// Plan first (one idea per scene, scenes overlapping by about 0.5 s), then build one scene at a time and check stills.
// The building blocks are in src/kit (see the skill's references/building.md); the example video uses all of them.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Backdrop, Camera, Enter, Scene, THEME, Words, useUnit } from "../../kit/index.js";

export default function Video() {
  return (
    <AbsoluteFill>
      <Backdrop />
      <Scene from={0} to={4} fadeIn={0} fadeOut={0.5}>
        <Opening />
      </Scene>
      {/* <Scene from={3.5} to={8}> ... </Scene> */}
    </AbsoluteFill>
  );
}

function Opening() {
  const u = useUnit();
  return (
    <Camera zoom={[1.06, 1]} drift={[0, -6]}>
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <Words text="Your headline here" highlight="here" at={0.15} style={{ fontSize: 120 * u, fontWeight: 700, letterSpacing: -2 * u }} />
        <Enter at={1.2}>
          <div style={{ fontSize: 40 * u, color: THEME.muted, marginTop: 30 * u }}>A short line under it</div>
        </Enter>
      </AbsoluteFill>
    </Camera>
  );
}
