import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#191919';
const red = '#c92f2b';
const green = '#2f8b50';
const displayFont = 'Anton, Impact, "Arial Narrow", sans-serif';
const bodyFont = 'Plus Jakarta Sans, Arial, sans-serif';
const asset = (name: string) => staticFile('potential-ai-post29/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{overflow: 'hidden', color: ink, backgroundColor: '#f3f0e9'}}>
    <Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,0.14)'}} />
    {children}
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: 'absolute', zIndex: 10, top: 148, left: 94, right: 94, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', color: '#77736c', fontFamily: bodyFont, fontSize: 28, lineHeight: 1.15, fontWeight: 850, letterSpacing: 1.6}}>
    <span style={{width: 215}}>IMPROVE ALL<br />ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span>
  </div>
);
const Footer: React.FC<{top?: number}> = ({top=1780}) => (
  <div style={{position:'absolute',zIndex:10,top,left:0,right:0,color:'#817c73',fontFamily:bodyFont,fontSize:24,fontWeight:850,letterSpacing:2.2,textAlign:'center'}}>POTENTIAL AI</div>
);

const Cover: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position:'absolute',top:265,left:22,right:22,textAlign:'center',fontFamily:displayFont,fontSize:124,lineHeight:1.03}}>
      <div>HOW <span style={{color:red}}>BURNT FOOD</span></div><div>CHANGES YOUR</div><div>FACE</div>
    </div>
    <div style={{position:'absolute',top:665,left:40,right:40,textAlign:'center',fontFamily:bodyFont,fontSize:44,lineHeight:1.12,fontWeight:950}}>(most men have never heard of this)</div>
    <Img src={asset('cover-person.png')} style={{position:'absolute',top:815,left:0,width:1080,height:1150,objectFit:'contain',objectPosition:'center top'}} />
    <div style={{position:'absolute',top:1640,left:70,color:'#d8d3cb',fontFamily:bodyFont,fontSize:24,fontWeight:850,letterSpacing:1.4}}>POTENTIAL AI</div>
  </Paper>
);

const BeforeAfter: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position:'absolute',top:320,left:18,width:510,textAlign:'center',color:red,fontFamily:displayFont,fontSize:132,lineHeight:1}}>BEFORE</div>
    <div style={{position:'absolute',top:320,right:18,width:510,textAlign:'center',color:green,fontFamily:displayFont,fontSize:132,lineHeight:1}}>AFTER</div>
    <Img src={asset('before-after-left.png')} style={{position:'absolute',top:545,left:24,width:510,height:820,objectFit:'cover',objectPosition:'center center'}} />
    <Img src={asset('before-after-right.png')} style={{position:'absolute',top:545,right:24,width:510,height:820,objectFit:'cover',objectPosition:'center center'}} />
    <div style={{position:'absolute',zIndex:5,top:315,left:538,height:1080,width:3,backgroundColor:ink}} />
    <div style={{position:'absolute',top:1465,left:42,right:42,textAlign:'center',fontFamily:bodyFont,fontSize:46,lineHeight:1.12,fontWeight:950,fontStyle:'italic'}}><div>THIS ISN’T GENETICS-</div><div>HERE’S EXACTLY WHY <span style={{fontSize:68,fontStyle:'normal'}}>⟶</span></div></div>
    <Footer top={1790} />
  </Paper>
);

const BurnExplanation: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position:'absolute',top:225,left:16,right:16,textAlign:'center',fontFamily:displayFont,fontSize:116,lineHeight:1.02}}>
      <div>WHAT HAPPENS</div><div>WHEN YOU <span style={{color:red}}>BURN</span></div><div>YOUR FOOD</div>
    </div>
    <Img src={asset('burnt-food-pair.png')} style={{position:'absolute',top:610,left:16,width:1048,height:430,objectFit:'contain'}} />
    <div style={{position:'absolute',top:1070,left:42,right:42,textAlign:'center',fontFamily:bodyFont,fontSize:40,lineHeight:1.1,fontWeight:950}}>
      <div>Charring, grilling, and frying at</div><div>high heat triggers something called</div><div>the <span style={{color:red}}>Maillard reaction</span>, creating</div><div>compounds called <span style={{color:red}}>AGEs</span>. These</div><div>attach directly to your collagen</div><div>and elastin, <span style={{color:red}}>making skin stiffer</span></div><div><span style={{color:red}}>and less elastic</span> — the same aging</div><div>mechanism as sugar.</div>
    </div>
    <div style={{position:'absolute',top:1545,left:45,right:45,textAlign:'center',fontFamily:bodyFont,fontSize:46,lineHeight:1.08,fontWeight:950,fontStyle:'italic'}}>HERES THE SIGNS <span style={{fontSize:68,fontStyle:'normal'}}>⟶</span></div>
    <Footer top={1800} />
  </Paper>
);

const SymptomRow: React.FC<{top:number;label:React.ReactNode;image:string;imageTop?:number;imageHeight?:number}> = ({top,label,image,imageTop=top-8,imageHeight=205}) => (
  <>
    <div style={{position:'absolute',top,left:54,width:600,fontFamily:bodyFont,fontSize:44,lineHeight:1.12,fontWeight:950}}>{label}</div>
    <Img src={asset(image)} style={{position:'absolute',top:imageTop,right:38,width:350,height:imageHeight,objectFit:'contain',objectPosition:'center center'}} />
  </>
);

const Signs: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position:'absolute',top:242,left:18,right:18,textAlign:'center',fontFamily:displayFont,fontSize:120,lineHeight:1.04}}><div style={{color:red}}>HOW IT APPEARS</div><div>IN YOUR FACE</div></div>
    <SymptomRow top={555} label={<>01 / Fine lines &amp;<br />wrinkles early than<br />expected</>} image="symptom-1.png" imageTop={548} imageHeight={220} />
    <SymptomRow top={800} label={<>02 / Reduced skin<br />elasticity &amp; firmness</>} image="symptom-2.png" imageTop={792} imageHeight={205} />
    <SymptomRow top={1045} label={<>03 / Duller overall<br />complexion</>} image="symptom-3.png" imageTop={1032} imageHeight={220} />
    <SymptomRow top={1280} label={<>04 / Inflammation<br />driven skin issues</>} image="symptom-4.png" imageTop={1265} imageHeight={220} />
    <div style={{position:'absolute',top:1555,left:36,right:36,textAlign:'center',fontFamily:bodyFont,fontSize:46,lineHeight:1.08,fontWeight:950,fontStyle:'italic'}}>SWIPE TO SEE HOW TO FIX IT <span style={{fontSize:68,fontStyle:'normal'}}>⟶</span></div>
    <Footer top={1800} />
  </Paper>
);

const ActionTitle: React.FC<{children:React.ReactNode}> = ({children}) => <div style={{fontFamily:bodyFont,fontSize:56,lineHeight:1.03,fontWeight:950}}>{children}</div>;
const ActionBody: React.FC<{children:React.ReactNode}> = ({children}) => <div style={{marginTop:6,width:660,fontFamily:bodyFont,fontSize:40,lineHeight:1.1,fontWeight:950}}>{children}</div>;
const ActionRow: React.FC<{top:number;title:React.ReactNode;children:React.ReactNode;image:string;imageTop?:number;height?:number}> = ({top,title,children,image,imageTop=top,height=205}) => (
  <>
    <div style={{position:'absolute',top,left:48,width:690}}><ActionTitle>{title}</ActionTitle><ActionBody>{children}</ActionBody></div>
    <Img src={asset(image)} style={{position:'absolute',top:imageTop,right:32,width:320,height,objectFit:'contain',objectPosition:'center center'}} />
  </>
);

const WhatToDo: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position:'absolute',top:250,left:16,right:16,textAlign:'center',fontFamily:displayFont,fontSize:132,lineHeight:1.02}}>WHAT TO DO!</div>
    <ActionRow top={445} title={<>01 / <span style={{color:red}}>Stop overcooking</span></>} image="cook-1.png" imageTop={425} height={190}>Self explanatory</ActionRow>
    <ActionRow top={655} title={<>02 / <span style={{color:red}}>Try moist-heat<br />cooking</span></>} image="cook-2.png" imageTop={675} height={205}>Steaming, poaching, stewing, all form far fewer AGE’s</ActionRow>
    <ActionRow top={960} title={<>03 / <span style={{color:red}}>Marinate in something<br />acidic</span></>} image="cook-3.png" imageTop={1015} height={220}>Lemon juice or vinegar - before grilling, meaningfully cut AGE’s and HCA formation</ActionRow>
    <div style={{position:'absolute',top:1118,right:98,zIndex:5,width:106,height:34,display:'flex',alignItems:'center',justifyContent:'center',backgroundColor:'#fff8e6',border:'1px solid #c4a878',borderRadius:2,color:'#2b261e',fontFamily:bodyFont,fontSize:14,fontWeight:950,letterSpacing:.3}}>VINEGAR</div>
    <ActionRow top={1280} title={<>04 / <span style={{color:red}}>Cut off deep char</span></>} image="cook-4.png" imageTop={1300} height={210}>Cut off the deeply charred, blackened pieces specifically</ActionRow>
    <div style={{position:'absolute',top:1585,left:145,right:145,padding:'20px 18px',backgroundColor:'#3f3f3f',color:'#fff',textAlign:'center',fontFamily:bodyFont,fontSize:50,lineHeight:1.1,fontWeight:950,textDecoration:'underline'}}>SAVE THIS BEFORE YOUR<br />NEXT MEAL</div>
    <Footer top={1805} />
  </Paper>
);

const Closing: React.FC = () => (
  <Paper>
    <Header />
    <div style={{position:'absolute',top:325,left:18,right:18,textAlign:'center',fontFamily:displayFont,fontSize:112,lineHeight:1.1}}><div>YOUR FOOD</div><div>CHANGES YOUR</div><div>APPEARANCE FROM</div><div>THE INSIDE OUT</div></div>
    <div style={{position:'absolute',top:1010,left:36,right:36,textAlign:'center',color:red,fontFamily:bodyFont,fontSize:48,lineHeight:1.15,fontWeight:950}}><div>(SEND THIS TO SOMEONE WHO</div><div>BURNS EVERYTHING)</div></div>
    <Img src={asset('potential-ai-icon.png')} style={{position:'absolute',top:1325,left:469,width:142,height:142,objectFit:'contain'}} />
    <div style={{position:'absolute',top:1485,left:32,right:32,textAlign:'center',fontFamily:bodyFont,lineHeight:1.08}}><div style={{fontSize:44,fontWeight:950}}>DOWNLOAD</div><div style={{fontSize:76,fontWeight:950,color:red}}>POTENTIAL AI</div><div style={{fontSize:44,fontWeight:950}}>FROM THE APP STORE</div></div>
    <Footer top={1805} />
  </Paper>
);

export const PotentialAIBurntFoodCarousel: React.FC = () => {
  const frame=useCurrentFrame();
  const slides=[<Cover key="1"/>,<BeforeAfter key="2"/>,<BurnExplanation key="3"/>,<Signs key="4"/>,<WhatToDo key="5"/>,<Closing key="6"/>];
  return slides[Math.min(frame,slides.length-1)];
};
