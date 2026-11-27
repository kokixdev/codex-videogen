"""Word-synced marker swipes for vertical video."""

from PIL import ImageFont
import re
import textwrap


def build_ass(words, font_path, caption_y):
    font = ImageFont.truetype(str(font_path), 48)
    def stamp(t):
        cs=round(t*100)
        return f'{cs//360000}:{cs//6000%60:02}:{cs//100%60:02}.{cs%100:02}'
    events=[]
    def event(layer,start,end,body):
        if round(end*100)>round(start*100):
            events.append(f'Dialogue: {layer},{stamp(start)},{stamp(end)},Main,,0,0,0,,{body}')
    groups=[]
    group=[]
    for word in words:
        trial=group+[word]
        if group and (len(trial)>5 or sum(font.getlength(w['word'].strip().upper()) for w in trial)+22*(len(trial)-1)>810 or word['start']-group[-1]['end']>=.38):
            groups.append(group)
            group=[]
        group.append(word)
        if re.search(r'[.!?,]$',word['word']):
            groups.append(group)
            group=[]
    if group: groups.append(group)

    for index,group in enumerate(groups):
        start=max(0,group[0]['start']-.03)
        end=min(group[-1]['end']+.16,groups[index+1][0]['start']-.03 if index+1<len(groups) else 999)
        widths=[round(font.getlength(w['word'].strip().upper())) for w in group]
        x=(1080-sum(widths)-22*(len(group)-1))//2-28
        y=caption_y
        for offset,(word,width) in enumerate(zip(group,widths)):
            label=word['word'].strip().upper()
            position=fr'\an5\pos({x+width//2},{y})'
            event(1,start,end,'{'+position+r'\fad(55,45)}'+label.replace('{', '｛').replace('}', '｝').replace(chr(92), '＼'))
            active=max(start,word['start'])
            stop=min(end,group[offset+1]['start'] if offset+1<len(group) else word['end']+.09)
            if stop-active>.02:
                duration=round((stop-active)*1000)
                sweep=min(125,max(32,round(duration*.52)))
                right=x+width+6
                left=x-7
                top=y-35
                bottom=y+35
                clip=fr'\clip({left},{top-8},{left+1},{bottom+8})\t(0,{sweep},0.65,\clip({left},{top-8},{right+2},{bottom+8}))'
                shape=f'm {left} {top+9} l {right-6} {top} {right} {top+9} {right-1} {bottom-7} {left+4} {bottom} {left+1} {bottom-8}'
                event(2,active,stop,r'{\an7\pos(0,0)\bord0\shad0\1c&HA0F632&'+clip+r'\p1}'+shape+r'{\p0}')
                event(3,active,stop,'{'+position+r'\1c&H151A10&\bord0\shad0'+clip+'}'+label.replace('{', '｛').replace('}', '｝').replace(chr(92), '＼'))
            x+=width+22

    family = font.getname()[0]
    if font.getname() == ('Arial', 'Black'):
        family = 'Arial Black'
    header=f'''[Script Info]
    ScriptType: v4.00+
    PlayResX: 1080
    PlayResY: 1920
    ScaledBorderAndShadow: yes
    WrapStyle: 2

    [V4+ Styles]
    Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
    Style: Main,{family},70,&H00FFFFFF,&H00FFFFFF,&H00101B20,&H70000000,0,0,0,0,100,100,0,0,1,4,2,5,0,0,0,1

    [Events]
    Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
    '''
    return textwrap.dedent(header.replace('[Script Info]', '    [Script Info]')).strip() + '\n' + '\n'.join(events) + '\n'
