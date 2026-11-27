import json, math, subprocess, sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

project, output = map(Path, sys.argv[1:])
assets = project / 'assets'
words = json.loads((project / 'production/words.json').read_text(encoding='utf-8-sig'))
W, H, FPS = 1080, 1920, 30
fonts = Path('C:/Windows/Fonts')
def font(size, face='arialbd.ttf'):
    return ImageFont.truetype(str(fonts/face), size)
small, big, cap, label, card = [font(s) for s in (32,82,46,43,50)]
ink, blue, white, marker = '#112c68','#3376ff','#f3f6ff','#ffe457'
scenes = [
    ('push', 'ROPE PUSHDOWN', '3 SETS  ×  10–12 REPS', 'Keep elbows close', 3.38, 12.14, (255,886,90,145)),
    ('overhead','OVERHEAD DUMBBELL\nEXTENSION', '3 SETS  ×  10–12 REPS', 'Keep upper arms steady',12.14,21.94,(565,680,87,140)),
    ('lying','LYING DUMBBELL\nEXTENSION','2 SETS  ×  10–12 REPS','Lower beside your head',21.94,31.8,(718,826,110,110)),
]
poses = {}
for slug,*_ in scenes:
    for phase in ('low','mid-v2','high'):
        name = 'lying-high-v3.png' if (slug,phase)==('lying','high') else f'{slug}-{phase}.png'
        art=Image.open(assets/name).convert('RGBA')
        if phase == 'mid-v2' and slug != 'lying':
            continue
        if slug == 'overhead' and phase == 'high':
            alpha = art.getchannel('A').point(lambda a: max(0,min(255,(a-178)*6)))
            mask = Image.new('L', art.size)
            bounds = (335, 0, 630, 1475)
            mask.paste(alpha.crop(bounds), bounds)
            art.putalpha(mask)
        art.putalpha(art.getchannel('A').point(lambda a: 0 if a < 24 else a))
        art.thumbnail((990,1100),Image.Resampling.LANCZOS)
        poses[(slug,phase)]=art

# Build short transition frames from a single warped pose so there is no double exposure.
def bridge(first, last):
    a,b=(np.asarray(im) for im in (first,last))
    h,w=a.shape[:2]
    if a.shape != b.shape:
        return [first]*4+[last]*4
    size=(w//2,h//2)
    def gray(src):
        return cv2.resize(cv2.cvtColor((src[:,:,:3]*(src[:,:,3:]/255)).astype('uint8'),cv2.COLOR_RGB2GRAY),size)
    model=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    A,B=gray(a),gray(b)
    f,g=(cv2.resize(model.calc(x,y,None),(w,h))*2 for x,y in ((A,B),(B,A)))
    X,Y=np.meshgrid(np.arange(w,dtype='float32'),np.arange(h,dtype='float32'))
    frames=[]
    for k in range(1,9):
        u=k/9
        src,d,t=(a,f,u) if u<.5 else (b,g,1-u)
        frames.append(Image.fromarray(cv2.remap(src,X-t*d[:,:,0],Y-t*d[:,:,1],cv2.INTER_LINEAR)))
    return frames

paths={}
for slug,*_ in scenes:
    names=['low','mid-v2','high'] if slug=='lying' else ['low','high']
    keys=[poses[(slug,k)] for k in names]
    steps=[]
    for a,b in zip(keys,keys[1:]):
        steps.extend([a]+bridge(a,b))
    paths[slug]=steps+[keys[-1]]

def orange_focus(art):
    r,g,b,a=np.asarray(art).astype(np.int16).transpose(2,0,1)
    y,x=np.where((a>170)&(r>195)&(g>55)&(r-g>30)&(g-b>35)&(r-b>100))
    if art.width > art.height and len(x) > 25:
        near = x > np.percentile(x, 42)
        x,y=x[near],y[near]
    if len(x)<25:
        return None
    x0,x1=np.percentile(x,[5,95])
    y0,y1=np.percentile(y,[5,95])
    return ((x0+x1)/2,(y0+y1)/2,max(19,(x1-x0)/2+15),max(24,(y1-y0)/2+13))

# Hold the same torso and feet in both overhead keyframes.
low=poses[('overhead','low')]
high=poses[('overhead','high')].copy()
if low.size != high.size:
    raise ValueError('Overhead keyframes must share the same canvas')
high.paste(low.crop((0,385,low.width,low.height)),(0,385))
paths['overhead']=[low,high]
paths['lying']=[poses[('lying','low')],poses[('lying','high')]]
focus={slug:[orange_focus(art) for art in seq] for slug,seq in paths.items()}
background=Image.new('RGB',(W,H),ink)
bg=ImageDraw.Draw(background)
for y in range(H):
    strength=math.exp(-((y-860)/680)**2)
    bg.line((0,y,W,y),fill=(17+int(4*strength),44+int(13*strength),104+int(15*strength)))
groups=[]
chunk=[]
for i,word in enumerate(words):
    chunk.append({**word,'text':word['text']})
    if len(chunk)==4 or word['text'][-1:] in '.?!,' or i==len(words)-1 or words[i+1]['start']-word['end']>.42:
        groups.append(chunk)
        chunk=[]
proc=subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pixel_format','rgb24','-video_size',f'{W}x{H}','-framerate',str(FPS),'-i','-','-i',str(assets/'voice.mp3'),'-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-af','apad','-shortest','-movflags','+faststart',str(output)],stdin=subprocess.PIPE)

for f in range(37*FPS):
    t=f/FPS
    frame=background.copy()
    d=ImageDraw.Draw(frame)
    if t<3.38:
        d.multiline_text((540,285),'TRICEPS DAY',font=big,fill=white,anchor='ma',align='center')
        d.text((540,415),'THREE GYM MOVES',font=label,fill=marker,anchor='mm')
        art=poses[('push','high')]
        frame.paste(art,((W-art.width)//2,490),art)
    elif t<31.8:
        i=next(j for j,s in enumerate(scenes) if s[4]<=t<s[5])
        slug,title,reps,cue,start,_,oval=scenes[i]
        elapsed=t-start
        slide = round(24 * max(0, 1-elapsed/.32)**2)
        d.rounded_rectangle((70-slide,230,174-slide,331),radius=19,fill=blue)
        d.text((122-slide,281),str(i+1),font=big,fill=white,anchor='mm')
        clean_title = title.title().replace('\n',' ')
        d.text((194-slide,280),clean_title,font=font(54 if slug=='push' else 48),fill=white,anchor='lm')
        dose = '2 × 10–12' if slug == 'lying' else '3 × 10–12'
        d.text((71,374),dose,font=small,fill='#c1d5fa',anchor='lm')
        local=max(0,elapsed-1.4)%3.55
        if local<.45:
            progress=0
        elif local<1.1:
            progress=(local-.45)/.65
        elif local<1.65:
            progress=1
        else:
            progress=max(0,1-(local-1.65)/1.25)
        progress=progress*progress*(3-2*progress)
        sequence=paths[slug]
        key=round(progress*(len(sequence)-1))
        if slug!='push':
            extend_at = 18.44 if slug=='overhead' else 29.06
            key = int(t >= extend_at)
            progress = key
        art=sequence[key]
        art_y=500 if slug!='lying' else 680
        frame.paste(art,((W-art.width)//2,art_y),art)
        if elapsed>1.4 or slug!='push':
            if progress > .94:
                phase_label = 'PRESSED' if slug=='push' else 'EXTENDED'
            elif progress < .06:
                phase_label = 'ELBOWS BENT' if slug=='push' else 'LOWERED'
            else:
                phase_label = ('PRESS' if slug=='push' else 'EXTEND') if local<1.1 else 'CONTROL THE RETURN'
            width=d.textlength(phase_label,font=small)
            d.rounded_rectangle((246,347,270+width,400),radius=9,fill=blue)
            d.text((258,374),phase_label,font=small,fill=white,anchor='lm')
        mark=focus[slug][key]
        if mark and .5<elapsed<1.4:
            cx,cy,rx,ry=mark
            if rx<100:
                ax=cx+(W-art.width)//2
                ay=cy+art_y
                steps=min(71,int((elapsed-.5)*110))
                points=[(ax+rx*math.cos(j*.09),ay+ry*math.sin(j*.09)+2*math.sin(j*.43)) for j in range(steps)]
                if len(points)>1:
                    d.line(points,fill='#ff5654',width=6,joint='curve')
    else:
        d.multiline_text((540,275),'SAVE THIS FOR\nARM DAY',font=big,fill=white,anchor='ma',align='center',spacing=8)
        for j,(_,title,reps,*_) in enumerate(scenes):
            y=610+j*170
            d.rounded_rectangle((82,y,998,y+140),radius=22,fill='#172a46')
            d.text((112,y+20),title.replace('\n',' '),font=small,fill=white)
            d.text((112,y+69),reps,font=small,fill=marker)
        d.text((540,1300),'COMMENT',font=label,fill=white,anchor='mm')
        d.rounded_rectangle((115,1355,965,1475),radius=20,fill=marker)
        d.text((540,1415),'MUSCLEMAXX',font=big,fill=ink,anchor='mm')
    for group in groups:
        if group[0]['start']<=t<group[-1]['end']+.09:
            texts=[w['text'] for w in group]
            if texts==['Comment','muscle','max','if']:
                texts=['Comment','MuscleMaxx','','if']
            widths=[d.textlength(s,font=cap) if s else 0 for s in texts]
            x=(W-sum(widths)-17*(sum(bool(s) for s in texts)-1))/2
            for j,(w,s,width) in enumerate(zip(group,texts,widths)):
                if not s:
                    continue
                active=w['start']<=t<(group[j+1]['start'] if j+1<len(group) else w['end']+.09)
                if active:
                    d.polygon([(x-6,1723),(x+width+7,1719),(x+width+5,1779),(x-8,1783)],fill=marker)
                d.text((x,1750),s,font=cap,anchor='lm',fill=ink if active else white)
                x+=width+17
            break
    proc.stdin.write(frame.tobytes())
proc.stdin.close()
sys.exit(proc.wait())




