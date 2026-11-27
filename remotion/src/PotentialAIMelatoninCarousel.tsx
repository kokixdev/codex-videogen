import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#171717';
const red = '#c8202b';
const green = '#25874a';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile(name);
const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.14)'}} />{children}
  </AbsoluteFill>
);
const Header: React.FC = () => <div style={{position:'absolute',zIndex:6,top:148,left:94,right:94,display:'flex',justifyContent:'space-between',alignItems:'flex-start',color:'#77736c',fontFamily:bodyFont,fontSize:28,lineHeight:1.15,fontWeight:850,letterSpacing:1.6}}><span style={{width:220}}>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign:'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC<{top?:number}> = ({top=1840}) => <div style={{position:'absolute',zIndex:6,top,left:0,right:0,color:'#817c73',fontFamily:bodyFont,fontSize:24,fontWeight:850,letterSpacing:2.2,textAlign:'center'}}>POTENTIAL AI</div>;
const title: React.CSSProperties = {position:'absolute',left:28,right:28,textAlign:'center',fontFamily:displayFont,fontWeight:900,lineHeight:1.2};
const copy: React.CSSProperties = {fontFamily:bodyFont,fontWeight:950,lineHeight:1.2};

const Cover: React.FC = () => <Paper>
  <Header/>
  <div style={{...title,top:292,fontSize:88,lineHeight:1.28}}>
    <div style={{display:'flex',justifyContent:'center',gap:18}}><span>HOW</span><span style={{color:red}}>MELATONIN</span></div>
    <div>CHANGES YOUR</div><div>LOOKS</div>
  </div>
  <div style={{position:'absolute',top:664,left:34,right:34,textAlign:'center',fontFamily:bodyFont,fontSize:43,lineHeight:1.18,fontWeight:950}}>(It’s not just a sleep hormone)</div>
  <div style={{position:'absolute',zIndex:3,top:805,left:68,color:'#aaa69f',fontFamily:bodyFont,fontSize:24,fontWeight:850,letterSpacing:1.1}}>POTENTIAL AI</div>
  <Img src={asset('cover.png')} style={{position:'absolute',top:778,left:32,width:1016,height:1320,objectFit:'contain',objectPosition:'center top'}}/>
  <Footer top={1860}/>
</Paper>;

const BeforeAfter: React.FC = () => <Paper>
  <Header/>
  <div style={{position:'absolute',top:424,left:22,width:510,textAlign:'center',color:red,fontFamily:displayFont,fontSize:142,fontWeight:900}}>BEFORE</div>
  <div style={{position:'absolute',top:424,right:22,width:510,textAlign:'center',color:green,fontFamily:displayFont,fontSize:142,fontWeight:900}}>AFTER</div>
  <div style={{position:'absolute',overflow:'hidden',top:706,left:0,width:540,height:820}}><Img src={asset('before.png')} style={{position:'absolute',top:0,left:-30,width:600,height:722,objectFit:'contain',objectPosition:'center top'}}/></div>
  <div style={{position:'absolute',overflow:'hidden',top:706,right:0,width:540,height:820}}><Img src={asset('after.png')} style={{position:'absolute',top:0,left:-30,width:600,height:722,objectFit:'contain',objectPosition:'center top'}}/></div>
  <div style={{position:'absolute',top:590,bottom:338,left:538,width:4,backgroundColor:'rgba(50,45,39,.20)'}}/>
  <div style={{position:'absolute',top:1510,left:0,right:0,textAlign:'center',fontFamily:displayFont,fontSize:55,fontWeight:900,letterSpacing:2}}>SLIDE TO LEARN <span style={{color:red}}>→</span></div>
  <Footer top={1848}/>
</Paper>;

const Melatonin: React.FC = () => <Paper>
  <Header/>
  <div style={{...title,top:270,fontSize:132,lineHeight:1.22}}><div>WHAT IS</div><div style={{color:red}}>MELATONIN?</div></div>
  <Img src={asset('skin-chart.png')} style={{position:'absolute',top:650,left:10,width:346,height:386,objectFit:'contain'}}/>
  <Img src={asset('antioxidant.png')} style={{position:'absolute',top:666,left:365,width:354,height:370,objectFit:'contain'}}/>
  <Img src={asset('sleep-repair.png')} style={{position:'absolute',top:646,right:10,width:366,height:396,objectFit:'contain'}}/>
  <div style={{position:'absolute',top:1030,left:32,right:32,display:'flex',justifyContent:'space-around',fontFamily:bodyFont,fontSize:18,lineHeight:1.08,fontWeight:900,textAlign:'center',color:'#514d49'}}>
    <span style={{width:330}}>EPIDERMIS · DERMIS<br/>MELATONIN MOLECULES BEING<br/>PRODUCED LOCALLY</span>
    <span style={{width:330}}>FREE RADICAL<br/>MELATONIN MOLECULES SCAVENGING<br/>FREE RADICAL PARTICLES</span>
    <span style={{width:330}}>OVERNIGHT REPAIR<br/>REGENERATION</span>
  </div>
  <div style={{position:'absolute',top:1144,left:56,right:56,textAlign:'center',fontFamily:bodyFont,fontSize:39,lineHeight:1.2,fontWeight:950}}>
    It’s one of the most powerful<br/>natural <span style={{color:red}}>antioxidants</span> your body<br/>produces — repairing UV damage<br/>and protecting skin cells while<br/>you <span style={{color:red}}>sleep.</span> Your skin makes it on its<br/>own, separate from your brain
  </div>
  <Footer top={1850}/>
</Paper>;

const Problem: React.FC = () => <Paper>
  <Header/>
  <div style={{...title,top:250,fontSize:140,lineHeight:1.2}}><div>THE</div><div style={{color:red}}>PROBLEM</div></div>
  <Img src={asset('phone-night.png')} style={{position:'absolute',top:610,left:14,width:528,height:424,objectFit:'contain'}}/>
  <Img src={asset('sleepless.png')} style={{position:'absolute',top:612,right:10,width:540,height:420,objectFit:'contain'}}/>
  <div style={{position:'absolute',top:1046,left:54,right:54,textAlign:'center',fontFamily:bodyFont,fontSize:42,lineHeight:1.2,fontWeight:950}}>
    <span style={{color:red}}>Poor sleep</span> means less<br/>melatonin, means less<br/>overnight repair.<br/>
    <span style={{color:red}}>Screens and blue light</span><br/>directly suppress melatonin<br/>production.<br/>
    And it naturally declines<br/>with <span style={{color:red}}>age</span>, weakening your<br/>skin’s own defense system
  </div>
  <Footer top={1850}/>
</Paper>;

const Fix: React.FC = () => <Paper>
  <Header/>
  <div style={{...title,top:250,fontSize:142}}><span>THE </span><span style={{color:red}}>FIX</span></div>
  <Img src={asset('sleep-clock.png')} style={{position:'absolute',top:440,left:30,width:340,height:410,objectFit:'contain'}}/>
  <Img src={asset('sleep-foods.png')} style={{position:'absolute',top:450,right:25,width:650,height:246,objectFit:'contain'}}/>
  <Img src={asset('sunrise.png')} style={{position:'absolute',top:704,right:24,width:648,height:252,objectFit:'contain'}}/>
  <div style={{position:'absolute',top:986,left:54,right:54,textAlign:'center',fontSize:40,...copy}}><span style={{color:green}}>Dim lights and cut screens</span> 1-<br/>2 hours before bed</div>
  <div style={{position:'absolute',top:1154,left:54,right:54,textAlign:'center',fontSize:42,...copy}}><span style={{color:green}}>Consistent sleep</span> schedule</div>
  <div style={{position:'absolute',top:1292,left:54,right:54,textAlign:'center',fontSize:39,...copy}}>Tart cherries, walnuts,<br/>tomatoes — <span style={{color:green}}>natural dietary<br/>melatonin</span> sources</div>
  <div style={{position:'absolute',top:1510,left:54,right:54,textAlign:'center',fontSize:39,...copy}}><span style={{color:green}}>Morning sunlight</span> — resets<br/>the rhythm that governs<br/>evening release</div>
  <Footer top={1860}/>
</Paper>;

const Closing: React.FC = () => <Paper>
  <Header/>
  <div style={{...title,top:440,fontSize:86,lineHeight:1.52}}><div>YOUR SKIN REPAIRS</div><div>ITSELF EVERY NIGHT.</div><div>MOST MEN JUST NEVER</div><div>LET IT FINISH.</div></div>
  <Img src={asset('potential-ai-icon.png')} style={{position:'absolute',top:1205,left:451,width:178,height:178,objectFit:'contain'}}/>
  <div style={{position:'absolute',top:1410,left:32,right:32,textAlign:'center',fontFamily:bodyFont,lineHeight:1.08}}><div style={{fontSize:42,fontWeight:1000}}>DOWNLOAD</div><div style={{fontSize:68,fontWeight:1000,color:red}}>POTENTIAL AI</div><div style={{fontSize:40,fontWeight:1000}}>FROM THE APP STORE</div></div>
  <div style={{position:'absolute',top:1690,left:42,right:42,textAlign:'center',fontFamily:bodyFont,fontSize:30,lineHeight:1.2,fontWeight:950,color:red}}>(Send this to someone on there<br/>phone till 2am every night)</div>
  <Footer top={1860}/>
</Paper>;

export const PotentialAIMelatoninCarousel: React.FC = () => {
  const frame=useCurrentFrame();
  const slides=[<Cover key="1"/>,<BeforeAfter key="2"/>,<Melatonin key="3"/>,<Problem key="4"/>,<Fix key="5"/>,<Closing key="6"/>];
  return slides[Math.min(frame,slides.length-1)];
};
