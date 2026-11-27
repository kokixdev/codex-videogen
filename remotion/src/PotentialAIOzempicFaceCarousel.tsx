import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#2e7d43';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post11/${name}`);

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
    <div style={{position: 'absolute', zIndex: 2, top: 260, left: 40, right: 40, textAlign: 'center', fontFamily: displayFont, fontSize: 102, lineHeight: 1.12, letterSpacing: 0.7}}>
      <div>HOW <span style={{color: red}}>OZEMPIC</span></div>
      <div>RUINS YOUR</div>
      <div>FACE</div>
    </div>
    <div style={{position: 'absolute', zIndex: 3, top: 635, left: 100, right: 100, textAlign: 'center', fontFamily: bodyFont, fontSize: 32, fontWeight: 800, lineHeight: 1.25}}>
      (It’s not just fast weight loss)
    </div>
    <Img src={asset('cover.png')} style={{position: 'absolute', left: 0, top: 760, width: 1080, height: 1160, objectFit: 'contain', objectPosition: 'center top', maskImage: 'linear-gradient(to bottom, black 0%, black 91%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 91%, transparent 100%)'}} />
    <div style={{position: 'absolute', left: 72, top: 1510, color: '#e2ded5', fontFamily: bodyFont, fontSize: 19, fontWeight: 700, letterSpacing: 2.1}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfterSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 290, left: 28, width: 480, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 128, lineHeight: 1.05, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 290, right: 20, width: 505, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 128, lineHeight: 1.05, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', top: 430, left: 539, height: 1045, width: 3, backgroundColor: ink}} />
    <Img src={asset('before.png')} style={{position: 'absolute', left: 22, top: 470, width: 500, height: 730, objectFit: 'contain', objectPosition: 'center center', maskImage: 'linear-gradient(to bottom, black 0%, black 67%, transparent 88%)', WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 67%, transparent 88%)'}} />
    <Img src={asset('after.png')} style={{position: 'absolute', left: 558, top: 470, width: 500, height: 730, objectFit: 'contain', objectPosition: 'center center', maskImage: 'linear-gradient(to bottom, black 0%, black 67%, transparent 88%)', WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 67%, transparent 88%)'}} />
    <div style={{position: 'absolute', top: 1500, left: 80, right: 80, textAlign: 'center', fontFamily: bodyFont, fontSize: 33, fontWeight: 800, fontStyle: 'italic', color: '#494743'}}>
      SLIDE TO LEARN <span style={{display: 'inline-block', marginLeft: 22, fontSize: 46, fontStyle: 'normal', color: ink}}>⟶</span>
    </div>
    <BrandFooter top={1710} />
  </Paper>
);

const VialLabel: React.FC<{style?: React.CSSProperties}> = ({style}) => (
  <div style={{position: 'absolute', zIndex: 3, color: '#171717', fontFamily: 'Arial, sans-serif', textAlign: 'center', lineHeight: 1.05, fontSize: 12, fontWeight: 900, backgroundColor: 'rgba(255,255,255,0.9)', padding: '4px 2px', boxSizing: 'border-box', ...style}}>
    GLP-1<br />RECEPTOR<br />AGONIST
  </div>
);

const DiagramSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 235, left: 32, right: 32, textAlign: 'center', fontFamily: displayFont, fontSize: 86, lineHeight: 1.12, letterSpacing: 0.5}}>
      <div>WHAT ACTUALLY</div>
      <div><span style={{color: red}}>CAUSES</span> IT?</div>
    </div>
    <div style={{position: 'absolute', top: 540, left: 18, width: 1044, height: 330, display: 'flex', alignItems: 'center', justifyContent: 'space-around'}}>
      <Img src={asset('fat-cells.png')} style={{width: 170, height: 260, objectFit: 'contain'}} />
      <div style={{fontSize: 42, fontWeight: 900}}>→</div>
      <div style={{position: 'relative', width: 150, height: 270}}>
        <Img src={asset('vial-syringe.png')} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
        <VialLabel style={{left: 9, top: 130, width: 76, height: 57, fontSize: 10}} />
      </div>
      <div style={{fontSize: 42, fontWeight: 900}}>→</div>
      <Img src={asset('skin-cells-full.png')} style={{width: 195, height: 225, objectFit: 'contain'}} />
      <div style={{fontSize: 42, fontWeight: 900}}>→</div>
      <Img src={asset('molecules.png')} style={{width: 150, height: 190, objectFit: 'contain'}} />
      <div style={{fontSize: 42, fontWeight: 900}}>→</div>
      <Img src={asset('skin-cells-reduced.png')} style={{width: 190, height: 220, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', top: 910, left: 75, right: 75, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.26, fontWeight: 900}}>
      <div>Most people assume "Ozempic</div>
      <div>face" is from <span style={{color: red}}>losing fat too fast</span></div>
      <div>— and that does matter. But</div>
      <div>GLP-1 drugs also act directly on</div>
      <div>cells in your skin itself —</div>
      <div><span style={{color: green}}>adipose-derived stem cells and</span></div>
      <div><span style={{color: green}}>fibroblasts</span> carry GLP-1 receptors,</div>
      <div>and stimulating them reduces</div>
      <div>their ability to produce</div>
      <div>protective compounds that</div>
      <div>normally <span style={{color: red}}>defend against aging.</span></div>
    </div>
    <div style={{position: 'absolute', top: 1610, left: 75, right: 75, textAlign: 'center', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 800, fontStyle: 'italic'}}>SLIDE TO SEE HOW TO FIX IT <span style={{fontSize: 42, fontStyle: 'normal'}}>⟶</span></div>
    <BrandFooter top={1780} />
  </Paper>
);

type Damage = {title: string; body: string; image: string; highlight: 'cheek' | 'temple' | 'eyes' | 'skin'};
const DamageSlide: React.FC = () => {
  const rows: Damage[] = [
    {title: 'Deep medial cheek fat', body: 'goes first, flattening the midface', image: 'cheek-face.png', highlight: 'cheek'},
    {title: 'Temporal fat pads', body: 'shrink next, creating hollows near the hairline', image: 'temple-face.png', highlight: 'temple'},
    {title: 'Periorbital fat', body: "diminishes, exposing under-eye hollowing that wasn't there before", image: 'under-eye-face.png', highlight: 'eyes'},
    {title: 'Collagen', body: "can't keep pace with skin needing to contract this fast", image: 'collagen-face.png', highlight: 'skin'},
  ];
  return (
    <Paper>
      <BrandHeader />
      <div style={{position: 'absolute', top: 255, left: 25, right: 25, textAlign: 'center', fontFamily: displayFont, fontSize: 84, lineHeight: 1.1}}>
        THE <span style={{color: red}}>DAMAGE</span> IN ORDER
      </div>
      {rows.map((row, i) => {
        const top = [410, 700, 990, 1280][i];
        return <React.Fragment key={row.title}>
          <div style={{position: 'absolute', left: 66, top, width: 690, fontFamily: bodyFont}}>
            <div style={{fontSize: 34, lineHeight: 1.12, fontWeight: 900}}><span style={{color: red}}>{String(i + 1).padStart(2, '0')}</span> / <span style={{color: red}}>{row.title}</span></div>
            <div style={{marginTop: 10, fontSize: 28, lineHeight: 1.23, fontWeight: 700}}>{row.body}</div>
          </div>
          <div style={{position: 'absolute', top: top - 28, right: 36, width: 250, height: 250}}>
            <Img src={asset(row.image)} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
            {row.highlight === 'cheek' && <div style={{position: 'absolute', left: 105, top: 118, width: 58, height: 42, border: '2px solid rgba(210,65,50,0.9)', borderRadius: '50%'}} />}
            {row.highlight === 'temple' && <div style={{position: 'absolute', left: 82, top: 35, width: 56, height: 45, border: '2px dashed rgba(210,65,50,0.9)', borderRadius: '50%'}} />}
            {row.highlight === 'eyes' && <><div style={{position: 'absolute', left: 65, top: 77, width: 50, height: 20, border: '2px solid rgba(210,65,50,0.9)', borderRadius: '50%'}} /><div style={{position: 'absolute', right: 63, top: 77, width: 50, height: 20, border: '2px solid rgba(210,65,50,0.9)', borderRadius: '50%'}} /></>}
            {row.highlight === 'skin' && <div style={{position: 'absolute', left: 73, top: 57, width: 105, height: 42, border: '2px dashed rgba(210,65,50,0.9)', borderRadius: '45%'}} />}
          </div>
        </React.Fragment>;
      })}
      <div style={{position: 'absolute', top: 1605, left: 205, right: 205, textAlign: 'center', backgroundColor: '#45433f', color: 'white', padding: '14px 12px', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.12, fontWeight: 900, letterSpacing: 0.5}}>SAVE THIS AND START TODAY</div>
      <BrandFooter top={1755} />
    </Paper>
  );
};

const SkinProducts: React.FC = () => (
  <div style={{position: 'absolute', top: 1350, right: 22, width: 365, height: 250}}>
    <Img src={asset('retinoid-collagen.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 126, left: 86, width: 68, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: 'Arial, sans-serif', fontSize: 13, lineHeight: 1.08, fontWeight: 900, color: '#181818'}}>RETINOID<br />SERUM</div>
    <div style={{position: 'absolute', top: 172, left: 167, width: 122, height: 45, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: 'Arial, sans-serif', fontSize: 13, lineHeight: 1.08, fontWeight: 900, color: '#181818'}}>COLLAGEN<br />CREAM</div>
  </div>
);

const PreventSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 260, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 92, lineHeight: 1.08}}>
      HOW TO <span style={{color: green}}>PREVENT</span> IT
    </div>
    <div style={{position: 'absolute', left: 64, top: 420, width: 620, fontFamily: bodyFont}}>
      <div style={{fontSize: 34, lineHeight: 1.12, fontWeight: 900}}><span style={{color: red}}>01</span> / Slower dose titration</div>
      <div style={{marginTop: 10, fontSize: 27, lineHeight: 1.22, fontWeight: 700}}>Not the fastest tolerable pace</div>
    </div>
    <div style={{position: 'absolute', top: 385, right: 22, width: 350, height: 235}}>
      <Img src={asset('vial-syringe.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain'}} />
      <VialLabel style={{left: 106, top: 121, width: 87, height: 64, fontSize: 12}} />
    </div>
    <div style={{position: 'absolute', left: 64, top: 690, width: 630, fontFamily: bodyFont}}>
      <div style={{fontSize: 34, lineHeight: 1.12, fontWeight: 900}}><span style={{color: red}}>02</span> / 1.2-1.6g protein per kg<br />bodyweight</div>
      <div style={{marginTop: 10, fontSize: 27, lineHeight: 1.22, fontWeight: 700}}>Preserves the facial muscle holding skin structure up</div>
    </div>
    <Img src={asset('protein-foods.png')} style={{position: 'absolute', top: 680, right: 24, width: 360, height: 230, objectFit: 'contain'}} />
    <div style={{position: 'absolute', left: 64, top: 1000, width: 630, fontFamily: bodyFont}}>
      <div style={{fontSize: 34, lineHeight: 1.12, fontWeight: 900}}><span style={{color: red}}>03</span> / Resistance training, not<br />just cardio</div>
      <div style={{marginTop: 10, fontSize: 27, lineHeight: 1.22, fontWeight: 700}}>Also helps preserve muscle and structure</div>
    </div>
    <Img src={asset('resistance-gear.png')} style={{position: 'absolute', top: 1000, right: 18, width: 370, height: 230, objectFit: 'contain'}} />
    <div style={{position: 'absolute', left: 64, top: 1305, width: 630, fontFamily: bodyFont}}>
      <div style={{fontSize: 34, lineHeight: 1.12, fontWeight: 900}}><span style={{color: red}}>04</span> / Retinoids & collagen</div>
      <div style={{marginTop: 10, fontSize: 27, lineHeight: 1.22, fontWeight: 700}}>Supporting what collagen you've still got</div>
    </div>
    <SkinProducts />
    <div style={{position: 'absolute', top: 1620, left: 205, right: 205, textAlign: 'center', backgroundColor: '#45433f', color: 'white', padding: '14px 12px', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.12, fontWeight: 900, letterSpacing: 0.5}}>SAVE THIS AND START TODAY</div>
    <BrandFooter top={1765} />
  </Paper>
);

const EndSlide: React.FC = () => (
  <Paper>
    <BrandHeader />
    <div style={{position: 'absolute', top: 260, left: 65, right: 65, textAlign: 'center', fontFamily: displayFont, fontSize: 82, lineHeight: 1.2, letterSpacing: 0.4}}>
      <div>IF YOUR TRUSTING</div>
      <div>IN WEIGHT LOSS</div>
      <div>DRUGS, MAKE SURE</div>
      <div>YOUR LOOKING</div>
      <div>AFTER YOUR BODY</div>
      <div>FIRST</div>
    </div>
    <div style={{position: 'absolute', top: 1010, left: 80, right: 80, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 30, lineHeight: 1.28, fontWeight: 900}}>
      (SEND THIS TO SOMEONE WHO IS<br />USING OZEMPIC)
    </div>
    <Img src={asset('potential-ai-icon-transparent.png')} style={{position: 'absolute', top: 1200, left: 450, width: 180, height: 168, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1375, left: 70, right: 70, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.23, letterSpacing: 0.6}}>
      <div style={{fontSize: 38, fontWeight: 900}}>DOWNLOAD</div>
      <div style={{fontSize: 56, fontWeight: 900, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 36, fontWeight: 800}}>FROM THE APP STORE</div>
    </div>
    <BrandFooter top={1785} />
  </Paper>
);

const slides = [CoverSlide, BeforeAfterSlide, DiagramSlide, DamageSlide, PreventSlide, EndSlide];

export const PotentialAIOzempicFaceCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const Slide = slides[Math.min(slides.length - 1, Math.max(0, frame))];
  return <Slide />;
};
