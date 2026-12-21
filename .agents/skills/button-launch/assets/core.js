// Shared helpers. Everything is a pure function of the frame number so any frame can be drawn on its own.
export const W = 1920, H = 1080, FPS = 24, TOTAL = 617;
export const cfg = await (await fetch("config.json")).json();
export const BRAND = [cfg.brand[0],cfg.brand[1]||""], BRAND1 = cfg.brand.join(" ");
export const ORANGE = "#e2661a", GREEN = "#19c964", RED = "#c8102e";
export const cv = document.getElementById("main"), ctx = cv.getContext("2d");
export const FONT = "Inter";
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const prog = (f, a, b) => clamp((f - a) / (b - a));
export const E = {
  out3: t => 1 - Math.pow(1 - t, 3), out5: t => 1 - Math.pow(1 - t, 5), in3: t => t * t * t, in2: t => t * t,
  io3: t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), io2: t => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  sine: t => -(Math.cos(Math.PI * t) - 1) / 2, expo: t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
};
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function mk(w = W, h = H) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }

export function font(c, size, weight = 500) { c.font = `${weight} ${size}px ${FONT}`; }
/** text with tracking; align: left|center|right; returns width */
export const BAR = { on: false };
export function text(c, s, x, y, size, o = {}) {
  const { weight = 500, color = "#fff", align = "left", track = -0.02, alpha = 1, base = "middle" } = o;
  c.save(); font(c, size, weight); c.letterSpacing = (track * size) + "px"; c.fillStyle = color; c.globalAlpha *= alpha; c.textBaseline = base;
  const w = c.measureText(s).width; const x0 = align === "center" ? x - w / 2 : align === "right" ? x - w : x; c.textAlign = "left";
  if(BAR.on && typeof color==="string"){
    // The letters themselves shear into narrow bands under a scan error.
    const r=rng(Math.round(x*13+y*31+window.__f*7));
    for(let k=0;k<6;k++){
      c.save();c.beginPath();c.rect(x0-size,y+size*(k-3)*.22,w+2*size,.22*size+.15);c.clip();
      const dx=(r()-.5)*size*(k===2?1.1:.29);
      c.fillText(s,x0+dx,y); c.globalAlpha*=.5;c.fillText(s,x0+dx+size*.13,y);c.restore();
    }
  }
  else c.fillText(s, x0, y); c.restore(); return w;
}
export function tw(c, s, size, weight = 500, track = -0.02) { c.save(); font(c, size, weight); c.letterSpacing = (track * size) + "px"; const w = c.measureText(s).width; c.restore(); return w; }
/** a line of words; alphas[i] per word (0..1 arrived), dim colour for words still arriving */
export function words(c, ws, cx, y, size, alphas, o = {}) {
  const { weight = 500, color = "#fff", track = -0.02, rise = 0, weights } = o;
  const sp = tw(c, " ", size, weight, track) || size * .26; let tot = 0; const wd = ws.map((w, i) => { const v = tw(c, w, size, weights ? weights[i] : weight, track); tot += v; return v; }); tot += sp * (ws.length - 1);
  let x = o.left != null ? o.left : cx - tot / 2;
  ws.forEach((w, i) => { const a = E.sine(clamp(alphas[i])); if (a > 0) text(c, w, x, y + (1 - a) * rise, size, { weight: weights ? weights[i] : weight, color: o.colors ? o.colors[i] : color, track, alpha: o.dim ? lerp(0, 1, Math.min(1, a * 1.0)) * lerp(.45, 1, a) : a }); x += wd[i] + sp; });
  return tot;
}

// ---------- look: grain, bloom, vignette ----------
const grainT = []; { const r = rng(7); for (let k = 0; k < 4; k++) { const g = mk(512, 512), x = g.getContext("2d"), d = x.createImageData(512, 512); for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() - .5) * 150; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); grainT.push(g); } }
const tmp = mk(), tx = tmp.getContext("2d");
export function bloom(amount = .35, radius = 14, thresh = false) {
  tx.clearRect(0, 0, W, H); tx.filter = `blur(${radius}px)` + (thresh ? " contrast(1.6) brightness(.85)" : ""); tx.drawImage(cv, 0, 0); tx.filter = "none";
  ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = amount; ctx.drawImage(tmp, 0, 0); ctx.restore();
}
export function grain(f, a = .10) {
  const r = rng(f * 131 + 5), g = grainT[f % 4], ox = Math.floor(r() * 512), oy = Math.floor(r() * 512);
  ctx.save(); ctx.globalCompositeOperation = "overlay"; ctx.globalAlpha = a; ctx.fillStyle = ctx.createPattern(g, "repeat"); ctx.translate(-ox, -oy); ctx.fillRect(0, 0, W + 512, H + 512); ctx.restore();
}
export function vignette(a = .5) { const g = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * 1.05); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
export function soften(px = .7) { tx.clearRect(0, 0, W, H); tx.filter = `blur(${px}px)`; tx.drawImage(cv, 0, 0); tx.filter = "none"; ctx.save(); ctx.globalAlpha = .6; ctx.drawImage(tmp, 0, 0); ctx.restore(); }

// ---------- glitches ----------
/** horizontal slice tear: bands of the frame shift sideways */
export function tear(f, n = 9, amp = 160, seed = 1) {
  const r = rng(f * 977 + seed); tx.clearRect(0, 0, W, H); tx.drawImage(cv, 0, 0);
  for (let i = 0; i < n; i++) { const y = Math.floor(r() * H), h = 6 + Math.floor(r() * 70), dx = (r() - .5) * 2 * amp; ctx.drawImage(tmp, 0, y, W, h, dx, y, W, h); }
}
/** block glitch: quantise regions into chunky black/white bars (the "barcode" frames) */
export function blocks(f, n = 60, seed = 3, col = "#000") {
  const r=rng(f*313+seed); tx.clearRect(0,0,W,H);tx.drawImage(cv,0,0);
  ctx.save();ctx.imageSmoothingEnabled=false;
  for(let i=0;i<n;i++){
    const y=Math.floor(r()*68)*16,x=Math.floor(r()*115)*16,w=16*(1+Math.floor(r()*6)),h=4+Math.floor(r()*4)*5;
    ctx.globalAlpha=.36+r()*.52;ctx.drawImage(tmp,clamp(x+(r()-.5)*380,0,W-w),y,Math.max(1,w*.22),h,x,y,w,h);
  }
  ctx.restore();
}
/** smear the whole frame sideways (entry frames of the collage) */
export function smear(px = 60) { tx.clearRect(0, 0, W, H); tx.drawImage(cv, 0, 0); ctx.save(); const n = 14; for (let i = 0; i < n; i++) { ctx.globalAlpha = 1 / (i + 1); ctx.drawImage(tmp, (i / n - .5) * px * 2, 0); } ctx.restore(); }
export function threshold(c2, lo = 90, hi = 150) { const x = c2.getContext("2d"), d = x.getImageData(0, 0, c2.width, c2.height), p = d.data; for (let i = 0; i < p.length; i += 4) { const l = p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11; const v = l < lo ? 0 : l > hi ? 255 : (l - lo) / (hi - lo) * 255; p[i] = p[i + 1] = p[i + 2] = v; } x.putImageData(d, 0, 0); }
export function scanline(y, a = .5, h = 4, col = "255,255,255") { const g = ctx.createLinearGradient(0, y - h * 6, 0, y + h * 6); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.5, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(0, y - h * 6, W, h * 12); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, y, W, h * .5); }

// ---------- logo: five play marks in an arc + two-line name ----------
export function mark(c, cx, cy, s, color = "#fff") {
  c.save(); c.fillStyle = color; c.translate(cx, cy);
  const pts = [[-.42, .30, .34], [-.50, -.16, .42], [-.12, -.46, .62], [.36, -.34, .44], [.50, .12, .34]];
  for (const [x, y, k] of pts) { c.save(); c.translate(x * s, y * s); const r = k * s * .42; c.beginPath(); c.moveTo(-r * .62, -r * .78); c.lineTo(r * .82, 0); c.lineTo(-r * .62, r * .78); c.closePath(); c.lineJoin = "round"; c.lineWidth = r * .32; c.strokeStyle = color; c.stroke(); c.fill(); c.restore(); }
  c.restore();
}
export function logo(c, cx, cy, a = 1, s = 1) {
  c.save(); c.globalAlpha *= a; const fs = 74 * s, lh = 72 * s, wN = Math.max(tw(c, BRAND[0], fs, 600), tw(c, BRAND[1], fs, 600)), mw = 114 * s, gap = 20 * s, tot = mw + gap + wN, x0 = cx - tot / 2;
  mark(c, x0 + mw / 2, cy, 112 * s); text(c, BRAND[0], x0 + mw + gap, cy - (BRAND[1]?lh / 2:0), fs, { weight: 600 }); text(c, BRAND[1], x0 + mw + gap, cy + lh / 2, fs, { weight: 600 }); c.restore();
}
export const fmt = n => Math.round(n).toLocaleString("en-US");
export async function loadImg(src) { const i = new Image(); i.src = src; await i.decode(); return i; }

export function breakup(f){
  const bursts={132:1,133:.38,141:.95,142:1,153:.54,166:.7,173:.65,204:1,216:.35,217:.52,218:.83,234:1,250:.62,251:.38,264:.38,265:.73,266:.52,279:.51,280:.8,281:.45,291:.64,325:.45,355:.73};
  const amp=bursts[f]; if(!amp)return;
  tx.clearRect(0,0,W,H);tx.drawImage(cv,0,0);
  const r=rng(f*995);ctx.save();
  for(let j=0;j<12;j++){
    const y=Math.floor(r()*H),h=1+Math.floor(24*r()**3),dx=Math.round((r()-.5)*amp*110);
    ctx.globalAlpha=.38+r()*.5;ctx.drawImage(tmp,0,y,W,h,dx,y,W,h);
    ctx.globalAlpha=.38*amp;ctx.globalCompositeOperation='screen';ctx.drawImage(tmp,0,y,W,1,dx*.3,y+h,W,1);
    ctx.globalCompositeOperation='source-over';
  }
  ctx.restore();
}
