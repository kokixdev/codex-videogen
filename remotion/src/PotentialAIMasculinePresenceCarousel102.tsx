import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e33f43';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post102/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.08)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 20, top: 88, left: 62, right: 62, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.06, fontWeight: 900, letterSpacing: 1.5}}>
    <span>IMPROVE ALL<br />ASPECTS</span>
    <span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const Footer: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 20, top: 1823, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 20, fontWeight: 900, letterSpacing: 2}}>
    POTENTIAL AI
  </div>
);

const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header />{children}<Footer /></Paper>;

const Title: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; children: React.ReactNode}> = ({top, left = 70, width = 940, size = 76, align = 'left', line = 1.03, children}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color: ink, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.1}}>{children}</div>
);

const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; color?: string; weight?: number; children: React.ReactNode}> = ({top, left = 72, width = 930, size = 40, align = 'left', line = 1.14, color = ink, weight = 900, children}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: weight, letterSpacing: 0.2}}>{children}</div>
);

const Pic: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; position?: string; z?: number}> = ({name, top, left, width, height, fit = 'contain', position = 'center', z = 6}) => (
  <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit, objectPosition: position}} />
);

const Tile: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; position?: string}> = ({name, top, left, width, height, fit = 'cover', position = 'center'}) => (
  <div style={{position: 'absolute', zIndex: 5, top, left, width, height, overflow: 'hidden', background: '#ded7ca', border: '1px solid rgba(35,31,28,0.18)', boxShadow: '0 5px 16px rgba(30,27,24,0.12)'}}>
    <Img src={asset(name)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: fit, objectPosition: position}} />
  </div>
);

const Rule: React.FC<{top: number; left?: number; width?: number}> = ({top, left = 75, width = 930}) => (
  <div style={{position: 'absolute', zIndex: 7, top, left, width, height: 5, backgroundColor: ink}}>
    <div style={{position: 'absolute', top: -7, left: 'calc(50% - 9px)', width: 19, height: 19, borderRadius: '50%', backgroundColor: ink}} />
  </div>
);

const Swipe: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 18, top: 1713, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, color: ink, fontFamily: serif, fontSize: 32, fontWeight: 900, fontStyle: 'italic', letterSpacing: 1}}>
    SLIDE TO LEARN
    <svg width="88" height="42" viewBox="0 0 88 42" aria-hidden="true"><path d="M4 21 H74 M57 5 L75 21 L57 37" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
);

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 7, top: 1278, left: 422, width: 236, height: 218, borderRadius: 44, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 168, height: 184, objectFit: 'contain'}} />
    </div>
    <Copy top={1518} left={34} width={1012} size={42} align="center" line={1.07}>DOWNLOAD<br /><span style={{fontSize: 58, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
  </>
);

const Cover: React.FC = () => (
  <Brand>
    <Tile name="cover-men.png" top={205} left={54} width={474} height={385} position="center 42%" />
    <Tile name="cafe-group.png" top={205} left={548} width={478} height={385} position="center 50%" />
    <Title top={625} left={34} width={1012} size={72} align="center" line={1.02}>HOW TO<br />INSTANTLY LOOK<br /><span style={{color: red}}>MASCULINE</span><br />BEFORE YOU<br />EVEN SPEAK</Title>
    <Rule top={1044} left={180} width={720} />
    <Copy top={1105} left={155} width={770} size={43} align="center" line={1.1}><i>AND NOT JUST YOUR LOOKS</i></Copy>
    <Pic name="engraved-athlete.png" top={1240} left={46} width={216} height={350} />
    <Pic name="weightlifter-icon.png" top={1282} left={824} width={215} height={232} />
    <Swipe />
  </Brand>
);

const QuickInsight: React.FC = () => (
  <Brand>
    <Title top={252} width={755} size={78}>QUICK INSIGHT</Title>
    <Rule top={362} left={72} width={680} />
    <Pic name="brain-bulb.png" top={218} left={818} width={205} height={194} />
    <Copy top={448} width={650} size={41}>MASCULINE PRESENCE IS<br />HEAVILY BIOLOGICAL</Copy>
    <Copy top={605} width={650} size={41}>PEOPLE SUBCONSCIOUSLY<br />DETECT:</Copy>
    <Copy top={763} width={650} size={39} line={1.16}>POSTURE<br />MOVEMENT<br />VOICE<br />EYE BEHAVIOUR<br />FACIAL TENSION<br />AND NERVOUS SYSTEM STATE</Copy>
    <Pic name="confident-movement.png" top={500} left={721} width={302} height={457} />
    <Pic name="philosopher-bust.png" top={1035} left={756} width={258} height={348} />
    <Copy top={1120} width={690} size={41}>WITHIN SECONDS</Copy>
    <Copy top={1275} width={690} size={40}>LONG BEFORE PERSONALITY<br />IS EVALUATED CONSCIOUSLY</Copy>
    <Swipe />
  </Brand>
);

const TestosteroneGauge: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 6, top: 1158, left: 780, width: 230, height: 194}}>
    <div style={{position: 'absolute', left: 17, top: 8, width: 190, height: 105, border: '13px solid #243a50', borderBottom: 0, borderRadius: '110px 110px 0 0', background: 'linear-gradient(90deg,#46a97d 0 34%,#f0cc48 34% 67%,#e35b50 67%)'}} />
    <div style={{position: 'absolute', left: 111, top: 24, width: 8, height: 91, backgroundColor: '#273543', transform: 'rotate(34deg)', transformOrigin: 'bottom center'}} />
    <div style={{position: 'absolute', left: 5, top: 112, width: 220, padding: '8px 0', textAlign: 'center', backgroundColor: '#fffdf8', color: '#243a50', border: '5px solid #243a50', fontFamily: serif, fontSize: 23, fontWeight: 900}}>TESTOSTERONE</div>
  </div>
);

const Testosterone: React.FC = () => (
  <Brand>
    <Title top={250} width={890} size={72}>TESTOSTERONE<br />SIGNALLING</Title>
    <Rule top={425} left={72} width={900} />
    <Copy top={485} width={690} size={40}>HIGHER ANDROGEN STATES<br />SUBTLY CHANGE BEHAVIOUR</Copy>
    <Copy top={632} width={680} size={40}>NOT JUST APPEARANCE</Copy>
    <Copy top={770} width={680} size={40}>TESTOSTERONE INFLUENCES:</Copy>
    <Copy top={900} width={680} size={39} line={1.2}>POSTURAL EXTENSION<br />MOVEMENT CONFIDENCE<br />VOCAL RESONANCE<br />AND EYE CONTACT TOLERANCE</Copy>
    <Pic name="testosterone-icon.png" top={680} left={752} width={286} height={229} />
    <TestosteroneGauge />
    <Copy top={1410} width={930} size={38}>THIS IS WHY HORMONAL HEALTH<br />CHANGES “PRESENCE” NOTICEABLY<br />EVEN WITHOUT MAJOR FACIAL DIFFERENCES</Copy>
    <Swipe />
  </Brand>
);

const NervousSystem: React.FC = () => (
  <Brand>
    <Title top={260} width={890} size={73}>NERVOUS SYSTEM<br />CONTROL</Title>
    <Rule top={435} left={72} width={900} />
    <Pic name="nervous-system.png" top={500} left={730} width={316} height={735} />
    <Copy top={500} width={650} size={40}>ONE THING ALMOST NOBODY<br />TALKS ABOUT</Copy>
    <Copy top={645} width={650} size={40}>IS STRESS TOLERANCE</Copy>
    <Copy top={790} width={650} size={40}>MEN WITH STRONGER PRESENCE</Copy>
    <Copy top={923} width={650} size={39} line={1.16}>USUALLY HAVE LOWER VISIBLE<br />SYMPATHETIC REACTIVITY</Copy>
    <Copy top={1110} width={650} size={39} line={1.18}>THEY MOVE SLOWER<br />BLINK LESS EXCESSIVELY<br />AND TOLERATE SILENCE BETTER</Copy>
    <Copy top={1384} width={910} size={39}>THIS SIGNALS CONTROL SUBCONSCIOUSLY</Copy>
    <Copy top={1525} width={920} size={39}>WHICH PEOPLE OFTEN INTERPRET AS DOMINANCE</Copy>
    <Swipe />
  </Brand>
);

const Movement: React.FC = () => (
  <Brand>
    <Title top={258} width={760} size={73}>MOVEMENT</Title>
    <Pic name="weightlifter-icon.png" top={235} left={796} width={235} height={226} />
    <Rule top={373} left={72} width={680} />
    <Copy top={445} width={690} size={39} line={1.2}>MASCULINITY IS STRONGLY<br />LINKED TO MOVEMENT PATTERNS</Copy>
    <Copy top={612} width={690} size={40}>SHARP, CONTROLLED MOVEMENT</Copy>
    <Copy top={754} width={690} size={39} line={1.18}>SIGNALS:<br />STRENGTH<br />COORDINATION<br />AND NEUROLOGICAL CONFIDENCE</Copy>
    <Pic name="engraved-athlete.png" top={694} left={756} width={268} height={507} />
    <Copy top={1001} width={690} size={39}>WHILE ERRATIC MOVEMENT</Copy>
    <Copy top={1140} width={690} size={39}>OFTEN SIGNALS UNCERTAINTY<br />SUBCONSCIOUSLY</Copy>
    <Copy top={1310} width={925} size={39}>THIS IS WHY TRAINING, POSTURE,<br />AND ATHLETICISM CHANGE PERCEPTION</Copy>
    <Copy top={1486} width={925} size={39}>BEYOND AESTHETICS ALONE</Copy>
    <Swipe />
  </Brand>
);

const SoundProfile: React.FC = () => (
  <svg style={{position: 'absolute', zIndex: 6, top: 460, right: 70}} width="226" height="232" viewBox="0 0 226 232" aria-hidden="true">
    <path d="M126 22 C79 15 47 43 42 88 L36 131 C33 154 45 170 64 170 H94 L105 204 H139 L123 163 C150 154 166 132 165 105 L162 67 C160 42 146 27 126 22Z" fill="#fffdf8" stroke={ink} strokeWidth="8" strokeLinejoin="round" />
    <path d="M127 104 C143 110 143 126 128 132 M145 92 C170 108 170 132 147 146 M165 78 C198 104 198 139 167 161" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" />
    <circle cx="118" cy="90" r="4" fill={ink} />
  </svg>
);

const VocalMechanics: React.FC = () => (
  <Brand>
    <Title top={265} width={950} size={76}>VOCAL MECHANICS</Title>
    <Rule top={375} left={72} width={900} />
    <Copy top={455} width={650} size={41}>VOICE MATTERS MASSIVELY TOO</Copy>
    <Copy top={600} width={650} size={40}>DEEPER, SLOWER SPEECH</Copy>
    <Copy top={738} width={650} size={40}>USUALLY SIGNALS:</Copy>
    <Copy top={865} width={650} size={39} line={1.18}>CALM NERVOUS SYSTEM<br />REGULATION<br />BREATH CONTROL<br />AND SOCIAL CONFIDENCE</Copy>
    <SoundProfile />
    <Pic name="speaker-icon.png" top={900} left={741} width={290} height={267} />
    <Copy top={1212} width={930} size={39}>FAST SPEECH AND VOCAL TIGHTNESS</Copy>
    <Copy top={1352} width={930} size={39}>OFTEN REDUCE PERCEIVED AUTHORITY<br />IMMEDIATELY</Copy>
    <Copy top={1530} width={930} size={39}>THIS IS WHY BREATHING MECHANICS<br />MATTER MORE THAN PEOPLE REALISE</Copy>
    <Swipe />
  </Brand>
);

const EyeContact: React.FC = () => (
  <Brand>
    <Title top={252} width={810} size={73}>EYE CONTACT &amp;<br />DOPAMINE</Title>
    <Rule top={428} left={72} width={650} />
    <Pic name="eye-contact-faces.png" top={468} left={704} width={340} height={262} />
    <Copy top={488} width={650} size={40}>STRONG EYE CONTACT ISN’T<br />JUST CONFIDENCE</Copy>
    <Copy top={640} width={650} size={40}>IT’S NEUROLOGICAL</Copy>
    <Copy top={785} width={930} size={40}>HIGHER DOPAMINE AND LOWER ANXIETY STATES</Copy>
    <Copy top={926} width={930} size={39}>OFTEN CREATE:</Copy>
    <Copy top={1055} width={930} size={39} line={1.18}>BETTER EYE ENGAGEMENT<br />MORE STABLE GAZE<br />AND REDUCED AVOIDANCE BEHAVIOUR</Copy>
    <Copy top={1322} width={930} size={39}>THIS CHANGES ATTRACTION QUICKLY</Copy>
    <Copy top={1465} width={930} size={39}>BECAUSE THE EYES HEAVILY INFLUENCE<br />PERCEIVED PRESENCE</Copy>
    <Swipe />
  </Brand>
);

const Summary: React.FC = () => (
  <Brand>
    <Title top={252} width={600} size={94}>SUMMARY</Title>
    <Pic name="color-checklist.png" top={217} left={704} width={300} height={382} />
    <Title top={646} width={950} size={83}>WHAT TO DO:</Title>
    <Copy top={827} width={970} size={41} line={1.18}>
      • IMPROVE SLEEP AND RECOVERY<br /><br />
      • TRAIN WITH INTENSITY<br /><br />
      • GET MORE SUNLIGHT<br /><br />
      • SLOW YOUR MOVEMENTS AND SPEECH SLIGHTLY<br /><br />
      • IMPROVE POSTURE AND BREATHING MECHANICS<br /><br />
      • STOP OVERSTIMULATING YOUR NERVOUS SYSTEM CONSTANTLY
    </Copy>
    <Swipe />
  </Brand>
);

const Closing: React.FC = () => (
  <Brand>
    <Copy top={380} left={55} width={970} size={53} align="center" line={1.12}>MASCULINE PRESENCE</Copy>
    <Copy top={550} left={55} width={970} size={49} align="center" line={1.12}>ISN’T JUST PERSONALITY</Copy>
    <Copy top={725} left={55} width={970} size={49} align="center" line={1.12}>IT’S THE VISIBLE OUTPUT</Copy>
    <Copy top={895} left={55} width={970} size={46} align="center" line={1.14}>OF YOUR NERVOUS SYSTEM<br />HORMONES<br />AND BEHAVIOURAL CONTROL</Copy>
    <AppCTA />
  </Brand>
);

export const PotentialAIMasculinePresenceCarousel102: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <QuickInsight key="2" />, <Testosterone key="3" />, <NervousSystem key="4" />, <Movement key="5" />, <VocalMechanics key="6" />, <EyeContact key="7" />, <Summary key="8" />, <Closing key="9" />];
  return slides[Math.min(Math.max(frame, 0), slides.length - 1)];
};
