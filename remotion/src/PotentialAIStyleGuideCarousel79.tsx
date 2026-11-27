import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

const ink = '#282725';
const red = '#cf3437';
const grey = '#77736c';
const serif = 'Georgia, "Times New Roman", serif';
const asset = (name: string) => staticFile('potential-ai-post79/' + name);

const Paper: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{overflow:'hidden',backgroundColor:'#f3f0e9',color:ink}}>
  <Img src={asset('crumpled-paper.png')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}}/><AbsoluteFill style={{backgroundColor:'rgba(255,253,248,0.12)'}}/>{children}
</AbsoluteFill>;
const Header: React.FC = () => <div style={{position:'absolute',zIndex:20,top:118,left:72,right:72,display:'flex',justifyContent:'space-between',color:grey,fontFamily:serif,fontSize:23,lineHeight:1.08,fontWeight:800,letterSpacing:1.6}}><span>IMPROVE ALL<br/>ASPECTS</span><span style={{textAlign:'right'}}>POTENTIAL AI</span></div>;
const Footer: React.FC = () => <div style={{position:'absolute',zIndex:20,top:1840,left:0,right:0,textAlign:'center',color:'#817c73',fontFamily:serif,fontSize:23,fontWeight:800,letterSpacing:2}}>@POTENTIALAI</div>;
const Swipe: React.FC = () => <div style={{position:'absolute',zIndex:20,top:1737,left:0,right:0,textAlign:'center',color:ink,fontFamily:serif,fontSize:34,fontWeight:900,fontStyle:'italic',letterSpacing:1.3}}>SLIDE TO LEARN <span style={{fontStyle:'normal',fontSize:48}}>⟶</span></div>;
const Title: React.FC<{top:number;left?:number;width?:number;size:number;align?:'left'|'center'|'right';line?:number;color?:string;children:React.ReactNode}> = ({top,left=70,width=940,size,align='left',line=1.08,color=ink,children}) => <div style={{position:'absolute',zIndex:8,top,left,width,textAlign:align,color,fontFamily:serif,fontSize:size,lineHeight:line,fontWeight:900,letterSpacing:1.7}}>{children}</div>;
const Copy: React.FC<{top:number;left?:number;width?:number;size?:number;align?:'left'|'center'|'right';line?:number;color?:string;italic?:boolean;children:React.ReactNode}> = ({top,left=72,width=936,size=35,align='left',line=1.22,color=ink,italic=false,children}) => <div style={{position:'absolute',zIndex:8,top,left,width,textAlign:align,color,fontFamily:serif,fontSize:size,lineHeight:line,fontWeight:800,letterSpacing:1.05,fontStyle:italic?'italic':'normal'}}>{children}</div>;
const Pic: React.FC<{name:string;top:number;left:number;width:number;height:number;fit?:'contain'|'cover';z?:number}> = ({name,top,left,width,height,fit='contain',z=5}) => <Img src={asset(name)} style={{position:'absolute',zIndex:z,top,left,width,height,objectFit:fit}}/>;

const ThumbDown: React.FC = () => <svg viewBox="0 0 160 160" style={{position:'absolute',zIndex:7,width:150,height:150}}><circle cx="80" cy="80" r="76" fill="#f32737"/><path d="M53 46h18v48H53zM72 91l25 28c7 8 19 3 17-8l-3-17h20c9 0 13-9 8-16l-12-18c-3-5-8-8-14-8H82c-4 0-7 2-10 5z" fill="white" stroke="white" strokeWidth="5" strokeLinejoin="round"/><path d="M48 47h28v52H48z" fill="white"/></svg>;
const ClothesRack: React.FC = () => <svg viewBox="0 0 300 300" style={{position:'absolute',zIndex:5,top:1435,left:22,width:285,height:285}} fill="none" stroke="#292723" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"><path d="M42 60h216M60 60v208M240 60v208M46 268h210"/><path d="M80 60c0-20 25-20 25 0M138 60c0-20 25-20 25 0M198 60c0-20 25-20 25 0"/><path d="m80 82-28 25v91q30 18 58 0v-91Z" fill="#eee9df"/><path d="m138 82-28 25v92q31 16 60 0v-92Z" fill="#f8f5ef"/><path d="m198 82-28 25v93q31 17 60 0v-93Z" fill="#e7e1d6"/><path d="m89 108 13 19 13-19M148 111l13 20 13-20M207 108l13 20 13-20"/><path d="M92 207v35M151 207v35M210 207v35"/></svg>;
const ManSilhouette: React.FC = () => <svg viewBox="0 0 190 320" style={{position:'absolute',zIndex:5,top:1425,right:25,width:175,height:295}} fill={ink}><path d="M73 14q22-12 45 0l7 30H65Z"/><path d="M82 43h27v22H82z"/><path d="M62 67q31-20 65 0l20 80-20 18-3 83H66l-5-83-20-18z"/><path d="m62 71-34 53 20 14 30-42M126 71l34 52-19 16-29-42"/><path d="M70 108h52v13H70zM96 108v135" fill="#f2efe8"/><path d="m72 248-17 58h35l8-58M113 248l10 58h35l-26-58"/></svg>;
const ColorWheel: React.FC = () => <svg viewBox="0 0 360 330" style={{position:'absolute',zIndex:5,top:650,left:640,width:400,height:370}}><circle cx="135" cy="90" r="82" fill="#f4e700" fillOpacity=".88"/><circle cx="226" cy="116" r="82" fill="#ff9d12" fillOpacity=".86"/><circle cx="258" cy="203" r="82" fill="#f62427" fillOpacity=".83"/><circle cx="184" cy="248" r="82" fill="#9d1597" fillOpacity=".82"/><circle cx="94" cy="220" r="82" fill="#277bcc" fillOpacity=".84"/><circle cx="61" cy="128" r="82" fill="#08a77c" fillOpacity=".83"/></svg>;
const Checklist: React.FC = () => <svg viewBox="0 0 260 300" style={{position:'absolute',zIndex:5,top:235,right:55,width:275,height:315}} fill="none" stroke="#332d29" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round"><rect x="30" y="18" width="200" height="260" rx="24" fill="#b8e5dd"/><rect x="50" y="38" width="160" height="220" rx="12" fill="#fffaf0"/><rect x="68" y="64" width="37" height="37" rx="4" fill="#e86a6e"/><path d="m76 81 10 10 18-22M121 81h68"/><rect x="68" y="119" width="37" height="37" rx="4" fill="#7fc59a"/><path d="m76 136 10 10 18-22M121 136h68"/><rect x="68" y="174" width="37" height="37" rx="4" fill="#7fa8df"/><path d="m76 191 10 10 18-22M121 191h68"/></svg>;
const AppCTA: React.FC = () => <><div style={{position:'absolute',zIndex:6,top:1375,left:420,width:240,height:240,borderRadius:48,background:'#fffdf8',border:'2px solid rgba(35,31,28,.08)',boxShadow:'0 9px 26px rgba(40,34,27,.15)',display:'flex',alignItems:'center',justifyContent:'center'}}><Img src={asset('potential-ai-icon.png')} style={{width:170,height:200,objectFit:'contain'}}/></div><Copy top={1635} left={40} width={1000} size={39} line={1.05} align="center">DOWNLOAD<br/><span style={{fontSize:62,color:red}}>POTENTIAL AI</span><br/>FROM THE APP STORE</Copy></>;

const Cover: React.FC = () => <Paper><Header/>
  <Pic name="plane-tracksuit.png" top={235} left={30} width={500} height={480}/><Pic name="navy-outfit-man.png" top={235} left={550} width={500} height={480}/>
  <Title top={770} left={70} width={940} size={82} align="center" line={1.16}>MOST MEN DONT<br/>NEED BETTER<br/>GENETICS</Title>
  <Title top={1190} left={70} width={940} size={82} align="center" line={1.15}>JUST BETTER<br/>STYLE!</Title>
  <ClothesRack/><ManSilhouette/>
  <Swipe/><Footer/>
</Paper>;

const QuickInsight: React.FC = () => <Paper><Header/><Title top={260} size={84} width={760}>QUICK INSIGHT</Title><div style={{position:'absolute',zIndex:8,top:365,left:72,width:680,height:5,background:ink}}/>
  <Copy top={500} width={600} size={37}>STYLE ISN’T ABOUT<br/>EXPENSIVE CLOTHES</Copy>
  <Copy top={690} width={560} size={37}>IT’S ABOUT:</Copy>
  <Copy top={840} width={550} size={37}>FIT<br/>PROPORTION<br/>COLOUR<br/>AND PRESENTATION</Copy>
  <Copy top={1265} width={580} size={37}>A WELL-DRESSED 7<br/>OFTEN BEATS A<br/>BADLY-DRESSED 9</Copy>
  <Pic name="trend-sneakers.png" top={745} left={650} width={390} height={435}/><div style={{position:'absolute',zIndex:8,left:598,top:690}}><ThumbDown/></div>
  <Swipe/><Footer/>
</Paper>;

const FitEverything: React.FC = () => <Paper><Header/><Title top={270} size={84}>FIT IS EVERYTHING!</Title>
  <Pic name="baggy-jeans.png" top={510} left={710} width={320} height={585}/><Pic name="tailored-trousers.png" top={1140} left={745} width={265} height={500}/>
  <Copy top={535} width={600} size={36}>ONE THING RICH MEN UNDERSTAND</Copy>
  <Copy top={700} width={600} size={36}>IS THAT FIT MATTERS MORE THAN BRANDS</Copy>
  <Copy top={895} width={580} size={36}>TOO TIGHT LOOKS INSECURE</Copy>
  <Copy top={1050} width={580} size={36}>TOO BAGGY LOOKS SLOPPY</Copy>
  <Copy top={1245} width={600} size={36}>THE GOAL IS CLOTHES THAT FOLLOW YOUR FRAME</Copy>
  <Copy top={1465} width={600} size={36}>WITHOUT FIGHTING IT</Copy>
  <Swipe/><Footer/>
</Paper>;

const Tailoring: React.FC = () => <Paper><Header/><Title top={250} width={850} size={82} line={1.1}>TAILORING<br/>CHANGES THE<br/>GAME!</Title>
  <Pic name="tailor-measuring.png" top={1030} left={600} width={450} height={430}/>
  <Copy top={645} width={930} size={35}>MOST EXPENSIVE OUTFITS</Copy>
  <Copy top={790} width={900} size={35}>DON’T ACTUALLY LOOK EXPENSIVE</Copy>
  <Copy top={935} width={900} size={35}>BECAUSE THEY FIT POORLY</Copy>
  <Copy top={1085} width={500} size={35}>TAILORING CREATES:</Copy>
  <Copy top={1235} width={500} size={34}>CLEANER LINES<br/>BETTER PROPORTIONS<br/>AND A STRONGER<br/>SILHOUETTE</Copy>
  <Copy top={1530} width={930} size={34}>THIS IS WHY WEALTHY MEN ALTER CLOTHES</Copy>
  <Copy top={1635} width={930} size={34}>INSTEAD OF CONSTANTLY BUYING NEW ONES</Copy>
  <Swipe/><Footer/>
</Paper>;

const Trends: React.FC = () => <Paper><Header/><Title top={260} width={900} size={79} line={1.12}>NEVER FOLLOW<br/>THE TRENDS!</Title>
  <Pic name="trend-sneakers.png" top={595} left={675} width={360} height={335}/><Pic name="plush-keychain-outfit.png" top={1125} left={695} width={330} height={485}/>
  <Copy top={585} width={585} size={35}>TRENDS ARE DESIGNED TO CHANGE</Copy>
  <Copy top={755} width={560} size={35}>STYLE ISN’T</Copy>
  <Copy top={900} width={575} size={34}>THE MOST ATTRACTIVE WARDROBES ARE BUILT AROUND:</Copy>
  <Copy top={1110} width={560} size={34}>SIMPLE JACKETS<br/>QUALITY TROUSERS<br/>GOOD FOOTWEAR<br/>AND NEUTRAL COLOURS</Copy>
  <Copy top={1470} width={575} size={34}>TIMELESS PIECES SURVIVE DECADES</Copy>
  <Copy top={1600} width={575} size={34}>TRENDS SURVIVE MONTHS</Copy>
  <Swipe/><Footer/>
</Paper>;

const ColourTheory: React.FC = () => <Paper><Header/><Title top={275} size={88}>COLOUR THEORY</Title><ColorWheel/>
  <Copy top={550} width={600} size={36}>COLOUR AFFECTS PERCEPTION INSTANTLY</Copy>
  <Copy top={755} width={570} size={36}>DARK COLOURS OFTEN SIGNAL:</Copy>
  <Copy top={920} width={575} size={36}>AUTHORITY<br/>MASCULINITY<br/>AND COMPETENCE</Copy>
  <Copy top={1175} width={590} size={36}>LIGHTER COLOURS SIGNAL:</Copy>
  <Copy top={1320} width={600} size={35}>CLEANLINESS<br/>OPENNESS<br/>AND APPROACHABILITY</Copy>
  <Copy top={1555} width={900} size={34}>MOST MEN WEAR COLOURS RANDOMLY<br/>INSTEAD OF STRATEGICALLY</Copy>
  <Swipe/><Footer/>
</Paper>;

const Accessories: React.FC = () => <Paper><Header/><Title top={275} size={88}>ACCESSORIES</Title>
  <Pic name="watch.png" top={815} left={590} width={450} height={300}/>
  <Copy top={555} width={875} size={36}>ACCESSORIES CREATE VISUAL INTEREST</Copy>
  <Copy top={705} width={575} size={36}>WITHOUT OVERWHELMING AN OUTFIT</Copy>
  <Copy top={900} width={540} size={36}>A WATCH<br/>RING<br/>BRACELET<br/>OR CHAIN</Copy>
  <Copy top={1205} width={590} size={35}>CAN ELEVATE A SIMPLE OUTFIT INSTANTLY</Copy>
  <Copy top={1430} width={850} size={36}>THE KEY IS SUBTLETY</Copy>
  <Copy top={1570} width={850} size={36}>NOT WEARING EVERYTHING AT ONCE</Copy>
  <Swipe/><Footer/>
</Paper>;

const CleanShoes: React.FC = () => <Paper><Header/><Title top={255} width={930} size={83} line={1.12}>CLEAN SHOES ARE<br/>ESSENTIAL!</Title>
  <div style={{position:'absolute',zIndex:3,top:565,left:760,width:245,height:300,background:'#f5e34e'}}/><Pic name="worn-shoes.png" top={580} left={748} width={270} height={270}/>
  <div style={{position:'absolute',zIndex:3,top:1200,left:760,width:245,height:300,background:'#f5e34e'}}/><Pic name="clean-white-sneakers.png" top={1220} left={745} width={285} height={260}/>
  <Copy top={565} width={650} size={35}>ONE THING PEOPLE JUDGE SUBCONSCIOUSLY</Copy>
  <Copy top={750} width={630} size={35}>IS FOOTWEAR</Copy>
  <Copy top={910} width={630} size={35}>SHOES OFTEN DETERMINE</Copy>
  <Copy top={1060} width={630} size={35}>WHETHER AN OUTFIT LOOKS INTENTIONAL</Copy>
  <Copy top={1220} width={630} size={35}>OR THROWN TOGETHER</Copy>
  <Copy top={1400} width={630} size={34}>A GREAT OUTFIT WITH BAD SHOES</Copy>
  <Copy top={1555} width={630} size={34}>USUALLY BECOMES A BAD OUTFIT</Copy>
  <Swipe/><Footer/>
</Paper>;

const Summary: React.FC = () => <Paper><Header/><Title top={280} size={90}>SUMMARY</Title><Checklist/><Title top={595} width={700} size={58}>WHAT TO DO:</Title>
  <Copy top={825} width={930} size={40} line={1.7}>• &nbsp; PRIORITISE FIT OVER BRANDS<br/>• &nbsp; BUY TIMELESS PIECES<br/>• &nbsp; USE COLOURS INTENTIONALLY<br/>• &nbsp; ADD SUBTLE ACCESSORIES<br/>• &nbsp; INVEST IN GOOD SHOES</Copy>
  <Swipe/><Footer/>
</Paper>;

const Closing: React.FC = () => <Paper><Header/>
  <Copy top={545} left={80} width={920} size={54} align="center" line={1.35}>MOST MEN CHASE<br/>FASHION</Copy>
  <Copy top={865} left={80} width={920} size={54} align="center" line={1.35}>THE SMARTEST MEN<br/>BUILD STYLE</Copy>
  <Copy top={1180} left={80} width={920} size={54} align="center" line={1.35}>THERE’S A<br/>DIFFERENCE</Copy>
  <AppCTA/><Footer/>
</Paper>;

export const PotentialAIStyleGuideCarousel79: React.FC = () => {
  const frame = useCurrentFrame();
  const slides = [<Cover key="1"/>,<QuickInsight key="2"/>,<FitEverything key="3"/>,<Tailoring key="4"/>,<Trends key="5"/>,<ColourTheory key="6"/>,<Accessories key="7"/>,<CleanShoes key="8"/>,<Summary key="9"/>,<Closing key="10"/>];
  return slides[Math.min(frame,slides.length-1)];
};
