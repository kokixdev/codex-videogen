export const FPS=30;
export const ROUND=210;
export const FINALE=3*ROUND;
export const TOTAL=720;
export const LOADS=[8,12,16];
export const RACK_X=.87;
export const RACK_Z=.53;
export const RACK_HEIGHT=[.99,.75,.50];
export const GRIP=.253;
export const TARGET=18;
export const CARRY=31;
export const START_REP=51;
export const DROP=123;
export const LAND=134;
export const PAD_TOP=.045;

export const smooth=(a,b,x)=>{
  const t=Math.min(1,Math.max(0,(x-a)/(b-a)));
  return t*t*(3-2*t);
};
export function wristHeight(index) { return RACK_HEIGHT[index]+.080+index*.011; }
export function getState(frame,upper) {
  const round=Math.min(2,Math.floor(frame/ROUND));
  const time=frame-round*ROUND;
  const finale=frame>=FINALE;
  const pick=upper||round===0;
  const reps=upper?2:5;
  const period=upper?31:29;
  const elapsed=Math.max(0,time-START_REP);
  const count=Math.min(reps,Math.floor(elapsed/period));
  const local=elapsed%period;
  const phase=count===reps?0:smooth(0,period*.42,local)-smooth(period*.51,period-1,local);
  const weight=upper?LOADS[Math.max(0,round-(time<TARGET?1:0))]:8;
  return {round,time,finale,pick,reps,period,count,phase,weight};
}

export const CUES = [
  ...LOADS.map((kg,i)=>({frame:i*ROUND+TARGET+3,voice:'approach',event:'rack clearance',kg})),
  ...[0,1].map(i=>({frame:i*ROUND+LAND,voice:'contact',event:'pad contact',kg:LOADS[i]})),
].sort((a,b)=>a.frame-b.frame);

export const KEYFRAMES = [...new Set([
  ...[0,1,2].flatMap(round=>[0,10,17,18,21,30,44,51,57,64,73,82,94,112,115,122,123,127,133,134,139,161,196,206,209]
    .map(offset=>round*ROUND+offset)),630,638,646,659,685,719
])].sort((a,b)=>a-b);

