// Replica helpers. Everything here counts in FRAMES of the video (the F numbers on the study sheets), not seconds, so
// the code reads like the breakdown: "the title slides in from F12 to F30 on cubicOut". Positions are pixels of the
// video's frame (1920 x 1080 for a wide video), measured on the reference with measure.mjs.
//
//   const f = useCurrentFrame();                              // the frame being drawn (absolute, inside <Span> too)
//   ramp(f, 12, 30, -400, 0, "cubicOut")                      // a move from F12 to F30
//   keys(f, [[12, -400, "cubicOut"], [30, 0], [80, 0, "expoIn"], [92, 1500]])   // keyframes, like After Effects
//   settle(f, 40, 0.6, 1, { zeta: 0.45, w: 0.32 })            // a spring (measure.mjs --fit prints the numbers)
//   const X = track([[78, 1621], [80, 1402.5], [84, 1188] ...]);  X(f)   // a path through measured points
//   <Span from={75} to={149}> ... </Span>                     // a scene that exists only on those frames
import React, { useId } from "react";
import { useCurrentFrame, delayRender, continueRender, cancelRender, staticFile } from "remotion";
import { EASES, bezier, springX } from "./curves.js";

export { EASES, bezier, springX };

const curveOf = (c) => {
  if (typeof c === "function") return c;
  if (Array.isArray(c)) return bezier(...c);
  if (EASES[c]) return EASES[c];
  throw new Error(`unknown curve "${c}". Use one of: ${Object.keys(EASES).join(", ")}, or [x1, y1, x2, y2] for a bezier`);
};

/** The value at frame f of a move from `from` (at frame a) to `to` (at frame b). Before a: from. After b: to.
 *  a and b may be fractions of a frame (measure.mjs --fit finds moves that start between frames). */
export function ramp(f, a, b, from, to, curve = "cubicInOut") {
  const p = b === a ? (f >= b ? 1 : 0) : Math.min(1, Math.max(0, (f - a) / (b - a)));
  return from + (to - from) * curveOf(curve)(p);
}

/** Keyframes, like an animation app: [[frame, value, curve to the next key], ...]. Holds the first value before the
 *  first key and the last value after the last. Values can be numbers only (one keys() per property). */
export function keys(f, list) {
  if (f <= list[0][0]) return list[0][1];
  for (let i = 0; i < list.length - 1; i++) {
    const [a, va, c = "linear"] = list[i];
    const [b, vb] = list[i + 1];
    if (f <= b) return ramp(f, a, b, va, vb, c);
  }
  return list[list.length - 1][1];
}

/** A spring from `from` to `to` that starts at frame a (overshoots when zeta < 1). measure.mjs --fit prints the
 *  zeta and w that match a measured move. */
export function settle(f, a, from, to, { zeta = 0.5, w = 0.3 } = {}) {
  return from + (to - from) * springX(f - a, zeta, w);
}

/** A smooth path through measured points [[frame, value], ...] (monotone cubic: it never overshoots between
 *  points). Make it once, outside the component: const X = track([...]); then X(f) on every frame. */
export function track(points) {
  const pts = [...points].sort((p, q) => p[0] - q[0]);
  const n = pts.length;
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  if (n === 1) return () => ys[0];
  const d = [], m = new Array(n);
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let lo = 0, hi = n - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (xs[mid] <= x) lo = mid;
      else hi = mid;
    }
    const h = xs[hi] - xs[lo], t = (x - xs[lo]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[lo] + (t3 - 2 * t2 + t) * h * m[lo] + (-2 * t3 + 3 * t2) * ys[hi] + (t3 - t2) * h * m[hi];
  };
}

/** Shows its children only on frames from..to (both included). Inside, useCurrentFrame() is still the video's frame,
 *  so every number stays a reference frame number. */
export function Span({ from = 0, to = Infinity, children }) {
  const f = useCurrentFrame();
  return f >= from && f <= to ? React.createElement(React.Fragment, null, children) : null;
}

/** How fast a value moves at frame f, in px per frame: speed((f) => ramp(f, ...), f). */
export const speed = (fn, f) => fn(f + 0.5) - fn(f - 0.5);
/** How much motion blur a move needs: the blur (sigma, px) a camera with a half-open shutter would show at this speed.
 *  Nothing under 2 px per frame; at most `max`. Use it with <DirBlur>. */
export const speedBlur = (pxPerFrame, max = 12) => {
  const v = Math.abs(pxPerFrame);
  return v < 2 ? 0 : Math.min(max, 0.1732 * v);
};
/** Blur along x and/or y only (a motion blur for a fast slide). x, y: sigma in px, e.g. speedBlur(speed(X, f)). */
export function DirBlur({ x = 0, y = 0, children, style }) {
  const id = "dirblur" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const box = { position: "absolute", inset: 0, ...style };
  if (x < 0.05 && y < 0.05) return React.createElement("div", { style: box }, children);
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      "svg",
      { width: 0, height: 0, style: { position: "absolute" } },
      React.createElement("filter", { id, x: "-50%", y: "-50%", width: "200%", height: "200%", colorInterpolationFilters: "sRGB" }, React.createElement("feGaussianBlur", { stdDeviation: `${x} ${y}` })),
    ),
    React.createElement("div", { style: { ...box, filter: `url(#${id})` } }, children),
  );
}

/** The ink box of a text in a loaded font, in px from the start of the text on its baseline:
 *  { width (advance), left, right, top, bottom }. Use it to centre text on a measured centre or to space words. */
let ctx = null;
export function textBox(text, { family, size, weight = 400, letterSpacing = 0, italic = false }) {
  ctx = ctx || document.createElement("canvas").getContext("2d");
  ctx.font = `${italic ? "italic " : ""}${weight} ${size}px "${family}"`;
  ctx.letterSpacing = `${letterSpacing}px`;
  const m = ctx.measureText(text);
  return { width: m.width, left: -m.actualBoundingBoxLeft, right: m.actualBoundingBoxRight, top: -m.actualBoundingBoxAscent, bottom: m.actualBoundingBoxDescent };
}

/** Load a font file the person owns (put it in studio/public/fonts/). Call at the top of a file, outside components:
 *  const BRAND = localFont("Brand Sans", "fonts/BrandSans-Bold.otf", { weight: "700" });  then fontFamily: BRAND. */
export function localFont(family, file, { weight = "400", style = "normal" } = {}) {
  if (typeof FontFace === "undefined") return family;
  const handle = delayRender(`font ${family} ${weight}`);
  new FontFace(family, `url(${staticFile(file)})`, { weight, style })
    .load()
    .then((face) => {
      document.fonts.add(face);
      continueRender(handle);
    })
    .catch((e) => cancelRender(new Error(`Could not load the font ${file}: ${e.message}`)));
  return family;
}
