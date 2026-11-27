import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post117/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,.08)'}} />
    {children}
  </AbsoluteFill>
);
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 88, left: 62, right: 62, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.06, fontWeight: 900, letterSpacing: 1.5}}><span>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1823, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 20, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>;
const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header />{children}<Footer /></Paper>;
const Title: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; children: React.ReactNode}> = ({top, left = 70, width = 940, size = 78, align = 'left', line = 1.04, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color: ink, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.1}}>{children}</div>;
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; color?: string; weight?: number; children: React.ReactNode}> = ({top, left = 72, width = 900, size = 40, align = 'left', line = 1.08, color = ink, weight = 900, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: weight, letterSpacing: 0.45}}>{children}</div>;
const Art: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 7}) => <><Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />{name === 'birra-moretti.png' && <div style={{position:'absolute',zIndex:z+1,top:top+height*.465,left:left+width*.15,width:width*.7,height:height*.15,display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',fontFamily:serif,fontSize:Math.max(7,width*.052),fontWeight:900,lineHeight:1,color:'#402e24'}}>BIRRA<br/>MORETTI</div>}{name === 'jack-daniels.png' && <div style={{position:'absolute',zIndex:z+1,top:top+height*.44,left:left+width*.15,width:width*.7,height:height*.22,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',textAlign:'center',fontFamily:serif,fontSize:Math.max(7,width*.058),fontWeight:900,lineHeight:1.03,color:'#261f19'}}>JACK<br/>DANIEL’S<br/><span style={{fontSize:Math.max(5,width*.038)}}>OLD NO. 7</span></div>}</>;
const QuickInsightIcon=()=> <svg viewBox="0 0 220 240" style={{position:'absolute',zIndex:7,top:185,left:830,width:205,height:240}}><circle cx="96" cy="93" r="64" fill="#fffdf8" stroke={ink} strokeWidth="9"/><path d="M143 141l48 50" fill="none" stroke={ink} strokeWidth="18" strokeLinecap="round"/><path d="M77 55c-20 0-32 14-32 32 0 14 8 23 18 32 5 5 7 11 8 17h31c1-7 4-13 10-18 9-8 14-18 14-31 0-18-14-32-34-32-8 0-12 2-15 6-4-4-9-6-16-6z" fill="#f4c542" stroke={ink} strokeWidth="6"/><path d="M73 141h36M76 153h30" stroke={ink} strokeWidth="6" strokeLinecap="round"/><path d="M91 48V26M47 68L30 55M137 67l16-13M50 111l-19 5M141 111l18 5" stroke={ink} strokeWidth="5" strokeLinecap="round"/><path d="M87 83l11-11-7 18 12-3-15 18 4-15z" fill="#fffdf8" stroke={ink} strokeWidth="3"/></svg>;
const SummaryChecklist=()=> <svg viewBox="0 0 200 230" style={{position:'absolute',zIndex:7,top:205,left:755,width:270,height:300}}><rect x="17" y="22" width="166" height="193" rx="16" fill="#fffdf8" stroke={ink} strokeWidth="6"/><rect x="69" y="10" width="62" height="28" rx="8" fill="#e4e0d8" stroke={ink} strokeWidth="4"/>{[0,1,2,3].map(i=><g key={i}><rect x="36" y={57+i*36} width="24" height="24" rx="4" fill={['#e9b76c','#d9a7a4','#b9c9df','#d2b483'][i]} stroke={ink} strokeWidth="2"/><path d={`M40 ${68+i*36}l7 7 11-14`} fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><path d={`M73 ${63+i*36}h89M73 ${76+i*36}h70`} stroke="#77736c" strokeWidth="4" strokeLinecap="round"/></g>)}</svg>;
const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 9, top: 1650, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, color: '#55524e', fontFamily: serif, fontSize: 35, fontStyle: 'italic', fontWeight: 900}}><span>SLIDE TO LEARN</span><svg width="150" height="34" viewBox="0 0 150 34" aria-hidden="true"><path d="M2 17 H132 M114 3 L132 17 L114 31" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg></div>;

const CycleArrows: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 246, left: 796}} width="225" height="230" viewBox="0 0 225 230" aria-hidden="true"><path d="M62 45 C38 45 23 63 23 87 V149 C23 174 40 191 65 191 H161 C183 191 201 173 201 151 V83 C201 62 185 45 164 45 H114" fill="none" stroke={ink} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/><path d="M123 20 L92 49 L123 79 M99 164 L128 194 L158 164" fill="none" stroke={ink} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"/></svg>;

const Cover: React.FC = () => <Brand>
  <Title top={235} left={35} width={1010} size={72} align="center" line={1.04}>HOW <span style={{color: red}}>ALCOHOL</span><br />IS CHANGING<br />YOUR FACE</Title>
  <Art name="birra-moretti.png" top={745} left={25} width={155} height={350} z={6} />
  <Art name="jack-daniels.png" top={747} left={900} width={150} height={375} z={6} />
  <Art name="model-hook-bw.png" top={555} left={194} width={692} height={635} />
  <div style={{position: 'absolute', zIndex: 6, top: 1272, left: 165, width: 750, height: 4, backgroundColor: ink}} /><div style={{position: 'absolute', zIndex: 6, top: 1261, left: 528, width: 24, height: 24, borderRadius: 20, backgroundColor: ink}} />
  <Copy top={1325} left={90} width={900} size={46} align="center" line={1.12}><i>AND NOT JUST<br />DEHYDRATION</i></Copy>
  <Swipe />
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={260} width={720} size={74}>QUICK INSIGHT</Title><div style={{position: 'absolute', zIndex: 7, top: 365, left: 72, width: 680, height: 4, backgroundColor: ink}} />
  <QuickInsightIcon />
  <Copy top={490} width={540} size={40} line={1.06}>ALCOHOL DOESN’T<br />JUST DRY YOU OUT<br /><br />IT DISRUPTS HOW<br />YOUR BODY MANAGES:<br /><br />FLUID DISTRIBUTION<br />BLOOD FLOW<br />AND RECOVERY<br />SIGNALLING<br /><br />SO THE EFFECT ISN’T<br />JUST TEMPORARY<br /><br />IT’S HOW YOUR FACE<br />IS REGULATED</Copy>
  <Art name="body-anatomy.png" top={555} left={635} width={410} height={880} />
  <Swipe />
</Brand>;

const Vasopressin: React.FC = () => <Brand>
  <Title top={260} width={940} size={77}>WHAT’S ACTUALLY<br />HAPPENING</Title>
  <Copy top={570} width={555} size={40} line={1.05}>ALCOHOL SUPPRESSES<br />VASOPRESSIN<br /><br />THE HORMONE THAT<br />CONTROLS WATER<br />BALANCE<br /><br />SO YOU LOSE MORE<br />FLUID<br />THAN NORMAL<br /><br />BUT YOUR BODY<br />DOESN’T JUST STAY<br />DEPLETED<br /><br />IT REBOUNDS<br /><br />AND STARTS<br />HOLDING FLUID<br /><br />ESPECIALLY IN<br />SOFTER TISSUE<br /><br />LIKE YOUR FACE</Copy>
  <Art name="vasopressin-diagram.png" top={600} left={660} width={385} height={685} />
  <Copy top={1254} left={640} width={225} size={21} align="center" weight={700}>HYPOTHALAMUS</Copy>
  <Copy top={1254} left={870} width={165} size={21} align="center" color={red}>ETHANOL</Copy>
  <Copy top={1305} left={640} width={225} size={21} align="center" line={1.03} weight={700}>POSTERIOR<br />PITUITARY GLAND</Copy>
  <Copy top={1317} left={870} width={165} size={21} align="center" color="#194e9b">VASOPRESSIN</Copy>
  <Copy top={1372} left={640} width={225} size={21} align="center" weight={700}>RENAL TUBULES</Copy>
  <Copy top={1372} left={870} width={165} size={21} align="center" weight={700}>KIDNEY</Copy>
  <Swipe />
</Brand>;

const BloodFlow: React.FC = () => <Brand>
  <Title top={270} width={650} size={72}>BLOOD FLOW<br />EFFECT</Title>
  <Art name="blood-vessel.png" top={278} left={690} width={345} height={190} />
  <Copy top={550} width={555} size={40} line={1.05}>ALCOHOL ALSO CAUSES<br />VASODILATION<br /><br />YOUR BLOOD VESSELS<br />EXPAND<br /><br />THIS INCREASES<br />SURFACE BLOOD FLOW<br /><br />ESPECIALLY IN THE FACE<br /><br />THAT’S WHERE:<br /><br />REDNESS<br />FLUSHING<br />UNEVEN TONE<br /><br />COMES FROM<br /><br />AND WITH REPETITION<br /><br />IT BECOMES MORE<br />PERSISTENT</Copy>
  <Art name="flushed-cheek.png" top={1050} left={665} width={300} height={300} />
  <Swipe />
</Brand>;

const Recovery: React.FC = () => <Brand>
  <Title top={270} width={900} size={78}>THE PART YOUR<br />MISSNG</Title>
  <Copy top={570} width={600} size={40} line={1.05}>THE REAL IMPACT IS<br />RECOVERY<br /><br />ALCOHOL FRAGMENTS<br />SLEEP CYCLES<br /><br />ESPECIALLY DEEP SLEEP<br /><br />SO YOUR BODY DOESN’T<br />FULLY RESET<br /><br />THAT AFFECTS:<br /><br />SKIN REPAIR<br />INFLAMMATION CONTROL<br />OVERALL FACIAL<br />FRESHNESS<br /><br />YOU WAKE UP<br /><br />NOT FULLY RECOVERED</Copy>
  <Art name="sleeping-brain.png" top={770} left={690} width={350} height={400} />
  <Swipe />
</Brand>;

const Frequency: React.FC = () => <Brand>
  <Title top={270} width={700} size={78}>FREQUENCY IS<br />THE PROBLEM</Title><CycleArrows />
  <Copy top={570} width={600} size={40} line={1.06}>IT’S NOT ONE NIGHT<br /><br />IT’S FREQUENCY<br /><br />REPEATED DISRUPTION<br /><br />OF FLUID BALANCE<br />AND RECOVERY<br /><br />CREATES A NEW BASELINE<br /><br />SO YOUR FACE STARTS TO<br />LOOK:<br /><br />CONSISTENTLY MORE TIRED<br /><br />LESS SHARP</Copy>
  <Art name="wine-bottle.png" top={565} left={735} width={125} height={390} />
  <Art name="wine-glass.png" top={665} left={865} width={130} height={290} />
  <Art name="birra-moretti.png" top={995} left={845} width={165} height={325} />
  <Art name="jack-daniels.png" top={1180} left={704} width={155} height={385} />
  <Swipe />
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={250} width={600} size={90}>SUMMARY</Title><SummaryChecklist />
  <Title top={565} width={970} size={80}>WHAT TO DO:</Title>
  <Copy top={755} width={950} size={40} line={1.1}>• REDUCE FREQUENCY MORE<br />  THAN QUANTITY<br /><br />• HYDRATE BEFORE AND<br />  AFTER DRINKING<br /><br />• PRIORITISE SLEEP<br />  QUALITY, NOT JUST HOURS<br /><br />• KEEP THE REST OF YOUR<br />  LIFESTYLE DIALLED IN</Copy>
  <Swipe />
</Brand>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 7, top: 1230, left: 435, width: 210, height: 205, borderRadius: 40, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 152, height: 168, objectFit: 'contain'}} /></div>
  <Copy top={1460} left={45} width={990} size={43} align="center" line={1.12}>DOWNLOAD<br /><span style={{fontSize: 51, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</>;
const Closing: React.FC = () => <Brand>
  <Copy top={365} left={60} width={960} size={49} align="center" line={1.14}>ALCOHOL DOESN’T<br />JUST AFFECT HOW<br />YOU FEEL<br /><br />IT AFFECTS HOW<br />YOUR FACE RECOVERS<br /><br />CONTROL THE<br />FREQUENCY<br /><br />AND YOUR BASELINE<br />CHANGES</Copy><AppCTA />
</Brand>;

export const PotentialAIAlcoholCarousel117: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [Cover, QuickInsight, Vasopressin, BloodFlow, Recovery, Frequency, Summary, Closing];
  const Slide = slides[frame] ?? Cover;
  return <Slide />;
};
