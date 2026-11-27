import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#237a43';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post8/${name}`);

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
    <div style={{position: 'absolute', zIndex: 2, top: 260, left: 40, right: 40, textAlign: 'center', fontFamily: displayFont, fontSize: 101, lineHeight: 1.1, letterSpacing: 0.8}}>
      <div style={{color: red}}>LOOKSMAXXING</div>
      <div>TIPS THAT</div>
      <div>ACTUALLY WORK</div>
    </div>
    <div style={{position: 'absolute', zIndex: 3, top: 620, left: 90, right: 90, textAlign: 'center', fontFamily: bodyFont, fontSize: 33, fontWeight: 800, lineHeight: 1.25}}>
      (After trying them all, these aren't just trends)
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
      SAME MAN. DIFFERENT CHEEK FULLNESS.<br />SLIDE TO LEARN <span style={{display: 'inline-block', marginLeft: 22, fontSize: 46, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <BrandFooter top={1710} />
  </Paper>
);

type PackageLabel = {left: number; top: number; width: number; height: number; kind: 'padagis-carton' | 'padagis-tube' | 'ordinary-bottle' | 'ordinary-carton'};
type Tip = {title: string; body: string; image: string; labels?: PackageLabel[]};
const ProductLabels: React.FC<{labels: PackageLabel[]}> = ({labels}) => <>
  {labels.map((label, i) => {
    const ordinary = label.kind.startsWith('ordinary');
    const padagis = label.kind.startsWith('padagis');
    return <div key={i} style={{position: 'absolute', zIndex: 3, left: label.left, top: label.top, width: label.width, height: label.height, boxSizing: 'border-box', padding: '3px 4px', backgroundColor: ordinary ? '#fff' : 'rgba(255,255,255,0.88)', color: '#151515', textAlign: 'left', fontFamily: 'Arial, sans-serif', fontSize: ordinary ? 10 : 9, lineHeight: 1.08, overflow: 'hidden', border: ordinary ? '1px solid #ddd' : 'none'}}>
      {padagis ? <><div style={{fontSize: 7, marginBottom: 2, color: '#555'}}>NDC 45802-101-96</div><div style={{fontWeight: 900, fontSize: label.kind === 'padagis-carton' ? 11 : 9}}>Benzoyl Peroxide <span style={{color: '#fff', backgroundColor: '#cc2861', padding: '0 2px'}}>2.5%</span></div><div style={{fontSize: 7.5, marginTop: 2}}>Aqueous Base, Acne Treatment Gel</div>{label.kind === 'padagis-carton' && <div style={{position: 'absolute', bottom: 4, left: 4, right: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 7, color: '#245d70'}}><span>NET WT 2.1 OZ (60 g)</span><b style={{fontSize: 9}}>◢ Padagis</b></div>}</> : <><div style={{fontSize: 10, letterSpacing: 0.2}}>The <b style={{fontSize: 14}}>Ordinary.</b></div><div style={{height: 1, backgroundColor: '#777', margin: '3px 0'}}/><div style={{fontSize: 9, fontWeight: 700}}>Salicylic Acid 2%</div><div style={{fontSize: 7.2}}>Anhydrous Solution</div></>}
    </div>;
  })}
</>;
const ThreeTipsSlide: React.FC<{title: string; tips: [Tip, Tip, Tip]; cta: string}> = ({title, tips, cta}) => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 260, left: 40, right: 40, textAlign: 'center', fontFamily: displayFont, fontSize: 104, lineHeight: 1.08, letterSpacing: 0.5}}>{title}</div>
    {tips.map((tip, index) => {
      const top = [410, 820, 1220][index];
      return (
        <React.Fragment key={tip.title}>
          <div style={{position: 'absolute', left: 70, top, width: 590, fontFamily: bodyFont}}>
            <div style={{fontSize: 37, lineHeight: 1.12, fontWeight: 900}}><span>{String(index + 1).padStart(2, '0')} / </span><span style={{color: red}}>{tip.title}</span></div>
            <div style={{marginTop: 17, fontSize: 31, lineHeight: 1.3, fontWeight: 700}}>{tip.body}</div>
          </div>
          <div style={{position: 'absolute', top: top - 22, right: 10, width: 370, height: 340}}>
            <Img src={asset(tip.image)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center'}} />
            {tip.labels && <ProductLabels labels={tip.labels} />}
          </div>
        </React.Fragment>
      );
    })}
    <div style={{position: 'absolute', top: 1606, left: 180, right: 180, textAlign: 'center', backgroundColor: '#45433f', color: 'white', padding: '17px 12px', fontFamily: bodyFont, fontSize: 30, lineHeight: 1.14, fontWeight: 900, letterSpacing: 0.5}}>{cta}</div>
    <BrandFooter top={1740} />
  </Paper>
);

const JawSlide: React.FC = () => <ThreeTipsSlide title="JAW AREA" cta="SWIPE FOR YOUR EYE AREA" tips={[
  {title: 'Mastic gum', image: 'jaw-1.png', body: '20-30 min daily — genuinely resistant, loads the masseter far harder than regular gum'},
  {title: 'Hard mewing', image: 'jaw-2.png', body: "Helps forward growth through maxilla pressure. Strongest if you're still growing but worth years of consistency regardless"},
  {title: 'Chin tucks & neck curls', image: 'jaw-3.png', body: 'Tightens the muscle sling under your jaw, sharpens the jaw-neck line without touching bone at all'},
]} />;

const EyeSlide: React.FC = () => {
  const tips: Tip[] = [
    {title: 'Long distance gazing', image: 'eye-1.png', body: 'Retrains your habitual eye-area muscle tone and resting expression'},
    {title: 'Cold compress in mornings', image: 'eye-2.png', body: 'Constricts the surface vessels causing redness, works faster than most people expect'},
    {title: 'Cut alcohol & screen time', image: 'eye-3.png', body: 'Both are bigger drivers of red, tired-looking sclera than most men realize'},
    {title: 'Whitening drops', image: 'eye-4.png', body: 'Only when necessary. Overuse causes rebound redness, making your eyes worse long-term'},
  ];
  return (
    <Paper>
      <BrandHeader />
      <div style={{position: 'absolute', top: 250, left: 40, right: 40, textAlign: 'center', fontFamily: displayFont, fontSize: 104, lineHeight: 1.08}}>EYE AREA</div>
      {tips.map((tip, index) => {
        const top = [390, 710, 1030, 1350][index];
        return (
          <React.Fragment key={tip.title}>
            <div style={{position: 'absolute', left: 70, top, width: 600, fontFamily: bodyFont}}>
              <div style={{fontSize: 35, lineHeight: 1.12, fontWeight: 900}}><span>{String(index + 1).padStart(2, '0')} / </span><span style={{color: red}}>{tip.title}</span></div>
              <div style={{marginTop: 13, fontSize: 28, lineHeight: 1.25, fontWeight: 700}}>{tip.body}</div>
            </div>
            <Img src={asset(tip.image)} style={{position: 'absolute', top: top - 14, right: 20, width: 335, height: 275, objectFit: 'contain', objectPosition: 'center'}} />
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', top: 1680, left: 100, right: 100, textAlign: 'center', fontFamily: bodyFont, fontSize: 29, lineHeight: 1.15, fontWeight: 800, fontStyle: 'italic'}}>SLIDE TO FIX YOUR SKIN <span style={{fontSize: 42, fontStyle: 'normal'}}>⟶</span></div>
      <BrandFooter top={1785} />
    </Paper>
  );
};

const SkinSlide: React.FC = () => <ThreeTipsSlide title="SKIN" cta="SAVE THIS AND START TODAY" tips={[
  {title: 'Benzoyl peroxide', image: 'skin-1.png', body: 'Best for red, pustular acne. 2.5% works just as well as 10%', labels: [
    {left: 80, top: 108, width: 104, height: 72, kind: 'padagis-carton'},
    {left: 209, top: 108, width: 102, height: 62, kind: 'padagis-tube'},
  ]},
  {title: 'Salicylic acid', image: 'skin-2.png', body: 'For blackheads and clogged pores, alternated AM/PM with benzoyl peroxide, never layered together', labels: [
    {left: 68, top: 166, width: 91, height: 61, kind: 'ordinary-bottle'},
    {left: 172, top: 160, width: 102, height: 77, kind: 'ordinary-carton'},
  ]},
  {title: 'Warm water at night, cold in morning', image: 'skin-3.png', body: "Warm lifts the day's dirt and oil so skin can repair overnight, cold constricts vessels and drops puffiness instantly"},
]} />;

const EndSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 300, left: 74, right: 74, textAlign: 'center', fontFamily: displayFont, fontSize: 87, lineHeight: 1.24, letterSpacing: 0.5}}>
      <div>NONE OF THIS</div>
      <div>IS MAGIC.</div>
      <div>JUST THE STUFF</div>
      <div>THAT'S</div>
      <div style={{color: red}}>ACTUALLY BACKED UP</div>
    </div>
    <div style={{position: 'absolute', top: 1030, left: 80, right: 80, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 31, lineHeight: 1.3, fontWeight: 900}}>
      (COMMENT WHICH ONE YOUR WEAKEST IN)
    </div>
    <Img src={asset('potential-ai-icon-transparent.png')} style={{position: 'absolute', top: 1175, left: 450, width: 180, height: 168, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1345, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.23, letterSpacing: 0.6}}>
      <div style={{fontSize: 36, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 54, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 35, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
    <BrandFooter top={1785} />
  </Paper>
);

const slides = [CoverSlide, BeforeAfterSlide, JawSlide, EyeSlide, SkinSlide, EndSlide];

export const PotentialAILookMaxxingCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const Slide = slides[Math.min(slides.length - 1, Math.max(0, frame))];
  return <Slide />;
};
