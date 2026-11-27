import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const red = '#e43d40';
const ink = '#292826';
const muted = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post130/${name}`);

const Page: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <div style={{position: 'absolute', inset: 0, background: 'rgba(255,253,248,.08)'}} />
    <div style={{position: 'absolute', zIndex: 20, top: 88, left: 62, right: 62, display: 'flex', justifyContent: 'space-between', fontFamily: serif, fontSize: 23, lineHeight: 1.06, fontWeight: 900, letterSpacing: 1.5, color: muted}}>
      <span>IMPROVE ALL<br />ASPECTS</span><span>POTENTIAL AI</span>
    </div>
    {children}
    <div style={{position: 'absolute', zIndex: 20, top: 1823, left: 0, right: 0, textAlign: 'center', fontFamily: serif, fontSize: 20, fontWeight: 900, letterSpacing: 2, color: '#817c73'}}>POTENTIAL AI</div>
  </AbsoluteFill>
);

const Title: React.FC<{top?: number; size?: number; left?: number; width?: number; children: React.ReactNode}> = ({top = 260, size = 76, left = 68, width = 944, children}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left, width, fontFamily: serif, fontSize: size, lineHeight: 1.04, fontWeight: 900, letterSpacing: 1.1}}>{children}</div>
);
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; lineHeight?: number; align?: 'left' | 'center'; children: React.ReactNode}> = ({top, left = 72, width = 920, size = 39, lineHeight = 1.12, align = 'left', children}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left, width, fontFamily: serif, fontSize: size, lineHeight, fontWeight: 900, letterSpacing: .3, whiteSpace: 'pre-line', textAlign: align}}>{children}</div>
);
const Photo: React.FC<{name: string; top: number; left?: number; right?: number; width: number; height: number}> = ({name, top, left, right, width, height}) => (
  <Img src={asset(name)} style={{position: 'absolute', zIndex: 7, top, left, right, width, height, objectFit: 'contain'}} />
);
const Swipe = () => (
  <div style={{position: 'absolute', zIndex: 9, top: 1650, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, fontFamily: serif, fontSize: 35, fontStyle: 'italic', fontWeight: 900, color: '#55524e'}}>
    SLIDE TO LEARN <svg width="150" height="34" viewBox="0 0 150 34"><path d="M2 17H132M114 3l18 14-18 14" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
);

const Cover = () => <Page>
  <Title top={250} size={77}><div style={{textAlign: 'center'}}>HOW NICOTINE</div><div style={{textAlign: 'center'}}>IS CHANGING</div><div style={{textAlign: 'center'}}>YOUR <span style={{color: red}}>FACE</span></div></Title>
  <Photo name="model-hook-bw.png" top={650} left={236} width={608} height={665} />
  <div style={{position: 'absolute', top: 1350, left: 160, width: 760, borderTop: `4px solid ${ink}`}} />
  <Copy top={1390} left={160} width={760} size={44} align="center"><i>NO ONE EXPLAINS THIS<br />PART</i></Copy><Swipe />
</Page>;

const Quick = () => <Page>
  <Title top={250} size={76}>QUICK <span style={{color: red}}>INSIGHT</span></Title>
  <div style={{position: 'absolute', top: 350, left: 72, width: 650, borderTop: `4px solid ${ink}`}} />
  <Copy top={425} width={625} size={31} lineHeight={1.08}>
    MOST PEOPLE KNOW NICOTINE IS<br />TERRIBLE FOR YOUR HEALTH. AND<br />IT DEFINITELY IS!<br /><br />
    SO I’M DISCUSSING THE EFFECTS<br />ONLY ON LOOKS AND IN THIS CASE:<br /><br />
    NICOTINE ISN’T JUST “GOOD OR BAD”<br /><br />
    IT’S A <span style={{color: red}}>STIMULANT</span> THAT AFFECTS YOUR<br />ENTIRE SYSTEM<br /><br />
    FOCUS, ALERTNESS &amp; APPETITE<br /><br />
    BUT ALSO:<br />BLOOD FLOW, SKIN QUALITY, &amp;<br />BASELINE TENSION<br /><br />
    SO OVER TIME IT CAN CHANGE HOW<br />YOUR FACE LOOKS<br /><br />
    BOTH POSITIVELY AND NEGATIVELY
  </Copy>
  <Photo name="pablo-pouches.png" top={700} right={18} width={390} height={260} />
  <div style={{position: 'absolute', zIndex: 8, top: 825, right: 66, width: 265, textAlign: 'center', fontFamily: serif, fontSize: 30, fontWeight: 900, color: '#bb283d', transform: 'rotate(-3deg)'}}>PABLO</div>
  <Photo name="nicotine-chemistry.png" top={1140} right={12} width={390} height={260} />
  <Swipe />
</Page>;

const Happening = () => <Page>
  <Title top={255} size={79}>WHAT’S <span style={{color: red}}>HAPPENING</span></Title>
  <Copy top={485} width={560} size={34} lineHeight={1.08}>
    NICOTINE ACTIVATES YOUR<br />NERVOUS SYSTEM<br /><br />
    YOU BECOME MORE ALERT<br /><br />
    MORE FOCUSED<br /><br />
    BUT ALSO SLIGHTLY MORE<br />“ON”<br /><br />
    THAT INCREASES BASELINE<br />TENSION<br /><br />
    ESPECIALLY IN:<br />JAW<br />EYES<br />FACE OVERALL<br /><br />
    WHICH CAN MAKE YOU LOOK:<br />SHARPER<br />BUT ALSO MORE STRAINED
  </Copy>
  <Photo name="nicotine-products.png" top={1010} right={16} width={440} height={305} /><Swipe />
</Page>;

const GoodSide = () => <Page>
  <Title top={260} size={78}>THE <span style={{color: red}}>GOOD SIDE</span></Title>
  <Copy top={500} width={575} size={36} lineHeight={1.12}>
    IN THE SHORT TERM<br /><br />
    NICOTINE CAN ACTUALLY<br />IMPROVE APPEARANCE<br /><br />
    REDUCED APPETITE →<br />LEANER FACE<br />
    HIGHER ALERTNESS →<br />SHARPER EYES<br />
    SLIGHT VASOCONSTRICTION →<br />LESS PUFFINESS<br /><br />
    THIS IS WHY SOME PEOPLE<br /><br />LOOK BETTER USING IT<br /><br />AT FIRST
  </Copy>
  <Photo name="woman-nicotine.png" top={650} right={20} width={445} height={620} /><Swipe />
</Page>;

const BadSide = () => <Page>
  <Title top={260} size={78}>THE <span style={{color: red}}>BAD SIDE</span></Title>
  <Copy top={490} width={520} size={34} lineHeight={1.1}>
    LONG TERM<br /><br />
    THAT SAME VASOCONSTRICTION<br />REDUCES BLOOD FLOW<br /><br />
    ESPECIALLY TO THE SKIN<br /><br />
    LESS OXYGEN<br />LESS NUTRIENT DELIVERY<br /><br />
    OVER TIME<br /><br />THIS CAN LEAD TO:<br /><br />
    DULLER SKIN<br />LESS ELASTICITY<br />TIRED LOOK<br /><br />
    IT’S SUBTLE<br /><br />BUT IT BUILDS
  </Copy>
  <Photo name="man-vape.png" top={980} right={20} width={440} height={585} /><Swipe />
</Page>;

const BigProblem = () => <Page>
  <Title top={255} size={76} width={560}>THE BIG<br /><span style={{color: red}}>PROBLEM</span></Title>
  <Photo name="brain-stimulant.png" top={245} right={28} width={370} height={365} />
  <Copy top={625} width={930} size={36} lineHeight={1.08}>
    THE REAL ISSUE ISN’T NICOTINE<br />ITSELF<br /><br />
    IT’S FREQUENCY<br /><br />
    CONSTANT USE<br /><br />
    KEEPS YOUR SYSTEM SLIGHTLY<br />STIMULATED<br /><br />
    SO YOU’RE NEVER FULLY RELAXED<br /><br />
    AND YOUR FACE REFLECTS THAT<br /><br />
    NOT FULLY CALM<br />NOT FULLY RECOVERED<br /><br />
    JUST SLIGHTLY “ON” ALL THE TIME
  </Copy><Swipe />
</Page>;

const Summary = () => <Page>
  <Title top={260} size={80}><span style={{color: red}}>SUMMARY</span></Title>
  <Photo name="summary-checklist.png" top={235} right={18} width={300} height={400} />
  <Title top={475} size={66}>WHAT TO DO:</Title>
  <Copy top={695} width={935} size={33} lineHeight={1.08}>
    PREFERABLY <span style={{color: red}}>DON’T USE NICOTINE</span>, BECAUSE OF THE<br />EFFECTS ON YOUR HEALTH.<br /><br />
    • DON’T KEEP IT CONSTANT — AVOID ALL-DAY USE<br /><br />
    • IF YOU WANT TO USE IT, USE IT INTENTIONALLY,<br />  NOT HABITUALLY<br /><br />
    • PAY ATTENTION TO YOUR FACE OVER TIME, NOT<br />  JUST SHORT TERM<br /><br />
    • PRIORITISE RECOVERY (SLEEP, NUTRITION) IF<br />  YOU’RE USING IT
  </Copy><Swipe />
</Page>;

const End = () => <Page>
  <Copy top={430} left={90} width={900} size={47} lineHeight={1.16} align="center">
    NICOTINE ISN’T SIMPLE<br /><br />
    ID ADVISE NOT TO USE IT<br /><br />
    IT CAN SHARPEN YOUR LOOK<br />TEMPORARILY<br /><br />
    OR DESTROY YOUR LOOKS
  </Copy>
  <div style={{position: 'absolute', zIndex: 7, top: 1165, left: 430, width: 220, height: 220, borderRadius: 40, background: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Img src={asset('potential-ai-icon.png')} style={{width: 158, height: 174, objectFit: 'contain'}} />
  </div>
  <Copy top={1455} left={80} width={920} size={43} align="center">DOWNLOAD <span style={{color: red, fontSize: 52}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</Page>;

const slides = [Cover, Quick, Happening, GoodSide, BadSide, BigProblem, Summary, End];
export const PotentialAINicotineCarousel130: React.FC = () => {
  const frame = useCurrentFrame();
  const Slide = slides[frame] ?? Cover;
  return <Slide />;
};
