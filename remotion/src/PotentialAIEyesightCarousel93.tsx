import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e33f43';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post93/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', background: '#f3f0e9', color: ink}}><Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} /><AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.08)'}} />{children}</AbsoluteFill>;
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 105, left: 66, right: 66, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.08, fontWeight: 900, letterSpacing: 1.5}}><span>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1842, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 22, fontWeight: 900, letterSpacing: 2}}>@POTENTIALAI</div>;
const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1725, left: 0, right: 0, textAlign: 'center', color: ink, fontFamily: serif, fontSize: 35, fontWeight: 900, fontStyle: 'italic', letterSpacing: 1.2}}>SLIDE TO LEARN <span style={{fontStyle: 'normal', fontSize: 49}}>⟶</span></div>;
const Title: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left'|'center'; line?: number; children: React.ReactNode}> = ({top, left = 70, width = 940, size = 78, align = 'left', line = 1.06, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color: ink, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.2}}>{children}</div>;
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left'|'center'; line?: number; color?: string; children: React.ReactNode}> = ({top, left = 72, width = 930, size = 36, align = 'left', line = 1.16, color = ink, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 850, letterSpacing: .35}}>{children}</div>;
const Pic: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain'|'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 6}) => <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />;
const Tile: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain'|'cover'; bg?: string}> = ({name, top, left, width, height, fit = 'contain', bg = '#fffdf8'}) => <div style={{position: 'absolute', zIndex: 5, top, left, width, height, overflow: 'hidden', background: bg, border: '1px solid rgba(35,31,28,.16)', boxShadow: '0 4px 15px rgba(30,27,24,.12)', borderRadius: 7}}><Img src={asset(name)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: fit, objectPosition: 'center'}} /></div>;
const Rule: React.FC<{top: number; left?: number; width?: number}> = ({top, left = 75, width = 930}) => <div style={{position: 'absolute', zIndex: 7, top, left, width, height: 5, background: ink}}><div style={{position: 'absolute', width: 19, height: 19, borderRadius: '50%', background: ink, top: -7, left: 'calc(50% - 9px)'}} /></div>;
const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 6, top: 1360, left: 430, width: 220, height: 220, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 158, height: 174, objectFit: 'contain'}} /></div>
  <Copy top={1600} left={35} width={1010} size={40} line={1.05} align="center">DOWNLOAD<br /><span style={{fontSize: 57, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</>;
const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header />{children}<Footer /></Paper>;

const Cover: React.FC = () => <Brand>
  <Tile name="senior-reader.png" top={235} left={62} width={445} height={430} bg="#dae3e6" />
  <Tile name="eagle.png" top={235} left={570} width={445} height={430} bg="#191d20" />
  <Title top={700} left={45} width={990} size={70} align="center" line={1.04}>HOW TO<br />IMPROVE YOUR<br /><span style={{color: red}}>EYESIGHT</span><br />NATURALLY</Title>
  <Rule top={1025} left={150} width={780} />
  <Copy top={1090} left={130} width={820} size={46} align="center" line={1.13}><i>WHAT ACTUALLY<br />WORKS AND WHAT<br />DOESN’T!</i></Copy>
  <Pic name="glasses-icon.png" top={1360} left={82} width={215} height={105} />
  <Pic name="outdoor-eyes.png" top={1330} left={820} width={185} height={190} />
  <Swipe />
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={270} width={760} size={78}>QUICK INSIGHT</Title>
  <div style={{position: 'absolute', zIndex: 7, top: 365, left: 70, width: 620, height: 4, background: ink}} />
  <Pic name="brain-bulb.png" top={220} left={835} width={190} height={230} />
  <Copy top={475} width={585} size={35}>MOST EYESIGHT PROBLEMS<br />TODAY</Copy>
  <Copy top={600} width={585} size={35}>COME FROM MODERN VISUAL<br />ENVIRONMENTS</Copy>
  <Copy top={755} width={585} size={34} line={1.18}>CONSTANT CLOSE-UP FOCUS<br />SCREENS<br />INDOOR LIVING<br />AND LACK OF DISTANCE<br />VIEWING</Copy>
  <Tile name="screen-use.png" top={690} left={675} width={350} height={260} bg="#d4e0e8" />
  <Tile name="phone-hand.png" top={1110} left={690} width={335} height={235} bg="#dce3e7" />
  <Copy top={1100} width={585} size={34}>YOUR EYES ADAPT TO THE<br />DEMANDS YOU PLACE ON<br />THEM</Copy>
  <Copy top={1380} width={580} size={35}>JUST LIKE MUSCLES DO</Copy>
  <Swipe />
</Brand>;

const OutdoorLight: React.FC = () => <Brand>
  <Title top={270} width={800} size={78}>OUTDOOR LIGHT<br />EXPOSURE</Title>
  <Tile name="sunlit-meadow.png" top={560} left={705} width={310} height={260} bg="#47763e" />
  <Copy top={495} width={590} size={34}>ONE OF THE STRONGEST<br />FINDINGS IN MYOPIA<br />RESEARCH</Copy>
  <Copy top={665} width={590} size={35}>IS OUTDOOR EXPOSURE</Copy>
  <Copy top={805} width={590} size={34}>NATURAL BRIGHT LIGHT<br />APPEARS TO HELP REGULATE:</Copy>
  <Copy top={970} width={590} size={34} line={1.18}>EYE GROWTH<br />DOPAMINE RELEASE IN THE<br />RETINA<br />AND VISUAL DEVELOPMENT</Copy>
  <Copy top={1270} width={590} size={34}>PEOPLE WHO SPEND MORE<br />TIME OUTDOORS</Copy>
  <Copy top={1435} width={900} size={34}>OFTEN DEVELOP LESS SEVERE MYOPIA OVERALL</Copy>
  <Swipe />
</Brand>;

const ScreenProblem: React.FC = () => <Brand>
  <Title top={280} width={950} size={82}>SCREEN PROBLEM</Title>
  <Tile name="bed-phone-man.png" top={520} left={680} width={345} height={520} bg="#091429" />
  <Copy top={485} width={585} size={35}>YOUR EYES WERE NOT<br />DESIGNED</Copy>
  <Copy top={625} width={585} size={35}>FOR ENDLESS CLOSE-RANGE<br />FOCUS</Copy>
  <Copy top={780} width={585} size={34}>CONSTANT NEAR WORK<br />INCREASES:</Copy>
  <Copy top={930} width={585} size={34} line={1.18}>EYE STRAIN<br />REDUCED BLINKING<br />AND ACCOMMODATIVE<br />STRESS</Copy>
  <Copy top={1225} width={900} size={34}>THIS IS WHY DISTANCE VISION OFTEN WORSENS</Copy>
  <Copy top={1390} width={910} size={34}>AFTER YEARS OF SCREEN-HEAVY LIFESTYLES</Copy>
  <Swipe />
</Brand>;

const CarrotsAndNutrients: React.FC = () => <Brand>
  <Title top={270} width={940} size={69} line={1.05}>WHAT YOU WAS LIKELY<br />TOLD AS A CHILD</Title>
  <Pic name="carrots.png" top={520} left={700} width={320} height={260} />
  <Pic name="antioxidant-foods.png" top={1080} left={680} width={340} height={280} />
  <Copy top={500} width={590} size={34}>CARROTS HELPING EYESIGHT</Copy>
  <Copy top={615} width={590} size={34}>ISN’T COMPLETELY FAKE</Copy>
  <Copy top={730} width={590} size={34}>VITAMIN A IS CRITICAL FOR:</Copy>
  <Copy top={850} width={590} size={34} line={1.18}>RETINAL FUNCTION<br />NIGHT VISION<br />AND EYE HEALTH</Copy>
  <Copy top={1045} width={590} size={34}>BUT IT’S NOT JUST CARROTS</Copy>
  <Copy top={1165} width={600} size={34}>OTHER NUTRIENTS MATTER<br />MASSIVELY TOO:</Copy>
  <Copy top={1325} width={590} size={34} line={1.2}>LUTEIN<br />ZEAXANTHIN<br />OMEGA-3S<br />AND ANTIOXIDANTS</Copy>
  <Copy top={1565} width={930} size={32}>ESPECIALLY FOR RETINAL PROTECTION AND EYE RECOVERY</Copy>
  <Swipe />
</Brand>;

const Antioxidants: React.FC = () => <Brand>
  <Title top={275} width={850} size={80}>ANTI-OXIDANTS</Title>
  <Copy top={490} width={600} size={35}>ONE THING ALMOST NOBODY<br />TALKS ABOUT</Copy>
  <Copy top={645} width={600} size={35}>IS OXIDATIVE STRESS<br />INSIDE THE EYE</Copy>
  <Copy top={805} width={600} size={34}>THE RETINA USES HUGE<br />AMOUNTS OF ENERGY<br />CONSTANTLY</Copy>
  <Copy top={1015} width={600} size={34}>WHICH CREATES OXIDATIVE<br />DAMAGE OVER TIME</Copy>
  <Copy top={1195} width={600} size={34}>COMPOUNDS LIKE:</Copy>
  <Copy top={1305} width={600} size={34} line={1.2}>LUTEIN<br />ZEAXANTHIN<br />AND ASTAXANTHIN</Copy>
  <div style={{position: 'absolute', zIndex: 6, top: 635, left: 755, width: 230, height: 230, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%,#aad8ff,#668ff2 70%)', boxShadow: '0 6px 22px rgba(30,57,125,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: serif, fontSize: 25, fontWeight: 900}}>Astaxanthin</div>
  <div style={{position: 'absolute', zIndex: 6, top: 960, left: 745, width: 240, height: 240, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%,#fff5a0,#f6ad28 75%)', boxShadow: '0 6px 22px rgba(136,93,15,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'Arial', fontSize: 30, fontWeight: 900, textShadow: '0 1px 4px rgba(96,62,5,.35)'}}>Lutein</div>
  <Copy top={1535} width={920} size={34}>APPEAR TO HELP PROTECT VISUAL TISSUE AND LIGHT PROCESSING</Copy>
  <Swipe />
</Brand>;

const EyeExercises: React.FC = () => <Brand>
  <Title top={275} width={920} size={72}>DO EYE EXCERSIZES<br />WORK</Title>
  <Tile name="outdoor-eyes.png" top={520} left={685} width={340} height={470} bg="#83b6d0" />
  <Copy top={485} width={585} size={34}>MOST “EYE EXERCISE”<br />VIDEOS ONLINE</Copy>
  <Copy top={625} width={585} size={34}>DON’T ACTUALLY REVERSE<br />MYOPIA</Copy>
  <Copy top={785} width={585} size={34}>LARGE REVIEWS FOUND<br />LIMITED EVIDENCE</Copy>
  <Copy top={940} width={585} size={34}>FOR MEANINGFUL EYESIGHT<br />IMPROVEMENT</Copy>
  <Copy top={1105} width={585} size={34}>BUT SOME HABITS DO HELP:</Copy>
  <Copy top={1230} width={585} size={34} line={1.18}>DISTANCE FOCUSING<br />REDUCING STRAIN<br />AND TAKING VISUAL BREAKS</Copy>
  <Copy top={1490} width={920} size={34}>ESPECIALLY FOR FATIGUE AND SCREEN STRESS</Copy>
  <Swipe />
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={280} width={600} size={90}>SUMMARY</Title>
  <Pic name="color-checklist.png" top={230} left={700} width={310} height={400} />
  <Title top={680} width={950} size={68}>WHAT TO DO:</Title>
  <Copy top={850} width={950} size={37} line={1.34}>• SPEND MORE TIME OUTDOORS<br />• FOCUS ON DISTANT OBJECTS DAILY<br />• REDUCE EXCESSIVE SCREEN TIME<br />• IMPROVE SLEEP AND EYE RECOVERY<br />• EAT ANTIOXIDANT-RICH FOODS<br />&nbsp;&nbsp;REGULARLY</Copy>
  <Swipe />
</Brand>;

const Closing: React.FC = () => <Brand>
  <Copy top={530} left={55} width={970} size={55} align="center" line={1.18}>MODERN LIFE IS<br />DESTROYING EYESIGHT</Copy>
  <Copy top={850} left={55} width={970} size={55} align="center" line={1.18}>FAR FASTER THAN<br />GENETICS</Copy>
  <Copy top={1130} left={55} width={970} size={55} align="center" line={1.18}>TRAIN YOUR VISUAL<br />SYSTEM PROPERLY</Copy>
  <AppCTA />
</Brand>;

export const PotentialAIEyesightCarousel93: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [
    <Cover key="1" />,
    <QuickInsight key="2" />,
    <OutdoorLight key="3" />,
    <ScreenProblem key="4" />,
    <CarrotsAndNutrients key="5" />,
    <Antioxidants key="6" />,
    <EyeExercises key="7" />,
    <Summary key="8" />,
    <Closing key="9" />,
  ];
  return slides[Math.min(frame, slides.length - 1)];
};

