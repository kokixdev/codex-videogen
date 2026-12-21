// Shots A-H: logo, dark button, first chart, red close-ups, studio, flash montage, "is with" chart. Frames 0-194.
import { cfg, W, H, ctx, cv, text, words, tw, logo, mark, clamp, lerp, prog, E, rng, mk, bloom, grain, vignette, soften, tear, blocks, scanline, ORANGE, BRAND1, threshold } from "./core.js";
import { drawButton } from "./button.js";
import { T, dashCard, bigViews, healthPanel, perfPanel, collageBW, bigCount } from "./shots2.js";

const fill = c => { ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); };
export const CAP1 = [cfg.line1,cfg.line2];

/** white chart: axes with 1M-4M ticks and a flat line. o: {x,y,w,h, ax (0..1 axis draw), line (0..1), col, alpha, lw, labels} */
export function chart(c, o) {
  const { x, y, w, h, ax = 1, line = 1, col = "#fff", alpha = 1, lw = 3, labels = 1, fs = 26, blur = 0 } = o;
  c.save(); c.globalAlpha *= alpha; if (blur) c.filter = `blur(${blur}px)`; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = lw; c.lineCap = "butt";
  c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h * ax); c.moveTo(x - lw / 2, y); c.lineTo(x + w * ax, y); c.stroke();
  for (let i = 1; i <= 4; i++) { const ty = y - h * (i * .242 - .065); if (h * ax > y - ty + 6) { c.fillRect(x - 12, ty - 1.5, 12, 3); if (labels) text(c, i + "M", x - 20, ty, fs, { align: "right", color: col, weight: 500 }); } }
  if (line > 0) { c.beginPath(); const n = 80, L = w * o.lineLen * line; for (let i = 0; i <= n; i++) { const px = L * i / n, u = px / w; const py = -h * .058 - h * .012 * Math.sin(u * 3) + h * .028 * Math.exp(-Math.pow((u - .215) / .035, 2)) - h * .1 * Math.max(0, u - .25) * (o.rise ?? .15); i ? c.lineTo(x + px, y + py) : c.moveTo(x + px, y + py); } c.lineWidth=lw*.94; c.shadowBlur=8;c.shadowColor="rgba(255,251,231,.45)"; c.stroke(); }
  c.restore();
}
function studio(light = 0) { // grey studio backdrop; light 1 = white paper
  const g = ctx.createRadialGradient(W * .5, H * .1, 50, W * .5, H * .35, H * 1.15); const a = lerp(184, 231, light), b = lerp(13, 199, light);
  g.addColorStop(0, `rgb(${a},${a},${a - 4})`); g.addColorStop(1, `rgb(${b},${b + 2},${b - 2})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function ring(cx, cy, r, lw, col = ORANGE, blur = 6) { ctx.save(); ctx.filter = `blur(${blur}px)`; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.restore(); }
function belowLine(a = 1, col = "#fff", y0 = 1052) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const x = i / 60 * 1700, y = y0 - x * .016 + 14 * Math.exp(-Math.pow((x - 70) / 60, 2)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }

export function shots1(f) {
  // ---- A: logo ----
  if (f < 17) { fill("#000"); if (f === 2 || f === 4 || (f >= 5 && f <= 13) || f === 15) logo(ctx, 960, 540, 1); if (f === 4) { ctx.fillStyle = "#000"; ctx.fillRect(0, 0, 1920, 538); } bloom(.25, 10); grain(f, .06); return; }
  // ---- B: button in the dark, turning from side to top, caption words arriving in reverse order ----
  if (f < 45) {
    fill("#000"); const t = prog(f, 18, 44), e = E.io2(t);
    const top = clamp(prog(f, 27, 37)) * (1 - prog(f, 39, 43));
    const el = f < 30 ? lerp(4, 10, prog(f, 18, 30)) : f < 36 ? lerp(10, 36, E.io2(prog(f, 30, 36))) : 36+5*(1-((44-f)/8)**2);
    ctx.save(); ctx.translate(0,-21-29*E.io2(prog(f,30,40)));
    drawButton(ctx, { look: "dark", elev: el, az: lerp(-14, 10, e), width: lerp(840, 1010, e), cx: lerp(968, 955, t), cy: lerp(560, 590, t), rim: lerp(.8, 1, t), rimPow: lerp(8, 16, t), topMask: 1 - prog(el, 10, 40), top });
    
    ctx.restore();
    const fade=E.io2(prog(f,42,45)); const depth=ctx.createLinearGradient(0,365,0,770);depth.addColorStop(0,"rgba(0,0,0,0)");depth.addColorStop(1,"rgba(0,0,0,"+(.92*E.io2(prog(f,36,42)))+")");ctx.fillStyle=depth;ctx.fillRect(0,0,W,H);
    ctx.fillStyle="rgba(0,0,0,"+fade+")"; ctx.fillRect(0,0,W,H);
    bloom(.55, 12); capWords(f); grain(f, .07); return;
  }
  // ---- C: caption + chart drawing on ----
  if (f < 104) {
    fill("#000"); const ax = E.out3(prog(f, 50, 68));
    const zoom=prog(f,50,103); chart(ctx, { x: 428-111*zoom, y: 758+44*zoom, w: 1064+222*zoom, h: 433+94*zoom, ax, line: .64*prog(f,53,103)+.36*E.sine(prog(f,53,103)), lineLen: .51, rise: .25, labels: 1 });
    capWords(f); bloom(.22, 8); grain(f, .06); return;
  }
  // ---- D: red close-ups ----
  if (f < 133) {
    fill("#0a0a0a"); const b = f >= 120, t = b ? prog(f, 120, 133) : prog(f, 104, 120);
    chart(ctx, { x: 86, y: 880, w: 1700, h: 700, line: 0, alpha: .5, blur: 3, fs: 30 });
    if (b) drawButton(ctx, { look: "wash", wash: lerp(.26, .46, t), grad: lerp(.9, 1.15, t), elev: lerp(41, 37, t), az: lerp(-18, -24, t), roll: -7, width: lerp(2150, 2290, t), cx: lerp(950, 975, t), cy: lerp(655, 672, t) });
    else drawButton(ctx, { look: "wash", wash: lerp(0, .2, t), grad: lerp(.7, 1.1, t), elev: lerp(48, 45, t), az: lerp(-13, -20, t), roll: -6, width: lerp(1650, 1770, t), cx: lerp(925, 950, t), cy: lerp(742, 728, t) });
    if (!b) { scanline(880-t*16,.48,3,"255,169,53");scanline(921-t*32,.21,1.85,"255,199,109"); ctx.fillStyle = "rgba(0,0,0,.055)"; ctx.fillRect(0, 0, W, H); }
    if (f === 132) tear(f, 10, 60);
    soften(.45); bloom(.14, 12); grain(f, .1); return;
  }
  // ---- E: tilted button, "and this..." ----
  if (f < 142) {
    const t = prog(f, 133, 142); const g = ctx.createLinearGradient(0, H, W, 0); g.addColorStop(0, "#0a0c0b"); g.addColorStop(1, "#3c403d"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    drawButton(ctx, { elev: lerp(10.5, 8.5, t), az: lerp(27, 20, t), roll: -13, width: lerp(1770, 1690, t), cx: lerp(975, 945, t), cy: lerp(722, 704, t) });
    soften(.47); if (f === 133) tear(f, 6, 40); if (f === 141) { tear(f, 14, 260, 4); blocks(f, 30, 2, "#ddd"); }
    text(ctx, "and this...", 960, 540, 100, { align: "center", weight: 500 });
    bloom(.15, 12); grain(f, .11); return;
  }
  // ---- F: studio, button centred ----
  if (f < 156) {
    const light = f >= 151 ? 1 : 0, big = f >= 147; studio(light);
    if (f === 142) { fill("#1a1c1b"); }
    if (big && !light) { chart(ctx, { x: 160, y: 866, w: 1600, h: 650, line: .5, lineLen: .3, alpha: .45, col: "#e8e8e8", blur: 2, fs: 30 }); belowLine(1); }
    if (light && f >= 154) chart(ctx, { x: 420 + (f - 154) * 60, y: 560, w: 520, h: 150, line: 0, col: "#111", lw: 2.5, fs: 14 });
    const wv = f < 147 ? lerp(985, 1000, prog(f, 142, 147)) : light ? 1050 : lerp(1050, 1065, prog(f, 147, 151));
    drawButton(ctx, { elev: 6, az: lerp(20, 8, prog(f, 142, 156)), width: wv, cx: 960, cy: f < 147 ? 600 : 630 });
    if (f < 147) text(ctx, "and this...", 960, 540, 92, { align: "center", alpha: f === 142 ? .9 : .6 * (1 - prog(f, 143, 148)) });
    if (f === 142) { tear(f, 16, 300, 9); blocks(f, 40, 5, "#888"); }
    if (light) { blocks(f, f === 152 ? 26 : 8, 11, "#555"); if (f === 153) tear(f, 5, 90, 2); }
    soften(.45); bloom(.12, 12); grain(f, .105); return;
  }
  // ---- G: flash montage, one picture per frame behind the same button ----
  if (f < 168) {
    const k = f - 156; fill("#e6e4de"); const btn = () => drawButton(ctx, { elev: 6, az: 6 - k * .6, width: 1090, cx: 960, cy: 640 });
    const inv = () => { ctx.save(); ctx.globalCompositeOperation = "difference"; ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = "multiply"; ctx.fillStyle = "#d3d1cb"; ctx.fillRect(0, 0, W, H); ctx.restore(); };
    if (k === 0) { fill("#d8d8d4"); const c2 = mk(); const x = c2.getContext("2d"); drawButton(x, { look: "wash", wash: .9, elev: 52, az: -20, width: 2700, cx: 960, cy: 420 }); ctx.save(); ctx.filter = "grayscale(1) contrast(1.4) brightness(1.15)"; ctx.drawImage(c2, 0, 0); ctx.restore(); }
    else if (k === 1) { studio(.35); chart(ctx, { x: 150, y: 880, w: 1600, h: 640, line: 0, alpha: .4, col: "#333", blur: 2 }); ctx.save(); ctx.strokeStyle = "#111"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 1010); ctx.bezierCurveTo(300, 1060, 900, 930, 1820, 870); ctx.stroke(); ctx.restore(); }
    else if (k === 2) { dashCard(ctx, { val: 76, chip: 96250, x: 355, y: 170, s: 1.05, chipCol: "#3a3a3a" }); inv(); ring(960, 560, 1150, 200); }
    else if (k === 3) { bigViews(ctx, { chip: 0, x: 60, y: 530, s: 1.5 }); inv(); ring(960, 560, 1080, 160); }
    else if (k === 4) { studio(.75); ring(960, 560, 1010, 150); ctx.fillStyle = "#111"; ctx.fillRect(310, 700, 60, 26); }
    else if (k === 5) { healthPanel(ctx, { x: -300, y: -300, s: 2.2 }); inv(); blocks(f, 160, 4, "#111"); ring(960, 560, 960, 150); }
    else if (k === 6) { perfPanel(ctx, { x: -120, y: 40, s: 2.0, t: 1 }); inv(); ring(960, 520, 840, 130); }
    else if (k === 7) { collageBW(ctx, 3, 1.5); ring(960, 520, 860, 120, "#f3a48a", 10); }
    else if (k === 8) { studio(.5); ring(960, 560, 760, 130); ctx.save(); ctx.strokeStyle = "#111"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(300, 600); ctx.bezierCurveTo(420, 720, 1000, 1000, 1500, 800); ctx.stroke(); ctx.restore(); }
    else if (k === 9) { collageBW(ctx, 5, 1.2); ring(960, 520, 660, 120); }
    else if (k === 10) { fill("#efede8"); ring(960, 560, 520, 160, "#f6b79c", 40); ctx.save(); ctx.filter = "blur(8px)"; ctx.fillStyle = "#e4551c"; ctx.beginPath(); ctx.moveTo(380, 610); ctx.lineTo(1400, 660); ctx.lineTo(1380, 700); ctx.lineTo(700, 690); ctx.fill(); ctx.restore(); }
    else { fill("#ecebe6"); const r = rng(77); for (let i = 0; i < 46; i++) { const x = r() * W, y = r() * H; if (Math.abs(x - 960) < 500 && Math.abs(y - 560) < 240) continue; ctx.save(); ctx.translate(x, y); ctx.rotate((r() - .5) * .5); ctx.fillStyle = "#1a1a1a"; const s = 30 + r() * 50; ctx.fillRect(-s / 2, -s / 2, s, s * 1.2); ctx.filter="grayscale(1) contrast(1.7)"; ctx.drawImage(T[(i*19)%T.length],-s/2,-s/2,s,s*1.2); ctx.restore(); } ring(960, 560, 300, 90, "#f8c8b0", 50); }
    btn(); if (k === 10) tear(f, 6, 200, 3);
    soften(.9); bloom(.2, 12); grain(f, .14); return;
  }
  if (f < 170) { collageBW(ctx, 9, 2.0); bigCount(ctx, "133K", 1, 600); text(ctx, "is with " + BRAND1, 1110, 520, 60, { color: ORANGE, alpha: .5, align: "center" }); soften(1); grain(f, .16); return; }
  // ---- H: "is with <brand>" + the orange line taking off ----
  fill("#070707");
  if (f < 174) {
    ctx.save();ctx.filter="blur(1px)";ctx.globalAlpha=.8;text(ctx,"is with "+BRAND1,786,540,88,{weight:600,align:"center",color:ORANGE});ctx.restore();tear(f,18,175,4);
    ctx.fillStyle = "#eee"; ctx.fillRect(310, 742, 26, 22); ctx.strokeStyle = "#ddd"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(336, 754); ctx.lineTo(1380, 736); ctx.stroke();
    
  } else {
    // the chart zooms in under a caption that stays put (measured: scale .756 at f176, 1.0 at f180, 1.69 at f192)
    const d = f - 176, k = .756 + d * .0585, ox = 225 - 6 * d - .73 * d * d, oy = 849 + 3.4 * d + .42 * d * d, cw = 1270 * k, ch = 500 * k;
    chart(ctx, { x: ox, y: oy, w: cw, h: ch, ax: E.out3(prog(f, 172, 178)), line: 1, lineLen: 1.14, rise: .7, labels: f > 181 ? 1 : 0, fs: 20 * k, lw: 3.2 });
    const tip = .78 * E.out3(prog(f, 177, 188)), K = [[0, .058], [.12, .15], [.2, .20], [.24, .26], [.33, .31], [.43, .38], [.48, .46], [.52, .50], [.6, .55], [.63, .59], [.7, .72], [.75, .85], [.8, .98]];
    if (tip > 0) { ctx.save(); const light=ctx.createLinearGradient(ox,oy,ox+tip*cw,oy);
      light.addColorStop(0,"#cb4612");light.addColorStop(.7,"#ff7622");light.addColorStop(.95,"#ff963f");light.addColorStop(1,"#ffebb3");
      ctx.strokeStyle=light; ctx.lineWidth=4.2; ctx.lineCap="round"; ctx.lineJoin = "round"; ctx.shadowColor = "rgba(226,102,26,.6)"; ctx.shadowBlur = 14; ctx.beginPath(); ctx.moveTo(ox, oy - K[0][1] * ch);
      for (let u = 0; u <= tip; u += .004) { let i = 0; while (i < K.length - 2 && K[i + 1][0] < u) i++; const q = (u - K[i][0]) / (K[i + 1][0] - K[i][0]); ctx.lineTo(ox + u * cw, oy - lerp(K[i][1], K[i + 1][1], E.sine(clamp(q))) * ch); } ctx.stroke();ctx.shadowBlur=24;ctx.stroke();ctx.lineWidth=1.35;ctx.shadowBlur=0;ctx.strokeStyle="rgba(255,217,145,.68)";ctx.stroke(); ctx.restore(); }
    words(ctx, ["is", "with", ...BRAND1.split(" ")], 0, 540, 88, [prog(f, 174, 177), 1, 1, 1], { left: 394, colors: [ORANGE, ORANGE, ORANGE, ORANGE], weights: [400, 400, 600, 600], dim: 1 });
  }
  if (f === 173) tear(f, 10, 240, 8);
  bloom(.3, 10); grain(f, .08);
}

function capWords(f) {
  // reverse-order arrival: "grows" first (f39), "this" last (f48); whole caption fades f93-99
  const all = [...CAP1[0], ...CAP1[1]], n = all.length, out = 1 - prog(f, 93, 99); if (out <= 0 || f < 39) return;
  const al = i => clamp((f - (38 + (n - 1 - i) * 1.05)) / 3);
  ctx.save(); ctx.globalAlpha = out;
  words(ctx, CAP1[0], 960, 506, 65, CAP1[0].map((_, i) => al(i)), { rise: -14, dim: 1 });
  words(ctx, CAP1[1], 960, 564, 65, CAP1[1].map((_, i) => al(i + CAP1[0].length)), { rise: -14, dim: 1 });
  ctx.restore();
}


