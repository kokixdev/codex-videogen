// The motion kit: time, easing and the building blocks every video uses.
// - Times are in SECONDS, counted from the start of the <Scene> the component sits in (each scene restarts the clock).
// - Sizes are pixels for a 1080-px frame side and are multiplied by useUnit(), so one layout works in wide (1920x1080),
//   vertical (1080x1920) and square (1080x1080) videos.
// - Why the defaults are what they are: references/motion-basics.md in the skill.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { THEME } from "./theme.js";
import { FONT } from "./fonts.js";

// ---------------------------------------------------------------- time and easing
export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1), // entrances: quick start, long soft settle (most things)
  outSoft: Easing.bezier(0.25, 1, 0.5, 1), // a gentler entrance (big objects, wipes, highlights)
  inOut: Easing.bezier(0.65, 0, 0.35, 1), // moves from rest to rest: slow, fast, slow (glides, counters, bars)
  soft: Easing.bezier(0.42, 0, 0.58, 1), // very gentle in-out (camera zooms, fades)
  in: Easing.bezier(0.5, 0, 0.75, 0), // leaving (rare: prefer handing things on to the next scene)
  linear: Easing.linear,
};

export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const mix = (a, b, p) => a + (b - a) * p;
/** 0..1 between `at` and `at + dur` seconds, eased. */
export const progress = (t, at, dur, ease = EASE.out) => ease(clamp01((t - at) / Math.max(dur, 1e-6)));
/** Keyframes in seconds: keys(t, [[0, 0], [0.8, 1, EASE.out], [2, 1], [2.6, 0, EASE.inOut]]). The ease sits on the key it
 *  arrives at. Holds the first value before the first key and the last after the last. */
export const keys = (t, list) => {
  if (t <= list[0][0]) return list[0][1];
  for (let i = 1; i < list.length; i++) {
    const [t0, v0] = list[i - 1];
    const [t1, v1, ease = EASE.inOut] = list[i];
    if (t <= t1) return mix(v0, v1, ease(clamp01((t - t0) / Math.max(t1 - t0, 1e-6))));
  }
  return list[list.length - 1][1];
};

/** The time (seconds) at which an eased move from `at` over `dur` reaches `frac` (0..1) of its way: start what it
 *  drives (a colour change, a tick, a sound) exactly when it gets there. */
export const whenReaches = (frac, at, dur, ease = EASE.out) => {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 40; i++) {
    const m = (lo + hi) / 2;
    if (ease(m) < frac) lo = m;
    else hi = m;
  }
  return at + hi * dur;
};

const SceneCtx = createContext(null);
/** Seconds since the start of the current scene (or of the video). */
export const useTime = () => useCurrentFrame() / useVideoConfig().fps;
/** Length of the current scene in seconds (or of the whole video outside a scene). */
export const useSceneLength = () => {
  const ctx = useContext(SceneCtx);
  const { durationInFrames, fps } = useVideoConfig();
  return ctx ? ctx.dur : durationInFrames / fps;
};
/** 1 for a 1080-px short side. Multiply every size by it. */
export const useUnit = () => {
  const { width, height } = useVideoConfig();
  return Math.min(width, height) / 1080;
};
/** true for vertical videos (taller than wide): stack things instead of putting them side by side. */
export const useTall = () => {
  const { width, height } = useVideoConfig();
  return height > width;
};

// ---------------------------------------------------------------- structure
/** The base every video sits on: the font, the ink colour, the background. Root.jsx wraps each video in it. */
export const Stage = ({ children, background = THEME.bg }) => (
  <AbsoluteFill style={{ fontFamily: FONT, color: THEME.ink, background }}>{children}</AbsoluteFill>
);

/** A part of the video from `from` to `to` seconds. Inside it the clock starts at 0. Scenes may overlap: let the next
 *  one start 0.3-0.6 s before this one ends, so one hands over to the next instead of cutting to an empty frame. */
export const Scene = ({ from, to, fadeIn = 0.4, fadeOut = 0.4, children, style }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const f0 = Math.round(from * fps);
  const f1 = Math.min(durationInFrames, Math.round(to * fps));
  return (
    <Sequence from={f0} durationInFrames={f1 - f0} premountFor={fps}>
      <SceneCtx.Provider value={{ dur: (f1 - f0) / fps }}>
        <SceneFade fadeIn={fadeIn} fadeOut={fadeOut} style={style}>
          {children}
        </SceneFade>
      </SceneCtx.Provider>
    </Sequence>
  );
};
const SceneFade = ({ fadeIn, fadeOut, children, style }) => {
  const t = useTime();
  const dur = useSceneLength();
  const a = fadeIn > 0 ? progress(t, 0, fadeIn, EASE.soft) : 1;
  const b = fadeOut > 0 ? 1 - progress(t, dur - fadeOut, fadeOut, EASE.soft) : 1;
  return <AbsoluteFill style={{ opacity: Math.min(a, b), ...style }}>{children}</AbsoluteFill>;
};

/** A slow camera: a gentle zoom over the scene plus a constant drift (px per second), so the frame never stands
 *  still. zoom [1.06, 1] = a slow pull-out; [1, 1.05] = a slow push-in. */
export const Camera = ({ zoom = [1.05, 1], drift = [0, -6], at = 0, dur, ease = EASE.soft, origin = "50% 50%", children }) => {
  const t = useTime();
  const u = useUnit();
  const sceneLen = useSceneLength();
  const len = dur ?? sceneLen - at;
  const s = mix(zoom[0], zoom[1], progress(t, at, len, ease));
  return (
    <AbsoluteFill style={{ transform: `translate(${drift[0] * u * t}px, ${drift[1] * u * t}px) scale(${s})`, transformOrigin: origin }}>
      {children}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- entrances
/** Brings its children in: a rise of `y` px (or a slide of `x` px), a fade, optionally a scale and a blur that clear as
 *  it lands. `out` (seconds) fades it away again, for things that must leave before the scene ends. */
export const Enter = ({ at = 0, dur = 0.9, x = 0, y = 28, scale = 1, blur = 0, ease = EASE.out, out, outDur = 0.45, style, children }) => {
  const t = useTime();
  const u = useUnit();
  const p = progress(t, at, dur, ease);
  let op = progress(t, at, dur * 0.55, EASE.soft);
  let oy = 0;
  if (out !== undefined) {
    const q = progress(t, out, outDur, EASE.in);
    op *= 1 - q;
    oy = -14 * u * q;
  }
  const b = blur && p < 1 ? `blur(${(1 - p) * blur * u}px)` : undefined;
  return (
    <div style={{ opacity: op, transform: `translate(${(1 - p) * x * u}px, ${(1 - p) * y * u + oy}px) scale(${mix(scale, 1, p)})`, filter: b, ...style }}>
      {children}
    </div>
  );
};

/** A wipe: its children are uncovered from one side (left, right, top, bottom). */
export const Reveal = ({ at = 0, dur = 0.7, from = "left", ease = EASE.inOut, children, style }) => {
  const r = (1 - progress(useTime(), at, dur, ease)) * 100;
  const clip = { left: `inset(0 ${r}% 0 0)`, right: `inset(0 0 0 ${r}%)`, top: `inset(0 0 ${r}% 0)`, bottom: `inset(${r}% 0 0 0)` }[from];
  return <div style={{ clipPath: clip, ...style }}>{children}</div>;
};

// ---------------------------------------------------------------- text
const tokenize = (line, highlight) => {
  if (!highlight) return line.split(" ").filter(Boolean).map((w) => ({ w }));
  const i = line.indexOf(highlight);
  if (i < 0) return line.split(" ").filter(Boolean).map((w) => ({ w }));
  const before = line.slice(0, i).split(" ").filter(Boolean).map((w) => ({ w }));
  const after = line.slice(i + highlight.length);
  const glued = after && !after.startsWith(" ") ? after.split(" ")[0] : ""; // punctuation right after the phrase
  const rest = (glued ? after.slice(glued.length) : after).split(" ").filter(Boolean).map((w) => ({ w }));
  return [...before, { w: highlight, hl: true, tail: glued }, ...rest];
};

/** Text that comes in word by word (each word rises `y` px and fades in, `stagger` seconds apart). "\n" starts a new
 *  line. `highlight` is a word or phrase of the text that arrives already on the accent: its pill wipes in with the
 *  word itself, so nothing changes after the line has landed. */
export const Words = ({ text, at = 0, stagger = 0.14, dur = 0.8, y = 22, blur = 6, highlight, hlColor = THEME.accent, hlInk = THEME.accentInk, style }) => {
  const t = useTime();
  const u = useUnit();
  let n = 0;
  return (
    <div style={{ lineHeight: 1.12, ...style }}>
      {text.split("\n").map((line, li) => (
        <div key={li}>
          {tokenize(line, highlight).map((tok, k) => {
            const start = at + n++ * stagger;
            const p = progress(t, start, dur, EASE.out);
            const op = progress(t, start, dur * 0.5, EASE.soft);
            const b = blur && p < 1 ? `blur(${(1 - p) * blur * u}px)` : undefined;
            const move = { display: "inline-block", opacity: op, transform: `translateY(${(1 - p) * y * u}px)`, filter: b, whiteSpace: "pre" };
            if (!tok.hl) return <React.Fragment key={k}><span style={move}>{tok.w}</span>{" "}</React.Fragment>;
            const w = progress(t, start, 0.5, EASE.outSoft);
            return (
              <React.Fragment key={k}>
                <span style={{ ...move, opacity: 1 }}>
                  <span style={{ display: "inline-block", background: hlColor, color: hlInk, padding: "0 0.16em", margin: "0 -0.04em", borderRadius: "0.16em", clipPath: `inset(0 ${(1 - w) * 100}% 0 0 round 0.16em)` }}>{tok.w}</span>
                  {tok.tail ? <span style={{ opacity: op }}>{tok.tail}</span> : null}
                </span>{" "}
              </React.Fragment>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** A number that counts from `from` to `to`. Use the same `at`, `dur` and `ease` as the bar or ring it describes, so
 *  the two move as one. Digits are fixed-width and the counter keeps the width of its longest value from the first
 *  frame, so neither the number nor anything beside it shifts when it gains a digit (99 -> 100).
 *  align: where the number sits in that width ("left", "center", "right"). */
export const Counter = ({ from = 0, to, at = 0, dur = 1.4, ease = EASE.inOut, decimals = 0, prefix = "", suffix = "", align = "left", style }) => {
  const fmt = (n) => `${prefix}${n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
  const now = fmt(mix(from, to, progress(useTime(), at, dur, ease)));
  const widest = [fmt(from), fmt(to)].sort((a, b) => b.length - a.length)[0];
  return (
    <span style={{ position: "relative", display: "inline-block", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", ...style }}>
      <span style={{ visibility: "hidden" }}>{widest}</span>
      <span style={{ position: "absolute", top: 0, left: 0, right: 0, textAlign: align }}>{now}</span>
    </span>
  );
};

// ---------------------------------------------------------------- moving things
/** Moves its children from one point to another (frame pixels, the centre of the child) along a gentle curve: `arc` px
 *  sideways at the middle (0 = straight). Default ease is slow-fast-slow, for a move from rest to rest. */
export const Glide = ({ from, to, at = 0, dur = 1.1, ease = EASE.inOut, arc = 0, scale = [1, 1], children, style }) => {
  const t = useTime();
  const u = useUnit();
  const p = progress(t, at, dur, ease);
  const [x0, y0] = from;
  const [x1, y1] = to;
  const len = Math.hypot(x1 - x0, y1 - y0) || 1;
  const cx = (x0 + x1) / 2 - ((y1 - y0) / len) * arc * u;
  const cy = (y0 + y1) / 2 + ((x1 - x0) / len) * arc * u;
  const x = (1 - p) ** 2 * x0 + 2 * (1 - p) * p * cx + p * p * x1;
  const y = (1 - p) ** 2 * y0 + 2 * (1 - p) * p * cy + p * p * y1;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${mix(scale[0], scale[1], p)})`, ...style }}>
      {children}
    </div>
  );
};

/** A ring that rings out once and disappears (a landing, a click, a lock-on). Place it inside the thing it marks
 *  (that thing needs position: relative) or give x/y. Never leave a ring standing: it reads as a bug.
 *  fit: instead of a circle, the ring takes the shape of the thing it sits in (a button, a pill, a card) and grows
 *  `spread` px outwards, so it never sweeps over text beside a wide shape. radius: its corners (999 = pill). */
export const Ping = ({ at, x = "50%", y = "50%", size = 140, color = THEME.accent, dur = 0.9, width = 4, fit = false, spread = 28, radius = 999 }) => {
  const t = useTime();
  const u = useUnit();
  if (t < at || t > at + dur) return null;
  const p = progress(t, at, dur, EASE.out);
  if (fit) {
    const g = mix(-2, spread, p) * u;
    return (
      <div style={{ position: "absolute", left: -g, right: -g, top: -g, bottom: -g, borderRadius: radius * u + g,
        border: `${width * u}px solid ${color}`, opacity: 0.85 * (1 - p), pointerEvents: "none" }} />
    );
  }
  const s = size * u;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: s, height: s, marginLeft: -s / 2, marginTop: -s / 2, borderRadius: "50%",
      border: `${width * u}px solid ${color}`, opacity: 0.85 * (1 - p), transform: `scale(${mix(0.55, 1.6, p)})`, pointerEvents: "none" }} />
  );
};

/** A press: scale for a button or card being clicked at `at` (dips to `depth`, then settles back). */
export const usePress = (at, depth = 0.95) => {
  const t = useTime();
  return keys(t, [[at, 1], [at + 0.1, depth, EASE.out], [at + 0.5, 1, EASE.soft]]);
};

/** A bar that fills to `value` (0..1). vertical = grows up from the bottom. Same ease as a Counter beside it.
 *  It starts as a round dot that fades in, then grows, so a small value never shows as a squashed shape. */
export const Bar = ({ value = 1, at = 0, dur = 1.2, ease = EASE.inOut, width = 600, height = 14, color = THEME.accent, track = THEME.line, vertical = false, style }) => {
  const u = useUnit();
  const p = progress(useTime(), at, dur, ease) * value;
  const W = width * u;
  const H = height * u;
  const thick = vertical ? W : H;
  const len = (vertical ? H : W) * p;
  const shown = Math.max(len, thick);
  return (
    <div style={{ position: "relative", width: W, height: H, background: track, borderRadius: thick / 2, overflow: "hidden", ...style }}>
      <div style={{ position: "absolute", left: 0, ...(vertical ? { bottom: 0, width: "100%", height: shown } : { top: 0, height: "100%", width: shown }),
        background: color, borderRadius: thick / 2, opacity: clamp01(len / thick) }} />
    </div>
  );
};

// ---------------------------------------------------------------- surfaces and backgrounds
/** A white card with soft corners and shadow. */
export const Card = ({ children, pad = 40, style }) => {
  const u = useUnit();
  return <div style={{ position: "relative", background: THEME.surface, borderRadius: THEME.radius * u, boxShadow: THEME.shadow, padding: pad * u, ...style }}>{children}</div>;
};

/** A living background: soft colour glows drifting slowly, so a still layout never sits on a dead frame. */
export const Backdrop = ({ color = THEME.bg, glow = THEME.accent, strength = 0.11, speed = 1 }) => {
  const t = useTime() * speed;
  const u = useUnit();
  const { width, height } = useVideoConfig();
  const blobs = [
    { x: 0.15, y: 0.2, r: 1500, ph: 0 },
    { x: 0.85, y: 0.8, r: 1600, ph: 2.1 },
    { x: 0.6, y: 0.05, r: 1100, ph: 4.2 },
  ];
  return (
    <AbsoluteFill style={{ background: color, overflow: "hidden" }}>
      {blobs.map((b, i) => {
        const s = b.r * u;
        const x = b.x * width + Math.cos(t * 0.35 + b.ph) * 60 * u - s / 2;
        const y = b.y * height + Math.sin(t * 0.3 + b.ph) * 45 * u - s / 2;
        return <div key={i} style={{ position: "absolute", left: 0, top: 0, width: s, height: s, transform: `translate(${x}px, ${y}px)`, borderRadius: "50%",
          background: `radial-gradient(circle, ${glow} 0%, ${glow}99 22%, ${glow}33 45%, transparent 70%)`, opacity: strength }} />;
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- sound
/** Background music from studio/public (e.g. src="music/song.mp3"), faded in and out. `startAt` skips into the song. */
export const Music = ({ src, volume = 0.8, fadeIn = 0.3, fadeOut = 1.5, startAt = 0 }) => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <Audio src={staticFile(src)} trimBefore={Math.round(startAt * fps)}
      volume={(f) => volume * Math.min(clamp01(f / Math.max(1, fadeIn * fps)), clamp01((durationInFrames - f) / Math.max(1, fadeOut * fps)))} />
  );
};
/** A sound effect from studio/public that starts at `at` seconds (of the scene it sits in). */
export const Sfx = ({ src, at = 0, volume = 0.6 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(at * fps)} layout="none">
      <Audio src={staticFile(src)} volume={volume} />
    </Sequence>
  );
};
