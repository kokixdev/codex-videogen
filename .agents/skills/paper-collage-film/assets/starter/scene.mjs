import * as THREE from './node_modules/three/build/three.module.js';

const q = new URLSearchParams(location.search);
const config = await (await fetch(q.get('config') || 'scene.json')).json();
const width = Number(q.get('width') || config.width || 1920);
const height = Number(q.get('height') || config.height || 1080);
const paperHz = config.paperHz || 15;
const renderer = new THREE.WebGLRenderer({ antialias:true, preserveDrawingBuffer:true });
renderer.setSize(width,height);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(config.background || '#211c19');
const camera = new THREE.PerspectiveCamera(37,width/height,.05,80);
scene.add(camera);
const ambient = new THREE.HemisphereLight('#fff7df','#6f665e',2.0);
scene.add(ambient);
const sun = new THREE.DirectionalLight('#fff4dc',2.1);
sun.position.set(-4,6,9);
sun.target.position.set(0,0,0);
sun.castShadow=true;
sun.shadow.mapSize.set(config.shadowSize || 1024,config.shadowSize || 1024);
Object.assign(sun.shadow.camera,{left:-12,right:12,top:9,bottom:-9,near:1,far:35});
sun.shadow.bias=-.0004;
sun.shadow.normalBias=.015;
scene.add(sun,sun.target);
const loader=new THREE.TextureLoader(), textures=new Map();
const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const mix=(a,b,t)=>a+(b-a)*t;
function key(t,frames,field,fallback){
  const list=(frames||[]).filter(f=>Number.isFinite(f[field]));
  if(!list.length)return fallback;
  if(t<=list[0].t)return list[0][field];
  for(let i=1;i<list.length;i++){
    const a=list[i-1],b=list[i];
    if(t<=b.t)return mix(a[field],b[field],smooth((t-a.t)/(b.t-a.t)));
  }
  return list.at(-1)[field];
}
async function texture(file){
  if(!file)return null;
  if(!textures.has(file))textures.set(file,loader.loadAsync(file).then(tex=>{
    tex.colorSpace=THREE.SRGBColorSpace;
    tex.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
    return tex;
  }));
  return textures.get(file);
}
function geometry(w,h,bend=0){
  const geo=new THREE.PlaneGeometry(w,h,14,10);
  if(bend){
    let p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      let x=p.getX(i)/w*2,y=p.getY(i)/h*2;
      p.setZ(i,bend*(.8*x*x+.4*y*y-.4*x*y));
    }
    geo.computeVertexNormals();
  }
  return geo;
}
async function layer(spec){
  const map=await texture(spec.src);
  const aspect=map ? map.image.width/map.image.height : 1;
  const h=spec.h??2,w=spec.w??h*aspect;
  const material=new THREE.MeshStandardMaterial({
    map,color:spec.color||'#ffffff',roughness:.98,metalness:0,
    side:THREE.DoubleSide,alphaTest:map ? .45 : 0
  });
  // Transparent texture pixels must be removed from both the material and shadow.
  if(map)material.alphaTest=.45;
  const g=geometry(w,h,spec.bend??.045);
  // Keep the pivot at the stationary hinge, and maintain UV coordinates on the paper.
  const pivot=spec.pivot,ax=pivot==='left'?-w/2:pivot==='right'?w/2:0,ay=pivot==='bottom'?-h/2:pivot==='top'?h/2:0;
  g.translate(-ax,-ay,0);
  const mesh=new THREE.Mesh(g,material);
  const rest=g.attributes.position.array.slice();
  const curlAxis=spec.curlAxis||(pivot==='bottom'||pivot==='top'?'y':'x');
  const axis=curlAxis==='y'?1:0,span=axis===1?h:w;
  const direction=(pivot==='right'||pivot==='top')?-1:1;
  // Without a hinge, curl progressively from the lower/left paper edge.
  const anchored=(axis===0&&['left','right'].includes(pivot))||(axis===1&&['top','bottom'].includes(pivot));
  const origin=anchored?0:-span/2;
  const flex={rest,axis,span,direction:anchored?direction:1,origin,last:null};
  mesh.castShadow=spec.castShadow!==false;
  mesh.receiveShadow=spec.receiveShadow!==false;
  if(map)mesh.customDepthMaterial=new THREE.MeshDepthMaterial({
    depthPacking:THREE.RGBADepthPacking,map,alphaTest:.45,side:THREE.DoubleSide
  });
  return {mesh,spec,flex};
}
const sets=[];
for(const spec of config.scenes){
  const group=new THREE.Group();
  const layers=[];
  for(const l of spec.layers){const item=await layer(l);group.add(item.mesh);layers.push(item);}
  group.visible=false;
  scene.add(group);
  sets.push({group,layers,spec});
}
// A camera-attached opaque sheet. The preceding set and next set switch
// only while the sheet fully covers the frame; the paper cannot clip behind a subject.
const wipeMap=await texture(config.wipe?.src);
const wipe=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({
  map:wipeMap,color:wipeMap?'#ffffff':(config.wipe?.color||'#a92b24'),
  depthTest:false,depthWrite:false,side:THREE.DoubleSide
}));
wipe.renderOrder=9999;
wipe.position.z=-.25;camera.add(wipe);
function pose(item,local){
  const s=item.spec,m=item.mesh,fr=Math.floor((local+1e-6)*paperHz)/paperHz;
  const start=s.enter?.at??0, d=s.enter?.duration??.35;
  const end=s.exit?.at??Infinity, ed=s.exit?.duration??.4;
  const a=s.enter?smooth((fr-start)/d):1, b=s.exit?smooth((fr-end)/ed):0;
  m.visible=fr>=(s.visibleFrom??(s.enter?start:-Infinity))&&fr<(s.visibleUntil??(s.exit?end+ed:Infinity));
  if(!m.visible)return;
  let x=key(fr,s.keyframes,'x',s.x??0),y=key(fr,s.keyframes,'y',s.y??0),z=key(fr,s.keyframes,'z',s.z??0);
  let rz=key(fr,s.keyframes,'rz',s.rz??0),rx=key(fr,s.keyframes,'rx',s.rx??0),ry=key(fr,s.keyframes,'ry',s.ry??0),scale=key(fr,s.keyframes,'scale',s.scale??1);
  const mode=s.enter?.mode;
  if(mode==='slap'){z+=(1-a)*3;scale*=1+.3*(1-a);rz+=(1-a)*.35;rx+=(1-a)*.45;}
  if(mode==='slide')x+=(1-a)*(s.enter.side==='left'?-9:9);
  if(mode==='rise')y-=(1-a)*6;
  if(mode==='fold'){if(s.pivot==='bottom'||s.pivot==='top')rx+=(s.pivot==='bottom'?1:-1)*(1-a)*1.5;else ry+=(s.pivot==='right'?-1:1)*(1-a)*1.5;}
  if(s.exit?.mode==='fly'){x+=b*(s.exit.side==='right'?8:-8);y+=b*2;rz+=b*.8;z+=b*2;}
  if(s.exit?.mode==='peel'){x-=b*3;y+=b*1.8;ry+=b*1.8;rz-=b*.6;z+=b*2;}
  // Cylindrical arc along the original flat paper coordinate. The hinge remains
  // fixed, UVs follow the surface, and the alpha-cut shape casts its real shadow.
  const curl=key(fr,s.keyframes,'curl',s.curl??0),f=item.flex;
  if(f && f.last!==curl){
    const attr=m.geometry.attributes.position;
    for(let i=0;i<attr.count;i++){
      const base=i*3,xyz=[f.rest[base],f.rest[base+1],f.rest[base+2]];
      if(Math.abs(curl)>1e-5){
        const q=(xyz[f.axis]-f.origin)*f.direction,theta=curl*q/f.span,r=f.span/curl;
        xyz[f.axis]=f.origin+f.direction*r*Math.sin(theta);
        xyz[2]+=r*(1-Math.cos(theta));
      }
      attr.setXYZ(i,...xyz);
    }
    attr.needsUpdate=true;m.geometry.computeVertexNormals();m.geometry.computeBoundingSphere();f.last=curl;
  }
  m.position.set(x,y,z);
  m.rotation.set(rx,ry,rz);
  m.scale.setScalar(scale);
}
window.renderAt=(t)=>{
  const idx=Math.max(0,sets.findIndex((u,i)=>t>=u.spec.start&&(i===sets.length-1||t<sets[i+1].spec.start)));
  let set=sets[idx], local=t-set.spec.start, cam=set.spec.camera||[];
  for(let i=0;i<sets.length;i++)sets[i].group.visible=i===idx;
  for(const item of set.layers)pose(item,local);
  camera.position.set(key(local,cam,'x',0),key(local,cam,'y',0),key(local,cam,'z',10));
  camera.lookAt(key(local,cam,'lookX',0),key(local,cam,'lookY',0),key(local,cam,'lookZ',0));
  const heightAtWipe=2*.25*Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
  const sw=heightAtWipe*camera.aspect, sh=heightAtWipe;
  const half=(config.wipe?.duration??.85)/2;
  wipe.visible=false;
  for(let i=1;i<sets.length;i++){
    const at=sets[i].spec.start;
    if(sets[i].spec.transition!=='cut' && Math.abs(t-at)<half){
      const u=smooth((t-at+half)/(2*half));
      wipe.visible=true;wipe.scale.set(sw*2.8,sh*3.0,1);
      wipe.position.x=mix(-sw*2.1,sw*2.1,u);
      wipe.rotation.z=.08*Math.sin(Math.PI*u);
      break;
    }
  }
  renderer.render(scene,camera);
};
window.renderAt(0);
window.ready=true;
