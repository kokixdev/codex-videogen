import React from "react";
import { Composition } from "remotion";
import { VIDEOS, FORMATS } from "./videos.js";
import { Stage } from "./kit/index.js";

// One composition per entry in videos.js, each wrapped in the Stage (font, ink colour, background). Entries give
// frames/fps/width/height; older entries may give seconds and a format (wide, vertical, square) instead.
const wrapped = VIDEOS.map((v) => {
  const Video = v.component;
  const Wrapped = (props) => (
    <Stage background={v.background}>
      <Video {...props} />
    </Stage>
  );
  const fps = v.fps ?? 30;
  const [width, height] = v.width && v.height ? [v.width, v.height] : FORMATS[v.format ?? "wide"];
  const frames = v.frames ?? Math.round((v.seconds ?? 10) * fps);
  return { ...v, Wrapped, fps, width, height, frames };
});

export const RemotionRoot = () => (
  <>
    {wrapped.map((v) => (
      <Composition key={v.id} id={v.id} component={v.Wrapped} durationInFrames={v.frames} fps={v.fps} width={v.width} height={v.height} />
    ))}
  </>
);
