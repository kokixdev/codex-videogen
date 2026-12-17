import config from './config.json';
import transcript from './transcript.json';
export {config};
export const W=540,H=960,duration=config.frames/30;
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>clamp(x)**2*(3-2*clamp(x));
const cues=[];
for(const [a,b,raw] of transcript.flatMap(s=>s.words)){
 const word=raw.replace(/[.,!]/g,'').replace(/^Skills$/i,'Skils');
 if(word.startsWith('-')&&cues.length){cues.at(-1)[2]+=word;cues.at(-1)[1]=b;}
 else cues.push([a,b,word]);
}
const colors=new RegExp(config.accent??'^[0-9]+$','i');
const barModes=['hang','pull','muscle','one-arm','chin','raise','knee','l-hang','scapular','one-hang','struggle','negative'];
const idx=(items,t)=>Math.max(0,items.findLastIndex(x=>x[0]<=t));
export function at(t){
 const shots=config.shots,i=idx(shots,t);
 const [shot,mode,angle,width,target,prop='',period=1.12,endAngle=angle,poseOffset=0,elevation]=shots[i];
 const elapsed=t-shot,f=ease(elapsed/((shots[i+1]?.[0]??duration)-shot));
 const observed=(config.cues??[]).find(([a,b])=>a<=t&&t<b);
 const token=cues.findLast(([a])=>a<=t);
 const caption=observed?.[2]??(token&&t<token[1]+.12?token[2]:'');
 const isBar=barModes.includes(mode);
 const arc=.5-.5*Math.cos((elapsed/period+poseOffset)*Math.PI*2);
 const automatic=mode==='pistol-exit'?.24:mode==='negative'?1-clamp(elapsed/period):mode==='struggle'?.04+.25*arc:mode==='burpee'?(elapsed/period+poseOffset)%1:['hang','one-hang'].includes(mode)? .035+.015*Math.sin(3*t):mode==='scapular'? .08+.20*arc:['wall','wall-one','chair','plank'].includes(mode)? .83+.08*Math.sin(3*t):arc;
 const keys=config.poseKeys??[];
 const before=keys.findLast(([a])=>a<=t&&a>=shot),after=keys.find(([a])=>a>t&&a<(shots[i+1]?.[0]??duration));
 const amount=before&&after?before[1]+(after[1]-before[1])*ease((t-before[0])/(after[0]-before[0])):before?before[1]+(automatic-before[1])*ease((t-before[0]-.13)/.40):automatic;
 const heading=config.headings?.[idx(config.headings,t)];
 const counter=config.counts?.[idx(config.counts,t)];
 const next=config.counts?.[idx(config.counts,t)+1];
 const progress=counter?(next&&next[1]>=counter[1]&&t>=counter[0]?clamp((t-counter[0])/(next[0]-counter[0])):0):0;
 const shotFx=(config.polish??[]).find(([a])=>Math.abs(a-shot)<.015);
 return {time:t,shot,elapsed,mode,prop,isBar,amount,caption,accented:colors.test(caption),captionAge:t-(observed?.[0]??token?.[0]??t),
 elevation,width:width*(1-(shotFx?.[1]??.045)*f),angle:angle+(endAngle-angle)*f,target,
 roll:(shotFx?.[3]??.38)*Math.sin(f*Math.PI),pan:(shotFx?.[2]??0)*f,
 title:heading&&t>=heading[0]?heading[1]:'',
 count:counter&&t>=counter[0]?Math.round(counter[1]+((next?.[1]??counter[1])-counter[1])*progress):null};
}
