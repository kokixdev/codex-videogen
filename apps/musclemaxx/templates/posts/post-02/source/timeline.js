import transcript from './transcript.json';

export const W=540, H=960, fps=30, frames=903, duration=frames/fps;
const clamp = x => Math.max(0,Math.min(x,1));
const smooth = x => clamp(x)**2*(3-2*clamp(x));
const lerp = (a,b,x) => a+(b-a)*x;

// A cut starts each row. In-shot moves interpolate from the first orbit to the last.
const shots = [
  [0,'floor',154,166,3.18,1.21], [.98,'floor',25,34,3.85,1.11],
  [1.50,'split',23,19,4.05,1.06], [2.10,'grid',20,20,4.18,1.07],
  [2.60,'hangGrid',-59,-73,4.08,1.07], [3.10,'split',22,36,4.04,1.09],
  [3.90,'floor',161,151,4.00,1.14], [4.967,'bar',-63,-78,4.15,1.70],
  [5.867,'floor',170,182,3.95,1.12], [6.40,'floor',171,178,3.34,1.10], [6.57,'bar',-89,-64,3.72,1.79],
  [7.20,'stand',-78,-97,2.38,2.36], [9.733,'floor',171,188,4.02,1.07],
  [11.167,'bar',-50,-78,4.11,1.79], [12.433,'stand',-87,-102,2.39,2.36],
  [14.533,'floor',146,190,3.99,1.08], [15.80,'barClose',-80,-96,2.62,2.68],
  [16.90,'floor',34,56,3.94,1.14], [18.633,'bar',-52,-103,3.68,1.86],
  [20.067,'split',19,25,4.03,1.07], [21.867,'floor',170,175,4.05,1.08],
  [23.24,'floor',83,59,4.11,1.09], [24.567,'bar',-62,-94,3.58,1.77],
  [25.967,'floor',-19,6,4.19,1.08], [27.43,'floor',147,132,4.12,1.09],
  [28.50,'bar',-67,-100,3.67,1.76]
];
// Camera offsets within shots: dolly scale, vertical aim, horizontal pan and roll.
const moves = [
  [[0,1,0,-.20,-.7],[.24,.87,.03,-.07,-.5],[.98,.81,0,.01,.8]],
  [[.98,.95,.04,.09,-.9],[1.43,1.07,0,.04,0]],
  [[1.50,.99,0,0,0],[1.66,1.05,0,0,.35],[2.10,1,0,0,0]],
  [[3.90,1.07,0,-.04,1.2],[4.45,.94,.05,.12,.15],[4.967,.91,0,.09,0]],
  [[4.967,1.08,.08,-.07,-1.2],[5.48,.97,.13,.06,-.3],[5.867,.94,.12,.08,.6]],
  [[5.867,.96,0,.06,.8],[6.22,.87,-.06,.12,-.1],[6.40,.84,-.06,.20,-1]],
  [[6.40,.82,-.05,.20,-1],[6.70,.75,-.02,.22,-1.3]],
  [[6.57,.60,-.08,.03,-1],[6.82,.66,.02,.04,-.4],[7.20,1.02,.13,.04,.3]],
  [[7.20,1.04,.03,-.13,-.5],[8.11,.97,.10,0,.1],[8.52,1.00,.06,.04,.3]],
  [[8.52,1,.08,.04,.4],[9.05,.96,.13,-.03,-.3],[9.733,.99,.12,-.05,-.25]],
  [[9.733,1.05,.01,.04,-.3],[10.38,.94,.04,-.07,1.1],[11.167,.93,.04,-.01,.6]],
  [[11.167,1.04,.13,.01,-1.2],[11.42,.97,.13,.04,-.5],[12.433,.94,.07,.07,.2]],
  [[12.433,1.04,.13,-.06,0],[13.04,.95,.08,.03,-.6],[14.533,.98,.15,0,.2]],
  [[14.533,1.03,0,.03,-.5],[15.01,.89,.02,.08,.2],[15.80,.97,0,.06,1.0]],
  [[15.80,1.02,.14,.02,0],[16.24,.88,.17,-.02,-.25],[16.90,.91,.15,-.02,.35]],
  [[16.90,1.06,-.07,.12,1],[17.23,.98,0,.04,0],[17.73,.95,.04,-.06,-.65],[18.633,1,0,.05,.3]],
  [[18.633,1.05,.10,-.03,-.7],[19.38,.94,.13,.01,0],[20.067,.92,.11,.01,.2]],
  [[21.867,1.06,-.02,.06,-.8],[22.38,.94,.08,.01,.4],[23.24,.93,.06,0,.15]],
  [[23.24,.98,.04,.01,0],[23.77,.89,.01,-.13,-1.2],[24.567,.96,.04,.06,.4]],
  [[24.567,1.02,.06,.01,-.4],[25.32,.96,.09,-.02,0],[25.967,.94,.03,.04,.2]],
  [[25.967,1.02,.02,.07,.1],[26.66,.92,.07,.02,-.5],[27.43,.96,.03,-.03,.35]],
  [[27.43,.94,-.03,.05,1.1],[28.10,.87,.01,-.09,-.85],[28.50,.96,.05,-.05,.5]],
  [[28.50,1.04,.02,.03,-.3],[29.30,.93,.04,-.04,0],[30.10,1.00,.06,.01,.3]]
];
const repDepth = [
  [0,.67],[.40,.24],[.61,.16],[.94,.83],[1.20,.98],[1.55,.56],[1.83,.95],
  [2.97,.26],[3.23,.48],[3.49,.89],[3.83,.06],[4.08,.20],[4.25,.87],[4.51,.57],[4.83,.06],
  [5.96,.15],[6.17,.12],[6.39,.87],[9.49,.92],[9.77,.99],[10.04,.48],[10.32,.14],[10.56,.17],[10.91,.85],
  [14.45,.18],[14.76,.63],[15.03,.14],[15.31,.15],[15.58,.94],[15.95,.99],
  [16.94,.13],[17.19,.22],[17.48,.95],[17.80,.74],[18.16,.11],[18.44,.51],
  [19.98,.58],[20.22,.32],[20.51,.95],[20.77,.32],[21.06,.60],[21.29,.12],[21.58,.17],[21.91,.98],
  [22.13,.13],[22.47,.79],[22.82,.96],[23.13,.10],[23.37,.14],[23.77,.91],[24.04,.42],[24.31,.09],
  [25.99,.84],[26.30,.22],[26.59,.16],[26.93,.82],[27.25,.91],[27.49,.17],[27.85,.42],[28.10,.87],[28.45,.13]
];
const totals = [[3.86,0,0],[4.03,7,0],[4.49,10,0],[4.967,10,12],[5.02,10,17],[5.46,10,30],
  [9.68,10,30],[10.04,11,30],[10.45,15,30],[11.167,15,31],[11.58,15,45],
  [14.40,15,45],[14.56,16,45],[15.0,22,45],[15.97,22,53],[16.31,22,60],
  [17.0,22,60],[17.49,27,60],[17.88,30,60],[18.81,30,60],[19.02,30,86],[19.49,30,90],
  [20.13,30,90],[21.18,46,124],[21.95,51,142],[22.59,54,150]];
const headings = [[0,''],[3.86,'DAY 1'],[6.94,'DAY 2'],[9.48,'WEEK 1'],[12.45,'DAY 20'],[16.94,'DAY 30'],[21.93,'EASY'],[23.38,'NEXT']];
const cues = [];
for (const [start,end,raw] of transcript.flatMap(segment => segment.words)) {
  let label=raw.replace(/[.,!]/g,'').replace(/pushups/ig,'push-ups');
  const prior=cues.at(-1);
  if (label.startsWith('-') && /^(push|pull)$/i.test(prior?.label)) {
    prior.label += label;
    prior.end=end;
  } else cues.push({start,end,label});
}
const manual = [
  [1.37,1.52,'and'],[1.53,1.71,'dead'],[1.71,2.10,'hangs'],[5.64,5.874,'seconds'],[5.874,6.087,'and'],[6.087,6.55,'both'],[6.55,6.79,'feel'],[20.067,20.20,'bar'],[20.20,20.30,'But'],[4.86,5.27,'30'],[9.70,9.92,''],[10.37,10.67,'15'],[14.65,14.98,'triceps'],[16.04,16.33,'forearms'],[27.66,27.96,'keep'],[11.37,11.79,'45'],
  [18.04,18.35,'push-ups'],[25.50,25.89,'pull-up']
];
const accented=/^(push-ups|dead|hangs|30\??|45|20|15|10|days\?|brutal|complain|grow|triceps|forearms|catch|easy|working|pull-up|progressing)$/i;

function interval(keys,t) {
  const index=keys.findLastIndex(row=>row[0]<=t);
  const a=keys[Math.max(0,index)];
  const b=keys[index+1] ?? a;
  return [a,b,a===b?0:clamp((t-a[0])/(b[0]-a[0]))];
}
const pulse = (t,start,seconds) => .5 - .5*Math.cos(2*Math.PI*Math.max(0,t-start)/seconds);
export function at(t) {
  const [s,next,move]=interval(shots,t);
  const [p,q,depth]=interval(repDepth,t);
  const [a,b,n]=interval(totals,t);
  const word=cues.findLast(c=>c.start<=t);
  const label=manual.find(([begin,end])=>begin<=t && t<end)?.[2] ?? (word && t<word.end+.12 ? word.label : '');
  const [start,mode,from,to,width,baseTarget]=s;
  const target=baseTarget+(mode==='bar'?(t>=24.47?1.02:.40):mode==='barClose'?.61:mode==='stand'?.18:0);
  const moveTrack=moves.findLast(track=>track[0][0]<=t && track[0][0]>=start-.015);
  const [m,k,f]=moveTrack?interval(moveTrack,t):[[0,1,0,0,0],[0,1,0,0,0],0];
  const cameraValue=index=>lerp(m[index],k[index],smooth(f));
  const elapsed=t-start;
  const shake=mode==='floor' ? Math.exp(-elapsed*5) : 0;
  const splitEnter=mode==='split'&&start<2 ? smooth(elapsed/.22) : 1;
  const pull=t>=24.47 && t<25.99 ? pulse(t,24.53,1.42) : t>=28.46 ? pulse(t,28.00,1.37) : 0;
  return {
    time:t, mode, shot:start, elapsed, splitEnter,
    angle:lerp(from,to,smooth(move)) + shake*Math.sin(t*49)*1.25,
    width:width*cameraValue(1), target:target+cameraValue(2)+(start===6.57?.73*(1-smooth(elapsed/.55)):0)+(mode==='bar'?pull*.25:0),
    pan:cameraValue(3)+shake*Math.sin(t*56)*.018,
    roll:cameraValue(4)+shake*Math.sin(t*44)*.38,
    elevation:mode==='stand' ? .22 : mode.startsWith('bar') ? .33 : 2.43+.38*Math.sin(2*t),
    y:lerp(p[1],q[1],smooth(depth)), style:t>=25.99 && t<27.42 ? 'one-arm' : t>=23.24 ? 'archer' : 'standard',
    standing:mode==='stand' ? t<8.4 ? 'sore' : t<9.5 ? 'hands' : 'flex' : null,
    effort:(t>=6.67&&t<7.20)||(t>=21.02&&t<21.867), pull, sway:Math.sin((t-start)*4.2)*.075,
    shift:Math.sin(t*4.8),tremor:t>=5.9&&t<6.4 ? Math.sin(t*63)*.028 : 0,
    title:interval(headings,t)[0][1],caption:label,accented:accented.test(label), captionAge:t-(manual.find(([begin,end])=>begin<=t&&t<end)?.[0] ?? word?.start ?? t),
    reps:t>=3.86&&t<23.38&&mode!=='split' ? Math.round(lerp(a[1],b[1],n)) : null,
    seconds:Math.round(lerp(a[2],b[2],n)), progress:t<9.48?0:t<12.45?.23:t<16.94?.66:1,
    grid:mode==='grid'||mode==='hangGrid', split:mode==='split',
    phase:next===s?move:smooth(move)
  };
}
