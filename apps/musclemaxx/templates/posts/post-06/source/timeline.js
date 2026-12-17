import transcript from './transcript.json';
export const W=540,H=960,frames=957,duration=frames/30;
const clamp=x=>Math.max(0,Math.min(1,x));
const shots=[
 [0,-91,-93,1.76,2.51,'idle'],[.9,-91,-92,2.64,2.82,'hang'],[1.4,-49,-57,4.5,2.24,'hang'],
 [2.367,-108,-91,3.4,2.38,'hang'],[3.367,-150,-119,4.45,2.15,'hang'],
 [5.72,-72,-62,3.89,2.13,'idle'],[6.70,-48,-63,4.24,2.18,'hang'],[8.89,-104,-97,3.14,2.6,'hang'],
 [10.40,-102,-87,3.65,2.15,'idle'],[11.08,-84,-96,3.48,2.33,'hang'],
 [12.333,-91,-92,2.23,2.66,'hang'],[14.267,-51,-63,4.16,2.20,'idle'],
 [15,-112,-79,2.49,2.64,'hang'],[17.83,-73,-95,3.6,2.24,'hang'],
 [19.067,-105,-91,3.39,2.3,'hang'],[19.633,-140,-117,4.1,2.17,'hang'],
 [21.23,-55,-80,4.5,2.24,'hang'],[24.267,-107,-94,3.5,2.40,'hang'],
 [26.30,-90,-91,2.26,2.83,'scapular'],[27.733,-49,-64,4.12,2.43,'pull'],
 [30.13,-92,-77,3.69,2.35,'pull']
];
const timer=[[4,0],[5,5],[5.47,10],[6.6,10],[7.77,70],[9.98,70],[10.4,0],[11.13,94],[12,110],[13.8,120],[14.40,120],[14.90,0],[15.33,41],[16.22,178],[17.14,200],[18.23,242],[19.15,300],[21.30,300],[21.77,571],[22.90,3076],[23.76,3650],[24.25,3650]];
const chapters=[[0,''],[3.95,'DAY 1'],[6.68,'WEEK 1'],[10.4,'DAY 12'],[14.46,'GRIP'],[17.74,'DAY 30'],[21.38,'DAY 365'],[24.25,'HARDER']];
const words=transcript.flatMap(r=>r.words).map(([a,b,t])=>[a,b,t.replace(/[.,!]/g,'').replace(/^Skills$/i,'Skils')]);
const special=[[.93,1.3,'10'],[10.78,11.16,'12'],[11.28,11.62,'2'],[13.35,13.66,'10'],[19.15,19.55,'5'],[27.54,28.01,'pull-ups'],[31.28,31.9,'drop']];
const mark=/^(10|12|2|30|5|nothing|minute|fire|shake|strong|grow|hour|harder|pull-ups|days\?)$/i;
const idx=(rows,t)=>Math.max(0,rows.findLastIndex(r=>r[0]<=t));
export function at(t){
 const i=idx(shots,t),[shot,a,b,width,target,pose]=shots[i],elapsed=t-shot;
 const f=clamp(elapsed/((shots[i+1]?.[0]??duration)-shot)), s=f*f*(3-2*f);
 const j=idx(timer,t), [time,seconds]=timer[j], [next,value]=timer[j+1]??timer[j];
 const word=words.findLast(r=>r[0]<=t), observed=special.find(([a,b])=>a<=t&&t<b);
 const caption=observed?.[2]??(word&&t<word[1]+.11?word[2]:'');
 const shake=t>=12.84&&t<14.25?Math.sin(t*48)*.043:0;
 return {time:t,shot,elapsed,angle:a+(b-a)*s,width:width*(1-.08*s)+(shot===21.23?6*s:0),target:target+(shot===12.333?.10:0),
  pan:shake,roll:Math.sin(f*Math.PI)*.40+shake*8,idle:pose==='idle',opening:t<.9,
  side:false,style:'pull',pull:pose==='pull'?.50-.46*Math.cos((t-27.73)*6.9):pose==='scapular'?.14+.12*Math.sin(t*5):.035+.022*Math.sin(3*t)+shake*.4,
  sway:.08*Math.sin(t*3.6)+shake,title:chapters[idx(chapters,t)][1],
  reps:t>=3.95&&t<25.3?Math.round(seconds+(value-seconds)*(time===next||value<seconds?0:clamp((t-time)/(next-time)))):null,
  caption,captionAge:t-(observed?.[0]??word?.[0]??t),accented:mark.test(caption)};
}
