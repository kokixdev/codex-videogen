import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post104/${name}`);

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
  <div style={{position: 'absolute', zIndex: 20, top: 1823, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 20, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>
);

const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header />{children}<Footer /></Paper>;

const Title: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; children: React.ReactNode}> = ({top, left = 70, width = 940, size = 76, align = 'left', line = 1.04, children}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color: ink, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 1.1}}>{children}</div>
);

const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; color?: string; weight?: number; children: React.ReactNode}> = ({top, left = 72, width = 930, size = 40, align = 'left', line = 1.14, color = ink, weight = 900, children}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: weight, letterSpacing: 0.2}}>{children}</div>
);

const Pic: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; position?: string; z?: number}> = ({name, top, left, width, height, fit = 'contain', position = 'center', z = 6}) => (
  <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit, objectPosition: position}} />
);

const Tile: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; position?: string; background?: string}> = ({name, top, left, width, height, fit = 'cover', position = 'center', background = '#ded7ca'}) => (
  <div style={{position: 'absolute', zIndex: 5, top, left, width, height, overflow: 'hidden', background, border: '1px solid rgba(35,31,28,0.18)', boxShadow: '0 5px 16px rgba(30,27,24,0.12)'}}>
    <Img src={asset(name)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: fit, objectPosition: position}} />
  </div>
);

const Swipe: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 18, top: 1705, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, color: ink, fontFamily: serif, fontSize: 32, fontWeight: 900, fontStyle: 'italic', letterSpacing: 1}}>
    SLIDE TO LEARN
    <svg width="88" height="42" viewBox="0 0 88 42" aria-hidden="true"><path d="M4 21 H74 M57 5 L75 21 L57 37" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </div>
);

const Rule: React.FC<{top: number; left: number; width: number}> = ({top, left, width}) => (
  <div style={{position: 'absolute', zIndex: 7, top, left, width, height: 5, backgroundColor: ink}}><div style={{position: 'absolute', top: -7, left: 'calc(50% - 9px)', width: 19, height: 19, borderRadius: '50%', backgroundColor: ink}} /></div>
);

const SeasonPhotos: React.FC = () => {
  const cells = [
    {photo: 'dawn.png', label: 'dawn', color: '#25a9c5'},
    {photo: 'sunrise.png', label: 'sunrise', color: '#c61967'},
    {photo: 'sunset.png', label: 'sunset', color: '#d65037'},
    {photo: 'dusk.png', label: 'dusk', color: '#079d9d'},
  ];
  return <>
    {cells.map((cell, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 48 + col * 231;
      const y = 215 + row * 222;
      return <React.Fragment key={cell.label}>
        <Tile name={cell.photo} top={y} left={x} width={226} height={166} />
        <div style={{position: 'absolute', zIndex: 6, top: y + 167, left: x, width: 226, height: 48, backgroundColor: cell.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'Arial, sans-serif', fontSize: 23, fontWeight: 700}}>{cell.label}</div>
      </React.Fragment>;
    })}
  </>;
};

const MagnifierBulb: React.FC = () => (
  <svg style={{position: 'absolute', zIndex: 6, top: 205, right: 35}} width="230" height="250" viewBox="0 0 230 250" aria-hidden="true">
    <circle cx="94" cy="88" r="68" fill="#d9f3f4" stroke={ink} strokeWidth="8" />
    <path d="M78 124 C56 101 60 62 86 48 C111 35 138 52 139 81 C140 101 128 114 119 125 L119 145 L81 145Z" fill="#ffd235" stroke={ink} strokeWidth="7" strokeLinejoin="round" />
    <path d="M86 86 H101 L108 70 L115 103 L124 84 H137" fill="none" stroke="#288ea8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M86 151 H116 M89 162 H113" stroke={ink} strokeWidth="6" strokeLinecap="round" />
    <path d="M143 136 L207 200 L187 220 L126 159" fill="#b67749" stroke={ink} strokeWidth="7" strokeLinejoin="round" />
    <path d="M55 26 L45 10 M143 25 L155 9 M164 83 H184 M95 5 V-5" stroke={ink} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

const DividerTitle: React.FC<{top: number; children: React.ReactNode}> = ({top, children}) => <>
  <Title top={top} width={940} size={83}>{children}</Title>
</>;

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 7, top: 1190, left: 424, width: 232, height: 220, borderRadius: 44, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 166, height: 184, objectFit: 'contain'}} />
    </div>
    <Copy top={1440} left={35} width={1010} size={45} align="center" line={1.12}>DOWNLOAD<br /><span style={{fontSize: 56, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
  </>
);

const Cover: React.FC = () => (
  <Brand>
    <SeasonPhotos />
    <Pic name="circadian-cycle.png" top={210} left={540} width={480} height={480} />
    <div style={{position: 'absolute', zIndex: 9, top: 421, left: 700, width: 170, height: 54, borderRadius: 10, backgroundColor: 'rgba(235,247,246,0.96)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#113f4b', fontFamily: serif, fontSize: 19, fontWeight: 900, lineHeight: 1.02, textAlign: 'center'}}>CIRCADIAN<br />RHYTHM</div>
    <Title top={680} left={24} width={1032} size={70} align="center" line={1.02}>
      YOUR BODY HAS<br />A <span style={{color: red}}>BUILT IN CLOCK</span><br />AND IT CONTROLS<br />YOUR APPEARANCE
    </Title>
    <Rule top={1004} left={162} width={756} />
    <Copy top={1064} left={106} width={868} size={47} align="center" line={1.12}><i>ALOT MORE THAN YOU<br />THINK!</i></Copy>
    <svg style={{position: 'absolute', zIndex: 5, top: 1402, left: 40}} width="190" height="172" viewBox="0 0 190 172" aria-hidden="true">
      <circle cx="86" cy="86" r="56" fill="#eef6ed" stroke="#2c5360" strokeWidth="8" />
      <path d="M86 48 V86 L113 101" fill="none" stroke="#2c5360" strokeWidth="9" strokeLinecap="round" />
      <circle cx="86" cy="86" r="8" fill="#f6c93f" />
      <path d="M34 37 A70 70 0 0 1 145 38 M146 38 L130 34 M146 38 L143 21 M137 135 A70 70 0 0 1 25 132 M25 132 L42 136 M25 132 L29 149" fill="none" stroke="#279bb5" strokeWidth="8" strokeLinecap="round" />
      <path d="M34 21 L43 13 M137 152 L147 143" stroke="#f5cc3e" strokeWidth="11" strokeLinecap="round" />
    </svg>
    <svg style={{position: 'absolute', zIndex: 5, top: 1416, right: 45}} width="175" height="160" viewBox="0 0 175 160" aria-hidden="true">
      <circle cx="86" cy="80" r="66" fill="#fffdf8" stroke="#171717" strokeWidth="8" />
      <path d="M86 37 V80 L111 93" fill="none" stroke="#171717" strokeWidth="7" strokeLinecap="round" />
      <circle cx="86" cy="80" r="6" fill="#171717" />
      <path d="M85 18 V28 M142 80 H151 M85 132 V142 M28 80 H19" stroke="#171717" strokeWidth="5" strokeLinecap="round" />
      <path d="M58 111 Q85 83 114 111 L110 122 H62Z" fill="#171717" />
      <circle cx="85" cy="91" r="9" fill="#171717" />
    </svg>
    <Swipe />
  </Brand>
);

const QuickInsight: React.FC = () => (
  <Brand>
    <Title top={246} width={760} size={82}>QUICK INSIGHT</Title>
    <div style={{position: 'absolute', zIndex: 7, top: 361, left: 72, width: 682, height: 4, backgroundColor: ink}} />
    <MagnifierBulb />
    <Copy top={462} width={855} size={40}>YOUR CIRCADIAN RHYTHM<br />REGULATES:</Copy>
    <Copy top={580} width={650} size={41} line={1.19}>CORTISOL<br />DOPAMINE<br />TESTOSTERONE<br />GROWTH HORMONE<br />BODY TEMPERATURE<br />AND RECOVERY TIMING</Copy>
    <Pic name="molecule.png" top={655} left={720} width={200} height={170} />
    <Pic name="sun-icon.png" top={715} left={882} width={150} height={150} />
    <Copy top={1014} width={680} size={40}>SO WHEN IT BECOMES<br />DISRUPTED</Copy>
    <Copy top={1167} width={660} size={40}>YOUR APPEARANCE<br />CHANGES SURPRISINGLY<br />FAST</Copy>
    <Pic name="nervous-system.png" top={1050} left={741} width={260} height={420} />
    <Copy top={1511} width={930} size={40}>ESPECIALLY IN THE FACE</Copy>
    <Swipe />
  </Brand>
);

const MorningLight: React.FC = () => (
  <Brand>
    <Pic name="sun-icon.png" top={195} left={855} width={165} height={165} z={4} />
    <Title top={246} width={850} size={78}>MORNING LIGHT<br />SIGNALLING</Title>
    <Copy top={454} width={940} size={38}>ONE OF THE MOST IMPORTANT<br />SIGNALS</Copy>
    <Copy top={563} width={940} size={38}>IS MORNING SUNLIGHT EXPOSURE</Copy>
    <Copy top={651} width={940} size={38}>NATURAL LIGHT HITTING THE EYES<br />EARLY IN THE DAY</Copy>
    <Tile name="sunrise-tile.png" top={916} left={685} width={350} height={220} />
    <Copy top={778} width={600} size={38}>HELPS REGULATE:</Copy>
    <Copy top={867} width={600} size={38} line={1.16}>DOPAMINE PRODUCTION<br />CORTISOL TIMING<br />AND MELATONIN RELEASE LATER<br />AT NIGHT</Copy>
    <Copy top={1118} width={920} size={38}>WITHOUT THIS SIGNAL</Copy>
    <Copy top={1202} width={920} size={38}>YOUR NERVOUS SYSTEM TIMING<br />STARTS DRIFTING</Copy>
    <Copy top={1352} width={930} size={38}>WHICH AFFECTS ENERGY AND<br />APPEARANCE QUICKLY</Copy>
    <Swipe />
  </Brand>
);

const CortisolTiming: React.FC = () => (
  <Brand>
    <DividerTitle top={248}>CORTISOL TIMING</DividerTitle>
    <Copy top={445} width={920} size={38}>CORTISOL ITSELF ISN’T BAD</Copy>
    <Copy top={522} width={920} size={38}>THE TIMING MATTERS</Copy>
    <Copy top={602} width={730} size={38}>HEALTHY CORTISOL SHOULD<br />PEAK EARLIER IN THE DAY</Copy>
    <Copy top={708} width={730} size={38}>THEN GRADUALLY DECLINE</Copy>
    <Copy top={785} width={660} size={38}>BUT CIRCADIAN DISRUPTION<br />OFTEN CREATES:</Copy>
    <Pic name="cortisol-gauge.png" top={822} left={782} width={226} height={190} />
    <Copy top={947} left={801} width={188} size={20} align="center" color="#fffdf8">CORTISOL</Copy>
    <Copy top={1014} width={690} size={38} line={1.16}>HIGH NIGHTTIME CORTISOL<br />POOR SLEEP QUALITY<br />AND CHRONIC SYMPATHETIC<br />ACTIVATION</Copy>
    <Copy top={1215} width={920} size={38}>THIS IS WHY PEOPLE CAN LOOK:</Copy>
    <Copy top={1300} width={720} size={38} line={1.17}>MORE TIRED<br />MORE INFLAMED<br />AND MORE TENSE OVER TIME</Copy>
    <svg style={{position: 'absolute', zIndex: 6, top: 1394, right: 55}} width="230" height="196" viewBox="0 0 230 196" aria-hidden="true">
      <g fill="none" stroke="#171717" strokeWidth="5" strokeLinejoin="round">
        <path d="M20 132 L55 91 L95 91 L122 62 L160 62 L191 93 L171 134 L136 147 L95 139 L66 161 L37 154Z" />
        <path d="M55 91 L66 124 L95 139 M95 91 L95 139 M122 62 L121 104 L95 139 M160 62 L158 105 L121 104 M158 105 L191 93 M66 124 L37 154" />
        <path d="M25 127 L10 121 M188 92 L204 82 M122 62 L121 43" />
      </g>
      <g fill={ink} fontFamily="Georgia, serif" fontSize="15" fontWeight="700"><text x="1" y="119">O</text><text x="114" y="35">OH</text><text x="196" y="78">CH₃</text></g>
    </svg>
    <Swipe />
  </Brand>
);

const GrowthRecovery: React.FC = () => (
  <Brand>
    <Title top={236} width={900} size={75}>GROWTH HORMONE<br />&amp; RECOVERY</Title>
    <Copy top={430} width={680} size={38}>DEEP SLEEP IS WHEN A LOT<br />OF RECOVERY HAPPENS</Copy>
    <Pic name="nervous-system.png" top={421} left={790} width={200} height={230} />
    <Copy top={544} width={650} size={38}>INCLUDING:</Copy>
    <Copy top={628} width={650} size={38} line={1.16}>GROWTH HORMONE<br />RELEASE<br />CELLULAR REPAIR<br />AND COLLAGEN RECOVERY</Copy>
    <Tile name="hormone-lab-tile.png" top={632} left={742} width={294} height={214} />
    <div style={{position: 'absolute', zIndex: 7, top: 724, left: 768, width: 158, transform: 'rotate(-8deg)', color: '#252629', fontFamily: 'cursive', fontSize: 19, fontWeight: 700, lineHeight: 1.08}}>Growth hormone<br />GH</div>
    <div style={{position: 'absolute', zIndex: 7, top: 680, left: 924, width: 99, transform: 'rotate(7deg)', color: '#252629', fontFamily: serif, fontSize: 18, fontWeight: 700}}>Hormones</div>
    <Copy top={848} width={650} size={38}>IF SLEEP TIMING BECOMES<br />INCONSISTENT</Copy>
    <Copy top={954} width={660} size={38}>THESE RECOVERY<br />PROCESSES WEAKEN</Copy>
    <Copy top={1066} width={650} size={38}>ESPECIALLY IN FACIAL<br />TISSUE AND SKIN QUALITY</Copy>
    <Copy top={1182} width={650} size={38}>THIS IS WHY POOR<br />CIRCADIAN RHYTHM</Copy>
    <Copy top={1297} width={930} size={38}>OFTEN SHOWS IN THE EYES FIRST</Copy>
    <Swipe />
  </Brand>
);

const TemperatureSleep: React.FC = () => (
  <Brand>
    <Title top={235} width={950} size={77}>BODY TEMPERATURE<br />&amp; SLEEP DEPTH</Title>
    <Copy top={445} width={720} size={38}>ONE MECHANISM ALMOST<br />NOBODY TALKS ABOUT</Copy>
    <Copy top={540} width={720} size={38}>IS TEMPERATURE TIMING</Copy>
    <Pic name="thermometer.png" top={582} left={810} width={214} height={350} />
    <Copy top={622} width={720} size={38}>YOUR BODY NATURALLY COOLS<br />BEFORE SLEEP</Copy>
    <Copy top={718} width={720} size={38}>TO INITIATE DEEPER<br />RECOVERY STATES</Copy>
    <Copy top={824} width={720} size={38} line={1.15}>LATE-NIGHT BRIGHT LIGHT<br />HEAVY MEALS<br />OR EXCESSIVE<br />STIMULATION</Copy>
    <Copy top={1014} width={720} size={38}>CAN DISRUPT THIS PROCESS</Copy>
    <Pic name="sleeping-brain.png" top={1107} left={794} width={228} height={180} />
    <Copy top={1100} width={700} size={38}>WHICH LOWERS SLEEP QUALITY</Copy>
    <Copy top={1190} width={720} size={38}>EVEN IF TOTAL SLEEP TIME<br />LOOKS “FINE”</Copy>
    <Swipe />
  </Brand>
);

const FoodTiming: React.FC = () => (
  <Brand>
    <Title top={246} width={820} size={77}>FOOD TIMING</Title>
    <Pic name="food-clock.png" top={220} left={690} width={340} height={270} />
    <Copy top={499} width={930} size={38}>YOUR METABOLISM FOLLOWS<br />CIRCADIAN TIMING TOO</Copy>
    <Copy top={596} width={650} size={38}>EATING VERY LATE<br />CONSISTENTLY</Copy>
    <Copy top={694} width={650} size={38}>CAN DISRUPT:</Copy>
    <Tile name="meal-tile.png" top={787} left={684} width={350} height={235} />
    <Copy top={776} width={610} size={38} line={1.16}>INSULIN SENSITIVITY<br />DIGESTION<br />AND SLEEP ARCHITECTURE</Copy>
    <Copy top={1040} width={920} size={38}>THIS OFTEN INCREASES:</Copy>
    <Copy top={1118} width={930} size={38} line={1.16}>FACIAL PUFFINESS<br />POOR RECOVERY<br />AND INFLAMMATION THE NEXT<br />MORNING</Copy>
    <Copy top={1370} width={930} size={38}>TIMING AFFECTS MORE THAN<br />CALORIES ALONE</Copy>
    <Swipe />
  </Brand>
);

const Summary: React.FC = () => (
  <Brand>
    <Title top={248} width={600} size={94}>SUMMARY</Title>
    <Pic name="checklist.png" top={214} left={720} width={292} height={378} />
    <Title top={614} width={970} size={82}>WHAT TO DO:</Title>
    <Copy top={780} width={980} size={40} line={1.16}>
      • GET MORNING SUNLIGHT<br />DAILY<br /><br />
      • WAKE AND SLEEP AT<br />CONSISTENT TIMES<br /><br />
      • REDUCE BRIGHT LIGHT LATE<br />AT NIGHT<br /><br />
      • AVOID HEAVY MEALS CLOSE<br />TO SLEEP<br /><br />
      • STOP OVERSTIMULATING<br />YOUR BRAIN BEFORE BED
    </Copy>
    <Swipe />
  </Brand>
);

const Closing: React.FC = () => (
  <Brand>
    <Copy top={635} left={55} width={970} size={62} align="center" line={1.16}>FIX THE TIMING<br /><br />AND YOUR BODY<br />OFTEN IMPROVES<br />AUTOMATICALLY</Copy>
    <AppCTA />
  </Brand>
);

export const PotentialAICircadianRhythmCarousel104: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1" />, <QuickInsight key="2" />, <MorningLight key="3" />, <CortisolTiming key="4" />, <GrowthRecovery key="5" />, <TemperatureSleep key="6" />, <FoodTiming key="7" />, <Summary key="8" />, <Closing key="9" />];
  return slides[Math.min(Math.max(frame, 0), slides.length - 1)];
};
