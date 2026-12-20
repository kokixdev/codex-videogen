// Everything a video needs, from one import:  import { Scene, Words, Enter, THEME, ... } from "../../kit/index.js";
// Replica helpers (frame-exact moves, measured paths, speed blur):  import { ramp, keys, track, Span } from "../../kit/replica.js";
// 3D (three.js):  import { Stage3D, Model } from "../../kit/three.jsx";   (only in videos with 3D: it loads three.js)
export * from "./motion.jsx";
export { THEME, BRAND } from "./theme.js";
export { FONT } from "./fonts.js";
