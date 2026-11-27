import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post17/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.16)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 800, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC<{top?: number}> = ({top=1780}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 22, fontWeight: 800, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);
const AppCTA: React.FC = () => (
  <>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1275, left: 465, width: 150, height: 150, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1435, left: 45, right: 45, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.12}}>
      <div style={{fontSize: 36, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 66, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 36, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 250, left: 34, right: 34, textAlign: 'center', fontFamily: displayFont, fontSize: 111, lineHeight: 1.2, letterSpacing: 1}}>
      <div>HOW TO ACTUALLY</div><div>INCREASE <span style={{color: red}}>BONE</span></div><div style={{color: red}}>MASS</div>
    </div>
    <div style={{position: 'absolute', top: 750, left: 72, right: 72, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.2, fontWeight: 900}}>
      (What actually works and<br />what your neglecting)
    </div>
    <Img src={asset('cover-man.png')} style={{position: 'absolute', left: -10, top: 915, width: 1100, height: 1120, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', zIndex: 6, left: 74, bottom: 245, color: '#aaa69e', fontFamily: bodyFont, fontSize: 21, fontWeight: 800, letterSpacing: 2}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 325, left: 18, width: 505, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05}}>BEFORE</div>
    <div style={{position: 'absolute', top: 325, right: 18, width: 505, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 132, lineHeight: 1.05}}>AFTER</div>
    <Img src={asset('before-after.png')} style={{position: 'absolute', left: 0, top: 560, width: 1080, height: 830, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 485, left: 539, height: 950, width: 3, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1510, left: 90, right: 90, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, fontWeight: 900, fontStyle: 'italic', color: '#494743'}}>
      SLIDE TO LEARN <span style={{display: 'inline-block', marginLeft: 22, fontSize: 58, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <Footer top={1735} />
  </Paper>
);

const DiagramLabel: React.FC<{top: number; left: number; width: number; children: React.ReactNode; rotate?: number; size?: number}> = ({top,left,width,children,rotate=0,size=20}) => (
  <div style={{position: 'absolute', zIndex: 2, top, left, width, transform: `rotate(${rotate}deg)`, textAlign: 'center', color: '#323232', fontFamily: bodyFont, fontSize: size, lineHeight: 1.05, fontWeight: 700}}>{children}</div>
);

const BoneGrowth: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 30, right: 30, textAlign: 'center', fontFamily: displayFont, fontSize: 102, lineHeight: 1.12}}>
      <div>WHAT ACTUALLY</div><div>CAUSES <span style={{color: red}}>BONE</span></div><div><span style={{color: red}}>GROWTH</span>?</div>
    </div>
    <div style={{position: 'absolute', top: 590, left: 22, width: 350, textAlign: 'center', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.1, fontWeight: 900}}>MECHANICAL STRESS &amp;<br />BONE GROWTH</div>
    <div style={{position: 'absolute', top: 590, right: 24, width: 340, textAlign: 'center', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.1, fontWeight: 900}}>INCREASED BONE<br />FORMATION</div>
    <Img src={asset('bone-illustrations.png')} style={{position: 'absolute', top: 665, left: 0, width: 1080, height: 465, objectFit: 'contain'}} />
    <DiagramLabel top={805} left={100} width={150} size={22}>Osteocytes</DiagramLabel>
    <DiagramLabel top={900} left={100} width={145} size={22}>Osteocytes</DiagramLabel>
    <DiagramLabel top={760} left={235} width={140} size={22}>Osteoblast</DiagramLabel>
    <DiagramLabel top={875} left={268} width={90} size={22}>Osteoid</DiagramLabel>
    <DiagramLabel top={880} left={410} width={225} rotate={-34} size={22}>MECHANICAL STRESS</DiagramLabel>
    <DiagramLabel top={815} left={752} width={55} size={22}>OB</DiagramLabel>
    <DiagramLabel top={825} left={870} width={55} size={22}>OC</DiagramLabel>
    <DiagramLabel top={955} left={665} width={170} size={22}>Bone formation</DiagramLabel>
    <DiagramLabel top={955} left={925} width={150} size={22}>Bone resorption</DiagramLabel>
    <div style={{position: 'absolute', top: 1130, left: 48, right: 48, textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.18, fontWeight: 900}}>
      Bone remodels based on<br />mechanical stress, and <span style={{color: red}}>osteoblasts</span><br />build new bone in response. But<br />it's <span style={{color: red}}>specific:</span> training your legs<br />won't build bone density in your<br />arms. Most men also take calcium<br />and vitamin D, without the<br />ingredient that actually <span style={{color: green}}>directs</span><br /><span style={{color: green}}>that calcium into the bone</span> in the<br />first place.
    </div>
    <div style={{position: 'absolute', top: 1650, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, fontWeight: 900, fontStyle: 'italic'}}>SLIDE TO SEE WHAT WORKS <span style={{fontSize: 58, fontStyle: 'normal'}}>⟶</span></div>
  </Paper>
);

const ExerciseLine: React.FC<{top: number; index: string; title: string; children: React.ReactNode}> = ({top,index,title,children}) => (
  <div style={{position: 'absolute', top, left: 68, width: 690, fontFamily: bodyFont, lineHeight: 1.16}}>
    <div style={{fontSize: 50, fontWeight: 900}}>{index} / <span style={{color: red}}>{title}</span></div>
    <div style={{marginTop: 14, fontSize: 39, fontWeight: 800}}>{children}</div>
  </div>
);

const Training: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 35, right: 35, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.12}}>HOW TO TRAIN FOR IT</div>
    <ExerciseLine top={470} index="01" title="Heavy compound lifts">Squat, deadlift, overhead<br />press — load your spine and<br />hips, the two sites people<br />neglect most</ExerciseLine>
    <Img src={asset('squat.png')} style={{position: 'absolute', top: 470, right: 8, width: 450, height: 620, objectFit: 'contain'}} />
    <ExerciseLine top={1090} index="02" title="Farmers carries">Load your entire skeleton at<br />once, not just isolated sites</ExerciseLine>
    <Img src={asset('farmers-carry.png')} style={{position: 'absolute', top: 950, right: 54, width: 300, height: 500, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1490, left: 60, right: 60, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 900}}>
      Give it <span style={{color: red}}>6-8 months</span> before expecting a<br />measurable change — bone remodels far<br />slower than muscle does
    </div>
    <div style={{position: 'absolute', top: 1690, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, fontWeight: 900, fontStyle: 'italic'}}>BUT THATS NOT ALL! <span style={{fontSize: 58, fontStyle: 'normal'}}>⟶</span></div>
  </Paper>
);

const Nutrition: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 255, left: 30, right: 30, textAlign: 'center', fontFamily: displayFont, fontSize: 115, lineHeight: 1.1}}>THE NUTRITION SIDE</div>
    <div style={{position: 'absolute', top: 495, left: 60, width: 640, fontFamily: bodyFont, fontSize: 47, lineHeight: 1.18, fontWeight: 900}}>01 / <span style={{color: red}}>1,000mg calcium<br />daily</span></div>
    <Img src={asset('milk.png')} style={{position: 'absolute', top: 445, right: 68, width: 305, height: 440, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 760, left: 60, width: 690, fontFamily: bodyFont, fontSize: 47, lineHeight: 1.18, fontWeight: 900}}>02 / <span style={{color: red}}>600-800IU Vitamin<br />D</span></div>
    <Img src={asset('salmon.png')} style={{position: 'absolute', top: 750, right: 24, width: 390, height: 295, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1040, left: 60, width: 680, fontFamily: bodyFont, fontSize: 47, lineHeight: 1.18, fontWeight: 900}}>03 / <span style={{color: red}}>420mg Magnesium</span></div>
    <Img src={asset('almonds.png')} style={{position: 'absolute', top: 980, right: 54, width: 340, height: 300, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1215, left: 60, width: 600, fontFamily: bodyFont, fontSize: 47, lineHeight: 1.18, fontWeight: 900}}>04 / <span style={{color: red}}>Vitamin K2</span></div>
    <Img src={asset('liver.png')} style={{position: 'absolute', top: 1190, right: 30, width: 390, height: 260, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1430, left: 54, right: 54, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.12, fontWeight: 900}}>
      Vitamin K2, specifically the <span style={{color: red}}>MK-4 form</span>,<br />has been shown at <span style={{color: red}}>45mg daily</span> to<br /><span style={{color: green}}>increase bone density and cut fracture<br />risk</span> It's what directs calcium into your<br />bones instead of your arteries
    </div>
    <div style={{position: 'absolute', top: 1690, left: 60, right: 60, textAlign: 'center', fontFamily: bodyFont, fontSize: 37, lineHeight: 1.13, fontWeight: 900, fontStyle: 'italic'}}><span style={{color: red}}>SAVE THIS</span> AND FIX YOUR NUTRITION<br />TODAY!</div>
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 390, left: 40, right: 40, textAlign: 'center', fontFamily: displayFont, fontSize: 108, lineHeight: 1.3}}>
      <div>YOU’VE BEEN</div><div>SOLVING HALF THE</div><div>EQUATION THE</div><div>WHOLE TIME</div>
    </div>
    <div style={{position: 'absolute', top: 1125, left: 62, right: 62, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.38, fontWeight: 900}}>(COMMENT IF YOU’VE MEASURED<br />YOUR BONE DENSITY)</div>
    <AppCTA /><Footer top={1810} />
  </Paper>
);

export const PotentialAIBoneMassCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <BoneGrowth key="3" />, <Training key="4" />, <Nutrition key="5" />, <Closing key="6" />];
  return slides[Math.min(frame, slides.length - 1)];
};
