import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post54/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}>
    <span>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const Footer: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 1837, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>
);

const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.05}) => (
  <div style={{position: 'absolute', zIndex: 4, top, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.5}}>{children}</div>
);

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 4, top: 1195, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} />
    </div>
    <div style={{position: 'absolute', zIndex: 5, top: 1445, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}>
      <div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div>
      <div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div>
      <div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div>
    </div>
  </>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={268} size={96} lineHeight={1.03}>
      <div>THESE <span style={{color: red}}>HEALTH</span></div>
      <div style={{color: red}}>INDICATORS</div>
      <div>DETERMINE YOUR</div>
      <div>ATTRACTIVENESS</div>
    </Headline>
    <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, left: 34, top: 770, width: 1012, height: 1080, objectFit: 'contain', objectPosition: 'center bottom'}} />
    <Footer />
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position: 'absolute', top: 388, left: 50, width: 470, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 55, fontWeight: 900, letterSpacing: 1}}>BEFORE</div>
    <div style={{position: 'absolute', top: 388, right: 50, width: 470, textAlign: 'center', color: green, fontFamily: displayFont, fontSize: 55, fontWeight: 900, letterSpacing: 1}}>AFTER</div>
    <div style={{position: 'absolute', top: 490, bottom: 570, left: 538, width: 3, backgroundColor: '#77736c', opacity: 0.72}} />
    <Img src={asset('before-after.png')} style={{position: 'absolute', top: 490, left: 34, width: 1012, height: 900, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1482, left: 0, right: 0, textAlign: 'center', fontFamily: displayFont, fontSize: 48, fontWeight: 900, letterSpacing: 1}}>SLIDE TO LEARN <span style={{color: red}}>→</span></div>
    <Footer />
  </Paper>
);

const WhatIndicators: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={255} size={99} lineHeight={1.08}><div>WHAT ARE <span style={{color: red}}>HEALTH</span></div><div><span style={{color: red}}>INDICATORS</span>?</div></Headline>
    <Img src={asset('brain-health.png')} style={{position: 'absolute', top: 520, left: 30, width: 1020, height: 540, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1090, left: 72, right: 72, textAlign: 'center', fontFamily: bodyFont, fontSize: 38, lineHeight: 1.18, fontWeight: 950}}>
      Attraction isn’t random — your brain reads certain signals as proxies for health, hormones, and genetic fitness in under a second, before you’ve even spoken.
    </div>
    <div style={{position: 'absolute', top: 1570, left: 80, right: 80, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 47, fontWeight: 900, lineHeight: 1.12}}>THE NEXT SLIDE TELLS YOU<br />WHAT THEY ARE</div>
    <Footer />
  </Paper>
);

const ListSlide: React.FC<{title: React.ReactNode; entries: {lead: string; body: string; image: string}[]; closing?: string}> = ({title, entries, closing}) => (
  <Paper>
    <Header />
    <Headline top={238} size={94} lineHeight={1.07}>{title}</Headline>
    {entries.map((entry, index) => {
      const y = 478 + index * 294;
      return (
        <React.Fragment key={entry.lead}>
          <div style={{position: 'absolute', top: y + 10, left: 56, width: 650, fontFamily: bodyFont, fontSize: 40, lineHeight: 1.16, fontWeight: 950}}>
            <span style={{color: green}}>{entry.lead}</span> — {entry.body}
          </div>
          <Img src={asset(entry.image)} style={{position: 'absolute', top: y - 6, right: 22, width: 338, height: 262, objectFit: 'contain'}} />
        </React.Fragment>
      );
    })}
    {closing && <div style={{position: 'absolute', top: 1685, left: 50, right: 50, textAlign: 'center', color: red, fontFamily: displayFont, fontSize: 43, fontWeight: 900, letterSpacing: 1}}>{closing}</div>}
    <Footer />
  </Paper>
);

const WellKnown: React.FC = () => (
  <ListSlide
    title={<>THE WELL KNOWN<br /><span style={{color: red}}>INDICATORS</span></>}
    entries={[
      {lead: 'Clear skin', body: 'signals low inflammation and good hormone balance', image: 'skin.png'},
      {lead: 'Facial symmetry', body: 'linked to developmental stability and immune strength', image: 'symmetry.png'},
      {lead: 'Shoulder-to-waist ratio', body: 'a direct visual marker of testosterone', image: 'shoulders.png'},
      {lead: 'White, clear eyes', body: 'reflects liver health and sleep quality', image: 'eyes.png'},
    ]}
    closing="BUT THERE ARE MORE"
  />
);

const Overlooked: React.FC = () => (
  <ListSlide
    title={<>THE <span style={{color: red}}>OVERLOOKED</span><br />ONES</>}
    entries={[
      {lead: 'Thick, shiny hair', body: 'sign of adequate protein and micronutrient intake', image: 'hair.png'},
      {lead: 'Straight, white teeth', body: 'historically linked to nutrition and genetic health', image: 'teeth.png'},
      {lead: 'Posture and movement quality', body: 'signals confidence and physical capability', image: 'posture.png'},
      {lead: 'Deeper vocal pitch', body: 'correlates directly with testosterone level', image: 'singer-bw.png'},
    ]}
  />
);

const Energy: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={235} size={88} lineHeight={1.08}>
      <div>THERES ONE</div><div>THAT <span style={{color: red}}>EVERYONE</span></div><div>IGNORES</div>
    </Headline>
    <Img src={asset('smile-young.png')} style={{position: 'absolute', top: 625, left: 14, width: 348, height: 330, objectFit: 'contain'}} />
    <Img src={asset('smile-mature.png')} style={{position: 'absolute', top: 625, left: 366, width: 348, height: 330, objectFit: 'contain'}} />
    <Img src={asset('low-energy-bw.png')} style={{position: 'absolute', top: 625, right: 14, width: 348, height: 330, objectFit: 'contain'}} />
    <div style={{position: 'absolute', top: 1010, left: 72, right: 72, textAlign: 'center', fontFamily: bodyFont, fontSize: 39, lineHeight: 1.17, fontWeight: 950}}>
      <span style={{color: green}}>Energy and expressiveness</span> — a flat, low-energy face reads as unhealthy even if every feature is technically “good”
    </div>
    <div style={{position: 'absolute', top: 1530, left: 84, right: 84, textAlign: 'center', fontFamily: bodyFont, fontSize: 40, lineHeight: 1.18, fontWeight: 950}}>
      Health shows in movement just as much as it shows in structure.
    </div>
    <Footer />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <Headline top={365} size={82} lineHeight={1.17}><div>YOU’RE NOT BORN</div><div>WITH MOST OF THESE</div></Headline>
    <Headline top={760} size={81} lineHeight={1.17}><div>YOU BUILD THEM,</div><div>DAY BY DAY, THROUGH</div><div>THE CHOICES YOU MAKE</div></Headline>
    <AppCTA />
    <Footer />
  </Paper>
);

export const PotentialAIHealthIndicatorsCarousel: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <BeforeAfter key="2" />, <WhatIndicators key="3" />, <WellKnown key="4" />, <Overlooked key="5" />, <Energy key="6" />, <Closing key="7" />];
  return slides[Math.min(frame, slides.length - 1)];
};
