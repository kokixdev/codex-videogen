import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post110/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,.08)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 20, top: 88, left: 62, right: 62, display: 'flex', justifyContent: 'space-between', color: grey, fontFamily: serif, fontSize: 23, lineHeight: 1.06, fontWeight: 900, letterSpacing: 1.5}}>
    <span>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);

const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1823, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 20, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>;
const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header />{children}<Footer /></Paper>;

const Title: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; children: React.ReactNode}> = ({top, left = 70, width = 940, size = 78, align = 'left', line = 1.04, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color: ink, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.1}}>{children}</div>;
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; color?: string; children: React.ReactNode}> = ({top, left = 72, width = 900, size = 35, align = 'left', line = 1.13, color = ink, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 800, letterSpacing: 0.65}}>{children}</div>;
const Art: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 7}) => <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />;

const ScenePanel: React.FC<{top: number; left: number; width: number; height: number; children: React.ReactNode; tone?: 'cool' | 'warm' | 'green'}> = ({top, left, width, height, children, tone = 'cool'}) => {
  const background = tone === 'warm' ? 'linear-gradient(135deg,#f0dfca 0%,#f4f1e8 50%,#9eaf9c 100%)' : tone === 'green' ? 'linear-gradient(135deg,#c4d0b5 0%,#e4e8d8 50%,#80947b 100%)' : 'linear-gradient(135deg,#b6c7c5 0%,#e8eee8 50%,#90a09b 100%)';
  return <div style={{position: 'absolute', zIndex: 5, top, left, width, height, overflow: 'hidden', border: '4px solid rgba(255,255,255,.9)', boxShadow: '0 5px 16px rgba(30,27,24,.15)', background}}>{children}</div>;
};

const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 9, top: 1650, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, color: '#55524e', fontFamily: serif, fontSize: 35, fontStyle: 'italic', fontWeight: 900}}><span>SLIDE TO LEARN</span><svg width="150" height="34" viewBox="0 0 150 34" aria-hidden="true"><path d="M2 17 H132 M114 3 L132 17 L114 31" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg></div>;

const SpeechCheck: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 285, left: 565}} width="460" height="440" viewBox="0 0 460 440" aria-hidden="true">
  <path d="M90 32 C34 41 18 100 22 161 C25 203 40 226 47 248 L34 312 L99 309 C145 344 228 336 270 298 C303 269 315 218 308 155 C300 78 251 27 174 25Z" fill="none" stroke={ink} strokeWidth="13" strokeLinejoin="round" />
  <path d="M188 231 C215 241 240 257 253 279" fill="none" stroke={ink} strokeWidth="11" strokeLinecap="round" /><path d="M325 52 C325 22 354 8 391 8 C429 8 450 26 450 57 C450 87 434 105 402 106 L390 132 L373 107 C341 104 325 84 325 52Z" fill="none" stroke={ink} strokeWidth="12" strokeLinejoin="round" /><path d="M362 56 L379 74 L413 38" fill="none" stroke={ink} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" /><path d="M330 217 C351 207 361 193 362 173 M352 232 C379 219 395 197 396 169 M376 248 C408 228 426 200 427 170" fill="none" stroke={ink} strokeWidth="10" strokeLinecap="round" />
</svg>;

const LungsIcon: React.FC = () => <Art name="lungs-bw.png" top={1045} left={740} width={300} height={330} />;

const Clock: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 252, right: 42}} width="238" height="238" viewBox="0 0 238 238" aria-hidden="true"><circle cx="119" cy="119" r="103" fill="none" stroke={ink} strokeWidth="12"/><path d="M119 54 V119 L161 96" fill="none" stroke={ink} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/><path d="M119 34 V43 M119 195 V204 M34 119 H44 M194 119 H204" stroke={ink} strokeWidth="11" strokeLinecap="round"/></svg>;

const Molecule: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 250, right: 24}} width="275" height="240" viewBox="0 0 310 270" aria-hidden="true">
  <g fill="none" stroke="#247398" strokeWidth="7" strokeLinejoin="round"><path d="M20 132 L68 105 L114 132 L114 187 L68 213 L20 187Z"/><path d="M114 132 L161 105 L209 132 L209 187 L161 213 L114 187Z"/><path d="M161 105 L161 50 L209 23 L256 50 L256 105 L209 132"/><path d="M256 50 L286 33"/><path d="M20 132 L3 111"/></g>
  <g fill="#247398" fontFamily="Arial,sans-serif" fontSize="24" fontWeight="700"><text x="213" y="24">CH₃</text><text x="254" y="50">OH</text><text x="63" y="88">CH₃</text><text x="0" y="104">O</text></g>
  <text x="33" y="255" fill="#247398" fontFamily="Arial,sans-serif" fontSize="28" fontWeight="700">Testosterone</text>
</svg>;

const Cover: React.FC = () => <Brand>
  <ScenePanel top={205} left={48} width={480} height={480} tone="green"><Img src={asset('cover-neck-profile.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center'}} /></ScenePanel>
  <SpeechCheck />
  <Title top={750} left={52} width={976} size={76} align="center" line={1.03}>MOST PEOPLE<br />SHOULD SOUND<br /><span style={{color: red}}>DEEPER</span> THAN<br />THEY DO</Title>
  <div style={{position: 'absolute', zIndex: 6, top: 1198, left: 162, width: 756, height: 4, backgroundColor: ink}} /><div style={{position: 'absolute', zIndex: 6, top: 1187, left: 532, width: 24, height: 24, borderRadius: 20, backgroundColor: ink}} />
  <Copy top={1250} left={120} width={840} size={43} align="center"><i>IT’S NOT JUST GENETICS</i></Copy>
  <svg style={{position: 'absolute', zIndex: 7, top: 1435, left: 5}} width="320" height="180" viewBox="0 0 320 180" aria-hidden="true"><path d="M5 90 H315 M20 75 V105 M45 57 V123 M70 36 V144 M95 52 V128 M120 69 V111 M145 80 V100" stroke={ink} strokeWidth="9" strokeLinecap="round"/></svg>
  <svg style={{position: 'absolute', zIndex: 7, top: 1435, right: 5}} width="320" height="180" viewBox="0 0 320 180" aria-hidden="true"><path d="M5 90 H315 M20 75 V105 M45 57 V123 M70 36 V144 M95 52 V128 M120 69 V111 M145 80 V100" stroke={ink} strokeWidth="9" strokeLinecap="round" transform="translate(320 0) scale(-1 1)"/></svg>
  <Swipe />
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={260} width={700} size={80}>QUICK INSIGHT</Title><div style={{position: 'absolute', zIndex: 7, top: 374, left: 72, width: 685, height: 4, backgroundColor: ink}} />
  <Art name="quick-insight-icon.png" top={195} left={805} width={230} height={260} />
  <Copy top={485} width={600} size={33} line={1.12}>A DEEP VOICE ISN’T ONLY<br />ABOUT VOCAL CORDS<br /><br />IT’S ALSO AFFECTED BY:<br /><br />BREATHING MECHANICS<br />POSTURE<br />MUSCLE TENSION<br />AND RESONANCE<br /><br />MOST PEOPLE SPEAK<br />FROM THE THROAT<br /><br />INSTEAD OF THE BODY<br /><br />WHICH MAKES THE VOICE<br />SOUND THINNER<br />AUTOMATICALLY</Copy>
  <Art name="voice-airway-profile.png" top={600} left={690} width={340} height={430} />
  <Art name="blue-throat.png" top={1040} left={730} width={305} height={450} />
  <Swipe />
</Brand>;

const BreathingMechanics: React.FC = () => <Brand>
  <Title top={260} width={670} size={78}>BREATHING<br />MECHANICS</Title>
  <Art name="breathing-pair.png" top={230} left={645} width={395} height={300} />
  <Copy top={585} width={620} size={32} line={1.11}>YOUR VOICE SITS ON TOP OF<br />YOUR BREATHING PATTERN<br /><br />SHALLOW CHEST BREATHING<br />CREATES:<br /><br />NECK TENSION<br />REDUCED AIRFLOW CONTROL<br />AND TIGHTER VOCAL<br />PRODUCTION<br /><br />THIS USUALLY RAISES VOCAL<br />PITCH SLIGHTLY<br /><br />AND REDUCES RESONANCE<br /><br />LEARNING DIAPHRAGMATIC<br />BREATHING ALONE<br /><br />CAN NOTICEABLY DEEPEN<br />VOCAL QUALITY</Copy>
  <LungsIcon /><Swipe />
</Brand>;

const ThroatTension: React.FC = () => <Brand>
  <Title top={285} width={930} size={78}>THROAT TENSION</Title>
  <Copy top={520} width={850} size={34} line={1.12}>ONE THING ALMOST NOBODY<br />REALISES<br /><br />IS HOW MUCH STRESS<br />AFFECTS THE VOICE<br /><br />CHRONIC TENSION AROUND:<br /><br />THE JAW<br />NECK<br />AND LARYNX<br /><br />RESTRICTS RESONANCE<br /><br />THIS CREATES THAT STRAINED<br />“HIGH” SOUND<br /><br />EVEN IN PEOPLE CAPABLE OF<br />SOUNDING DEEPER<br />NATURALLY</Copy>
  <Art name="throat-tension.png" top={900} left={690} width={365} height={330} />
  <Swipe />
</Brand>;

const PostureResonance: React.FC = () => <Brand>
  <Title top={270} width={650} size={80}>POSTURE &amp;<br />RESONANCE</Title>
  <Copy top={555} width={620} size={33} line={1.12}>FORWARD HEAD POSTURE<br />CHANGES VOCAL MECHANICS<br />TOO<br /><br />IT COMPRESSES THE AIRWAY<br /><br />AND ALTERS HOW SOUND<br />RESONATES THROUGH THE<br />THROAT AND CHEST<br /><br />GOOD POSTURE IMPROVES:<br /><br />AIRFLOW<br />PROJECTION<br />AND VOCAL DEPTH<br /><br />SURPRISINGLY FAST</Copy>
  <Art name="posture-check-bw.png" top={960} left={690} width={365} height={510} />
  <Swipe />
</Brand>;

const SpeechTempo: React.FC = () => <Brand>
  <Title top={280} width={680} size={82}>SPEECH TEMPO</Title><Clock />
  <Copy top={520} width={600} size={34} line={1.12}>PEOPLE WITH DEEPER<br />SOUNDING VOICES<br /><br />USUALLY SPEAK SLOWER TOO<br /><br />FAST SPEECH REDUCES<br />BREATH CONTROL<br /><br />AND INCREASES VOCAL<br />TIGHTNESS<br /><br />SLOWER PACING ALLOWS:<br /><br />MORE RESONANCE<br />BETTER PROJECTION<br />AND LOWER VOCAL<br />PERCEPTION<br /><br />EVEN WITHOUT CHANGING<br />PITCH DRAMATICALLY</Copy>
  <Art name="phone-speaker.png" top={790} left={695} width={345} height={560} />
  <Swipe />
</Brand>;

const HormonesDevelopment: React.FC = () => <Brand>
  <Title top={270} width={720} size={78}>HORMONES &amp;<br />DEVELOPMENT</Title><Molecule />
  <Copy top={580} width={920} size={34} line={1.12}>TESTOSTERONE INFLUENCES<br />VOCAL CORD DEVELOPMENT<br /><br />ESPECIALLY DURING PUBERTY<br /><br />BUT AFTER THAT<br /><br />MOST DIFFERENCES COME<br />FROM MECHANICS AND VOCAL<br />HABITS<br /><br />NOT EVERYONE CAN SOUND<br />EXTREMELY DEEP<br /><br />BUT MOST PEOPLE ARE<br />OPERATING FAR ABOVE THEIR<br />NATURAL BASELINE</Copy><Swipe />
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={260} width={600} size={94}>SUMMARY</Title><Art name="summary-checklist.png" top={205} left={760} width={270} height={310} />
  <Title top={565} width={970} size={72}>WHAT TO DO:</Title>
  <Copy top={740} width={950} size={39} line={1.12}>• BREATHE LOWER INTO THE<br />  DIAPHRAGM<br /><br />• REDUCE JAW AND NECK<br />  TENSION<br /><br />• IMPROVE POSTURE<br /><br />• SLOW YOUR SPEECH<br />  SLIGHTLY<br /><br />• STOP FORCING A “DEEP<br />  VOICE” ARTIFICIALLY</Copy><Swipe />
</Brand>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 7, top: 1280, left: 435, width: 210, height: 205, borderRadius: 40, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 152, height: 168, objectFit: 'contain'}} /></div>
  <Copy top={1502} left={45} width={990} size={43} align="center" line={1.12}>DOWNLOAD<br /><span style={{fontSize: 51, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</>;

const Closing: React.FC = () => <Brand>
  <Copy top={405} left={85} width={910} size={49} align="center" line={1.18}>YOUR VOICE REFLECTS<br /><br />YOUR BREATHING<br />POSTURE<br />AND NERVOUS SYSTEM STATE<br /><br />FAR MORE THAN<br />PEOPLE REALISE</Copy><AppCTA />
</Brand>;

export const PotentialAIDeepVoiceCarousel110: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [Cover, QuickInsight, BreathingMechanics, ThroatTension, PostureResonance, SpeechTempo, HormonesDevelopment, Summary, Closing];
  const Slide = slides[frame] ?? Cover;
  return <Slide />;
};
