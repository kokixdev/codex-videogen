import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c72f27';
const green = '#25833f';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(`potential-ai-post57/${name}`);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#f3f0e9', color: ink}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.1)'}} />
    {children}
  </AbsoluteFill>
);
const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 144, left: 88, right: 88, display: 'flex', justifyContent: 'space-between', color: '#77736c', fontFamily: bodyFont, fontSize: 27, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1.5}}>
    <span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 10, top: 1837, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: bodyFont, fontSize: 24, fontWeight: 900, letterSpacing: 2}}>POTENTIAL AI</div>;
const Headline: React.FC<{top: number; size: number; children: React.ReactNode; lineHeight?: number}> = ({top, size, children, lineHeight = 1.05}) => <div style={{position: 'absolute', zIndex: 4, top, left: 24, right: 24, textAlign: 'center', fontFamily: displayFont, fontSize: size, fontWeight: 900, lineHeight, letterSpacing: 0.5}}>{children}</div>;
const AppCTA: React.FC = () => <>
  <div style={{position: 'absolute', zIndex: 4, top: 1195, left: 427, width: 226, height: 226, borderRadius: 46, background: '#fffdf8', border: '2px solid rgba(35,31,28,.08)', boxShadow: '0 8px 24px rgba(40,34,27,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={asset('potential-ai-icon.png')} style={{width: 160, height: 190, objectFit: 'contain'}} /></div>
  <div style={{position: 'absolute', zIndex: 5, top: 1445, left: 28, right: 28, textAlign: 'center', fontFamily: bodyFont, lineHeight: 1.07}}><div style={{fontSize: 42, fontWeight: 1000}}>DOWNLOAD</div><div style={{fontSize: 72, fontWeight: 1000, color: red}}>POTENTIAL AI</div><div style={{fontSize: 42, fontWeight: 950}}>FROM THE APP STORE</div></div>
</>;
const Cover: React.FC = () => <Paper><Header/><Headline top={275} size={104} lineHeight={1.08}><div>HOW INSULIN</div><div>CHANGES YOUR</div><div>FACE</div></Headline><div style={{position:'absolute',zIndex:4,top:620,left:70,right:70,textAlign:'center',fontFamily:bodyFont,fontSize:37,lineHeight:1.12,fontWeight:950}}>(most men blame water retention instead)</div><Img src={asset('cover-bw.png')} style={{position:'absolute',zIndex:2,left:35,top:735,width:1010,height:1110,objectFit:'contain',objectPosition:'center bottom'}}/><Footer/></Paper>;
const BeforeAfter: React.FC = () => <Paper><Header/><div style={{position:'absolute',top:410,left:50,width:470,textAlign:'center',color:red,fontFamily:displayFont,fontSize:56,fontWeight:900,letterSpacing:1}}>BEFORE</div><div style={{position:'absolute',top:410,right:50,width:470,textAlign:'center',color:green,fontFamily:displayFont,fontSize:56,fontWeight:900,letterSpacing:1}}>AFTER</div><div style={{position:'absolute',top:510,bottom:560,left:538,width:3,backgroundColor:'#77736c',opacity:.72}}/><Img src={asset('before-after.png')} style={{position:'absolute',top:520,left:32,width:1016,height:850,objectFit:'contain'}}/><div style={{position:'absolute',top:1485,left:0,right:0,textAlign:'center',fontFamily:displayFont,fontSize:48,fontWeight:900,letterSpacing:1}}>SLIDE TO LEARN <span style={{color:red}}>→</span></div><Footer/></Paper>;
const Effects: React.FC = () => <Paper><Header/><Headline top={235} size={88} lineHeight={1.08}><div>HOW DOES INSULIN</div><div>AFFECT YOUR FACE?</div></Headline><Img src={asset('insulin-triptych.png')} style={{position:'absolute',top:470,left:30,width:1020,height:390,objectFit:'contain'}}/>
  <div style={{position:'absolute',top:858,left:25,width:340,textAlign:'center',fontFamily:bodyFont,fontSize:28,lineHeight:1.08,fontWeight:1000}}>HIGH INSULIN &amp;<br/>IGF-1 SIGNAL</div><div style={{position:'absolute',top:858,left:370,width:340,textAlign:'center',fontFamily:bodyFont,fontSize:28,lineHeight:1.08,fontWeight:1000}}>SEBUM PRODUCTION<br/>&amp; ACNE</div><div style={{position:'absolute',top:858,left:715,width:340,textAlign:'center',fontFamily:bodyFont,fontSize:26,lineHeight:1.08,fontWeight:1000}}>FAT STORAGE &amp; WATER<br/>RETENTION / POOR<br/>MICROCIRCULATION</div>
  <div style={{position:'absolute',top:1050,left:70,right:70,textAlign:'center',fontFamily:bodyFont,fontSize:41,lineHeight:1.18,fontWeight:950}}>High insulin raises a hormone called <span style={{color:red}}>IGF-1</span>, which signals your body to produce more sebum, leading to stubborn acne. It also promotes fat storage and water retention while microcirculation in the skin worsens</div><div style={{position:'absolute',top:1610,left:52,right:52,textAlign:'center',fontFamily:displayFont,fontSize:39,lineHeight:1.12,fontWeight:900,color:red}}>THE NEXT SLIDES TELL YOU HOW TO BENEFIT</div><Footer/></Paper>;
const Signs: React.FC = () => {
  const rows = [
    {y:485,text:<>Persistent jawline and chin acne that won’t go</>,img:'acne.png'},
    {y:790,text:<>Puffiness that doesn’t match your actual body fat</>,img:'puffy.png'},
    {y:1095,text:<>Darkened skin in creases — neck, underarms</>,img:'dark-crease.png'},
    {y:1400,text:<>Increased inflammation, discoloration, and premature aging</>,img:'inflammation.png'},
  ];
  return <Paper><Header/><Headline top={270} size={126}>THE SIGNS</Headline>{rows.map((r,i)=><React.Fragment key={i}><div style={{position:'absolute',top:r.y+18,left:62,width:610,fontFamily:bodyFont,fontSize:40,lineHeight:1.18,fontWeight:950}}>{r.text}</div><Img src={asset(r.img)} style={{position:'absolute',top:r.y-27,right:35,width:350,height:280,objectFit:'contain',borderRadius:12}}/></React.Fragment>)}<Footer/></Paper>;
};
const Fix: React.FC = () => <Paper><Header/><Headline top={270} size={132}>THE FIX</Headline>
  <div style={{position:'absolute',top:475,left:72,right:72,fontFamily:bodyFont,fontSize:43,lineHeight:1.16,fontWeight:950}}><span style={{color:green}}>Cut sugar</span> and high-glycemic carbs</div>
  <div style={{position:'absolute',top:655,left:72,right:72,fontFamily:bodyFont,fontSize:43,lineHeight:1.16,fontWeight:950}}><span style={{color:green}}>Protein and fibre</span> with every meal — blunts the insulin spike</div>
  <div style={{position:'absolute',top:850,left:72,right:72,fontFamily:bodyFont,fontSize:43,lineHeight:1.16,fontWeight:950}}><span style={{color:green}}>Walk after eating</span> — lowers post-meal insulin fast</div>
  <div style={{position:'absolute',top:1040,left:72,right:72,fontFamily:bodyFont,fontSize:43,lineHeight:1.16,fontWeight:950}}><span style={{color:green}}>Strength train</span> — improves insulin sensitivity over time</div>
  <div style={{position:'absolute',top:1240,left:72,right:72,fontFamily:bodyFont,fontSize:43,lineHeight:1.16,fontWeight:950}}><span style={{color:red}}>Get bloodwork done</span> if skin issues persist</div>
  <Img src={asset('fix-strip.png')} style={{position:'absolute',top:1430,left:25,width:1030,height:320,objectFit:'contain'}}/><Footer/></Paper>;
const Closing: React.FC = () => <Paper><Header/><Headline top={410} size={91} lineHeight={1.16}><div>YOUR SKIN DOESN’T</div><div>LIE TO YOU ABOUT</div><div>YOUR BLOOD SUGAR</div><div>LEVELS</div></Headline><AppCTA/><Footer/></Paper>;
export const PotentialAIInsulinFaceCarousel: React.FC = () => {const frame=useCurrentFrame();const slides=[<Cover key="1"/>,<BeforeAfter key="2"/>,<Effects key="3"/>,<Signs key="4"/>,<Fix key="5"/>,<Closing key="6"/>];return slides[Math.min(frame,slides.length-1)];};

