import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post115/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,.08)'}} />
    {children}
  </AbsoluteFill>
);
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 88, left: 62, right: 62, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.06, fontWeight: 900, letterSpacing: 1.5}}><span>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1823, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 20, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>;
const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header />{children}<Footer /></Paper>;
const Title: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; children: React.ReactNode}> = ({top, left = 70, width = 940, size = 78, align = 'left', line = 1.04, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color: ink, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.1}}>{children}</div>;
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; color?: string; weight?: number; children: React.ReactNode}> = ({top, left = 72, width = 900, size = 40, align = 'left', line = 1.08, color = ink, weight = 900, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: weight, letterSpacing: 0.45}}>{children}</div>;
const Art: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 7}) => <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />;
const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 9, top: 1650, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, color: '#55524e', fontFamily: serif, fontSize: 35, fontStyle: 'italic', fontWeight: 900}}><span>SLIDE TO LEARN</span><svg width="150" height="34" viewBox="0 0 150 34" aria-hidden="true"><path d="M2 17 H132 M114 3 L132 17 L114 31" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg></div>;

const Cover: React.FC = () => <Brand>
  <Title top={238} left={35} width={1010} size={72} align="center" line={1.04}>ARE YOU<br /><span style={{color: red}}>WASHING YOUR</span><br /><span style={{color: red}}>HAIR</span> TOO MUCH</Title>
  <Art name="pantene-smooth-sleek.png" top={760} left={58} width={126} height={390} />
  <Art name="model-hook-bw.png" top={555} left={194} width={692} height={635} />
  <Art name="head-shoulders-classic.png" top={748} left={900} width={128} height={398} />
  <div style={{position: 'absolute', zIndex: 6, top: 1272, left: 165, width: 750, height: 4, backgroundColor: ink}} /><div style={{position: 'absolute', zIndex: 6, top: 1261, left: 528, width: 24, height: 24, borderRadius: 20, backgroundColor: ink}} />
  <Copy top={1325} left={90} width={900} size={46} align="center" line={1.12}><i>AND RUINING IT<br />WITHOUT REALISING!</i></Copy>
  <Swipe />
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={270} width={720} size={73}>QUICK INSIGHT</Title><div style={{position: 'absolute', zIndex: 7, top: 370, left: 72, width: 680, height: 4, backgroundColor: ink}} />
  <Art name="quick-insight-icon.png" top={190} left={830} width={205} height={240} />
  <Copy top={490} width={650} size={38} line={1.08}>SHAMPOO ISN’T BAD<br />LIKE MANY PEOPLE<br />SUGGEST<br /><br />BUT MOST PEOPLE DO<br />USE IT TOO OFTEN<br /><br />YOUR SCALP ISN’T<br />MEANT<br /><br />TO BE CONSTANTLY<br />STRIPPED<br /><br />IT REGULATES ITSELF<br /><br />IF YOU LET IT</Copy>
  <Art name="ogx-argan-shampoo.png" top={590} left={790} width={190} height={390} />
  <Art name="pantene-classic-care.png" top={1085} left={800} width={162} height={430} />
  <Swipe />
</Brand>;

const WhatShampooDoes: React.FC = () => <Brand>
  <Title top={270} width={940} size={80}>WHAT SHAMPOO<br />DOES</Title>
  <Copy top={890} width={940} size={39} line={1.08}>SHAMPOO REMOVES:<br /><br />OIL<br />SWEAT<br />BUILDUP<br /><br />THAT’S USEFUL<br /><br />BUT IT DOESN’T JUST REMOVE<br />“DIRT”<br /><br />IT REMOVES YOUR NATURAL OILS<br /><br />THAT PROTECT YOUR HAIR</Copy>
  <div style={{position: 'absolute', zIndex: 6, top: 488, left: 628, width: 400, height: 385, borderRadius: 12, background: 'rgba(225,239,245,.44)'}} />
  <Art name="scalp-compare.png" top={505} left={612} width={428} height={355} />
  <Copy top={470} left={635} width={390} size={24} align="center" line={1.08}>99% SCALP OIL &amp; BUILDUP<br />REMOVAL IN ONE WASH</Copy>
  <Copy top={847} left={610} width={430} size={20} align="center" line={1.08}>BUILDUP  •  CLOGGED PORE  •  HEALTHY SCALP</Copy>
  <Swipe />
</Brand>;

const ThePartPeopleMiss: React.FC = () => <Brand>
  <Title top={270} width={900} size={77}>THE PART PEOPLE<br />MISS</Title>
  <Copy top={555} width={505} size={39} line={1.08}>YOUR SCALP<br />PRODUCES OIL<br /><br />TO KEEP HAIR:<br /><br />HYDRATED<br />PROTECTED<br />HEALTHY<br /><br />IF YOU STRIP IT DAILY<br /><br />YOUR BODY REACTS<br /><br />BY PRODUCING MORE OIL</Copy>
  <div style={{position: 'absolute', zIndex: 6, top: 566, left: 600, width: 435, height: 645, borderRadius: 12, background: 'rgba(255,250,244,.52)'}} />
  <Art name="follicle.png" top={575} left={605} width={425} height={630} />
  <Copy top={548} left={624} width={390} size={23} align="center" line={1.05}>Sebaceous Glands</Copy>
  <Copy top={688} left={605} width={138} size={18} align="center" line={1.05}>Hair shaft</Copy>
  <Copy top={710} left={860} width={160} size={18} align="center" line={1.05}>Hair follicle</Copy>
  <Copy top={795} left={600} width={125} size={18} align="center">Epidermis</Copy>
  <Copy top={950} left={600} width={125} size={18} align="center">Dermis</Copy>
  <Copy top={1080} left={595} width={135} size={17} align="center">Hypodermis</Copy>
  <Copy top={865} left={855} width={165} size={18} align="center" line={1.05}>Erector muscle</Copy>
  <Copy top={987} left={855} width={165} size={18} align="center">Sebum</Copy>
  <Copy top={1105} left={810} width={205} size={18} align="center" line={1.05}>Sebaceous gland</Copy>
  <Swipe />
</Brand>;

const Cycle: React.FC = () => <Brand>
  <Title top={285} width={960} size={77}>YOUR STUCK IN<br />A CYCLE</Title>
  <Copy top={565} width={620} size={36} line={1.08}>SO YOU GET STUCK IN A<br />LOOP:<br /><br />WASH → DRY SCALP<br />SCALP OVERPRODUCES OIL<br />HAIR FEELS GREASY FASTER<br />YOU WASH AGAIN<br /><br />IT LOOKS LIKE YOU<br />“NEED” SHAMPOO<br /><br />BUT YOU TRAINED IT<br />THAT WAY</Copy>
  <Copy top={520} left={752} width={275} size={23} align="center">OILY SCALP</Copy><Art name="scalp-state-1.png" top={550} left={760} width={250} height={240} />
  <Copy top={835} left={746} width={285} size={23} align="center">BALANCED SCALP</Copy><Art name="scalp-state-2.png" top={865} left={760} width={250} height={230} />
  <Copy top={1150} left={752} width={275} size={23} align="center">DRY SCALP</Copy><Art name="scalp-state-3.png" top={1180} left={760} width={250} height={240} />
  <Swipe />
</Brand>;

const HairOverTime: React.FC = () => <Brand>
  <Title top={285} width={590} size={74}>WHAT<br />HAPPENS TO<br />YOUR HAIR</Title>
  <div style={{position: 'absolute', zIndex: 6, top: 257, left: 632, width: 400, height: 300, borderRadius: 12, overflow: 'hidden', background: '#e6e0d8'}}><Art name="hair-before-after.png" top={0} left={0} width={400} height={300} fit="cover" /></div>
  <Copy top={620} width={940} size={42} line={1.08}>OVER TIME<br /><br />HAIR CAN BECOME:<br /><br />DRIER<br />FLATTER<br />LESS HEALTHY LOOKING<br /><br />NOT BECAUSE OF DAMAGE<br /><br />BUT BECAUSE IT’S<br />CONSTANTLY RESET</Copy>
  <Swipe />
</Brand>;

const Ingredients: React.FC = () => <Brand>
  <Title top={280} width={940} size={84}>INGREDIENTS</Title>
  <Copy top={565} width={520} size={38} line={1.08}>SOME SHAMPOOS<br />CONTAIN:<br /><br />STRONG DETERGENTS<br />FRAGRANCE<br />COMPOUNDS<br /><br />THESE AREN’T<br />NECESSARILY HARMFUL<br /><br />BUT FREQUENT<br />EXPOSURE<br /><br />CAN IRRITATE THE SCALP<br /><br />ESPECIALLY OVER TIME</Copy>
  <div style={{position: 'absolute', zIndex: 6, top: 730, left: 625, width: 405, minHeight: 490, boxSizing: 'border-box', padding: '26px 24px', borderTop: '8px solid #466760', borderBottom: '8px solid #466760', backgroundColor: 'rgba(242,231,229,.94)'}}>
    <div style={{fontFamily: 'Arial, sans-serif', fontSize: 28, lineHeight: 1.03, fontWeight: 900, textAlign: 'center', marginBottom: 18}}>COMMON SHAMPOO<br />INGREDIENTS</div>
    <div style={{fontFamily: 'Arial, sans-serif', fontSize: 24, lineHeight: 1.2, fontWeight: 700, textAlign: 'left'}}>Water, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Glycol Distearate, Sodium Chloride, Dimethicone, Fragrance, Glycerin, Guar Hydroxypropyltrimonium Chloride, Sodium Benzoate, Citric Acid, Tetrasodium EDTA</div>
  </div>
  <Swipe />
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={250} width={600} size={90}>SUMMARY</Title><Art name="summary-checklist.png" top={205} left={755} width={270} height={300} />
  <Title top={565} width={970} size={72}>WHAT TO DO:</Title>
  <Copy top={755} width={950} size={36} line={1.1}>• REDUCE HOW OFTEN YOU<br />  SHAMPOO<br /><br />• GIVE YOUR SCALP TIME TO<br />  REBALANCE<br /><br />• RINSE WITH WATER WHEN<br />  NEEDED<br /><br />• USE LIGHTER PRODUCTS IF YOU<br />  DO WASH<br /><br />IT MIGHT FEEL WORSE AT FIRST<br /><br />THAT’S PART OF THE RESET</Copy>
  <Swipe />
</Brand>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 7, top: 1230, left: 435, width: 210, height: 205, borderRadius: 40, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 152, height: 168, objectFit: 'contain'}} /></div>
  <Copy top={1460} left={45} width={990} size={43} align="center" line={1.12}>DOWNLOAD<br /><span style={{fontSize: 51, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</>;
const Closing: React.FC = () => <Brand>
  <Copy top={415} left={65} width={950} size={51} align="center" line={1.18}>SHAMPOO ISN’T THE<br />PROBLEM<br /><br />OVERUSE IS<br /><br />LET YOUR SCALP<br />REGULATE ITSELF<br /><br />AND YOUR HAIR<br />IMPROVES</Copy><AppCTA />
</Brand>;

export const PotentialAIShampooCarousel115: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [Cover, QuickInsight, WhatShampooDoes, ThePartPeopleMiss, Cycle, HairOverTime, Ingredients, Summary, Closing];
  const Slide = slides[frame] ?? Cover;
  return <Slide />;
};
