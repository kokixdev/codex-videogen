// The 3D push button: chrome base, red cap, our own embossed play marks. Drawn with three.js into an offscreen canvas.
// v2 (owner review 24): product-shot render. Physically based materials, a studio environment for the reflections,
// a key light with soft cast shadows, a back light, a contact shadow on the ground, filmic tone mapping.
// The "dark" look (opening shot: only an edge light) keeps the hand-written rim shader.
import * as THREE from "three";
import { W, H } from "./core.js";
const rad = THREE.MathUtils.degToRad;
const gl = document.createElement("canvas"); gl.width = W; gl.height = H;
const R = new THREE.WebGLRenderer({ canvas: gl, alpha: true, antialias: true, preserveDrawingBuffer: true, premultipliedAlpha: true });
R.setSize(W, H, false); R.setClearColor(0x000000, 0);
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.NeutralToneMapping; R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(22, W / H, .1, 200);

// ---------- studio environment (what the chrome and the clear coat reflect) ----------
// The camera always sits on +z; the button turns instead. So the studio is fixed relative to the lens, like a real product table.
const env = new THREE.Scene();
const basic = (k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide });
env.add(new THREE.Mesh(new THREE.SphereGeometry(30, 48, 24), basic(.5)));                                   // white cyclorama
{ const fl = new THREE.Mesh(new THREE.CircleGeometry(30, 48), basic(.4)); fl.rotation.x = -Math.PI / 2; fl.position.y = -6; env.add(fl); }
{ const sb = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), basic(1.3)); sb.position.set(-1, 8, -5); sb.lookAt(0, 0, 0); env.add(sb); }           // big soft box, above and behind
{ const sb = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 9), basic(3.5)); sb.position.set(-9, 3, 4); sb.lookAt(0, 1, 0); env.add(sb); }           // strip light, camera left
function flag(deg, wdeg, k) { const a = rad(deg), w = 2 * 10 * Math.tan(rad(wdeg / 2)); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 16), basic(k)); m.position.set(Math.sin(a) * 10, 2, Math.cos(a) * 10); m.lookAt(0, 2, 0); env.add(m); }
flag(124, 34, .015); flag(36, 6, .03); flag(-70, 9, .2); flag(-146, 13, .35);                                // black flags: the dark bands in the chrome
const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(env, .008).texture; scene.environmentIntensity = .9;

// ---------- lights ----------
const key = new THREE.DirectionalLight(0xfff3e8, 1.3); key.position.set(-1.6, 6.4, 2.4); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 5; key.shadow.bias = -.0004; key.shadow.normalBias = .012;
Object.assign(key.shadow.camera, { left: -2.2, right: 2.2, top: 2.2, bottom: -2.2, near: .5, far: 16 }); key.shadow.camera.updateProjectionMatrix(); scene.add(key);
const back = new THREE.DirectionalLight(0xffffff, 1.3); back.position.set(2.6, 3.2, -5); scene.add(back);
const glow = new THREE.PointLight(0xffe9e4, 0, 0, 2); glow.position.set(-.2, 3.2, -3.4); scene.add(glow);   // soft pool of light on the far side of the cap

// ---------- materials ----------
const pChr = new THREE.MeshStandardMaterial({ color: 0xf6f3ea, metalness: 1, roughness: .17 });
const pLip = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: .3 });
const pRed = new THREE.MeshPhysicalMaterial({ color: 0x7f0513, roughness: .48, metalness: 0, clearcoat: .1, clearcoatRoughness: .3, envMapIntensity: .2 });
const pMark = new THREE.MeshPhysicalMaterial({ color: 0x56030c, roughness: .55, metalness: 0, clearcoat: .15, clearcoatRoughness: .3, envMapIntensity: .22 });
const pLine = new THREE.MeshStandardMaterial({ color: 0xe8a8b0, roughness: .45, metalness: 0, envMapIntensity: .35 });
const pGround = new THREE.ShadowMaterial({ opacity: .5 });

const VS = `varying vec3 vN; varying vec3 vW; void main(){ vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const FS = `precision highp float; varying vec3 vN; varying vec3 vW;
uniform vec3 uColor, uKey, uRimCol; uniform float uAmb, uKeyI, uRim, uRimPow, uChrome, uTopMask;
void main(){ vec3 N = normalize(vN); vec3 V = normalize(cameraPosition - vW); vec3 L = normalize(uKey);
  float d = max(dot(N,L),0.); vec3 col = uColor * (uAmb + uKeyI*d);
  if (uChrome > .5) { float v = N.y < -.3 ? .05 : .93; col = vec3(v, v*.985, v*.94) * (uAmb + uKeyI*d); }
  float fr = pow(1. - max(dot(N,V),0.), uRimPow);
  col += uRimCol * uRim * (fr * mix(1., 1. - smoothstep(.2,.8,N.y), uTopMask) + uChrome * .5 * (1. - smoothstep(.0,.03,vW.y)));
  gl_FragColor = vec4(col, 1.); }`;
const U = () => ({ uColor: { value: new THREE.Color(0x4a2c26) }, uKey: { value: new THREE.Vector3(-.55, .75, .35) }, uRimCol: { value: new THREE.Color(0xffffff) }, uAmb: { value: 0 }, uKeyI: { value: 0 }, uRim: { value: 0 }, uRimPow: { value: 9 }, uChrome: { value: 0 }, uTopMask: { value: 0 } });
const dRed = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: U() }), dLine = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: U() }), dMark = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: U() }), dChr = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: U() });
dChr.uniforms.uChrome.value = 1; dMark.uniforms.uColor.value.set(0x3a221e); const darks = [dRed, dLine, dMark, dChr];

// ---------- geometry ----------
function lathe(pts, seg = 220) { return new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg); }
function roundEdge(r, y0, y1, rad2, n = 10, dome = .012) { const p = [[0, y0], [r - .004, y0], [r, y0 + .004], [r, y0 + .012], [r, y1 - rad2 - .012], [r, y1 - rad2]]; for (let i = 1; i <= n; i++) { const a = i / n * Math.PI / 2; p.push([r - rad2 + rad2 * Math.cos(a), y1 - rad2 + rad2 * Math.sin(a)]); } p.push([0, y1 + dome]); return p; }
const g = new THREE.Group(); scene.add(g); const parts = [];
function part(geo, pbr, dark, parent = g) { const m = new THREE.Mesh(geo, pbr); m.castShadow = true; m.receiveShadow = true; parent.add(m); parts.push([m, pbr, dark]); return m; }
part(lathe(roundEdge(1.17, 0, .42, .035, 10, 0)), pChr, dChr);          // base
part(lathe(roundEdge(1.07, .42, .49, .025, 8, 0)), pLip, dChr);         // lip under the cap
const TOP = .80; const cap = part(lathe(roundEdge(1.0, .47, TOP, .075, 18)), pRed, dRed);
const emb = new THREE.Group(); cap.add(emb);
function tri(size) { const s = new THREE.Shape(); const r = size; s.moveTo(-r * .62, -r * .78); s.lineTo(r * .86, 0); s.lineTo(-r * .62, r * .78); s.closePath(); const ge = new THREE.ExtrudeGeometry(s, { depth: .008, bevelEnabled: true, bevelSize: .013, bevelThickness: .012, bevelSegments: 4 }); ge.rotateX(-Math.PI / 2); return ge; }
const MARKS = [[-.50, .30, .14, .5], [-.56, -.16, .16, .2], [-.16, -.54, .21, -.4], [.36, -.42, .17, -.9], [.58, .04, .14, -1.3], [.05, .34, .16, -.2]];
for (const [x, z, s, rot] of MARKS) { const m = part(tri(s), pMark, dMark, emb); m.position.set(x, TOP + .004, z); m.rotation.y = rot;
  for (const [dx, dz, ry] of [[-.5, 1.7, .25], [.75, 1.55, -.3]]) { const st = part(new THREE.BoxGeometry(.0045, .006, s * .62), pLine, dLine, emb); st.position.set(x + dx * s, TOP + .012, z + dz * s); st.rotation.y = ry; } }
const ground = new THREE.Mesh(new THREE.CircleGeometry(9, 64), pGround); ground.rotation.x = -Math.PI / 2; ground.position.y = .001; ground.receiveShadow = true; scene.add(ground);

/** o: {elev, az, roll (deg), width (px of the base on screen), cx, cy (screen position of the button's middle), look: "red" | "wash" | "dark",
 *      press, wash 0..1 (paler, hotter light on the cap), ground (false hides the contact shadow), shadow (ground shadow strength), expo (exposure)} */
// Ray-traced plates (owner review 25): Blender Cycles renders of the lit button, one transparent PNG per drawButton call (plates/b<frame>_<call>.png).
const plates = {}, edge = document.createElement("canvas"); let plateF = -1, plateI = 0;
export async function loadPlates() {
  let list = []; try { list = await (await fetch("./v4/list.json")).json(); } catch (e) { console.log("no plates, using the browser button"); }
  await Promise.all(list.map(n => new Promise(res => { const im = new Image(); im.onload = () => { plates[n] = im; res(); }; im.onerror = () => res(); im.src = "./v4/" + n + ".webp"; })));
  console.log("plates", Object.keys(plates).length);
}
export function drawButton(ctx, o) {
  if (window.__rec) window.__rec.push(Object.assign({ f: window.__f }, o));
  if (window.__f !== plateF) { plateF = window.__f; plateI = 0; }
  {
    const im = plates["b" + String(plateF).padStart(4, "0") + "_" + plateI++];
    if (!im && !window.__rec) throw Error("Missing plate "+plateF);
    if (im && o.look === "dark") {
      // dim ray-traced body, plus the reference's thin light line along one side of the silhouette: the silhouette shifted a few pixels, minus itself
      ctx.save(); ctx.filter = "saturate(.39) sepia(.2) brightness(.54)"; ctx.drawImage(im, 0, 0, W, H); ctx.restore();
      const k = Math.min(1, Math.max(0, ((o.elev ?? 4) - 10) / 24)), dx = -4.1, dy = 5 - 9.1 * k, a = Math.min(1, (o.rim ?? 1) * 1.1);
      edge.width = W; edge.height = H; const x = edge.getContext("2d");
      x.filter = "brightness(0) invert(1)"; x.drawImage(im, dx, dy, W, H); x.filter = "none"; x.globalCompositeOperation = "destination-out"; x.drawImage(im, 0, 0, W, H); x.drawImage(im, .6, 0, W, H);
      x.globalCompositeOperation="source-in";
      let warm=x.createLinearGradient(460,0,1450,0);
      warm.addColorStop(0,"#ffddad");warm.addColorStop(.46,"#fffdf0");warm.addColorStop(1,"#cfc0a8");
      x.fillStyle=warm;x.fillRect(0,0,W,H);
      ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = a; ctx.filter = "blur(.7px)"; ctx.drawImage(edge, 0, 0); ctx.drawImage(edge, 0, 0); ctx.globalAlpha = a * .86; ctx.filter = "blur(13px)"; ctx.drawImage(edge,0,0);ctx.drawImage(edge,0,0);ctx.filter="blur(31px)";ctx.globalAlpha=.46;ctx.drawImage(edge,0,0);ctx.restore();
      ctx.save(); const light=ctx.createLinearGradient(0,100,0,800);
      light.addColorStop(0,"rgba(255,238,205,.23)"); light.addColorStop(.55,"rgba(250,225,197,.04)"); light.addColorStop(1,"rgba(255,246,208,0)");
      x.clearRect(0,0,W,H); x.globalCompositeOperation="source-over"; x.drawImage(im,0,0,W,H); x.globalCompositeOperation="source-in"; x.fillStyle=light; x.fillRect(0,0,W,H);
      ctx.globalCompositeOperation="screen"; ctx.globalAlpha=k*(o.top??1)*.32; ctx.drawImage(edge,0,0); ctx.restore();
      return;
    }
    if (im) {
      ctx.save();
      if(plateF>=104 && plateF<=132){
        ctx.filter="contrast(1.095) saturate(1.32) brightness(1.035)";
      }else{
        ctx.filter="contrast(1.075) saturate(1.23) brightness(1.06)";
      }
      ctx.drawImage(im,0,0,W,H);ctx.restore();
      ctx.save();ctx.globalCompositeOperation="screen";ctx.globalAlpha=.12;ctx.filter="blur(18px) contrast(1.38)";ctx.drawImage(im,0,0,W,H);ctx.restore();
      return;
    }
  }
  const { elev = 12, az = 0, roll = 0, width = 1000, cx = W / 2, cy = H / 2, look = "red", press = 0 } = o;
  const d = 2.34 * H / (2 * Math.tan(rad(11)) * width), e = rad(elev);
  g.rotation.y = -rad(az);                                                     // the button turns; the studio stays with the lens
  cam.position.set(0, .42 + Math.sin(e) * d, Math.cos(e) * d); cam.up.set(0, 1, 0); cam.lookAt(0, .42, 0); cam.rotateZ(rad(roll));
  cam.setViewOffset(W, H, W / 2 - cx, H / 2 - cy, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  cap.position.y = -press * .1;
  const dark = look === "dark";
  for (const [m, pbr, dk] of parts) m.material = dark ? dk : pbr;
  ground.visible = !dark && o.ground !== false; pGround.opacity = o.shadow ?? .5;
  if (dark) {                       // only an edge light: o.rim strength, o.top 0..1 how much of the cap shows
    const top = o.top ?? 0;
    for (const m of darks) { const u = m.uniforms; u.uRim.value = (o.rim ?? 1) * 3.2; u.uRimPow.value = o.rimPow ?? 9; u.uTopMask.value = o.topMask ?? 0; u.uAmb.value = .5 * top; u.uKeyI.value = .8 * top; }
    dMark.uniforms.uKeyI.value = .5 * top; dChr.uniforms.uAmb.value = .03 + .1 * top; dChr.uniforms.uKeyI.value = 0;
  } else {
    const w = look === "wash" ? (o.wash ?? .5) : 0;
    pRed.emissive.set(0xff7480); pRed.emissiveIntensity = w * .1; pMark.emissive.set(0xff7480); pMark.emissiveIntensity = w * .06;
    back.intensity = .9 + .8 * w; glow.intensity = 3 + (o.grad ?? 0) * 4 + w * 10; R.toneMappingExposure = (o.expo ?? 1) * (1 + w * .1);
  }
  R.render(scene, cam); ctx.drawImage(gl, 0, 0);
}


