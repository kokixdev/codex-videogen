import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#d83b40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post82/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', background: '#f3f0e9', color: ink}}>
  <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.10)'}} />
  {children}
</AbsoluteFill>;

const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 112, left: 70, right: 70, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.08, fontWeight: 800, letterSpacing: 1.5}}>
  <span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
</div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1844, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 22, fontWeight: 800, letterSpacing: 2}}>@POTENTIALAI</div>;
const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1735, left: 0, right: 0, textAlign: 'center', color: ink, fontFamily: serif, fontSize: 34, fontWeight: 900, fontStyle: 'italic', letterSpacing: 1.2}}>SLIDE TO LEARN <span style={{fontStyle: 'normal', fontSize: 48}}>⟶</span></div>;
const Title: React.FC<{top: number; left?: number; width?: number; size: number; align?: 'left'|'center'|'right'; line?: number; color?: string; children: React.ReactNode}> = ({top, left = 72, width = 936, size, align = 'left', line = 1.12, color = ink, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.8}}>{children}</div>;
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left'|'center'|'right'; line?: number; color?: string; italic?: boolean; children: React.ReactNode}> = ({top, left = 72, width = 936, size = 34, align = 'left', line = 1.23, color = ink, italic = false, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 800, letterSpacing: 1.0, fontStyle: italic ? 'italic' : 'normal'}}>{children}</div>;
const Pic: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain'|'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 5}) => <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />;

const VeinBranch: React.FC = () => <svg viewBox="0 0 210 500" style={{position: 'absolute', zIndex: 4, left: -15, top: 1000, width: 210, height: 500}} fill="none" stroke={red} strokeLinecap="round" strokeLinejoin="round">
  <path d="M86 495C82 420 86 350 90 278C94 208 83 144 65 44" strokeWidth="9"/><path d="M89 335C65 300 46 260 30 215M90 285C121 250 145 215 165 173M82 230C61 201 45 172 33 136M72 169C96 146 115 120 129 91M30 215C26 183 25 162 29 136M165 173C173 142 181 117 194 96M60 279C38 270 22 256 8 238M120 252C143 250 161 239 180 224" strokeWidth="5"/><path d="M32 214C22 204 14 191 8 174M164 174C152 166 143 153 137 138M128 92C116 80 110 65 109 48" strokeWidth="3"/>
</svg>;
const BloodDivider: React.FC = () => <div style={{position: 'absolute', zIndex: 8, top: 1220, left: 160, width: 760, height: 5, background: ink}}><div style={{position: 'absolute', width: 18, height: 18, borderRadius: '50%', background: ink, top: -7, left: 'calc(50% - 9px)'}}/></div>;
const InsightIcon: React.FC = () => <svg viewBox="0 0 260 260" style={{position: 'absolute', zIndex: 6, top: 230, right: 24, width: 220, height: 220}}>
  <circle cx="112" cy="106" r="70" fill="#51c8ed" stroke={ink} strokeWidth="10"/><circle cx="112" cy="106" r="53" fill="#f9d524" stroke={ink} strokeWidth="8"/><path d="M84 116c7-24 18-36 35-36 18 0 29 14 30 34l-16 20h-32z" fill="#ffe23b" stroke={ink} strokeWidth="8" strokeLinejoin="round"/><path d="M103 136h31m-27 13h23" stroke={ink} strokeWidth="8" strokeLinecap="round"/><path d="M157 159l61 60" stroke={ink} strokeWidth="22" strokeLinecap="round"/><path d="M83 112l14-1 9 10 23-26" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
</svg>;
const BodyFatIcon: React.FC = () => <svg viewBox="0 0 300 360" style={{position: 'absolute', zIndex: 5, top: 1120, right: 34, width: 290, height: 360}} fill="none" stroke={ink} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
  <ellipse cx="112" cy="45" rx="41" ry="49"/><path d="M77 96c-24 6-40 23-44 53l-6 83c-2 24 26 31 34 7l10-56 7 125c2 26 32 26 35 1l5-86 11 85c4 25 33 21 33-4V184l14 52c7 25 36 14 29-10l-22-91c-8-26-30-39-55-39z"/><circle cx="230" cy="118" r="57" fill="#f3f0e9"/><text x="230" y="140" textAnchor="middle" fontFamily="Georgia,serif" fontSize="62" fontWeight="800" fill={ink} stroke="none">%</text><path d="M74 218q45 28 96-1M80 228l-8 18m37-10v18m38-28 8 17" strokeWidth="7"/>
</svg>;
const Dna: React.FC = () => <Pic name="dna.png" top={720} left={665} width={365} height={510}/>;
const AppCTA: React.FC = () => <><div style={{position: 'absolute', zIndex: 6, top: 1370, left: 420, width: 240, height: 240, borderRadius: 48, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 170, height: 190, objectFit: 'contain'}} /></div><Copy top={1620} left={40} width={1000} size={38} line={1.04} align="center">DOWNLOAD<br/><span style={{fontSize: 60, color: red}}>POTENTIAL AI</span><br/>FROM THE APP STORE</Copy></>;

const Cover: React.FC = () => <Paper><Header/>
  <Pic name="vein-arm-before.png" top={220} left={52} width={430} height={465}/><Pic name="vein-arm-after.png" top={220} left={590} width={430} height={465}/>
  <Title top={690} left={38} width={1004} size={77} align="center" line={1.12}>WHY DO <span style={{color: red}}>VEINS</span><br/>MAKE YOU<br/>MORE<br/>ATTRACTIVE?</Title>
  <VeinBranch/><BloodDivider/>
  <Copy top={1325} left={95} width={890} size={45} line={1.2} align="center" italic>AND HOW TO GET<br/>THEM NATURALLY!</Copy>
  <Swipe/><Footer/>
</Paper>;

const QuickInsight: React.FC = () => <Paper><Header/><Title top={285} size={76} width={770}>QUICK INSIGHT</Title><div style={{position: 'absolute', zIndex: 8, top: 380, left: 72, width: 710, height: 5, background: ink}}/><InsightIcon/>
  <Copy top={505} width={640} size={36}>VASCULARITY ISN’T<br/>JUST GENETICS</Copy>
  <Copy top={685} width={620} size={36}>IT’S INFLUENCED BY:</Copy>
  <Copy top={825} width={550} size={35}>BODY FAT<br/>MUSCLE MASS<br/>BLOOD FLOW<br/>HYDRATION<br/>AND SKIN THICKNESS</Copy>
  <Pic name="vein-fist.png" top={870} left={610} width={420} height={465}/>
  <Copy top={1325} width={900} size={35}>THIS IS WHY SOME PEOPLE SUDDENLY<br/>BECOME VASCULAR</Copy>
  <Copy top={1500} width={800} size={36}>AFTER GETTING LEAN</Copy><Swipe/><Footer/>
</Paper>;

const BodyFat: React.FC = () => <Paper><Header/><Title top={275} width={620} size={79}>BODY FAT %</Title>
  <Pic name="waist-caliper.png" top={270} left={610} width={420} height={340}/>
  <Copy top={670} width={880} size={35}>ONE THING ALMOST NOBODY<br/>MENTIONS</Copy>
  <Copy top={845} width={825} size={35}>IS THAT MOST VEINS ARE<br/>ALREADY THERE</Copy>
  <Copy top={1010} width={690} size={35}>YOU JUST CAN’T SEE THEM</Copy>
  <BodyFatIcon/>
  <Copy top={1185} width={620} size={34}>HIGHER BODY FAT COVERS<br/>VASCULARITY</Copy>
  <Copy top={1360} width={640} size={34}>WHILE LOWER BODY FAT<br/>REVEALS IT</Copy>
  <Copy top={1530} width={900} size={34}>THIS IS WHY GETTING LEAN HAS THE BIGGEST<br/>IMPACT ON VISIBLE VEINS</Copy>
  <Swipe/><Footer/>
</Paper>;

const BiggerMuscles: React.FC = () => <Paper><Header/><Title top={270} width={910} size={78}>BIGGER MUSCLES<br/>ARE KEY</Title>
  <Pic name="arm-muscle.png" top={585} left={625} width={415} height={410}/>
  <Copy top={605} width={560} size={35}>BIGGER MUSCLES NEED<br/>MORE BLOOD SUPPLY</Copy>
  <Copy top={830} width={875} size={35}>AS MUSCLE MASS INCREASES</Copy>
  <Copy top={990} width={895} size={35}>THE VASCULAR NETWORK<br/>OFTEN BECOMES MORE<br/>DEVELOPED</Copy>
  <Copy top={1215} width={890} size={35}>THIS PUSHES VEINS CLOSER<br/>TO THE SKIN SURFACE</Copy>
  <Copy top={1410} width={900} size={35}>MAKING THEM MORE VISIBLE</Copy>
  <Copy top={1550} width={900} size={35}>ESPECIALLY IN THE ARMS<br/>AND SHOULDERS</Copy>
  <Swipe/><Footer/>
</Paper>;

const BloodFlow: React.FC = () => <Paper><Header/><Title top={275} size={82}>BLOOD FLOW</Title>
  <Pic name="blood-vessel.png" top={650} left={620} width={420} height={420}/>
  <Copy top={510} width={630} size={35}>VASCULARITY IS HEAVILY<br/>AFFECTED</Copy>
  <Copy top={690} width={620} size={35}>BY BLOOD FLOW AND<br/>VASODILATION</Copy>
  <Copy top={865} width={720} size={35}>TRAINING INCREASES:</Copy>
  <Copy top={1005} width={650} size={35}>NITRIC OXIDE<br/>CIRCULATION<br/>AND VESSEL EXPANSION</Copy>
  <Copy top={1260} width={900} size={35}>WHICH IS WHY VEINS APPEAR<br/>LARGER</Copy>
  <Copy top={1450} width={850} size={35}>DURING AND AFTER<br/>WORKOUTS</Copy>
  <Swipe/><Footer/>
</Paper>;

const WhyAttractive: React.FC = () => <Paper><Header/><Title top={265} width={900} size={78}>WHY VEINS ARE<br/>ATTRACTIVE</Title>
  <Copy top={545} width={845} size={35}>ONE THING PEOPLE NOTICE<br/>SUBCONSCIOUSLY</Copy>
  <Copy top={725} width={850} size={35}>IS THAT VASCULARITY SIGNALS<br/>CAPABILITY</Copy>
  <Copy top={900} width={860} size={35}>VISIBLE VEINS ARE OFTEN<br/>ASSOCIATED WITH:</Copy>
  <Copy top={1090} width={480} size={34}>STRENGTH<br/>FITNESS<br/>ATHLETICISM<br/>AND LOW BODY FAT</Copy>
  <Pic name="hand-veins.png" top={1010} left={555} width={475} height={410}/>
  <Copy top={1465} width={920} size={34}>THIS CREATES A MORE<br/>MASCULINE APPEARANCE<br/>OVERALL</Copy>
  <Swipe/><Footer/>
</Paper>;

const GeneticFactor: React.FC = () => <Paper><Header/><Title top={265} width={850} size={78}>THE GENETIC<br/>FACTOR</Title>
  <Copy top={555} width={800} size={35}>GENETICS ABSOLUTELY<br/>MATTER</Copy>
  <Copy top={730} width={650} size={35}>SOME PEOPLE<br/>NATURALLY HAVE:</Copy>
  <Copy top={910} width={590} size={35}>THINNER SKIN<br/>LARGER VEINS<br/>AND BETTER VEIN<br/>PLACEMENT</Copy>
  <Dna/>
  <Copy top={1260} width={900} size={35}>BUT GENETICS USUALLY<br/>DETERMINE YOUR<br/>CEILING</Copy>
  <Copy top={1510} width={900} size={35}>NOT WHETHER YOU CAN<br/>BECOME VASCULAR AT<br/>ALL</Copy>
  <Swipe/><Footer/>
</Paper>;

const Summary: React.FC = () => <Paper><Header/><Title top={275} width={700} size={86}>SUMMARY</Title><Pic name="checklist.png" top={200} left={690} width={320} height={390}/>
  <Title top={610} width={800} size={58}>WHAT TO DO:</Title>
  <Copy top={835} width={920} size={40} line={1.68}>• &nbsp; LOWER BODY FAT GRADUALLY<br/>• &nbsp; BUILD MUSCLE<br/> &nbsp;&nbsp;&nbsp; CONSISTENTLY<br/>• &nbsp; TRAIN INTENSELY<br/>• &nbsp; STAY HYDRATED<br/>• &nbsp; IMPROVE OVERALL<br/> &nbsp;&nbsp;&nbsp; CARDIOVASCULAR HEALTH</Copy>
  <Swipe/><Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <Copy top={510} left={70} width={940} size={54} align="center" line={1.3}>VEINS AREN’T THE<br/>GOAL</Copy>
  <Copy top={830} left={70} width={940} size={54} align="center" line={1.3}>THEY’RE THE RESULT</Copy>
  <Copy top={1110} left={70} width={940} size={54} align="center" line={1.3}>OF A WELL-BUILT<br/>PHYSIQUE</Copy>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAIVascularityCarousel82: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>, <QuickInsight key="2"/>, <BodyFat key="3"/>, <BiggerMuscles key="4"/>, <BloodFlow key="5"/>, <WhyAttractive key="6"/>, <GeneticFactor key="7"/>, <Summary key="8"/>, <Closing key="9"/>];
  return slides[Math.min(frame, slides.length - 1)];
};
