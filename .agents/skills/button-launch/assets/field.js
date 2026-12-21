import * as THREE from 'three';
import {W,H,mk,prog,rng,E,clamp,lerp} from './core.js';
let field;
function init(images){
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(59,W/H,12,13000);
 const R=new THREE.WebGLRenderer({canvas:mk(),antialias:true,preserveDrawingBuffer:true,alpha:false});
 R.setSize(W,H,false);R.setClearColor(0x090a0d);
 const atlas=mk(3072,2304),a=atlas.getContext('2d'),rand=rng(86470);
 // Padded texture cells keep neighbouring images out of the lower mip levels.
 images.forEach((im,i)=>{
   const x=i%12*256,y=Math.floor(i/12)*256;
   a.drawImage(im,x,y,256,256);
 });
 const tex=new THREE.CanvasTexture(atlas); tex.flipY=false;
 const g=new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1,1));
 const cards=[];
 for(let k=0;k<20500;k++){
   const z=1050+rand()*20300,x=(rand()-.5)*18100,y=(rand()-.5)*10300;
   const id=Math.floor(rand()*images.length),im=images[id],ar=im.width/im.height;
   const w=132+rand()*153,h=w*(rand()<.46?1.26:.64);
   cards.push([x,y,-z,w,h,id,ar,(rand()-.5)*.43,(rand()-.5)*.31,(rand()-.5)*.135,rand()<.12?1:0,.68+.37*rand()]);
 }
 cards.sort((a,b)=>a[2]-b[2]);
 for (const [idx,name] of ['place','info','spin'].entries()) g.setAttribute(name,new THREE.InstancedBufferAttribute(new Float32Array(cards.flatMap(v=>v.slice(idx*4,idx*4+4))),4));
 g.instanceCount=cards.length;
 const uniforms={atlas:{value:tex},rush:{value:0},reveal:{value:0},dark:{value:0},focus:{value:0}};
 const material=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms,
 vertexShader:`
 attribute vec4 place,info,spin;
 varying vec2 st,cell,crop;varying float depth,edge,luma,incidence;
 uniform float rush;
 void main(){
  st=vec2(uv.x,1.-uv.y); cell=vec2(mod(info.y,12.),floor(info.y/12.));
  float ratio=place.w/(info.x*info.z);crop=min(vec2(1.),vec2(ratio,1./ratio));
  vec3 p=position*vec3(place.w,info.x,1.);
  float ax=spin.x,ay=info.w,az=spin.y;
  p.xy=mat2(cos(az),sin(az),-sin(az),cos(az))*p.xy;
  p.xz=mat2(cos(ay),sin(ay),-sin(ay),cos(ay))*p.xz;
  p.yz=mat2(cos(ax),sin(ax),-sin(ax),cos(ax))*p.yz;
  vec4 mv=modelViewMatrix*vec4(p+place.xyz,1.);
  depth=-mv.z;edge=spin.z;luma=spin.w;incidence=ay;
  gl_Position=projectionMatrix*mv;
 }`,
 fragmentShader:`
 uniform sampler2D atlas;
 uniform float rush,reveal,dark,focus;
 varying vec2 st,cell,crop; varying float depth,edge,luma,incidence;
 void main(){
  float fog=smoothstep(2400.,10500.,depth);
  float opacity=smoothstep(250.-rush*125.,850.-rush*485.,depth)*(1.-smoothstep(8150.,10900.,depth));
  if(opacity<.005)discard;
  vec2 q=(st-.5)*crop*.94+.5;
  vec3 col=texture2D(atlas,(cell+q)/vec2(12.,9.),.1+1.25*fog).rgb;
  if(edge>.5 && (min(st.x,1.-st.x)<.029||st.y<.025||st.y>.91)) col=vec3(.79,.78,.72);
  float Y=dot(col,vec3(.25,.68,.07));
  col=mix(vec3(Y)*vec3(.99,1.,.965),col,reveal);
  col*=luma*(1.-fog*.67)*dark;
  float lens=abs(depth-focus)/max(depth,600.);
  col+=vec3(.015,.017,.023)*min(lens,1.);
  vec2 screen=gl_FragCoord.xy/vec2(1920.,1080.)-.5;
  col*=1.-(1.-reveal)*.57*exp(-14.*screen.x*screen.x-46.*screen.y*screen.y);
  gl_FragColor=vec4(col,opacity);
 }`});
 const batch=new THREE.Mesh(g,material);batch.frustumCulled=false;scene.add(batch);
 return {camera,R,scene,uniforms};
}
export function photos(ctx,T,f){
 if(!field)field=init(T);
 const {camera,R,scene,uniforms:u}=field;
 const t=prog(f,357,454),color=E.sine(prog(f,412,441)),rush=prog(f,408,454),drift=E.sine(prog(f,357,446));
 const travel=13*(f-357)+8800*rush**3.65;
 camera.position.set(155*Math.sin(3.9*t)-80+220*rush**2,80*Math.cos(t*4.4)-40+65*rush,-travel);
 camera.rotation.set(.014*Math.sin(6*t)+.043*rush**3,.035*Math.sin(4.1*t)-.08*rush**3,-.023+.044*drift+.22*rush**4,'YXZ');
 camera.fov=59+17*rush**3;camera.updateProjectionMatrix();
 u.reveal.value=color; u.rush.value=rush; u.dark.value=lerp(.36,.52,drift)+color*.46;u.focus.value=2600-1550*rush;
 R.render(scene,camera);
 ctx.save();ctx.filter='blur('+(2.25-1.94*color)+'px) contrast(1.05)';ctx.drawImage(R.domElement,0,0);ctx.restore();
 const exposure=prog(f,435,454)**2;
 if(exposure>0){
   const lens=mk(),c=lens.getContext('2d'); c.drawImage(ctx.canvas,0,0);
   const steps=Math.ceil(3+exposure*15);
   for(let j=1;j<=steps;j++){
    const t=j/steps,k=1+t*exposure*(.09+.54*prog(f,448,454)**2);
    ctx.save();ctx.translate(960,540);ctx.rotate(-.019*exposure*t);ctx.scale(k,k);ctx.globalAlpha=1/(1+j);ctx.drawImage(lens,-960,-540);ctx.restore();
   }
 }
}

