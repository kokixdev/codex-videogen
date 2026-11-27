import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#d83b40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post83/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', background: '#f3f0e9', color: ink}}>
  <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.10)'}} />
  {children}
</AbsoluteFill>;
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 112, left: 70, right: 70, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.08, fontWeight: 800, letterSpacing: 1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1844, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 22, fontWeight: 800, letterSpacing: 2}}>@POTENTIALAI</div>;
const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1735, left: 0, right: 0, textAlign: 'center', color: ink, fontFamily: serif, fontSize: 34, fontWeight: 900, fontStyle: 'italic', letterSpacing: 1.2}}>SLIDE TO LEARN <span style={{fontStyle: 'normal', fontSize: 48}}>⟶</span></div>;
const Title: React.FC<{top: number; left?: number; width?: number; size: number; align?: 'left'|'center'|'right'; line?: number; color?: string; children: React.ReactNode}> = ({top, left = 72, width = 936, size, align = 'left', line = 1.12, color = ink, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.8}}>{children}</div>;
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left'|'center'|'right'; line?: number; color?: string; italic?: boolean; children: React.ReactNode}> = ({top, left = 72, width = 936, size = 34, align = 'left', line = 1.22, color = ink, italic = false, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 800, letterSpacing: 1.0, fontStyle: italic ? 'italic' : 'normal'}}>{children}</div>;
const Pic: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain'|'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 5}) => <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />;

const InsightIcon: React.FC = () => <svg viewBox="0 0 260 260" style={{position: 'absolute', zIndex: 6, top: 230, right: 24, width: 220, height: 220}}>
  <circle cx="112" cy="106" r="70" fill="#51c8ed" stroke={ink} strokeWidth="10"/><circle cx="112" cy="106" r="53" fill="#f9d524" stroke={ink} strokeWidth="8"/><path d="M84 116c7-24 18-36 35-36 18 0 29 14 30 34l-16 20h-32z" fill="#ffe23b" stroke={ink} strokeWidth="8" strokeLinejoin="round"/><path d="M103 136h31m-27 13h23" stroke={ink} strokeWidth="8" strokeLinecap="round"/><path d="M157 159l61 60" stroke={ink} strokeWidth="22" strokeLinecap="round"/><path d="M83 112l14-1 9 10 23-26" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
</svg>;
const RedDownArrow: React.FC = () => <svg viewBox="0 0 90 130" style={{position: 'absolute', zIndex: 6, top: 500, right: 114, width: 74, height: 118}}><path d="M45 8v82m0 0L16 59m29 31 29-31" fill="none" stroke={red} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const TestosteroneGauge: React.FC = () => <svg viewBox="0 0 340 270" style={{position: 'absolute', zIndex: 6, top: 635, right: 20, width: 385, height: 300}}>
  <path d="M32 192a138 138 0 0 1 276 0v37H32z" fill="#073a89"/><path d="M63 173a107 107 0 0 1 214 0" fill="none" stroke="#f2d420" strokeWidth="42"/><path d="M63 173a107 107 0 0 1 67-100" fill="none" stroke="#6bbd39" strokeWidth="42"/><path d="M130 73a107 107 0 0 1 79-6" fill="none" stroke="#ffa925" strokeWidth="42"/><path d="M209 67a107 107 0 0 1 68 106" fill="none" stroke="#ed3d35" strokeWidth="42"/><path d="M170 182l96-55" stroke="#13a9ef" strokeWidth="14" strokeLinecap="round"/><circle cx="170" cy="182" r="21" fill="#13a9ef" stroke="#0a2f74" strokeWidth="5"/><text x="170" y="218" textAnchor="middle" fill="white" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="27" letterSpacing="1">TESTOSTERONE</text>
</svg>;
const NoOilMark: React.FC = () => <svg viewBox="0 0 300 300" style={{position: 'absolute', zIndex: 9, top: 1545, right: 22, width: 275, height: 275}} fill="none"><circle cx="150" cy="150" r="120" stroke={red} strokeWidth="23"/><path d="M65 235 235 65" stroke={red} strokeWidth="25" strokeLinecap="round"/></svg>;
const AppCTA: React.FC = () => <><div style={{position: 'absolute', zIndex: 6, top: 1360, left: 420, width: 240, height: 240, borderRadius: 48, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 170, height: 190, objectFit: 'contain'}} /></div><Copy top={1615} left={40} width={1000} size={38} line={1.04} align="center">DOWNLOAD<br/><span style={{fontSize: 60, color: red}}>POTENTIAL AI</span><br/>FROM THE APP STORE</Copy></>;

const Cover: React.FC = () => <Paper><Header/>
  <Pic name="lean-man.png" top={210} left={40} width={390} height={440}/><Pic name="heavier-man.png" top={210} left={650} width={390} height={440}/>
  <Pic name="tallow-jar.png" top={625} left={115} width={285} height={240}/><Pic name="oil-bottles.png" top={630} left={505} width={500} height={230}/>
  <Title top={900} left={30} width={1020} size={83} align="center" line={1.12}><span style={{color: red}}>SEED OILS</span> ARE<br/>CHANGING<br/>YOUR FACE</Title>
  <div style={{position: 'absolute', zIndex: 8, top: 1230, left: 160, width: 760, height: 5, background: ink}}><div style={{position: 'absolute', width: 18, height: 18, borderRadius: '50%', background: ink, top: -7, left: 'calc(50% - 9px)'}}/></div>
  <Copy top={1320} left={80} width={920} size={44} line={1.2} align="center" italic>AND MOST MEN<br/>CONSUME THEM DAILY!</Copy>
  <Pic name="butter-check.png" top={1570} left={0} width={290} height={265}/><Pic name="sunflower-bottle.png" top={1530} left={800} width={240} height={300}/><NoOilMark/>
  <Swipe/><Footer/>
</Paper>;

const QuickInsight: React.FC = () => <Paper><Header/><Title top={280} width={760} size={76}>QUICK INSIGHT</Title><div style={{position: 'absolute', zIndex: 8, top: 380, left: 72, width: 710, height: 5, background: ink}}/><InsightIcon/>
  <Copy top={505} width={545} size={36}>SEED OILS ARE<br/>EVERYWHERE:</Copy>
  <Copy top={690} width={520} size={35}>RESTAURANTS<br/>TAKEAWAYS<br/>PROCESSED FOODS<br/>AND SNACKS</Copy>
  <Pic name="cooking-pan.png" top={575} left={590} width={440} height={345}/>
  <Copy top={945} width={890} size={35}>THE CONCERN ISN’T ONE<br/>MEAL</Copy>
  <Copy top={1110} width={900} size={35}>IT’S YEARS OF EXPOSURE<br/>COMBINED WITH A MODERN<br/>DIET</Copy>
  <Copy top={1365} width={500} size={35}>WHICH MAY AFFECT:</Copy>
  <Copy top={1500} width={525} size={34}>INFLAMMATION<br/>HORMONES<br/>AND APPEARANCE</Copy>
  <Pic name="oil-bottles.png" top={1325} left={625} width={410} height={300}/>
  <Swipe/><Footer/>
</Paper>;

const Hormones: React.FC = () => <Paper><Header/><Title top={265} size={82}>HORMONES</Title>
  <Pic name="sunflower-bottle.png" top={210} left={770} width={260} height={320}/><RedDownArrow/><TestosteroneGauge/><Pic name="steroid-molecules.png" top={1480} left={775} width={275} height={220}/>
  <Copy top={525} width={680} size={31}>ONE THING ALMOST NOBODY<br/>MENTIONS</Copy>
  <Copy top={650} width={680} size={31}>IS HORMONE SIGNALLING</Copy>
  <Copy top={765} width={680} size={31}>HORMONES LIKE:</Copy>
  <Copy top={875} width={680} size={31}>TESTOSTERONE<br/>DHT<br/>AND OTHER STEROID HORMONES</Copy>
  <Copy top={1015} width={900} size={31}>ARE BUILT FROM DIETARY FATS AND<br/>CHOLESTEROL PATHWAYS</Copy>
  <Copy top={1140} width={900} size={31}>REPLACING LARGE AMOUNTS OF<br/>TRADITIONAL ANIMAL FATS</Copy>
  <Copy top={1265} width={900} size={31}>WITH HIGHLY PROCESSED INDUSTRIAL<br/>OILS MAY NOT BE IDEAL FOR OPTIMAL<br/>HORMONE PRODUCTION</Copy>
  <Copy top={1410} width={900} size={31}>ESPECIALLY IN MEN</Copy>
  <Swipe/><Footer/>
</Paper>;

const EffectOnFace: React.FC = () => <Paper><Header/><Title top={255} width={900} size={78}>EFFECT ON YOUR<br/>FACE</Title>
  <Pic name="puffy-face.png" top={480} left={660} width={365} height={360}/><Pic name="inflammation-map.png" top={980} left={690} width={320} height={590}/>
  <Copy top={570} width={570} size={35}>THE BIGGEST VISIBLE<br/>EFFECT IS OFTEN<br/>INFLAMMATION</Copy>
  <Copy top={835} width={580} size={35}>HIGHER INFLAMMATION<br/>CAN CONTRIBUTE TO:</Copy>
  <Copy top={1030} width={590} size={34}>FACIAL PUFFINESS<br/>POORER SKIN QUALITY<br/>LESS JAW DEFINITION<br/>AND DULLER APPEARANCE</Copy>
  <Copy top={1370} width={900} size={34}>THIS DOESN’T HAPPEN<br/>OVERNIGHT</Copy>
  <Copy top={1530} width={900} size={34}>IT’S THE CUMULATIVE<br/>EFFECT OVER YEARS</Copy>
  <Swipe/><Footer/>
</Paper>;

const Ancestry: React.FC = () => <Paper><Header/><Title top={270} width={940} size={77}>ANCESTRY &amp;<br/>HUMAN HISTORY</Title>
  <Copy top={565} width={900} size={34}>FOR ALMOST ALL OF HUMAN HISTORY</Copy>
  <Copy top={720} width={900} size={34}>PEOPLE WEREN’T CONSUMING<br/>INDUSTRIAL SEED OILS</Copy>
  <Copy top={895} width={720} size={34}>HUMANS EVOLVED EATING:</Copy>
  <Copy top={1040} width={420} size={34}>MEAT<br/>FISH<br/>EGGS<br/>FRUIT<br/>ROOTS<br/>AND NATURAL FATS</Copy>
  <Pic name="ancestral-meal.png" top={1000} left={515} width={510} height={410}/>
  <Copy top={1415} width={900} size={34}>LARGE-SCALE SEED OIL<br/>CONSUMPTION</Copy>
  <Copy top={1550} width={900} size={34}>IS A VERY RECENT EXPERIMENT</Copy>
  <Copy top={1645} width={900} size={33}>FROM AN EVOLUTIONARY PERSPECTIVE</Copy>
  <Swipe/><Footer/>
</Paper>;

const Summary: React.FC = () => <Paper><Header/><Title top={275} width={700} size={86}>SUMMARY</Title><Pic name="checklist.png" top={205} left={690} width={320} height={390}/>
  <Title top={590} width={800} size={58}>WHAT TO DO:</Title>
  <Copy top={785} width={850} size={38}>FOCUS ON:</Copy>
  <Copy top={930} width={930} size={42} line={1.72}>• &nbsp; WHOLE FOODS<br/>• &nbsp; QUALITY PROTEIN<br/>• &nbsp; FRUIT<br/>• &nbsp; VEGETABLES<br/>• &nbsp; AND MINIMALLY PROCESSED FATS</Copy>
  <Pic name="whole-foods.png" top={1350} left={640} width={390} height={300}/>
  <Swipe/><Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <Copy top={520} left={65} width={950} size={54} align="center" line={1.32}>YOUR FACE REFLECTS<br/>YOUR DIET</Copy>
  <Copy top={890} left={65} width={950} size={54} align="center" line={1.32}>LONG BEFORE IT<br/>REFLECTS YOUR AGE</Copy>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAISeedOilsCarousel83: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>, <QuickInsight key="2"/>, <Hormones key="3"/>, <EffectOnFace key="4"/>, <Ancestry key="5"/>, <Summary key="6"/>, <Closing key="7"/>];
  return slides[Math.min(frame, slides.length - 1)];
};
