import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e33f43';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post92/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', background: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.08)'}} />
    {children}
  </AbsoluteFill>
);
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 105, left: 66, right: 66, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.08, fontWeight: 900, letterSpacing: 1.5}}><span>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1842, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 22, fontWeight: 900, letterSpacing: 2}}>@POTENTIALAI</div>;
const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1725, left: 0, right: 0, textAlign: 'center', color: ink, fontFamily: serif, fontSize: 35, fontWeight: 900, fontStyle: 'italic', letterSpacing: 1.2}}>SLIDE TO LEARN <span style={{fontStyle: 'normal', fontSize: 49}}>⟶</span></div>;
const Title: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left'|'center'; line?: number; children: React.ReactNode}> = ({top, left = 70, width = 940, size = 78, align = 'left', line = 1.06, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color: ink, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.2}}>{children}</div>;
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left'|'center'; line?: number; color?: string; children: React.ReactNode}> = ({top, left = 72, width = 930, size = 36, align = 'left', line = 1.16, color = ink, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 850, letterSpacing: .35}}>{children}</div>;
const Pic: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain'|'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 6}) => <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />;
const Tile: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain'|'cover'; bg?: string}> = ({name, top, left, width, height, fit = 'contain', bg = '#fffdf8'}) => <div style={{position: 'absolute', zIndex: 5, top, left, width, height, overflow: 'hidden', background: bg, border: '1px solid rgba(35,31,28,.16)', boxShadow: '0 4px 15px rgba(30,27,24,.12)', borderRadius: 7}}><Img src={asset(name)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: fit, objectPosition: 'center'}} /></div>;
const Rule: React.FC<{top: number; left?: number; width?: number}> = ({top, left = 75, width = 930}) => <div style={{position: 'absolute', zIndex: 7, top, left, width, height: 5, background: ink}}><div style={{position: 'absolute', width: 19, height: 19, borderRadius: '50%', background: ink, top: -7, left: 'calc(50% - 9px)'}} /></div>;
const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 6, top: 1360, left: 430, width: 220, height: 220, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <Img src={asset('potential-ai-icon.png')} style={{width: 158, height: 174, objectFit: 'contain'}} />
  </div>
  <Copy top={1600} left={35} width={1010} size={40} line={1.05} align="center">DOWNLOAD<br /><span style={{fontSize: 57, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</>;
const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header />{children}<Footer /></Paper>;

const Cover: React.FC = () => <Brand>
  <Tile name="soft-food.png" top={245} left={65} width={430} height={360} bg="#ece5d7" />
  <Tile name="tough-meat.png" top={245} left={585} width={430} height={360} bg="#28221e" />
  <div style={{position: 'absolute', zIndex: 9, top: 225, left: 400, width: 94, height: 94, borderRadius: '50%', background: '#f04c52', border: '7px solid #fff8ec', color: 'white', fontFamily: 'Arial', fontSize: 68, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>×</div>
  <div style={{position: 'absolute', zIndex: 9, top: 225, left: 586, width: 94, height: 94, borderRadius: '50%', background: '#20af79', border: '7px solid #fff8ec', color: 'white', fontFamily: 'Arial', fontSize: 54, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
  <Title top={690} left={45} width={990} size={77} align="center" line={1.02}><span style={{color: red}}>SOFT FOOD</span> IS<br />SOFTENING<br />MEN</Title>
  <Rule top={1030} left={180} width={720} />
  <Copy top={1100} left={125} width={830} size={48} align="center" line={1.15}><i>AND YOUR JAW<br />PROVES IT!</i></Copy>
  <Pic name="soft-food.png" top={1310} left={95} width={145} height={120} />
  <Pic name="tough-meat.png" top={1310} left={840} width={145} height={120} />
  <Swipe />
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={275} width={760} size={78}>QUICK INSIGHT</Title>
  <div style={{position: 'absolute', zIndex: 7, top: 365, left: 70, width: 620, height: 4, background: ink}} />
  <Pic name="brain-bulb.png" top={220} left={835} width={190} height={230} />
  <Copy top={475} width={585} size={35}>HUMANS EVOLVED EATING:</Copy>
  <Copy top={600} width={575} size={35} line={1.18}>TOUGH MEAT<br />FRUIT, PLANTS<br />AND HARD-TO-CHEW<br />FOODS</Copy>
  <Copy top={825} width={585} size={35}>THIS AFFECTED FAR MORE<br />THAN NUTRITION</Copy>
  <Copy top={970} width={580} size={35}>IT INFLUENCED:</Copy>
  <Copy top={1085} width={590} size={35} line={1.18}>JAW DEVELOPMENT<br />HORMONES<br />TEETH ALIGNMENT<br />AND EVEN PSYCHOLOGY</Copy>
  <Copy top={1390} width={590} size={34}>MODERN SOFT DIETS<br />CHANGED ALL OF THAT</Copy>
  <Pic name="hunter-gatherer.png" top={490} left={675} width={350} height={480} />
  <Tile name="fire-meat.png" top={1040} left={690} width={335} height={260} bg="#2e2019" />
  <Swipe />
</Brand>;

const JawDevelopment: React.FC = () => <Brand>
  <Title top={275} width={950} size={80}>JAW DEVELOPMENT</Title>
  <Copy top={485} width={570} size={35}>ONE THING ALMOST<br />NOBODY MENTIONS</Copy>
  <Copy top={630} width={570} size={35}>IS MECHANICAL LOADING<br />ON THE FACE</Copy>
  <Copy top={790} width={585} size={34}>CHEWING TOUGHER FOODS<br />INCREASES STIMULATION<br />THROUGH:</Copy>
  <Copy top={990} width={570} size={34} line={1.17}>THE MASSETERS<br />JAW<br />AND SURROUNDING<br />FACIAL STRUCTURES</Copy>
  <Pic name="jaw-anatomy.png" top={590} left={735} width={310} height={470} />
  <svg viewBox="0 0 180 120" style={{position: 'absolute', zIndex: 8, top: 820, left: 650, width: 180, height: 120}}>
    <path d="M8 106 C58 105 95 72 145 41" fill="none" stroke="#292826" strokeWidth="7" />
    <path d="M129 32 L157 34 L149 60" fill="none" stroke="#292826" strokeWidth="7" />
  </svg>
  <Copy top={1225} width={930} size={34}>WHILE ULTRA-SOFT DIETS REDUCE THAT<br />DEMAND COMPLETELY</Copy>
  <Copy top={1405} width={930} size={34} line={1.18}>THIS IS ONE REASON MODERN FACES OFTEN<br />LOOK NARROWER AND LESS DEVELOPED</Copy>
  <Copy top={1570} width={920} size={34}>ESPECIALLY DURING GROWTH YEARS</Copy>
  <Swipe />
</Brand>;

const TeethPalate: React.FC = () => <Brand>
  <Title top={275} width={920} size={80}>TEETH &amp; PALATE</Title>
  <Tile name="mouth-palate.png" top={485} left={705} width={305} height={360} bg="#efc6bf" />
  <Copy top={485} width={600} size={35}>CHEWING ALSO AFFECTS THE<br />PALATE AND DENTAL ARCHES</Copy>
  <Copy top={650} width={600} size={35}>HISTORICALLY HUMANS<br />DEVELOPED:</Copy>
  <Copy top={800} width={600} size={35} line={1.2}>WIDER PALATES<br />STRAIGHTER TEETH<br />AND STRONGER DENTAL<br />SUPPORT</Copy>
  <Copy top={1035} width={600} size={34} line={1.16}>PARTLY BECAUSE THE MOUTH<br />EXPERIENCED MORE FORCE<br />AND RESISTANCE</Copy>
  <Copy top={1290} width={600} size={34} line={1.17}>MODERN PROCESSED FOODS<br />REQUIRE ALMOST NO EFFORT<br />TO EAT</Copy>
  <Copy top={1510} width={910} size={34}>WHICH CHANGES ORAL DEVELOPMENT OVER TIME</Copy>
  <Swipe />
</Brand>;

const HormonesBiology: React.FC = () => <Brand>
  <Title top={270} width={950} size={76}>HORMONES &amp; BIOLOGY</Title>
  <Copy top={475} width={610} size={34}>ANIMAL FOODS ARE ALSO<br />EXTREMELY NUTRIENT DENSE</Copy>
  <Copy top={615} width={590} size={34}>ESPECIALLY RED MEAT</Copy>
  <Copy top={735} width={600} size={34}>THEY PROVIDE:</Copy>
  <Copy top={845} width={580} size={34} line={1.18}>COMPLETE PROTEINS<br />CHOLESTEROL<br />ZINC<br />CREATINE<br />AND HIGHLY BIOAVAILABLE<br />MINERALS</Copy>
  <Pic name="hormone-molecule.png" top={580} left={695} width={330} height={340} />
  <Copy top={1195} width={590} size={34}>WHICH SUPPORT:</Copy>
  <Copy top={1310} width={590} size={34} line={1.2}>TESTOSTERONE PRODUCTION<br />RECOVERY<br />AND MUSCULAR<br />DEVELOPMENT</Copy>
  <Copy top={1530} width={920} size={34}>THE BODY RESPONDS DIFFERENTLY TO REAL ANIMAL<br />NUTRITION THAN SYNTHETIC PROCESSED FOODS</Copy>
  <Swipe />
</Brand>;

const Psychology: React.FC = () => <Brand>
  <Title top={275} width={960} size={78}>PSYCHOLOGICAL<br />EFFECT</Title>
  <Pic name="brain-psychology.png" top={455} left={690} width={330} height={355} />
  <Copy top={490} width={590} size={35}>ONE OVERLOOKED<br />MECHANISM</Copy>
  <Copy top={635} width={590} size={35}>IS BEHAVIOURAL<br />PSYCHOLOGY</Copy>
  <Copy top={790} width={590} size={34} line={1.18}>HUNTING AND EARNING<br />FOOD WAS ONCE TIED<br />DIRECTLY TO EFFORT<br />AND SURVIVAL</Copy>
  <Copy top={1035} width={590} size={34} line={1.18}>NOW PEOPLE CONSUME<br />HYPER-PALATABLE SOFT<br />FOODS INSTANTLY</Copy>
  <Copy top={1245} width={590} size={34} line={1.18}>WITH ALMOST NO<br />RESISTANCE OR PHYSICAL<br />ENGAGEMENT</Copy>
  <Copy top={1455} width={910} size={33} line={1.16}>TOUGH MEAT FEELS DIFFERENT PSYCHOLOGICALLY<br />BECAUSE IT ACTIVATES MORE PRIMAL REWARD PATHWAYS</Copy>
  <Copy top={1600} width={900} size={35}>IT FEELS EARNED</Copy>
  <Swipe />
</Brand>;

const ModernFood: React.FC = () => <Brand>
  <Title top={275} width={950} size={82}>MODERN FOOD</Title>
  <Pic name="processed-food.png" top={500} left={650} width={390} height={380} />
  <Copy top={485} width={580} size={35}>MODERN FOOD IS DESIGNED<br />FOR CONVENIENCE</Copy>
  <Copy top={630} width={580} size={35}>NOT BIOLOGICAL<br />OPTIMISATION</Copy>
  <Copy top={780} width={580} size={34}>SOFT TEXTURES AND<br />PROCESSED FOODS REDUCE:</Copy>
  <Copy top={935} width={580} size={34} line={1.18}>CHEWING<br />SATIETY<br />AND SENSORY FEEDBACK</Copy>
  <Copy top={1145} width={580} size={34}>WHILE INCREASING</Copy>
  <Copy top={1260} width={580} size={34} line={1.18}>OVEREATING AND<br />PASSIVE CONSUMPTION</Copy>
  <Copy top={1480} width={920} size={34}>HUMANS WERE NOT DESIGNED</Copy>
  <Copy top={1575} width={920} size={34}>TO LIVE ON ARTIFICIALLY SOFTENED FOOD CONSTANTLY</Copy>
  <Swipe />
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={280} width={600} size={90}>SUMMARY</Title>
  <Pic name="color-checklist.png" top={230} left={700} width={310} height={400} />
  <Title top={680} width={950} size={68}>WHAT TO DO:</Title>
  <Copy top={835} width={950} size={36} line={1.34}>• EAT MORE WHOLE ANIMAL FOODS<br />• CONSUME TOUGHER FOODS REGULARLY<br />• STOP RELYING ON ULTRA-SOFT<br />&nbsp;&nbsp;PROCESSED MEALS<br />• IMPROVE CHEWING AND ORAL<br />&nbsp;&nbsp;FUNCTION NATURALLY<br />• PRIORITISE NUTRIENT DENSITY<br />&nbsp;&nbsp;OVER CONVENIENCE</Copy>
  <Swipe />
</Brand>;

const Closing: React.FC = () => <Brand>
  <Copy top={470} left={60} width={960} size={54} align="center" line={1.18}>HUMANS EVOLVED<br />THROUGH EFFORT</Copy>
  <Copy top={710} left={60} width={960} size={54} align="center">INCLUDING HOW WE ATE</Copy>
  <Copy top={920} left={60} width={960} size={52} align="center" line={1.16}>MODERN SOFT FOOD CHANGED<br />MORE THAN HEALTH</Copy>
  <Copy top={1165} left={60} width={960} size={54} align="center">IT CHANGED OUR FACES TOO</Copy>
  <AppCTA />
</Brand>;

export const PotentialAIFoodJawCarousel92: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [
    <Cover key="1" />,
    <QuickInsight key="2" />,
    <JawDevelopment key="3" />,
    <TeethPalate key="4" />,
    <HormonesBiology key="5" />,
    <Psychology key="6" />,
    <ModernFood key="7" />,
    <Summary key="8" />,
    <Closing key="9" />,
  ];
  return slides[Math.min(frame, slides.length - 1)];
};

