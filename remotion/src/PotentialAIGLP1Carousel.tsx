import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#2d7b43';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post9/${name}`);

const BrandHeader: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 5, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.15, fontWeight: 700, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span>
    <span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const BrandFooter: React.FC<{top?: number}> = ({top = 1780}) => (
  <div style={{position: 'absolute', top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255, 253, 248, 0.16)'}} />
    {children}
  </AbsoluteFill>
);

const CoverSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', zIndex: 2, top: 260, left: 40, right: 40, textAlign: 'center', fontFamily: displayFont, fontSize: 100, lineHeight: 1.12, letterSpacing: 1}}>
      <div>HOW TO</div>
      <div>NATURALLY</div>
      <div>BOOST <span style={{color: red}}>GLP1</span></div>
    </div>
    <div style={{position: 'absolute', zIndex: 3, top: 630, left: 100, right: 100, textAlign: 'center', fontFamily: bodyFont, fontSize: 32, fontWeight: 800, lineHeight: 1.25}}>
      (There's no need for Ozempic<br />or other versions)
    </div>
    <Img src={asset('man.png')} style={{position: 'absolute', left: 0, top: 760, width: 1080, height: 1160, objectFit: 'contain', objectPosition: 'center top', filter: 'grayscale(1)'}} />
    <div style={{position: 'absolute', left: 72, top: 1510, color: '#e2ded5', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.1}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfterSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 290, left: 28, width: 480, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 128, lineHeight: 1.05, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 290, right: 20, width: 505, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 128, lineHeight: 1.05, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', top: 430, left: 539, height: 1045, width: 3, backgroundColor: ink}} />
    <Img src={asset('man.png')} style={{position: 'absolute', left: 22, top: 465, width: 500, height: 870, objectFit: 'contain', objectPosition: 'center bottom', filter: 'brightness(0.92) saturate(0.92)'}} />
    <Img src={asset('man.png')} style={{position: 'absolute', left: 558, top: 465, width: 500, height: 870, objectFit: 'contain', objectPosition: 'center bottom', filter: 'brightness(1.04) saturate(1.12)'}} />
    <div style={{position: 'absolute', top: 1500, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 33, fontWeight: 800, fontStyle: 'italic', color: '#494743'}}>
      SLIDE TO LEARN <span style={{display: 'inline-block', marginLeft: 22, fontSize: 46, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <BrandFooter top={1710} />
  </Paper>
);

const DiagramSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 250, left: 42, right: 42, textAlign: 'center', fontFamily: displayFont, fontSize: 83, lineHeight: 1.1, letterSpacing: 0.5}}>
      <div>WHAT ACTUALLY</div>
      <div><span style={{color: red}}>IS GLP-1?</span></div>
    </div>
    <Img src={asset('digestive-glp1.png')} style={{position: 'absolute', top: 480, left: 115, width: 850, height: 720, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1200, left: 115, right: 115, textAlign: 'center', fontFamily: bodyFont, fontSize: 32, lineHeight: 1.2, fontWeight: 800}}>
      <div>GLP-1 is a hormone your gut already produces after</div>
      <div>eating — it's what <span style={{color: red}}>Ozempic</span> and <span style={{color: red}}>Wegovy</span> are designed</div>
      <div>to mimic. <span style={{color: green}}>You can trigger</span></div>
      <div><span style={{color: green}}>your own</span> release of it and see improvements,</div>
      <div>although weaker of course</div>
    </div>
    <div style={{position: 'absolute', top: 1650, left: 95, right: 95, textAlign: 'center', fontFamily: bodyFont, fontSize: 29, lineHeight: 1.15, fontWeight: 800, fontStyle: 'italic'}}>SLIDE TO SEE HOW TO FIX IT <span style={{fontSize: 42, fontStyle: 'normal'}}>⟶</span></div>
    <BrandFooter top={1780} />
  </Paper>
);

type Tip = {title: string; body: string; image: string};
const TriggerSlide: React.FC = () => {
  const tips: Tip[] = [
    {title: 'Protein', image: 'protein-food.png', body: '2-3.5x increase, the strongest single food trigger'},
    {title: '16g fermentable fiber', image: 'fiber-foods.png', body: '(Oats, lentils, artichokes) — 2–4x increase'},
    {title: 'High intensity exercise', image: 'exercise-rope.png', body: '3x a week minimum'},
    {title: 'Berberine 500mg', image: 'berries.png', body: 'Weaker evidence'},
    {title: 'Eat protein before carbs', image: 'protein-first.png', body: 'Measurably boosts response'},
  ];
  return (
    <Paper>
      <BrandHeader />
      <div style={{position: 'absolute', top: 260, left: 34, right: 34, textAlign: 'center', fontFamily: displayFont, fontSize: 87, lineHeight: 1.08, letterSpacing: 0.3}}>
        HOW TO <span style={{color: red}}>TRIGGER</span> IT
      </div>
      {tips.map((tip, index) => {
        const top = [410, 660, 910, 1160, 1410][index];
        return <React.Fragment key={tip.title}>
          <div style={{position: 'absolute', left: 70, top, width: 630, fontFamily: bodyFont}}>
            <div style={{fontSize: 35, lineHeight: 1.12, fontWeight: 900}}><span>{String(index + 1).padStart(2, '0')} / </span><span style={{color: red}}>{tip.title}</span></div>
            <div style={{marginTop: 11, fontSize: 27, lineHeight: 1.22, fontWeight: 700}}>{tip.body}</div>
          </div>
          <Img src={asset(tip.image)} style={{position: 'absolute', top: top - 20, right: 27, width: 330, height: 205, objectFit: 'contain', objectPosition: 'center'}} />
        </React.Fragment>;
      })}
      <div style={{position: 'absolute', top: 1660, left: 230, right: 230, textAlign: 'center', backgroundColor: '#45433f', color: 'white', padding: '14px 12px', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.12, fontWeight: 900, letterSpacing: 0.5}}>SAVE THIS AND START TODAY</div>
      <BrandFooter top={1765} />
    </Paper>
  );
};

const EndSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 300, left: 74, right: 74, textAlign: 'center', fontFamily: displayFont, fontSize: 88, lineHeight: 1.22, letterSpacing: 0.5}}>
      <div>YOUR GUT ALREADY</div>
      <div>MAKES THIS</div>
      <div>HORMONE. YOUR</div>
      <div>JUST NOT FEEDING</div>
      <div>IT RIGHT</div>
    </div>
    <div style={{position: 'absolute', top: 1015, left: 94, right: 94, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 30, lineHeight: 1.28, fontWeight: 900}}>
      (COMMENT IF YOUR THINKING<br />ABOUT OZEMPIC BUT DONT TRUST IT)
    </div>
    <Img src={asset('potential-ai-icon-transparent.png')} style={{position: 'absolute', top: 1190, left: 450, width: 180, height: 168, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1375, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.23, letterSpacing: 0.6}}>
      <div style={{fontSize: 38, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 56, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 36, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
    <BrandFooter top={1785} />
  </Paper>
);

const slides = [CoverSlide, BeforeAfterSlide, DiagramSlide, TriggerSlide, EndSlide];

export const PotentialAIGLP1Carousel: React.FC = () => {
  const frame = useCurrentFrame();
  const Slide = slides[Math.min(slides.length - 1, Math.max(0, frame))];
  return <Slide />;
};

