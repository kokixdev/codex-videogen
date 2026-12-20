// Example video (18 s): shows every building block of the kit in a short launch-style film.
// It works in every format: register it at 1080x1920 too and the layout stacks (useTall() is true for tall videos).
//
//   0.0- 5.0  Title     word-by-word headline with a highlighted word, slow camera pull-out, living backdrop
//   4.5-10.2  Steps     three cards rise in one after another (stagger), a ping as each lands, a progress line that
//                       lights each step as it passes it (whenReaches)
//   9.7-15.0  Numbers   bars grow on one curve and the counter follows the tallest bar exactly (same at/dur/ease)
//  14.1-18.0  End card  a dark panel wipes up over the last scene (a hand-off, not a fade to empty), a drawn mark,
//                       the name, the address, a button that gets pressed
//
// Scenes overlap by 0.5 s so one hands over to the next. Times inside a Scene start at 0.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Lightbulb, PenTool, Rocket } from "lucide-react";
import {
  Backdrop, Bar, Camera, Card, Counter, EASE, Enter, Ping, Reveal, Scene, THEME, BRAND, Words,
  mix, progress, useTall, useTime, usePress, useUnit, whenReaches,
} from "../../kit/index.js";

export default function Example() {
  return (
    <AbsoluteFill>
      <Backdrop />
      <Scene from={0} to={5.0} fadeIn={0} fadeOut={0.5}>
        <Title />
      </Scene>
      <Scene from={4.5} to={10.2} fadeOut={0.5}>
        <Steps />
      </Scene>
      {/* the end card wipes up over this scene, so it stays at full strength until fully covered (14.1 + 0.9 s) */}
      <Scene from={9.7} to={15.0} fadeOut={0}>
        <Numbers />
      </Scene>
      <Scene from={14.1} to={18} fadeIn={0} fadeOut={0}>
        <EndCard />
      </Scene>
    </AbsoluteFill>
  );
}

const center = { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" };

function Title() {
  const u = useUnit();
  const tall = useTall();
  return (
    <Camera zoom={[1.08, 1]} drift={[0, -6]}>
      <AbsoluteFill style={center}>
        <Enter at={0.1} y={16}>
          <div style={{ fontSize: 40 * u, fontWeight: 600, color: THEME.muted, letterSpacing: 0.5 * u, marginBottom: 26 * u }}>Introducing</div>
        </Enter>
        <Words text={tall ? "Make your\nideas move" : "Make your ideas move"} highlight="move" at={0.35} stagger={0.14}
          style={{ fontSize: 124 * u, fontWeight: 700, letterSpacing: -2.5 * u }} />
        <Enter at={1.5} y={18}>
          <div style={{ fontSize: 40 * u, fontWeight: 500, color: THEME.muted, marginTop: 40 * u, maxWidth: (tall ? 900 : 1200) * u, lineHeight: 1.3 }}>
            Smooth motion graphics, built from a few simple rules.
          </div>
        </Enter>
      </AbsoluteFill>
    </Camera>
  );
}

const STEPS = [
  { Icon: Lightbulb, n: "01", title: "Plan", line: "Write the story in scenes" },
  { Icon: PenTool, n: "02", title: "Build", line: "Animate one idea at a time" },
  { Icon: Rocket, n: "03", title: "Launch", line: "Render it and share it" },
];
const FILL_AT = 2.5;
const FILL_DUR = 2.2;

function Steps() {
  const u = useUnit();
  const tall = useTall();
  const t = useTime();
  const fill = progress(t, FILL_AT, FILL_DUR, EASE.inOut);
  const cardW = tall ? 820 : 470;
  const gap = tall ? 36 : 56;
  return (
    <Camera zoom={[1, 1.04]} drift={[0, -5]}>
      <AbsoluteFill style={{ ...center, gap: 70 * u }}>
        <Words text={tall ? "Three steps to\na finished video" : "Three steps to a finished video"} at={0.15} stagger={0.1}
          style={{ fontSize: 72 * u, fontWeight: 700, letterSpacing: -1.2 * u }} />
        <div style={{ position: "relative", display: "flex", flexDirection: tall ? "column" : "row", gap: gap * u }}>
          {STEPS.map((s, i) => {
            const at = 0.55 + i * 0.18; // stagger: one after another, never all at once
            const lit = whenReaches((i + 0.5) / 3, FILL_AT, FILL_DUR, EASE.inOut); // the line reaches this card
            const on = progress(t, lit, 0.3, EASE.soft);
            return (
              <Enter key={s.n} at={at} dur={1.0} y={130} scale={0.96}>
                <Card style={{ width: cardW * u, display: "flex", flexDirection: tall ? "row" : "column", alignItems: tall ? "center" : "flex-start", gap: 26 * u }}>
                  <div style={{ position: "relative", width: 96 * u, height: 96 * u, flexShrink: 0 }}>
                    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: THEME.bg }} />
                    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: THEME.accent, opacity: on }} />
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <s.Icon size={44 * u} strokeWidth={2} color={on > 0.5 ? THEME.accentInk : THEME.ink} />
                    </div>
                    <Ping at={at + 0.55} size={110} />
                    <Ping at={lit} size={110} />
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: 26 * u, fontWeight: 600, color: THEME.muted, fontVariantNumeric: "tabular-nums" }}>{s.n}</div>
                    <div style={{ fontSize: 56 * u, fontWeight: 700, letterSpacing: -1 * u, marginTop: 4 * u }}>{s.title}</div>
                    <div style={{ fontSize: 30 * u, fontWeight: 500, color: THEME.muted, marginTop: 8 * u }}>{s.line}</div>
                  </div>
                </Card>
              </Enter>
            );
          })}
          {/* the progress line: under the row (wide) or beside the column (vertical) */}
          <Enter at={1.6} y={0} style={tall
            ? { position: "absolute", left: -44 * u, top: 0, bottom: 0, width: 8 * u }
            : { position: "absolute", left: 0, right: 0, bottom: -60 * u, height: 8 * u }}>
            <div style={{ position: "absolute", inset: 0, background: THEME.line, borderRadius: 4 * u }} />
            <div style={tall
              ? { position: "absolute", left: 0, top: 0, width: "100%", height: `${fill * 100}%`, background: THEME.accent, borderRadius: 4 * u }
              : { position: "absolute", left: 0, top: 0, height: "100%", width: `${fill * 100}%`, background: THEME.accent, borderRadius: 4 * u }} />
          </Enter>
        </div>
      </AbsoluteFill>
    </Camera>
  );
}

const BARS = [0.34, 0.47, 0.55, 0.71, 1];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May"];
const BAR_AT = (i) => 0.9 + i * 0.12;
const BAR_DUR = 1.6;

function Numbers() {
  const u = useUnit();
  const tall = useTall();
  const last = BARS.length - 1;
  const k = tall ? 1.3 : 1; // a bigger chart when the frame is tall
  return (
    <Camera zoom={[1.04, 1]} drift={[0, -6]}>
      <AbsoluteFill style={{ ...center, flexDirection: tall ? "column" : "row", gap: (tall ? 90 : 140) * u }}>
        <div style={{ textAlign: tall ? "center" : "left" }}>
          <Enter at={0.25} y={16}>
            <div style={{ fontSize: 44 * u, fontWeight: 600, color: THEME.muted }}>More sign-ups</div>
          </Enter>
          <Enter at={0.5} y={24}>
            {/* the counter shares the tallest bar's start, length and ease, so the two move as one */}
            <Counter from={0} to={128} at={BAR_AT(last)} dur={BAR_DUR} ease={EASE.inOut} prefix="+" suffix="%" align={tall ? "center" : "left"}
              style={{ fontSize: 210 * u, fontWeight: 800, letterSpacing: -6 * u, display: "block", lineHeight: 1.05 }} />
          </Enter>
          <Enter at={0.9} y={12}>
            <div style={{ fontSize: 24 * u, fontWeight: 600, color: THEME.muted, marginTop: 10 * u, letterSpacing: 1 * u }}>EXAMPLE DATA</div>
          </Enter>
        </div>
        <Enter at={0.35} y={60} scale={0.97}>
          <Card pad={48 * k} style={{ display: "flex", alignItems: "flex-end", gap: 34 * k * u }}>
            {BARS.map((v, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 * u }}>
                <div style={{ position: "relative" }}>
                  <Bar vertical value={v} at={BAR_AT(i)} dur={BAR_DUR} width={78 * k} height={430 * k} track="transparent"
                    color={i === last ? THEME.accent : "#D8D5CE"} />
                  {i === last ? <Ping at={BAR_AT(i) + BAR_DUR - 0.1} y="0%" size={90} /> : null}
                </div>
                <div style={{ fontSize: 26 * k * u, fontWeight: 600, color: THEME.muted }}>{MONTHS[i]}</div>
              </div>
            ))}
          </Card>
        </Enter>
      </AbsoluteFill>
    </Camera>
  );
}

function Mark({ at, size }) {
  const t = useTime();
  const draw = progress(t, at, 0.9, EASE.inOut);
  const dot = progress(t, at + 0.55, 0.6, EASE.out);
  const r = 44;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: `rotate(-90deg)` }}>
      <circle cx="50" cy="50" r={r} fill="none" stroke={THEME.accent} strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - draw)} />
      <circle cx="50" cy="50" r={20 * dot} fill={THEME.darkInk} />
    </svg>
  );
}

function EndCard() {
  const u = useUnit();
  const press = usePress(2.75);
  return (
    <Reveal at={0} dur={0.9} from="bottom" ease={EASE.inOut} style={{ position: "absolute", inset: 0 }}>
      <AbsoluteFill style={{ background: THEME.dark }}>
        <Camera zoom={[1.06, 1]} drift={[0, -5]}>
          <AbsoluteFill style={{ ...center, color: THEME.darkInk }}>
            <Enter at={0.35} y={0} scale={0.8} dur={0.8}>
              {/* BRAND.logo set in kit/theme.js (a file in studio/public)? Show it; otherwise a drawn mark. */}
              {BRAND.logo ? <Img src={staticFile(BRAND.logo)} style={{ height: 150 * u, display: "block" }} /> : <Mark at={0.35} size={150 * u} />}
            </Enter>
            <Words text={BRAND.name} at={0.95} stagger={0.12} style={{ fontSize: 110 * u, fontWeight: 700, letterSpacing: -2 * u, marginTop: 34 * u }} />
            <Enter at={1.5} y={14}>
              <div style={{ fontSize: 38 * u, fontWeight: 500, color: mixColor(THEME.darkInk, 0.6), marginTop: 18 * u }}>{BRAND.url}</div>
            </Enter>
            <Enter at={1.85} y={20} scale={0.92}>
              <div style={{ position: "relative", marginTop: 54 * u, transform: `scale(${press})` }}>
                <div style={{ background: THEME.accent, color: THEME.accentInk, fontSize: 40 * u, fontWeight: 700, padding: `${24 * u}px ${54 * u}px`, borderRadius: 999 }}>
                  {BRAND.cta}
                </div>
                <Ping at={2.8} fit color={THEME.accent} />
              </div>
            </Enter>
          </AbsoluteFill>
        </Camera>
      </AbsoluteFill>
    </Reveal>
  );
}

// the light ink at a lower strength, as a solid colour on the dark ground (no see-through text): k of the way from
// THEME.dark to the given colour. Works with any theme colours (6-digit hex).
const mixColor = (hex, k) => {
  const rgb = (h) => [0, 2, 4].map((i) => parseInt(h.slice(1 + i, 3 + i), 16));
  const [a, b] = [rgb(THEME.dark), rgb(hex)];
  return `rgb(${a.map((c, i) => Math.round(mix(c, b[i], k))).join(",")})`;
};
