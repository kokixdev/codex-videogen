import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e33f43';
const grey = '#77736c';
const green = '#087e52';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post86/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow:'hidden',background:'#f3f0e9',color:ink}}><Img src={asset('crumpled-paper.png')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}}/><AbsoluteFill style={{backgroundColor:'rgba(255,253,248,0.08)'}}/>{children}</AbsoluteFill>;
const Header: React.FC = () => <div style={{position:'absolute',zIndex:20,top:112,left:70,right:70,display:'flex',justifyContent:'space-between',color:grey,fontFamily:serif,fontSize:23,lineHeight:1.08,fontWeight:800,letterSpacing:1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign:'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position:'absolute',zIndex:20,top:1842,left:0,right:0,textAlign:'center',color:'#817c73',fontFamily:serif,fontSize:22,fontWeight:800,letterSpacing:2}}>@POTENTIALAI</div>;
const Swipe: React.FC = () => <div style={{position:'absolute',zIndex:20,top:1728,left:0,right:0,textAlign:'center',color:ink,fontFamily:serif,fontSize:35,fontWeight:900,fontStyle:'italic',letterSpacing:1.2}}>SLIDE TO LEARN <span style={{fontStyle:'normal',fontSize:49}}>⟶</span></div>;
const Title: React.FC<{top:number;left?:number;width?:number;size:number;align?:'left'|'center'|'right';line?:number;children:React.ReactNode}> = ({top,left=72,width=936,size,align='left',line=1.1,children}) => <div style={{position:'absolute',zIndex:8,top,left,width,textAlign:align,color:ink,fontFamily:serif,fontSize:size,lineHeight:line,fontWeight:900,letterSpacing:2}}>{children}</div>;
const Copy: React.FC<{top:number;left?:number;width?:number;size?:number;align?:'left'|'center'|'right';line?:number;color?:string;italic?:boolean;children:React.ReactNode}> = ({top,left=72,width=936,size=39,align='left',line=1.17,color=ink,italic=false,children}) => <div style={{position:'absolute',zIndex:8,top,left,width,textAlign:align,color,fontFamily:serif,fontSize:size,lineHeight:line,fontWeight:800,letterSpacing:.8,fontStyle:italic?'italic':'normal'}}>{children}</div>;
const Pic: React.FC<{name:string;top:number;left:number;width:number;height:number;fit?:'contain'|'cover';z?:number}> = ({name,top,left,width,height,fit='contain',z=6}) => <Img src={asset(name)} style={{position:'absolute',zIndex:z,top,left,width,height,objectFit:fit}}/>;
const PhotoTile: React.FC<{name:string;top:number;left:number;width:number;height:number;tone?:string;fit?:'contain'|'cover'}> = ({name,top,left,width,height,tone='#d3cbc0',fit='contain'}) => <div style={{position:'absolute',zIndex:5,top,left,width,height,overflow:'hidden',background:tone,border:'1px solid rgba(35,31,28,.18)',boxShadow:'0 2px 8px rgba(30,27,24,.12)'}}><Img src={asset(name)} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:fit,objectPosition:'center'}}/></div>;
const Rule: React.FC<{top:number;left?:number;width?:number}> = ({top,left=80,width=920}) => <div style={{position:'absolute',zIndex:7,top,left,width,height:5,background:ink}}><div style={{position:'absolute',width:19,height:19,borderRadius:'50%',background:ink,top:-7,left:'calc(50% - 9px)'}}/></div>;
const AppCTA: React.FC = () => <><div style={{position:'absolute',zIndex:6,top:1160,left:420,width:240,height:240,borderRadius:48,background:'#fffdf8',border:'2px solid rgba(35,31,28,.08)',boxShadow:'0 9px 26px rgba(40,34,27,.15)',display:'flex',alignItems:'center',justifyContent:'center'}}><Img src={asset('potential-ai-icon.png')} style={{width:170,height:190,objectFit:'contain'}}/></div><Copy top={1460} left={35} width={1010} size={45} line={1.08} align="center">DOWNLOAD<br/><span style={{fontSize:65,color:red}}>POTENTIAL AI</span><br/>FROM THE APP STORE</Copy></>;

const Cover: React.FC = () => <Paper><Header/>
  <PhotoTile name="smoker.png" top={235} left={52} width={476} height={390} tone="linear-gradient(135deg,#7f7a74,#504d49)"/>
  <PhotoTile name="joint-photo.png" top={235} left={552} width={476} height={390} tone="repeating-linear-gradient(0deg,#e1d1ab 0px,#e1d1ab 27px,#c9b88f 29px,#eadcbb 32px)"/>
  <Title top={695} left={208} width={664} size={94} align="center" line={1.02}>HOW<br/><span style={{color:red}}>CANNABIS</span><br/>CHANGES<br/>YOUR FACE</Title>
  <Pic name="cannabis-leaf.png" top={830} left={5} width={235} height={225}/><Pic name="cannabis-leaf.png" top={830} left={840} width={235} height={225}/>
  <Rule top={1195} left={150} width={780}/>
  <Copy top={1302} left={95} width={890} size={51} align="center" italic>ALMOST NO ONE TALKS<br/>ABOUT IT!</Copy>
  <Pic name="joint.png" top={1310} left={800} width={200} height={150}/><Swipe/><Footer/>
</Paper>;

const QuickInsight: React.FC = () => <Paper><Header/><Title top={290} width={730} size={80}>QUICK INSIGHT</Title><Rule top={410}/><Pic name="dopamine-brain.png" top={220} left={790} width={240} height={230}/>
  <Copy top={505} width={860} size={43}>CANNABIS AFFECTS MORE<br/>THAN MOOD</Copy>
  <Copy top={655} width={510} size={40}>IT INFLUENCES:</Copy>
  <Copy top={770} width={430} size={37} line={1.25}>SLEEP<br/>EYES<br/>HORMONES<br/>DOPAMINE<br/>APPETITE<br/>AND FACIAL<br/>APPEARANCE</Copy>
  <PhotoTile name="hand-joint.png" top={780} left={565} width={450} height={420} tone="#c5b39e"/>
  <Copy top={1245} width={900} size={40}>THIS IS WHY LONG-TERM<br/>USERS OFTEN DEVELOP A<br/>DISTINCT LOOK</Copy>
  <Copy top={1500} width={900} size={40}>EVEN WHEN THEY DON’T<br/>NOTICE IT</Copy><Swipe/><Footer/>
</Paper>;

const EyeArea: React.FC = () => <Paper><Header/><Title top={275} width={960} size={72} line={1.05}>THE OBVIOUS ONE -<br/>EYE AREA</Title>
  <Copy top={495} width={550} size={36}>ONE THING ALMOST<br/>EVERYBODY NOTICES</Copy><Copy top={615} width={550} size={37}>IS THE EYE AREA</Copy>
  <PhotoTile name="red-eyes.png" top={500} left={640} width={385} height={390} tone="#c7aa99" fit="cover"/>
  <Copy top={800} width={520} size={37}>CANNABIS CAUSES:</Copy>
  <Copy top={930} width={555} size={35} line={1.25}>VASODILATION<br/>EYE REDNESS<br/>AND ALTERED TEAR<br/>DYNAMICS</Copy>
  <Copy top={1190} width={850} size={38}>OVER TIME THIS CAN CREATE:</Copy>
  <Copy top={1310} width={900} size={37} line={1.2}>DULLER EYES<br/>MORE IRRITATION<br/>AND LESS SCLERAL BRIGHTNESS</Copy>
  <Copy top={1570} width={950} size={37}>WHICH SUBTLY AFFECTS ATTRACTIVENESS</Copy><Swipe/><Footer/>
</Paper>;

const Dopamine: React.FC = () => <Paper><Header/><Title top={285} width={690} size={86}>DOPAMINE</Title>
  <Pic name="dopamine-brain.png" top={430} left={685} width={330} height={310}/>
  <Copy top={515} width={570} size={38}>ONE THING ALMOST<br/>NOBODY MENTIONS</Copy>
  <Copy top={655} width={620} size={38}>IS DOPAMINE SIGNALLING</Copy>
  <Copy top={800} width={850} size={37}>FREQUENT STIMULATION CAN<br/>REDUCE MOTIVATION FOR<br/>DIFFICULT REWARDS</Copy>
  <Copy top={1070} width={620} size={38}>THIS OFTEN AFFECTS:</Copy>
  <Copy top={1190} width={580} size={38} line={1.22}>POSTURE<br/>EXPRESSION<br/>EYE CONTACT<br/>AND OVERALL PRESENCE</Copy>
  <Copy top={1510} width={930} size={36}>THE FACE REFLECTS NEUROLOGICAL STATE<br/>MORE THAN PEOPLE REALISE</Copy><Swipe/><Footer/>
</Paper>;

const SleepQuality: React.FC = () => <Paper><Header/><Title top={285} width={840} size={82}>SLEEP QUALITY</Title>
  <Pic name="sleep-gauge.png" top={600} left={700} width={310} height={300}/>
  <Copy top={535} width={900} size={39}>MANY PEOPLE THINK CANNABIS<br/>IMPROVES SLEEP</Copy>
  <Copy top={730} width={600} size={37}>BUT SLEEP QUALITY AND<br/>SLEEP SEDATION AREN’T<br/>THE SAME THING</Copy>
  <Copy top={960} width={900} size={39}>FREQUENT USE CAN REDUCE<br/>REM SLEEP</Copy>
  <Copy top={1160} width={600} size={39}>WHICH IS IMPORTANT FOR:</Copy>
  <Copy top={1290} width={570} size={39} line={1.25}>RECOVERY<br/>COGNITION<br/>AND NERVOUS SYSTEM<br/>FUNCTION</Copy>
  <Copy top={1550} width={930} size={37}>POOR RECOVERY OFTEN SHOWS IN THE FACE FIRST</Copy><Swipe/><Footer/>
</Paper>;

const Appetite: React.FC = () => <Paper><Header/><Title top={270} width={900} size={78} line={1.07}>APPETITE &amp;<br/>INFLAMMATION</Title>
  <Copy top={500} width={900} size={39}>CANNABIS CHANGES APPETITE<br/>SIGNALLING TOO</Copy>
  <Copy top={675} width={850} size={39}>FOR SOME PEOPLE THIS LEADS TO:</Copy>
  <Copy top={810} width={500} size={37} line={1.22}>OVEREATING<br/>HIGHER INFLAMMATION<br/>AND POORER FOOD CHOICES</Copy>
  <Copy top={1070} width={450} size={39}>WHICH AFFECTS:</Copy>
  <Copy top={1190} width={450} size={37} line={1.25}>SKIN<br/>FACIAL LEANNESS<br/>AND DEFINITION</Copy>
  <div style={{position:'absolute',zIndex:5,top:875,right:42,width:400,height:440,background:'#fffaf0',border:'2px solid #b9aa8e',boxShadow:'0 5px 14px rgba(35,31,28,.12)',transform:'rotate(1deg)'}}><div style={{fontFamily:serif,fontSize:27,fontWeight:900,textAlign:'center',lineHeight:1.05,padding:'15px 10px 0'}}>THE BEST MUNCHIES<br/>FOR YOUR 420 PARTY!!</div><Img src={asset('snacks.png')} style={{position:'absolute',left:25,right:25,bottom:18,width:350,height:315,objectFit:'contain'}}/></div>
  <div style={{position:'absolute',zIndex:7,top:835,right:20,width:78,height:78,borderRadius:'50%',background:'#ed202c',color:'white',display:'flex',alignItems:'center',justifyContent:'center',fontSize:50,fontWeight:900,fontFamily:'Arial'}}>✕</div>
  <Swipe/><Footer/>
</Paper>;

const Helps: React.FC = () => <Paper><Header/><Title top={270} width={850} size={78} line={1.05}>WHAT ACTUALLY<br/>HELPS</Title>
  <Pic name="questions.png" top={350} left={720} width={315} height={250}/>
  <Copy top={595} width={530} size={40}>IF YOU USE CANNABIS:</Copy>
  <Copy top={735} width={585} size={38} line={1.23}>PRIORITISE SLEEP<br/>STAY ACTIVE<br/>EAT WELL<br/>HYDRATE PROPERLY<br/>AND AVOID<br/>CONSTANT USE</Copy>
  <Pic name="thumbs-up.png" top={1130} left={710} width={320} height={280}/>
  <Copy top={1320} width={700} size={38} line={1.2}>FREQUENCY OFTEN<br/>MATTERS MORE THAN<br/>THE SUBSTANCE ITSELF</Copy><Swipe/><Footer/>
</Paper>;

const Summary: React.FC = () => <Paper><Header/><Title top={285} width={620} size={91}>SUMMARY</Title>
  <Pic name="checklist.png" top={230} left={675} width={340} height={410}/>
  <Title top={665} width={850} size={68}>WHAT TO DO:</Title>
  <Copy top={845} width={960} size={43}>• &nbsp; IMPROVE RECOVERY</Copy>
  <Copy top={1015} width={960} size={43}>• &nbsp; PROTECT SLEEP QUALITY</Copy>
  <Copy top={1185} width={960} size={43}>• &nbsp; MAINTAIN GOOD NUTRITION</Copy>
  <Copy top={1355} width={960} size={43}>• &nbsp; STAY HYDRATED</Copy>
  <Copy top={1525} width={980} size={39} line={1.15}>• &nbsp; REDUCE CHRONIC USE IF<br/><span style={{paddingLeft:48}}>APPEARANCE IS A PRIORITY</span></Copy><Swipe/><Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <Copy top={400} left={65} width={950} size={57} align="center" line={1.22}>YOUR APPEARANCE<br/>FOLLOWS YOUR<br/>HABITS</Copy>
  <Copy top={800} left={65} width={950} size={57} align="center" line={1.22}>WHETHER YOU<br/>NOTICE IT OR NOT</Copy>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAICannabisEffectsCarousel86: React.FC = () => { const frame=useCurrentFrame(); const slides=[<Cover key="1"/>,<QuickInsight key="2"/>,<EyeArea key="3"/>,<Dopamine key="4"/>,<SleepQuality key="5"/>,<Appetite key="6"/>,<Helps key="7"/>,<Summary key="8"/>,<Closing key="9"/>]; return slides[Math.min(frame,slides.length-1)]; };
