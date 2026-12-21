import {photos} from "./field.js";
// Shots I-V: dashboard, counters, curves, collage, wall, text cards, logo. Frames 195-616.
import { cfg, BAR, W, H, ctx, cv, text, words, tw, logo, clamp, lerp, prog, E, rng, mk, bloom, grain, vignette, soften, tear, blocks, smear, threshold, ORANGE, GREEN, fmt, loadImg, font } from "./core.js";
export const T = []; export async function initAssets(n = 104) { for (let i = 0; i < n; i++) T.push(await loadImg(`thumbs/u${String(i).padStart(3, "0")}.jpg`)); buildCaches(); }
const fill = (c, x = ctx) => { x.fillStyle = c; x.fillRect(0, 0, W, H); };
const BG = "#060706";
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function cover(c, img, x, y, w, h) { const s = Math.max(w / img.width, h / img.height), sw = w / s, sh = h / s; c.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h); }

// ---------- collages ----------
const cache = {};
function collageInto(c, seed, n = 46, frame = true, k = 1) {
  const r = rng(seed * 99 + 1); c.fillStyle = "#0b0b0b"; c.fillRect(0, 0, W, H);
  for (let i = 0; i < n; i++) { const big = r() < .35, w = (big ? 300 + r() * 320 : 150 + r() * 200) * k, h = w * (r() < .5 ? .62 : 1.25) * (.9 + r() * .2), x = r() * (W + 200) - 100 - w / 2, y = r() * (H + 200) - 100 - h / 2, im = T[Math.floor(r() * T.length)];
    if (frame && r() < .45) { c.fillStyle = "#f4f2ee"; c.fillRect(x - 10, y - 10, w + 20, h + 20 + (r() < .5 ? 34 : 0)); } cover(c, im, x, y, w, h); }
}
function buildCaches() {
  for (const s of [3, 5, 9, 11, 12, 13, 14]) { const c2 = mk(); const x = c2.getContext("2d"); collageInto(x, s, 70, true); const g = mk(); const gx = g.getContext("2d"); gx.filter = "grayscale(1) contrast(1.7) blur(1.5px)"; gx.drawImage(c2, 0, 0); gx.filter = "none"; threshold(g, 70, 150); cache["bw" + s] = g; }
  const c3 = mk(); collageInto(c3.getContext("2d"), 21, 110, true, .62); cache.col = c3;
  const px = mk(64, 36), p = px.getContext("2d"); p.filter = "grayscale(1)"; p.drawImage(c3, 0, 0, 64, 36); const big = mk(), b = big.getContext("2d"); b.imageSmoothingEnabled = true; b.filter = "blur(14px) brightness(.15) contrast(.9)"; b.drawImage(px, -60, -40, W + 120, H + 80); cache.pix = big;
  const hi = mk(), hx = hi.getContext("2d"); hx.filter = "grayscale(1) brightness(2.2)"; hx.drawImage(cache.col, 0, 0); hx.filter = "none"; threshold(hi, 22, 48); hx.globalCompositeOperation = "multiply"; hx.fillStyle = "#ece8de"; hx.fillRect(0, 0, W, H); cache.hi = hi;
  buildWall();
}
export function collageBW(c, seed, z = 1) { const g = cache["bw" + seed] || cache.bw3; c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.drawImage(g, -W / 2, -H / 2); c.restore(); }
export function bigCount(c, s, a = 1, size = 640) { c.save(); c.globalAlpha = a; text(c, s, 960, 560, size, { align: "center", weight: 600, track: -.07, color: "#f1efea" }); c.restore(); }
function pixBg(f, light = 0) { ctx.drawImage(cache.pix, -((f * 1.2) % 40), 0); if (light) { ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.fillStyle = `rgba(150,156,152,${light})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }

// ---------- dashboard pieces (design units; s scales them) ----------
export function dashCard(c, o) { // big number + "views" + green chip
  const { val, chip, x = 384, y = 180, s = 1, glitch = 0, chipCol = GREEN } = o; c.save(); fill(BG, c); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = "#b9b9b4"; c.lineWidth = 2.5; rr(c, 0, 0, 2400, 1600, 62); c.stroke();
  const card=c.createLinearGradient(0,0,1230,730);
  card.addColorStop(0,"#1b1d20");card.addColorStop(.54,"#101115");card.addColorStop(1,"#0a0b0e");c.fillStyle=card;c.fill();
  c.save(); c.clip();
  const rb=c.createRadialGradient(1240,175,0,1240,175,430);rb.addColorStop(0,"rgba(18,164,104,.12)");rb.addColorStop(1,"rgba(10,40,21,0)");c.fillStyle=rb;c.fillRect(0,0,1920,940);c.restore();
  BAR.on=!!glitch;
  text(c, Math.round(val) + "M", 182, 182, 167, { weight: 600, track: -.05, color: "#f3f1ec" }); text(c, "views", 696, 190, 142, { weight: 300, color: "#bdbab4", track: -.03 });
  c.fillStyle="#0c2e20";c.strokeStyle="#155539";c.lineWidth=2; rr(c, 1103, 124, 446, 120, 60); c.fill();c.stroke(); text(c, "+" + fmt(chip), 1162, 186, 64, { color: chipCol, weight: 500 });
  BAR.on=false;
  c.save();c.strokeStyle="rgba(208,225,216,.095)";c.lineWidth=2;
  for(let j=0;j<3;j++){c.beginPath();c.moveTo(225,410+j*196);c.lineTo(2200,410+j*196);c.stroke();}c.restore();
  ["100k", "75k", "50k"].forEach((l, i) => text(c, l, 186, 410 + i * 196, 48, { align: "right", color: "#8d8b86", weight: 400 }));
  c.restore();
}
export function bigViews(c, o) { // line + "views" + chip close-up
  const { chip, x = 100, y = 600, s = 1, glow = 0 } = o; fill(BG, c); c.save(); c.fillStyle = "#bdbab4"; c.fillRect(0, y - 328 * s, W, 4); c.translate(x, y); c.scale(s, s);
  text(c, "views", 0, 0, o.glitch ? 250 : 240, { weight: o.glitch ? 900 : 300, color: o.glitch ? "#e8e5de" : "#bdbab4", track: o.glitch ? -.13 : -.03 });
  if (chip) { BAR.on=!!o.glitch; c.fillStyle = "#10271c"; rr(c, 670, -120, 684, 198, 99); c.fill();c.strokeStyle="#1e4c38";c.lineWidth=2;c.stroke();c.save(); c.shadowColor = GREEN; c.shadowBlur = 26 + glow * 60; text(c, "+" + fmt(chip), 1012, -18, 98, { color: GREEN, weight: 500, align: "center" }); BAR.on=false;c.restore(); }
  c.restore();
}
const SIDE = ["Dashboard", "Projects", "Partners", "Invoices", "Wallet", "Reports", "Inbox", "Team"], MET = ["Reach", "Retention", "Reply rate", "Cost per view", "Audience fit"];
const CH = [["Plays", "2.4M", "#3fa9e8"], ["Viewers", "61.3K", "#f2c9de"], ["Save rate", "5.2%", "#b58be6"], ["Sign-ups", "3.4K", "#f09a2c"]];
const LC = ["#f09a2c", "#2b8fd6", "#e58aa6", "#a77fe0"];
/** the whole dashboard page in design units (the f258 frame at 960x540); cam = {ox, oy, s} where s is screen px per unit */
function dash(c, cam, o = {}) {
  fill(BG, c); c.save(); c.scale(cam.s, cam.s); c.translate(-cam.ox, -cam.oy);
  // sidebar (words run off the left edge like the reference)
  c.fillStyle = "#141614"; rr(c, -200, 0, 463, 50, 12); c.fill(); const sy = [26, 125, 180, 233, 288, 342, 440, 495];
  SIDE.forEach((s, i) => text(c, s, 143, sy[i], 22, { align: "right", color: "#cfcdc8", weight: 400, track: 0 })); text(c, "Workspace", 143, 398, 15, { align: "right", color: "#8a8884", weight: 400 });
  c.strokeStyle = "#1c1e1c"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(282, -200); c.lineTo(282, 1400); c.stroke();
  // top stat cards
  c.strokeStyle = "#2b2d31"; rr(c, 313, -60, 398, 88, 16); c.stroke(); rr(c, 725, -60, 398, 88, 16); c.stroke(); text(c, "Reach", 330, 0, 19, { color: "#9d9b96", weight: 400 }); text(c, "4,200 total", 604, 0, 19, { color: "#9d9b96", weight: 400 }); text(c, "Reply rate", 742, 0, 19, { color: "#9d9b96", weight: 400 });
  // score card
  const finish=c.createLinearGradient(313,55,760,392);finish.addColorStop(0,"#15201f");finish.addColorStop(.68,"#0f1114");finish.addColorStop(1,"#0b0c10");c.fillStyle=finish;rr(c, 313, 55, 900, 346, 20);c.fill();c.stroke(); text(c, "Score", 336, 86, 19, { color: "#a5a39e", weight: 400, track: 0 });
  c.lineWidth = o.ringW ?? 5; c.strokeStyle = "#16241f"; c.beginPath(); c.arc(447, 243, 108, 0, 7); c.stroke(); c.save();c.lineCap="round";const mint=c.createLinearGradient(356,316,495,150);mint.addColorStop(0,"#088c70");mint.addColorStop(1,"#43ffc6");c.shadowColor="#169477";c.shadowBlur=16;c.strokeStyle=mint;c.beginPath(); c.arc(447, 243, 108, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * .82 * (o.ring ?? 1)); c.stroke();c.restore();
  text(c, "82", 447, 236, 70, { align: "center", weight: 400, color: "#f1efea" }); text(c, "Strong", 447, 285, 19, { align: "center", color: "#19b890", weight: 400, track: 0 });
  MET.forEach((m, i) => { const y = 153 + i * 48.3; text(c, m, 594, y, 21, { color: "#dedcd6", weight: 400, track: 0 }); c.fillStyle = "#171917"; c.fillRect(594, y + 20, 600, 1.5); });
  // performance card
  c.strokeStyle = "#2b2d31"; c.lineWidth = 1.5; rr(c,313,428,900,520,20);c.fillStyle="#0d0f12";c.fill();c.stroke();
  c.fillStyle = "#191b1f"; rr(c, 336, 452, 330, 44, 12); c.fill(); c.fillStyle = "#26292d"; rr(c, 340, 455, 187, 38, 10); c.fill();
  text(c, "Daily results", 358, 475, 18, { color: "#e6e4de", weight: 400, track: 0 }); text(c, "Running total", 553, 474, 18, { color: "#c2c0ba", weight: 400, track: 0 });
  let x = 336; CH.forEach(([a, b, col], i) => { const wA = tw(c, a, 17.5, 400, 0), wB = tw(c, b, 17.5, 400, 0), w = 46 + wA + wB + 16; c.fillStyle = col + "22"; rr(c, x, 518, w, 38, 14); c.fill();
    c.fillStyle = col; c.beginPath(); c.arc(x + 19, 536, 9.5, 0, 7); c.fill(); c.strokeStyle = "#0b0b0b"; c.lineWidth = 1.8; c.beginPath(); c.moveTo(x + 14.5, 536.5); c.lineTo(x + 18, 540); c.lineTo(x + 24, 532.5); c.stroke();
    if (o.pills !== 0) { text(c, a, x + 36, 538, 17.5, { color: i === 1 ? col : "#e6e4de", weight: 400, track: 0 }); text(c, b, x + 44 + wA, 538, 17.5, { color: col, weight: 400, track: 0 }); } x += w + 12; });
  ["100k", "75k", "50k", "25k", "0"].forEach((l, i) => text(c, l, 362, 599 + i * 57, 15, { align: "right", color: "#8d8b86", weight: 400, track: 0 }));
  // lines
  const L = o.lines ?? 1; if (L > 0) { c.lineWidth = 2.65; c.lineCap = "round"; const X0 = 380, X1 = 985, fn = [u => 700 - 95 * Math.sin(u * 9 + .6) - 70 * u, u => 720 - 80 * Math.sin(u * 9 + .2) - 30 * u, u => 770 - 40 * Math.sin(u * 7 + 2.6) - 60 * u, u => 775 + 36 * Math.sin(u * 7 + 2.2) + 20 * u];
    fn.forEach((g, i) => { c.save();c.shadowBlur=9;c.shadowColor=LC[i]+"80"; c.strokeStyle = LC[i]; c.beginPath(); const n = 120, m = Math.floor(n * L); for (let k = 0; k <= m; k++) { const u = k / n; k ? c.lineTo(X0 + (X1 - X0) * u, g(u)) : c.moveTo(X0 + (X1 - X0) * u, g(u)); } c.stroke();c.restore(); }); }
  c.strokeStyle = "#2a2c2a"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(1000, 560); c.lineTo(1000, 850); c.stroke();
  ["8.0%", "6.0%", "4.0%", "2.0%", "1.0%", "0.0%"].forEach((l, i) => text(c, l, 1074, 583 + i * 50.3, 16, { align: "right", color: "#b49ad8", weight: 400, track: 0 }));
  ["Jan 27", "Jan 30", "Feb 2", "Feb 5"].forEach((l, i) => text(c, l, 560 + i * 150, 852, 14, { align: "right", color: "#8d8b86", weight: 400, track: 0 }));
  c.strokeStyle = "#1c1e1c"; c.beginPath(); c.moveTo(1098, 400); c.lineTo(1098, 1000); c.stroke();
  c.restore();
}
export function healthPanel(c, o) { dash(c, { ox: 150, oy: 20, s: 3.2 }); }
export function perfPanel(c, o) { dash(c, { ox: 330, oy: 334, s: 3.14 }, { lines: 0 }); }

// ---------- curves ----------
function path(c, pts, upTo = 1e9) { c.beginPath(); let st = false; for (const [x, y] of pts) { if (x > upTo) break; st ? c.lineTo(x, y) : c.moveTo(x, y); st = true; } }
function spline(keys, step = 6) { const out = []; for (let i = 0; i < keys.length - 1; i++) { const [x0, y0] = keys[i], [x1, y1] = keys[i + 1]; for (let x = x0; x < x1; x += step) { const u = (x - x0) / (x1 - x0); out.push([x, lerp(y0, y1, E.sine(u))]); } } out.push(keys[keys.length - 1]); return out; }
function smooth(keys, step = 8) { // Catmull-Rom through the keys
  const p = [keys[0], ...keys, keys[keys.length - 1]], out = []; for (let i = 1; i < p.length - 2; i++) { const n = Math.max(2, Math.ceil((p[i + 1][0] - p[i][0]) / step)); for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(d => .5 * ((2 * p[i][d]) + (-p[i - 1][d] + p[i + 1][d]) * t + (2 * p[i - 1][d] - 5 * p[i][d] + 4 * p[i + 1][d] - p[i + 2][d]) * t2 + (-p[i - 1][d] + 3 * p[i][d] - 3 * p[i + 1][d] + p[i + 2][d]) * t3))); } } out.push(keys[keys.length - 1]); return out; }
const J = smooth([[-60, 900], [300, 800], [560, 660], [800, 430], [1000, 250], [1090, 190], [1250, 110], [1500, 60]]);
const Lc = smooth([[-700, -420], [-560, -300], [-300, -120], [0, 0], [300, -40], [690, -105], [900, -130], [1290, -285], [1560, -435], [1700, -560], [1900, -760]]);
const Q = spline([[-830, 560], [-60, 1090], [790, 320], [1560, 870], [2117, 473], [2600, 215], [2983, 126], [3400, 104], [4600, 100]]);

// ---------- the wall of thumbnails: thousands of small cards at different depths, the camera drifting into them ----------
function buildWall(){}
function wall(f){photos(ctx,T,f)}
function icons(c, x, y, s, vals, a) { // heart, comment, bookmark, send + counts
  c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.rotate(-.012);c.shadowColor="#000";c.shadowBlur=14; c.strokeStyle = "#f1efea"; c.lineWidth = 6.5; c.lineJoin = "round"; c.lineCap = "round"; let px = 0;
  const draw = [() => { c.beginPath(); c.moveTo(0, -14); c.bezierCurveTo(-10, -44, -58, -34, -56, 0); c.bezierCurveTo(-54, 26, -20, 44, 0, 62); c.bezierCurveTo(20, 44, 54, 26, 56, 0); c.bezierCurveTo(58, -34, 10, -44, 0, -14); c.stroke(); },
  () => { c.beginPath(); c.arc(0, 4, 50, .25 * Math.PI, 2.2 * Math.PI); c.lineTo(46, 54); c.closePath(); c.stroke(); },
  () => { c.beginPath(); c.moveTo(-36, -46); c.lineTo(36, -46); c.lineTo(36, 54); c.lineTo(0, 22); c.lineTo(-36, 54); c.closePath(); c.stroke(); },
  () => { c.beginPath(); c.moveTo(-58, -38); c.lineTo(58, -38); c.lineTo(8, 58); c.lineTo(-12, 2); c.closePath(); c.moveTo(-12, 2); c.lineTo(58, -38); c.stroke(); }];
  vals.forEach((v, i) => { c.save(); c.translate(px + 62, 8 - i * 7); draw[i](); c.restore(); const w = text(c, v + "K", px + 140, 10 - i * 7, 84, { weight: 500, color: "#f1efea", track: -.04 }); px += 140 + w + 44; });
  c.restore();
}
function glowLine(pts, w, col, core, g = 1, upTo = 1e9) { ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; if (g > 0) { ctx.shadowColor = col; ctx.shadowBlur = 48 * g; ctx.strokeStyle = col; ctx.lineWidth = w * 1.5; path(ctx, pts, upTo); ctx.stroke(); ctx.stroke(); } ctx.shadowBlur = 0; ctx.strokeStyle = col; ctx.lineWidth = w; path(ctx, pts, upTo); ctx.stroke(); if (core) { ctx.strokeStyle = core; ctx.lineWidth = w * .34; path(ctx, pts, upTo); ctx.stroke(); } ctx.restore(); }
function capFade(ws, f, f0, width, step = 3, y = 540) { const size = 60 * width / words(ctx, ws, 960, -500, 60, ws.map(() => 1), { weight: 600, track: -.025 }); words(ctx, ws, 960, y, size, ws.map((_, i) => clamp((f - (f0 + i * step)) / 4)), { weight: 600, dim: 1, track: -.025 }); }

export function shots2(f) {
  // ---- I: dashboard card counting ----
  if (f < 205) { const k = f - 195; dashCard(ctx, { val: 28 + k * 9.7, chip: 37500 + k * 12500, glitch: f === 204, x: 282 - k * 2, y: 180 - k * 1.5, s: 1 + k * .004 }); if (f === 204) tear(f, 5, 80); bloom(.3, 10); grain(f, .08); return; }
  // ---- J: orange curve over the date axis ----
  if (f < 218) { fill(BG); const gl = f >= 216, z = gl ? 1.45 : 1 + (f - 205) * .003; ctx.save(); ctx.translate(0, 540); ctx.scale(z, z); ctx.translate(0, -540);
    const a=ctx.createLinearGradient(0,900,1200,100);a.addColorStop(0,"#bb4512");a.addColorStop(.8,"#ff7823");a.addColorStop(1,"#ffcf7a");ctx.shadowColor="#fe641a99";ctx.shadowBlur=20;ctx.strokeStyle=a;ctx.lineWidth=gl?22:10; ctx.lineCap = "butt"; path(ctx, J, 790 + (f - 205) * 38); ctx.stroke();ctx.shadowBlur=0;
    BAR.on = gl; ["Mar 3", "Mar 6", "Mar 9", "Mar 12", "Mar 15", "Mar 18"].forEach((l, i) => { const x = [26, 324, 656, 988, 1524, 1850][i]; text(ctx, l, x, gl ? 900 : 1040, 44, { color: "#8d8b86", weight: 400, align: "center" }); }); BAR.on = false; ctx.restore(); bloom(.3, 10); grain(f, .08); return; }
  // ---- K: "views +N" close-up, then the number alone, huge and glowing ----
  if (f < 235) { const chip = 290000 + (f - 219) * 11250;
    if (f===227 || (f>=229 && f<=233)) { fill("#040705"); ctx.save(); ctx.shadowColor = GREEN; ctx.shadowBlur = 90; text(ctx, "+" + fmt(chip), 1010, 600, f===233?850:420, { color: "#22e07a", weight: 500, align: "center", track: -.03 }); ctx.restore(); ctx.fillStyle = "rgba(190,190,185,.55)"; ctx.fillRect(0, 262, W, 5); soften(f===233?19:4); bloom(.8, 30); grain(f, .1); return; }
    const z = f >= 227 && f < 230 ? 1 + (f - 226) * .06 : 1; bigViews(ctx, { chip, s: z, x: 100 - (z - 1) * 300, y: 600, glitch: f === 218 || f >= 233 });
    if (f >= 227 && f < 230) { const t2 = mk(); t2.getContext("2d").drawImage(cv, 0, 0); ctx.save(); ctx.filter = `blur(${8 + (f - 227) * 5}px)`; ctx.drawImage(t2, 0, 0); ctx.restore(); }
    bloom(.35, 12); grain(f, .08); return; }
  // ---- L: thick curve sweeping ----
  if (f < 250) { fill(BG); const white = f===237 || f===248, z = 1 + .35 * Math.pow(prog(f, 245, 250), 2), tx0 = 540 - (f - 238) * 47, ty0 = 580 - (f - 238) * 20.7; ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-960 + tx0, -540 + ty0);
    ctx.lineCap = "round"; ctx.shadowBlur=white?0:16;ctx.shadowColor="#d7621977";ctx.strokeStyle=white?"#e9e7e2":"#f17a25"; ctx.lineWidth = white ? 14 : f===249?48:22; if (white) ctx.setLineDash([6, 5]); path(ctx, Lc, Math.max(650,650 + (f - 237) * 175)); ctx.stroke(); ctx.restore(); bloom(.35, 12); grain(f, .08); return; }
  if (f < 252) { BAR.on = true; dash(ctx, { ox: 15, oy: 65+(f-250)*7, s: 2.03 }, { ringW: 20, lines: 0 }); BAR.on = false; bloom(.28, 10); grain(f, .09); return; }
  // ---- M: dashboard, score ring ----
  if(f===266){BAR.on=true;dash(ctx,{ox:480,oy:470,s:3.1},{lines:1});BAR.on=false;grain(f,.08);return;} if (f < 267) { const gl = f >= 264; BAR.on = gl; dash(ctx, gl ? { ox: 170, oy: 10, s: 2.8 } : { ox: 0, oy: lerp(58, -22, E.out3(prog(f, 252, 264))), s: 2 }, { ring: E.out3(prog(f, 250, 262)), ringW: gl ? 20 : 5, lines: gl ? 0 : 1 }); BAR.on = false; bloom(.28, 10); grain(f, .08); return; }
  // ---- N: zoom on the tabs and chips, then across the chart to the % axis ----
  if (f < 291) { let cam;
    if (f < 279) { const t = E.out3(prog(f, 267, 279)); cam = { ox: lerp(190, 307, t), oy: lerp(178, 334, t), s: lerp(2.19, 2.63, t) }; dash(ctx, cam, { lines: .38*E.sine(t), pills: 1 }); }
    else if (f < 282) { BAR.on = true; dash(ctx, { ox: 600, oy: 610, s: 3.6 }, { lines: 0 }); BAR.on = false; }
    else { const t = prog(f, 282, 291); cam = { ox: lerp(560, 524, t), oy: lerp(560, 470, E.io2(t)), s: 3.1 }; dash(ctx, cam, { lines: E.out3(prog(f, 282.5, 287)) * .62 }); }
    bloom(.28, 10); grain(f, .08); return; }
  // ---- O: colour collage with the orange money counter ----
  if (f < 302) { const z = 1.04 + (f - 291) * .006, wh = f < 294; ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.filter = wh ? "grayscale(1) invert(1) contrast(1.5) brightness(1.15) blur(2px)" : "blur(2.2px) saturate(1.15) contrast(1.1) brightness(.74)"; ctx.drawImage(cache.col, -960, -540); ctx.restore();
    const v = 2710 + (f - 291) * 410; ctx.save(); const g = ctx.createLinearGradient(0, 400, 0, 700); g.addColorStop(0, wh ? "#e9b400" : "#f08a1c"); g.addColorStop(.55, wh ? "#e0a800" : "#e2661a"); g.addColorStop(1, wh ? "#c98f00" : "#8a3608"); ctx.shadowColor = wh ? "rgba(0,0,0,0)" : "rgba(255,120,20,.7)"; ctx.shadowBlur = 30;ctx.shadowColor="rgba(0,0,0,.94)";ctx.shadowOffsetY=7; text(ctx, "$" + v, 960, 548, 300, { align: "center", weight: 700, color: g, track: -.045, alpha: .93 }); ctx.restore();
    if (f === 291) { smear(420); ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(0, 0, W, H); }
    soften(1.6); bloom(.3, 16); vignette(.35); grain(f, .1); return; }
  // ---- P: likes / comments / saves / shares counting up ----
  if (f < 315) { pixBg(f); const k = f - 302, t = clamp((f - 301) / 14), y = 290 + 330 * (1 - (1 - t) * (1 - t)), vals = [58, 31, 44, 19].map(v => Math.round(v + k * 9.4));
    icons(ctx, 270, y, 1, vals, clamp((k + 1) / 2) * (f >= 312 ? .8 : 1)); if (f >= 313) soften(1);
    bloom(.3, 10); grain(f, .09); return; }
  // ---- Q: the red curve catching fire ----
  if (f < 340) {
    const hot = f === 339; pixBg(f, hot ? .18 : 0);
    let s, ox, oy;
    if (f < 318) { s = 1.02; ox = [-575, -266, -190][f - 315]; oy = [884, 443, 290][f - 315]; }
    else if (f < 328) { s = 1; ox = -110 + (f - 318) * 58; oy = lerp(140, -100, E.out3(prog(f, 318, 325))); }
    else if (f < 336) { s = 1.45; ox = 1239 + (f - 333) * 34; oy = 435 + (f - 333) * 3; }
    else if (!hot) { s = 1.49; ox = [1686, 1688, 1806][f - 336]; oy = [17, 17, -103][f - 336]; }
    else { s = 1.62; ox = 1869; oy = -109; }
    if (f === 325) { ctx.save(); ctx.filter = "saturate(1.3) contrast(1.15) brightness(.95)"; ctx.drawImage(cache.col, f === 325 ? -40 : 30, 0); ctx.restore(); tear(f, 12, 180, 3); }
    if (f === 327) { ctx.drawImage(cache.hi, 0, 0); grain(f, .12); return; }
    ctx.save(); ctx.scale(s, s); ctx.translate(-ox, -oy);
    const lab = (t2, x, y) => { if (hot) { ctx.save(); ctx.shadowColor = "rgba(255,255,255,.7)"; ctx.shadowOffsetX = 3; ctx.shadowOffsetY = 3; ctx.shadowBlur = 2; text(ctx, t2, x, y, 66, { align: "center", color: "#1c1e1d", weight: 500 }); ctx.restore(); } else text(ctx, t2, x, y, f < 328 ? 92 : 66, { align: "center", color: "#f1efea", weight: 500, track: -.04 }); };
    if (f===326) glowLine(Q,20,"#ffd9c2","#ffffff",1); else if (f < 318) glowLine(Q, 13, "#ffd9c2", "#ffffff", .5);
    else if (hot) glowLine(Q, 24, "#f4f2ec", "#ffffff", 1.2, 2832);
    else { const g = f < 328 ? -40 + (f - 317) * 100 : 1e9; glowLine(Q, 9, "#c8281a", null, 0); if (g > -40) glowLine(Q, 9, "#ff5a14", "#ffe2c0", f < 328 ? .8 : 1.1, f < 336 ? g : (f === 338 ? 2720 : 2540)); }
    if (hot) { ctx.strokeStyle = "#f4f2ec"; ctx.lineWidth = 5; path(ctx, Q.filter(p => p[0] >= 2832)); ctx.stroke(); }
    lab("100", -60, 1182); lab("210", 804, 216); lab("140", 1610, 990); if (f >= 328) { lab("235", 1980, 400); lab("255", 2740, 35); }
    ctx.restore(); if (hot) { soften(2.5); bloom(.6, 30); } else bloom(f >= 328 ? .55 : .3, f >= 328 ? 26 : 12); grain(f, .1); return;
  }
  // ---- R: black, a small "B" counter, then the giant counter flickering between a dark and a black-and-white background ----
  if (f < 341) { fill("#0a0b0e"); grain(f, .05); return; }
  if (f < 344) { fill("#040404"); const v = [11, 19, 24][f - 341], x = [1150, 960, 960][f - 341]; const w = text(ctx, v + "B", x, 540, 112, { align: "center", weight: 500, track: -.05, color: "#eceae4" }); text(ctx, "8", x + w / 2 + 4, 540, 112, { weight: 500, color: "#2c2c2c", track: -.05 }); text(ctx, "3", x + w / 2 + 66, 540, 112, { weight: 500, color: "#161616" }); bloom(.4, 10); grain(f, .08); return; }
  if (f < 356) { const idx = Math.floor((f - 344) / 2), v = [38, 57, 76, 95, 114, 133][idx], dark = [344, 346, 349, 350, 355].includes(f), r = rng(f * 3 + 1);
    if (dark) { pixBg(f, .08); ctx.save(); ctx.translate(-2500 - idx * 200, 330 - idx * 30); ctx.scale(1.25, 1.25); glowLine(Q, 16, "rgba(240,238,232,.75)", "#ffffff", .7); ctx.restore(); ctx.save(); ctx.filter = "blur(1.5px)"; text(ctx, String(255 - idx * 5), 250 + r() * 200, 700 + r() * 150, 100, { color: "#c9c7c1", weight: 500, alpha: .8 }); text(ctx, String(245 - idx * 5), 1250 + r() * 300, 760 + r() * 200, 100, { color: "#a9a7a1", weight: 500, alpha: .7 }); ctx.restore(); }
    else { ctx.save(); ctx.filter = "blur(5px) brightness(.86)"; collageBW(ctx, [11, 12, 13, 14][idx % 4], 1.25 + (f % 2) * .06); ctx.restore(); soften(5); text(ctx, String(190 + Math.floor(r() * 150)), 60 + r() * 300, 620 + r() * 200, 150, { color: "#8b8b88", weight: 500, alpha: .9 }); text(ctx, String(200 + Math.floor(r() * 60)), 1300 + r() * 300, 700 + r() * 200, 130, { color: "#9a9a96", weight: 500, alpha: .8 }); }
    if (f === 355) { ctx.save(); ctx.globalCompositeOperation = "screen"; const g = ctx.createLinearGradient(0, 0, W, H); for (let i = 0; i <= 12; i++) g.addColorStop(i / 12, ["rgba(120,40,40,.35)", "rgba(40,110,60,.3)", "rgba(50,60,130,.35)"][i % 3]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = "#e8e6e0"; font(ctx, 600, 600); ctx.letterSpacing = "-42px"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#121212"; ctx.fillText(v + "K", 960, 560); ctx.strokeText(v + "K", 960, 560); ctx.restore(); }
    else { ctx.save(); if(!dark){
      const shade=ctx.createRadialGradient(960,540,130,960,540,805);
      shade.addColorStop(0,"rgba(0,0,0,.44)");shade.addColorStop(1,"rgba(0,0,0,0)");
      ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);
    }
    ctx.shadowColor=dark?"rgba(255,255,255,.36)":"rgba(0,0,0,.92)";ctx.shadowBlur=dark?26:38; bigCount(ctx, v + "K", .96, 650); ctx.restore(); }
    soften(1.4); grain(f, .18); return; }
  if (f < 357) { fill("#070707"); const r = rng(9); ctx.fillStyle = "#cfcdc8"; for (let i = 0; i < 22; i++) ctx.fillRect(1050 + r() * 400, 620 + r() * 330, 6 + r() * 30, 3 + r() * 12); grain(f, .16); return; }
  // ---- S: the wall ----
  if (f === 454) { fill("#ffffff"); return; }
  if (f < 454) { wall(f); const a = 1 - prog(f, 417, 429); if (f >= 366 && a > 0) { ctx.save(); ctx.shadowColor="rgba(0,0,0,.94)";ctx.shadowBlur=21;ctx.globalAlpha = a; capFade(cfg.wall, f, 366, 1158, 2); ctx.restore(); } bloom(.2, 12); vignette(.4); grain(f, .1); return; }
  // ---- T / U / V: text cards and logo ----
  fill("#0b0c10");
  if (f < 502) { const z = 1 - .012 * prog(f, 456, 504); ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-960, -540); capFade(cfg.tagline, f, 449.6, 1185, 1.7); ctx.restore(); }
  else if (f === 551) { fill("#f4f4ec"); return; } else if (f < 551) { const z = 1 - .012 * prog(f, 502, 552); ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-960, -540); capFade(cfg.cta, f, 499, 450, 2.2); ctx.restore(); }
  else logo(ctx, 960, 540, 1, 1 - .01 * prog(f, 552, 617));
  bloom(.18, 8); grain(f, .05);
}


