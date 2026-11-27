import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post71/${name}`);
const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
  <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />{children}
</AbsoluteFill>;
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 1837, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>;
const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.05}) => <div style={{position: 'absolute', zIndex: 5, top, left: 25, right: 25, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.4}}>{children}</div>;
const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 4, top: 1140, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} /></div>
  <div style={{position: 'absolute', zIndex: 5, top: 1395, left: 25, right: 25, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.05}}><div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div><div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div><div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div></div>
</>;

const Cover: React.FC = () => <Paper><Header/>
  <Headline top={228} size={111} lineHeight={1.12}><div>THE DIET</div><div>THAT MADE</div><div style={{color: red}}>HAALAND</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 665, left: 55, right: 55, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, fontWeight: 900}}>(The reason he is unstoppable)</div>
  <Img src={asset('cover-man-bw.png')} style={{position: 'absolute', zIndex: 2, top: 790, left: 0, width: 1080, height: 1180, objectFit: 'contain'}} />
  <Img src={asset('melona-raw-honey.png')} style={{position: 'absolute', zIndex: 3, top: 1015, left: 225, width: 150, height: 252, objectFit: 'contain', filter: 'grayscale(1)'}} />
  <Img src={asset('fen-farm-raw-milk.png')} style={{position: 'absolute', zIndex: 3, top: 945, left: 695, width: 190, height: 340, objectFit: 'contain', filter: 'grayscale(1)'}} />
  <Footer/>
</Paper>;

const DietList: React.FC = () => <Paper><Header/>
  <Headline top={220} size={108} lineHeight={1.08}><div>WHAT HIS <span style={{color: red}}>DIET</span></div><div>LOOKS LIKE</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 495, left: 60, right: 60, textAlign: 'center', fontFamily: bodyFont, fontSize: 42, fontWeight: 900, lineHeight: 1.2}}>Raw milk. Grass fed red meat.<br/>Raw honey. Organic fruit.<br/>Pasture raised eggs. Organic vegetables.<br/>No seed oils. No ultra processed food.<br/>No refined sugar.</div>
  <div style={{position: 'absolute', zIndex: 5, top: 930, left: 60, right: 60, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, fontWeight: 950, lineHeight: 1.22}}>IT’S HOW HUMANS ATE FOR<br/>THOUSANDS OF YEARS BEFORE<br/>THE <span style={{color: red}}>FOOD INDUSTRY</span> EXISTED.</div>
  <Img src={asset('melona-raw-honey.png')} style={{position: 'absolute', zIndex: 3, top: 1340, left: 25, width: 265, height: 420, objectFit: 'contain'}} />
  <Img src={asset('steak-man.png')} style={{position: 'absolute', zIndex: 2, top: 1265, left: 250, width: 575, height: 560, objectFit: 'contain'}} />
  <Img src={asset('fen-farm-raw-milk.png')} style={{position: 'absolute', zIndex: 3, top: 1335, left: 838, width: 205, height: 430, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const Table: React.FC = () => {
  const rows = [
    ['Vitamin A', '35% Reduction', '100% Active'],
    ['Vitamin C', '25–77% Reduction', '100% Active'],
    ['Vitamin E', '14% Reduction', '100% Active'],
    ['Iron', '66% Reduction', '100% Active'],
    ['Zinc', '70% Reduction', '100% Active'],
    ['B-Complex Vitamins', '38% Reduction', '100% Active'],
    ['Calcium', '21% Reduction', '100% Active'],
    ['Enzymes', '100% Destroyed', '100% Active'],
    ['Immunoglobulins', 'Damaged', '100% Active'],
  ];
  return <div style={{position: 'absolute', zIndex: 4, top: 1260, left: 350, width: 680, border: '2px solid #aaa9a5', background: 'rgba(255,255,255,.88)', fontFamily: bodyFont, color: '#323232'}}>
    <div style={{display: 'grid', gridTemplateColumns: '1.35fr 1fr 1fr', minHeight: 62, background: '#fffdf9', borderBottom: '2px solid #aaa9a5', fontSize: 23, fontWeight: 950, textAlign: 'center', alignItems: 'center'}}><div>Nutrient and<br/>Immune Factors</div><div>Pasteurized<br/>Milk</div><div>Raw Milk</div></div>
    {rows.map((row, index) => <div key={row[0]} style={{display: 'grid', gridTemplateColumns: '1.35fr 1fr 1fr', minHeight: row[0] === 'B-Complex Vitamins' ? 47 : 40, borderBottom: index === rows.length - 1 ? 'none' : '1px solid #b7b7b4', background: index % 2 ? '#f1f2f2' : '#fff', fontSize: 21, fontWeight: 800, textAlign: 'center', alignItems: 'center'}}><div>{row[0]}</div><div>{row[1]}</div><div>{row[2]}</div></div>)}
  </div>;
};
const RawMilk: React.FC = () => <Paper><Header/>
  <Headline top={225} size={121} lineHeight={1.12}><div>WHY</div><div style={{color: red}}>RAW MILK?</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 530, left: 55, right: 55, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.17, fontWeight: 900}}>Pasteurisation kills the bacteria. But it also destroys enzymes, reduces bioavailable nutrients, and damages whey proteins.</div>
  <div style={{position: 'absolute', zIndex: 5, top: 770, left: 60, right: 60, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.18, fontWeight: 900}}><span style={{color: red}}>Raw milk</span> contains lactase which helps digest lactose naturally. It retains fat soluble vitamins A, D and K2 in their active form. K2 alone directs calcium into bone and teeth rather than arteries.</div>
  <Img src={asset('fen-farm-raw-milk.png')} style={{position: 'absolute', zIndex: 3, top: 1260, left: 35, width: 270, height: 520, objectFit: 'contain'}} />
  <Table/><Footer/>
</Paper>;

const OrganicHoney: React.FC = () => <Paper><Header/>
  <Headline top={235} size={99} lineHeight={1.16}><div><span style={{color: red}}>ORGANIC</span> FRUIT</div><div>&amp; <span style={{color: red}}>RAW</span> HONEY</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 540, left: 85, right: 85, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 900}}>Raw honey contains enzymes, antioxidants and antimicrobial compounds destroyed by heating. It raises energy without the insulin spike of refined sugar.</div>
  <Img src={asset('organic-fruit.png')} style={{position: 'absolute', zIndex: 3, top: 800, left: 5, width: 270, height: 330, objectFit: 'contain'}} />
  <Img src={asset('melona-raw-honey.png')} style={{position: 'absolute', zIndex: 3, top: 810, left: 835, width: 220, height: 390, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 790, left: 275, width: 540, height: 390, display: 'flex', alignItems: 'center', textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.18, fontWeight: 900}}><div>Fructose from whole fruit is metabolised differently to refined sugar — the fibre slows absorption and feeds gut bacteria simultaneously.</div></div>
  <div style={{position: 'absolute', zIndex: 5, top: 1320, left: 55, right: 55, textAlign: 'center', fontFamily: bodyFont, fontSize: 44, lineHeight: 1.22, fontWeight: 950}}>THIS IS WHAT <span style={{color: red}}>REAL ENERGY</span><br/>FEELS LIKE BEFORE<br/>CAFFEINE REPLACED IT.</div>
  <Footer/>
</Paper>;

const NoProcessed: React.FC = () => <Paper><Header/>
  <Headline top={230} size={105} lineHeight={1.12}><div>NO <span style={{color: red}}>PROCESSED</span></div><div><span style={{color: red}}>FOOD</span>?</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 530, left: 65, right: 65, textAlign: 'center', fontFamily: bodyFont, fontSize: 41, lineHeight: 1.18, fontWeight: 900}}>Ultra processed food is engineered to override your satiety signals.</div>
  <div style={{position: 'absolute', zIndex: 5, top: 765, left: 65, right: 65, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 900}}>Seed oils flood your cells with omega-6 which drives chronic inflammation. Refined sugar spikes insulin repeatedly until sensitivity drops.</div>
  <div style={{position: 'absolute', zIndex: 5, top: 1125, left: 65, right: 65, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 900}}>Artificial additives disrupt gut bacteria which controls everything from immunity to mood.</div>
  <Img src={asset('processed-food-collage.png')} style={{position: 'absolute', zIndex: 3, top: 1485, left: 20, width: 1040, height: 325, objectFit: 'contain'}} />
  <Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <Headline top={380} size={91} lineHeight={1.25}><div>YOUR BODY CANNOT</div><div>OPTIMISE</div><div>ON FOOD IT WASN’T</div><div>DESIGNED TO PROCESS</div></Headline>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAIFoodDietCarousel71: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>, <DietList key="2"/>, <RawMilk key="3"/>, <OrganicHoney key="4"/>, <NoProcessed key="5"/>, <Closing key="6"/>];
  return slides[Math.min(frame, slides.length - 1)];
};
