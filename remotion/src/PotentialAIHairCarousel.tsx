import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c8202b';
const green = '#25874a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.14)'}} />
    {children}
  </AbsoluteFill>
);
const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 6, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 850, letterSpacing: 1.6}}>
    <span style={{width: 220}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC<{top?: number}> = ({top = 1810}) => (
  <div style={{position: 'absolute', zIndex: 6, top, left: 0, right: 0, color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 2.2, textAlign: 'center'}}>POTENTIAL AI</div>
);

const Crop: React.FC<{name: string; imageWidth: number; imageHeight: number; left: number; top: number; width: number; height: number; x: number; y: number; cropWidth: number; cropHeight: number}> = ({name, imageWidth, imageHeight, left, top, width, height, x, y, cropWidth, cropHeight}) => {
  const scale = Math.min(width / cropWidth, height / cropHeight);
  const cropDisplayWidth = cropWidth * scale;
  const cropDisplayHeight = cropHeight * scale;
  return (
    <div style={{position: 'absolute', left, top, width, height}}>
      <div style={{position: 'absolute', left: (width - cropDisplayWidth) / 2, top: (height - cropDisplayHeight) / 2, width: cropDisplayWidth, height: cropDisplayHeight, overflow: 'hidden'}}>
        <Img src={asset(name)} style={{position: 'absolute', width: imageWidth * scale, height: imageHeight * scale, maxWidth: 'none', left: -x * scale, top: -y * scale}} />
      </div>
    </div>
  );
};

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 315, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 126, lineHeight: 1.18}}>
      <div>HOW TO ACHIEVE</div><div style={{color: red}}>HEALTHY HAIR</div>
    </div>
    <div style={{position: 'absolute', top: 650, left: 52, right: 52, textAlign: 'center', fontFamily: bodyFont, fontSize: 47, lineHeight: 1.18, fontWeight: 950}}>(most men are damaging it)</div>
    <div style={{position: 'absolute', zIndex: 3, top: 812, left: 66, color: '#aaa69f', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 1.2}}>POTENTIAL AI</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 815, left: -4, width: 1088, height: 1360, objectFit: 'contain', objectPosition: 'center top'}} />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 340, left: 18, width: 510, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 132, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 340, right: 18, width: 510, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 132, lineHeight: 1}}>AFTER</div>
    <Img src={asset('before-after.png')} style={{position: 'absolute', top: 595, left: 42, width: 996, height: 498, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 374, left: 538, height: 790, width: 4, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1360, left: 78, right: 78, textAlign: 'center', fontFamily: bodyFont, fontSize: 54, lineHeight: 1.18, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO LEARN <span style={{fontSize: 78, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1805} />
  </Paper>
);

const ItemTitle: React.FC<{top: number; number: string; children: React.ReactNode}> = ({top, number, children}) => (
  <div style={{position: 'absolute', top, left: 48, right: 20, fontFamily: bodyFont, fontSize: 50, lineHeight: 1.08, fontWeight: 950}}><span>{number} / </span><span style={{color: red}}>{children}</span></div>
);
const Problem: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 244, left: 20, right: 20, textAlign: 'center', fontFamily: displayFont, fontSize: 132, lineHeight: 1.05}}>THE <span style={{color: red}}>PROBLEM</span></div>
    <ItemTitle top={500} number="01">Daily Shampooing</ItemTitle>
    <div style={{position: 'absolute', top: 574, left: 112, width: 540, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.14, fontWeight: 850}}>Strips natural oils</div>
    <Crop name="problem-products.png" imageWidth={1536} imageHeight={1024} left={736} top={446} width={316} height={262} x={210} y={0} cropWidth={560} cropHeight={1024} />

    <ItemTitle top={738} number="02">Sulfate heavy products</ItemTitle>
    <div style={{position: 'absolute', top: 812, left: 112, width: 540, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.14, fontWeight: 850}}>Damage hair follicles</div>
    <Crop name="problem-products.png" imageWidth={1536} imageHeight={1024} left={736} top={708} width={316} height={262} x={760} y={175} cropWidth={620} cropHeight={820} />

    <ItemTitle top={994} number="03">Poor diets</ItemTitle>
    <div style={{position: 'absolute', top: 1066, left: 112, width: 535, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.14, fontWeight: 850}}>Low protein, iron, zinc and<br />biotin diets starve the<br />follicles</div>
    <Crop name="food-pair.png" imageWidth={1840} imageHeight={855} left={706} top={986} width={352} height={256} x={0} y={0} cropWidth={960} cropHeight={855} />

    <ItemTitle top={1260} number="04">Too much or too little sun</ItemTitle>
    <div style={{position: 'absolute', top: 1336, left: 112, width: 555, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.14, fontWeight: 850}}>Too much breaks down keratin.<br />Not enough hinders growth</div>
    <Crop name="hair-trio.png" imageWidth={2188} imageHeight={718} left={730} top={1254} width={326} height={286} x={700} y={0} cropWidth={670} cropHeight={718} />

    <div style={{position: 'absolute', top: 1652, left: 48, right: 48, textAlign: 'center', fontFamily: bodyFont, fontSize: 47, lineHeight: 1.12, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO SEE<br />HOW TO FIX IT <span style={{fontSize: 62, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1836} />
  </Paper>
);

const Fix: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 226, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 134, lineHeight: 1.08}}>THE <span style={{color: red}}>FIX</span></div>

    <div style={{position: 'absolute', top: 432, left: 38, width: 650, fontFamily: bodyFont, fontSize: 54, lineHeight: 1.08, fontWeight: 950}}>01 / <span style={{color: red}}>Cut out shampoo</span></div>
    <div style={{position: 'absolute', top: 500, left: 72, width: 590, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.14, fontWeight: 850}}>Ease into transition through<br />co washing</div>
    <Img src={asset('asam-cowash.png')} style={{position: 'absolute', top: 430, right: 20, width: 308, height: 260, objectFit: 'contain'}} />

    <div style={{position: 'absolute', top: 692, left: 38, width: 650, fontFamily: bodyFont, fontSize: 54, lineHeight: 1.08, fontWeight: 950}}>02 / <span style={{color: red}}>Wash 1-3x max</span></div>
    <div style={{position: 'absolute', top: 760, left: 72, width: 600, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.14, fontWeight: 850}}>If you can’t cut it out, reduce<br />the frequency - depending<br />on hair type</div>
    <Crop name="hair-trio.png" imageWidth={2188} imageHeight={718} left={732} top={690} width={328} height={250} x={0} y={0} cropWidth={680} cropHeight={718} />

    <div style={{position: 'absolute', top: 1000, left: 38, width: 650, fontFamily: bodyFont, fontSize: 54, lineHeight: 1.08, fontWeight: 950}}>03 / <span style={{color: red}}>Optimise your diet</span></div>
    <div style={{position: 'absolute', top: 1068, left: 72, width: 600, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.14, fontWeight: 850}}>Fuel your hair with protein,<br />iron, zinc, &amp; biotin</div>
    <Crop name="food-pair.png" imageWidth={1840} imageHeight={855} left={724} top={980} width={336} height={260} x={950} y={0} cropWidth={890} cropHeight={855} />

    <div style={{position: 'absolute', top: 1290, left: 38, width: 680, fontFamily: bodyFont, fontSize: 54, lineHeight: 1.08, fontWeight: 950}}>04 / <span style={{color: red}}>Right amount of sun</span></div>
    <div style={{position: 'absolute', top: 1358, left: 72, width: 600, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.14, fontWeight: 850}}>Enough to trigger vitamin d<br />levels, but not too much to<br />damage keratin</div>
    <Crop name="hair-trio.png" imageWidth={2188} imageHeight={718} left={732} top={1280} width={328} height={284} x={1530} y={0} cropWidth={658} cropHeight={718} />

    <div style={{position: 'absolute', top: 1638, left: 150, right: 150, padding: '18px 14px', backgroundColor: '#3f3f3f', color: '#fff', textAlign: 'center', fontFamily: bodyFont, fontSize: 48, lineHeight: 1.1, fontWeight: 950, textDecoration: 'underline'}}>SAVE THIS BEFORE YOUR<br />NEXT SHAMPOO DAY</div>
    <Footer top={1848} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 440, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 112, lineHeight: 1.2}}>
      <div>YOUR HAIR IS</div><div>NATURALLY HEALTHY</div><div style={{marginTop: 92}}>YOUR ROUTINE IS</div><div>DAMAGING IT</div>
    </div>
    <div style={{position: 'absolute', top: 1195, left: 68, right: 68, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 48, lineHeight: 1.24, fontWeight: 950}}>(SEND THIS TO SOMEONE WHO<br />STILL SHAMPOOS EVERY DAY)</div>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1450, left: 451, width: 178, height: 178, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1640, left: 30, right: 30, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 42, fontWeight: 950}}>DOWNLOAD</div><div style={{fontSize: 68, fontWeight: 950, color: red}}>POTENTIAL AI</div><div style={{fontSize: 40, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
    <Footer top={1886} />
  </Paper>
);

export const PotentialAIHairCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Problem key="3" />, <Fix key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};
