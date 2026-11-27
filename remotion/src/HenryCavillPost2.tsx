import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";

const W = 720;
const H = 1280;
const SOURCE_W = 941;
const SOURCE_H = 1672;
const BLUE = "#79aefb";
const WHITE = "#f3f5f2";
const MUTED = "#a4aea8";
const PORTRAIT = "henry-cavill-post2/henry-cavill.png";
const COMPARISON = "henry-cavill-post2/comparison-fuller-vs-muscular.png";
const NARRATION = "henry-cavill-post2/narration.wav";

const clamp = (n: number, min = 0, max = 1) => Math.max(min, Math.min(max, n));
const ease = (frame: number, from: number, to: number) => {
  const t = clamp(interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }));
  return t * t * (3 - 2 * t);
};
const fade = (frame: number, start: number, end: number, outStart?: number, outEnd?: number) => {
  const incoming = ease(frame, start, end);
  return outStart === undefined || outEnd === undefined
    ? incoming
    : incoming * (1 - ease(frame, outStart, outEnd));
};

const GlassCard: React.FC<{
  left?: number;
  top?: number;
  width?: number | string;
  height?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({left = 38, top = 0, width = 644, height, style, children}) => (
  <div style={{
    position: "absolute",
    left,
    top,
    width,
    height,
    boxSizing: "border-box",
    padding: "18px 22px",
    borderRadius: 22,
    color: WHITE,
    background: "linear-gradient(145deg, rgba(29,49,73,.62), rgba(7,14,24,.72))",
    border: "1px solid rgba(177,211,255,.35)",
    backdropFilter: "blur(20px) saturate(140%)",
    WebkitBackdropFilter: "blur(20px) saturate(140%)",
    boxShadow: "0 18px 42px rgba(0,0,0,.28), inset 0 1px 0 rgba(232,242,255,.10)",
    ...style,
  }}>{children}</div>
);

const Portrait = ({frame}: {frame: number}) => {
  const scale = interpolate(frame,
    [0, 210, 450, 720, 1140, 1200, 1990, 2070, 2220, 2490],
    [1.01, 1.035, 1.145, 1.075, 1.0, 0.80, 0.80, 0.99, 1.015, 1.035],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic)}
  );
  const researchDim = ease(frame, 1130, 1160) * (1 - ease(frame, 2020, 2100));
  const opacity = 1 - researchDim * 0.90;
  return (
    <div style={{
      position: "absolute", inset: 0, overflow: "hidden",
      transform: "scale(" + scale + ")", transformOrigin: "50% 38%",
      opacity, willChange: "transform, opacity",
    }}>
      <Img src={staticFile(PORTRAIT)} style={{
        width: W, height: H, objectFit: "cover", objectPosition: "50% 50%",
      }} />
      <svg viewBox={"0 0 " + SOURCE_W + " " + SOURCE_H} preserveAspectRatio="none"
        style={{position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none"}}>
        <EyeGuide frame={frame} />
        <JawGuide frame={frame} />
      </svg>
    </div>
  );
};

const EyeGuide = ({frame}: {frame: number}) => {
  const draw = fade(frame, 224, 272, 430, 454);
  const op = fade(frame, 220, 240, 436, 460);
  return (
    <g opacity={op} fill="none" stroke={BLUE} strokeLinecap="round" strokeLinejoin="round">
      <path d="M365.53 627.35 L435.98 628.72" strokeWidth="4" pathLength={1} strokeDasharray={1} strokeDashoffset={1-draw} />
      <path d="M524.34 627.07 L595.31 620.77" strokeWidth="4" pathLength={1} strokeDasharray={1} strokeDashoffset={1-draw} />
      {[[365.53,627.35], [435.98,628.72], [524.34,627.07], [595.31,620.77]].map(([x,y], i) =>
        <circle key={i} cx={x} cy={y} r={4.2*draw} fill={BLUE} stroke="none" />
      )}
    </g>
  );
};

const JawGuide = ({frame}: {frame: number}) => {
  const draw = fade(frame, 472, 524, 690, 714);
  const op = fade(frame, 466, 490, 690, 718);
  const tick = (x: number, y: number, k: string) => (
    <g key={k} opacity={draw}>
      <path d={"M" + x + " " + (y-10) + " L" + x + " " + (y+10)} stroke={BLUE} strokeWidth="3" />
      <circle cx={x} cy={y} r={4} fill={BLUE} stroke="none" />
    </g>
  );
  return (
    <g opacity={op} fill="none" stroke={BLUE} strokeLinecap="round" strokeLinejoin="round">
      <path d="M294.34 684.26 L666.57 673.92" strokeWidth="3.5" pathLength={1} strokeDasharray={1} strokeDashoffset={1-draw} />
      <path d="M328.79 847.04 L644.95 838.30" strokeWidth="3.5" pathLength={1} strokeDasharray={1} strokeDashoffset={1-draw} />
      {tick(294.34,684.26,"c1")}{tick(666.57,673.92,"c2")}
      {tick(328.79,847.04,"j1")}{tick(644.95,838.30,"j2")}
    </g>
  );
};

const MainCaption = ({frame}: {frame: number}) => {
  const items = [
    {start: 0, end: 78, text: "Henry Cavill has hunter eyes"},
    {start: 86, end: 166, text: "A strong jaw, classic Chad look"},
    {start: 178, end: 260, text: "His eyes are slightly upturned"},
    {start: 260, end: 351, text: "About 3° at the outer corners"},
    {start: 381, end: 493, text: "His jaw is 85% as wide as his cheekbones"},
    {start: 510, end: 588, text: "Giving the lower face a broad frame"},
    {start: 614, end: 662, text: "Now the lean-face part"},
    {start: 674, end: 778, text: "More facial fullness can soften the jaw"},
    {start: 789, end: 912, text: "One portrait can’t tell actual body fat"},
    {start: 925, end: 1006, text: "More leanness isn’t automatically better"},
    {start: 1038, end: 1193, text: "A 2019 study edited faces to look fuller or more muscular"},
    {start: 1214, end: 1327, text: "More muscular versions rated more masculine"},
    {start: 1340, end: 1480, text: "Extra fullness mattered less around average weight"},
    {start: 1495, end: 1735, text: "Women leaned toward the muscular look for short-term dating"},
    {start: 1758, end: 1880, text: "Those were edited-face ratings, not a body goal"},
    {start: 1909, end: 2032, text: "Hunter eyes, a strong jaw, classic Chad look"},
    {start: 2044, end: 2128, text: "No single portrait can score a whole person"},
    {start: 2140, end: 2220, text: "Potential AI measured your face like that"},
  ];
  const item = items.find((x) => frame >= x.start && frame < x.end);
  if (!item) return null;
  const opacity = fade(frame, item.start, item.start + 6, item.end - 6, item.end);
  const words = item.text.split(" ");
  const lead = words.slice(0, -1).join(" ");
  const last = words[words.length - 1];
  const emphasizesLead = /85%|hunter|jaw|upturned|fuller|muscular|masculine|fullness|short-term|Potential AI|measured/i.test(item.text);
  const top = frame >= 360 ? 1090 : 1000;
  return (
    <div style={{position: "absolute", left: 36, right: 36, top, minHeight: 88, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", opacity, transform: "translateY(" + ((1-opacity)*10) + "px)", fontSize: item.text.length > 38 ? 29 : item.text.length > 30 ? 31 : 34, lineHeight: 1.12, letterSpacing: -0.7, fontFamily: "Arial,sans-serif", fontWeight: 700, color: WHITE, zIndex: 30, textShadow: "0 2px 16px rgba(0,0,0,.78)"}}>
      <div style={{maxWidth: 648}}>
        <span style={{color: emphasizesLead ? BLUE : WHITE}}>{lead}</span>
        <span style={{marginLeft: 7, color: emphasizesLead ? WHITE : BLUE}}>{last}</span>
      </div>
    </div>
  );
};

const JawMetric = ({frame}: {frame: number}) => {
  const opacity = fade(frame, 475, 520, 680, 716);
  const rise = (1-opacity) * 14;
  const barDraw = ease(frame, 480, 540);
  return (
    <GlassCard top={932} height={184} style={{left: 34, width: 652, opacity, transform: "translateY(" + rise + "px)"}}>
      <div style={{fontSize: 12, lineHeight: "16px", letterSpacing: 2, color: MUTED, fontFamily: "Arial,sans-serif", fontWeight: 700}}>JAW / CHEEKBONE WIDTH</div>
      <div style={{display: "flex", alignItems: "center", gap: 18, marginTop: 12}}>
        <div style={{flex: 1}}>
          <div style={{fontSize: 11, color: MUTED, letterSpacing: 1.2}}>CHEEKBONES</div>
          <div style={{height: 5, marginTop: 5, width: 226*barDraw, borderRadius: 5, background: "rgba(177,211,255,.78)"}} />
          <div style={{marginTop: 10, fontSize: 11, color: MUTED, letterSpacing: 1.2}}>JAW</div>
          <div style={{height: 5, marginTop: 5, width: 192*barDraw, borderRadius: 5, background: BLUE}} />
        </div>
        <div style={{fontFamily: "Georgia,serif", color: WHITE, fontSize: 60, lineHeight: "64px", letterSpacing: -3}}>
          85<span style={{fontSize: 35, color: BLUE}}>%</span>
        </div>
      </div>
    </GlassCard>
  );
};

const ComparisonPortrait = ({frame, side, start}: {frame: number; side: "fuller" | "muscular"; start: number}) => {
  const rise = spring({frame: Math.max(0, frame-start), fps: 30, config: {damping: 18, stiffness: 100, mass: 0.8}});
  const firstSelection = ease(frame, 1238, 1260) * (1-ease(frame, 1320, 1350));
  const secondSelection = ease(frame, 1606, 1628) * (1-ease(frame, 1710, 1740));
  const selected = Math.max(firstSelection, secondSelection);
  const fullnessCue = ease(frame, 1340, 1360) * (1-ease(frame, 1470, 1490));
  const isMuscular = side === "muscular";
  const arrival = ease(frame, start, start+7);
  const fadeOut = 1-ease(frame, 2018, 2080);
  const dim = isMuscular ? 1 : 1-0.36*selected+0.18*fullnessCue;
  const scale = isMuscular ? 1+0.045*selected : 1+0.025*fullnessCue;
  const imageOffset = isMuscular ? -324 : 0;
  const x = isMuscular ? 360 : 36;
  const alpha = arrival * fadeOut * dim;
  const y = 666 + (1-rise)*32;
  const labelColor = isMuscular && selected > 0.04 ? BLUE : WHITE;
  return (
    <>
      <div style={{position: "absolute", left: x, top: y, width: 324, height: 300, overflow: "hidden", opacity: alpha, transform: "scale("+scale+")", transformOrigin: "50% 100%", filter: isMuscular && selected > 0.04 ? "drop-shadow(0 0 12px rgba(121,174,251,.23))" : "none"}}>
        <Img src={staticFile(COMPARISON)} style={{position: "absolute", left: imageOffset, top: 0, width: 648, height: 299, objectFit: "fill"}} />
      </div>
      <div style={{position: "absolute", left: x+2, top: 974, width: 320, textAlign: "center", opacity: alpha, fontSize: 13, letterSpacing: 2.2, fontFamily: "Arial,sans-serif", fontWeight: 700, color: labelColor}}>
        {isMuscular ? "MORE MUSCULAR" : "FULLER FACE"}
      </div>
      {isMuscular && <div style={{position: "absolute", left: 432, top: 997, width: 180*selected, height: 2, borderRadius: 2, background: BLUE, opacity: alpha, transformOrigin: "left center"}} />}
    </>
  );
};

const ResearchScene = ({frame}: {frame: number}) => {
  const section = fade(frame, 1130, 1160, 2020, 2080);
  const fullnessCue = ease(frame, 1340, 1360) * (1-ease(frame, 1470, 1490));
  const datingCue = ease(frame, 1495, 1515) * (1-ease(frame, 1715, 1740));
  const result = ease(frame, 1238, 1260) * (1-ease(frame, 1320, 1350));
  const resultLine = result;
  return (
    <div style={{position: "absolute", inset: 0, opacity: section, pointerEvents: "none"}}>
      <div style={{position: "absolute", top: 634, left: 36, right: 36, display: "flex", justifyContent: "space-between", alignItems: "center", color: WHITE, fontSize: 12, letterSpacing: 2.1, fontFamily: "Arial,sans-serif", fontWeight: 700}}>
        <span>AI-GENERATED EXAMPLES</span><span style={{color: BLUE}}>2019 STUDY</span>
      </div>
      <svg style={{position: "absolute", left: 36, top: 656, width: 648, height: 14, overflow: "visible"}} viewBox="0 0 648 14">
        <path d="M0 7 L648 7" fill="none" stroke="rgba(177,211,255,.38)" strokeWidth="1" pathLength={1} strokeDasharray={1} strokeDashoffset={1-ease(frame,1135,1180)} />
        <circle cx={648*ease(frame,1135,1180)} cy="7" r="3" fill={BLUE} />
      </svg>
      <ComparisonPortrait frame={frame} side="fuller" start={1149} />
      <ComparisonPortrait frame={frame} side="muscular" start={1169} />
      <svg style={{position: "absolute", left: 36, top: 1028, width: 648, height: 24, overflow: "visible", opacity: section}} viewBox="0 0 648 30">
        <path d="M252 10 L396 10 L385 4 M396 10 L385 16" fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1-resultLine} />
        <circle cx="252" cy="10" r="3" fill={BLUE} opacity={result} />
      </svg>
      <div style={{position: "absolute", top: 1008, left: 0, right: 0, textAlign: "center", opacity: result, fontSize: 12, letterSpacing: 1.6, color: BLUE, fontFamily: "Arial,sans-serif", fontWeight: 700, textShadow: "0 2px 12px rgba(0,0,0,.9)"}}>
        RATED MORE MASCULINE
      </div>
      <div style={{position: "absolute", top: 1008, left: 0, right: 0, textAlign: "center", opacity: fullnessCue, fontSize: 12, letterSpacing: 1.25, color: WHITE, fontFamily: "Arial,sans-serif", fontWeight: 700, textShadow: "0 2px 12px rgba(0,0,0,.9)"}}>
        EXTRA FULLNESS MATTERED LESS AROUND AVERAGE WEIGHT
      </div>
      <div style={{position: "absolute", top: 1008, left: 0, right: 0, textAlign: "center", opacity: datingCue, fontSize: 12, letterSpacing: 1.5, color: WHITE, fontFamily: "Arial,sans-serif", fontWeight: 700, textShadow: "0 2px 12px rgba(0,0,0,.9)"}}>
        <span style={{color: BLUE}}>SHORT-TERM</span><span style={{margin: "0 10px", color: BLUE}}>›</span><span style={{color: MUTED}}>LONG-TERM</span>
      </div>
      <div style={{position: "absolute", top: 1054, left: 36, right: 36, textAlign: "center", color: "rgba(243,245,242,.56)", fontSize: 11, letterSpacing: 1.05, fontFamily: "Arial,sans-serif", opacity: section}}>
        LEI ET AL. · FRONTIERS IN PSYCHOLOGY · 2019 · EDITED-FACE RATINGS
      </div>
    </div>
  );
};

const Outro = ({frame}: {frame: number}) => {
  const sum = fade(frame, 2070, 2110, 2210, 2250);
  const cta = fade(frame, 2220, 2260, 2470, 2490);
  return (
    <>
      <GlassCard top={812} height={130} style={{left: 34, width: 652, opacity: sum, transform: "translateY(" + ((1-sum)*10) + "px)", textAlign: "center", paddingTop: 21}}>
        <div style={{display: "flex", justifyContent: "center", gap: 8, fontSize: 16, fontWeight: 700, letterSpacing: 0.5, fontFamily: "Arial,sans-serif", whiteSpace: "nowrap"}}>
          <span style={{color: WHITE}}>HUNTER EYES</span><span style={{color: BLUE}}>·</span>
          <span style={{color: WHITE}}>STRONG JAW</span><span style={{color: BLUE}}>·</span>
          <span style={{color: WHITE}}>CHAD LOOK</span>
        </div>
        <div style={{marginTop: 13, fontSize: 14, color: MUTED, fontFamily: "Arial,sans-serif"}}>One portrait cannot score a whole person.</div>
      </GlassCard>
      <GlassCard top={812} height={130} style={{left: 34, width: 652, opacity: cta, transform: "translateY(" + ((1-cta)*10) + "px)", textAlign: "center", paddingTop: 28}}>
        <div style={{fontSize: 14, letterSpacing: 2.2, color: BLUE, fontFamily: "Arial,sans-serif", fontWeight: 700}}>POTENTIAL AI</div>
        <div style={{marginTop: 9, fontSize: 24, lineHeight: "30px", color: WHITE, fontFamily: "Arial,sans-serif", fontWeight: 650}}>Measured your face like that.</div>
      </GlassCard>
    </>
  );
};

export const HenryCavillPost2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: "#000000", color: WHITE, fontFamily: "Arial,sans-serif", overflow: "hidden"}}>
      <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 44%, rgba(21,49,78,.25), transparent 53%), linear-gradient(180deg, #000 0%, #010307 100%)"}} />
      <Portrait frame={frame} />
      <AbsoluteFill style={{background: "linear-gradient(180deg, rgba(0,0,0,.04) 0%, transparent 38%, rgba(0,0,0,.04) 76%, rgba(0,0,0,.44) 100%)", pointerEvents: "none"}} />
      <MainCaption frame={frame} />
      <JawMetric frame={frame} />
      <ResearchScene frame={frame} />
      <Outro frame={frame} />
      <Audio src={staticFile(NARRATION)} volume={1} />
    </AbsoluteFill>
  );
};
