import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#292826';
const red = '#e33f43';
const muted = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post94/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow: 'hidden', background: '#f3f0e9', color: ink}}><Img src={asset('crumpled-paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}}/><AbsoluteFill style={{backgroundColor: 'rgba(255,253,248,.08)'}}/>{children}</AbsoluteFill>;
const Header: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 92, left: 62, right: 62, display: 'flex', justifyContent: 'space-between', color: muted, fontFamily: serif, fontSize: 23, lineHeight: 1.06, fontWeight: 900, letterSpacing: 1.5}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign: 'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1840, left: 0, right: 0, textAlign: 'center', color: '#817c73', fontFamily: serif, fontSize: 21, fontWeight: 900, letterSpacing: 2}}>@POTENTIALAI</div>;
const Swipe: React.FC = () => <div style={{position: 'absolute', zIndex: 20, top: 1740, left: 0, right: 0, textAlign: 'center', color: ink, fontFamily: serif, fontSize: 33, fontWeight: 900, fontStyle: 'italic', letterSpacing: 1}}>SLIDE TO LEARN <span style={{fontStyle: 'normal', fontSize: 47}}>⟶</span></div>;
const Brand: React.FC<{children: React.ReactNode}> = ({children}) => <Paper><Header/>{children}<Footer/></Paper>;
const Title: React.FC<{top: number; left?: number; width?: number; size?: number; align?: 'left'|'center'; line?: number; children: React.ReactNode}> = ({top,left=70,width=940,size=76,align='left',line=1.05,children}) => <div style={{position:'absolute',zIndex:8,top,left,width,textAlign:align,color:ink,fontFamily:serif,fontSize:size,lineHeight:line,fontWeight:900,letterSpacing:1.1}}>{children}</div>;
const Copy: React.FC<{top:number;left?:number;width?:number;size?:number;align?:'left'|'center';line?:number;color?:string;children:React.ReactNode}> = ({top,left=72,width=930,size=36,align='left',line=1.16,color=ink,children}) => <div style={{position:'absolute',zIndex:8,top,left,width,textAlign:align,color,fontFamily:serif,fontSize:size,lineHeight:line,fontWeight:850,letterSpacing:.25}}>{children}</div>;
const Pic: React.FC<{name:string;top:number;left:number;width:number;height:number;fit?:'contain'|'cover';z?:number}> = ({name,top,left,width,height,fit='contain',z=6}) => <Img src={asset(name)} style={{position:'absolute',zIndex:z,top,left,width,height,objectFit:fit}}/>;
const Tile: React.FC<{name:string;top:number;left:number;width:number;height:number;fit?:'contain'|'cover';bg?:string}> = ({name,top,left,width,height,fit='contain',bg='#fffdf8'}) => <div style={{position:'absolute',zIndex:5,top,left,width,height,overflow:'hidden',background:bg,border:'1px solid rgba(35,31,28,.16)',boxShadow:'0 4px 15px rgba(30,27,24,.12)',borderRadius:7}}><Img src={asset(name)} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:fit,objectPosition:'center'}}/></div>;
const Rule: React.FC<{top:number;left?:number;width?:number}> = ({top,left=75,width=930}) => <div style={{position:'absolute',zIndex:7,top,left,width,height:5,background:ink}}><div style={{position:'absolute',width:19,height:19,borderRadius:'50%',background:ink,top:-7,left:'calc(50% - 9px)'}}/></div>;
const AppCTA: React.FC = () => <>
  <div style={{position:'absolute',zIndex:6,top:1325,left:424,width:232,height:232,borderRadius:48,background:'#fffdf8',border:'2px solid rgba(35,31,28,.08)',boxShadow:'0 9px 26px rgba(40,34,27,.15)',display:'flex',alignItems:'center',justifyContent:'center'}}><Img src={asset('potential-ai-icon.png')} style={{width:166,height:182,objectFit:'contain'}}/></div>
  <Copy top={1582} left={28} width={1024} size={42} line={1.02} align="center">DOWNLOAD<br/><span style={{fontSize:59,color:red}}>POTENTIAL AI</span><br/>FROM THE APP STORE</Copy>
</>;

const Cover: React.FC = () => <Brand>
  <Tile name="runners.png" top={210} left={52} width={476} height={350} fit="contain" bg="#d9e2dd"/>
  <Tile name="basketball-height-compare.png" top={210} left={552} width={476} height={350} fit="contain" bg="#dedbd5"/>
  <div style={{position:'absolute',zIndex:8,top:460,left:578,width:424,textAlign:'center',fontFamily:serif,fontSize:27,lineHeight:1.05,fontWeight:900,color:'#fff',background:'rgba(22,24,28,.82)',padding:'8px 0'}}>CRAZIEST GROWTH SPURTS IN NBA</div>
  <div style={{position:'absolute',zIndex:8,top:496,left:578,width:424,textAlign:'center',fontFamily:serif,fontSize:45,lineHeight:1,fontWeight:900,color:'#fff',background:'rgba(22,24,28,.9)',padding:'4px 0'}}>5'8" » 6'3"</div>
  <div style={{position:'absolute',zIndex:8,top:545,left:578,width:424,textAlign:'center',fontFamily:serif,fontSize:19,lineHeight:1,fontWeight:900,color:'#fff',background:'rgba(22,24,28,.9)',padding:'4px 0'}}>IN SOPHOMORE YEAR&nbsp;&nbsp; / &nbsp;&nbsp;IN SENIOR YEAR</div>
  <Title top={620} left={45} width={990} size={81} align="center" line={1.0}>HOW TO<br/>ACTUALLY<br/><span style={{color:red}}>HEIGHTMAX</span></Title>
  <Rule top={935} left={150} width={780}/>
  <Copy top={1000} left={130} width={820} size={43} align="center" line={1.1}><i>WHAT ACTUALLY<br/>INFLUENCES GROWTH?</i></Copy>
  <Pic name="height-chart-boy.png" top={1240} left={55} width={250} height={355}/>
  <Pic name="basketball-dunk.png" top={1230} left={750} width={280} height={360}/>
  <Swipe/>
</Brand>;

const QuickInsight: React.FC = () => <Brand>
  <Title top={270} width={770} size={78}>QUICK INSIGHT</Title><Rule top={372} left={70} width={660}/><Pic name="brain-bulb.png" top={225} left={820} width={205} height={235}/>
  <Copy top={478} width={600} size={36}>THERE’S NO DENYING THAT<br/>HEIGHT IS HEAVILY GENETIC</Copy>
  <Copy top={645} width={610} size={36}>BUT GROWTH POTENTIAL IS<br/>ALSO INFLUENCED BY:</Copy>
  <Copy top={805} width={520} size={38} line={1.3}>SLEEP<br/>NUTRITION<br/>HORMONES<br/>BONE LOADING<br/>AND SUNLIGHT EXPOSURE</Copy>
  <Tile name="height-chart-boy.png" top={745} left={680} width={345} height={570} bg="#dce5e6"/>
  <Copy top={1390} width={920} size={36}>ESPECIALLY DURING PUBERTY AND DEVELOPMENT</Copy><Swipe/>
</Brand>;

const GrowthHormone: React.FC = () => <Brand>
  <Title top={270} width={920} size={76}>GROWTH HORMONE<br/>&amp; SLEEP</Title>
  <Copy top={495} width={600} size={35}>MOST GROWTH HORMONE<br/>RELEASE HAPPENS DURING<br/>DEEP SLEEP</Copy>
  <Copy top={655} width={590} size={35}>ESPECIALLY EARLY IN THE<br/>NIGHT</Copy>
  <Copy top={805} width={560} size={35}>GH HELPS REGULATE:</Copy>
  <Copy top={930} width={550} size={35} line={1.25}>IGF-1<br/>BONE GROWTH<br/>AND TISSUE REPAIR<br/>PATHWAYS</Copy>
  <Tile name="sleeping-teen.png" top={705} left={630} width={395} height={340} bg="#b8c4cf"/>
  <Copy top={1305} width={900} size={34}>POOR SLEEP DURING DEVELOPMENT<br/>CAN REDUCE GROWTH OPTIMISATION<br/>SIGNIFICANTLY</Copy><Swipe/>
</Brand>;

const IGF1: React.FC = () => <Brand>
  <Title top={275} width={980} size={76}>IGF1 &amp;<br/>OSTEOBLASTS</Title>
  <Copy top={490} width={595} size={35}>ONE THING ALMOST NOBODY<br/>MENTIONS</Copy>
  <Copy top={610} width={600} size={35}>IS OSTEOBLAST ACTIVITY</Copy>
  <Copy top={730} width={585} size={33}>OSTEOBLASTS ARE THE CELLS<br/>RESPONSIBLE FOR BUILDING BONE</Copy>
  <Copy top={890} width={590} size={34}>IGF-1 STRONGLY STIMULATES<br/>THESE PATHWAYS</Copy>
  <Pic name="osteoblast-bone.png" top={630} left={650} width={375} height={600}/>
  <Copy top={1115} width={910} size={32}>AND IS HEAVILY LINKED TO BONE MINERAL DENSITY<br/>AND SKELETAL GROWTH</Copy>
  <Copy top={1375} width={910} size={32}>THIS IS WHY NUTRITION AND HORMONES MATTER SO<br/>MUCH DURING PUBERTY</Copy><Swipe/>
</Brand>;

const Sunlight: React.FC = () => <Brand>
  <Title top={270} width={950} size={82}>SUNLIGHT</Title>
  <Pic name="sunlight-tree.png" top={535} left={620} width={425} height={565}/>
  <Copy top={500} width={570} size={35}>SUNLIGHT AFFECTS MORE<br/>THAN VITAMIN D</Copy>
  <Copy top={640} width={570} size={35}>IT INFLUENCES:</Copy>
  <Copy top={745} width={560} size={34} line={1.22}>HORMONES<br/>CIRCADIAN RHYTHM<br/>AND BONE METABOLISM</Copy>
  <Copy top={1040} width={910} size={33}>VITAMIN D HELPS REGULATE CALCIUM HANDLING<br/>AND BONE MINERALISATION</Copy>
  <Copy top={1285} width={900} size={33}>HISTORICALLY HUMANS LIVING OUTDOORS MORE</Copy>
  <Copy top={1450} width={900} size={33}>LIKELY HAD STRONGER SKELETAL DEVELOPMENT OVERALL</Copy><Swipe/>
</Brand>;

const Dairy: React.FC = () => <Brand>
  <Title top={270} width={970} size={78}>DAIRY FOR GROWTH</Title>
  <Pic name="grazing-cow.png" top={490} left={660} width={370} height={285}/>
  <Copy top={500} width={590} size={34}>MILK NATURALLY CONTAINS<br/>COMPOUNDS LINKED TO GROWTH<br/>SIGNALLING</Copy>
  <Copy top={690} width={590} size={34}>INCLUDING PROTEINS THAT<br/>INFLUENCE IGF-1 PATHWAYS</Copy>
  <Copy top={855} width={590} size={34}>HIGHER DAIRY INTAKE HAS<br/>BEEN ASSOCIATED WITH:</Copy>
  <Pic name="dairy-products.png" top={1010} left={630} width={405} height={330}/>
  <Copy top={1075} width={900} size={34}>GREATER BONE MINERAL DENSITY<br/>AND IMPROVED GROWTH ENVIRONMENTS IN YOUTH</Copy>
  <Copy top={1430} width={900} size={34}>ESPECIALLY WHEN OVERALL NUTRITION IS GOOD</Copy><Swipe/>
</Brand>;

const BoneLoading: React.FC = () => <Brand>
  <Title top={270} width={920} size={77}>JUMPING &amp; BONE<br/>LOADING</Title>
  <Copy top={490} width={560} size={34}>ONE CRAZY AREA OF RESEARCH</Copy>
  <Copy top={610} width={560} size={34}>IS IMPACT LOADING AND JUMPING</Copy>
  <Copy top={745} width={570} size={34}>BONE ADAPTS TO MECHANICAL<br/>STRESS</Copy>
  <Tile name="jumping-group.png" top={520} left={650} width={375} height={380} bg="#e5ded0"/>
  <Copy top={940} width={900} size={33}>JUMPING EXERCISE INCREASES BONE<br/>FORMATION SIGNALLING AND DENSITY</Copy>
  <Tile name="basketball-dunk.png" top={1120} left={680} width={345} height={480} bg="#e7e0d6"/>
  <Copy top={1215} width={580} size={34}>THE SKELETON RESPONDS<br/>TO FORCE</Copy>
  <Copy top={1390} width={590} size={34}>NOT JUST NUTRIENTS ALONE</Copy><Swipe/>
</Brand>;

const Summary: React.FC = () => <Brand>
  <Title top={265} width={600} size={92}>SUMMARY</Title><Pic name="color-checklist.png" top={220} left={700} width={310} height={390}/>
  <Title top={665} width={950} size={70}>WHAT TO DO:</Title>
  <Copy top={835} width={970} size={39} line={1.36}>• SLEEP DEEPLY AND CONSISTENTLY<br/><br/>• GET DAILY SUNLIGHT EXPOSURE<br/><br/>• TRAIN EXPLOSIVELY AND MOVE ATHLETICALLY<br/><br/>• EAT NUTRIENT-DENSE FOODS<br/><br/>• STOP LIVING SEDENTARY INDOORS CONSTANTLY</Copy><Swipe/>
</Brand>;

const Closing: React.FC = () => <Brand>
  <Copy top={400} left={58} width={964} size={54} align="center" line={1.18}>HEIGHT IS PARTLY<br/>GENETIC</Copy>
  <Copy top={660} left={58} width={964} size={53} align="center" line={1.18}>BUT GROWTH<br/>OPTIMISATION IS<br/>ENVIRONMENTAL TOO</Copy>
  <Copy top={1020} left={58} width={964} size={51} align="center" line={1.18}>MODERN LIFESTYLES<br/>SUPPRESS THAT<br/>MASSIVELY</Copy>
  <AppCTA/>
</Brand>;

export const PotentialAIHeightGrowthCarousel94: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>,<QuickInsight key="2"/>,<GrowthHormone key="3"/>,<IGF1 key="4"/>,<Sunlight key="5"/>,<Dairy key="6"/>,<BoneLoading key="7"/>,<Summary key="8"/>,<Closing key="9"/>];
  return slides[Math.min(frame,slides.length-1)];
};
