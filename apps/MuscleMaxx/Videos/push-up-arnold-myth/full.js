import * as THREE from 'three';
import '@fontsource/lilita-one/latin-400.css';
import {createMannequin} from './mannequin.mjs';
import {createStudio,createBackdrop,motionStrength} from './studio.mjs';
import rawWords from './words.json';
const W=540,H=960, out=document.querySelector('canvas'), ctx=out.getContext('2d',{alpha:false});
const scene=new THREE.Scene(), actor=createMannequin(), camera=new THREE.OrthographicCamera(-2,2,4,-4,.1,30);
scene.add(actor.group);
const renderer=createStudio(scene,324,576), backdrop=createBackdrop(W,H);
const coral='#ff9a7c', white='#f7f7fc', muted='#a6b0c1';
const ink='#111720', edges='#394553';
const clamp=(n)=>Math.min(1,Math.max(n,0));
const ease=n=>{const x=clamp(n);return x*x*(3-2*x);};
const lerp=THREE.MathUtils.lerp;
const shade=document.createElement('canvas'); shade.width=shade.height=128;
const s=shade.getContext('2d'), g=s.createRadialGradient(64,64,0,64,64,64);
g.addColorStop(0,'#000000cc');g.addColorStop(1,'#00000000');
s.fillStyle=g;s.fillRect(0,0,128,128);
const map=new THREE.CanvasTexture(shade);
for(const [x,z,w,d] of [[-.3,0,4.6,1.6],[-1.77,0,.6,.72],[.83,-.41,.46,.48],[.83,.41,.46,.48]]){
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
  plane.rotation.x=-Math.PI/2;plane.position.set(x,.003,z);scene.add(plane);
}

const duration=36;
const scenes=[
  [0,3.54,10,-22,4.5,3.8,1.11,.42],
  [3.54,6.5,28,-22,4.7,4.24,1.27,.27],
  [6.5,9,0,16,4.43,4.04,1.35,.3],
  [9,11.02,45,24,4.04,3.98,.81,.65],
  [11.02,16.14,-24,-3,4.33,4.14,.69,.46],
  [16.14,18.8,17,26,4.2,4.03,1.82,.25],
  [18.8,22.06,38,56,4.25,3.95,1.25,.92],
  [22.06,26.08,-11,-35,4.48,4.34,1.55,.64],
  [26.08,28.72,-10,-55,4.5,4.25,2.6,.4],
  [28.72,33,29,2,4.35,4.05,2.4,.42],
  [33,36,20,-12,4.6,4.5,2.6,.42],
];
function at(t,shot){
  const [a,b,left,right,wide,tight,period,rise]=shot;
  const u=ease((t-a)/(b-a)), cycle=Math.max(0,t-a-.1)/period;
  const y=a===6.5 && cycle>=1?1:.5+.5*Math.cos(2*Math.PI*cycle);
  return {style:'standard',y,angle:lerp(left,right,u),width:lerp(wide,tight,u),target:.56,shift:0,tremor:0,rise};
}
function paintActor(f){
  const half=f.width/2, angle=THREE.MathUtils.degToRad(f.angle);
  camera.left=-half; camera.right=half; camera.top=half*H/W; camera.bottom=-camera.top;
  camera.updateProjectionMatrix();
  camera.position.set(Math.sin(angle)*8,f.target+f.rise,Math.cos(angle)*8);
  camera.lookAt(0,f.target,0);
  actor.pose(f.y,f.style,0,0);
  renderer.render(scene,camera);
}
const cache=new Map();
const layer=document.createElement('canvas');layer.width=W;layer.height=H;
const lc=layer.getContext('2d');
function scaledActor(){
  lc.clearRect(0,0,W,H);
  lc.drawImage(renderer.domElement,0,0,W,H);
}
function actorFrame(t,shot,x=270,y=480,zoom=1){
  const f=at(t,shot);
  f.angle=Math.round(f.angle/5)*5;
  f.width=Math.round(f.width*5)/5;
  f.y=Math.round(f.y*16)/16;
  const key=[shot[0],f.angle,f.width,f.y].join('/');
  if(!cache.has(key)){
    paintActor(f);
    scaledActor();
    const cell=document.createElement('canvas');cell.width=W;cell.height=472;
    cell.getContext('2d').drawImage(layer,0,244,W,472,0,0,W,472);
    cache.set(key,cell);
  }
  ctx.save();
  ctx.translate(x-W*zoom/2,y-H*zoom/2);
  ctx.scale(zoom,zoom);
  const image=cache.get(key);
  const previous=at(Math.max(t-.037,shot[0]),shot);
  const smear=motionStrength(f,previous);
  const offset=(previous.y-f.y)*65;
  ctx.save();
  ctx.globalAlpha=smear*.22;
  ctx.filter='blur(2.4px)';
  ctx.drawImage(image,0,244-offset);
  ctx.restore();
  ctx.save();ctx.globalCompositeOperation='screen';ctx.filter='blur(4px)';ctx.globalAlpha=.18;
  ctx.drawImage(image,0,244);ctx.restore();
  ctx.drawImage(image,0,244);
  ctx.restore();
}
function box(x,y,w,h,r,fill,stroke){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();
  if(stroke){ctx.strokeStyle=stroke;ctx.stroke();}
}
function type(label,x,y,size,color=white,align='center',face='Lilita One'){
  ctx.font=size+'px "'+face+'",Arial';ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(label,x,y);
}
function line(x,y,xx,yy,color,width=1){
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(xx,yy);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
}
function wash(t,amber){
  const g=ctx.createRadialGradient(270,430,15,270,445,380);
  g.addColorStop(0,amber?'#fe863d38':'#455c802e');g.addColorStop(1,'#03060b00');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.save();ctx.globalAlpha=.35;
  for(let i=0;i<9;i++){
    const x=270+(i-4)*94;line(270+(i-4)*22,470,x,688,'#5c6d84');
  }
  for(let i=0;i<5;i++){const y=470+i*i*11;line(40,y,500,y,'#445267');}
  ctx.restore();
}
function fantasy(t,shot){
  const u=ease((t-3.54)/.68);
  const x=270+(1-u)*25,y=450;
  ctx.save();ctx.translate(x,y);ctx.scale(.82+u*.19,.82+u*.19);
  const g=ctx.createRadialGradient(0,-65,18,0,-60,236);
  g.addColorStop(0,'#ffc78dad');g.addColorStop(.52,'#d9623475');g.addColorStop(1,'#dc6b3500');
  ctx.fillStyle=g;ctx.fillRect(-250,-260,500,500);
  ctx.lineCap='round';ctx.lineJoin='round';
  for(const side of [-1,1]){
    const k=side* (1+.022*Math.sin(t*4));
    line(k*42,-52,k*114,-40,'#723824',66);
    line(k*114,-40,k*132,-115,'#723824',44);
    line(k*42,-52,k*114,-40,'#e58a57',54);
    line(k*114,-40,k*132,-115,'#ffd1a0',33);
    line(k*24,45,k*48,124,'#c77346',48);
    line(k*48,124,k*55,183,'#b36c4a',35);
  }
  ctx.beginPath(); ctx.moveTo(-89,-67);ctx.bezierCurveTo(-65,-99,65,-99,89,-67);
  ctx.bezierCurveTo(78,-17,50,0,40,53);ctx.lineTo(-40,53);
  ctx.bezierCurveTo(-50,0,-78,-17,-89,-67);ctx.closePath();
  const torso=ctx.createLinearGradient(-95,-60,95,30);
  torso.addColorStop(0,'#c46e46');torso.addColorStop(.45,'#ffcb9b');torso.addColorStop(1,'#ae4e32');
  ctx.fillStyle=torso;ctx.fill();ctx.strokeStyle='#ffd8b5';ctx.lineWidth=2;ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,-116,28,36,0,0,7);ctx.fillStyle=torso;ctx.fill();
  line(0,-77,0,-8,'#99533d',3);
  ctx.restore();
  type('THE EXPECTATION',270,224,20,coral);
  type('ARNOLD MODE?',270,265,53,white);
  if(t>=5.74){
    ctx.save();ctx.translate(270,562);ctx.rotate(-.095);
    box(-137,-23,274,46,5,'#190c0b','#ff876c');type('LET’S TEST THAT',0,0,29,coral);ctx.restore();
  }
}
const words=[];
for(const raw of rawWords){
  const w={...raw,word:raw.word.replace(/MuscleMax\.?/i,'MuscleMaxx.')};
  const previous=words.at(-1);
  if(previous && (/^,\d/.test(w.word)||(/^-ups?/i.test(w.word)&&/push$/i.test(previous.word)))){
    previous.word+=w.word;previous.end=w.end;
  }else words.push(w);
}
const groups=[];
for(const w of words){
  const group=groups.at(-1);
  if(!group||group.length>=4||/[.!?]$/.test(group.at(-1).word)||w.start-group.at(-1).end>.32)groups.push([w]);
  else group.push(w);
}
function caption(t){
  const group=groups.find((items,i)=>t>=items[0].start&&t<Math.min(groups[i+1]?.[0].start??duration,items.at(-1).end+.13));
  if(!group)return;
  let size=42;
  const phrase=group.map(w=>w.word).join(' ');
  ctx.font=size+'px "Lilita One"';
  size*=Math.min(1,455/ctx.measureText(phrase).width);
  ctx.font=size+'px "Lilita One"';
  let x=(W-ctx.measureText(phrase).width)/2;
  ctx.save();ctx.shadowColor='#000';ctx.shadowBlur=7;ctx.shadowOffsetY=4;
  for(const w of group){
    type(w.word,x,724,size,t>=w.start&&t<=w.end+.018?coral:white,'left');
    x+=ctx.measureText(w.word+' ').width;
  }
  ctx.restore();
}
function stat(label,from,to,delta,x,t,start){
  const u=ease((t-start)/.46);
  ctx.save();ctx.translate(x,548+(1-u)*15);ctx.globalAlpha=u;
  box(0,0,215,118,13,'#101822','#465365');
  type(label,14,21,17,muted,'left');
  type(delta,14,53,36,coral,'left');
  type(from+' → '+to,14,91,19,white,'left');
  ctx.restore();
}
function timeline(t,shot){
  const part=t<9?0:t<11.02?1:2;
  const active=[1,100,365][part];
  const n=part===0?1:part===1?100:365;
  type('THE ONE-YEAR CHALLENGE',270,192,22,muted);
  line(102,286,438,286,'#586577',2);
  [1,100,365].forEach((day,i)=>{
    const x=102+168*i;
    box(x-38,267,76,37,8,i===part?coral:'#212c3a');
    type('DAY '+day,x,286,15,i===part?ink:muted);
  });
  const u=ease((t-shot[0])/.48);
  ctx.save();ctx.globalAlpha=.35+.65*u;
  if(t>=13){
    type('66,795',270,581,81,coral);
    type('TOTAL REPS IF COMPLETED',270,632,18,white);
  }else{
    type(n+' '+(n===1?'REP':'REPS'),270,599,61,white);
    type('DAY '+active+' TARGET',270,643,17,coral);
  }
  ctx.restore();
}
function render(t){
  const shot=scenes.findLast(s=>t>=s[0]);
  const a=shot[0], local=t-a;
  ctx.drawImage(backdrop,0,0);
  wash(t,a===3.54);
  type('MUSCLEMAXX',36,109,20,white,'left');
  type('PUSH-UP MYTH',504,109,17,coral,'right');
  line(36,132,504,132,'#4c596b');
  if(a===3.54)fantasy(t,shot);
  else{
    const u=ease(local/(shot[1]-a));
    const zoom=a===0?lerp(.88,1.01,u):a===7?1:a>=22.06&&a<26.08?.83:1;
    actorFrame(t,shot,270,a<16.14?463:a<18.8?485:a<26.08?425:478,zoom);
    if(a===0){
      type('+1 PUSH-UP',270,218,63,white);
      type('EVERY DAY FOR A YEAR',270,270,26,coral);
    }else if(a<16.14) timeline(t,shot);
    else if(a<18.8){
      type('WHERE’S THE MUSCLE?',270,220,38,coral);
      line(270,276,270,328,'#ffa080');
    }else if(a<26.08){
      type('8-WEEK PUSH-UP STUDY',270,206,36,white);
      type('9 MEN IN PUSH-UP GROUP  /  2 SESSIONS A WEEK',270,249,17,coral);
      if(t>=22.06){
        stat('CHEST','17.0','20.8 mm','+3.8 mm',42,t,22.06);
        stat('TRICEPS','27.7','30.4 mm','+2.7 mm',283,t,22.72);
        type('AVERAGE THICKNESS  •  KIKUCHI & NAKAZATO, 2017',270,687,15,muted);
      }
    }else if(a<33){
      type(a===26.08?'BACK AND LEGS':'BUILD YOUR WHOLE BODY',270,220,43,white);
      type(a===26.08?'TRAIN THEM TOO':'PUSH     /     PULL     /     LEGS',270,273,26,coral);
    }else{
      ctx.fillStyle='#070a11a6';ctx.fillRect(0,146,W,502);
      box(83,302,374,98,19,coral);
      type('Try MuscleMaxx',270,354,47,ink);
    }
  }
  if(a>0&&local<.16){
    ctx.fillStyle='rgba(255,158,121,'+(.15*(1-local/.16))+')';ctx.fillRect(0,142,W,540);
  }
  caption(t);
  line(36,805,504,805,'#374452',3);
  line(36,805,36+468*t/duration,805,coral,3);
}
await document.fonts.load('42px "Lilita One"');
window.getFullFrame=t=>{render(t);return out.toDataURL('image/jpeg',.93).split(',')[1];};
render(0);

