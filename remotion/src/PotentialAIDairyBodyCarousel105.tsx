import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post105/${name}`);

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

const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; color?: string; weight?: number; children: React.ReactNode}> = ({top, left = 72, width = 930, size = 38, align = 'left', line = 1.12, color = ink, weight = 900, children}) => (
  <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: weight, letterSpacing: 0.15}}>{children}</div>
);

const Art: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; position?: string; z?: number}> = ({name, top, left, width, height, fit = 'contain', position = 'center', z = 6}) => (
  <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit, objectPosition: position}} />
);

const Photo: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; background?: string}> = ({name, top, left, width, height, fit = 'cover', background = '#e2dacc'}) => (
  <div style={{position: 'absolute', zIndex: 5, top, left, width, height, overflow: 'hidden', background, border: '1px solid rgba(35,31,28,0.18)', boxShadow: '0 5px 16px rgba(30,27,24,0.12)'}}>
    <Img src={asset(name)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: fit, objectPosition: 'center'}} />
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

const Magnifier: React.FC = () => (
  <svg style={{position: 'absolute', zIndex: 7, top: 232, right: 55}} width="220" height="230" viewBox="0 0 220 230" aria-hidden="true">
    <circle cx="91" cy="84" r="66" fill="#dff2f3" stroke={ink} strokeWidth="8" />
    <path d="M77 115 C55 95 60 56 86 42 C111 30 136 48 137 75 C138 93 128 105 117 117 L117 136 L80 136Z" fill="#ffd13a" stroke={ink} strokeWidth="7" strokeLinejoin="round" />
    <path d="M85 78 H100 L107 62 L114 94 L123 76 H137" fill="none" stroke="#288ea8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M83 143 H115 M87 155 H111" stroke={ink} strokeWidth="6" strokeLinecap="round" />
    <path d="M142 130 L207 195 L187 215 L126 154" fill="#b67749" stroke={ink} strokeWidth="7" strokeLinejoin="round" />
    <path d="M53 24 L43 9 M143 22 L155 5 M165 82 H184 M93 3 V-8" stroke={ink} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

const CalciumTile: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 7, top: 240, right: 78, width: 220, height: 220, border: `6px solid ${ink}`, backgroundColor: 'rgba(250,248,242,.88)', textAlign: 'center', fontFamily: serif, color: ink}}>
    <div style={{position: 'absolute', top: 12, left: 18, fontSize: 24, fontWeight: 800}}>20</div>
    <div style={{position: 'absolute', top: 33, left: 0, right: 0, fontSize: 94, lineHeight: 1, fontWeight: 900}}>Ca</div>
    <div style={{position: 'absolute', top: 139, left: 0, right: 0, fontSize: 23, lineHeight: 1.05, fontWeight: 700}}>Calcium</div>
    <div style={{position: 'absolute', top: 180, left: 0, right: 0, fontSize: 20, fontWeight: 700}}>40.078</div>
  </div>
);

const AppCTA: React.FC = () => (
  <>
    <div style={{position: 'absolute', zIndex: 7, top: 1280, left: 435, width: 210, height: 205, borderRadius: 40, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={asset('potential-ai-icon.png')} style={{width: 152, height: 168, objectFit: 'contain'}} />
    </div>
    <Copy top={1515} left={45} width={990} size={42} align="center" line={1.12}>DOWNLOAD<br /><span style={{fontSize: 50, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
  </>
);

const Cover: React.FC = () => (
  <Brand>
    <Photo name="bottles-photo.png" top={202} left={66} width={462} height={320} fit="contain" />
    <Photo name="cow-photo.png" top={202} left={552} width={462} height={320} fit="contain" />
    <div style={{position: 'absolute', zIndex: 9, top: 413, left: 134, width: 122, textAlign: 'center', color: '#795b2e', fontFamily: serif, fontSize: 21, fontWeight: 900, transform: 'rotate(-2deg)'}}>RAW</div>
    <div style={{position: 'absolute', zIndex: 9, top: 413, left: 339, width: 150, textAlign: 'center', color: '#795b2e', fontFamily: serif, fontSize: 19, fontWeight: 900, transform: 'rotate(2deg)'}}>PASTEURIZED</div>
    <Title top={590} left={32} width={1016} size={78} align="center" line={1.02}>HOW <span style={{color: red}}>DAIRY</span><br />CHANGES YOUR BODY</Title>
    <Rule top={844} left={172} width={736} />
    <Copy top={918} left={105} width={870} size={48} align="center" line={1.13}><i>FOR BETTER OR FOR WORSE!</i></Copy>
    <svg style={{position: 'absolute', zIndex: 5, top: 1226, left: 62}} width="180" height="290" viewBox="0 0 180 290" aria-hidden="true">
      <path d="M61 12 H120 L126 31 L142 47 V259 Q142 278 123 278 H58 Q39 278 39 259 V47 L55 31Z" fill="#f5f7f4" stroke="#292826" strokeWidth="7" strokeLinejoin="round" />
      <path d="M55 32 H126 M39 225 H142" fill="none" stroke="#292826" strokeWidth="6" />
      <path d="M67 60 H113 M67 78 H113" fill="none" stroke="#91b8d1" strokeWidth="5" />
      <text x="91" y="162" textAnchor="middle" fontFamily="Georgia,serif" fontSize="22" fontWeight="700" fill="#292826">MILK</text>
    </svg>
    <Art name="cheese.png" top={1274} left={316} width={260} height={220} />
    <Art name="dairy-still-life.png" top={1213} left={620} width={386} height={325} />
    <Swipe />
  </Brand>
);

const QuickInsight: React.FC = () => (
  <Brand>
    <Title top={246} width={760} size={82}>QUICK INSIGHT</Title>
    <div style={{position: 'absolute', zIndex: 7, top: 361, left: 72, width: 682, height: 4, backgroundColor: ink}} />
    <Magnifier />
    <Copy top={433} width={706} size={40}>DAIRY AFFECTS FAR MORE<br />THAN PEOPLE THINK</Copy>
    <Copy top={546} width={675} size={38}>IT INFLUENCES:<br /><br />BONE DENSITY<br />HORMONES<br />GROWTH SIGNALLING<br />SKIN<br />AND BODY COMPOSITION</Copy>
    <Copy top={1010} width={720} size={37} line={1.12}>BECAUSE IT’S BIOLOGICALLY<br />DESIGNED TO SUPPORT RAPID<br />MAMMALIAN GROWTH</Copy>
    <Copy top={1270} width={700} size={36} line={1.12}>NOT ALL DAIRY BEHAVES<br />THE SAME EITHER</Copy>
    <Art name="skeleton.png" top={706} left={803} width={174} height={490} />
    <Art name="dairy-foods.png" top={1150} left={771} width={240} height={240} />
    <Swipe />
  </Brand>
);

const Calcium: React.FC = () => (
  <Brand>
    <Title top={242} width={720} size={77}>CALCIUM &amp;<br />BONE<br />SIGNALLING</Title>
    <CalciumTile />
    <Copy top={548} width={960} size={37} line={1.13}>ONE THING PEOPLE UNDERESTIMATE<br />IS HOW METABOLICALLY ACTIVE BONE IS</Copy>
    <Copy top={698} width={750} size={37} line={1.12}>DAIRY PROVIDES:<br />CALCIUM<br />PHOSPHORUS<br />PROTEIN<br />AND GROWTH-SUPPORTING NUTRIENTS</Copy>
    <Copy top={1010} width={760} size={36} line={1.12}>WHICH INFLUENCE:<br />OSTEOBLAST ACTIVITY<br />BONE MINERAL DENSITY<br />AND SKELETAL DEVELOPMENT</Copy>
    <Copy top={1285} width={800} size={35} line={1.1}>ESPECIALLY DURING PUBERTY AND<br />GROWTH PHASES</Copy>
    <Copy top={1425} width={820} size={35} line={1.1}>THIS IS ONE REASON DAIRY INTAKE<br />OFTEN CORRELATES WITH HEIGHT<br />DEVELOPMENT</Copy>
    <Art name="bone.png" top={1007} left={827} width={170} height={340} />
    <Swipe />
  </Brand>
);

const IGF: React.FC = () => (
  <Brand>
    <Title top={242} width={850} size={76}>IGF1 &amp; GROWTH<br />SIGNALLING</Title>
    <Art name="molecule.png" top={460} left={823} width={200} height={205} />
    <Copy top={472} width={700} size={37}>DAIRY ALSO AFFECTS IGF-1<br />SIGNALLING</Copy>
    <Copy top={584} width={700} size={37}>WHICH IS HEAVILY INVOLVED IN:<br />GROWTH<br />RECOVERY<br />AND TISSUE DEVELOPMENT</Copy>
    <Copy top={840} width={720} size={36}>HIGHER DAIRY INTAKE IS<br />ASSOCIATED WITH:<br />GREATER ANABOLIC SIGNALLING<br />AND IMPROVED GROWTH<br />ENVIRONMENTS</Copy>
    <Copy top={1175} width={690} size={35} line={1.1}>BUT EXCESSIVE SIGNALLING<br />CONSTANTLY CAN ALSO INCREASE:<br />OIL PRODUCTION<br />ACNE RISK<br />AND INFLAMMATION IN SOME PEOPLE</Copy>
    <Art name="brain-head.png" top={1070} left={777} width={260} height={330} />
    <Swipe />
  </Brand>
);

const ProductLabels: React.FC = () => (
  <>
    <Art name="skimmed-jug.png" top={590} left={789} width={237} height={475} />
    <div style={{position: 'absolute', zIndex: 9, top: 814, left: 817, width: 178, height: 103, backgroundColor: '#d92e2e', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: '#fff', fontFamily: serif, fontSize: 20, fontWeight: 900, lineHeight: 1.05, textAlign: 'center', transform: 'rotate(-1deg)'}}>2 SKIMMED<br />MILK</div>
    <Art name="raw-milk-bottle.png" top={1080} left={821} width={188} height={345} />
    <div style={{position: 'absolute', zIndex: 9, top: 1243, left: 852, width: 125, height: 76, backgroundColor: '#1682ce', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: serif, fontSize: 15, fontWeight: 900, lineHeight: 1.05, textAlign: 'center', transform: 'rotate(-1deg)'}}>RAW COW<br />MILK</div>
  </>
);

const RawVsProcessed: React.FC = () => (
  <Brand>
    <Title top={244} width={850} size={80}>RAW VS PROCESSED</Title>
    <Copy top={432} width={690} size={35}>NOT ALL DAIRY IS EQUAL<br />BIOLOGICALLY</Copy>
    <Copy top={540} width={690} size={35} line={1.1}>HIGHLY PROCESSED SKIMMED<br />DAIRY PRODUCTS OFTEN REMOVE:</Copy>
    <Copy top={673} width={685} size={34} line={1.1}>FAT-SOLUBLE NUTRIENTS<br />NATURAL FATS<br />AND PARTS OF THE ORIGINAL<br />FOOD STRUCTURE</Copy>
    <Copy top={865} width={690} size={33} line={1.1}>WHILE ADDING STABILISERS OR<br />ALTERING ABSORPTION DYNAMICS</Copy>
    <Copy top={1030} width={685} size={34}>MORE NATURAL DAIRY FORMS LIKE:</Copy>
    <Copy top={1114} width={690} size={34} line={1.1}>KEFIR<br />AGED CHEESE<br />OR MINIMALLY PROCESSED MILK</Copy>
    <Copy top={1288} width={680} size={33} line={1.1}>OFTEN DIGEST DIFFERENTLY<br />AND MAY CREATE FEWER<br />INFLAMMATORY ISSUES FOR SOME<br />PEOPLE</Copy>
    <ProductLabels />
    <Swipe />
  </Brand>
);

const Digestion: React.FC = () => (
  <Brand>
    <Title top={244} width={830} size={79}>DIGESTION &amp;<br />INFLAMMATION</Title>
    <Copy top={462} width={710} size={37}>A LOT OF DAIRY PROBLEMS<br />ARE ACTUALLY DIGESTION<br />PROBLEMS</Copy>
    <Copy top={630} width={720} size={36} line={1.12}>POOR LACTOSE TOLERANCE OR<br />GUT IRRITATION CAN INCREASE:<br />BLOATING<br />SKIN INFLAMMATION<br />AND FACIAL PUFFINESS</Copy>
    <Copy top={1002} width={700} size={35} line={1.12}>WHICH IS WHY SOME PEOPLE<br />LOOK NOTICEABLY WORSE<br />AFTER CERTAIN DAIRY PRODUCTS</Copy>
    <Copy top={1277} width={700} size={35} line={1.12}>WHILE OTHERS IMPROVE FROM<br />THEM<br />THIS IS HIGHLY INDIVIDUAL</Copy>
    <Art name="digestive-system.png" top={562} left={765} width={275} height={760} />
    <Swipe />
  </Brand>
);

const Hormones: React.FC = () => (
  <Brand>
    <Title top={242} width={940} size={73}>HORMONES &amp; FAT<br />SOLUBLE NUTRIENTS</Title>
    <Copy top={475} width={665} size={37}>NATURAL DAIRY FATS<br />CONTAIN:</Copy>
    <Copy top={570} width={650} size={36} line={1.12}>VITAMIN A<br />VITAMIN K2<br />AND CHOLESTEROL-BASED<br />COMPOUNDS</Copy>
    <Copy top={805} width={650} size={36}>WHICH ARE INVOLVED IN:<br />HORMONE PRODUCTION<br />BONE METABOLISM<br />AND TISSUE HEALTH</Copy>
    <Copy top={1110} width={650} size={35} line={1.1}>ULTRA LOW-FAT DAIRY<br />REMOVES MANY OF THESE<br />COMPONENTS</Copy>
    <Copy top={1330} width={665} size={34} line={1.1}>WHICH CHANGES THE<br />BIOLOGICAL EFFECT<br />SIGNIFICANTLY</Copy>
    <Art name="natural-fats.png" top={510} left={725} width={300} height={320} />
    <Art name="body-silhouette.png" top={1000} left={820} width={210} height={550} />
    <Swipe />
  </Brand>
);

const Summary: React.FC = () => (
  <Brand>
    <Title top={246} width={600} size={94}>SUMMARY</Title>
    <div style={{position: 'absolute', zIndex: 7, top: 210, right: 77, width: 214, height: 274, borderRadius: 16, border: '6px solid #292826', backgroundColor: '#f8f5ed', boxShadow: '5px 5px 0 #75c5d0', padding: '16px 17px', boxSizing: 'border-box'}}>
      {['#e94b45','#e2bd40','#8fc578','#d76476'].map((c,i)=><div key={i} style={{display:'flex',alignItems:'center',height:52,borderBottom:'2px solid #b9b4aa',gap:12}}><div style={{width:28,height:28,backgroundColor:c,border:'3px solid #292826',borderRadius:4,display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,fontWeight:900,color:'#292826'}}>{i<3?'✓':''}</div><div style={{height:5,width:110,backgroundColor:'#5b554d'}} /></div>)}
    </div>
    <Title top={592} width={970} size={74}>WHAT TO DO:</Title>
    <Copy top={750} width={965} size={37} line={1.1}>
      • PRIORITISE MINIMALLY PROCESSED DAIRY IF TOLERATED<br /><br />
      • MONITOR SKIN AND DIGESTION RESPONSES<br /><br />
      • AVOID EXCESSIVE ULTRA-PROCESSED DAIRY PRODUCTS<br /><br />
      • USE DAIRY AS PART OF AN OVERALL NUTRIENT-DENSE DIET<br /><br />
      • STOP ASSUMING ALL DAIRY BEHAVES IDENTICALLY
    </Copy>
    <Swipe />
  </Brand>
);

const Closing: React.FC = () => (
  <Brand>
    <Copy top={442} left={90} width={900} size={50} align="center" line={1.18}>DIARY IS BRILLIANT<br />AND A KEY PART OF THE DIET</Copy>
    <Copy top={760} left={90} width={900} size={49} align="center" line={1.18}>ESPECIALLY DURING<br />DEVELOPMENT</Copy>
    <Copy top={1040} left={88} width={904} size={47} align="center" line={1.16}>BUT THE TYPE MATTERS<br />JUST AS MUCH</Copy>
    <AppCTA />
  </Brand>
);

export const PotentialAIDairyBodyCarousel105: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [Cover, QuickInsight, Calcium, IGF, RawVsProcessed, Digestion, Hormones, Summary, Closing];
  const Slide = slides[frame] ?? Cover;
  return <Slide />;
};

