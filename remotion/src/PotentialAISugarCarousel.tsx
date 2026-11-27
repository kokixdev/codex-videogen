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

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 268, left: 32, right: 32, textAlign: 'center', fontFamily: displayFont, fontSize: 119, lineHeight: 1.22}}>
      <div>HOW <span style={{color: red}}>SUGAR</span></div><div>CHANGES YOUR</div><div>FACE</div>
    </div>
    <div style={{position: 'absolute', top: 684, left: 72, right: 72, textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.2, fontWeight: 950}}>(And why no skincare is fixing it)</div>
    <Img src={asset('cover-person.png')} style={{position: 'absolute', top: 812, left: 0, width: 1080, height: 1440, objectFit: 'contain', objectPosition: 'center top'}} />
    <div style={{position: 'absolute', zIndex: 3, top: 1718, left: 68, color: '#b5b0a7', fontFamily: bodyFont, fontSize: 24, fontWeight: 850, letterSpacing: 1.5}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 344, left: 18, width: 510, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 132, lineHeight: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 344, right: 18, width: 510, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 132, lineHeight: 1}}>AFTER</div>
    <Img src={asset('before-after.png')} style={{position: 'absolute', top: 595, left: 42, width: 996, height: 498, objectFit: 'contain'}} />
    <div style={{position: 'absolute', zIndex: 2, top: 374, left: 538, height: 792, width: 4, backgroundColor: ink}} />
    <div style={{position: 'absolute', top: 1360, left: 78, right: 78, textAlign: 'center', fontFamily: bodyFont, fontSize: 54, lineHeight: 1.18, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO LEARN <span style={{fontSize: 78, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1805} />
  </Paper>
);

const InsulinChart: React.FC = () => (
  <svg viewBox="0 0 500 300" style={{position: 'absolute', top: 948, right: 28, width: 478, height: 286}}>
    <rect x="0" y="0" width="500" height="300" fill="rgba(255,255,255,0.65)" />
    {Array.from({length: 11}, (_, i) => <line key={'v' + i} x1={64 + i * 42} y1="35" x2={64 + i * 42} y2="252" stroke="#c7c7c7" strokeWidth="1" />)}
    {Array.from({length: 6}, (_, i) => <line key={'h' + i} x1="64" y1={35 + i * 43} x2="490" y2={35 + i * 43} stroke="#c7c7c7" strokeWidth="1" />)}
    <line x1="64" y1="35" x2="64" y2="252" stroke="#242424" strokeWidth="2" />
    <line x1="64" y1="252" x2="490" y2="252" stroke="#242424" strokeWidth="2" />
    <path d="M64 220 C95 190 108 56 149 57 C199 58 190 235 250 225 C301 216 310 72 358 91 C395 106 406 183 490 140" fill="none" stroke="#a31d35" strokeWidth="8" />
    <path d="M64 220 C145 178 185 150 250 132 C325 116 401 121 490 152" fill="none" stroke="#3c8546" strokeWidth="7" />
    <text x="77" y="28" fontFamily="Arial" fontSize="19" fontWeight="700" fill="#222">INSULIN</text>
    <text x="182" y="57" fontFamily="Arial" fontSize="17" fontWeight="700" fill="#272727">BLOOD SUGAR</text>
    <text x="184" y="76" fontFamily="Arial" fontSize="17" fontWeight="700" fill="#272727">ROLLERCOASTER</text>
    <text x="320" y="199" fontFamily="Arial" fontSize="17" fontWeight="700" fill="#272727">NORMAL</text>
    <text x="320" y="218" fontFamily="Arial" fontSize="17" fontWeight="700" fill="#272727">BLOOD SUGAR</text>
    <text transform="translate(24 199) rotate(-90)" fontFamily="Arial" fontSize="16" fontWeight="700" fill="#222">BLOOD SUGAR LEVEL</text>
    <text x="237" y="283" fontFamily="Arial" fontSize="19" fontWeight="700" fill="#222">TIME</text>
  </svg>
);

const EffectTitle: React.FC<{top: number; number: string; children: React.ReactNode}> = ({top, number, children}) => (
  <div style={{position: 'absolute', top, left: 48, fontFamily: bodyFont, fontSize: 54, lineHeight: 1.08, fontWeight: 950}}><span>{number} / </span><span style={{color: red}}>{children}</span></div>
);

const Effects: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 245, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 106, lineHeight: 1.12}}>
      <div>THE 3 HIDDEN</div><div>EFFECTS OF <span style={{color: red}}>SUGAR</span></div>
    </div>
    <EffectTitle top={500} number="01">Glycation</EffectTitle>
    <div style={{position: 'absolute', top: 570, left: 105, width: 458, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.16, fontWeight: 850}}>Excess sugar attaches<br />to collagen, snapping<br />its elasticity - causing<br />sagging and fine lines</div>
    <Img src={asset('skin-cross-section.png')} style={{position: 'absolute', top: 593, right: 12, width: 505, height: 278, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 556, right: 86, color: '#1b2438', fontFamily: bodyFont, fontSize: 26, lineHeight: 1, fontWeight: 950}}>TOXIC SUGAR&nbsp; ⟶</div>

    <EffectTitle top={886} number="02">Insulin spikes</EffectTitle>
    <div style={{position: 'absolute', top: 956, left: 105, width: 458, fontFamily: bodyFont, fontSize: 38, lineHeight: 1.15, fontWeight: 850}}>Triggers oil production<br />and therefore acne.<br />IGF1 spikes are also<br />good though if done<br />properly</div>
    <InsulinChart />

    <EffectTitle top={1282} number="03">Water retention</EffectTitle>
    <div style={{position: 'absolute', top: 1352, left: 105, width: 480, fontFamily: bodyFont, fontSize: 39, lineHeight: 1.16, fontWeight: 850}}>High insulin causes<br />kidneys to hold salt,<br />causing puffiness</div>
    <Img src={asset('puffy-face.png')} style={{position: 'absolute', top: 1280, right: 72, width: 340, height: 385, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1698, left: 36, right: 36, textAlign: 'center', fontFamily: bodyFont, fontSize: 47, lineHeight: 1.1, fontWeight: 950, fontStyle: 'italic'}}>SLIDE TO SEE HOW TO FIX IT <span style={{fontSize: 62, fontStyle: 'normal'}}>⟶</span></div>
    <Footer top={1840} />
  </Paper>
);

const ProductCrop: React.FC<{left: number; top: number; width: number; height: number; x: number; y: number; cropWidth: number; cropHeight: number}> = ({left, top, width, height, x, y, cropWidth, cropHeight}) => {
  const scale = Math.min(width / cropWidth, height / cropHeight);
  const imageWidth = 1774 * scale;
  const imageHeight = 887 * scale;
  const cropDisplayWidth = cropWidth * scale;
  const cropDisplayHeight = cropHeight * scale;
  return (
    <div style={{position: 'absolute', left, top, width, height}}>
      <div style={{position: 'absolute', left: (width - cropDisplayWidth) / 2, top: (height - cropDisplayHeight) / 2, width: cropDisplayWidth, height: cropDisplayHeight, overflow: 'hidden'}}>
        <Img src={asset('product-cutouts.png')} style={{position: 'absolute', width: imageWidth, height: imageHeight, maxWidth: 'none', left: -x * scale, top: -y * scale}} />
      </div>
    </div>
  );
};

const ReversalSteps: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 242, left: 18, right: 18, textAlign: 'center', fontFamily: displayFont, fontSize: 116, lineHeight: 1.1}}><div>HOW TO REVERSE</div><div>IT IN <span style={{color: red}}>14 DAYS</span></div></div>

    <div style={{position: 'absolute', top: 544, left: 45, width: 610, fontFamily: bodyFont, fontSize: 55, lineHeight: 1.08, fontWeight: 950}}>01 / <span style={{color: red}}>Cut out liquid<br />sugars first</span></div>
    <div style={{position: 'absolute', top: 675, left: 72, width: 550, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.15, fontWeight: 850}}>Soda, juice, sweetened<br />coffee - halts instant<br />blood sugar spike</div>
    <ProductCrop left={648} top={540} width={408} height={320} x={38} y={100} cropWidth={610} cropHeight={640} />

    <div style={{position: 'absolute', top: 936, left: 45, width: 610, fontFamily: bodyFont, fontSize: 55, lineHeight: 1.08, fontWeight: 950}}>02 / <span style={{color: red}}>Eat in order</span></div>
    <div style={{position: 'absolute', top: 1010, left: 72, width: 550, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.15, fontWeight: 850}}>Protein before carbs<br />to blunt the insulin<br />surge</div>
    <ProductCrop left={640} top={968} width={416} height={300} x={660} y={290} cropWidth={820} cropHeight={400} />

    <div style={{position: 'absolute', top: 1323, left: 45, width: 610, fontFamily: bodyFont, fontSize: 55, lineHeight: 1.08, fontWeight: 950}}>03 / <span style={{color: red}}>More water</span></div>
    <div style={{position: 'absolute', top: 1395, left: 72, width: 550, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.15, fontWeight: 850}}>3L water daily to drop<br />the sodium swelling</div>
    <ProductCrop left={727} top={1325} width={250} height={265} x={1520} y={145} cropWidth={245} cropHeight={600} />

    <div style={{position: 'absolute', top: 1690, left: 158, right: 158, padding: '18px 14px', backgroundColor: '#3f3f3f', color: '#fff', textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.1, fontWeight: 950, textDecoration: 'underline'}}>SAVE THIS TO START THE<br />14 DAY RESET</div>
    <Footer top={1850} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 292, left: 28, right: 28, textAlign: 'center', fontFamily: displayFont, fontSize: 106, lineHeight: 1.21}}>
      <div>SUGAR IS NOT THE</div><div>ENEMY</div><div>ITS THE AMOUNT AND</div><div>THE TYPE THAT</div><div>MATTERS</div>
    </div>
    <div style={{position: 'absolute', top: 1075, left: 68, right: 68, textAlign: 'center', color: red, fontFamily: bodyFont, fontSize: 48, lineHeight: 1.25, fontWeight: 950}}>(SEND THIS TO SOMEONE WHO<br />EATS TOO MUCH SUGAR)</div>
    <Img src={asset('potential-ai-icon.png')} style={{position: 'absolute', top: 1330, left: 451, width: 178, height: 178, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1536, left: 30, right: 30, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.08}}>
      <div style={{fontSize: 49, fontWeight: 950}}>DOWNLOAD</div><div style={{fontSize: 80, fontWeight: 950, color: red}}>POTENTIAL AI</div><div style={{fontSize: 46, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
    <Footer top={1855} />
  </Paper>
);

export const PotentialAISugarCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <Effects key="3" />, <ReversalSteps key="4" />, <Closing key="5" />];
  return slides[Math.min(frame, slides.length - 1)];
};
