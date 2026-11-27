import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#237a43';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post7/${name}`);

const BrandHeader: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 5, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.15, fontWeight: 700, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span>
    <span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const BrandFooter: React.FC<{top?: number}> = ({top = 1780}) => (
  <div style={{position: 'absolute', top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.2, textAlign: 'center'}}>
    POTENTIAL AI
  </div>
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
    <div style={{position: 'absolute', zIndex: 2, top: 270, left: 42, right: 42, textAlign: 'center', fontFamily: displayFont, fontSize: 103, lineHeight: 1.08, letterSpacing: 0.8}}>
      <div>HOW TO</div>
      <div style={{color: red}}>INSTANTLY</div>
      <div>LOOK BETTER</div>
    </div>
    <div style={{position: 'absolute', zIndex: 3, top: 635, left: 90, right: 90, textAlign: 'center', fontFamily: bodyFont, fontSize: 33, fontWeight: 800, lineHeight: 1.25}}>
      (Simple grooming steps before<br />you go out)
    </div>
    <Img src={asset('cover-man.png')} style={{position: 'absolute', left: 22, top: 760, width: 1035, height: 1160, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', left: 72, top: 1508, color: '#e2ded5', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.1}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfterSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 290, left: 28, width: 480, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 128, lineHeight: 1.05, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 290, right: 20, width: 505, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 128, lineHeight: 1.05, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', top: 430, left: 539, height: 1045, width: 3, backgroundColor: ink}} />
    <Img src={asset('before.png')} style={{position: 'absolute', left: 22, top: 560, width: 500, height: 750, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Img src={asset('after.png')} style={{position: 'absolute', left: 558, top: 560, width: 500, height: 750, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <div style={{position: 'absolute', top: 1500, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 33, fontWeight: 800, fontStyle: 'italic', color: '#494743'}}>
      SWIPE TO LEARN <span style={{display: 'inline-block', marginLeft: 22, fontSize: 46, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <BrandFooter top={1710} />
  </Paper>
);

type Tip = {title: string; body: string; image: string};
const TipsSlide: React.FC<{title: string; tips: [Tip, Tip, Tip]; cta: string}> = ({title, tips, cta}) => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 260, left: 40, right: 40, textAlign: 'center', fontFamily: displayFont, fontSize: 104, lineHeight: 1.08, letterSpacing: 0.5}}>
      {title}
    </div>
    {tips.map((tip, index) => {
      const top = [410, 820, 1220][index];
      return (
        <React.Fragment key={tip.title}>
          <div style={{position: 'absolute', left: 70, top, width: 590, fontFamily: bodyFont}}>
            <div style={{fontSize: 37, lineHeight: 1.12, fontWeight: 900}}><span>{String(index + 1).padStart(2, '0')} / </span><span style={{color: red}}>{tip.title}</span></div>
            <div style={{marginTop: 17, fontSize: 31, lineHeight: 1.3, fontWeight: 700}}>{tip.body}</div>
          </div>
          <Img src={asset(tip.image)} style={{position: 'absolute', top: top - 22, right: 10, width: 370, height: 340, objectFit: 'contain', objectPosition: 'center'}} />
        </React.Fragment>
      );
    })}
    <div style={{position: 'absolute', top: 1606, left: 180, right: 180, textAlign: 'center', backgroundColor: '#45433f', color: 'white', padding: '17px 12px', fontFamily: bodyFont, fontSize: 30, lineHeight: 1.14, fontWeight: 900, letterSpacing: 0.5}}>{cta}</div>
    <BrandFooter top={1740} />
  </Paper>
);

const HairSlide: React.FC = () => <TipsSlide title="HAIR" cta="SLIDE TO FIX YOUR CONTRAST" tips={[
  {title: 'Cool rinse', image: 'hair-1.png', body: 'A cooler rinse may feel refreshing, but it is not a guaranteed shine trick. Gently towel-dry before styling.'},
  {title: 'Good product', image: 'hair-2.png', body: 'Use a small amount that suits your hair type. A light touch helps avoid stiffness and product buildup.'},
  {title: 'Tidy up', image: 'hair-3.png', body: 'A neat neckline or sideburn trim can sharpen a haircut. Keep it subtle or ask your barber.'},
]} />;

const ContrastSlide: React.FC = () => <TipsSlide title="CONTRAST" cta="SLIDE TO DE-PUFF" tips={[
  {title: 'Eye drops', image: 'contrast-1.png', body: 'If your eyes feel dry, lubricating drops can help. Avoid making redness-relief drops a cosmetic routine.'},
  {title: 'Tinted moisturiser', image: 'contrast-2.png', body: 'A light, shade-matched tint can even the look temporarily. Patch-test first and remove it before bed.'},
  {title: 'Lip balm', image: 'contrast-3.png', body: 'Plain petrolatum can protect dry lips. Use a small amount and stop if a product irritates your skin.'},
]} />;

const DebloatSlide: React.FC = () => <TipsSlide title="DE-PUFF" cta="SAVE THIS AND START TODAY" tips={[
  {title: 'Balanced hydration', image: 'debloat-1.png', body: 'Bananas are nutritious, but potassium will not instantly cancel sodium. Keep normal hydration and avoid quick-fix extremes.'},
  {title: 'Cool compress', image: 'debloat-2.png', body: 'A cool clean cloth may temporarily soothe puffiness. Do not place ice directly on delicate skin.'},
  {title: 'Easy walk', image: 'debloat-3.png', body: 'A gentle walk after a meal may support comfort and digestion, but it will not instantly change face shape.'},
]} />;

const EndSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 310, left: 72, right: 72, textAlign: 'center', fontFamily: displayFont, fontSize: 86, lineHeight: 1.25, letterSpacing: 0.5}}>
      <div>IS THIS THE</div>
      <div>FASTEST WAY</div>
      <div>TO GET READY</div>
      <div>BEFORE YOUR</div>
      <div>NIGHT OUT?</div>
    </div>
    <div style={{position: 'absolute', top: 1050, left: 88, right: 88, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 31, lineHeight: 1.3, fontWeight: 900}}>
      SEND THIS TO A FRIEND BEFORE YOU GO OUT
    </div>
    <Img src={asset('potential-ai-icon-transparent.png')} style={{position: 'absolute', top: 1195, left: 450, width: 180, height: 168, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1365, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.23, letterSpacing: 0.6}}>
      <div style={{fontSize: 36, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 54, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 35, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
    <div style={{position: 'absolute', top: 1664, left: 100, right: 100, textAlign: 'center', fontFamily: bodyFont, fontSize: 20, lineHeight: 1.28, fontWeight: 600, color: '#656057'}}>
      Simple grooming can help you feel ready; quick fixes do not replace health care.
    </div>
    <BrandFooter top={1785} />
  </Paper>
);

const slides = [CoverSlide, BeforeAfterSlide, HairSlide, ContrastSlide, DebloatSlide, EndSlide];

export const PotentialAIInstantGlowUpCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const Slide = slides[Math.min(slides.length - 1, Math.max(0, frame))];
  return <Slide />;
};
