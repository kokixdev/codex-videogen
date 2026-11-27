import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e33f43';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post91/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.08)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 20, top: 105, left: 66, right: 66, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.08, fontWeight: 900, letterSpacing: 1.5}}>
    <span>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1842, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 22, fontWeight: 900, letterSpacing: 2}}>@POTENTIALAI</div>;
const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1725, left: 0, right: 0, textAlign: 'center', color: ink, fontFamily: serif, fontSize: 35, fontWeight: 900, fontStyle: 'italic', letterSpacing: 1.2}}>SLIDE TO LEARN <span style={{fontStyle: 'normal', fontSize: 49}}>⟶</span></div>;
const Title: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left'|'center'; line?: number; children: React.ReactNode}> = ({top, left = 70, width = 940, size = 78, align = 'left', line = 1.06, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color: ink, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.2}}>{children}</div>;
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left'|'center'; line?: number; color?: string; children: React.ReactNode}> = ({top, left = 72, width = 930, size = 37, align = 'left', line = 1.16, color = ink, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 850, letterSpacing: .35}}>{children}</div>;
const Pic: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain'|'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 6}) => <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />;
const Tile: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain'|'cover'; bg?: string}> = ({name, top, left, width, height, fit = 'cover', bg = '#fffdf8'}) => (
  <div style={{position: 'absolute', zIndex: 5, top, left, width, height, overflow: 'hidden', background: bg, border: '1px solid rgba(35,31,28,.16)', boxShadow: '0 4px 15px rgba(30,27,24,.12)', borderRadius: 7}}>
    <Img src={asset(name)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: fit, objectPosition: 'center'}} />
  </div>
);
const Rule: React.FC<{top: number; left?: number; width?: number}> = ({top, left = 75, width = 930}) => <div style={{position: 'absolute', zIndex: 7, top, left, width, height: 5, background: ink}}><div style={{position: 'absolute', width: 19, height: 19, borderRadius: '50%', background: ink, top: -7, left: 'calc(50% - 9px)'}} /></div>;
const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 6, top: 1160, left: 420, width: 240, height: 240, borderRadius: 48, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Img src={asset('potential-ai-icon.png')} style={{width: 170, height: 190, objectFit: 'contain'}} />
  </div>
  <Copy top={1440} left={35} width={1010} size={44} line={1.04} align="center">DOWNLOAD<br /><span style={{fontSize: 61, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</>;
const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header />{children}<Footer /></Paper>;

const SunDoodle: React.FC = () => <svg viewBox="0 0 250 230" style={{position: 'absolute', zIndex: 7, top: 1330, left: 70, width: 255, height: 220}}>
  <circle cx="65" cy="76" r="36" fill="#ffd978" stroke="#ed9c56" strokeWidth="5" />
  <text x="65" y="84" textAnchor="middle" fontFamily="Arial" fontWeight="800" fontSize="22" fill="#47433d">UV</text>
  <g stroke="#f0a35e" strokeWidth="5" strokeLinecap="round">
    <path d="M65 15V0M65 152v18M5 76h-5M125 76h18M22 33 9 20M108 129l13 13M108 33l13-13M22 129 9 142" />
  </g>
  <g fill="#f48eac" stroke="#e85f8a" strokeWidth="4">
    <path d="M177 32v83l-18-18-12 12 42 43 42-43-12-12-18 18V32z" />
  </g>
</svg>;

const Cover: React.FC = () => <Brand>
  <div style={{position: 'absolute', zIndex: 4, top: 235, left: 75, width: 930, height: 415, borderRadius: 5, overflow: 'hidden', background: 'linear-gradient(180deg,#8bc5d7 0%,#b8d8d9 54%,#d5ba91 55%,#e5cfae 100%)', border: '1px solid rgba(35,31,28,.18)'}} />
  <Pic name="tan-cover-man.png" top={215} left={110} width={860} height={455} />
  <Title top={685} left={50} width={980} size={76} align="center" line={1.04}>GETTING A <span style={{color: red}}>TAN</span><br />IS THE EASIEST<br />LOOKSMAX</Title>
  <Rule top={1012} left={150} width={780} />
  <Copy top={1085} left={140} width={800} size={47} align="center" line={1.13}><i>AND ITS NOT EVEN<br />CLOSE</i></Copy>
  <SunDoodle />
  <div style={{position: 'absolute', zIndex: 7, top: 1420, left: 390, fontFamily: serif, fontWeight: 900, fontSize: 48, color: '#316e9c'}}>☀</div>
  <div style={{position: 'absolute', zIndex: 7, top: 1412, left: 480, width: 200, height: 6, background: ink}} />
  <div style={{position: 'absolute', zIndex: 7, top: 1397, left: 661, width: 35, height: 35, borderTop: '6px solid ' + ink, borderRight: '6px solid ' + ink, transform: 'rotate(45deg)' }} />
  <Swipe />
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={270} width={760} size={82}>QUICK INSIGHT</Title>
  <Pic name="brain-bulb.png" top={230} left={820} width={205} height={235} />
  <Copy top={470} width={655} size={38}>A TAN CHANGES FACIAL<br />APPEARANCE INSTANTLY</Copy>
  <Copy top={635} width={560} size={37}>BY INCREASING:</Copy>
  <Copy top={755} width={565} size={37} line={1.2}>CONTRAST<br />DEFINITION<br />SKIN UNIFORMITY<br />AND PERCEIVED BONE<br />STRUCTURE</Copy>
  <div style={{position: 'absolute', zIndex: 4, top: 770, left: 670, width: 340, height: 650, background: 'linear-gradient(180deg,#8cc4d5 0%,#d6ebeb 46%,#dfc59c 47%,#e7d5b6 100%)', borderRadius: 5, overflow: 'hidden'}} />
  <Pic name="tan-standing-man.png" top={730} left={665} width={350} height={760} />
  <Copy top={1310} width={590} size={35} line={1.16}>THIS IS WHY PEOPLE OFTEN<br />LOOK:</Copy>
  <Copy top={1425} width={565} size={34} line={1.16}>LEANER<br />HEALTHIER<br />AND MORE ATTRACTIVE</Copy>
  <Copy top={1580} width={920} size={34}>WITHIN DAYS OF SUN EXPOSURE</Copy>
  <Swipe />
</Brand>;

const FacialContrast: React.FC = () => <Brand>
  <Title top={280} width={940} size={82}>FACIAL CONTRAST</Title>
  <Tile name="contrast-portrait.png" top={495} left={680} width={330} height={445} fit="cover" bg="#d3c7b7" />
  <Copy top={485} width={580} size={37}>ONE THING ALMOST NOBODY<br />MENTIONS</Copy>
  <Copy top={645} width={585} size={37}>IS FACIAL CONTRAST<br />ENHANCEMENT</Copy>
  <Copy top={815} width={580} size={36}>DARKER SKIN TONE<br />INCREASES CONTRAST<br />BETWEEN:</Copy>
  <Copy top={1045} width={570} size={37} line={1.24}>EYES<br />TEETH<br />HAIR<br />AND FACIAL SHADOWS</Copy>
  <Copy top={1300} width={900} size={37}>THIS MAKES FEATURES APPEAR SHARPER AUTOMATICALLY</Copy>
  <Copy top={1450} width={890} size={37}>ESPECIALLY AROUND THE JAW AND EYE AREA</Copy>
  <Swipe />
</Brand>;

const SkinQuality: React.FC = () => <Brand>
  <Title top={275} width={800} size={84}>SKIN QUALITY</Title>
  <Tile name="skin-texture.png" top={500} left={700} width={310} height={240} fit="cover" bg="#cd967e" />
  <Tile name="tanline-arm.png" top={1030} left={690} width={320} height={280} fit="contain" bg="#fffdf8" />
  <Copy top={475} width={610} size={35}>SUN EXPOSURE ALSO<br />CHANGES SKIN APPEARANCE<br />DIRECTLY</Copy>
  <Copy top={665} width={610} size={35}>MODERATE UV EXPOSURE<br />CAN TEMPORARILY IMPROVE:</Copy>
  <Copy top={810} width={610} size={35} line={1.19}>SKIN TONE UNIFORMITY<br />OIL BALANCE<br />AND SURFACE APPEARANCE</Copy>
  <Copy top={1085} width={610} size={35}>WHILE A TAN NATURALLY<br />HIDES:</Copy>
  <Copy top={1235} width={610} size={35} line={1.2}>MINOR REDNESS<br />UNEVEN TONE<br />AND SMALL IMPERFECTIONS</Copy>
  <Swipe />
</Brand>;

const LeanerLook: React.FC = () => <Brand>
  <Title top={280} width={965} size={82}>THE LEANER LOOK</Title>
  <Tile name="gym-man.png" top={570} left={665} width={355} height={605} fit="contain" bg="#d8d8d3" />
  <Copy top={490} width={570} size={37}>TANS CREATE STRONGER<br />SHADOW PERCEPTION TOO</Copy>
  <Copy top={680} width={570} size={37}>DARKER SKIN REFLECTS<br />LIGHT DIFFERENTLY</Copy>
  <Copy top={850} width={570} size={37}>WHICH INCREASES<br />PERCEIVED:</Copy>
  <Copy top={1015} width={570} size={36} line={1.19}>FACIAL DEFINITION<br />MUSCLE SEPARATION<br />AND JAW SHARPNESS</Copy>
  <Copy top={1265} width={920} size={36} line={1.18}>THIS IS WHY PEOPLE OFTEN LOOK<br />NOTICEABLY LEANER WITHOUT<br />ACTUALLY LOSING FAT</Copy>
  <Swipe />
</Brand>;

const HormonesPresence: React.FC = () => <Brand>
  <Title top={275} width={770} size={79}>HORMONES &amp;<br />PRESENCE</Title>
  <Copy top={500} width={590} size={37}>SUNLIGHT AFFECTS MORE<br />THAN APPEARANCE</Copy>
  <Copy top={675} width={570} size={37}>IT INFLUENCES:</Copy>
  <Copy top={800} width={585} size={36} line={1.2}>DOPAMINE<br />TESTOSTERONE<br />CIRCADIAN RHYTHM<br />AND MOOD REGULATION</Copy>
  <Pic name="hormone-infographic.png" top={550} left={680} width={355} height={590} />
  <div style={{position: 'absolute', zIndex: 8, top: 660, left: 687, width: 330, textAlign: 'center', fontFamily: serif, fontWeight: 900, fontSize: 24, color: '#154a84'}}>TESTOSTERONE</div>
  <div style={{position: 'absolute', zIndex: 8, top: 1110, left: 705, width: 300, textAlign: 'center', fontFamily: serif, fontWeight: 800, fontSize: 23, color: '#154a84'}}>DOPAMINE</div>
  <Copy top={1200} width={585} size={36}>PEOPLE OFTEN BECOME:</Copy>
  <Copy top={1325} width={585} size={36} line={1.18}>MORE ENERGETIC<br />MORE EXPRESSIVE<br />AND MORE CONFIDENT</Copy>
  <Copy top={1540} width={900} size={35}>WHICH CHANGES ATTRACTIVENESS MASSIVELY</Copy>
  <Swipe />
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={275} width={600} size={90}>SUMMARY</Title>
  <Pic name="color-checklist.png" top={230} left={710} width={300} height={400} />
  <Title top={680} width={950} size={68}>WHAT TO DO:</Title>
  <Copy top={850} width={950} size={38} line={1.34}>• BUILD SUN EXPOSURE GRADUALLY<br />• AVOID BURNING COMPLETELY<br />• GET CONSISTENT SUNLIGHT YEAR-ROUND<br />• IMPROVE SKIN QUALITY ALONGSIDE<br />&nbsp;&nbsp;TANNING<br />• STOP LIVING INDOORS CONSTANTLY</Copy>
  <Copy top={1485} width={940} size={38} line={1.28}>THE GOAL IS ADAPTATION<br />NOT FRYING YOUR SKIN</Copy>
  <Swipe />
</Brand>;

const Closing: React.FC = () => <Brand>
  <Copy top={470} left={70} width={940} size={58} align="center" line={1.22}>BETTER SKIN<br />BETTER CONTRAST<br />BETTER PRESENCE</Copy>
  <Copy top={830} left={65} width={950} size={57} align="center" line={1.2}>THAT’S WHY TANNING<br />CHANGES EVERYTHING</Copy>
  <AppCTA />
</Brand>;

export const PotentialAITanCarousel91: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [
    <Cover key="1" />,
    <QuickInsight key="2" />,
    <FacialContrast key="3" />,
    <SkinQuality key="4" />,
    <LeanerLook key="5" />,
    <HormonesPresence key="6" />,
    <Summary key="7" />,
    <Closing key="8" />,
  ];
  return slides[Math.min(frame, slides.length - 1)];
};

