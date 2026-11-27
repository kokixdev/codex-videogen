import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e33f43';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post103/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.08)'}} />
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
  <div style={{position: 'absolute', zIndex: 20, top: 1823, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 20, fontWeight: 900, letterSpacing: 2}}>
    POTENTIAL AI
  </div>
);

const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header />{children}<Footer /></Paper>;

const Title: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; children: React.ReactNode}> = ({top, left = 70, width = 940, size = 76, align = 'left', line = 1.03, children}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color: ink, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.1}}>{children}</div>
);

const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; color?: string; weight?: number; children: React.ReactNode}> = ({top, left = 72, width = 930, size = 40, align = 'left', line = 1.14, color = ink, weight = 900, children}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: weight, letterSpacing: 0.2}}>{children}</div>
);

const Pic: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; position?: string; z?: number}> = ({name, top, left, width, height, fit = 'contain', position = 'center', z = 6}) => (
  <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit, objectPosition: position}} />
);

const Tile: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; position?: string; background?: string}> = ({name, top, left, width, height, fit = 'cover', position = 'center', background = '#ded7ca'}) => (
  <div style={{position: 'absolute', zIndex: 5, top, left, width, height, overflow: 'hidden', background, border: '1px solid rgba(35,31,28,0.18)', boxShadow: '0 5px 16px rgba(30,27,24,0.12)'}}>
    <Img src={asset(name)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: fit, objectPosition: position}} />
  </div>
);

const Rule: React.FC<{top: number; left?: number; width?: number}> = ({top, left = 75, width = 930}) => (
  <div style={{position: 'absolute', zIndex: 7, top, left, width, height: 5, backgroundColor: ink}}>
    <div style={{position: 'absolute', top: -7, left: 'calc(50% - 9px)', width: 19, height: 19, borderRadius: '50%', backgroundColor: ink}} />
  </div>
);

const Swipe: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 18, top: 1713, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, color: ink, fontFamily: serif, fontSize: 32, fontWeight: 900, fontStyle: 'italic', letterSpacing: 1}}>
    SLIDE TO LEARN
    <svg width="88" height="42" viewBox="0 0 88 42" aria-hidden="true"><path d="M4 21 H74 M57 5 L75 21 L57 37" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
);

const MagnifierBulb: React.FC = () => (
  <svg style={{position: 'absolute', zIndex: 6, top: 214, right: 40}} width="225" height="250" viewBox="0 0 225 250" aria-hidden="true">
    <circle cx="95" cy="88" r="69" fill="#e3f1f3" stroke={ink} strokeWidth="7" />
    <path d="M77 126 C55 105 59 65 83 51 C105 38 137 53 140 82 C142 101 129 113 119 126 L119 147 L82 147Z" fill="#f5c632" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
    <path d="M87 151 H116 M90 161 H113" stroke={ink} strokeWidth="6" strokeLinecap="round" />
    <path d="M71 90 H84 L91 70 L101 108 L109 88 H125" fill="none" stroke="#3d9cc1" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M144 139 L197 194 L179 212 L127 158" fill="#bb7c4a" stroke={ink} strokeWidth="7" strokeLinejoin="round" />
    <path d="M57 23 L47 8 M141 28 L154 14 M164 88 H182" stroke={ink} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

const MouthIcon: React.FC = () => (
  <svg style={{position: 'absolute', zIndex: 6, left: 26, top: 1260}} width="216" height="142" viewBox="0 0 216 142" aria-hidden="true">
    <path d="M14 48 Q108 5 202 48 Q194 126 108 134 Q22 126 14 48Z" fill="#ef7085" />
    <path d="M24 54 Q108 31 192 54 L181 82 Q108 99 35 82Z" fill="#fffdf8" stroke="#d14d60" strokeWidth="4" />
    <path d="M35 86 Q108 101 181 86 L193 104 Q108 143 23 104Z" fill="#bd4057" />
    <path d="M45 89 Q108 104 171 89 L163 112 Q108 126 53 112Z" fill="#fffdf8" />
    <path d="M62 54 L59 88 M83 49 L81 93 M105 47 L105 96 M127 49 L129 93 M149 54 L151 88 M73 96 L70 116 M94 101 L92 121 M116 101 L118 121 M138 96 L141 116" fill="none" stroke="#e4c7bc" strokeWidth="3" />
  </svg>
);

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 7, top: 1320, left: 423, width: 234, height: 218, borderRadius: 44, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 166, height: 184, objectFit: 'contain'}} />
    </div>
    <Copy top={1554} left={34} width={1012} size={39} align="center" line={1.06}>DOWNLOAD<br /><span style={{fontSize: 55, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
  </>
);

const Cover: React.FC = () => (
  <Brand>
    <Tile name="palate-comparison.png" top={218} left={48} width={458} height={226} fit="contain" background="#49aabd" />
    <Tile name="palate-mouth-cutaway.png" top={461} left={48} width={458} height={225} fit="contain" background="#e7e2d8" />
    <Tile name="portrait-woman.png" top={218} left={522} width={250} height={226} fit="cover" position="center 22%" background="#eac8cf" />
    <Tile name="portrait-man-light.png" top={218} left={788} width={244} height={226} fit="cover" position="center 18%" background="#d8c8b1" />
    <Title top={716} left={28} width={1024} size={72} align="center" line={1.05}>YOUR <span style={{color: red}}>PALATE</span><br /><span style={{color: red}}>WIDTH</span> CONTROLS<br />YOUR<br />ATTRACTIVENESS</Title>
    <Rule top={1071} left={162} width={756} />
    <Copy top={1145} left={170} width={740} size={43} align="center" line={1.15}><i>ALMOST AS MUCH AS<br />GENETICS!</i></Copy>
    <MouthIcon />
    <Swipe />
  </Brand>
);

const QuickInsight: React.FC = () => (
  <Brand>
    <Title top={254} width={760} size={78}>QUICK INSIGHT</Title>
    <Rule top={363} left={72} width={682} />
    <MagnifierBulb />
    <Copy top={468} width={660} size={40}>THE PALATE IS THE ROOF<br />OF YOUR MOUTH</Copy>
    <Copy top={626} width={660} size={40}>WHICH FORMS PART OF:</Copy>
    <Copy top={750} width={650} size={39} line={1.18}>THE MAXILLA<br />NASAL CAVITY<br />AND MIDFACE STRUCTURE</Copy>
    <Pic name="palate-mouth-cutaway.png" top={615} left={730} width={316} height={340} />
    <Copy top={1050} width={920} size={40}>SO PALATE DEVELOPMENT AFFECTS:</Copy>
    <Copy top={1182} width={640} size={39} line={1.2}>BREATHING<br />FACIAL WIDTH<br />SMILE APPEARANCE<br />AND EYE SUPPORT</Copy>
    <Pic name="midface-skull.png" top={1120} left={742} width={292} height={380} />
    <Copy top={1535} width={930} size={40}>FAR MORE THAN PEOPLE THINK</Copy>
    <Swipe />
  </Brand>
);

const MaxillaSupport: React.FC = () => (
  <Brand>
    <Title top={250} width={900} size={73}>MAXILLA &amp;<br />MIDFACE SUPPORT</Title>
    <Rule top={427} left={72} width={900} />
    <Copy top={485} width={650} size={39}>A WIDER, PROPERLY<br />DEVELOPED PALATE</Copy>
    <Copy top={626} width={650} size={39}>USUALLY ALLOWS BETTER<br />MAXILLARY SUPPORT</Copy>
    <Copy top={775} width={650} size={40}>THIS INFLUENCES:</Copy>
    <Copy top={900} width={650} size={39} line={1.19}>MIDFACE PROJECTION<br />UNDER-EYE SUPPORT<br />AND SMILE WIDTH</Copy>
    <Pic name="midface-skull.png" top={533} left={730} width={322} height={474} />
    <Copy top={1180} width={930} size={39}>WHILE NARROWER PALATES</Copy>
    <Copy top={1310} width={930} size={39}>OFTEN CORRELATE WITH:</Copy>
    <Copy top={1435} width={930} size={39} line={1.18}>CROWDED TEETH<br />MOUTH BREATHING TENDENCIES<br />AND REDUCED FACIAL SUPPORT</Copy>
    <Copy top={1620} width={930} size={38}>ESPECIALLY IN THE MIDFACE</Copy>
    <Swipe />
  </Brand>
);

const BreathingEffect: React.FC = () => (
  <Brand>
    <Title top={264} width={950} size={77}>BREATHING EFFECT</Title>
    <Rule top={376} left={72} width={900} />
    <Copy top={462} width={660} size={40}>ONE THING ALMOST NOBODY<br />TALKS ABOUT</Copy>
    <Copy top={615} width={660} size={39}>IS HOW BREATHING AFFECTS<br />PALATE DEVELOPMENT</Copy>
    <Pic name="nose-airflow.png" top={508} left={754} width={270} height={300} />
    <Copy top={785} width={660} size={39}>CHRONIC MOUTH BREATHING<br />CHANGES:</Copy>
    <Copy top={935} width={660} size={39} line={1.18}>TONGUE POSTURE<br />JAW POSITION<br />AND PRESSURE DISTRIBUTION<br />INSIDE THE MOUTH</Copy>
    <Pic name="profile-breathing.png" top={1015} left={747} width={282} height={252} />
    <Copy top={1225} width={930} size={39}>THE TONGUE IS SUPPOSED TO<br />REST AGAINST THE PALATE</Copy>
    <Copy top={1405} width={930} size={39}>WHICH HELPS SUPPORT NATURAL<br />EXPANSION OVER TIME</Copy>
    <Copy top={1580} width={930} size={39}>ESPECIALLY DURING GROWTH YEARS</Copy>
    <Swipe />
  </Brand>
);

const SmileAesthetics: React.FC = () => (
  <Brand>
    <Title top={252} width={965} size={75}>SMILE &amp; FACIAL<br />AESTHETICS</Title>
    <Rule top={425} left={72} width={900} />
    <Copy top={485} width={640} size={39}>PALATE WIDTH CHANGES SMILE<br />APPEARANCE DIRECTLY</Copy>
    <Copy top={635} width={640} size={39}>WIDER PALATES USUALLY<br />CREATE:</Copy>
    <Copy top={785} width={655} size={38} line={1.18}>BROADER SMILES<br />BETTER DENTAL ARCH SHAPE<br />AND LESS DARK SPACE AT<br />THE CORNERS OF THE MOUTH</Copy>
    <Pic name="portrait-man-light.png" top={620} left={742} width={298} height={340} />
    <Copy top={1080} width={640} size={39}>THIS IS ONE REASON</Copy>
    <Copy top={1205} width={640} size={38} line={1.18}>SOME SMILES LOOK HEALTHIER<br />AND MORE ATTRACTIVE<br />INSTANTLY</Copy>
    <Pic name="portrait-man-dark.png" top={1100} left={742} width={298} height={352} />
    <Copy top={1530} width={930} size={39}>EVEN BEYOND TOOTH QUALITY ALONE</Copy>
    <Swipe />
  </Brand>
);

const WhatWorks: React.FC = () => (
  <Brand>
    <Title top={252} width={940} size={77}>WHAT ACTUALLY<br />WORKS</Title>
    <Rule top={425} left={72} width={900} />
    <Copy top={480} width={650} size={39}>FOR YOUNGER PEOPLE<br />ESPECIALLY</Copy>
    <Copy top={635} width={650} size={39}>THE BIGGEST FACTORS ARE:</Copy>
    <Copy top={765} width={650} size={38} line={1.17}>NASAL BREATHING<br />PROPER TONGUE POSTURE<br />AND AVOIDING CHRONICALLY<br />SOFT DIETS</Copy>
    <Pic name="palate-mouth-cutaway.png" top={562} left={748} width={288} height={328} />
    <Copy top={1050} width={650} size={39}>ORTHODONTIC EXPANSION<br />DEVICES</Copy>
    <Copy top={1210} width={650} size={39}>CAN ALSO CREATE REAL<br />STRUCTURAL CHANGES</Copy>
    <Copy top={1374} width={650} size={39}>WHEN USED CORRECTLY<br />UNDER SUPERVISION</Copy>
    <Copy top={1543} width={650} size={39}>ESPECIALLY DURING<br />DEVELOPMENT</Copy>
    <Pic name="orthodontic-expander.png" top={1000} left={713} width={330} height={374} />
    <Swipe />
  </Brand>
);

const WhatDoesntWork: React.FC = () => (
  <Brand>
    <Title top={252} width={950} size={77}>AND WHAT DOESNT<br />WORK</Title>
    <Rule top={425} left={72} width={900} />
    <Copy top={480} width={650} size={39}>A LOT OF ONLINE “JAW<br />TRAINERS”</Copy>
    <Copy top={620} width={650} size={39}>DON’T MEANINGFULLY WIDEN<br />THE PALATE</Copy>
    <Copy top={780} width={650} size={39}>CHEWING HARDER GUM<br />EXCESSIVELY</Copy>
    <Copy top={927} width={650} size={39}>MAINLY AFFECTS MUSCLES<br />LIKE THE MASSETER</Copy>
    <Pic name="jaw-trainer.png" top={755} left={720} width={322} height={405} />
    <Copy top={1080} width={650} size={39}>NOT THE MAXILLA ITSELF</Copy>
    <Copy top={1215} width={650} size={39}>AND MOST RANDOM<br />“LOOKSMAXXING” GADGETS</Copy>
    <Copy top={1375} width={650} size={39}>CREATE LITTLE TO NO<br />SKELETAL CHANGE</Copy>
    <Copy top={1530} width={930} size={39}>ESPECIALLY IN FULLY DEVELOPED ADULTS</Copy>
    <Swipe />
  </Brand>
);

const Alert: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 6, top: 242, right: 90, width: 202, height: 202, borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f51f12', boxShadow: '0 7px 0 rgba(100,32,24,0.25)', color: '#fff', fontFamily: 'Arial, sans-serif', fontWeight: 900, fontSize: 154, lineHeight: 1}}>!</div>
);

const PartPeopleMiss: React.FC = () => (
  <Brand>
    <Title top={252} width={665} size={76}>THE PART<br />PEOPLE MISS</Title>
    <Alert />
    <Copy top={495} width={930} size={39}>PALATE DEVELOPMENT IS HEAVILY<br />TIME-DEPENDENT</Copy>
    <Copy top={650} width={930} size={39}>THE YOUNGER THE BONE</Copy>
    <Copy top={780} width={930} size={39}>THE MORE ADAPTABLE IT IS<br />STRUCTURALLY</Copy>
    <Copy top={950} width={930} size={39}>AFTER FULL MATURATION</Copy>
    <Copy top={1085} width={930} size={39}>MAJOR SKELETAL CHANGE BECOMES<br />FAR HARDER</Copy>
    <Copy top={1260} width={930} size={39}>THIS IS WHY PREVENTION AND<br />DEVELOPMENT MATTER MORE</Copy>
    <Copy top={1440} width={930} size={39}>THAN TRYING TO FORCE EXTREME<br />CHANGES LATER</Copy>
    <Swipe />
  </Brand>
);

const Summary: React.FC = () => (
  <Brand>
    <Title top={250} width={600} size={94}>SUMMARY</Title>
    <Pic name="color-checklist.png" top={216} left={705} width={300} height={382} />
    <Title top={638} width={950} size={83}>WHAT TO DO:</Title>
    <Copy top={815} width={970} size={40} line={1.18}>
      • PRIORITISE NASAL BREATHING<br /><br />
      • MAINTAIN PROPER TONGUE POSTURE<br /><br />
      • AVOID CHRONICALLY SOFT DIETS DURING DEVELOPMENT<br /><br />
      • IMPROVE POSTURE AND AIRWAY HEALTH<br /><br />
      • BE REALISTIC ABOUT WHAT PRODUCTS CAN ACTUALLY CHANGE STRUCTURALLY
    </Copy>
    <Swipe />
  </Brand>
);

const Closing: React.FC = () => (
  <Brand>
    <Copy top={430} left={55} width={970} size={53} align="center" line={1.15}>YOUR PALATE IS ONE OF THE<br />FOUNDATIONS OF FACIAL<br />DEVELOPMENT</Copy>
    <Copy top={1000} left={55} width={970} size={62} align="center">EXPAND IT!</Copy>
    <AppCTA />
  </Brand>
);

export const PotentialAIPalateWidthCarousel103: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <QuickInsight key="2" />, <MaxillaSupport key="3" />, <BreathingEffect key="4" />, <SmileAesthetics key="5" />, <WhatWorks key="6" />, <WhatDoesntWork key="7" />, <PartPeopleMiss key="8" />, <Summary key="9" />, <Closing key="10" />];
  return slides[Math.min(Math.max(frame, 0), slides.length - 1)];
};
