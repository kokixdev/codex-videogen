import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#258347';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post62/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
  <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
  <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />{children}
</AbsoluteFill>;
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 1837, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>;
const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top,size,children,lineHeight=1.05}) => <div style={{position: 'absolute', zIndex: 5, top, left: 22, right: 22, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: .5}}>{children}</div>;
const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 4, top: 1110, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} /></div>
  <div style={{position: 'absolute', zIndex: 5, top: 1372, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}><div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div><div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div><div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div></div>
</>;

const Cover: React.FC = () => <Paper><Header />
  <Headline top={270} size={103} lineHeight={1.1}><div>HOW <span style={{color: red}}>ALCOHOL</span> IS</div><div>CHANGING YOUR</div><div>FACE</div></Headline>
  <div style={{position: 'absolute', zIndex: 5, top: 620, left: 0, right: 0, textAlign: 'center', fontFamily: bodyFont, fontSize: 39, fontWeight: 850}}>(Most men notice too late)</div>
  <Img src={asset('cover-bw.png')} style={{position: 'absolute', zIndex: 2, left: 35, top: 690, width: 1010, height: 1110, objectFit: 'contain', objectPosition: 'center bottom'}} /><Footer />
</Paper>;

const BeforeAfter: React.FC = () => <Paper><Header />
  <div style={{position: 'absolute', zIndex: 5, top: 365, left: 62, right: 62, display: 'flex', justifyContent: 'space-around', fontFamily: displayFont, fontSize: 106, fontWeight: 900}}><span style={{color: red}}>BEFORE</span><span style={{color: green}}>AFTER</span></div>
  <div style={{position: 'absolute', zIndex: 3, top: 500, height: 560, left: '50%', width: 3, backgroundColor: '#36332f'}} />
  <Img src={asset('before-after.png')} style={{position: 'absolute', zIndex: 2, top: 470, left: 20, width: 1040, height: 780, objectFit: 'contain'}} />
  <div style={{position: 'absolute', zIndex: 5, top: 1290, left: 0, right: 0, textAlign: 'center', fontFamily: bodyFont, fontSize: 43, fontWeight: 900, fontStyle: 'italic', color: '#4d4943'}}>SLIDE TO LEARN <span style={{fontSize: 60, color: ink}}>⟶</span></div><Footer />
</Paper>;

const Diagram: React.FC = () => <svg viewBox="0 0 1080 500" width="100%" height="500" style={{position:'absolute',left:0,top:0,fontFamily:'Arial, sans-serif'}}>
  <path d="M347 40V465M711 40V465" stroke="#b9b2a8" strokeWidth="3" strokeDasharray="8 10"/>
  {/* Alcohol to hormone conversion */}
  <path d="M105 150h27M125 140l14 10-14 10z" fill="#343434" stroke="#343434" strokeWidth="5"/>
  <path d="M25 72h74l-6 76c-2 24-19 38-32 38s-30-14-32-38z" fill="#f2f5ff" stroke="#455d87" strokeWidth="5"/><path d="M32 134h59c-2 29-15 43-30 43s-27-13-29-43z" fill="#dc5360" opacity=".82"/>
  <text x="78" y="225" textAnchor="middle" fontSize="24" fontWeight="800" fill={ink}>ALCOHOL</text>
  <rect x="145" y="95" width="165" height="105" rx="52" fill="#e7defa" stroke="#7e6aa6" strokeWidth="5"/><text x="228" y="137" textAnchor="middle" fontSize="25" fontWeight="800" fill={ink}>ENZYME</text><text x="228" y="171" textAnchor="middle" fontSize="25" fontWeight="800" fill={ink}>AROMATASE</text>
  <path d="M86 295H135M128 285l14 10-14 10z" stroke="#343434" strokeWidth="4" fill="#343434"/><path d="M166 276h106M263 264l18 12-18 12z" stroke="#456caa" strokeWidth="12" fill="#456caa"/><text x="226" y="336" textAnchor="middle" fontSize="24" fontWeight="800" fill={ink}>TESTOSTERONE</text><text x="226" y="382" textAnchor="middle" fontSize="25" fontWeight="800" fill={red}>ESTROGEN</text>
  <circle cx="188" cy="418" r="17" fill="#5978ae"/><circle cx="239" cy="418" r="17" fill="#df7898"/><circle cx="288" cy="418" r="17" fill="#5978ae"/>
  {/* REM sleep interrupted */}
  <path d="M438 84c-46 32-38 98 12 122-65 7-100-65-64-111 14-17 33-22 52-11z" fill="#e8dafb" stroke="#655386" strokeWidth="5"/>
  <rect x="492" y="126" width="155" height="90" rx="20" fill="#eaf3ff" stroke="#6481aa" strokeWidth="5"/><path d="M510 183h116M520 176v-44h47v44" stroke="#526985" strokeWidth="6" fill="none"/><path d="M506 150h145" stroke="#526985" strokeWidth="6"/>
  <path d="M492 92l155 140M647 92L492 232" stroke="#d93c42" strokeWidth="13" strokeLinecap="round"/><text x="570" y="282" textAnchor="middle" fontSize="28" fontWeight="900" fill={ink}>REM SLEEP</text><text x="570" y="322" textAnchor="middle" fontSize="24" fontWeight="800" fill={ink}>SKIN REPAIR</text>
  {/* Sober face and hormone bars */}
  <circle cx="838" cy="144" r="58" fill="#f0bd93" stroke="#815b51" strokeWidth="5"/><path d="M780 136q56-70 116-2" stroke="#45332d" strokeWidth="18" fill="none"/><circle cx="817" cy="150" r="6" fill={ink}/><circle cx="858" cy="150" r="6" fill={ink}/><path d="M823 177q18 14 34 0" stroke="#8b483d" strokeWidth="5" fill="none"/><text x="838" y="234" textAnchor="middle" fontSize="26" fontWeight="900" fill={ink}>SOBER</text>
  <rect x="730" y="338" width="78" height="86" fill="#df5360"/><rect x="884" y="278" width="78" height="146" fill="#4ea568"/><text x="769" y="459" textAnchor="middle" fontSize="16" fontWeight="800" fill={ink}>TESTOSTERONE</text><text x="923" y="459" textAnchor="middle" fontSize="18" fontWeight="800" fill={ink}>ESTROGEN</text><path d="M812 320h51M849 311l13 9-13 9z" stroke="#343434" strokeWidth="4" fill="#343434"/>
</svg>;

const AlcoholExplainer: React.FC = () => <Paper><Header />
  <Headline top={238} size={104} lineHeight={1.08}><div>WHAT <span style={{color:red}}>ALCOHOL</span></div><div>DOES</div></Headline>
  <div style={{position:'absolute',zIndex:4,top:488,left:65,right:65,textAlign:'center',fontFamily:bodyFont,fontSize:41,fontWeight:800,lineHeight:1.17}}>
    Alcohol spikes an enzyme<br/>called aromatase — it<br/><b style={{color:red}}>converts testosterone into</b><br/><b style={{color:red}}>estrogen.</b> It also blocks REM<br/>sleep, the stage where your<br/>skin repairs itself.<br/><b style={{color:green}}>You wake up sober. Your<br/>hormones don’t.</b>
  </div>
  <div style={{position:'absolute',zIndex:2,left:0,right:0,top:1080,height:500}}><Diagram /></div><Footer />
</Paper>;

const GoodParts: React.FC = () => <Paper><Header />
  <Headline top={255} size={112} lineHeight={1.08}><div>THE <span style={{color:red}}>GOOD</span></div><div>PARTS</div></Headline>
  <div style={{position:'absolute',zIndex:4,top:555,left:75,right:75,textAlign:'center',fontFamily:bodyFont,fontWeight:850,fontSize:49,lineHeight:1.17}}>
    <div>Lowers <b style={{color:green}}>social inhibition</b></div>
    <div style={{marginTop:34}}>Temporary water loss can<br/>lean out your face</div>
    <div style={{marginTop:34}}>Makes socialising and<br/>meeting people easier</div>
    <div style={{marginTop:34}}><b style={{color:green}}>Moderation</b> matters most</div>
  </div>
  <Img src={asset('celebrating-group.png')} style={{position:'absolute',zIndex:2,left:32,right:32,top:1100,width:1016,height:700,objectFit:'contain',objectPosition:'center bottom'}}/><Footer />
</Paper>;

const BadRow: React.FC<{top:number;height:number;children:React.ReactNode;art:React.ReactNode}> = ({top,height,children,art}) => <div style={{position:'absolute',zIndex:3,top,left:70,right:55,height,display:'flex',alignItems:'center',gap:18}}><div style={{width:650,fontFamily:bodyFont,fontSize:42,lineHeight:1.16,fontWeight:850}}>{children}</div><div style={{width:290,height,display:'flex',alignItems:'center',justifyContent:'center'}}>{art}</div></div>;
const Chemical: React.FC = () => <svg width="255" height="180" viewBox="0 0 255 180"><text x="126" y="38" textAnchor="middle" fontSize="32" fontWeight="700" fill={ink}>O</text><path d="M126 52v52M117 52v52M126 100L67 138M126 100l61 38" stroke={ink} strokeWidth="5"/><text x="42" y="163" fontSize="27" fontWeight="700" fill={ink}>H₃C</text><text x="193" y="163" fontSize="27" fontWeight="700" fill={ink}>H</text></svg>;
const BadParts: React.FC = () => <Paper><Header />
  <Headline top={238} size={108} lineHeight={1.08}><div>THE <span style={{color:red}}>BAD</span></div><div>PARTS</div></Headline>
  <BadRow top={475} height={205} art={<Img src={asset('flushed-face.png')} style={{width:280,height:200,objectFit:'contain'}} />}> <b style={{color:red}}>Permanently</b> dilates facial capillaries</BadRow>
  <BadRow top={685} height={240} art={<Img src={asset('zinc-supplement.png')} style={{width:280,height:190,objectFit:'contain'}} />}><b style={{color:red}}>Depletes</b> zinc — needed for testosterone</BadRow>
  <BadRow top={930} height={260} art={<Chemical />} >Breaks down into acetaldehyde — <b style={{color:red}}>damages</b> collagen</BadRow>
  <BadRow top={1200} height={500} art={<Img src={asset('theanine-pouch.png')} style={{width:250,height:465,objectFit:'contain'}} />}>Alternative for inhibition: <b style={{color:green}}>L-theanine or kava</b> — same calm, no damage</BadRow>
  <Footer />
</Paper>;

const Clock: React.FC = () => <svg width="170" height="170" viewBox="0 0 180 180"><circle cx="90" cy="90" r="77" fill="#faf8f3" stroke="#77736c" strokeWidth="8"/><circle cx="90" cy="90" r="4" fill={ink}/><path d="M90 90V53M90 90l40-28" stroke={ink} strokeWidth="8" strokeLinecap="round"/><path d="M90 20v9M90 151v9M20 90h9M151 90h9" stroke="#77736c" strokeWidth="5"/><text x="90" y="41" textAnchor="middle" fontFamily="Arial" fontSize="16" fontWeight="700" fill={ink}>12</text><text x="134" y="96" textAnchor="middle" fontFamily="Arial" fontSize="16" fontWeight="700" fill={ink}>3</text><text x="90" y="143" textAnchor="middle" fontFamily="Arial" fontSize="16" fontWeight="700" fill={ink}>6</text><text x="46" y="96" textAnchor="middle" fontFamily="Arial" fontSize="16" fontWeight="700" fill={ink}>9</text></svg>;
const FixRow: React.FC<{top:number;height:number;children:React.ReactNode;art:React.ReactNode}> = ({top,height,children,art}) => <div style={{position:'absolute',zIndex:3,top,left:70,right:55,height,display:'flex',alignItems:'center',gap:22}}><div style={{width:650,fontFamily:bodyFont,fontSize:47,lineHeight:1.16,fontWeight:900}}>{children}</div><div style={{width:300,height,display:'flex',alignItems:'center',justifyContent:'center'}}>{art}</div></div>;
const Fix: React.FC = () => <Paper><Header />
  <Headline top={220} size={118}>THE <span style={{color:red}}>FIX</span></Headline>
  <FixRow top={425} height={235} art={<Img src={asset('buxton-water.png')} style={{width:200,height:230,objectFit:'contain'}} />}><b style={{color:green}}>Alternate</b> drinks with water</FixRow>
  <FixRow top={660} height={360} art={<div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:10}}><Img src={asset('liquid-iv.png')} style={{width:250,height:175,objectFit:'contain'}}/><Img src={asset('zinc-supplement.png')} style={{width:255,height:145,objectFit:'contain'}}/></div>}><b style={{color:green}}>Zinc</b> + magnesium before bed</FixRow>
  <FixRow top={1020} height={270} art={<Clock />}><b style={{color:green}}>Stop</b> 3+ hrs before sleep</FixRow>
  <FixRow top={1280} height={450} art={<Img src={asset('man-cocktail.png')} style={{width:290,height:430,objectFit:'contain',objectPosition:'center bottom'}} />}><b style={{color:green}}>1-2x</b> per week, not daily</FixRow>
  <Footer />
</Paper>;

const Closing: React.FC = () => <Paper><Header />
  <Headline top={465} size={99} lineHeight={1.17}><div>THE DRINK</div><div>DOESN’T AGE YOU.</div><div>THE PATTERN DOES</div></Headline>
  <AppCTA /><Footer />
</Paper>;

export const PotentialAIAlcoholFaceCarousel: React.FC = () => {
  const frame=useCurrentFrame();
  const slides=[<Cover key="1"/>,<BeforeAfter key="2"/>,<AlcoholExplainer key="3"/>,<GoodParts key="4"/>,<BadParts key="5"/>,<Fix key="6"/>,<Closing key="7"/>];
  return slides[Math.min(frame,slides.length-1)];
};
