import json, math, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

project, output = map(Path, sys.argv[1:])
assets = project / 'assets'
words = json.loads((project / 'production/words.json').read_text(encoding='utf-8-sig'))
W, H, FPS = 1080, 1920, 30
fonts = Path('C:/Windows/Fonts')
def font(size, face='arialbd.ttf'):
    return ImageFont.truetype(str(fonts/face), size)
small, big, cap, label, card = [font(s) for s in (32,82,55,43,50)]
ink, blue, white, marker = '#08101f','#63aaff','#f3f6ff','#ffe457'
scenes = [
    ('push', 'ROPE PUSHDOWN', '3 SETS  ×  10–12 REPS', 'Keep elbows close', 3.38, 12.14, (265,728,122,169)),
    ('overhead','OVERHEAD DUMBBELL\nEXTENSION', '3 SETS  ×  10–12 REPS', 'Keep upper arms steady',12.14,21.94,(561,513,113,160)),
    ('lying','LYING DUMBBELL\nEXTENSION','2 SETS  ×  10–12 REPS','Lower beside your head',21.94,31.8,(728,823,155,127)),
]
poses = {}
for slug,*_ in scenes:
    for phase in ('low','mid-v2','high'):
        art=Image.open(assets/f'{slug}-{phase}.png').convert('RGBA')
        art.thumbnail((990,1030),Image.Resampling.LANCZOS)
        poses[(slug,phase)]=art

background=Image.new('RGB',(W,H),ink)
bg=ImageDraw.Draw(background)
for y in range(H):
    strength=math.exp(-((y-860)/680)**2)
    bg.line((0,y,W,y),fill=(8+int(6*strength),16+int(16*strength),31+int(23*strength)))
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
    d.text((82,128),'MUSCLEMAXX',font=small,fill=blue,anchor='lm')
    d.line((82,175,998,175),fill='#2d4667',width=3)
    if t<3.38:
        d.multiline_text((540,285),'TRICEPS DAY',font=big,fill=white,anchor='ma',align='center')
        d.text((540,415),'THREE GYM MOVES',font=label,fill=marker,anchor='mm')
        art=poses[('push','high')]
        frame.paste(art,((W-art.width)//2,490),art)
    elif t<31.8:
        i=next(j for j,s in enumerate(scenes) if s[4]<=t<s[5])
        slug,title,reps,cue,start,_,oval=scenes[i]
        elapsed=t-start
        d.text((82,226),f'0{i+1} / 03',font=small,fill=blue)
        d.multiline_text((80,290),title,font=big,fill=white,spacing=0)
        local=max(0,elapsed-1.4)%3.55
        phase=('low' if local<.55 else 'mid-v2' if local<1.0 else 'high' if local<1.68 else 'mid-v2' if local<2.65 else 'low')
        art=poses[(slug,phase)]
        art_y=500 if slug!='lying' else 680
        frame.paste(art,((W-art.width)//2,art_y),art)
        if elapsed>.5 and elapsed<2.25:
            # Draw an irregular oval around the highlighted upper arm.
            ax,ay,rx,ry=oval
            n=min(71,int((elapsed-.5)*110))
            points=[(ax+(rx/2)*math.cos(j*.09),ay+(ry/2)*math.sin(j*.09)+3*math.sin(j*.43)) for j in range(n)]
            if len(points)>1:
                d.line(points,fill='#ff5654',width=7,joint='curve')
        d.rounded_rectangle((82,1480,998,1585),radius=23,fill='#172a46')
        d.text((540,1532),reps,font=label,fill=marker,anchor='mm')
        d.text((540,1628),cue,font=small,fill=white,anchor='mm')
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

