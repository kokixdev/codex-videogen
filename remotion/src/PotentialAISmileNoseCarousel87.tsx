import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e33f43';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post87/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow:'hidden',background:'#f3f0e9',color:ink}}><Img src={asset('crumpled-paper.png')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}}/><AbsoluteFill style={{backgroundColor:'rgba(255,253,248,0.08)'}}/>{children}</AbsoluteFill>;
const Header: React.FC = () => <div style={{position:'absolute',zIndex:20,top:112,left:70,right:70,display:'flex',justifyContent:'space-between',color:grey,fontFamily:serif,fontSize:23,lineHeight:1.08,fontWeight:800,letterSpacing:1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign:'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position:'absolute',zIndex:20,top:1842,left:0,right:0,textAlign:'center',color:'#817c73',fontFamily:serif,fontSize:22,fontWeight:800,letterSpacing:2}}>@POTENTIALAI</div>;
const Swipe: React.FC = () => <div style={{position:'absolute',zIndex:20,top:1728,left:0,right:0,textAlign:'center',color:ink,fontFamily:serif,fontSize:35,fontWeight:900,fontStyle:'italic',letterSpacing:1.2}}>SLIDE TO LEARN <span style={{fontStyle:'normal',fontSize:49}}>⟶</span></div>;
const Title: React.FC<{top:number;left?:number;width?:number;size:number;align?:'left'|'center'|'right';line?:number;children:React.ReactNode}> = ({top,left=72,width=936,size,align='left',line=1.1,children}) => <div style={{position:'absolute',zIndex:8,top,left,width,textAlign:align,color:ink,fontFamily:serif,fontSize:size,lineHeight:line,fontWeight:900,letterSpacing:2}}>{children}</div>;
const Copy: React.FC<{top:number;left?:number;width?:number;size?:number;align?:'left'|'center'|'right';line?:number;color?:string;italic?:boolean;children:React.ReactNode}> = ({top,left=72,width=936,size=39,align='left',line=1.17,color=ink,italic=false,children}) => <div style={{position:'absolute',zIndex:8,top,left,width,textAlign:align,color,fontFamily:serif,fontSize:size,lineHeight:line,fontWeight:800,letterSpacing:.8,fontStyle:italic?'italic':'normal'}}>{children}</div>;
const Pic: React.FC<{name:string;top:number;left:number;width:number;height:number;fit?:'contain'|'cover';z?:number}> = ({name,top,left,width,height,fit='contain',z=6}) => <Img src={asset(name)} style={{position:'absolute',zIndex:z,top,left,width,height,objectFit:fit}}/>;
const PhotoTile: React.FC<{name:string;top:number;left:number;width:number;height:number;tone?:string;fit?:'contain'|'cover'}> = ({name,top,left,width,height,tone='#d3cbc0',fit='contain'}) => <div style={{position:'absolute',zIndex:5,top,left,width,height,overflow:'hidden',background:tone,border:'1px solid rgba(35,31,28,.18)',boxShadow:'0 2px 8px rgba(30,27,24,.12)'}}><Img src={asset(name)} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:fit,objectPosition:'center'}}/></div>;
const Rule: React.FC<{top:number;left?:number;width?:number}> = ({top,left=80,width=920}) => <div style={{position:'absolute',zIndex:7,top,left,width,height:5,background:ink}}><div style={{position:'absolute',width:19,height:19,borderRadius:'50%',background:ink,top:-7,left:'calc(50% - 9px)'}}/></div>;
const AppCTA: React.FC = () => <><div style={{position:'absolute',zIndex:6,top:1275,left:420,width:240,height:240,borderRadius:48,background:'#fffdf8',border:'2px solid rgba(35,31,28,.08)',boxShadow:'0 9px 26px rgba(40,34,27,.15)',display:'flex',alignItems:'center',justifyContent:'center'}}><Img src={asset('potential-ai-icon.png')} style={{width:170,height:190,objectFit:'contain'}}/></div><Copy top={1550} left={35} width={1010} size={43} line={1.04} align="center">DOWNLOAD<br/><span style={{fontSize:62,color:red}}>POTENTIAL AI</span><br/>FROM THE APP STORE</Copy></>;
const AnatomyLabels: React.FC = () => <><svg viewBox="0 0 440 430" style={{position:'absolute',zIndex:7,top:370,left:590,width:430,height:430}} fill="none" stroke="#c83b3b" strokeWidth="3"><path d="M275 68 365 50M268 137l108-8M295 206l79 7M304 284l58 28"/></svg><div style={{position:'absolute',zIndex:8,top:398,left:806,width:213,fontFamily:serif,fontSize:20,lineHeight:1.1,fontWeight:800,color:'#242321',textShadow:'0 1px #fff',background:'rgba(255,253,248,.78)',padding:'6px 8px'}}>PROCERUS<br/><br/>NASALIS (TRANSVERSE)<br/><br/>NASALIS (ALAR)<br/><br/>DEPRESSOR SEPTI NASI</div></>;

const Cover: React.FC = () => <Paper><Header/>
  <PhotoTile name="neutral-before.png" top={235} left={52} width={476} height={370} tone="linear-gradient(135deg,#d5c9bd,#a5998f)"/>
  <PhotoTile name="smiling-after.png" top={235} left={552} width={476} height={370} tone="linear-gradient(135deg,#d5c9bd,#a5998f)"/>
  <Title top={655} left={60} width={960} size={78} align="center" line={1.04}>WHY DOES YOUR<br/><span style={{color:red}}>NOSE</span> GET BIGGER<br/>WHEN YOU<br/>SMILE??</Title>
  <Rule top={1085} left={160} width={760}/>
  <Copy top={1190} left={100} width={880} size={54} align="center" italic>AND ITS NOT ALWAYS<br/>A BAD THING!</Copy><Swipe/><Footer/>
</Paper>;

const QuickInsight: React.FC = () => <Paper><Header/><Title top={285} width={730} size={80}>QUICK INSIGHT</Title><Rule top={405}/><Pic name="quick-insight.png" top={205} left={800} width={235} height={240}/>
  <Copy top={495} width={780} size={43}>WHEN YOU SMILE</Copy>
  <Copy top={635} width={610} size={40}>YOU’RE NOT JUST MOVING<br/>YOUR MOUTH</Copy>
  <Copy top={815} width={610} size={39}>YOU’RE ACTIVATING<br/>DOZENS OF FACIAL<br/>MUSCLES</Copy>
  <Copy top={1080} width={540} size={38}>INCLUDING MUSCLES<br/>ATTACHED AROUND THE<br/>NOSE</Copy>
  <PhotoTile name="smiling-man.png" top={845} left={655} width={370} height={400} tone="#d9c8b9"/>
  <Copy top={1390} width={920} size={37}>THIS IS WHY NOSE SHAPE CHANGES<br/>DURING EXPRESSION</Copy><Swipe/><Footer/>
</Paper>;

const MainReason: React.FC = () => <Paper><Header/><Title top={280} width={900} size={82}>THE MAIN REASON</Title>
  <Pic name="nasal-muscles.png" top={380} left={585} width={440} height={430}/><AnatomyLabels/>
  <Copy top={490} width={500} size={34}>ONE THING ALMOST<br/>NOBODY MENTIONS</Copy>
  <Copy top={625} width={500} size={36}>IS THE ALAR MUSCLES</Copy>
  <Copy top={760} width={500} size={34}>THESE MUSCLES HELP MOVE<br/>THE NOSTRILS</Copy>
  <Copy top={905} width={500} size={34}>AND ELEVATE PARTS OF<br/>THE UPPER LIP</Copy>
  <Copy top={1050} width={500} size={34}>WHEN THEY CONTRACT<br/>STRONGLY</Copy>
  <Copy top={1190} width={500} size={35}>THE NOSTRILS WIDEN</Copy>
  <Copy top={1325} width={500} size={34}>AND THE NOSE APPEARS<br/>LARGER</Copy>
  <Copy top={1480} width={500} size={35}>DURING SMILING</Copy><Swipe/><Footer/>
</Paper>;

const NoticeMore: React.FC = () => <Paper><Header/><Title top={280} width={960} size={70} line={1.08}>WHY SOME PEOPLE<br/>NOTICE IT MORE</Title>
  <Pic name="thinking-people.png" top={590} left={735} width={285} height={280}/>
  <Copy top={555} width={600} size={38}>NOT EVERYONE EXPERIENCES<br/>IT EQUALLY</Copy>
  <Copy top={730} width={600} size={39}>FACTORS INCLUDE:</Copy>
  <Copy top={860} width={600} size={38} line={1.25}>NOSE SHAPE<br/>FACIAL ANATOMY<br/>MUSCLE STRENGTH<br/>AND SMILE INTENSITY</Copy>
  <Copy top={1260} width={850} size={38}>THIS IS WHY SOME PEOPLE<br/>BARELY NOTICE IT</Copy>
  <Copy top={1450} width={850} size={38}>WHILE OTHERS SEE A<br/>DRAMATIC CHANGE</Copy><Swipe/><Footer/>
</Paper>;

const Attractive: React.FC = () => <Paper><Header/><Title top={285} width={900} size={80}>IS IT ATTRACTIVE?</Title>
  <Copy top={510} width={900} size={39}>HERE’S THE INTERESTING<br/>PART</Copy>
  <Copy top={690} width={560} size={37}>A SMALL AMOUNT OF<br/>NASAL WIDENING</Copy>
  <Copy top={870} width={560} size={37}>OFTEN MAKES A SMILE<br/>LOOK:</Copy>
  <Copy top={1020} width={545} size={36} line={1.22}>MORE GENUINE<br/>MORE EXPRESSIVE<br/>AND MORE TRUSTWORTHY</Copy>
  <PhotoTile name="smiling-hand-hair.png" top={710} left={650} width={375} height={440} tone="#c9b8a9"/>
  <Copy top={1310} width={860} size={37}>THE PROBLEM IS USUALLY<br/>EXCESSIVE WIDENING</Copy>
  <Copy top={1510} width={840} size={37}>NOT WIDENING ITSELF</Copy><Swipe/><Footer/>
</Paper>;

const WrinkleConnection: React.FC = () => <Paper><Header/><Title top={275} width={900} size={78} line={1.06}>THE WRINKLE<br/>CONNECTION</Title>
  <Copy top={500} width={560} size={37}>STRONG SMILING PATTERNS</Copy>
  <Copy top={640} width={560} size={37}>ALSO AFFECT SKIN MOVEMENT</Copy>
  <Copy top={790} width={560} size={37}>OVER YEARS</Copy>
  <Copy top={915} width={560} size={36}>REPEATED FACIAL EXPRESSIONS<br/>CONTRIBUTE TO:</Copy>
  <Copy top={1080} width={520} size={36} line={1.2}>NASOLABIAL FOLDS<br/>SMILE LINES<br/>AND SKIN CREASING</Copy>
  <PhotoTile name="smile-lines.png" top={820} left={620} width={410} height={410} tone="#c39b87"/>
  <Copy top={1390} width={560} size={36}>EXPRESSION CREATES<br/>CHARACTER</Copy>
  <Copy top={1550} width={560} size={36}>BUT IT ALSO LEAVES EVIDENCE</Copy><Swipe/><Footer/>
</Paper>;

const StopIt: React.FC = () => <Paper><Header/><Title top={285} width={900} size={82}>CAN YOU STOP IT?</Title>
  <Pic name="pink-question.png" top={575} left={730} width={290} height={360}/>
  <Copy top={500} width={590} size={37}>MOST PEOPLE ONLINE<br/>CLAIM:</Copy>
  <Copy top={650} width={590} size={37} line={1.24}>FACE EXERCISES<br/>NOSE EXERCISES<br/>OR RANDOM GADGETS</Copy>
  <Copy top={900} width={620} size={37}>CAN STOP NASAL SPREADING</Copy>
  <Copy top={1060} width={620} size={37}>THEY USUALLY CAN’T</Copy>
  <Copy top={1220} width={680} size={36} line={1.2}>BECAUSE THE MOVEMENT IS<br/>DRIVEN BY NORMAL FACIAL<br/>ANATOMY</Copy>
  <Copy top={1510} width={620} size={37}>NOT A DEFECT</Copy><Swipe/><Footer/>
</Paper>;

const Summary: React.FC = () => <Paper><Header/><Title top={285} width={620} size={91}>SUMMARY</Title>
  <Pic name="color-checklist.png" top={220} left={700} width={310} height={410}/>
  <Title top={665} width={850} size={68}>WHAT TO DO:</Title>
  <Copy top={845} width={960} size={42}>• &nbsp; IMPROVE SKIN QUALITY</Copy>
  <Copy top={1005} width={960} size={42}>• &nbsp; REDUCE FACIAL PUFFINESS</Copy>
  <Copy top={1165} width={960} size={42}>• &nbsp; MAINTAIN HEALTHY BODY FAT</Copy>
  <Copy top={1325} width={965} size={39} line={1.15}>• &nbsp; STOP OBSESSING OVER TINY<br/><span style={{paddingLeft:48}}>MOVEMENTS</span></Copy>
  <Copy top={1515} width={960} size={42}>• &nbsp; FOCUS ON OVERALL FACIAL HARMONY</Copy><Swipe/><Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <Copy top={375} left={65} width={950} size={55} align="center" line={1.2}>A SMILE ISN’T<br/>SUPPOSED TO LOOK<br/>FROZEN</Copy>
  <Copy top={685} left={65} width={950} size={55} align="center" line={1.2}>IT’S SUPPOSED TO<br/>LOOK HUMAN</Copy>
  <Copy top={960} left={65} width={950} size={54} align="center" line={1.2}>THAT’S WHAT MAKES<br/>IT ATTRACTIVE</Copy>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAISmileNoseCarousel87: React.FC = () => { const frame=useCurrentFrame(); const slides=[<Cover key="1"/>,<QuickInsight key="2"/>,<MainReason key="3"/>,<NoticeMore key="4"/>,<Attractive key="5"/>,<WrinkleConnection key="6"/>,<StopIt key="7"/>,<Summary key="8"/>,<Closing key="9"/>]; return slides[Math.min(frame,slides.length-1)]; };
