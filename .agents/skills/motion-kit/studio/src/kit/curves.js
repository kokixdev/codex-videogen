// Easing curves, shared by the replica kit (inside videos) and measure.mjs --fit (in Node), so a curve the fit names is
// exactly the curve the video draws. Every curve maps progress p (0..1) to 0..1.

/** The same curve as CSS cubic-bezier(x1, y1, x2, y2) and the bezier handles in After Effects, Figma or Framer. */
export function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = (t) => ((ax * t + bx) * t + cx) * t;
  const Y = (t) => ((ay * t + by) * t + cy) * t;
  const dX = (t) => (3 * ax * t + 2 * bx) * t + cx;
  const fn = (p) => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    let t = p;
    for (let i = 0; i < 8; i++) {
      const e = X(t) - p;
      if (Math.abs(e) < 1e-7) return Y(t);
      const d = dX(t);
      if (Math.abs(d) < 1e-6) break;
      t = Math.min(1, Math.max(0, t - e / d));
    }
    let lo = 0, hi = 1;
    t = p;
    for (let i = 0; i < 50; i++) {
      const x = X(t);
      if (Math.abs(x - p) < 1e-7) break;
      if (x < p) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return Y(t);
  };
  fn.handles = [x1, y1, x2, y2];
  return fn;
}

const pow = (k) => [(p) => p ** k, (p) => 1 - (1 - p) ** k, (p) => (p < 0.5 ? 2 ** (k - 1) * p ** k : 1 - (-2 * p + 2) ** k / 2)];
const [quadIn, quadOut, quadInOut] = pow(2);
const [cubicIn, cubicOut, cubicInOut] = pow(3);
const [quartIn, quartOut, quartInOut] = pow(4);
const [quintIn, quintOut, quintInOut] = pow(5);
const C1 = 1.70158, C3 = C1 + 1;

/** Named curves (the usual animation-tool presets). "In" starts slow, "Out" ends slow, "InOut" does both. */
export const EASES = {
  linear: (p) => p,
  sineIn: (p) => 1 - Math.cos((p * Math.PI) / 2),
  sineOut: (p) => Math.sin((p * Math.PI) / 2),
  sineInOut: (p) => -(Math.cos(Math.PI * p) - 1) / 2,
  quadIn, quadOut, quadInOut,
  cubicIn, cubicOut, cubicInOut,
  quartIn, quartOut, quartInOut,
  quintIn, quintOut, quintInOut,
  expoIn: (p) => (p <= 0 ? 0 : 2 ** (10 * p - 10)),
  expoOut: (p) => (p >= 1 ? 1 : 1 - 2 ** (-10 * p)),
  expoInOut: (p) => (p <= 0 ? 0 : p >= 1 ? 1 : p < 0.5 ? 2 ** (20 * p - 10) / 2 : (2 - 2 ** (-20 * p + 10)) / 2),
  circIn: (p) => 1 - Math.sqrt(1 - p * p),
  circOut: (p) => Math.sqrt(1 - (p - 1) ** 2),
  backIn: (p) => C3 * p ** 3 - C1 * p ** 2,
  backOut: (p) => 1 + C3 * (p - 1) ** 3 + C1 * (p - 1) ** 2,
  // CSS keywords and After Effects' "Easy Ease"
  ease: bezier(0.25, 0.1, 0.25, 1),
  easeIn: bezier(0.42, 0, 1, 1),
  easeOut: bezier(0, 0, 0.58, 1),
  easeInOut: bezier(0.42, 0, 0.58, 1),
  easyEase: bezier(1 / 3, 0, 2 / 3, 1),
};

/**
 * A spring settling from 0 to 1 (overshoots and wobbles when zeta < 1). t: frames since it started; zeta: damping
 * ratio (1 = no overshoot, 0.3 = bouncy); w: stiffness as an angular speed in radians per frame. The same physics as
 * Remotion's spring(): stiffness = (w * fps)^2, damping = 2 * zeta * w * fps, mass 1.
 */
export function springX(t, zeta, w) {
  if (t <= 0) return 0;
  if (zeta >= 1) return 1 - Math.exp(-w * t) * (1 + w * t);
  const wd = w * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * w * t) * (Math.cos(wd * t) + ((zeta * w) / wd) * Math.sin(wd * t));
}
