import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post108/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,.08)'}} />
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
  <div style={{position: 'absolute', zIndex: 20, top: 1823, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 20, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>
);

const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header />{children}<Footer /></Paper>;

const Title: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; children: React.ReactNode}> = ({top, left = 70, width = 940, size = 76, align = 'left', line = 1.04, children}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color: ink, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.1}}>{children}</div>
);

const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; color?: string; children: React.ReactNode}> = ({top, left = 72, width = 900, size = 35, align = 'left', line = 1.13, color = ink, children}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 800, letterSpacing: 0.65}}>{children}</div>
);

const Art: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'}> = ({name, top, left, width, height, fit = 'contain'}) => (
  <Img src={asset(name)} style={{position: 'absolute', zIndex: 7, top, left, width, height, objectFit: fit}} />
);

const ScenePanel: React.FC<{top: number; left: number; width: number; height: number; children: React.ReactNode; tone?: 'cool' | 'warm' | 'green'}> = ({top, left, width, height, children, tone = 'cool'}) => {
  const background = tone === 'warm'
    ? 'linear-gradient(135deg,#f4e2ca 0%,#f9f4ea 40%,#9eafad 100%)'
    : tone === 'green'
      ? 'linear-gradient(135deg,#b9c9ae 0%,#e4e7d7 48%,#7e9274 100%)'
      : 'linear-gradient(135deg,#a6b8c0 0%,#e4ece8 46%,#81979b 100%)';
  return (
    <div style={{position: 'absolute', zIndex: 5, top, left, width, height, overflow: 'hidden', border: '4px solid rgba(255,255,255,.85)', boxShadow: '0 5px 16px rgba(30,27,24,.16)', background}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg,rgba(255,255,255,.25) 0 18%,transparent 18% 42%,rgba(255,255,255,.23) 42% 45%,transparent 45% 72%,rgba(255,255,255,.18) 72% 75%,transparent 75%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: '18%', background: 'linear-gradient(0deg,rgba(45,48,46,.34),transparent)'}} />
      {children}
    </div>
  );
};

const HeadProfile: React.FC = () => (
  <svg style={{position: 'absolute', zIndex: 7, top: 220, left: 595}} width="415" height="390" viewBox="0 0 415 390" aria-hidden="true">
    <path d="M226 32 C308 31 370 87 370 158 C370 198 348 225 343 255 C338 285 349 317 326 341 C306 363 280 361 248 361 L229 361 C219 335 203 322 183 315 C163 309 143 310 125 306 C106 302 94 292 91 277 C88 262 103 254 113 245 C98 237 90 227 95 216 C101 204 114 201 122 195 C132 185 134 167 132 148 C125 82 164 34 226 32Z" fill="none" stroke={ink} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M73 194 C50 207 48 231 68 244 M48 174 C12 196 12 241 48 263 M27 152 C-4 183 -3 255 27 285" fill="none" stroke={ink} strokeWidth="10" strokeLinecap="round" />
  </svg>
);

const Megaphone: React.FC = () => (
  <svg style={{position: 'absolute', zIndex: 7, top: 1448, left: 18}} width="225" height="190" viewBox="0 0 225 190" aria-hidden="true">
    <path d="M18 70 C67 69 105 58 157 29 L157 152 C107 122 67 111 18 110Z" fill="none" stroke={ink} strokeWidth="8" strokeLinejoin="round" />
    <path d="M24 112 L44 164 Q49 176 63 171 L76 166 L58 115 M176 59 L214 42 M178 90 L222 90 M176 121 L212 139" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Microphone: React.FC = () => (
  <svg style={{position: 'absolute', zIndex: 7, top: 1450, right: 34}} width="190" height="198" viewBox="0 0 190 198" aria-hidden="true">
    <rect x="67" y="15" width="56" height="103" rx="28" fill="none" stroke={ink} strokeWidth="8" />
    <path d="M43 81 C43 122 64 143 95 143 C126 143 147 122 147 81 M95 143 V177 M66 179 H124 M31 61 C17 79 17 101 31 119 M159 61 C173 79 173 101 159 119 M15 43 C-1 69 -1 112 15 137 M175 43 C191 69 191 112 175 137" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" />
  </svg>
);

const Swipe: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 9, top: 1650, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, color: '#55524e', fontFamily: serif, fontSize: 35, fontStyle: 'italic', fontWeight: 900}}>
    <span>SLIDE TO LEARN</span><svg width="150" height="34" viewBox="0 0 150 34" aria-hidden="true"><path d="M2 17 H132 M114 3 L132 17 L114 31" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
);

const QuickIcon: React.FC = () => (
  <svg style={{position: 'absolute', zIndex: 7, top: 220, right: 28}} width="205" height="230" viewBox="0 0 205 230" aria-hidden="true">
    <circle cx="82" cy="86" r="58" fill="#d7f1f2" stroke={ink} strokeWidth="8" /><path d="M67 112 C54 94 57 62 78 51 C99 40 119 55 120 78 C121 94 112 104 103 114 L103 132 H72Z" fill="#ffd23d" stroke={ink} strokeWidth="7" strokeLinejoin="round" /><path d="M68 81 H83 L91 64 L99 95 L109 79 H122" fill="none" stroke="#268ba2" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><path d="M120 126 L190 197 L173 215 L106 146" fill="#ae744b" stroke={ink} strokeWidth="7" strokeLinejoin="round" /><path d="M32 34 L21 18 M137 29 L151 13 M146 85 H166 M81 13 V2" stroke={ink} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

const FastDelivery: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 7, top: 250, right: 34, color: '#19465e', fontFamily: 'Arial, sans-serif', fontSize: 46, fontWeight: 900, fontStyle: 'italic', lineHeight: .92, textAlign: 'center', transform: 'rotate(-8deg)', letterSpacing: -1}}><span style={{textDecoration: 'underline'}}>FAST</span><br />DELIVERY</div>
);

const PauseIcon: React.FC = () => (
  <svg style={{position: 'absolute', zIndex: 7, top: 260, right: 72}} width="250" height="250" viewBox="0 0 250 250" aria-hidden="true"><circle cx="125" cy="125" r="106" fill="none" stroke={ink} strokeWidth="11" /><path d="M95 81 V169 M155 81 V169" stroke={ink} strokeWidth="18" strokeLinecap="round" /></svg>
);

const Checklist: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 7, top: 220, right: 64, width: 250, height: 300, borderRadius: 18, border: `6px solid ${ink}`, backgroundColor: '#f8f5ed', boxShadow: '6px 6px 0 #75c5d0', padding: '18px 19px', boxSizing: 'border-box'}}>
    {['#e94b45', '#60b884', '#5488c4', '#e2bd40'].map((c, i) => <div key={i} style={{display: 'flex', alignItems: 'center', height: 58, borderBottom: `3px solid ${ink}`, gap: 15}}><div style={{width: 39, height: 39, backgroundColor: c, border: `4px solid ${ink}`, borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 27, fontWeight: 900, color: ink}}>✓</div><div style={{height: 5, width: 118, backgroundColor: ink}} /></div>)}
  </div>
);

const Cover: React.FC = () => <Brand>
  <ScenePanel top={205} left={48} width={505} height={360} tone="cool"><Img src={asset('podcast-man.png')} style={{position: 'absolute', zIndex: 6, inset: 0, width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center bottom'}} /></ScenePanel>
  <HeadProfile />
  <Title top={610} left={42} width={996} size={76} align="center" line={1.02}>THE <span style={{color: red}}>SPEED YOU</span><br /><span style={{color: red}}>SPEAK</span> CHANGES<br />HOW<br />ATTRACTIVE YOU<br />ARE</Title>
  <div style={{position: 'absolute', zIndex: 6, top: 1218, left: 162, width: 756, height: 4, backgroundColor: ink}} /><div style={{position: 'absolute', zIndex: 6, top: 1207, left: 532, width: 24, height: 24, borderRadius: 20, backgroundColor: ink}} />
  <Copy top={1267} left={155} width={770} size={43} align="center" line={1.15}><i>AND MOST PEOPLE<br />DONT REALISE</i></Copy>
  <Megaphone /><Microphone /><Swipe />
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={263} width={700} size={80}>QUICK INSIGHT</Title><div style={{position: 'absolute', zIndex: 7, top: 377, left: 72, width: 685, height: 4, backgroundColor: ink}} /><QuickIcon />
  <Copy top={490} width={470} size={34} line={1.12}>PEOPLE DON’T JUST JUDGE<br />YOUR WORDS<br /><br />THEY JUDGE:<br /><br />TEMPO<br />PAUSES<br />RHYTHM<br />AND VOCAL CONTROL</Copy>
  <ScenePanel top={510} left={560} width={468} height={330} tone="cool">
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 74, background: 'linear-gradient(0deg,rgba(43,51,53,.45),transparent)'}} />
    <svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1}} viewBox="0 0 468 330" aria-hidden="true"><g fill="#566164" opacity=".72"><ellipse cx="44" cy="289" rx="42" ry="55"/><ellipse cx="119" cy="297" rx="37" ry="53"/><ellipse cx="391" cy="296" rx="44" ry="56"/><ellipse cx="454" cy="288" rx="36" ry="51"/></g><path d="M33 42 V250 M170 0 V255 M304 0 V253 M427 0 V250" stroke="rgba(255,255,255,.45)" strokeWidth="8"/></svg>
    <Img src={asset('conference-presenter.png')} style={{position: 'absolute', zIndex: 3, right: -10, bottom: -12, width: 312, height: 320, objectFit: 'contain', objectPosition: 'center bottom'}} />
  </ScenePanel>
  <Copy top={990} width={485} size={33} line={1.12}>YOUR SPEECH PATTERN<br />SIGNALS:<br /><br />CONFIDENCE<br />STRESS LEVEL<br />SOCIAL DOMINANCE<br />AND EMOTIONAL<br />REGULATION</Copy>
  <Art name="cartoon-male-speaker.png" top={1010} left={622} width={420} height={430} />
  <Copy top={1478} width={860} size={34}>BEFORE PEOPLE EVEN PROCESS<br />THE CONTENT</Copy><Swipe />
</Brand>;

const FastSpeech: React.FC = () => <Brand>
  <Title top={277} width={650} size={88}>FAST SPEACH</Title><FastDelivery />
  <Copy top={468} width={620} size={34} line={1.12}>SPEAKING TOO FAST IS OFTEN<br />LINKED TO<br /><br />HIGHER SYMPATHETIC<br />ACTIVATION<br /><br />YOUR BRAIN STARTS<br />OUTRUNNING YOUR BREATHING<br /><br />WHICH CREATES:<br /><br />RUSHED DELIVERY<br />REDUCED VOCAL DEPTH<br />AND LESS PERCEIVED AUTHORITY</Copy>
  <Art name="singer-bw.png" top={954} left={660} width={380} height={570} />
  <Copy top={1250} width={620} size={33} line={1.12}>THIS IS WHY ANXIOUS PEOPLE<br />OFTEN SPEAK QUICKLY<br />WITHOUT REALISING IT<br /><br />SLOWING DOWN SLIGHTLY<br />INSTANTLY CHANGES PRESENCE</Copy><Swipe />
</Brand>;

const Pauses: React.FC = () => <Brand>
  <Title top={278} width={680} size={79}>PAUSES &amp;<br />PERCEPTION</Title><PauseIcon />
  <Copy top={552} width={930} size={36} line={1.14}>ONE THING ALMOST NOBODY TALKS<br />ABOUT<br /><br />IS STRATEGIC SILENCE<br /><br />PEOPLE WITH STRONG PRESENCE<br />USUALLY TOLERATE PAUSES<br />COMFORTABLY<br /><br />BECAUSE THEY DON’T FEEL PRESSURE<br />TO CONSTANTLY FILL SPACE<br /><br />THAT CALM PACING SIGNALS<br />CONFIDENCE SUBCONSCIOUSLY<br /><br />WHICH IS WHY CONTROLLED SPEECH<br />OFTEN FEELS MORE ATTRACTIVE<br />IMMEDIATELY</Copy><Swipe />
</Brand>;

const VocalDepth: React.FC = () => <Brand>
  <Title top={270} width={730} size={78}>VOCAL DEPTH &amp;<br />BREATHING</Title>
  <Copy top={548} width={630} size={34} line={1.1}>SPEECH TEMPO ALSO AFFECTS<br />VOCAL TONE<br /><br />FAST SPEECH USUALLY MEANS:<br /><br />SHALLOWER BREATHING<br />MORE THROAT TENSION<br />AND LESS RESONANCE<br /><br />SLOWER SPEECH NATURALLY<br />ALLOWS:<br /><br />DEEPER BREATH SUPPORT<br />MORE VOCAL FULLNESS<br />AND BETTER ARTICULATION<br /><br />ESPECIALLY IN MEN</Copy>
  <Art name="voice-mouth.png" top={315} left={786} width={235} height={290} />
  <Art name="vocal-tract.png" top={1000} left={752} width={300} height={535} />
  <Swipe />
</Brand>;

const WomensSpeech: React.FC = () => <Brand>
  <Title top={264} width={800} size={78}>WOMENS SPEECH<br />TEMPO</Title>
  <Copy top={512} width={550} size={34} line={1.1}>FOR WOMEN<br /><br />SLIGHTLY SLOWER, CALMER<br />SPEECH<br /><br />IS OFTEN PERCEIVED AS:<br /><br />MORE EMOTIONALLY<br />GROUNDED<br />MORE ELEGANT<br />AND MORE SOCIALLY<br />CONFIDENT<br /><br />VERY RUSHED SPEECH<br />PATTERNS<br /><br />TEND TO CREATE NERVOUS<br />ENERGY INSTEAD<br /><br />REGARDLESS OF APPEARANCE</Copy>
  <Art name="cartoon-woman-speaker.png" top={470} left={692} width={350} height={390} />
  <ScenePanel top={1014} left={655} width={380} height={340} tone="warm">
    <svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1}} viewBox="0 0 380 340" aria-hidden="true"><g fill="#596166" opacity=".68"><ellipse cx="40" cy="315" rx="46" ry="55"/><ellipse cx="108" cy="321" rx="38" ry="50"/><ellipse cx="286" cy="321" rx="43" ry="53"/><ellipse cx="358" cy="314" rx="42" ry="55"/></g><path d="M48 0 V264 M176 0 V257 M316 0 V260" stroke="rgba(255,255,255,.45)" strokeWidth="7"/></svg>
    <Img src={asset('woman-presenter.png')} style={{position: 'absolute', zIndex: 3, right: 32, bottom: -8, width: 292, height: 340, objectFit: 'contain', objectPosition: 'center bottom'}} />
  </ScenePanel><Swipe />
</Brand>;

const SocialDominance: React.FC = () => <Brand>
  <Title top={270} width={610} size={78}>SOCIAL<br />DOMINANCE<br />SIGNALS</Title>
  <ScenePanel top={290} left={635} width={400} height={290} tone="green">
    <Img src={asset('social-group.png')} style={{position: 'absolute', zIndex: 3, inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center'}} />
  </ScenePanel>
  <Copy top={640} width={660} size={35} line={1.12}>HIGH-STATUS PEOPLE RARELY<br />RUSH SPEECH<br /><br />BECAUSE URGENCY<br />SUBCONSCIOUSLY SIGNALS<br />PRESSURE<br /><br />CONTROLLED TEMPO SIGNALS:<br /><br />CERTAINTY<br />EMOTIONAL REGULATION<br />AND COMFORT IN SOCIAL<br />ENVIRONMENTS<br /><br />THIS CHANGES HOW PEOPLE<br />PERCEIVE ATTRACTIVENESS<br /><br />FAR MORE THAN MOST REALISE</Copy><Swipe />
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={260} width={600} size={94}>SUMMARY</Title><Checklist />
  <Title top={580} width={970} size={72}>WHAT TO DO:</Title>
  <Copy top={760} width={940} size={39} line={1.1}>• SLOW YOUR SPEECH DOWN<br />  SLIGHTLY<br /><br />• PAUSE MORE BETWEEN THOUGHTS<br /><br />• BREATHE LOWER INTO THE<br />  DIAPHRAGM<br /><br />• STOP TRYING TO FILL EVERY<br />  SILENCE<br /><br />• FOCUS ON RHYTHM, NOT<br />  JUST WORDS</Copy><Swipe />
</Brand>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 7, top: 1280, left: 435, width: 210, height: 205, borderRadius: 40, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 152, height: 168, objectFit: 'contain'}} /></div>
  <Copy top={1502} left={45} width={990} size={43} align="center" line={1.12}>DOWNLOAD<br /><span style={{fontSize: 51, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</>;

const Closing: React.FC = () => <Brand>
  <Copy top={388} left={90} width={900} size={49} align="center" line={1.18}>YOUR SPEECH PATTERN REFLECTS<br />YOUR NERVOUS SYSTEM STATE<br /><br />MORE THAN YOUR VOCABULARY<br />EVER WILL<br /><br />CONTROL YOUR TEMPO<br /><br />AND PEOPLE PERCEIVE YOU<br />DIFFERENTLY INSTANTLY</Copy><AppCTA />
</Brand>;

export const PotentialAISpeechTempoCarousel108: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [Cover, QuickInsight, FastSpeech, Pauses, VocalDepth, WomensSpeech, SocialDominance, Summary, Closing];
  const Slide = slides[frame] ?? Cover;
  return <Slide />;
};
