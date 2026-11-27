import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#252321';
const red = '#c92d35';
const blue = '#338dcd';
const bodyFont = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post76/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
  <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />{children}
</AbsoluteFill>;

const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 128, left: 74, right: 74, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 25, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.2}}>
  <span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
</div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 1840, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: bodyFont, fontSize: 22, fontWeight: 900, letterSpacing: 1.8}}>@POTENTIALAI</div>;
const Title: React.FC<{top: number; size: number; children: React.ReactNode; align?: 'left' | 'center'; lineHeight?: number}> = ({top, size, children, align = 'left', lineHeight = 1.14}) => <div style={{position: 'absolute', zIndex: 5, top, left: align === 'center' ? 40 : 70, right: align === 'center' ? 40 : 70, textAlign: align, fontFamily: bodyFont, fontSize: size, fontWeight: 1000, lineHeight, letterSpacing: 2.3}}>{children}</div>;
const Block: React.FC<{top: number; left?: number; right?: number; width?: number; size?: number; children: React.ReactNode; italic?: boolean; align?: 'left' | 'center'}> = ({top, left = 70, right = 70, width, size = 38, children, italic = false, align = 'left'}) => <div style={{position: 'absolute', zIndex: 5, top, left, right: width ? undefined : right, width, textAlign: align, fontFamily: bodyFont, fontSize: size, lineHeight: 1.21, fontWeight: 850, letterSpacing: 0.5, fontStyle: italic ? 'italic' : 'normal'}}>{children}</div>;
const SlideNav: React.FC = () => <div style={{position: 'absolute', zIndex: 8, top: 1700, left: 0, right: 0, textAlign: 'center', fontFamily: bodyFont, fontSize: 33, fontWeight: 900, fontStyle: 'italic', color: '#55514d'}}>SLIDE TO LEARN <span style={{fontSize: 52, fontStyle: 'normal'}}>⟶</span></div>;

const InsightIcon: React.FC = () => <svg viewBox="0 0 250 250" style={{width: '100%', height: '100%'}}>
  <circle cx="112" cy="103" r="75" fill="#fff8c8" stroke="#272522" strokeWidth="9"/><path d="M81 166h63v26H81zM91 193h43v18H91z" fill="#e8ecec" stroke="#272522" strokeWidth="7"/><path d="M112 42v32M70 62l20 22M154 62l-20 22" stroke="#272522" strokeWidth="8" strokeLinecap="round"/><path d="M180 160 238 219" stroke="#6ca5d5" strokeWidth="24" strokeLinecap="round"/><path d="m196 181 27 27" stroke="#272522" strokeWidth="8" strokeLinecap="round"/><path d="M78 125h25v22H78zM111 108h25v39h-25zM144 91h25v56h-25z" fill="#36a6d0" stroke="#272522" strokeWidth="5"/><path d="m81 107 35-26 30-9 29-24" fill="none" stroke={red} strokeWidth="8" strokeLinecap="round"/><path d="m162 49 17-2-3 18" fill="none" stroke={red} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
</svg>;

const FaceSearchIcon: React.FC = () => <svg viewBox="0 0 250 220" style={{width: '100%', height: '100%'}} fill="none" stroke="#33302d" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M94 23c-34 9-46 38-42 68l-25 22 25 11c3 37 28 62 65 66l12 19"/><circle cx="151" cy="103" r="43"/><path d="m184 136 47 48M67 85h3M86 117h3M117 70h3"/><circle cx="150" cy="103" r="13" fill="#33302d" stroke="none"/><path d="M112 143q27 16 53-1"/>
</svg>;

const Droplet: React.FC = () => <svg viewBox="0 0 150 190" style={{width: '100%', height: '100%'}}>
  <path d="M75 7C61 39 18 85 18 121a57 57 0 0 0 114 0C132 85 89 39 75 7Z" fill="#4ea9e3" stroke="#2677bb" strokeWidth="7"/><path d="M48 111c2-18 12-34 25-50" fill="none" stroke="#d6f2ff" strokeWidth="10" strokeLinecap="round"/><path d="M46 133q4 21 25 27" fill="none" stroke="#d6f2ff" strokeWidth="8" strokeLinecap="round"/>
</svg>;

const Clipboard: React.FC = () => <svg viewBox="0 0 320 370" style={{width: '100%', height: '100%'}}>
  <rect x="24" y="22" width="272" height="326" rx="24" fill="#c9e8df" stroke="#3e3934" strokeWidth="9"/><rect x="49" y="55" width="220" height="263" rx="16" fill="#fffdf7" stroke="#3e3934" strokeWidth="8"/><rect x="109" y="27" width="103" height="40" rx="13" fill="#ede5d9" stroke="#3e3934" strokeWidth="7"/>
  {[99,157,215,273].map((y,i)=><g key={y}><rect x="72" y={y-15} width="31" height="31" rx="4" fill={['#ef6c6c','#3fa47a','#619bd1','#edbd4e'][i]} stroke="#3e3934" strokeWidth="5"/><path d={`m78 ${y-1} 8 8 15-20`} fill="none" stroke="#3e3934" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><path d={`M126 ${y-4}h116M126 ${y+11}h104`} stroke="#3e3934" strokeWidth="6" strokeLinecap="round"/></g>)}
</svg>;

const DownloadCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 4, top: 1250, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} /></div>
  <div style={{position: 'absolute', zIndex: 5, top: 1495, left: 25, right: 25, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.04, fontWeight: 1000}}><div style={{fontSize: 40}}>DOWNLOAD</div><div style={{fontSize: 70, color: red}}>POTENTIAL AI</div><div style={{fontSize: 39}}>FROM THE APP STORE</div></div>
</>;

const Cover: React.FC = () => <Paper><Header/>
  <Img src={asset('hydration-cover-triptych.png')} style={{position: 'absolute', zIndex: 3, top: 225, left: 28, width: 1024, height: 460, objectFit: 'contain'}} />
  <Title top={690} size={83} align="center" lineHeight={1.12}><div>WHY</div><div><span style={{color: red}}>HYDRATION</span> IS</div><div>ESSENTIAL FOR</div><div>LOOKSMAXXING</div></Title>
  <div style={{position: 'absolute', zIndex: 5, top: 1120, left: 65, right: 65, textAlign: 'center', fontFamily: bodyFont, fontSize: 46, lineHeight: 1.24, fontWeight: 900, fontStyle: 'italic'}}>YOU PROBABLY LOOK<br/>WORSE JUST BECAUSE<br/>YOUR DEHYDRATED!</div>
  <div style={{position: 'absolute', zIndex: 3, top: 1395, left: 28, width: 145, height: 190}}><Droplet/></div><SlideNav/><Footer/>
</Paper>;

const QuickInsight: React.FC = () => <Paper><Header/>
  <Title top={250} size={76}>QUICK INSIGHT</Title><div style={{position: 'absolute', zIndex: 5, top: 355, left: 72, width: 610, height: 4, background: '#4f4b48'}}/>
  <Block top={450} width={620} size={37}>MOST PEOPLE THINK HYDRATION IS JUST WATER</Block>
  <Block top={625} width={620} size={39}>IT’S NOT</Block>
  <Block top={750} width={620} size={37}>HYDRATION AFFECTS:</Block>
  <Block top={865} width={620} size={36}>SKIN<br/>EYES<br/>CIRCULATION<br/>HORMONES<br/>AND CELLULAR FUNCTION</Block>
  <Block top={1315} width={610} size={35}>WHICH IS WHY DEHYDRATION SHOWS ON YOUR FACE SO QUICKLY</Block>
  <div style={{position: 'absolute', zIndex: 3, top: 265, right: 38, width: 255, height: 255}}><InsightIcon/></div>
  <Img src={asset('circulation-body.png')} style={{position: 'absolute', zIndex: 3, top: 540, right: 42, width: 275, height: 520, objectFit: 'contain'}} />
  <Img src={asset('blue-eye.png')} style={{position: 'absolute', zIndex: 3, top: 1080, right: 65, width: 205, height: 205, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 3, top: 1300, right: 34, width: 255, height: 245}}><FaceSearchIcon/></div>
  <SlideNav/><Footer/>
</Paper>;

const Cells: React.FC = () => <Paper><Header/>
  <Title top={250} size={74}><div>YOUR CELLS</div><div>LITERALLY RUN ON</div><div>WATER</div></Title>
  <Block top={625} width={830} size={36}>ONE THING ALMOST NOBODY MENTIONS</Block>
  <Block top={765} width={825} size={36}>IS INTRACELLULAR HYDRATION</Block>
  <Block top={905} width={610} size={35}>MOST WATER IS STORED INSIDE YOUR CELLS</Block>
  <Block top={1085} width={605} size={36}>THIS INFLUENCES:</Block>
  <Block top={1185} width={600} size={34}>ENERGY PRODUCTION<br/>NUTRIENT TRANSPORT<br/>AND ATP GENERATION</Block>
  <Block top={1460} width={910} size={35}>POOR HYDRATION LITERALLY MAKES CELLS FUNCTION LESS EFFICIENTLY</Block>
  <Img src={asset('hydrated-cells.png')} style={{position: 'absolute', zIndex: 3, top: 1010, right: 12, width: 380, height: 350, objectFit: 'contain'}} />
  <SlideNav/><Footer/>
</Paper>;

const FaceEffect: React.FC = () => <Paper><Header/>
  <Title top={245} size={79}><div>HOW THIS EFFECTS</div><div>YOUR FACE</div></Title>
  <Block top={535} width={780} size={36}>YOUR FACE IS ONE OF THE FIRST PLACES</Block>
  <Block top={675} width={780} size={36}>TO SHOW DEHYDRATION</Block>
  <Block top={810} width={530} size={36}>DEHYDRATION CAN INCREASE:</Block>
  <Block top={970} width={550} size={35}>EYE DULLNESS<br/>SKIN DRYNESS<br/>FINE LINES<br/>AND FACIAL FATIGUE</Block>
  <Block top={1330} width={910} size={35}>WHICH IS WHY HYDRATED PEOPLE OFTEN LOOK HEALTHIER INSTANTLY</Block>
  <Img src={asset('dehydrated-face.png')} style={{position: 'absolute', zIndex: 3, top: 800, right: 15, width: 430, height: 350, objectFit: 'contain'}} />
  <SlideNav/><Footer/>
</Paper>;

const BloodVolume: React.FC = () => <Paper><Header/>
  <Title top={250} size={86}>BLOOD VOLUME</Title>
  <Block top={485} width={770} size={37}>HYDRATION AFFECTS BLOOD VOLUME TOO</Block>
  <Block top={665} width={570} size={37}>WHEN HYDRATION DROPS</Block>
  <Block top={825} width={570} size={37}>THE BODY HAS TO WORK HARDER TO DELIVER:</Block>
  <Block top={1035} width={570} size={36}>OXYGEN<br/>NUTRIENTS<br/>AND HORMONES</Block>
  <Block top={1270} width={570} size={37}>AROUND THE BODY</Block>
  <Block top={1430} width={870} size={36}>THIS IMPACTS PERFORMANCE AND APPEARANCE SIMULTANEOUSLY</Block>
  <Img src={asset('blood-vessel.png')} style={{position: 'absolute', zIndex: 3, top: 705, right: 24, width: 410, height: 690, objectFit: 'contain'}} />
  <SlideNav/><Footer/>
</Paper>;

const BrainEffect: React.FC = () => <Paper><Header/>
  <Title top={275} size={74}>THE BRAIN EFFECT</Title>
  <Block top={500} width={520} size={36}>ONE CRAZY FINDING</Block>
  <Block top={645} width={520} size={36}>IS THAT MILD DEHYDRATION CAN AFFECT:</Block>
  <Block top={840} width={520} size={36}>FOCUS<br/>REACTION TIME<br/>MOOD<br/>AND COGNITION</Block>
  <Block top={1135} width={520} size={36}>BEFORE YOU’RE EVEN THIRSTY</Block>
  <Block top={1325} width={920} size={36}>MANY PEOPLE WALK AROUND CHRONICALLY UNDER-HYDRATED WITHOUT REALISING</Block>
  <Img src={asset('brain.png')} style={{position: 'absolute', zIndex: 3, top: 740, right: 22, width: 455, height: 380, objectFit: 'contain'}} />
  <SlideNav/><Footer/>
</Paper>;

const WaterIsntEnough: React.FC = () => <Paper><Header/>
  <Title top={250} size={82}><div>WHY WATER ISNT</div><div>ENOUGH</div></Title>
  <Block top={555} width={540} size={36}>A MISTAKE MANY PEOPLE MAKE</Block>
  <Block top={715} width={540} size={36}>IS DRINKING WATER ENDLESSLY</Block>
  <Block top={890} width={540} size={36}>HYDRATION ALSO DEPENDS ON:</Block>
  <Block top={1060} width={540} size={35}>SODIUM<br/>POTASSIUM<br/>MAGNESIUM<br/>AND ELECTROLYTES</Block>
  <Block top={1390} width={800} size={36}>WATER WITHOUT MINERALS</Block>
  <Block top={1535} width={800} size={36}>ISN’T ALWAYS OPTIMAL HYDRATION</Block>
  <Img src={asset('salt-minerals.png')} style={{position: 'absolute', zIndex: 3, top: 690, right: 20, width: 430, height: 610, objectFit: 'contain'}} />
  <SlideNav/><Footer/>
</Paper>;

const DehydrationSigns: React.FC = () => <Paper><Header/>
  <Title top={250} size={78}><div>HOW TO TELL IF</div><div>YOUR DEHYDRATED</div></Title>
  <Block top={555} width={675} size={37}>SIGNS OF POOR HYDRATION INCLUDE:</Block>
  <Block top={745} width={595} size={36}>DARK URINE<br/>DRY LIPS<br/>HEADACHES<br/>FATIGUE<br/>AND POOR EXERCISE PERFORMANCE</Block>
  <Block top={1200} width={900} size={36}>A LOT OF PEOPLE THINK THIS IS NORMAL</Block>
  <Block top={1390} width={900} size={36}>WHEN IT’S ACTUALLY DEHYDRATION</Block>
  <div style={{position: 'absolute', zIndex: 3, top: 715, right: 18, width: 390, height: 390}}>
    <div style={{textAlign: 'center', color: '#d89b34', fontFamily: bodyFont, fontSize: 28, fontWeight: 900, marginBottom: 12}}>URINE COLOR</div>
    <Img src={asset('urine-test-tubes.png')} style={{width: '100%', height: 295, objectFit: 'contain'}} />
  </div>
  <SlideNav/><Footer/>
</Paper>;

const Summary: React.FC = () => <Paper><Header/>
  <Title top={255} size={91}>SUMMARY</Title>
  <Title top={470} size={64}>WHAT TO DO:</Title>
  <div style={{position: 'absolute', zIndex: 3, top: 350, right: 22, width: 365, height: 385}}><Clipboard/></div>
  <Block top={770} width={900} size={40}>• DRINK CONSISTENTLY THROUGHOUT THE DAY</Block>
  <Block top={960} width={900} size={40}>• CONSUME ADEQUATE ELECTROLYTES</Block>
  <Block top={1145} width={900} size={40}>• EAT MINERAL-RICH FOODS</Block>
  <Block top={1325} width={900} size={40}>• MONITOR URINE COLOUR</Block>
  <Block top={1505} width={920} size={40}>• DON’T WAIT UNTIL YOU’RE THIRSTY</Block>
  <SlideNav/><Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <Title top={450} size={71} align="center"><div>YOUR BODY IS MOSTLY</div><div>WATER</div></Title>
  <Title top={760} size={74} align="center"><div>SO IS YOUR</div><div>APPEARANCE</div></Title>
  <Title top={1080} size={74} align="center"><div>HYDRATE</div><div>ACCORDINGLY</div></Title>
  <DownloadCTA/><Footer/>
</Paper>;

export const PotentialAIHydrationCarousel76: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>, <QuickInsight key="2"/>, <Cells key="3"/>, <FaceEffect key="4"/>, <BloodVolume key="5"/>, <BrainEffect key="6"/>, <WaterIsntEnough key="7"/>, <DehydrationSigns key="8"/>, <Summary key="9"/>, <Closing key="10"/>];
  return slides[Math.min(frame, slides.length - 1)];
};
