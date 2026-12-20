// Every video in this studio, one line each. tools/new-video.mjs adds entries between the markers; you can also edit
// by hand. id: letters, digits and hyphens (it names the render: output/<id>.mp4).
//   frames, fps, width, height  the video's length and size (a replica copies its reference's)
//   ref    the reference video it copies (compare.mjs and check.mjs --ref read it)
//   sound  the soundtrack the render puts under it (made by sound.mjs)
//   gl     "angle" (or "swangle") for videos with 3D objects (WebGL)
// A delivered version is never edited: make the next one with  node studio/tools/new-video.mjs <id>-v2 --from=<id>.
import Example from "./videos/example/Video.jsx";
import Example3d from "./videos/example-3d/Video.jsx";
// @imports-end

export const FORMATS = { wide: [1920, 1080], vertical: [1080, 1920], square: [1080, 1080] };

export const VIDEOS = [
  { id: "example", component: Example, frames: 540, fps: 30, width: 1920, height: 1080 },
  { id: "example-3d", component: Example3d, frames: 90, fps: 30, width: 1920, height: 1080, gl: "angle" },
  // @videos-end
];
