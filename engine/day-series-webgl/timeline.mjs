// Coordinates in the composition are normalized, times are integer output frames.
export const plan = {
  fps: 60,
  referenceFps: 30,
  frameCount: 240,
  shots: [
    { id: "entry", start: 0, end: 84, index: "01", title: "First step.", note: "APPROACH / ESTABLISH" },
    { id: "contact", start: 84, end: 150, index: "02", title: "Make contact.", note: "DETAIL / PRESS" },
    { id: "release", start: 150, end: 240, index: "03", title: "Signal found.", note: "WIDE / RELEASE" },
  ],
  black: [[148, 150]],
  safe: [
    [0, 0, 1, 0.17],  // Persistent editorial lockup
    [0, 0.78, 1, 1],  // Persistent caption and footer
  ],
  cues: [
    { id: "heel", frame: 71, kind: "contact" },
    { id: "plant", frame: 76, kind: "contact" },
    { id: "switch", frame: 124, kind: "contact" },
  ],
  impacts: [{ cue: "switch", frames: 14, strength: 0.055 }],
};

const invariant = (condition, message) => { if (!condition) throw new Error(message); };
export const clamp = value => Math.min(1, Math.max(0, value));
export const ease = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
const isInt = value => Number.isSafeInteger(value);

export function validatePlan(spec = plan) {
  invariant(spec.fps === 60 && isInt(spec.referenceFps) && spec.referenceFps > 0 &&
    spec.fps % spec.referenceFps === 0, "Use 60 fps output and an integer native-frame ratio.");
  invariant(isInt(spec.frameCount) && spec.frameCount > 0 && spec.frameCount <= 10800,
    "Use 1–10800 output frames for an episode.");
  invariant(spec.frameCount % (spec.fps / spec.referenceFps) === 0, "Frame count must end on a native-frame boundary.");
  const shotIDs = new Set();
  let cursor = 0;
  for (const shot of spec.shots) {
    invariant(typeof shot.id === "string" && shot.id && !shotIDs.has(shot.id), "Duplicate or missing shot ID.");
    invariant(shot.start === cursor && isInt(shot.end) && shot.end > cursor, "Shot coverage must be contiguous and nonempty.");
    shotIDs.add(shot.id);
    cursor = shot.end;
  }
  invariant(cursor === spec.frameCount, "Shot coverage does not match frame count.");
  cursor = 0;
  for (const [start, end] of spec.black) {
    invariant(isInt(start) && isInt(end) && start >= cursor && end > start &&
      end <= spec.frameCount, "Black ranges must be ordered, nonoverlapping, and in bounds.");
    cursor = end;
  }
  for (const rect of spec.safe) {
    invariant(rect.length === 4 && rect.every(x => Number.isFinite(x) && x >= 0 && x <= 1) &&
      rect[0] < rect[2] && rect[1] < rect[3], "Invalid protected overlay rectangle.");
  }
  const cues = new Map();
  for (const cue of spec.cues) {
    invariant(typeof cue.id === "string" && cue.id && !cues.has(cue.id) && isInt(cue.frame) && cue.frame >= 0 &&
      cue.frame < spec.frameCount && !blackAt(cue.frame, spec), "Cue is duplicate or outside a visible frame.");
    cues.set(cue.id, cue);
  }
  const seen = new Set();
  for (const impact of spec.impacts) {
    invariant(cues.has(impact.cue) && !seen.has(impact.cue) && isInt(impact.frames) && impact.frames >= 4 &&
      impact.frames <= 24 && Number.isFinite(impact.strength) && impact.strength > 0 &&
      impact.strength <= 0.08, "Invalid or unbounded camera impact.");
    seen.add(impact.cue);
    const frame = cues.get(impact.cue).frame;
    invariant(frame + impact.frames <= shotAt(frame, spec).end &&
      !spec.black.some(([a, b]) => a < frame + impact.frames && b > frame),
    "Camera impact would overlap a cut or protected black.");
  }
  return spec;
}

export function shotAt(frame, spec = plan) {
  return spec.shots.find(shot => frame >= shot.start && frame < shot.end);
}

export function blackAt(frame, spec = plan) {
  return spec.black.some(([start, end]) => frame >= start && frame < end);
}

export function outputFrame(nativeFrame, spec = plan) {
  const frame = nativeFrame * (spec.fps / spec.referenceFps);
  invariant(isInt(nativeFrame) && frame >= 0 && frame < spec.frameCount, "Native frame is outside the timeline.");
  return frame;
}

export function effectIsClear(u, v, radiusU, radiusV, spec = plan) {
  if (![u, v, radiusU, radiusV].every(Number.isFinite) || radiusU < 0 || radiusV < 0) return false;
  const left = u - radiusU, right = u + radiusU, top = v - radiusV, bottom = v + radiusV;
  return left >= 0 && right <= 1 && top >= 0 && bottom <= 1 &&
    spec.safe.every(([x1, y1, x2, y2]) => right <= x1 || left >= x2 || bottom <= y1 || top >= y2);
}

export function sampleFrame(frame, spec = plan) {
  invariant(isInt(frame) && frame >= 0 && frame < spec.frameCount, "Frame is outside the timeline.");
  const shot = shotAt(frame, spec);
  const black = blackAt(frame, spec);
  let kick = 0;
  for (const impact of spec.impacts) {
    const delta = frame - spec.cues.find(cue => cue.id === impact.cue).frame;
    if (!black && delta >= 0 && delta < impact.frames) {
      const t = delta / impact.frames;
      kick += impact.strength * (1 - t) ** 3 * Math.cos(Math.PI * 3 * t);
    }
  }
  return { shot, progress: (frame - shot.start) / (shot.end - shot.start), black, kick };
}

// World-space ankle targets, independent of camera, with a heel-first transfer.
export function stanceAt(frame) {
  const advance = ease((frame - 29) / 42);
  const settle = ease((frame - 71) / 5);
  const lift = Math.sin(Math.PI * advance) * 0.14;
  return {
    hipX: -0.82 + 0.65 * ease((frame - 30) / 52),
    feet: [
      { x: -0.82 + advance * 0.85, y: lift, z: 0.17, roll: -0.24 * (1 - settle) * Math.sin(Math.PI * ease((frame - 29) / 63)) },
      { x: -1.01 + 0.46 * ease((frame - 74) / 21), y: 0.12 * Math.sin(Math.PI * ease((frame - 74) / 21)), z: -0.17, roll: 0 },
    ],
  };
}

validatePlan();
