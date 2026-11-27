import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post109/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,.08)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 20, top: 88, left: 62, right: 62, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.06, fontWeight: 900, letterSpacing: 1.5}}>
    <span>IMPROVE ALL<br />ASPECTS</span>
    <span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const Footer: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 20, top: 1823, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 20, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>
);

const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header />{children}<Footer /></Paper>;

const Title: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; children: React.ReactNode}> = ({top, left = 70, width = 940, size = 78, align = 'left', line = 1.04, children}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color: ink, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.1}}>{children}</div>
);

const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; color?: string; children: React.ReactNode}> = ({top, left = 72, width = 900, size = 35, align = 'left', line = 1.13, color = ink, children}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 800, letterSpacing: 0.65}}>{children}</div>
);

const Art: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 7}) => (
  <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />
);

const ScenePanel: React.FC<{top: number; left: number; width: number; height: number; children: React.ReactNode; tone?: 'cool' | 'warm' | 'green'}> = ({top, left, width, height, children, tone = 'cool'}) => {
  const background = tone === 'warm'
    ? 'linear-gradient(135deg,#f0d9bf 0%,#f8f2e9 43%,#b5a38d 100%)'
    : tone === 'green'
      ? 'linear-gradient(135deg,#c7cfb8 0%,#e5e4d8 48%,#8e9b7d 100%)'
      : 'linear-gradient(135deg,#b7c4c5 0%,#edf0e9 46%,#9aa7a4 100%)';
  return <div style={{position: 'absolute', zIndex: 5, top, left, width, height, overflow: 'hidden', border: '4px solid rgba(255,255,255,.9)', boxShadow: '0 5px 16px rgba(30,27,24,.15)', background}}>{children}</div>;
};

const Swipe: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 9, top: 1650, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, color: '#55524e', fontFamily: serif, fontSize: 35, fontStyle: 'italic', fontWeight: 900}}>
    <span>SLIDE TO LEARN</span><svg width="150" height="34" viewBox="0 0 150 34" aria-hidden="true"><path d="M2 17 H132 M114 3 L132 17 L114 31" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
);

const Cover: React.FC = () => <Brand>
  <ScenePanel top={205} left={48} width={480} height={440} tone="warm"><Img src={asset('flipflop-feet.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center'}} /></ScenePanel>
  <ScenePanel top={205} left={552} width={480} height={440} tone="cool"><Img src={asset('side-posture-man.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom'}} /></ScenePanel>
  <Title top={700} left={48} width={984} size={76} align="center" line={1.02}>YOUR <span style={{color: red}}>FEET</span><br />MIGHT BE<br />RUINING YOUR<br />POSTURE</Title>
  <div style={{position: 'absolute', zIndex: 6, top: 1148, left: 162, width: 756, height: 4, backgroundColor: ink}} /><div style={{position: 'absolute', zIndex: 6, top: 1137, left: 532, width: 24, height: 24, borderRadius: 20, backgroundColor: ink}} />
  <Copy top={1200} left={155} width={770} size={42} align="center" line={1.15}><i>AND MOST PEOPLE<br />DONT REALISE!</i></Copy>
  <Art name="single-sole.png" top={1418} left={28} width={150} height={230} />
  <Img src={asset('single-sole.png')} style={{position: 'absolute', zIndex: 7, top: 1418, left: 902, width: 150, height: 230, objectFit: 'contain', transform: 'scaleX(-1)'}} />
  <Swipe />
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={260} width={700} size={80}>QUICK INSIGHT</Title><div style={{position: 'absolute', zIndex: 7, top: 374, left: 72, width: 685, height: 4, backgroundColor: ink}} />
  <Art name="quick-insight-icon.png" top={195} left={805} width={230} height={260} />
  <Copy top={485} width={520} size={34} line={1.12}>YOUR FEET ARE YOUR<br />BODY’S FOUNDATION<br /><br />EVERY STEP SENDS FORCE<br />UPWARD THROUGH:<br /><br />ANKLES<br />KNEES<br />HIPS<br />SPINE<br />AND NECK</Copy>
  <Art name="foundation-house.png" top={650} left={610} width={420} height={390} />
  <Copy top={1220} left={78} width={900} size={38} line={1.16}>SO WHEN FOOT MECHANICS ARE POOR<br />THE ENTIRE BODY ADAPTS<br />AROUND THEM</Copy><Swipe />
</Brand>;

const ArchCollapse: React.FC = () => <Brand>
  <Title top={270} width={800} size={84}>ARCH COLLAPSE</Title>
  <Copy top={500} width={600} size={33} line={1.12}>FLAT FEET AREN’T JUST<br />COSMETIC<br /><br />WHEN THE ARCH COLLAPSES<br />THE FOOT LOSES ELASTIC<br />SUPPORT<br /><br />THIS USUALLY CAUSES:<br /><br />ANKLE INSTABILITY<br />INTERNAL KNEE ROTATION<br />AND HIP COMPENSATION</Copy>
  <Art name="arch-comparison.png" top={490} left={638} width={390} height={700} />
  <Copy top={1190} width={930} size={32} line={1.12}>WHICH CHANGES POSTURE<br />SURPRISINGLY FAR UPWARD<br /><br />THIS IS ALSO WHY IMPROVING FOOT STRENGTH<br /><br />CAN IMPROVE OVERALL ALIGNMENT OVER TIME</Copy><Swipe />
</Brand>;

const ToeFunction: React.FC = () => <Brand>
  <Title top={290} width={680} size={72}>TOE FUNCTION</Title>
  <Art name="toe-icon.png" top={210} left={748} width={270} height={360} />
  <Copy top={530} width={590} size={34} line={1.12}>MOST PEOPLE HAVE WEAK TOES<br /><br />BECAUSE MODERN SHOES<br />RESTRICT NATURAL MOVEMENT<br /><br />OVER TIME<br /><br />TOES STOP SPREADING AND<br />STABILISING PROPERLY<br /><br />ESPECIALLY THE BIG TOE<br /><br />THIS REDUCES BALANCE AND<br />FORCE TRANSFER<br /><br />WHICH SUBTLY CHANGES<br />WALKING MECHANICS<br /><br />AND OVERALL POSTURE</Copy>
  <Art name="curled-toes.png" top={830} left={690} width={340} height={540} />
  <Swipe />
</Brand>;

const GroundContact: React.FC = () => <Brand>
  <Title top={290} width={900} size={74}>GROUND CONTACT</Title>
  <Copy top={500} width={610} size={34} line={1.12}>ONE THING ALMOST NOBODY<br />THINKS ABOUT<br /><br />IS HOW THE FOOT CONTACTS<br />THE GROUND<br /><br />HEALTHY MOVEMENT USUALLY<br />DISTRIBUTES PRESSURE THROUGH:<br /><br />HEEL<br />OUTER FOOT<br />THEN BIG TOE DURING PUSH-OFF<br /><br />BUT MANY PEOPLE STAY<br />COLLAPSED INWARD CONSTANTLY<br /><br />WHICH KEEPS THE BODY IN<br />COMPENSATION PATTERNS ALL DAY</Copy>
  <Art name="ground-contact.png" top={825} left={720} width={330} height={270} />
  <Swipe />
</Brand>;

const UpstreamEffect: React.FC = () => <Brand>
  <Title top={285} left={60} width={960} size={68}>UPSTREAM EFFECT</Title>
  <Copy top={500} width={600} size={32} line={1.12}>POOR FOOT MECHANICS DON’T<br />STAY IN THE FEET<br /><br />THEY OFTEN CONTRIBUTE TO:<br /><br />TIGHT HIPS<br />LOWER BACK TENSION<br />FORWARD HEAD POSTURE<br />AND UNEVEN SHOULDER<br />POSITIONING<br /><br />YOUR BODY ALWAYS ADAPTS<br />UPWARD<br /><br />FROM THE FOUNDATION FIRST</Copy>
  <Art name="spine-posture-pair.png" top={690} left={632} width={410} height={275} />
  <Copy top={1270} width={900} size={34} line={1.12}>THIS IS WHY FIXING FOOT MECHANICS<br />CAN IMPROVE POSTURE<br />SURPRISINGLY QUICKLY</Copy><Swipe />
</Brand>;

const ModernFootwear: React.FC = () => <Brand>
  <Title top={275} width={570} size={82}>MODERN<br />FOOTWEAR</Title>
  <Art name="modern-shoe.png" top={270} left={610} width={430} height={300} />
  <Copy top={645} width={920} size={35} line={1.12}>MOST MODERN SHOES<br />WEAKEN THE FOOT OVER TIME<br /><br />THICK SOLES REDUCE<br />SENSORY FEEDBACK<br /><br />NARROW TOE BOXES<br />COMPRESS THE TOES<br /><br />AND EXCESSIVE SUPPORT<br />REDUCES MUSCULAR DEMAND<br /><br />SO THE FOOT GRADUALLY<br />BECOMES LESS FUNCTIONAL<br /><br />DESPITE BEING “SUPPORTED”<br />MORE</Copy><Swipe />
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={260} width={600} size={94}>SUMMARY</Title>
  <Art name="summary-checklist.png" top={205} left={760} width={270} height={310} />
  <Title top={565} width={970} size={72}>WHAT TO DO:</Title>
  <Copy top={735} width={950} size={38} line={1.12}>• STRENGTHEN THE ARCH<br />  GRADUALLY<br /><br />• LET THE TOES SPREAD<br />  NATURALLY MORE OFTEN<br /><br />• WALK BAREFOOT SAFELY<br />  WHEN POSSIBLE<br /><br />• AVOID CONSTANTLY WEARING<br />  NARROW SHOES<br /><br />• PAY ATTENTION TO HOW YOUR<br />  FEET CONTACT THE GROUND</Copy><Swipe />
</Brand>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 7, top: 1280, left: 435, width: 210, height: 205, borderRadius: 40, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 152, height: 168, objectFit: 'contain'}} /></div>
  <Copy top={1502} left={45} width={990} size={43} align="center" line={1.12}>DOWNLOAD<br /><span style={{fontSize: 51, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</>;

const Closing: React.FC = () => <Brand>
  <Copy top={390} left={90} width={900} size={49} align="center" line={1.18}>YOUR POSTURE<br />STARTS AT YOUR FEET<br /><br />FAR MORE THAN PEOPLE REALISE<br /><br />FIX THE FOUNDATION<br /><br />AND THE REST OF THE BODY OFTEN<br />CHANGES WITH IT</Copy><AppCTA />
</Brand>;

export const PotentialAIFootPostureCarousel109: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [Cover, QuickInsight, ArchCollapse, ToeFunction, GroundContact, UpstreamEffect, ModernFootwear, Summary, Closing];
  const Slide = slides[frame] ?? Cover;
  return <Slide />;
};
