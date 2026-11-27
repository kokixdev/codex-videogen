import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e43d40';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile(`potential-ai-post111/${name}`);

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
const Copy: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left' | 'center'; line?: number; color?: string; children: React.ReactNode}> = ({top, left = 72, width = 900, size = 40, align = 'left', line = 1.1, color = ink, children}) => <div style={{position: 'absolute', zIndex: 8, top, left, width, textAlign: align, color, fontFamily: serif, fontSize: size, lineHeight: line, fontWeight: 900, letterSpacing: 0.45}}>{children}</div>;
const Art: React.FC<{name: string; top: number; left: number; width: number; height: number; fit?: 'contain' | 'cover'; z?: number}> = ({name, top, left, width, height, fit = 'contain', z = 7}) => <Img src={asset(name)} style={{position: 'absolute', zIndex: z, top, left, width, height, objectFit: fit}} />;
const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 9, top: 1650, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, color: '#55524e', fontFamily: serif, fontSize: 35, fontStyle: 'italic', fontWeight: 900}}><span>SLIDE TO LEARN</span><svg width="150" height="34" viewBox="0 0 150 34" aria-hidden="true"><path d="M2 17 H132 M114 3 L132 17 L114 31" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg></div>;

const ProductPouch: React.FC = () => <div style={{position: 'absolute', zIndex: 7, top: 250, left: 55, width: 355, height: 550}}>
  <Img src={asset('protein-pouch.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain'}} />
  <div style={{position: 'absolute', top: '31%', left: '16%', width: '68%', textAlign: 'center', fontFamily: 'Arial,sans-serif', color: '#173a46', lineHeight: 1.04, textShadow: '0 0 1px rgba(255,255,255,.5)'}}>
    <div style={{fontSize: 16, fontWeight: 800, letterSpacing: 1}}>MYPROTEIN</div>
    <div style={{fontSize: 27, fontWeight: 900, marginTop: 17}}>ESSENTIAL</div>
    <div style={{fontFamily: 'Georgia,serif', fontSize: 21, fontStyle: 'italic', marginTop: 5}}>Whey Protein</div>
  </div>
</div>;

const MiniProteinTub: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 1498, left: 14}} width="180" height="155" viewBox="0 0 180 155" aria-hidden="true">
  <path d="M28 46 C9 40 3 22 12 14 C22 8 33 18 39 31 M142 46 C161 40 167 22 158 14 C148 8 137 18 131 31" fill="none" stroke="#384c64" strokeWidth="9" strokeLinecap="round"/>
  <path d="M46 37 C48 22 131 22 134 37 L128 130 C107 145 72 145 52 130Z" fill="#d9effb" stroke="#384c64" strokeWidth="6"/><ellipse cx="90" cy="38" rx="45" ry="14" fill="#91b4d0" stroke="#384c64" strokeWidth="6"/><path d="M58 71 Q90 55 122 71 L120 106 Q90 118 60 106Z" fill="#4e83ad"/><path d="M88 69 L77 89 L88 89 L82 106 L103 81 L91 81Z" fill="#ffd84a"/><text x="90" y="129" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="14" fontWeight="900" fill="#23364b">PROTEIN</text>
</svg>;
const FriedEgg: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 1518, right: 12}} width="170" height="115" viewBox="0 0 170 115" aria-hidden="true"><path d="M25 44 C7 31 27 15 46 25 C60 3 81 11 87 28 C108 4 130 13 126 35 C154 21 170 40 151 57 C170 74 150 95 126 87 C117 111 93 109 80 93 C60 112 39 96 44 81 C18 95 3 72 25 61Z" fill="#fffdf7" stroke="#d9d0c1" strokeWidth="5"/><ellipse cx="91" cy="56" rx="28" ry="25" fill="#ffbd45"/><ellipse cx="84" cy="48" rx="8" ry="6" fill="#fff0b0"/></svg>;

const InsulinVial: React.FC = () => <div style={{position: 'absolute', zIndex: 7, top: 500, left: 780, width: 210, height: 315}}>
  <Img src={asset('insulin-vial.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain'}} />
  <div style={{position: 'absolute', top: '53%', left: '19%', width: '62%', textAlign: 'center', color: '#164568', fontFamily: 'Arial,sans-serif', fontSize: 22, lineHeight: 1.05, fontWeight: 900}}>INSULIN<br /><span style={{fontSize: 14, fontWeight: 700}}>10ml</span></div>
</div>;

const MonoProteinDiagram: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 850, right: 28}} width="360" height="555" viewBox="0 0 360 555" aria-label="Black and white creatine phosphocreatine reaction diagram">
  <g fill="none" stroke="#242321" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M133 70 H210 M170 40 V70 M210 70 L250 43 M210 70 L248 101 M133 70 L89 46 M133 70 L91 101" />
    <path d="M107 259 C55 263 51 327 104 339 M253 259 C306 264 304 327 253 339" markerEnd="url(#arrow111)" />
    <path d="M180 215 V390 M164 374 L180 391 L196 374" />
    <path d="M114 450 H250 M180 422 V450 M250 450 L291 421 M250 450 L289 483 M114 450 L74 425 M114 450 L73 482 M74 425 L48 406 M74 482 L49 501" />
  </g>
  <defs><marker id="arrow111" markerWidth="12" markerHeight="12" refX="9" refY="6" orient="auto"><path d="M0 0 L10 6 L0 12Z" fill="#242321" /></marker></defs>
  <g fill="#242321" fontFamily="Georgia,serif" fontSize="23" fontWeight="700" textAnchor="middle">
    <text x="170" y="28">NH₂</text><text x="251" y="39">NH₂</text><text x="67" y="45">H₂N</text><text x="170" y="132">N — CH₃</text><text x="180" y="178">CREATINE</text>
    <text x="59" y="285">ATP</text><text x="305" y="285">ATP</text><text x="60" y="347">ADP</text><text x="305" y="347">ADP</text>
    <text x="181" y="536">PHOSPHOCREATINE</text><text x="37" y="410">O</text><text x="38" y="520">OH</text><text x="180" y="492">NH₂</text>
  </g>
</svg>;

const ProteinShaker: React.FC = () => <svg style={{position: 'absolute', zIndex: 7, top: 1120, right: 45}} width="250" height="430" viewBox="0 0 250 430" aria-label="Protein shaker bottle">
  <path d="M57 40 L79 18 H171 L194 40 L180 70 H71Z" fill="#78b8df" stroke="#376b96" strokeWidth="10" strokeLinejoin="round"/><path d="M67 67 H185 L204 107 L190 387 Q125 412 60 387 L46 107Z" fill="#bde3f5" stroke="#376b96" strokeWidth="10" strokeLinejoin="round"/><path d="M61 140 Q125 124 190 140 V270 Q125 290 57 270Z" fill="#5c9cc8" stroke="#376b96" strokeWidth="5"/><text x="123" y="191" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="21" fontWeight="900" fill="#fff">PROTEIN</text><path d="M90 226 H160 M98 246 H152" stroke="#eaf7ff" strokeWidth="7" strokeLinecap="round"/><path d="M75 81 H176" stroke="#eaf7ff" strokeWidth="8" strokeLinecap="round"/>
</svg>;

const Cover: React.FC = () => <Brand>
  <ProductPouch />
  <Art name="protein-foods-collage.png" top={300} left={425} width={610} height={490} />
  <Title top={840} left={50} width={980} size={84} align="center" line={1.08}>HOW <span style={{color: red}}>PROTEIN</span><br />CHANGES YOUR<br />LOOKS</Title>
  <div style={{position: 'absolute', zIndex: 6, top: 1210, left: 165, width: 750, height: 4, backgroundColor: ink}} /><div style={{position: 'absolute', zIndex: 6, top: 1199, left: 528, width: 24, height: 24, borderRadius: 20, backgroundColor: ink}} />
  <Copy top={1260} left={140} width={800} size={47} align="center" line={1.18}><i>MOST PEOPLE ONLY<br />NOTICE THE BODY</i></Copy>
  <MiniProteinTub /><FriedEgg /><Swipe />
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={285} width={735} size={70}>QUICK INSIGHT</Title><div style={{position: 'absolute', zIndex: 7, top: 380, left: 72, width: 690, height: 4, backgroundColor: ink}} />
  <Art name="quick-insight-icon.png" top={205} left={825} width={210} height={245} />
  <Copy top={490} width={590} size={40} line={1.08}>PROTEIN INTAKE<br />AFFECTS:<br /><br />MUSCLE GROWTH<br />HORMONE PRODUCTION<br />SKIN QUALITY<br />RECOVERY<br />AND EVEN FACIAL<br />APPEARANCE<br /><br />BECAUSE AMINO ACIDS<br />ARE USED<br /><br />TO BUILD ALMOST EVERY<br />TISSUE IN THE BODY<br /><br />NOT JUST MUSCLE</Copy>
  <Art name="protein-foods-collage.png" top={490} left={690} width={345} height={230} />
  <Art name="flexed-arm-color.png" top={725} left={755} width={260} height={185} />
  <Art name="amino-acid-model.png" top={935} left={725} width={300} height={220} />
  <svg style={{position: 'absolute', zIndex: 7, top: 1205, right: 42}} width="300" height="220" viewBox="0 0 300 220" aria-hidden="true"><g fill="none" stroke={ink} strokeWidth="5"><path d="M55 81 L105 52 L155 81 L155 139 L105 168 L55 139Z M155 81 L205 52 L255 81 L255 139 L205 168 L155 139Z"/><path d="M105 52 V14 M205 168 V206 M55 81 L22 59 M255 139 L283 161"/></g><g fill={ink} fontFamily="Arial,sans-serif" fontSize="18" fontWeight="700"><text x="78" y="24">NH₂</text><text x="208" y="209">OH</text><text x="4" y="57">O</text><text x="268" y="177">H</text></g></svg>
  <Swipe />
</Brand>;

const HormonesSignalling: React.FC = () => <Brand>
  <Title top={265} width={930} size={76}>HORMONES &amp;<br />SIGNALLING</Title>
  <Copy top={550} width={640} size={40} line={1.09}>PROTEIN ALSO AFFECTS<br />HORMONAL SIGNALLING<br /><br />ESPECIALLY THROUGH:<br /><br />INSULIN<br />IGF-1<br />MTOR<br />AND RECOVERY PATHWAYS<br /><br />THIS INFLUENCES HOW<br />EFFICIENTLY THE BODY:<br /><br />BUILDS TISSUE<br />RECOVERS<br />AND MAINTAINS MUSCLE<br /><br />WHICH IS WHY CHRONICALLY<br />LOW PROTEIN INTAKE OFTEN<br />CREATES A FLATTER, LESS<br />ATHLETIC LOOK</Copy>
  <InsulinVial /><Art name="sugar-cubes.png" top={830} left={790} width={220} height={175} /><Art name="skeletal-muscle.png" top={1035} left={700} width={360} height={245} />
  <Swipe />
</Brand>;

const AtpPhosphocreatine: React.FC = () => <Brand>
  <Title top={270} width={930} size={76}>ATP &amp;<br />PHOSPHOCREATINE</Title>
  <Copy top={515} width={640} size={39} line={1.07}>ONE THING ALMOST NOBODY<br />TALKS ABOUT<br /><br />IS HOW PROTEIN SUPPORTS<br />YOUR ENERGY SYSTEMS<br />INDIRECTLY<br /><br />AMINO ACIDS HELP SUPPORT:<br /><br />ATP PRODUCTION<br />MUSCLE REPAIR<br />AND PHOSPHOCREATINE<br />RECOVERY PATHWAYS<br /><br />THIS CHANGES:<br /><br />TRAINING OUTPUT<br />RECOVERY SPEED<br />AND OVERALL PHYSICAL<br />PERFORMANCE<br /><br />WHICH COMPOUNDS VISUALLY<br />OVER TIME</Copy>
  <MonoProteinDiagram /><Swipe />
</Brand>;

const FaceAndTissue: React.FC = () => <Brand>
  <Title top={285} width={940} size={72}>FACE AND TISSUE</Title>
  <Copy top={560} width={650} size={40} line={1.09}>THE FACE RESPONDS TO<br />RECOVERY STATUS TOO<br /><br />LOW PROTEIN INTAKE CAN<br />REDUCE:<br /><br />COLLAGEN SUPPORT<br />SKIN REPAIR<br />AND TISSUE QUALITY<br /><br />WHILE HIGHER INTAKE<br />OFTEN IMPROVES:<br /><br />FACIAL FULLNESS<br />SKIN QUALITY<br />AND OVERALL<br />“HEALTHIER” APPEARANCE<br /><br />ESPECIALLY WHEN<br />COMBINED WITH TRAINING</Copy>
  <Art name="facial-muscle-anatomy.png" top={675} left={720} width={330} height={600} />
  <Swipe />
</Brand>;

const PartPeopleMiss: React.FC = () => <Brand>
  <Title top={275} width={960} size={80}>THE PART PEOPLE<br />MISS</Title>
  <Copy top={550} width={630} size={38} line={1.02}>WHEN TALKING ABOUT<br />PROTEIN POWDER<br /><br />A LOT OF THE VISUAL<br />EFFECT<br /><br />ISN’T FROM POWDER ITSELF<br /><br />IT’S FROM WHAT<br />ADEQUATE PROTEIN ALLOWS<br />THE BODY TO DO<br />CONSISTENTLY<br /><br />BETTER RECOVERY<br />BETTER HORMONE OUTPUT<br />BETTER TRAINING<br />ADAPTATION<br />AND BETTER TISSUE<br />MAINTENANCE<br /><br />PROTEIN POWDER IS JUST<br />A CONVENIENT DELIVERY<br />SYSTEM</Copy>
  <Art name="milk-flour-fish.png" top={690} left={690} width={355} height={290} /><ProteinShaker /><Swipe />
</Brand>;

const DigestionInflammation: React.FC = () => <Brand>
  <Title top={275} width={970} size={78}>DIGESTION &amp;<br />INFLAMMATION</Title>
  <Copy top={565} width={650} size={38} line={1.02}>SOME PEOPLE ACTUALLY<br />LOOK WORSE ON CERTAIN<br />PROTEIN POWDERS<br /><br />ESPECIALLY LOW-QUALITY<br />BLENDS<br /><br />BECAUSE DIGESTION<br />MATTERS<br /><br />POOR DIGESTION CAN<br />INCREASE:<br /><br />BLOATING<br />INFLAMMATION<br />AND SKIN ISSUES<br /><br />WHICH CHANGES FACIAL<br />APPEARANCE<br />SURPRISINGLY FAST<br /><br />THIS IS WHY THE TYPE<br />MATTERS TOO</Copy>
  <Art name="gut-magnifier.png" top={900} left={705} width={350} height={420} /><Swipe />
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={260} width={600} size={90}>SUMMARY</Title><Art name="summary-checklist.png" top={205} left={760} width={270} height={310} />
  <Title top={565} width={970} size={72}>WHAT TO DO:</Title>
  <Copy top={750} width={940} size={39} line={1.08}>• PRIORITISE TOTAL PROTEIN<br />  INTAKE FIRST<br /><br />• IF YOU HAVE TO, USE POWDER<br />  FOR CONVENIENCE, NOT<br />  REPLACEMENT<br /><br />• CHOOSE HIGHER QUALITY<br />  SOURCES IF DIGESTION IS POOR<br /><br />• SUPPORT TRAINING AND SLEEP<br />  ALONGSIDE IT<br /><br />• STOP EXPECTING PROTEIN<br />  POWDER ALONE TO TRANSFORM<br />  YOU</Copy><Swipe />
</Brand>;

const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 7, top: 1230, left: 435, width: 210, height: 205, borderRadius: 40, backgroundColor: '#fffdf8', boxShadow: '0 9px 26px rgba(40,34,27,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 152, height: 168, objectFit: 'contain'}} /></div>
  <Copy top={1460} left={45} width={990} size={43} align="center" line={1.12}>DOWNLOAD<br /><span style={{fontSize: 51, color: red}}>POTENTIAL AI</span><br />FROM THE APP STORE</Copy>
</>;
const Closing: React.FC = () => <Brand>
  <Copy top={410} left={70} width={940} size={50} align="center" line={1.18}>PROTEIN DOESN’T<br />JUST AFFECT MUSCLE<br /><br />IT INFLUENCES RECOVERY<br />HORMONAL SIGNALLING<br />AND TISSUE QUALITY<br />THROUGHOUT THE BODY<br /><br />INCLUDING THE FACE</Copy><AppCTA />
</Brand>;

export const PotentialAIProteinCarousel111: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [Cover, QuickInsight, HormonesSignalling, AtpPhosphocreatine, FaceAndTissue, PartPeopleMiss, DigestionInflammation, Summary, Closing];
  const Slide = slides[frame] ?? Cover;
  return <Slide />;
};
